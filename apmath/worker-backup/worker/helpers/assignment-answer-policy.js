import { sha256hex } from './admin-db.js';

export const RESTRICTED_ANSWER_SOURCE = 'd09_restricted_v1';
export const EXAM_ONLY_SOURCE = 'assignment-exam-only-v1';
export const ANSWER_RELEASE_SOURCE = 'assignment-answers-released-v1';
export const ANSWER_POLICY_TABLE = 'class_exam_answer_visibility_v1';
const ACTIVE = "('재원','active')";

export function answerPolicyError(code, status, message) {
  return Object.assign(new Error(message), { code, status });
}

export function isRestrictedAnswerAssignment(row) {
  return row?.source_type === RESTRICTED_ANSWER_SOURCE;
}

export async function answerPolicySchemaReady(env) {
  const tables = await env.DB.prepare(`SELECT COUNT(*) AS n FROM sqlite_master
    WHERE (type='table' AND name IN (
      '${ANSWER_POLICY_TABLE}','archive_saved_papers','archive_saved_paper_library_metadata',
      'class_exam_assignment_recipients','class_exam_assignment_exclusions','class_exam_assignment_questions',
      'class_exam_assignment_lifecycle_events','archive2_assignment_context_snapshots'))
    OR (type='trigger' AND name IN ('d09_restricted_assignment_immutable','d09_answer_visibility_release_once'))`).first();
  if (Number(tables?.n) !== 10) return false;
  const { results } = await env.DB.prepare('PRAGMA table_info(class_exam_assignments)').all();
  const columns = new Set((results || []).map(row => row.name));
  return ['student_hidden','cancelled_at','saved_paper_id','archive2_write_key','archive2_snapshot_hash']
    .every(column => columns.has(column));
}

