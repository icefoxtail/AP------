CREATE TABLE IF NOT EXISTS student_record_trash (
  id TEXT PRIMARY KEY NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('attendance', 'homework', 'consultation', 'school_exam', 'student_report')),
  student_id TEXT NOT NULL,
  record_id TEXT NOT NULL,
  snapshot_json TEXT NOT NULL CHECK (json_valid(snapshot_json)),
  deleted_by TEXT NOT NULL,
  deleted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  restored_by TEXT,
  restored_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_student_record_trash_recent
  ON student_record_trash (deleted_at DESC, id DESC)
  WHERE restored_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_student_record_trash_student
  ON student_record_trash (student_id, deleted_at DESC, id DESC)
  WHERE restored_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_attendance_student_date
  ON attendance (student_id, date);

CREATE INDEX IF NOT EXISTS idx_homework_student_date
  ON homework (student_id, date);

CREATE INDEX IF NOT EXISTS idx_school_exam_student_slot
  ON school_exam_records (student_id, exam_year, semester, exam_type, subject)
  WHERE is_deleted = 0;
