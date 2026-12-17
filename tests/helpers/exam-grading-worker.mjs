import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import grading from '../../archive/exam-grading.js';
import canonical from '../../archive/archive2-canonical.js';
import { loadExamQuestions } from '../../tools/grade-recalculation.mjs';
import { prepareGradeRubric, issueGradePaperStatements } from '../../apmath/worker-backup/worker/helpers/exam-grading-rubric.js';
import { applyD1Script } from './d1-fixture-sql.cjs';

const root = new URL('../../', import.meta.url);
const worker = new URL('apmath/worker-backup/worker/', root);
const requireWorker = createRequire(new URL('package.json', worker));
const { Miniflare } = requireWorker('miniflare');
const { build } = requireWorker('esbuild');
const sha = value => createHash('sha256').update(value).digest('hex');
const read = file => readFileSync(new URL(file, root), 'utf8').replace(/\r\n/g, '\n');
const schema = read('apmath/worker-backup/worker/schema.sql');
const mint = 'grading-test-password';
const sourceTop = canonical.SOURCE_VERIFICATION_TOP_INDEX_PATH;
const manifestFile = 'data/archive2-canonical-input-manifest.json';

export const MAESAN = 'original/high/h1/2mid/25_매산여고_2학기_중간_고1_기출.js';
export const JEIL = 'original/high/h2/1mid/23_제일고_1학기_중간_고2_확률과통계.js';
export const baseExpected = { round_no: 1, revision: 0, rubric_v: 1, paper_epoch: 1 };
export const version = ({ round_no, revision, rubric_v, paper_epoch }) => ({ round_no, revision, rubric_v, paper_epoch });
export const studentKey = id => sha(`${id}:pin-${id}:student-portal:v1`);
export const mutation = (body, expected = baseExpected) => ({ client_mutation_id: randomUUID(), expected, ...body });

export function questionsFor(file) {
  return loadExamQuestions(read('archive/exams/' + file), file);
}

export function marksFor(file, points) {
  return grading.validateRubric(questionsFor(file)).lines.map(line => line.fmt === 'objective'
    ? { order_no: line.order_no, correct: line.order_no !== 1 }
    : { order_no: line.order_no, points: line.order_no === 21 && points !== undefined ? points : grading.formatPoints(line.cap_x100) });
}

