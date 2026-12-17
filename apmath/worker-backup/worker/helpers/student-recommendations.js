// An authenticated first set of practice cards, never a candidate or archive
// lookup. This route and the switch for *issuing* a hidden paper are independent.
import { sha256hex } from './admin-db.js';
import { answerPolicySchemaReady, isRestrictedAnswerAssignment, projectAnswerVisibilitySnapshot } from './assignment-answer-policy.js';
import { normalizeSourceFileForUid } from './assessment-result-items.js';
import { readAndVerifySavedSnapshot, SAVED_PAPER_BATCH_ID } from './archive-saved-papers.js';
import { jsonResponse } from './response.js';
import { reviewScope } from './student-wrong-review.js';
import { resolveBatch } from './student-recommendation-assets.js';
import { configuredReviewIdentity, reviewIdentityKey, sealReviewIdentity } from './student-review-identity.js';

const hex = /^[a-f0-9]{64}$/;
const uid = /^qid_v1_[a-f0-9]{64}$/;
const token = /^[a-zA-Z0-9_-]{1,128}$/;
const bytes = text => new TextEncoder().encode(text).length;
const check = value => { if (!value) throw new Error('RECOMMENDATIONS_UNAVAILABLE'); };
const positive = (n, max = 80) => Number.isSafeInteger(n) && n >= 1 && n <= max;
const send = (status = 200, questions = []) => {
  const response = jsonResponse({ questions }, status);
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
};

function configuration(env) {
  const manifest = env.D09_RECOMMENDATIONS_MANIFEST_SHA256;
  const version = env.D09_RECOMMENDATIONS_CATALOG_VERSION;
  const root = env.D09_RECOMMENDATIONS_ROOT_SHA256;
  if (env.D09_RECOMMENDATIONS_ENABLED !== 'true' || !configuredReviewIdentity(env) || !hex.test(manifest) || !hex.test(root) ||
      !/^archive2-canonical-v1:[a-f0-9]{64}$/.test(version) ||
      typeof env.D09_RECOMMENDATION_RELEASE?.fetch !== 'function' || typeof env.D09_RECOMMENDATION_ASSETS?.get !== 'function') return null;
  return { manifest, version, root };
}

// Only affected pages advertise server selection. Do NOT make a missing client
// protection map "complete": older clients must keep their closed behavior.
export function guardedReviewMode(env, exams) {
  return configuration(env) && exams.some(e => isRestrictedAnswerAssignment(e) && !e.is_submitted &&
    !e.is_review_only && !e.student_hidden && !e.is_cancelled && !e.is_excluded && !e.is_replaced)
    ? { review_recommendations_mode: 'guarded-v1' } : {};
}

function privateReader(env) {
  // Service and read-only object bindings only. No external fetch, request
  // headers, query, student identifiers, original path or redirect forwarding.
  return async (key, signal) => {
    signal.throwIfAborted();
    if (key === 'archive/data-release-v1.json') {
      return env.D09_RECOMMENDATION_RELEASE.fetch(new Request('https://archive.invalid/' + key,
        { cache: 'no-store', redirect: 'manual', signal }));
    }
    check(/^recommendations\/v1\/[a-f0-9]{64}\.json$/.test(key));
    const object = await env.D09_RECOMMENDATION_ASSETS.get(key);
    check(object?.body && positive(object.size, 2 * 1024 * 1024));
    return new Response(object.body, { headers: { 'Content-Length': String(object.size) } });
  };
}

