import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";
import sourceReader from "../archive/exam-source-reader.js";
import grading from "../archive/exam-grading.js";

const repo = fileURLToPath(new URL("../", import.meta.url));
const originalDir = "archive/exams/original";
const migrationUrl = new URL("../apmath/worker-backup/worker/migrations/20261208_exam_actual_grading.sql", import.meta.url);

export const PREFLIGHT_SQL = `
-- 1) 스키마·외래키 점검
SELECT type,name FROM sqlite_master WHERE name IN
  ('exam_sessions','wrong_answers','assessment_result_items','class_exam_assignments',
   'class_exam_assignment_questions','class_exam_assignment_recipients',
   'class_exam_assignment_exclusions','class_exam_assignment_lifecycle_events',
   'exam_student_reports','student_self_study_sets') ORDER BY name;
PRAGMA table_info(exam_sessions);
PRAGMA table_info(assessment_result_items);
PRAGMA table_info(class_exam_assignments);
PRAGMA table_info(class_exam_assignment_questions);
PRAGMA foreign_key_check;

-- 2) 세션 저장형·미연결·중복·소유 불일치 점검
SELECT typeof(score) AS storage_type,COUNT(*) FROM exam_sessions GROUP BY 1;
SELECT COUNT(*) AS unlinked FROM exam_sessions WHERE NULLIF(trim(assignment_id),'') IS NULL;
SELECT assignment_id,student_id,COUNT(*) AS n FROM exam_sessions
  WHERE NULLIF(trim(assignment_id),'') IS NOT NULL GROUP BY 1,2 HAVING COUNT(*)>1;
SELECT COUNT(*) AS bad_owner FROM exam_sessions s
  LEFT JOIN class_exam_assignments a ON a.id=s.assignment_id
  WHERE NULLIF(trim(s.assignment_id),'') IS NOT NULL AND (a.id IS NULL OR s.class_id IS NOT a.class_id);

-- 3) 출제 사본·문항 브리지 점검
SELECT source_type,COUNT(*) AS n,
  SUM(NOT json_valid(COALESCE(mixed_payload_json,''))) AS no_valid_snapshot
  FROM class_exam_assignments GROUP BY 1;
SELECT a.id FROM class_exam_assignments a
  LEFT JOIN class_exam_assignment_questions q ON q.assignment_id=a.id
  GROUP BY a.id HAVING COUNT(q.order_no)<>a.question_count OR MIN(q.order_no)<>1
  OR MAX(q.order_no)<>a.question_count OR COUNT(DISTINCT q.question_uid)<>COUNT(q.order_no)
  OR SUM(CASE WHEN q.resolution_status IS NOT 'VERIFIED' OR COALESCE(q.source_question_ordinal,0)<1 THEN 1 ELSE 0 END)>0;

-- 4) 비숫자·고아·중복 오답 및 기존 부분점수·상세 점검
SELECT COUNT(*) AS non_numeric_wrong FROM wrong_answers
  WHERE question_id IS NULL OR question_id='' OR question_id GLOB '*[^0-9]*' OR CAST(question_id AS INTEGER)<=0;
SELECT w.session_id,w.question_id FROM wrong_answers w LEFT JOIN exam_sessions s ON s.id=w.session_id
  WHERE s.id IS NULL OR w.student_id IS NOT s.student_id
     OR (w.question_id<>'' AND w.question_id NOT GLOB '*[^0-9]*' AND CAST(w.question_id AS INTEGER)>COALESCE(s.question_count,0));
SELECT session_id,CAST(question_id AS INTEGER) AS n,COUNT(*) FROM wrong_answers
  WHERE question_id<>'' AND question_id NOT GLOB '*[^0-9]*' GROUP BY 1,2 HAVING COUNT(*)>1;
SELECT result_status,typeof(score),COUNT(*) FROM assessment_result_items GROUP BY 1,2;
SELECT i.session_id,i.order_no,i.score,i.max_score FROM assessment_result_items i
  LEFT JOIN exam_sessions s ON s.id=i.session_id
  WHERE s.id IS NULL OR (i.student_id IS NOT NULL AND i.student_id IS NOT s.student_id)
     OR i.order_no NOT BETWEEN 1 AND s.question_count OR i.score IS NOT NULL OR i.result_status='partial';
SELECT s.id FROM exam_sessions s
  WHERE (SELECT COUNT(*) FROM assessment_result_items i WHERE i.session_id=s.id)<>s.question_count;
SELECT COUNT(*) AS pinned_reports FROM exam_student_reports WHERE session_id IS NOT NULL;
SELECT kind,COUNT(*) FROM student_self_study_sets GROUP BY kind;
`;

