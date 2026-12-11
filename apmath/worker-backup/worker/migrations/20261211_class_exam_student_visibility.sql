ALTER TABLE class_exam_assignments
  ADD COLUMN student_hidden INTEGER NOT NULL DEFAULT 0 CHECK (student_hidden IN (0,1));

CREATE INDEX IF NOT EXISTS idx_class_exam_assignments_student_visibility
  ON class_exam_assignments(student_hidden, class_id, created_at DESC);