function fileOf(raw) {
  check(typeof raw === 'string' && !/[?#]/.test(raw));
  const file = normalizeSourceFileForUid(raw);
  check(file.length <= 420 && /^(?:original|similar|textbooks|types)\/[가-힣A-Za-z0-9./_-]+\.js$/u.test(file) &&
    file.split('/').every(x => x && x !== '.' && x !== '..'));
  return file;
}
function ref(row) {
  check(uid.test(row.uid) && hex.test(row.fingerprint) && positive(row.ordinal, 1000));
  return { uid: row.uid, file: fileOf(row.file), ordinal: row.ordinal, fingerprint: row.fingerprint };
}
const same = (a,b) => a.uid === b.uid && a.file === b.file && a.ordinal === b.ordinal && a.fingerprint === b.fingerprint;
const position = r => fileOf(r.file) + '#' + r.ordinal;
const stem = file => fileOf(file).replace(/^[^/]+\//, '').replace(/\.js$/i, '').replace(/_(?:기출|유사\d*)$/, '');
const keys = row => {
  check(positive(row.identity?.ordinal, 1000));
  return [row.uid, position(row), position(row.identity), row.fingerprint];
};
const validate = row => {
  check(same(ref(row), row) && Array.isArray(row.parents) && row.parents.length <= 8);
  keys(row);
  for (const parent of row.parents) {
    check(same(ref(parent), parent) && !parent.parents?.length);
    keys(parent);
  }
};
const textKey = value => value.normalize('NFC').replace(/\s+/gu, '');

// The exact same journal scope is used for recipient, exclusion, replacement,
// wrong_answers and active revision checks. This stricter subset also requires
// an explicitly linked result, current enrollment and an authoritative source.
function submitted(db, scope, studentId, assignmentId, number) {
  return db.prepare(`WITH e AS (
      SELECT i.student_id,i.assignment_id,i.session_id,i.class_id,i.order_no AS original_no,
        i.source_question_uid AS uid,i.source_archive_file AS file,i.source_question_ordinal AS ordinal,
        i.source_fingerprint AS fingerprint,i.result_status,t.updated_at AS submitted_at,
        gp.round_no,gp.input_hash
      FROM assessment_result_items i
      JOIN exam_sessions_live t ON t.id=i.session_id AND t.student_id=i.student_id
        AND t.assignment_id=i.assignment_id AND t.class_id=i.class_id
      LEFT JOIN exam_grade_projection gp ON gp.sid=t.id AND t.grade_active=1
      WHERE i.student_id=? AND i.assignment_id=? AND i.result_status IN ('wrong','partial')
        AND i.source_identity_status='VERIFIED' AND (?=0 OR i.order_no=?))
    SELECT e.*,h.revision,g.epoch,a.archive_file,a.archive2_snapshot_hash,a.updated_at,a.question_count,
      b.question_uid AS bridge_uid,b.source_archive_file AS bridge_file,b.source_question_ordinal AS bridge_ordinal,
      b.source_fingerprint AS bridge_fingerprint,b.resolution_status AS bridge_status
    FROM e ${scope.joins}
    LEFT JOIN class_exam_assignment_questions b ON b.assignment_id=e.assignment_id AND b.order_no=e.original_no
    WHERE ${scope.active} AND s.question_count=a.question_count AND a.source_type IN ('archive','mixed')
      AND EXISTS(SELECT 1 FROM class_students c JOIN students st ON st.id=c.student_id
        WHERE st.status IN ('재원','active') AND c.class_id=a.class_id AND c.student_id=e.student_id)
    ORDER BY e.original_no LIMIT 81`).bind(studentId, assignmentId, number, number);
}

// Never use a browser page or arbitrary client exclusion list as the source of
// protection. Read the ninth row to distinguish overflow from a complete scope.
function pending(db, studentId) {
  return db.prepare(`SELECT a.id,a.class_id,a.exam_date,a.archive_file,a.archive2_snapshot_hash,a.archive2_write_key,
      a.updated_at,a.source_type,a.exam_title,a.pdf_qpp,a.question_count AS issued_count,a.saved_paper_id,p.request_hash,p.released_at,
      s.question_count,s.title,s.grade,s.snapshot_hash,s.schema_version,s.owner_teacher_id,
      ctx.saved_paper_id AS context_paper,ctx.saved_paper_snapshot_hash AS context_snapshot,ctx.assignment_context_hash,ctx.output_context_hash,
      CASE WHEN length(CAST(ctx.context_json AS BLOB))<=65536 THEN ctx.context_json END context_json,
      CASE WHEN length(CAST(a.mixed_payload_json AS BLOB))<=262144 THEN a.mixed_payload_json END mixed_payload_json,
      NULLIF(a.mixed_payload_json,'') IS NOT NULL AS has_payload,
      CASE WHEN a.source_type IN ('d09_restricted_v1','mixed') AND length(CAST(s.snapshot_json AS BLOB))<=524288
           THEN s.snapshot_json END snapshot_json,
      CASE WHEN a.source_type IN ('d09_restricted_v1','mixed') THEN
        (SELECT json_group_array(json_array(q.order_no,q.question_uid,q.source_archive_file,q.source_question_ordinal,
          q.source_fingerprint,q.resolution_status)) FROM
          (SELECT * FROM class_exam_assignment_questions WHERE assignment_id=a.id ORDER BY order_no LIMIT 81) q)
      END bridge
    FROM class_exam_assignment_recipients r
    JOIN class_exam_assignments a ON a.id=r.assignment_id
    LEFT JOIN class_exam_answer_visibility_v1 p ON p.assignment_id=a.id
    LEFT JOIN archive_saved_papers s ON s.id=a.saved_paper_id
    LEFT JOIN archive2_assignment_context_snapshots ctx ON ctx.assignment_id=a.id
    WHERE r.student_id=? AND a.student_hidden=0 AND a.cancelled_at IS NULL
      AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_exclusions x WHERE x.assignment_id=a.id AND x.student_id=r.student_id)
      AND NOT EXISTS (SELECT 1 FROM class_exam_assignment_lifecycle_events le
        WHERE le.related_assignment_id=a.id AND le.operation='REPLACEMENT_ASSIGNMENT')
      AND ((a.source_type='d09_restricted_v1' AND NOT (p.released_at IS NOT NULL AND
            EXISTS(SELECT 1 FROM json_each(p.released_recipient_ids_json) j WHERE j.value=r.student_id)))
          OR NOT EXISTS (SELECT 1 FROM exam_sessions_live l WHERE l.grade_assignment_id=a.id AND l.student_id=r.student_id))
    ORDER BY a.id LIMIT 9`).bind(studentId);
}

function plainFile(a, count) {
  check(!a.has_payload || a.mixed_payload_json);
  const payload = a.mixed_payload_json ? JSON.parse(a.mixed_payload_json) : null;
  const actual = a.source_type === 'mixed' && a.saved_paper_id && payload?.meta?.actual100 === true;
  const file = fileOf(actual ? payload.meta.sourceArchiveFile : a.archive_file);
  check(file.startsWith('original/') && (actual || (a.source_type === 'archive' && !a.saved_paper_id)));
  if (a.mixed_payload_json) {
    check((actual || payload?.meta?.sourceKind === 'archive2-original') && fileOf(payload.meta.sourceArchiveFile) === file &&
      Array.isArray(payload.questions) && payload.questions.length === count &&
      payload.questions.every((q,i) => q && (!q.sourceArchiveFile || fileOf(q.sourceArchiveFile) === file) &&
        (q.sourceOrdinal == null || q.sourceOrdinal === i+1)));
  }
  return file;
}

// Compare immutable issuance and recipient context, stored source copy and
// each bridge identity. Normal Saved Papers use the original archive2.js seal;
// a hidden paper uses the independent problem-only seal. Never treat a legacy
// MIXED row or a client-provided copy as an unsigned list of exclusions.
async function verifiedHold(p, studentId, held, open, stems) {
  const restricted = isRestrictedAnswerAssignment(p);
  check(p.snapshot_json && p.mixed_payload_json && positive(p.issued_count) && p.issued_count === p.question_count &&
    p.context_paper === p.saved_paper_id && p.context_snapshot === p.snapshot_hash &&
    SAVED_PAPER_BATCH_ID.test(p.saved_paper_id) && p.exam_title === p.title &&
    (restricted ? hex.test(p.request_hash) : p.source_type === 'mixed' && p.request_hash === null));
  const { assignment, content, output, schemaVersion } = JSON.parse(p.context_json);
  check(schemaVersion === 'archive2-assignment-context-v1' && content.sourceKind === 'saved-paper' &&
    content.savedPaperId === p.saved_paper_id && content.snapshotHash === p.snapshot_hash &&
    assignment.classId === p.class_id && assignment.examDate === p.exam_date &&
    !assignment.relatedAssignmentId && assignment.qrTarget.identityKind === 'ASSIGNMENT_ID' &&
    assignment.assignmentWriteKey === p.archive2_write_key && assignment.operation === 'INITIAL_DISTRIBUTION' &&
    Array.isArray(assignment.targetStudentIds) && assignment.targetStudentIds.includes(studentId));
  const prefix = 'MIXED:archive2-saved-' + p.saved_paper_id + '-';
  const batch = p.archive_file.slice(prefix.length);
  check(p.archive_file.startsWith(prefix) && SAVED_PAPER_BATCH_ID.test(batch));
  const snapshot = await readAndVerifySavedSnapshot(p);
  const qpp = Number(snapshot.meta.qpp);
  const expectedOutput = { contractVersion:'archive2-output-envelope-v1',defaultMode:'exam',
    availableModes:restricted ? ['exam'] : ['exam','sol','ans'], qpp, includeQr:!restricted && snapshot.meta.includeQr === true,
    ...(restricted ? {} : { printHeaderOptions:snapshot.meta.printHeaderOptions || {} }) };
  check(p.pdf_qpp === qpp && JSON.stringify(output) === JSON.stringify(expectedOutput) &&
    await sha256hex(JSON.stringify(output)) === p.output_context_hash &&
    await sha256hex(JSON.stringify(assignment)) === p.assignment_context_hash &&
    await sha256hex(JSON.stringify([p.class_id,p.exam_date,p.archive_file])) === p.archive2_write_key);
  if (restricted) {
    const request = [p.owner_teacher_id,p.class_id,p.exam_date,p.saved_paper_id,batch,assignment.targetStudentIds];
    check(await sha256hex(JSON.stringify(request)) === p.request_hash &&
      await sha256hex(JSON.stringify([p.snapshot_hash,p.request_hash,p.mixed_payload_json])) === p.archive2_snapshot_hash &&
      projectAnswerVisibilitySnapshot(snapshot, p.title).examOnly === p.mixed_payload_json);
  } else {
    const payload = { questions:snapshot.questions, meta:snapshot.meta };
    if (JSON.parse(p.mixed_payload_json).meta?.actual100 === true) {
      const file = plainFile(p,p.issued_count);
      payload.meta = { ...snapshot.meta, actual100:true, sourceArchiveFile:file };
      open.push(file); // Whole original in print order: protect its entire family.
    }
    check(JSON.stringify(payload) === p.mixed_payload_json &&
      await sha256hex(JSON.stringify([p.title,p.archive_file,qpp,payload,snapshot.bridgeRows])) === p.archive2_snapshot_hash);
  }
  const bridge = JSON.parse(p.bridge);
  check(bridge.length === p.issued_count);
  for (const [i,b] of snapshot.bridgeRows.entries()) {
    const q = snapshot.questions[i];
    check(b.resolution_status === 'VERIFIED' && b.order_no === i+1 && b.question_uid === q.questionUid &&
      b.source_archive_file === fileOf(q.sourceArchiveFile) && b.source_question_ordinal === q.sourceOrdinal &&
      (!q.sourceFingerprint || q.sourceFingerprint === b.source_fingerprint) &&
      JSON.stringify(bridge[i]) === JSON.stringify([i+1,q.questionUid,b.source_archive_file,q.sourceOrdinal,b.source_fingerprint,'VERIFIED']));
    held.push(ref({ uid:q.questionUid, file:b.source_archive_file, ordinal:q.sourceOrdinal, fingerprint:b.source_fingerprint }));
    if (typeof (q.content || q.question) === 'string') stems.add(textKey(q.content || q.question));
  }
}

async function readScope({ env, verify, own, scope, studentId, assignmentId, credential, number }) {
  // Match /exams and /wrong-review. The SELECT also enforces current status.
  const auth = await verify(env, studentId, credential);
  check(auth.student?.id === studentId);
  const a = await own(env, studentId, assignmentId);
  check(a && a.id === assignmentId && !isRestrictedAnswerAssignment(a) && !a.student_hidden && !a.cancelled_at &&
    positive(a.question_count) && (!a.mixed_payload_json || bytes(a.mixed_payload_json) <= 524288));
  const file = plainFile(a, a.question_count);
  const [result, protection] = await env.DB.batch([submitted(env.DB, scope, studentId, assignmentId, number), pending(env.DB, studentId)]);
  const rows = result.results, holds = protection.results;
  check(result.success !== false && protection.success !== false && positive(rows.length) && positive(holds.length, 8) &&
    (!number || (rows.length === 1 && rows[0].original_no === number)));
  const { session_id:sessionId,round_no:roundNo,input_hash:inputHash } = rows[0];
  const origins = rows.map(row => {
    const r = ref(row);
    check(row.class_id === a.class_id && row.session_id === sessionId && row.round_no === roundNo &&
      row.input_hash === inputHash && row.archive_file === a.archive_file &&
      row.archive2_snapshot_hash === a.archive2_snapshot_hash && row.updated_at === a.updated_at &&
      row.question_count === a.question_count && r.file === file && row.original_no === r.ordinal);
    if (row.bridge_status || a.archive2_write_key) {
      check(row.bridge_status === 'VERIFIED' && row.bridge_uid === r.uid && fileOf(row.bridge_file) === file &&
        row.bridge_ordinal === r.ordinal && row.bridge_fingerprint === r.fingerprint);
    }
    return { ...r, seed:[studentId,assignmentId,row.original_no].join('|') };
  });
  check(new Set(origins.map(r => r.ordinal)).size === origins.length);
  const proof = JSON.stringify([a.class_id,a.source_type,a.mixed_payload_json,rows,holds]);
  check(bytes(proof) <= 2 * 1024 * 1024);
  return { proof:await sha256hex(proof), sessionId, roundNo, inputHash, origins, holds, questionCount:a.question_count };
}

async function choose(env, pin, state, studentId, assignmentId, signal) {
  const held = [], open = [], hiddenText = new Set();
  check(state.holds.some(isRestrictedAnswerAssignment));
  for (const paper of state.holds) {
    signal.throwIfAborted();
    if (isRestrictedAnswerAssignment(paper) || paper.source_type === 'mixed') {
      await verifiedHold(paper, studentId, held, open, hiddenText);
    } else open.push(plainFile(paper, paper.issued_count));
  }
  check(held.length);
  const { origins, questionCount, sessionId, roundNo, inputHash } = state;
  const loaded = await resolveBatch({ origins, held, open, questionCount },
    { pin, signal, transport:privateReader(env) });
  check(loaded.held.length === held.length && loaded.selections.length === origins.length);
  const denied = new Set(loaded.denyFamilies);
  check(open.every(file => denied.has(stem(file))));
  const blockedFamily = r => denied.has(stem(r.file)) || denied.has(stem(r.identity.file));
  const explicit = new Set(), blocked = new Set();
  for (const [i,r] of loaded.held.entries()) {
    validate(r);
    check(same(r, held[i]));
    for (const k of keys(r)) explicit.add(k);
    for (const ref of [r,...r.parents]) for (const k of keys(ref)) blocked.add(k);
  }

  const cards = [], used = new Set();
  const identityKey = await reviewIdentityKey(env);
  check(identityKey);
  for (const [i,{ origin, candidates }] of loaded.selections.entries()) {
    validate(origin);
    check(same(origin,origins[i]) && !origin.parents.length && candidates.length <= 4);
    if (blockedFamily(origin) || keys(origin).some(k => explicit.has(k))) continue;
    let taken = 0;
    for (const candidate of candidates) {
      signal.throwIfAborted();
      validate(candidate);
      const { kind, q, parents } = candidate;
      check(kind === 'direct'
        ? candidate.file.startsWith('similar/') && parents.length === 1 && same(parents[0],origin)
        : (kind === 'tpl' || kind === 'pt') && candidate.file.startsWith('original/') && !parents.length);
      if (candidate.file === origin.file || candidate.uid === origin.uid || candidate.fingerprint === origin.fingerprint ||
          [candidate,...parents].some(r => blockedFamily(r) || keys(r).some(k => blocked.has(k))) ||
          keys(candidate).some(k => used.has(k)) || hiddenText.has(textKey(q.content))) continue;
      // Reuse the same inert text/math validator as saved-paper release.
      // Never forward a source object, asset path, rejection list or debug field.
      const clean = projectAnswerVisibilitySnapshot({ questions:[q], meta:{ qpp:4 } }, '연습');
      const { content, choices, answer, solution } = JSON.parse(clean.afterRelease).questions[0];
      check(content.trim() && answer.trim() && solution.trim());
      const key = await sha256hex(JSON.stringify([pin.root,studentId,assignmentId,sessionId,origin.ordinal,candidate.uid]));
      const ssKey = 'guarded:' + key;
      const identity = await sealReviewIdentity(identityKey,candidate.uid,
        { studentId,assignmentId,sessionId,roundNo,inputHash,originalNo:origin.ordinal,kind },ssKey);
      cards.push({ no:cards.length+1, ssSrc:origin.ordinal, ssKind:kind, ssKey, ...identity, content, choices, answer, solution });
      for (const k of keys(candidate)) used.add(k);
      if (++taken === 2) break;
    }
  }
  check(bytes(JSON.stringify({ questions:cards })) <= 512 * 1024);
  return cards;
}

export async function studentRecommendations({ request, env, teacher, url, path, verify, own }) {
  const pin = configuration(env);
  if (!pin) return send(404);
  if (teacher || request.headers.has('Authorization')) return send(403);
  if (request.method !== 'GET') return send(405);
  const params = url.searchParams;
  const studentId = params.get('student_id'), assignmentId = params.get('assignment_id');
  const n = params.get('original_no');
  if (path.length !== 3 || !studentId || !assignmentId || !token.test(studentId) || !token.test(assignmentId) ||
      (n !== null && !/^(?:[1-9]|[1-7][0-9]|80)$/.test(n)) ||
      params.size !== (n === null ? 2 : 3)) return send(400);
  const credential = request.headers.get('X-Student-Token');
  if (!credential) return send(401);
  try {
    const signal = AbortSignal.timeout(3000);
    const execute = async () => {
      if (!await answerPolicySchemaReady(env)) return send();
      const scope = await reviewScope(env.DB);
      check(scope);
      const context = { env, verify, own, scope, studentId, assignmentId, credential, number:Number(n) };
      const before = await readScope(context);
      const cards = await choose(env,pin,before,studentId,assignmentId,signal);
      signal.throwIfAborted();
      const after = await readScope(context);
      check(after.proof === before.proof && JSON.stringify(configuration(env)) === JSON.stringify(pin));
      signal.throwIfAborted();
      return send(200, cards);
    };
    let stop;
    try {
      return await Promise.race([execute(),new Promise(resolve => {
        stop = () => resolve(send());
        signal.addEventListener('abort', stop, { once:true });
      })]);
    } finally { signal.removeEventListener('abort', stop); }
  } catch {
    // No distinction between absent, unauthorized, stale and unsupported data.
    return send();
  }
}
