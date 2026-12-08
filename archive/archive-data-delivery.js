(function attachArchiveDataDelivery(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root?.document?.currentScript?.src) {
    const archiveBase = new URL('./', root.document.currentScript.src);
    const reader = api.createReader({ archiveBase, browserBase: root.document.baseURI });
    root.APArchiveData = Object.freeze({
      ...reader,
      fresh: () => api.createReader({ archiveBase, browserBase: root.document.baseURI }),
      async loadScript(source) {
        const url = await reader.resolve(source);
        return new Promise((resolve, reject) => {
          const script = root.document.createElement('script');
          if (url.startsWith(api.R2_BASE)) {
            const digest = url.slice(api.R2_BASE.length).match(/^objects\/([a-f0-9]{64})\.js$/)?.[1];
            if (!digest) { reject(new Error('ARCHIVE_DATA_SCRIPT_KEY: ' + source)); return; }
            script.crossOrigin = 'anonymous';
            script.integrity = api.scriptIntegrity(digest);
          }
          script.src = url;
          script.onload = () => { script.remove(); resolve(); };
          script.onerror = () => { script.remove(); reject(new Error('ARCHIVE_DATA_SCRIPT_LOAD_FAILED: ' + source)); };
          root.document.head.appendChild(script);
        });
      },
      async rewriteImage(image) {
        const source = image.getAttribute('src');
        if (!source) return;
        const url = await reader.resolve(source);
        if (url === source) return;
        image.crossOrigin = 'anonymous';
        image.setAttribute('src', url);
      },
    });
  }
})(typeof globalThis === 'undefined' ? this : globalThis, function archiveDataDelivery() {
  'use strict';

  const SCHEMA = 'apmath-archive-public-data-v1';
  const DESCRIPTOR = 'archive/data-release-v1.json';
  const R2_BASE = 'https://img.wangjiedu.com/archive-public/v1/';
  const SHA = /^[0-9a-f]{64}$/;
  const CANONICAL_MASTER = 'docs/rules/01_CANONICAL/taxonomy/rpm-primary-v1.0/00_POLICY/CANONICAL_MASTER.json';
  const DATA_PATH = /^archive\/(?:exams|data|assets|generated\/lite|_generated\/intelligence)\//;
  const ROOT_DATA_FILES = new Set(['archive/db.js', 'archive/question-identity.js', 'archive/question-index.js']);
  const KNOWN_TYPES = Object.freeze({
    js: 'text/javascript; charset=utf-8',
    json: 'application/json; charset=utf-8',
    svg: 'image/svg+xml',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
    gif: 'image/gif',
    avif: 'image/avif',
    pdf: 'application/pdf',
  });

  function contentType(path) {
    return KNOWN_TYPES[path.split('.').at(-1).toLowerCase()] || 'application/octet-stream';
  }

  function isPublicDataPath(path) {
    if (typeof path !== 'string' || /[\\\x00-\x1f\x7f?#]/.test(path) ||
        path.split('/').some(part => !part || part === '..' || part === '.')) return false;
    return path === CANONICAL_MASTER || ROOT_DATA_FILES.has(path) ||
      (DATA_PATH.test(path) && !path.startsWith('archive/assets/images/'));
  }

  function objectKey(path, digest) {
    if (!isPublicDataPath(path) || !SHA.test(digest)) throw new Error('Invalid published archive path or digest');
    const ext = path.split('/').at(-1).split('.').at(-1).toLowerCase();
    return 'objects/' + digest + '.' + (Object.hasOwn(KNOWN_TYPES, ext) ? ext : 'bin');
  }

  function bucketKey(digest) {
    if (!SHA.test(digest)) throw new Error('Invalid archive lookup digest');
    return 'lookups/' + digest + '.json';
  }

  function manifestKey(digest) {
    if (!SHA.test(digest)) throw new Error('Invalid archive data manifest digest');
    return 'manifests/' + digest + '.json';
  }

  function scriptIntegrity(digest) {
    return 'sha256-' + btoa(String.fromCharCode(...digest.match(/../g).map(byte => parseInt(byte, 16))));
  }

  async function sha256(bytes) {
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  }

  function publicPath(input, siteBase, browserBase) {
    const url = new URL(input, browserBase);
    if (url.origin !== siteBase.origin || url.username || url.password || !url.pathname.startsWith(siteBase.pathname)) return null;
    let relative;
    try {
      const parts = url.pathname.slice(siteBase.pathname.length).split('/').map(decodeURIComponent);
      if (parts.some(part => part.includes('/'))) return null;
      relative = parts.join('/');
    } catch { return null; }
    return isPublicDataPath(relative) ? relative : null;
  }

  function createReader({ archiveBase, browserBase = archiveBase, fetcher = (...args) => globalThis.fetch(...args) }) {
    const siteBase = new URL('../', archiveBase);
    const buckets = new Map();
    let manifestRequest;

    async function getManifestJson(key, expectedHash) {
      const response = await fetcher(R2_BASE + key, { cache: 'force-cache', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error('ARCHIVE_DATA_INDEX_HTTP_' + response.status);
      const bytes = await response.arrayBuffer();
      if (await sha256(bytes) !== expectedHash) throw new Error('ARCHIVE_DATA_INDEX_DIGEST_MISMATCH');
      const doc = JSON.parse(new TextDecoder().decode(bytes));
      if (doc.schemaVersion !== SCHEMA) throw new Error('ARCHIVE_DATA_INDEX_SCHEMA');
      return doc;
    }

    function openManifest() {
      if (!manifestRequest) manifestRequest = (async () => {
        const response = await fetcher(new URL(DESCRIPTOR, siteBase), { cache: 'no-cache', signal: AbortSignal.timeout(15000) });
        // Local fixtures and the previous live package serve their original same-origin files.
        if (response.status === 404) return null;
        if (!response.ok) throw new Error('ARCHIVE_DATA_RELEASE_HTTP_' + response.status);
        const descriptor = await response.json();
        if (descriptor.schemaVersion !== SCHEMA) throw new Error('ARCHIVE_DATA_RELEASE_SCHEMA');
        if (descriptor.manifest === null) return null;
        if (!SHA.test(descriptor.manifest)) throw new Error('ARCHIVE_DATA_RELEASE_SCHEMA');
        const index = await getManifestJson(manifestKey(descriptor.manifest), descriptor.manifest);
        if (!Array.isArray(index.lookups) || index.lookups.length !== 256 ||
            index.lookups.some(hash => hash !== null && !SHA.test(hash))) throw new Error('ARCHIVE_DATA_LOOKUP_INDEX');
        return index.lookups;
      })().catch(error => { manifestRequest = null; throw error; });
      return manifestRequest;
    }

    async function remoteUrl(relative) {
      const lookups = await openManifest();
      if (!lookups) return null;
      const partition = parseInt((await sha256(new TextEncoder().encode(relative))).slice(0, 2), 16);
      const hash = lookups[partition];
      if (!hash) return undefined;
      if (!buckets.has(hash)) {
        buckets.set(hash, getManifestJson(bucketKey(hash), hash).then(doc => {
          if (!doc.files || typeof doc.files !== 'object' || Array.isArray(doc.files)) throw new Error('ARCHIVE_DATA_LOOKUP_SCHEMA');
          return doc.files;
        }).catch(error => { buckets.delete(hash); throw error; }));
      }
      const files = await buckets.get(hash);
      const row = files[relative];
      if (!Object.hasOwn(files, relative)) return undefined;
      if (!Array.isArray(row) || !SHA.test(row[0]) || !Number.isSafeInteger(row[1]) || row[1] < 0)
        throw new Error('ARCHIVE_DATA_PATH_NOT_PUBLISHED: ' + relative);
      return R2_BASE + objectKey(relative, row[0]);
    }

    async function resolve(input) {
      const path = publicPath(input, siteBase, browserBase);
      if (!path) return String(input);
      const target = await remoteUrl(path);
      if (target === undefined) throw new Error('ARCHIVE_DATA_PATH_NOT_PUBLISHED: ' + path);
      return target || String(input);
    }

    async function fetch(input, init) {
      const method = init?.method ?? input?.method ?? 'GET';
      const url = input?.url ?? input;
      const logical = method === 'GET' || method === 'HEAD' ? publicPath(url, siteBase, browserBase) : null;
      const target = logical ? await remoteUrl(logical) : null;
      if (target === undefined) return new Response(null, { status: 404 });
      if (!target) return fetcher(input, init);
      return fetcher(target, {
        method, signal: init?.signal ?? input?.signal,
        cache: init?.cache === 'reload' ? 'reload' : 'force-cache',
        credentials: 'omit', redirect: 'error',
        ...(method === 'GET' && target.endsWith('.js') ? {
          integrity: scriptIntegrity(target.slice(-67, -3)),
        } : {}),
      });
    }

    return Object.freeze({ fetch, resolve });
  }

  return Object.freeze({ SCHEMA, DESCRIPTOR, R2_BASE, contentType, isPublicDataPath, objectKey, bucketKey, manifestKey, scriptIntegrity, createReader });
});
