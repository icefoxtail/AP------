-- Additive migration. New attempts are independent of grading and of the
-- single latest-state self-study sets. Never run DDL on a portal request.
CREATE TABLE IF NOT EXISTS student_wrong_review_events (
  seq INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id TEXT NOT NULL,
  assignment_id TEXT NOT NULL,
  session_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  round_no INTEGER,
  input_hash TEXT,
  original_no INTEGER NOT NULL CHECK (original_no > 0),
  source_uid TEXT NOT NULL,
  question_uid TEXT NOT NULL,
  event_id TEXT NOT NULL,
  attempted_at TEXT NOT NULL,
  outcome TEXT NOT NULL CHECK (outcome IN ('started','viewed','completed','unknown','correct','wrong')),
  kind TEXT NOT NULL CHECK (kind IN ('original','direct','tpl','pt')),
  body TEXT NOT NULL CHECK (json_valid(body)),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (student_id, assignment_id, event_id)
);
CREATE INDEX IF NOT EXISTS idx_wrong_review_student_page
  ON student_wrong_review_events (student_id, seq);
CREATE INDEX IF NOT EXISTS idx_wrong_review_assignment
  ON student_wrong_review_events (assignment_id, student_id, seq);
CREATE INDEX IF NOT EXISTS idx_wrong_review_class
  ON student_wrong_review_events (class_id, assignment_id, student_id);
CREATE INDEX IF NOT EXISTS idx_wrong_review_first
  ON student_wrong_review_events (student_id, question_uid, attempted_at, seq);
