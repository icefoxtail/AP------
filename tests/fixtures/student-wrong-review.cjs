'use strict';

// Synthetic data only. The normal archive-data-delivery reader still resolves
// SHA-256 lookups, checks JS integrity and reads the published split type index.
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { applyD1Script } = require('../helpers/d1-fixture-sql.cjs');
const { createLocalStudentWorker } = require('../student-portal-accessibility-worker.cjs');

const assignment = 'qa-navigation-pending';
const classId = 'qa-navigation-class';
const prefix = 'middle/m2/2final/';
const original = 'original/' + prefix + '26_검수중_2학기_기말_중2_기출.js';
const closed = 'original/' + prefix + 'qa-unsubmitted.js';
const tpl = 'original/' + prefix + 'qa-template.js';
const pt = 'original/' + prefix + 'qa-type.js';
const direct = n => 'similar/' + prefix + '26_검수중_2학기_기말_중2_유사' + n + '.js';
const sha = value => createHash('sha256').update(value).digest('hex');
const source = set => ({0:original, tpl, pt, closed})[set] || direct(set);
const uid = (set, id = 1) => 'qid_v1_' + sha(source(set).normalize('NFC') + '#' + id);
const types = 'archive/data/archive2-catalog-shards-v1/student-type/';

function question(set, id) {
  const label = ({0:'원문', tpl:'세부유형', pt:'같은유형', closed:'미제출보호'})[set] || '연결유사' + set;
  const offset = ({tpl:6, pt:7, closed:8})[set] || set;
  const a = 2 + 4 * offset + id, b = id + 1, sum = a + b;
  return { id, questionUid: uid(set, id), sourceOrdinal: id, sourceQuestionNo: String(id),
    ...(Number.isInteger(set) && set > 0 ? { sourceQuestionUid: uid(0, id) } : {}),
    content: label + ' ' + id + '번: ' + a + ' + ' + b + '의 값은?',
    ...(set === 0 && id === 2
      ? { type:'subjective', answer:String(sum) }
      : { choices: [-1, 0, 1, 2, 3].map(d => String(sum + d)), answer: '②' }),
    solution: '두 수를 더하면 ' + a + ' + ' + b + ' = ' + sum + '입니다.' };
}

function release(root, rounds = 3) {
  const api = require(path.join(root, 'archive/archive-data-delivery.js'));
  const schemaVersion = 'archive2-student-type-v1', ck = '중2|M2';
  const entries = [original, tpl, pt, closed];
  const digests = [];
  // Release 2 adds one eligible direct exercise and an equally well-linked
  // one on administrative hold. A correct chooser must skip the latter.
  const blockedPositions = rounds >= 5 ? [direct(5) + '#1'] : [];
  const indexVersion = 'fixture-' + rounds;
  const raw = new Map([
    ['archive/data/similar-links-v1.json', { version: 1, map: { [original]: Array.from({ length: rounds }, (_, i) => [direct(i + 1), 4]) } }],
    [types + 'index.json', { schemaVersion, indexVersion, blockedPositions, shards: [{ ck, path: 'm2.json' }], files: Object.fromEntries(entries.map(f => [f, 0])) }],
    [types + 'm2.json', { schemaVersion, indexVersion, ck, files: entries, digests, keys: ['TPL_X', 'PT_X', 'TPL_Y'], items: [
      [0, 1, '1', 0, 1, 7, 3, uid(0).slice(7)],
      [1, 1, '1', 0, 1, 7, 3, uid('tpl').slice(7)],
      [2, 1, '1', 2, 1, 7, 3, uid('pt').slice(7)],
      [3, 1, '1', 0, 1, 7, 3, uid('closed').slice(7)]
    ] }],
    ['archive/data/question_metadata.json', { records: [] }]
  ]);
  for (const set of ['tpl', 'pt', 'closed', ...Array.from({ length: rounds + 1 }, (_, i) => i)]) {
    const file = source(set);
    const bank = Array.from({ length: Number.isInteger(set) ? 4 : 1 }, (_, i) => question(set, i + 1));
    if (entries.includes(file)) digests[entries.indexOf(file)] = sha(JSON.stringify(bank));
    raw.set('archive/exams/' + file, 'window.questionBank = ' + JSON.stringify(bank) + ';');
  }
  const objects = new Map(), buckets = Array(256).fill(null);
  function publish(key, value, logical) {
    const body = Buffer.from(typeof value === 'string' ? value : JSON.stringify(value));
    const digest = sha(body);
    objects.set(api.R2_BASE + key(digest), { body, logical, contentType: api.contentType(logical) });
    return [digest, body.length];
  }
  for (const [logical, value] of raw) {
    const bucket = parseInt(sha(logical).slice(0, 2), 16);
    (buckets[bucket] ||= {})[logical] = publish(d => api.objectKey(logical, d), value, logical);
  }
  const lookups = buckets.map(files => files && publish(api.bucketKey, { schemaVersion: api.SCHEMA, files }, 'lookup.json')[0]);
  const manifest = publish(api.manifestKey, { schemaVersion: api.SCHEMA, lookups }, 'manifest.json')[0];
  return { descriptor: { schemaVersion: api.SCHEMA, manifest }, objects, rounds };
}

async function fixture(root) {
  const blocked = [];
  const w = await createLocalStudentWorker(root, {
    outboundService: request => {
      blocked.push(new URL(request.url).hostname);
      return new Response('No external traffic in acceptance tests', { status: 403 });
    }
  });
  w.blocked = blocked;
  const { db } = w;
  try {
    for (const name of ['Stage7a operation memos teacher.sql', '20260918_class_progress_phases.sql']) {
      await applyD1Script(db, fs.readFileSync(path.join(root, 'apmath/worker-backup/worker/migrations', name), 'utf8'));
    }
    await db.batch([
      db.prepare("UPDATE exam_sessions SET exam_date='2026-01-01' WHERE id='qa-navigation-session'"),
      db.prepare("UPDATE class_exam_assignments SET question_count=4, archive_file=?, source_type='original', exam_title='오답 복습 검수' WHERE id=?")
        .bind('exams/' + original, assignment),
      db.prepare("UPDATE class_exam_assignments SET question_count=1, archive_file=?, mixed_payload_json='', source_type='original' WHERE id='qa-navigation-second'")
        .bind('exams/' + closed),
      ...[1, 2, 3, 4].map(n => db.prepare('INSERT INTO class_exam_assignment_questions (assignment_id, order_no, question_uid, source_archive_file, source_question_no, source_question_ordinal, resolution_status) VALUES (?,?,?,?,?,?,?)')
        .bind(assignment, n, uid(0, n), original, String(n), n, 'VERIFIED'))
    ]);
    return w;
  } catch (error) {
    await w.dispose();
    throw error;
  }
}

module.exports = { fixture, release, assignment, classId, original, closed, direct, types, uid };
