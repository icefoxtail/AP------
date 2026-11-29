// 로컬 전용: Miniflare(로컬 D1·R2 에뮬레이션) + 정적 서버. 원격 연결 없음.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { createRequire } = require('module');
const WT = 'D:/AP-worktrees/clinic-issue2-20261129';
const workerDir = path.join(WT, 'apmath/worker-backup/worker');
const req2 = createRequire(path.join(workerDir, 'package.json'));
const { Miniflare } = req2('miniflare');
const { build } = req2('esbuild');
const VDIR = 'D:/AI_WS/tmp/clinic-issue-verify';
const API_PORT = 8788, STATIC_PORT = 8793;

function splitSql(sql) {
  return sql.split(/;\s*\n/).map((s) => s.replace(/^\s*--.*$/gm, '').trim()).filter(Boolean);
}
const ymd = (d) => d.toISOString().slice(0, 10);

(async () => {
  const bundle = await build({ entryPoints: [path.join(workerDir, 'index.js')], bundle: true, write: false, format: 'esm', platform: 'browser', external: ['cloudflare:*', 'node:*'], logLevel: 'error' });
  const persist = path.join(VDIR, 'state');
  const fresh = !fs.existsSync(path.join(persist, 'seeded'));
  const mf = new Miniflare({ modules: true, script: bundle.outputFiles[0].text, compatibilityDate: '2026-07-11', compatibilityFlags: ['nodejs_compat'],
    d1Databases: ['DB'], d1Persist: path.join(persist, 'd1'), r2Buckets: ['D1_BACKUP_BUCKET', 'HOMEWORK_PHOTO_BUCKET', 'EXAM_PDF_BUCKET'], r2Persist: path.join(persist, 'r2'),
    bindings: { ARCHIVE_PUBLIC_BASE_URL: `http://127.0.0.1:${STATIC_PORT}/archive`, ARCHIVE2_ENABLED: 'true' } });
  const db = await mf.getD1Database('DB');
  if (fresh) {
    for (const s of splitSql(fs.readFileSync(path.join(workerDir, 'schema.sql'), 'utf8'))) {
      try { await db.prepare(s).run(); } catch (e) { if (!/duplicate column|already exists/.test(e.message)) console.log('schema skip:', e.message.slice(0, 120)); }
    }
    const creds = JSON.parse(fs.readFileSync(path.join(VDIR, 'creds.json'), 'utf8'));
    const hash = crypto.createHash('sha256').update(creds.password).digest('hex');
    const today = new Date();
    const d1 = ymd(new Date(today - 9 * 864e5)), d2 = ymd(new Date(today - 2 * 864e5)), dOld = ymd(new Date(today - 60 * 864e5));
    const F1 = 'exams/original/middle/m2/2mid/19_신흥중_2학기_중간_중2_수학.js';
    const F2 = 'exams/original/middle/m2/2mid/18_동산중_2학기_중간_중2_수학.js';
    const st = [
      ['INSERT INTO teachers (id,name,login_id,password_hash,role) VALUES (?,?,?,?,?)', ['t_verify', '검수 선생님', creds.login_id, hash, 'teacher']],
      ['INSERT INTO classes (id,name,grade,teacher_name,is_active) VALUES (?,?,?,?,1)', ['c1', '중2A', '중2', '검수 선생님']],
      ['INSERT INTO classes (id,name,grade,teacher_name,is_active) VALUES (?,?,?,?,1)', ['c2', '중2B', '중2', '다른 선생님']],
      ['INSERT INTO teacher_classes VALUES (?,?)', ['t_verify', 'c1']],
    ];
    const names = ['김하늘', '이도윤', '박서준', '최유나', '정민재'];
    names.forEach((n, i) => { st.push(['INSERT INTO students (id,name,school_name,grade,status,student_pin) VALUES (?,?,?,?,?,?)', [`s${i + 1}`, n, '테스트중', '중2', '재원', i === 0 ? creds.student_pin : null]]); st.push(['INSERT INTO class_students VALUES (?,?)', ['c1', `s${i + 1}`]]); });
    st.push(['INSERT INTO students (id,name,school_name,grade,status) VALUES (?,?,?,?,?)', ['x1', '다른반학생', '테스트중', '중2', '재원']]);
    st.push(['INSERT INTO class_students VALUES (?,?)', ['c2', 'x1']]);
    const asg = [['a1', d1, '2학기 중간 대비 1회', F1], ['a2', d2, '2학기 중간 대비 2회', F2], ['a3', dOld, '9월 단원평가', F2]];
    asg.forEach(([id, d, t, f]) => st.push(['INSERT INTO class_exam_assignments (id,class_id,exam_title,exam_date,question_count,archive_file) VALUES (?,?,?,?,?,?)', [id, 'c1', t, d, 20, f]]));
    st.push(['INSERT INTO class_exam_assignments (id,class_id,exam_title,exam_date,question_count,archive_file) VALUES (?,?,?,?,?,?)', ['bx', 'c2', '다른반 시험', d2, 20, F1]]);
    // s3 = 오답 0
    const w = { a1: [[2, 5, 7], [2, 9], [], [3, 5, 11], [2]], a2: [[1, 4], [], [], [1, 2, 6], [4]], a3: [[1], [1], [], [1], [1]] };
    for (const [aid, d, t, f] of asg) names.forEach((_, i) => {
      const sid = `es_${aid}_s${i + 1}`;
      st.push(['INSERT INTO exam_sessions (id,student_id,exam_title,score,exam_date,question_count,class_id,archive_file) VALUES (?,?,?,?,?,?,?,?)', [sid, `s${i + 1}`, t, 80, d, 20, 'c1', f]]);
      w[aid][i].forEach((q) => st.push(['INSERT INTO wrong_answers (session_id,question_id,student_id) VALUES (?,?,?)', [sid, String(q), `s${i + 1}`]]));
    });
    st.push(['INSERT INTO exam_sessions (id,student_id,exam_title,score,exam_date,question_count,class_id,archive_file) VALUES (?,?,?,?,?,?,?,?)', ['es_bx_x1', 'x1', '다른반 시험', 50, d2, 20, 'c2', F1]]);
    st.push(['INSERT INTO wrong_answers (session_id,question_id,student_id) VALUES (?,?,?)', ['es_bx_x1', '3', 'x1']]);
    await db.batch(st.map(([s, b]) => db.prepare(s).bind(...b)));
    fs.writeFileSync(path.join(persist, 'seeded'), new Date().toISOString());
    console.log('seeded', d1, d2, dOld);
  }
  const log = [];
  http.createServer(async (req, res) => {
    const chunks = []; for await (const c of req) chunks.push(c);
    const body = Buffer.concat(chunks);
    const url = new URL(req.url, `http://127.0.0.1:${API_PORT}`);
    if (url.pathname === '/__sql') {
      try { const r = await db.prepare(body.toString()).all(); res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(r.results)); }
      catch (e) { res.writeHead(500); return res.end(e.message); }
    }
    const headers = {}; for (const [k, v] of Object.entries(req.headers)) if (k !== 'host') headers[k] = v;
    try {
      const r = await mf.dispatchFetch(`http://127.0.0.1:${API_PORT}${url.pathname}${url.search}`, { method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : body });
      const buf = Buffer.from(await r.arrayBuffer());
      const h = {}; r.headers.forEach((v, k) => { h[k] = v; });
      h['access-control-allow-origin'] = '*'; h['access-control-allow-headers'] = '*'; h['access-control-allow-methods'] = '*';
      res.writeHead(r.status, h); res.end(buf);
      console.log('API', req.method, url.pathname, r.status);
    } catch (e) { res.writeHead(502); res.end(String(e)); console.log('API ERR', e.message); }
  }).listen(API_PORT, '127.0.0.1', () => console.log('api ready', API_PORT));
  const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
  http.createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    let file = path.join(WT, decodeURIComponent(url.pathname));
    if (!file.startsWith(path.normalize(WT))) { res.writeHead(403); return res.end(); }
    fs.stat(file, (err, s) => { if (!err && s.isDirectory()) file = path.join(file, 'index.html');
      fs.readFile(file, (e, data) => { if (e) { res.writeHead(404); return res.end('nf'); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }); res.end(data); }); });
  }).listen(STATIC_PORT, '127.0.0.1', () => console.log('static ready', STATIC_PORT));
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
