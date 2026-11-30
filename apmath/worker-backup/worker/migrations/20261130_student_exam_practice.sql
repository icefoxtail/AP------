CREATE TABLE IF NOT EXISTS student_exam_practice_rounds (
  student_id TEXT NOT NULL,
  assignment_id TEXT NOT NULL,
  round_no INTEGER NOT NULL CHECK (round_no > 0),
  question_count INTEGER NOT NULL CHECK (question_count BETWEEN 1 AND 80),
  items_json TEXT NOT NULL DEFAULT '[]',
  version INTEGER NOT NULL DEFAULT 0,
  correct_count INTEGER,
  completed_at TEXT,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (student_id, assignment_id, round_no)
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_student_exam_practice_active
  ON student_exam_practice_rounds(student_id, assignment_id) WHERE completed_at IS NULL;