// The renderer handles only inert, printable text and local mathematics. It
// must not dereference original paper identifiers, links, problem or solution
// image references. If a figure or rich structural field is needed, fail
// before issue rather than sending an incomplete question.
function cleanText(input, max = 24000) {
  if (typeof input === 'number' && Number.isFinite(input)) input = String(input);
  if (typeof input !== 'string' || input.length > max) throw new TypeError('unsupported text');
  // Treat delimited TeX as text, not HTML. A valid chain such as $a<b>x$
  // should be preserved byte-for-byte. Rich content, hyperlinks and formula
  // commands capable of producing them are still refused on either side.
  const segments = input.split(/((?<!\\)\$\$[\s\S]*?(?<!\\)\$\$|(?<!\\)\$(?:\\[^\r\n]|[^$\\\r\n])+(?<!\\)\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g);
  const markup = /<!--|<![a-zA-Z]|<\/[a-zA-Z][\w:-]*\s*>|<[a-zA-Z][\w:-]*\s+[\w:-]+\s*=|<[a-zA-Z][\w:-]*\s*\/>|<\/?(?:a|b|div|span|strong|u|i|em|sup|sub|p|table|ol|ul|li|img|svg|ruby|iframe|script|style|math|video|audio|input|form)\b(?:\s[^<>\r\n]*)?>/i;
  if (/\p{Cc}/u.test(input.replace(/[\r\n\t]/g, '')) ||
      /(?:[a-z]{2,20}:\/\/|www\.|data:|javascript:|mailto:|blob:|assets\/images\/|sourcearchivefile:)/i.test(input) ||
      /\\(?:href|url|htmlClass|htmlId|htmlStyle|htmlData|includegraphics|newcommand|renewcommand|def|gdef|global|csname|input|write|read|require)\b/i.test(input))
    throw new TypeError('unsafe or incomplete text');
  for (let i = 0; i < segments.length; i++) {
    if (i % 2) {
      if (/<!--|<\/?(?:script|style|a(?=\s)|img|svg|iframe|video|audio|source|object|embed)\b[^<>]*>/i.test(segments[i]))
        throw new TypeError('unsupported asset markup');
      continue;
    }
    segments[i] = segments[i].replace(/<br\s*\/?>/gi, '\n');
    // Without a TeX delimiter, preserve literal variables in recognized
    // comparison chains while still rejecting markup such as <u>text</u>.
    const prose = segments[i].replace(/(?<=[\p{L}\p{N})\]}])\s*<\s*[\p{L}\p{N}]+\s*>\s*(?=[\p{L}\p{N}(\[{])/gu, '');
    if (markup.test(prose)) throw new TypeError('unsupported markup');
  }
  return segments.join('');
}

function hasValue(value) {
  return value !== null && value !== undefined && value !== false && value !== '' &&
    (!Array.isArray(value) || value.length > 0);
}

export function projectAnswerVisibilitySnapshot(snapshot, title) {
  if (snapshot?.meta?.sourceKind === 'calculation-practice-v1' ||
      snapshot?.meta?.actual100 ||
      !Array.isArray(snapshot?.questions) || !snapshot.questions.length || snapshot.questions.length > 80)
    throw answerPolicyError('UNSUPPORTED_RESTRICTED_SOURCE', 409,
      '이 유형은 아직 정답·해설 숨기기를 지원하지 않습니다. 출제하지 않았습니다.');

  const questions = [];
  const releasedQuestions = [];
  for (const [i, question] of snapshot.questions.entries()) {
    try {
      if (!question || Object.entries(question).some(([key, value]) =>
        /^(?:image|question_?image|solution_?image|answer_?image|figure|figures|diagram|diagrams|assets|attachment|attachments|parts|subquestions|subQuestions|passage|sharedPassage|table|columns|figurePlan|imageUrl|solutionImageUrl|svg|solutionSvg|audio|video|rubric)$/i.test(key)
        && hasValue(value))) throw new TypeError('unsupported structural material');
      const content = question.content == null ? '' : cleanText(question.content);
      // Match the archive's rendered stem and never expose unused aliases.
      const prompt = content.trim() || question.question == null ? '' : cleanText(question.question);
      if (!content.trim() && !prompt.trim()) throw new TypeError('missing question');
      let choices = null;
      if (question.choices != null && (!Array.isArray(question.choices) || question.choices.length)) {
        if (!Array.isArray(question.choices) || question.choices.length > 10)
          throw new TypeError('unsupported choices');
        choices = question.choices.map(value => cleanText(value));
        if (choices.some(choice => !choice.trim() || /[✓✔✅☑]/u.test(choice)))
          throw new TypeError('missing choice or premarked choice');
      }
      const answer = cleanText(question.answer, 5000);
      if (!answer.trim()) throw new TypeError('missing answer');
      const solution = question.solution == null ? '' : cleanText(question.solution);
      const row = { id: i + 1, content, question: prompt, choices, long: question.long === true };
      questions.push(row);
      releasedQuestions.push({ ...row, answer, solution });
    } catch {
      throw Object.assign(answerPolicyError('UNSUPPORTED_RESTRICTED_QUESTION', 409,
        `${i + 1}번 문항의 그림 또는 출력 형식을 아직 숨김 출제에서 지원하지 않습니다. 출제하지 않았습니다.`), { question_no: i + 1 });
    }
  }
  let publicTitle;
  try { publicTitle = cleanText(title, 150); }
  catch { throw answerPolicyError('UNSUPPORTED_RESTRICTED_SOURCE', 409,
    '문제지 제목을 적절한 문자로 고친 뒤 다시 확인해 주세요. 출제하지 않았습니다.'); }
  const meta = { title: publicTitle, qpp: Number(snapshot.meta.qpp), includeQr: false };
  return {
    examOnly: JSON.stringify({ questions, meta: { ...meta, sourceKind: EXAM_ONLY_SOURCE } }),
    afterRelease: JSON.stringify({ questions: releasedQuestions, meta: { ...meta, sourceKind: ANSWER_RELEASE_SOURCE } }),
  };
}

// Defense in depth for a malformed or unexpectedly changed stored projection:
// validate it again on student delivery, without relying on a hide toggle.
export function studentAssignmentPayload(row, serialized, released = false) {
  if (!isRestrictedAnswerAssignment(row) || typeof serialized !== 'string' ||
      !serialized || serialized.length > 1_600_000) return null;
  try {
    const payload = JSON.parse(serialized);
    const meta = payload?.meta;
    const kind = released ? ANSWER_RELEASE_SOURCE : EXAM_ONLY_SOURCE;
    const allowedMeta = ['title','qpp','includeQr','sourceKind'];
    if (!payload || Object.keys(payload).length !== 2 || !meta ||
        Object.keys(meta).length !== allowedMeta.length || Object.keys(meta).some(key => !allowedMeta.includes(key)) ||
        typeof meta.title !== 'string' || meta.sourceKind !== kind ||
        typeof meta.qpp !== 'number' || !Number.isSafeInteger(meta.qpp) || meta.qpp < 1 || meta.qpp > 20 ||
        meta.includeQr !== false ||
        !Array.isArray(payload.questions) || !payload.questions.length ||
        payload.questions.length > 80 || payload.questions.length !== Number(row.question_count)) return null;
    const expected = ['id','content','question','choices','long', ...(released ? ['answer','solution'] : [])];
    const questions = payload.questions.map((q, i) => {
      if (!q || Object.keys(q).length !== expected.length || Object.keys(q).some(key => !expected.includes(key)) ||
          q.id !== i+1 || typeof q.long !== 'boolean' || typeof q.content !== 'string' || typeof q.question !== 'string')
        throw new TypeError('invalid projection');
      const content = cleanText(q.content), question = cleanText(q.question);
      if (!content.trim() && !question.trim()) throw new TypeError('missing question');
      const choices = q.choices === null ? null : Array.isArray(q.choices) && q.choices.length &&
        q.choices.length <= 10 && q.choices.every(choice => typeof choice === 'string' && choice.trim() && !/[✓✔✅☑]/u.test(choice))
        ? q.choices.map(choice => cleanText(choice)) : undefined;
      if (choices === undefined) throw new TypeError('invalid choices');
      if (released && (typeof q.answer !== 'string' || !q.answer.trim() || typeof q.solution !== 'string'))
        throw new TypeError('invalid released question');
      return { id: i+1, content, question, choices, long: q.long,
        ...(released ? { answer: cleanText(q.answer, 5000), solution: cleanText(q.solution) } : {}) };
    });
    return JSON.stringify({ questions, meta: { title: cleanText(meta.title, 150), qpp: meta.qpp, sourceKind: kind, includeQr: false } });
  } catch { return null; }
}

const validRecipientSql = `
  SELECT r.student_id FROM class_exam_assignment_recipients r
  JOIN students s ON s.id=r.student_id AND s.status IN ${ACTIVE}
  WHERE r.assignment_id = a.id AND NOT EXISTS (
    SELECT 1 FROM class_exam_assignment_exclusions x WHERE x.assignment_id=a.id AND x.student_id=r.student_id
  )
`;
const isNotReplaced = `NOT EXISTS (
  SELECT 1 FROM class_exam_assignment_lifecycle_events le
  WHERE le.related_assignment_id=a.id AND le.operation='REPLACEMENT_ASSIGNMENT'
)`;

export async function releaseScope(env, assignmentId) {
  const result = await env.DB.prepare(`
    SELECT a.id,a.class_id,a.exam_title,a.student_hidden,a.cancelled_at,
      p.released_at,p.released_recipient_fingerprint,p.released_recipient_ids_json,
      ${isNotReplaced} AS not_replaced,
      (SELECT json_group_array(student_id) FROM (${validRecipientSql})) AS recipient_ids
    FROM class_exam_assignments a JOIN ${ANSWER_POLICY_TABLE} p ON p.assignment_id=a.id
    WHERE a.id=? AND a.source_type=?`).bind(assignmentId, RESTRICTED_ANSWER_SOURCE).first();
  if (!result) return null;
  const targets = JSON.parse(result.recipient_ids).sort();
  return { ...result, targets, fingerprint: await sha256hex(JSON.stringify([result.id, targets])) };
}

export async function commitAnswerRelease(env, scope, actorId, isAdmin) {
  const { meta } = await env.DB.prepare(`
    UPDATE ${ANSWER_POLICY_TABLE}
    SET released_at=?1,released_by=?2,released_recipient_fingerprint=?3,released_recipient_ids_json=?4
    WHERE assignment_id=?5 AND released_at IS NULL AND EXISTS (
      SELECT 1 FROM class_exam_assignments a WHERE a.id=?5 AND a.source_type=?6 AND a.class_id=?7
      AND a.student_hidden=0 AND a.cancelled_at IS NULL AND ${isNotReplaced}
      AND (?8=1 OR EXISTS (SELECT 1 FROM teacher_classes tc WHERE tc.teacher_id=?2 AND tc.class_id=a.class_id))
      AND json_array_length(?4)>0
      AND (SELECT COUNT(*) FROM (${validRecipientSql})) = json_array_length(?4)
      AND NOT EXISTS (SELECT value FROM json_each(?4) EXCEPT ${validRecipientSql})
    )`).bind(new Date().toISOString(), actorId, scope.fingerprint, JSON.stringify(scope.targets),
      scope.id, RESTRICTED_ANSWER_SOURCE, scope.class_id, Number(isAdmin)).run();
  return Number(meta?.changes) === 1;
}

// Default-closed even if the migration is missing or a lookup fails. Never
// ask the public archive to fill in answers for a restricted student view.
export async function loadAssignmentAnswerPolicies(env, assignments, studentId) {
  const ids = assignments.filter(isRestrictedAnswerAssignment).map(row => row.id || row.assignment_id);
  const states = new Map(ids.map(id => [id, { answer_visibility: 'withheld', released_at: null }]));
  if (!ids.length || !studentId) return states;
  try {
    const { results } = await env.DB.prepare(`
      SELECT p.assignment_id,p.released_at FROM ${ANSWER_POLICY_TABLE} p
      JOIN class_exam_assignments a ON a.id=p.assignment_id
      WHERE p.assignment_id IN (SELECT value FROM json_each(?1)) AND p.released_at IS NOT NULL
        AND a.student_hidden=0 AND a.cancelled_at IS NULL AND ${isNotReplaced}
        AND ?2 IN (${validRecipientSql})
        AND EXISTS (SELECT 1 FROM json_each(p.released_recipient_ids_json) WHERE value=?2)`
    ).bind(JSON.stringify(ids), studentId).all();
    for (const row of results || []) states.set(row.assignment_id, { answer_visibility: 'released', released_at: row.released_at });
  } catch { /* No safe policy read: do not enable release or traditional OMR. */ }
  return states;
}

export async function releasedAssignmentPayload(env, assignmentId, studentId) {
  try {
    const row = await env.DB.prepare(`
      SELECT p.release_payload_json FROM ${ANSWER_POLICY_TABLE} p
      JOIN class_exam_assignments a ON a.id=p.assignment_id
      WHERE a.id=?1 AND a.source_type=?2 AND p.released_at IS NOT NULL
        AND a.student_hidden=0 AND a.cancelled_at IS NULL AND ${isNotReplaced}
        AND ?3 IN (${validRecipientSql})
        AND EXISTS (SELECT 1 FROM json_each(p.released_recipient_ids_json) WHERE value=?3)`
    ).bind(assignmentId, RESTRICTED_ANSWER_SOURCE, studentId).first();
    return row?.release_payload_json || null;
  } catch { return null; }
}