// Offline installer for a Node SQLite connection. Production D1 applies the
// SQL migration after the same prerequisite check, outside request handling.
export function ensureExamGradingPrerequisites(db) {
  for (const [table, name] of [["exam_sessions", "assignment_id"], ["assessment_result_items", "source_question_uid"]]) {
    const columns = db.prepare(`PRAGMA table_info(${table})`).all();
    if (!columns.length) throw new Error(`SCHEMA_MISSING: ${table}`);
    if (!columns.some(column => column.name === name)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${name} TEXT`);
  }
}

export function applyExamGradingMigration(db) {
  const migration = readFileSync(migrationUrl, "utf8");
  db.exec("BEGIN IMMEDIATE");
  try {
    ensureExamGradingPrerequisites(db);
    db.exec(migration);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function loadExamQuestions(source, filename) {
  const window = {};
  const scope = { window, self: window };
  vm.runInNewContext(source, scope, { filename, timeout: 1000, contextCodeGeneration: { strings: false, wasm: false } });
  return sourceReader.readQuestionArray(window, scope);
}

export function inventory(root = repo) {
  const head = execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
  const files = readdirSync(path.join(root, originalDir), { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.endsWith(".js"))
    .map(entry => path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))
    .sort();
  const sourceHash = createHash("sha256");
  const counters = { original_files: files.length, total_questions: 0, actual100: 0, blocked: 0, field_print_mismatch: 0 };
  const filesByReason = new Map();
  const exams = files.map(file => {
    let questions = null;
    let readFailure;
    try {
      const bytes = readFileSync(path.join(root, file));
      sourceHash.update(file).update("\0").update(createHash("sha256").update(bytes).digest());
      questions = loadExamQuestions(bytes.toString("utf8"), file);
    } catch (error) {
      readFailure = { code: "SOURCE_READ_ERROR", detail: error.message };
    }
    const result = questions ? grading.validateRubric(questions, { sourceFile: file }) : {
      mode: "blocked", total_x100: null, lines: [], warnings: [],
      reasons: [readFailure || { code: "QUESTION_ARRAY_MISSING" }],
    };
    const question_count = questions?.length ?? 0;
    counters.total_questions += question_count;
    counters[result.mode]++;
    counters.field_print_mismatch += result.warnings.length;
    for (const { code } of result.reasons) {
      if (!filesByReason.has(code)) filesByReason.set(code, new Set());
      filesByReason.get(code).add(file);
    }
    return { file, question_count, ...result };
  });
  const blocked_by_reason = Object.fromEntries([...filesByReason.keys()].sort().map(code => [code, filesByReason.get(code).size]));
  return { head, source_sha256: sourceHash.digest("hex"), ...counters, blocked_by_reason, exams };
}

function runInventory(args) {
  if (args.some(arg => !["--summary", "--json"].includes(arg))) throw new Error(`Unknown inventory option: ${args.join(" ")}`);
  const { exams, ...summary } = inventory();
  const summaryOnly = args.includes("--summary");
  if (args.includes("--json")) {
    console.log(JSON.stringify(summaryOnly ? summary : { ...summary, exams }, null, 2));
    return;
  }
  for (const [key, value] of Object.entries(summary)) {
    console.log(key === "blocked_by_reason" ? `${key} (files)` : `${key} ${value}`);
    if (key === "blocked_by_reason") {
      for (const [reason, count] of Object.entries(value)) console.log(`  ${reason} ${count}`);
    }
  }
  if (summaryOnly) return;
  for (const { file, mode, reasons, warnings } of exams) {
    const diagnostics = [...reasons, ...warnings].map(({ code, order_no, field }) =>
      `${code}${order_no ? `@${order_no}` : ""}${field ? `/${field}` : ""}`);
    if (diagnostics.length) console.log(`${mode} ${file} ${diagnostics.join(", ")}`);
  }
}

function main([command, ...args]) {
  if (command === "inventory") return runInventory(args);
  if (command && command !== "--help") throw new Error(`Unknown command: ${command}`);
  console.log("Usage: node tools/grade-recalculation.mjs inventory [--summary] [--json]");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(process.argv.slice(2)); }
  catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
