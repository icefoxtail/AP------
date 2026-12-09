CREATE TABLE IF NOT EXISTS student_pin_counters (
  prefix TEXT PRIMARY KEY,
  last_pin INTEGER NOT NULL
);
INSERT INTO student_pin_counters(prefix,last_pin)
SELECT substr(student_pin,1,1), max(CAST(student_pin AS INTEGER))
FROM students WHERE student_pin GLOB '[0-9][0-9][0-9][0-9]' GROUP BY substr(student_pin,1,1)
ON CONFLICT(prefix) DO UPDATE SET last_pin=max(last_pin,excluded.last_pin);
CREATE TRIGGER IF NOT EXISTS track_student_pin_insert AFTER INSERT ON students
WHEN NEW.student_pin GLOB '[0-9][0-9][0-9][0-9]'
BEGIN
  INSERT INTO student_pin_counters VALUES(substr(NEW.student_pin,1,1),CAST(NEW.student_pin AS INTEGER))
  ON CONFLICT(prefix) DO UPDATE SET last_pin=max(last_pin,excluded.last_pin);
END;
CREATE TRIGGER IF NOT EXISTS track_student_pin_update AFTER UPDATE OF student_pin ON students
WHEN NEW.student_pin GLOB '[0-9][0-9][0-9][0-9]'
BEGIN
  INSERT INTO student_pin_counters VALUES(substr(NEW.student_pin,1,1),CAST(NEW.student_pin AS INTEGER))
  ON CONFLICT(prefix) DO UPDATE SET last_pin=max(last_pin,excluded.last_pin);
END;

CREATE TABLE IF NOT EXISTS student_entry_cohorts (
  student_id TEXT PRIMARY KEY,
  middle_entry_year INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS timetable_grade_decisions (
  version_id TEXT NOT NULL, student_id TEXT NOT NULL, target_grade TEXT NOT NULL,
  PRIMARY KEY(version_id,student_id)
);
CREATE TABLE IF NOT EXISTS student_rollover_history (
  student_id TEXT NOT NULL, school_year INTEGER NOT NULL, old_grade TEXT, new_grade TEXT, graduated INTEGER NOT NULL,
  PRIMARY KEY(student_id,school_year)
);

-- Repair only automatic graduation exclusions in editable drafts.
INSERT INTO timetable_version_slots(id,version_id,class_id,version_class_id,source_class_id,day_of_week,start_time,end_time,room_name,memo)
SELECT 'tvs_'||lower(hex(randomblob(16))),vc.version_id,vc.source_class_id,vc.id,vc.source_class_id,s.day_of_week,s.start_time,s.end_time,s.room_name,s.memo
FROM timetable_version_classes vc JOIN class_time_slots s ON s.class_id=vc.source_class_id
JOIN timetable_versions v ON v.id=vc.version_id
WHERE v.status IN ('draft','scheduled') AND v.school_year>=2027
  AND vc.status='excluded' AND vc.excluded_reason='middle_school_graduation'
  AND NOT EXISTS (SELECT 1 FROM timetable_version_slots d WHERE d.version_id=v.id AND (d.version_class_id=vc.id OR d.class_id=vc.source_class_id));
UPDATE timetable_version_classes
SET status='draft', excluded_reason=NULL, next_grade='고1',
    name_snapshot=replace(name_snapshot,'중3','고1')
WHERE excluded_reason='middle_school_graduation' AND status='excluded'
AND version_id IN (SELECT id FROM timetable_versions WHERE status IN ('draft','scheduled') AND school_year>=2027);
UPDATE timetable_version_classes
SET status='excluded',excluded_reason='high_school_graduation',next_grade=NULL
WHERE status='draft' AND source_grade='고3' AND COALESCE(next_grade,'고3')='고3' AND source_class_id IS NOT NULL
AND version_id IN (SELECT id FROM timetable_versions WHERE status IN ('draft','scheduled') AND school_year>=2027);

ALTER TABLE timetable_version_student_assignments RENAME TO old_rollover_assignments;
CREATE TABLE IF NOT EXISTS timetable_version_student_assignments (
  id TEXT PRIMARY KEY,
  version_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  student_name_snapshot TEXT,
  source_class_id TEXT,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  version_class_id TEXT, source_grade TEXT, next_grade TEXT, excluded_reason TEXT,
  temp_student_id TEXT, student_snapshot TEXT
);

INSERT INTO timetable_version_student_assignments(id,version_id,class_id,student_id,student_name_snapshot,source_class_id,memo,created_at,updated_at,version_class_id,source_grade,next_grade,excluded_reason,temp_student_id,student_snapshot)
SELECT id,version_id,class_id,student_id,student_name_snapshot,source_class_id,memo,created_at,updated_at,version_class_id,source_grade,next_grade,excluded_reason,temp_student_id,student_snapshot FROM old_rollover_assignments;
DROP TABLE old_rollover_assignments;
CREATE UNIQUE INDEX idx_rollover_membership ON timetable_version_student_assignments(version_id,student_id,version_class_id)
WHERE excluded_reason IS NULL;
CREATE INDEX IF NOT EXISTS idx_timetable_version_student_assignments_version
  ON timetable_version_student_assignments(version_id);

CREATE INDEX IF NOT EXISTS idx_timetable_version_student_assignments_class
  ON timetable_version_student_assignments(version_id, class_id);

CREATE INDEX IF NOT EXISTS idx_timetable_version_student_assignments_student
  ON timetable_version_student_assignments(student_id);
CREATE INDEX IF NOT EXISTS idx_timetable_version_student_assignments_version_class
  ON timetable_version_student_assignments(version_id, version_class_id);

CREATE INDEX IF NOT EXISTS idx_timetable_version_student_assignments_temp_student
  ON timetable_version_student_assignments(version_id, temp_student_id);

CREATE INDEX IF NOT EXISTS idx_timetable_version_student_assignments_source_grade
  ON timetable_version_student_assignments(version_id, source_grade, next_grade);

CREATE TABLE IF NOT EXISTS rollover_class_rosters (
  version_id TEXT NOT NULL, effective_date TEXT NOT NULL, class_id TEXT NOT NULL,
  class_name TEXT NOT NULL, teacher_id TEXT, student_id TEXT NOT NULL,
  grade TEXT, PRIMARY KEY(version_id,class_id,student_id)
);
CREATE INDEX IF NOT EXISTS idx_rollover_roster_date ON rollover_class_rosters(effective_date,teacher_id);
CREATE TABLE IF NOT EXISTS timetable_year_applications (
  school_year INTEGER PRIMARY KEY, version_id TEXT UNIQUE NOT NULL, applied_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS rollover_enrollment_origins (
  enrollment_id TEXT PRIMARY KEY, original_enrollment_id TEXT NOT NULL, billing_anchor_date TEXT
);