export async function gradingFixture(t, { size = 4, ready = true, bindings = {}, archiveAssets = [] } = {}) {
  const bundled = await build({
    stdin: { contents: `import app from './index.js';
      export default {fetch(request, env) {
        const binding = env.DB;
        const unbound = new WeakMap();
        return app.fetch(request, {...env, DB: {
          prepare(sql) {
            const statement = binding.prepare(sql);
            const guarded = { all: () => statement.all(), first: () => statement.first(), run: () => statement.run(),
              bind(...args) {
                if (args.length > 90) throw new Error('D1 bind budget exceeded: ' + args.length);
                return statement.bind(...args);
              }
            };
            unbound.set(guarded, statement);
            return guarded;
          },
          batch: statements => binding.batch(statements.map(statement => unbound.get(statement) || statement)),
        }});
      }}`, resolveDir: fileURLToPath(worker) },
    bundle: true, write: false, format: 'esm', external: ['cloudflare:*', 'node:*'],
  });
  const assets = new Map(archiveAssets);
  const mf = new Miniflare({ modules: true, script: bundled.outputFiles[0].text,
    compatibilityDate: '2026-07-11', compatibilityFlags: ['nodejs_compat'], d1Databases: ['DB'],
    r2Buckets: ['EXAM_PDF_BUCKET'], outboundService: () => new Response(null, { status: 404 }),
    bindings: { ARCHIVE2_ENABLED: 'true', ...bindings }, serviceBindings: { ARCHIVE2_ASSETS: request => {
      const pathname = decodeURIComponent(new URL(request.url).pathname);
      const relative = pathname.split('/archive/')[1];
      if (!relative || relative.split('/').includes('..')) return new Response(null, { status: 404 });
      if (assets.has(relative)) return new Response(assets.get(relative), { status: assets.get(relative) == null ? 404 : 200 });
      try { return new Response(read('archive/' + relative)); }
      catch (error) { if (error.code !== 'ENOENT') throw error; return new Response(null, { status: 404 }); }
    } } });
  t.after(() => mf.dispose());
  const db = await mf.getD1Database('DB');
  // Bootstrap D1 from the production DDL. Only fixture accounts are inserted.
  await applyD1Script(db, ready ? schema : schema.slice(0, schema.indexOf('CREATE UNIQUE INDEX IF NOT EXISTS eg_sid_owner')));
  await db.batch([
    db.prepare('ALTER TABLE class_exam_assignments ADD COLUMN archive2_write_key TEXT'),
    db.prepare('ALTER TABLE class_exam_assignments ADD COLUMN archive2_snapshot_hash TEXT'),
    db.prepare('ALTER TABLE class_exam_assignments ADD COLUMN saved_paper_id TEXT'),
    db.prepare('ALTER TABLE class_exam_assignments ADD COLUMN cancelled_at TEXT'),
    db.prepare('CREATE UNIQUE INDEX uq_assignment_archive2_write_key ON class_exam_assignments(archive2_write_key) WHERE archive2_write_key IS NOT NULL'),
    db.prepare("INSERT INTO classes(id,name,grade) VALUES ('c','시험반','고1'),('other','다른 반','고1')"),
    db.prepare("INSERT INTO teacher_classes(teacher_id,class_id) VALUES ('teacher','c'),('outsider','other')"),
  ]);
  for (const role of ['teacher', 'outsider', 'admin']) {
    await db.prepare('INSERT INTO teachers(id,name,login_id,password_hash,role) VALUES (?,?,?,?,?)')
      .bind(role, role, role, sha(mint), role === 'admin' ? 'admin' : 'teacher').run();
  }
  const students = Array.from({ length: size }, (_, i) => `s${String(i + 1).padStart(2, '0')}`);
  const add = (id, room) => [
    db.prepare("INSERT INTO students(id,name,grade,status,student_pin) VALUES (?,?,'고1','active',?)").bind(id, id, 'pin-' + id),
    db.prepare('INSERT INTO class_students(class_id,student_id) VALUES (?,?)').bind(room, id),
  ];
  await db.batch([...students.flatMap(id => add(id, 'c')), ...add('foreign', 'other')]);
  async function api(method, route, body, who = 'teacher', studentToken = '') {
    const response = await mf.dispatchFetch('http://localhost/api/' + route, {
      method, headers: { 'Content-Type': 'application/json', 'X-Archive2-Contract': 'archive2-v1',
        ...(studentToken && { 'X-Student-Token': studentToken }),
        ...(who && { Authorization: 'Basic ' + Buffer.from(`${who}:${mint}`).toString('base64') }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    let text;
    try { text = await response.text(); }
    catch (error) { throw new Error(`${method} ${route} response interrupted`, { cause: error }); }
    let value;
    try { value = JSON.parse(text); } catch { assert.fail(`HTTP ${response.status}: ${text}`); }
    return { status: response.status, body: value };
  }
  const all = async (sql, ...args) => (await db.prepare(sql).bind(...args).all()).results;
  async function seedPaper(id, file, recipients = students, room = 'c', raw = questionsFor(file)) {
    const normalized = await Promise.all(raw.map(async (question, i) => ({ ...question, sourceArchiveFile: file,
      sourceOrdinal: i + 1, questionUid: 'qid_v1_' + sha(file + '#' + (i + 1)),
      sourceFingerprint: sha(JSON.stringify(question)) })));
    const rubric = await prepareGradeRubric(normalized, { count: raw.length, file });
    assert.equal(rubric.mode, 'actual100', JSON.stringify(rubric.reasons));
    await db.batch([
      db.prepare(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file,mixed_payload_json)
        VALUES (?,?,?,'2026-12-08',?,?,?)`).bind(id, room, id, raw.length, 'exams/' + file,
        JSON.stringify({ questions: raw, meta: { sourceKind: 'archive2-original', sourceArchiveFile: file, actual100: true } })),
      db.prepare('INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) SELECT ?,value FROM json_each(?)')
        .bind(id, JSON.stringify(recipients)),
      ...issueGradePaperStatements(db, id, rubric),
    ]);
  }
  async function rebaseOriginal(file, questions, synthetic = false) {
    const manifest = JSON.parse(read('archive/' + manifestFile));
    const top = JSON.parse(read('archive/' + sourceTop));
    const bucketEntry = top.buckets.find(row => row.prefix === sha(file)[0]);
    const bucketFile = canonical.SOURCE_VERIFICATION_INDEX_BUCKET_PREFIX + bucketEntry.prefix + '.json';
    const bucket = JSON.parse(read('archive/' + bucketFile));
    const shardFile = canonical.SOURCE_VERIFICATION_SHARD_PREFIX + sha(file) + '.json';
    const shard = JSON.parse(read('archive/' + shardFile));
    const entry = bucket.files.find(row => row.sourceFile === file);
    if (synthetic) {
      entry.qCount = shard.exam.qCount = questions.length;
      const template = shard.records.find(row => row.identityStatus === 'VERIFIED');
      shard.records = questions.map((_, i) => ({ ...template, sourceOrdinal: i + 1,
        identitySourceOrdinal: i + 1, sourceQuestionNo: String(i + 1),
        questionUid: 'qid_v1_' + sha(file + '#' + (i + 1)) }));
    }
    shard.sourceSha256 = sha(JSON.stringify(questions));
    shard.records.forEach((row, index) => {
      row.rawQuestionHash = sha(JSON.stringify(questions[index]));
    });
    const shardText = JSON.stringify(shard) + '\n';
    entry.sha256 = sha(shardText);
    const bucketText = JSON.stringify(bucket) + '\n';
    bucketEntry.sha256 = sha(bucketText);
    bucketEntry.byteLength = Buffer.byteLength(bucketText);
    const topText = JSON.stringify(top) + '\n';
    manifest.files.find(row => row.path === sourceTop).sha256 = sha(topText);
    manifest.projectionVersion = await canonical.computeProjectionVersion(manifest.files, manifest.resolverVersion);
    assets.set(canonical.COMPACT_INPUT_MANIFEST_PATH, null);
    assets.set(manifestFile, JSON.stringify(manifest));
    assets.set(sourceTop, topText);
    assets.set(bucketFile, bucketText);
    assets.set(shardFile, shardText);
    return manifest.projectionVersion;
  }
  return { db, all, api, students, seedPaper, rebaseOriginal, fetch: mf.dispatchFetch.bind(mf) };
}
