CREATE TABLE IF NOT EXISTS rollover_class_roster_teachers (
  version_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  teacher_id TEXT NOT NULL,
  PRIMARY KEY (version_id, class_id, teacher_id)
);
