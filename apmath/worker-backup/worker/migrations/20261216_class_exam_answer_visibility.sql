-- D09 only: a restricted assignment's general-purpose row always contains
-- exam-only text. The one-time release record lives outside legacy readers.
CREATE TABLE IF NOT EXISTS class_exam_answer_visibility_v1 (
  assignment_id TEXT PRIMARY KEY NOT NULL
    REFERENCES class_exam_assignments(id) ON DELETE CASCADE,
  request_hash TEXT NOT NULL CHECK (length(request_hash) = 64),
  release_payload_json TEXT NOT NULL CHECK (json_valid(release_payload_json)),
  released_at TEXT,
  released_by TEXT,
  released_recipient_fingerprint TEXT CHECK (length(released_recipient_fingerprint) = 64),
  released_recipient_ids_json TEXT CHECK (json_valid(released_recipient_ids_json)),
  CHECK (
    (released_at IS NULL AND released_by IS NULL
      AND released_recipient_fingerprint IS NULL AND released_recipient_ids_json IS NULL)
    OR
    (released_at IS NOT NULL AND released_by IS NOT NULL
      AND released_recipient_fingerprint IS NOT NULL AND released_recipient_ids_json IS NOT NULL
      AND json_type(released_recipient_ids_json) = 'array' AND json_array_length(released_recipient_ids_json) > 0)
  )
);

CREATE TRIGGER IF NOT EXISTS d09_restricted_assignment_immutable
BEFORE UPDATE ON class_exam_assignments
WHEN OLD.source_type = 'd09_restricted_v1' AND (
  NEW.id IS NOT OLD.id OR NEW.class_id IS NOT OLD.class_id OR
  NEW.exam_title IS NOT OLD.exam_title OR NEW.exam_date IS NOT OLD.exam_date OR
  NEW.question_count IS NOT OLD.question_count OR NEW.archive_file IS NOT OLD.archive_file OR
  NEW.source_type IS NOT OLD.source_type OR NEW.mixed_payload_json IS NOT OLD.mixed_payload_json OR
  NEW.saved_paper_id IS NOT OLD.saved_paper_id OR NEW.archive2_write_key IS NOT OLD.archive2_write_key OR
  NEW.archive2_snapshot_hash IS NOT OLD.archive2_snapshot_hash OR NEW.pdf_object_key IS NOT OLD.pdf_object_key OR
  NEW.pdf_status IS NOT OLD.pdf_status OR NEW.pdf_qpp IS NOT OLD.pdf_qpp
)
BEGIN SELECT RAISE(ABORT, 'D09_RESTRICTED_ASSIGNMENT_IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS d09_answer_visibility_release_once
BEFORE UPDATE ON class_exam_answer_visibility_v1
WHEN OLD.released_at IS NOT NULL OR NEW.released_at IS NULL OR
  NEW.assignment_id IS NOT OLD.assignment_id OR NEW.request_hash IS NOT OLD.request_hash OR
  NEW.release_payload_json IS NOT OLD.release_payload_json
BEGIN SELECT RAISE(ABORT, 'D09_ANSWER_RELEASE_IMMUTABLE'); END;
