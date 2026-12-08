'use strict';

const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

const repoRoot = path.resolve(__dirname, '..');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const mimeTypes = {
  '.css': 'text/css', '.html': 'text/html', '.js': 'text/javascript',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
};

function option(args, name, fallback) {
  const index = args.indexOf(name);
  return index === -1 ? fallback : args[index + 1];
}

function findChrome() {
  const candidates = [
    process.env.CHROME_BIN,
    path.join(process.env.PROGRAMFILES || 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium',
  ].filter(Boolean);
  return candidates.find((candidate) => fs.existsSync(candidate));
}

function createServer(siteRoot, basePath, publicDataRoot) {
  const root = fs.realpathSync(siteRoot);
  return http.createServer((request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      if (!pathname.startsWith(basePath)) {
        response.writeHead(404); response.end('Not Found'); return;
      }
      let relative = pathname.slice(basePath.length);
      if (!relative || relative.endsWith('/')) relative += 'index.html';
      const offsite = relative.match(/^_archive-data\/((?:objects|lookups|manifests)\/[0-9a-f]{64}\.[a-z0-9]+)$/);
      const sourceRoot = offsite ? publicDataRoot : root;
      if (!sourceRoot) {
        response.writeHead(404); response.end('Not Found'); return;
      }
      const file = path.resolve(sourceRoot, ...(offsite?.[1] || relative).split('/'));
      const rel = path.relative(sourceRoot, file);
      if (!rel || rel === '..' || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel) ||
          !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        response.writeHead(404); response.end('Not Found'); return;
      }
      response.writeHead(200, {
        'Content-Type': `${mimeTypes[path.extname(file).toLowerCase()] || 'application/octet-stream'}; charset=utf-8`,
        ...(offsite ? { 'Access-Control-Allow-Origin': '*' } : {}),
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      fs.createReadStream(file).pipe(response);
    } catch (error) {
      response.writeHead(500); response.end(String(error.message || error));
    }
  });
}

async function waitForChromePage(browser, tempProfile, {
  timeoutMs = 15_000, pollMs = 100, probeTimeoutMs = 1_000, stderrTail = () => '',
} = {}) {
  const deadline = Date.now() + timeoutMs;
  const portFile = path.join(tempProfile, 'DevToolsActivePort');
  let lastObservation = 'DevToolsActivePort has not been created';
  let spawnError;
  const onError = (error) => { spawnError = error; };
  const failure = (reason) => new Error(`${reason}; last observation: ${lastObservation}` +
    (stderrTail() ? `; Chrome stderr: ${stderrTail().slice(-4096)}` : ''));
  browser.on('error', onError);
  try {
    while (Date.now() < deadline) {
      if (spawnError) throw failure(`Chrome could not start: ${spawnError.message}`);
      if (browser.exitCode !== null || browser.signalCode)
        throw failure(`Chrome exited with ${browser.signalCode ? `signal ${browser.signalCode}` : `code ${browser.exitCode}`}`);
      let devtoolsPort = 0;
      try {
        // Chrome creates this file before writing its contents. Even a numeric
        // prefix is incomplete until the first line ends; it is not readiness.
        const match = /^(\d+)\r?\n/.exec(fs.readFileSync(portFile, 'utf8'));
        const candidate = match ? Number(match[1]) : 0;
        if (Number.isInteger(candidate) && candidate > 0 && candidate <= 65535)
          devtoolsPort = candidate;
        else lastObservation = 'DevToolsActivePort is empty, incomplete, or has an invalid port';
      } catch (error) {
        if (error.code !== 'ENOENT') throw failure(`Cannot read DevToolsActivePort: ${error.message}`);
        lastObservation = 'DevToolsActivePort has not been created';
      }
      if (devtoolsPort) {
        try {
          const response = await fetch(`http://127.0.0.1:${devtoolsPort}/json/list`, {
            signal: AbortSignal.timeout(Math.max(1, Math.min(probeTimeoutMs, deadline - Date.now()))),
          });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const targets = await response.json();
          const target = Array.isArray(targets) && targets.find((item) => {
            if (item?.type !== 'page' || typeof item.webSocketDebuggerUrl !== 'string') return false;
            try {
              const url = new URL(item.webSocketDebuggerUrl);
              return url.protocol === 'ws:' && url.hostname === '127.0.0.1' &&
                Number(url.port) === devtoolsPort && url.pathname.startsWith('/devtools/page/');
            } catch { return false; }
          });
          if (target) return target;
          lastObservation = `DevTools port ${devtoolsPort} has no ready page target`;
        } catch (error) {
          lastObservation = `DevTools port ${devtoolsPort} is not ready: ${error.message}`;
        }
      }
      const remaining = deadline - Date.now();
      if (remaining > 0) await sleep(Math.min(pollMs, remaining));
    }
    throw failure(`Chrome DevTools startup timed out after ${timeoutMs} ms`);
  } finally {
    browser.removeListener('error', onError);
  }
}

function cdpFailure(method, stage, error) {
  const code = Number.isInteger(error?.code) ? String(error.code) : 'unknown';
  const reason = error?.message === 'Inspected target navigated or closed'
    ? '; target navigated or closed' : '';
  return new Error(`CDP ${method} failed during ${stage} (code ${code}${reason})`);
}

async function main() {
  const args = process.argv.slice(2);
  const siteRoot = path.resolve(option(args, '--site-root', path.join(repoRoot, '_site')));
  const publicDataRoot = option(args, '--public-data-root', null);
  const basePath = option(args, '--base-path', '/AP------/');
  if (!basePath.startsWith('/') || !basePath.endsWith('/') || basePath.includes('..'))
    throw new Error('base path must be an absolute URL path ending in /');
  if (!fs.existsSync(path.join(siteRoot, 'index.html')))
    throw new Error(`Staged site index is missing: ${siteRoot}`);
  const chrome = findChrome();
  if (!chrome) throw new Error('Google Chrome is unavailable; Pages browser smoke cannot pass');

  const server = createServer(siteRoot, basePath, publicDataRoot ? path.resolve(publicDataRoot) : null);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const tempProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-pages-chrome-'));
  const browser = spawn(chrome, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--disable-background-networking', '--no-first-run', '--remote-allow-origins=*',
    '--remote-debugging-port=0', `--user-data-dir=${tempProfile}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  let chromeStderr = '';
  browser.stderr.on('data', (chunk) => { chromeStderr = (chromeStderr + chunk.toString()).slice(-4096); });
  let socket;
  try {
    const target = await waitForChromePage(browser, tempProfile, { stderrTail: () => chromeStderr });
    socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener('open', resolve, { once: true });
      socket.addEventListener('error', reject, { once: true });
    });
    let commandId = 0;
    let stage = 'browser setup';
    const pending = new Map();
    socket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      const waiter = pending.get(message.id);
      if (!waiter) return;
      pending.delete(message.id);
      message.error ? waiter.reject(cdpFailure(waiter.method, waiter.stage, message.error)) : waiter.resolve(message.result);
    });
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++commandId;
      pending.set(id, { resolve, reject, method, stage });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async (expression) => {
      const result = await send('Runtime.evaluate', {
        expression, returnByValue: true, awaitPromise: true, userGesture: true,
      });
      if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
      return result.result.value;
    };
    const waitFor = async (expression, label) => {
      for (let attempt = 0; attempt < 300; attempt += 1) {
        try { if (await evaluate(expression)) return; } catch (error) {
          if (attempt > 290) throw error;
        }
        await sleep(100);
      }
      throw new Error(`Timed out waiting for ${label}`);
    };

    await send('Runtime.enable');
    await send('Page.enable');
    // The staged package carries no exam images (they live on Cloudflare R2). The page asks img.wangjiedu.com for them;
    // this smoke runs on 127.0.0.1, which the bucket's CORS does not allow, so those requests are answered from the
    // repository's archive/assets/images (with an Access-Control-Allow-Origin header) and counted. The staged site itself
    // answers 404 for any same-origin archive/assets/images request, so a page that still needs the Pages copy fails here.
    const examImageRequests = [];
    const imageRoot = path.join(repoRoot, 'archive', 'assets', 'images');
    const publicDataRequests = [];
    socket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.method !== 'Fetch.requestPaused') return;
      const { requestId, request } = message.params;
      let status = 404, body = Buffer.from('Not Found'), contentType = 'text/plain';
      try {
        const url = new URL(request.url);
        if (publicDataRoot && /^\/archive-public\/v1\/(?:objects|lookups|manifests)\/[0-9a-f]{64}\.[a-z0-9]+$/.test(url.pathname)) {
          const key = url.pathname.slice('/archive-public/v1/'.length);
          publicDataRequests.push(key);
          send('Fetch.fulfillRequest', {
            requestId, responseCode: 302, body: '',
            responseHeaders: [
              { name: 'Location', value: `http://127.0.0.1:${port}${basePath}_archive-data/${key}` },
              { name: 'Access-Control-Allow-Origin', value: '*' },
            ],
          }).catch(() => {});
          return;
        }
        const prefix = '/exams/images/';
        if (url.origin === 'https://img.wangjiedu.com' && url.pathname.startsWith(prefix)) {
          const file = path.resolve(imageRoot, ...decodeURIComponent(url.pathname.slice(prefix.length)).split('/'));
          const rel = path.relative(imageRoot, file);
          examImageRequests.push(url.pathname.slice(prefix.length));
          if (rel && !rel.startsWith('..') && !path.isAbsolute(rel) && fs.existsSync(file) && fs.statSync(file).isFile()) {
            status = 200; body = fs.readFileSync(file); contentType = mimeTypes[path.extname(file).toLowerCase()] || 'application/octet-stream';
          }
        }
      } catch { /* answered as 404 below */ }
      send('Fetch.fulfillRequest', {
        requestId, responseCode: status, body: body.toString('base64'),
        responseHeaders: [
          { name: 'Content-Type', value: contentType },
          { name: 'Access-Control-Allow-Origin', value: '*' },
          { name: 'Cache-Control', value: 'no-store' },
        ],
      }).catch(() => {});
    });
    await send('Fetch.enable', { patterns: [{ urlPattern: 'https://img.wangjiedu.com/*' }] });
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `(()=>{
      window.__pagesSmokeScriptErrors=[];
      window.__pagesSmokeArchiveDataRequests=0;
      window.addEventListener('error',event=>{
        if(event.target&&event.target.tagName==='SCRIPT')window.__pagesSmokeScriptErrors.push(event.target.src||event.target.textContent||'inline script');
      },true);
      const nativeFetch=window.fetch.bind(window);
      window.fetch=(input,init={})=>{
        const request=input instanceof Request?input:null;
        const url=new URL(request?.url||String(input),location.href);
        const method=String(init.method||request?.method||'GET').toUpperCase();
        const publicDataPrefix='https://img.wangjiedu.com/archive-public/v1/';
        if(${JSON.stringify(Boolean(publicDataRoot))}&&url.href.startsWith(publicDataPrefix)){
          window.__pagesSmokeArchiveDataRequests++;
          return nativeFetch(${JSON.stringify(basePath + '_archive-data/')}+url.href.slice(publicDataPrefix.length),init);
        }
        if(url.hostname.includes('workers.dev')||url.pathname.includes('/api/')){
          if(method!=='GET'&&method!=='HEAD')return Promise.reject(new Error('Pages smoke blocked a non-read-only API request'));
          return Promise.resolve(new Response(JSON.stringify({success:true,data:[],students:[],assignments:[],records:[]}),{status:200,headers:{'Content-Type':'application/json'}}));
        }
        return nativeFetch(input,init);
      };
      window.print=()=>{window.__pagesSmokePrintCount=(window.__pagesSmokePrintCount||0)+1;};
    })();` });
    stage = 'public hub';
    await send('Page.navigate', { url: `http://127.0.0.1:${port}${basePath}` });
    await waitFor("document.querySelector('a[href=\\\"apmath-home/\\\"]') && document.title", 'the public hub under the project base path');
    const hub = await evaluate("({title:document.title,apmath:!!document.querySelector('a[href=\\\"apmath-home/\\\"]'),eie:!!document.querySelector('a[href=\\\"eie-home/\\\"]'),cmath:!!document.querySelector('a[href=\\\"cmath-home/\\\"]')})");
    if (!hub.apmath || !hub.eie || !hub.cmath) throw new Error(`Hub links did not load: ${JSON.stringify(hub)}`);

    const frontendRoutes = [
      ['apmath-home/index.html', 'AP Math public site', 'main'],
      ['eie-home/index.html', 'EIE public site', 'main'],
      ['cmath-home/index.html', 'Cmath public site', 'main'],
      ['apmath/index.html', 'APMS application entry', 'main#app-root'],
      ['eie/index.html', 'EIE application entry', 'main#eie-app'],
      ['archive/index.html', 'Archive legacy entry', 'body'],
    ];
    const frontendChecks = [];
    for (const [route, label, selector] of frontendRoutes) {
      stage = label;
      await send('Page.navigate', { url: `http://127.0.0.1:${port}${basePath}${route}` });
      await waitFor(`document.readyState==='complete'&&document.querySelector(${JSON.stringify(selector)})`, label);
      const result = await evaluate(`({title:document.title,failedScripts:window.__pagesSmokeScriptErrors||[],target:!!document.querySelector(${JSON.stringify(selector)})})`);
      if (!result.target || result.failedScripts.length)
        throw new Error(`${label} did not load all local runtime scripts: ${JSON.stringify(result)}`);
      frontendChecks.push({ route, title: result.title, scripts: 'loaded' });
    }

    stage = 'Archive 2 canonical files';
    const archiveWorkspace = `http://127.0.0.1:${port}${basePath}archive/workspace.html?view=home`;
    await send('Page.navigate', { url: archiveWorkspace });
    await waitFor('window.Archive2Canonical && window.Archive2Canonical.loadInputBundle', 'Archive 2.0 runtime modules');
    const canonical = await evaluate(`(async()=>{
      const read = window.APArchiveData?.fetch || window.fetch.bind(window);
      const bundle = await window.Archive2Canonical.loadInputBundle((url)=>read(url,{cache:'no-cache'}), document.baseURI);
      const sourceIndexResponse = await read(new URL('data/archive2-source-verification-index.json', document.baseURI));
      if (!sourceIndexResponse.ok) throw new Error('source verification index HTTP '+sourceIndexResponse.status);
      const sourceIndex = await sourceIndexResponse.json();
      // The shard path is derived from the source file (prefix + sha256(sourceFile) + ".json").
      const firstSource = sourceIndex.files?.[0];
      let shardPath = firstSource?.path;
      if (!shardPath && firstSource?.sourceFile) {
        const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(firstSource.sourceFile));
        shardPath = 'data/archive2-source-verification/v1/' + Array.from(new Uint8Array(digest), (v) => v.toString(16).padStart(2, '0')).join('') + '.json';
      }
      const shardResponse = shardPath ? await read(new URL(shardPath, document.baseURI)) : null;
      const consumerResponse = await read(new URL('data/generated-lite-consumer/v1/index.json', document.baseURI));
      if (!consumerResponse.ok) throw new Error('generated consumer index HTTP '+consumerResponse.status);
      const consumerIndex = await consumerResponse.json();
      const consumerShardPath = consumerIndex.records?.find(row=>row.shard)?.shard;
      const consumerShard = consumerShardPath ? await read(new URL(consumerShardPath, document.baseURI)) : null;
      return {
        canonicalProjectionVersion: bundle.projectionVersion,
        canonicalMasterRecords: bundle.resources[window.Archive2Canonical.CANONICAL_MASTER_PATH]?.records?.length || 0,
        sourceShardCount: sourceIndex.files?.length || 0,
        sourceShardStatus: shardResponse?.status || 0,
        generatedConsumerRows: consumerIndex.recordCount || consumerIndex.records?.length || 0,
        generatedShardStatus: consumerShard?.status || 0,
      };
    })()`);
    if (!canonical.canonicalProjectionVersion || canonical.canonicalMasterRecords < 1 ||
        canonical.sourceShardCount < 1 || canonical.sourceShardStatus !== 200 ||
        canonical.generatedConsumerRows < 1 || canonical.generatedShardStatus !== 200)
      throw new Error(`Runtime file closure failed under the Pages base path: ${JSON.stringify(canonical)}`);

    const sourceFile = 'original/high/h2/1final/22_매산고_1학기_기말_고2_기하_기출.js';
    const archive1Modes = [];
    for (const mode of ['exam', 'sol', 'ans']) {
      stage = `Archive 1 ${mode} render`;
      const params = new URLSearchParams({ data: `exams/${sourceFile}`, mode });
      await send('Page.navigate', { url: `http://127.0.0.1:${port}${basePath}archive/engine.html?${params}` });
      await waitFor(`typeof AppState!=='undefined'&&AppState.mode===${JSON.stringify(mode)}&&AppState.data.length>0&&JSON.parse(document.documentElement.dataset.apPrintReadiness||'{}').state==='RENDER_READY'`, `Archive 1 ${mode} original exam render`);
      const rendered = await evaluate(`(async()=>{const result=await window.__AP_RENDER_READY__;const images=[...document.querySelectorAll('#print-area img')].map(image=>({loaded:image.complete&&image.naturalWidth>0,width:image.naturalWidth}));return {mode:AppState.mode,questions:AppState.data.length,pages:document.querySelectorAll('#print-area .page').length,render:result,images};})()`);
      if (rendered.mode !== mode || rendered.questions < 1 || rendered.pages < 1 || rendered.render?.ok !== true || rendered.images.some((image) => !image.loaded))
        throw new Error(`Archive 1 ${mode} render or image asset failed: ${JSON.stringify(rendered)}`);
      archive1Modes.push({ mode: rendered.mode, questions: rendered.questions, pages: rendered.pages, images: rendered.images.length });
    }
    const renderedImages = archive1Modes.reduce((sum, item) => sum + item.images, 0);
    if (renderedImages > 0 && examImageRequests.length < 1)
      throw new Error('Archive 1 rendered exam images but none was requested from img.wangjiedu.com (exam images are served from R2)');

    stage = 'student similar-question lookup';
    await send('Page.navigate', { url: `http://127.0.0.1:${port}${basePath}apmath/student/` });
    await waitFor(`location.pathname === ${JSON.stringify(basePath + 'apmath/student/')} && window.StudentSelfStudyType && window.StudentSelfStudyView`, 'student similar-question modules');
    const studentType = await evaluate(`(async()=>{
      const type = window.StudentSelfStudyType;
      const read = window.APArchiveData?.fetch || window.fetch.bind(window);
      const index = await type.loadIndex(read, location.href);
      if (!index?.shards.length) throw new Error('packaged student-type index could not be loaded');
      const selected = index.shards.find(row => row.ck.startsWith('중2|')) || index.shards[0];
      const response = await read(new URL(type.INDEX_PATH.replace('index.json', selected.path), location.href));
      if (!response.ok) throw new Error('packaged student-type shard HTTP ' + response.status);
      const shard = type.decodeShard(await response.json());
      const candidates = shard?.rows.filter(row => [shard.byTpl.get(row.tpl), shard.byPt.get(row.pt)]
        .some(peers => peers?.some(peer => peer.offer && peer.file !== row.file))) || [];
      for (const row of candidates.slice(0, 3)) {
        const exam = { assignment_id: 'pages-student-type-smoke', archive_file: row.file, is_submitted: true };
        if (!type.canOffer(index, exam, [row.ordinal])) continue;
        const result = await type.loadRound({ index, exam, wrongNumbers: [row.ordinal], exams: [], studentId: 'pages-smoke',
          fetchImpl: read, baseUrl: location.href, storage: null, refresher: null });
        if (!result.failed && result.questions.length) return { shard: selected.path, questions: result.questions.length };
      }
      throw new Error('student similar-question lookup could not open a question from the staged site');
    })()`);

    const fetchedData = await evaluate('window.__pagesSmokeArchiveDataRequests || 0');
    const descriptor = path.join(siteRoot, 'archive/data-release-v1.json');
    const manifest = fs.existsSync(descriptor) && JSON.parse(fs.readFileSync(descriptor, 'utf8')).manifest;
    if (manifest && fetchedData < 3)
      throw new Error('The staged student lookup did not use the archive R2 manifest');
    console.log('ARCHIVE_PAGES_SITE_CHROME_PASS ' + JSON.stringify({
      basePath, hub, frontendChecks, canonicalProjectionVersion: canonical.canonicalProjectionVersion,
      canonicalMasterRecords: canonical.canonicalMasterRecords,
      sourceVerificationShards: canonical.sourceShardCount,
      sourceShardStatus: canonical.sourceShardStatus,
      generatedConsumerRows: canonical.generatedConsumerRows,
      generatedShardStatus: canonical.generatedShardStatus,
      studentType,
      archive1Modes,
      examImageRequestsFromR2: examImageRequests.length,
      publicDataRequestsFromR2: fetchedData + publicDataRequests.length,
      apiMode: 'in-memory GET fixtures; non-read-only methods rejected',
      liveApiIntegration: false,
      readOnly: true,
    }));
  } finally {
    if (socket) socket.close();
    browser.kill('SIGTERM');
    await new Promise((resolve) => server.close(resolve));
    try { fs.rmSync(tempProfile, { recursive: true, force: true }); } catch { /* best-effort Chrome profile cleanup */ }
  }
}

module.exports = { waitForChromePage, cdpFailure };
if (require.main === module) {
  main().catch((error) => {
    console.error('ARCHIVE_PAGES_SITE_CHROME_FAIL', error);
    process.exitCode = 1;
  });
}
