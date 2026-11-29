// 아카이브가 보낸 POST 본문 vs 같은 by-class 자료로 ClinicIssueCore를 APMS 방식(선택 학생 전부 + defaultTitle)으로 직접 부른 결과
const fs = require('fs');
const WT = 'D:/AP-worktrees/clinic-issue2-20261129';
global.window = global;
const core = require(`${WT}/shared/clinic/clinic-issue-core.js`);
const Core = core.buildWrongClinicRequest ? core : (global.ClinicIssueCore || core);
require(`${WT}/archive/archive2-clinic-model.js`);
const Model = global.Archive2ClinicModel || require(`${WT}/archive/archive2-clinic-model.js`);
const creds = require('./creds.json');
const strip = (o) => JSON.parse(JSON.stringify(o, (k, v) => (/^(generatedAt|createdAt|created_at|generated_at|requestId|request_id)$/.test(k) ? undefined : v)));
(async () => {
  const j = await (await fetch('http://127.0.0.1:8788/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ login_id: creds.login_id, password: creds.password }) })).json();
  const h = { Authorization: 'Bearer ' + j.session_token };
  const byClass = await (await fetch('http://127.0.0.1:8788/api/exam-sessions/by-class?class=c1', { headers: h })).json();
  const classes = (await (await fetch('http://127.0.0.1:8788/api/qr-classes', { headers: h })).json()).classes;
  const db = Model.buildIssueDb({ classId: 'c1', classes, byClass });
  const ctx = { db, now: () => new Date() };
  const posts = JSON.parse(fs.readFileSync('./posts.json', 'utf8')).filter((p) => !p.fail).map((p) => JSON.parse(p.body));
  const groups = Core.getClassExamGroups(ctx, 'c1');
  for (const [i, mode] of [[0, 'student'], [1, 'class']]) {
    const sent = posts[i];
    const examKeys = groups.filter((g) => !g.examDate || g.examDate >= '2026-10-29').map((g) => g.examKey);
    const chosen = ['s1', 's2', 's3', 's4'];
    const payload = Core.buildPayload(ctx, 'c1', { mode, selectedExamKeys: examKeys, selectedStudentIds: chosen, headerOptions: { title: sent.title } });
    const apms = Core.buildWrongClinicRequest(ctx, 'c1', payload, chosen, { defaultTitle: () => sent.title });
    const a = JSON.stringify(strip(sent)), b = JSON.stringify(strip(apms));
    console.log(mode, 'same:', a === b, 'targets sent', sent.targets.map((t) => t.student_id).join(','), '| apms-style', apms.targets.map((t) => t.student_id).join(','));
    if (a !== b) {
      const sa = strip(sent), sb = strip(apms);
      for (const k of new Set([...Object.keys(sa), ...Object.keys(sb)])) if (JSON.stringify(sa[k]) !== JSON.stringify(sb[k])) console.log('  diff key', k, JSON.stringify(sa[k]).slice(0, 200), '||', JSON.stringify(sb[k]).slice(0, 200));
    }
  }
})();
