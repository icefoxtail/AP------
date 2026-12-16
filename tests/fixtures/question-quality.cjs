'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { applyD1Script, applyFixtureStatement } = require('../helpers/d1-fixture-sql.cjs');
const { createLocalStudentWorker } = require('../student-portal-accessibility-worker.cjs');
const root = path.resolve(__dirname, '../..');
const file = 'original/middle/m2/2final/26_검수중_기말_중2_기출.js';
const sha = text => crypto.createHash('sha256').update(text).digest('hex');
const assignment = 'qa-navigation-complete';
const classId = 'qa-navigation-class';
const post = (data, headers) => ({ method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(data) });
const bearer = session => ({ Authorization: 'Bearer ' + session.session_token });
const endpoint = 'student-portal/question-reports';
const uid = n => 'qid_v1_' + sha(file + '#' + n);

async function fixture(enabled = true) {
  const w = await createLocalStudentWorker(root, { questionReportSecret: enabled ? crypto.randomBytes(32).toString('hex') : null });
  try {
    const { db, request, identity } = w;
    await applyFixtureStatement(db, 'ALTER TABLE class_exam_assignments ADD COLUMN cancelled_at TEXT');
    for (const name of ['Stage7a operation memos teacher.sql', '20260918_class_progress_phases.sql', '20261216_question_quality_reports.sql']) {
      await applyD1Script(db, fs.readFileSync(path.join(root, 'apmath/worker-backup/worker/migrations', name), 'utf8'));
    }
    const password = crypto.randomBytes(14).toString('hex');
    await db.prepare("INSERT INTO teachers(id,name,login_id,password_hash,role) VALUES ('qa-admin','검수 원장','qa-admin',?,'admin')").bind(sha(password)).run();
    const admin = await (await request('auth/login', post({ login_id: 'qa-admin', password }))).json();
    const student = await (await request('student-portal/auth', post({ name: identity.name, pin: identity.pin }))).json();
    if (!admin.session_token || !student.student_token) throw new Error('Local fixture login failed');
    const snapshot = JSON.parse((await db.prepare('SELECT mixed_payload_json FROM class_exam_assignments WHERE id=?').bind(assignment).first()).mixed_payload_json);
    snapshot.meta.questionUids = [uid(1), uid(2)];
    snapshot.meta.sourceArchiveFile = file;
    snapshot.questions.forEach((q, index) => Object.assign(q, { questionUid: uid(index+1), sourceArchiveFile: file, sourceOrdinal: index+1 }));
    for (const id of [assignment, 'qa-navigation-second']) {
      await db.prepare('UPDATE class_exam_assignments SET mixed_payload_json=?,archive_file=? WHERE id=?').bind(JSON.stringify(snapshot), file, id).run();
      for (const n of [1, 2]) await db.prepare(`INSERT INTO class_exam_assignment_questions
        (assignment_id,order_no,question_uid,source_archive_file,source_question_ordinal,source_fingerprint,metadata_hash,resolution_status)
        VALUES (?,?,?,?,?,?,?,'VERIFIED')`).bind(id,n,uid(n),file,n,sha('issued-'+n),sha('meta-'+n)).run();
    }
    return Object.assign(w, { admin, student, studentHeaders: { 'X-Student-Token': student.student_token } });
  } catch (error) {
    await w.dispose();
    throw error;
  }
}
module.exports = { root, fixture, post, bearer, assignment, classId, endpoint, uid, file, sha };
