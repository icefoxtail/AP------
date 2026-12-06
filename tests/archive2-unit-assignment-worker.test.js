// 단원별 배정의 Worker 원자 저장 및 기존 명단 보충을 실제 SQL로 검증한다.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const read = (...parts) => fs.readFileSync(path.join(root, ...parts), "utf8");

test("선택 대상은 같은 트랜잭션으로 저장되고 재시도와 실패에서 명단이 보존된다", async () => {
  const { DatabaseSync } = require("node:sqlite");
  const db = new DatabaseSync(":memory:");
  db.exec(`CREATE TABLE classes(id TEXT PRIMARY KEY);
    CREATE TABLE students(id TEXT PRIMARY KEY, status TEXT);
    CREATE TABLE class_students(class_id TEXT, student_id TEXT);
    CREATE TABLE class_exam_assignments(id TEXT PRIMARY KEY,class_id TEXT,exam_title TEXT,exam_date TEXT,question_count INTEGER,archive_file TEXT,source_type TEXT,created_at TEXT,updated_at TEXT, UNIQUE(class_id,exam_title,exam_date,archive_file));
    CREATE TABLE class_exam_assignment_recipients(assignment_id TEXT,student_id TEXT,PRIMARY KEY(assignment_id,student_id));
    CREATE TABLE class_exam_assignment_exclusions(assignment_id TEXT,student_id TEXT,reason TEXT,PRIMARY KEY(assignment_id,student_id));
    INSERT INTO classes VALUES ('c1'); INSERT INTO students VALUES ('s1','active'),('s2','active'),('s3','active'),('outsider','active');
    INSERT INTO class_students VALUES ('c1','s1'),('c1','s2'),('c1','s3');`);
  let failBatch = false;
  let allowed = true;
  let missExistingOnce = false;
  const database = {
    prepare(sql) { return { bind(...args) { return {
      first: async () => {
        if (missExistingOnce && sql.includes("archive_file IN (")) { missExistingOnce = false; return null; }
        return db.prepare(sql).get(...args) || null;
      },
      all: async () => ({ results: db.prepare(sql).all(...args) }),
      run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...args).changes) } }),
      sql, args,
    }; } }; },
    async batch(statements) {
      db.exec("BEGIN");
      try {
        const result = [];
        for (const [index, statement] of statements.entries()) {
          if (failBatch && index === 2) throw new Error("injected failure");
          result.push(await statement.run());
        }
        db.exec("COMMIT"); return result;
      } catch (error) { db.exec("ROLLBACK"); throw error; }
    },
  };
  const source = read("apmath", "worker-backup", "worker", "routes", "exams.js");
  const marker = source.indexOf("class_id, exam_title, exam_date required");
  const start = source.lastIndexOf("if (method === 'POST')", marker);
  const end = source.indexOf("    if (method === 'GET')", marker);
  const execute = async (body) => {
    const context = {
      method: "POST", request: { json: async () => body }, env: { DB: database }, teacher: {},
      requireTeacher: async () => ({}), canAccessClass: async () => allowed,
      jsonResponse: (value, status = 200) => ({ value, status }), crypto: require("node:crypto").webcrypto,
      getTableColumnSet: async (_, table) => new Set(table === "class_exam_assignments" ? ["id"] : ["assignment_id", "student_id"]),
      hasClassExamAssignmentRecipients: async () => true, hasClassExamAssignmentExclusions: async () => true,
      normalizeAssignmentArchiveFile: (x) => x, normalizeMixedAssignmentPayload: () => null,
      normalizeOptionalText: (x) => x || null, normalizeTargetScope: (x) => x || "class", normalizeAssignmentPdfQpp: () => null,
      pickExistingColumns: () => [], ASSIGNMENT_META_COLUMNS: [], ASSIGNMENT_MIXED_PAYLOAD_COLUMN: "mixed_payload_json",
      getAssignmentArchiveCandidates: (x) => x ? [x] : [], syncExamBlueprintsFromArchive: async () => {},
      ensureAssignmentPdf: async (_, a) => ({ ...a, pdf_status: "ready" }), snapshotLegacyAssignmentQuestions: async () => {},
      snapshotLegacyRecipientsIfEmpty: vm.runInNewContext(
        `(${source.slice(source.indexOf("async function snapshotLegacyRecipientsIfEmpty"), source.indexOf("async function isStudentExcludedFromAssignment"))})`,
        { hasClassExamAssignmentRecipients: async () => true },
      ),
    };
    return vm.runInNewContext(`(async () => { ${source.slice(start, end)} })()`, context);
  };
  const body = { class_id: "c1", exam_title: "시험", exam_date: "2026-11-30", archive_file: "file.js", student_ids: ["s1"] };
  const first = await execute(body);
  assert.equal(first.status, 200);
  assert.equal(first.value.recipient_selection_applied, true);
  const id = first.value.assignment.id;
  assert.deepEqual(db.prepare("SELECT student_id FROM class_exam_assignment_exclusions WHERE assignment_id=? ORDER BY student_id").all(id).map(x => x.student_id), ["s2", "s3"]);
  db.exec("INSERT INTO students VALUES ('late','active'); INSERT INTO class_students VALUES ('c1','late');");
  assert.equal((await execute(body)).status, 200);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM class_exam_assignment_recipients WHERE student_id='late'").get().n, 0);
  assert.equal((await execute({ ...body, student_ids: ["s2"] })).status, 409);
  assert.equal((await execute({ ...body, student_ids: [] })).status, 400);
  assert.equal((await execute({ ...body, student_ids: ["outsider"] })).status, 400);
  allowed = false;
  assert.equal((await execute({ ...body, archive_file: "forbidden.js" })).status, 403);
  allowed = true;
  const full = await execute({ ...body, archive_file: "all.js", student_ids: ["s1", "s2", "s3", "late"] });
  assert.equal(full.status, 200);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM class_exam_assignment_exclusions WHERE assignment_id=?").get(full.value.assignment.id).n, 0);
  const legacyBody = { ...body, archive_file: "legacy.js" };
  delete legacyBody.student_ids;
  const legacy = await execute(legacyBody);
  assert.equal(legacy.status, 200);
  assert.equal(legacy.value.recipient_selection_applied, undefined);
  db.exec("INSERT INTO students VALUES ('later','active'); INSERT INTO class_students VALUES ('c1','later');");
  assert.equal((await execute(legacyBody)).status, 200);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM class_exam_assignment_recipients WHERE assignment_id=? AND student_id='later'").get(legacy.value.assignment.id).n, 0);
  db.prepare("DELETE FROM class_exam_assignment_recipients WHERE assignment_id=?").run(legacy.value.assignment.id);
  assert.equal((await execute(legacyBody)).status, 200);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM class_exam_assignment_recipients WHERE assignment_id=?").get(legacy.value.assignment.id).n, 5);
  db.exec("INSERT INTO students VALUES ('last','active'); INSERT INTO class_students VALUES ('c1','last');");
  missExistingOnce = true; // simultaneous legacy insert: the conflict fallback finds the existing row
  assert.equal((await execute(legacyBody)).status, 200);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM class_exam_assignment_recipients WHERE assignment_id=?").get(legacy.value.assignment.id).n, 5);
  db.prepare("DELETE FROM class_exam_assignment_recipients WHERE assignment_id=?").run(legacy.value.assignment.id);
  missExistingOnce = true;
  assert.equal((await execute(legacyBody)).status, 200);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM class_exam_assignment_recipients WHERE assignment_id=?").get(legacy.value.assignment.id).n, 6);
  failBatch = true;
  await assert.rejects(execute({ ...body, archive_file: "other.js" }), /injected failure/);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM class_exam_assignments WHERE archive_file='other.js'").get().n, 0);
  db.close();
});

