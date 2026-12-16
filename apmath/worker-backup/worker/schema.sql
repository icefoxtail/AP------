CREATE TABLE IF NOT EXISTS teachers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  login_id TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'teacher',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS teacher_sessions (
  id TEXT PRIMARY KEY,
  teacher_id TEXT NOT NULL,
  login_id TEXT,
  session_token TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  revoked_at TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  last_used_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_teacher_sessions_token ON teacher_sessions(session_token);
CREATE INDEX IF NOT EXISTS idx_teacher_sessions_teacher ON teacher_sessions(teacher_id);
CREATE INDEX IF NOT EXISTS idx_teacher_sessions_expires ON teacher_sessions(expires_at);

CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  school_name TEXT,
  grade TEXT,
  target_score INTEGER DEFAULT NULL,
  status TEXT DEFAULT '재원',
  memo TEXT,
  guardian_name TEXT,
  guardian_relation TEXT,
  student_phone TEXT,
  parent_phone TEXT,
  student_address TEXT,
  vehicle_info TEXT,
  onboarding_started_at TEXT,
  high_subjects TEXT DEFAULT '[]',
  high_subject_exclusions TEXT DEFAULT '[]',
  student_identity_key TEXT,
  student_pin TEXT UNIQUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS classes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  grade TEXT,
  subject TEXT,
  teacher_name TEXT,
  schedule_days TEXT,
  textbook TEXT,
  is_active INTEGER DEFAULT 1,
  day_group TEXT,
  time_label TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS teacher_classes (
  teacher_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  PRIMARY KEY (teacher_id, class_id)
);

CREATE TABLE IF NOT EXISTS class_students (
  class_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  PRIMARY KEY (class_id, student_id)
);

CREATE TABLE IF NOT EXISTS attendance (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  status TEXT NOT NULL,
  date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS homework (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  status TEXT NOT NULL,
  date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS exam_sessions (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  exam_title TEXT,
  score INTEGER,
  exam_date DATE,
  question_count INTEGER DEFAULT 0,
  class_id TEXT,
  archive_file TEXT,
  assignment_id TEXT,
  pack_id TEXT,
  result_hash TEXT,
  analysis_status TEXT,
  grade_active INTEGER
    CHECK(grade_active IN (0,1) AND (grade_active<>1 OR assignment_id IS NOT NULL)),
  grade_staged INTEGER NOT NULL DEFAULT 0
    CHECK(grade_staged IN (0,1) AND (grade_staged=0 OR grade_active IS 0)),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS wrong_answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  student_id TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS assessment_result_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  assignment_id TEXT,
  pack_id TEXT,
  student_id TEXT,
  class_id TEXT,
  order_no INTEGER NOT NULL,
  question_no INTEGER,
  result_status TEXT DEFAULT 'unchecked' CHECK (result_status IN ('correct', 'wrong', 'partial', 'unchecked')),
  is_correct INTEGER CHECK (is_correct IN (0, 1) OR is_correct IS NULL),
  student_answer TEXT,
  correct_answer TEXT,
  score REAL,
  max_score REAL,
  source_archive_file TEXT,
  source_question_no INTEGER,
  source_question_uid TEXT,
  source_question_ordinal INTEGER,
  source_fingerprint TEXT,
  source_identity_status TEXT,
  metadata_revision TEXT,
  metadata_hash TEXT,
  metadata_json TEXT,
  metadata_snapshot_status TEXT,
  earned_x100 INTEGER
    CHECK(earned_x100 IS NULL OR (typeof(earned_x100)='integer' AND earned_x100 BETWEEN 0 AND 10000)),
  cap_x100 INTEGER
    CHECK(cap_x100 IS NULL OR (typeof(cap_x100)='integer' AND cap_x100 BETWEEN 1 AND 10000
      AND (earned_x100 IS NULL OR earned_x100<=cap_x100))),
  input_role TEXT CHECK(input_role IN ('student','teacher','legacy_unknown')),
  input_actor TEXT,
  input_at TEXT,
  standard_unit_key TEXT,
  standard_unit TEXT,
  concept_cluster_key TEXT,
  type_key TEXT,
  difficulty TEXT,
  analysis_note TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_assessment_result_items_session_order_unique
  ON assessment_result_items(session_id, order_no);
CREATE INDEX IF NOT EXISTS idx_assessment_result_items_session
  ON assessment_result_items(session_id);
CREATE INDEX IF NOT EXISTS idx_assessment_result_items_student
  ON assessment_result_items(student_id);
CREATE INDEX IF NOT EXISTS idx_assessment_result_items_class
  ON assessment_result_items(class_id);
CREATE INDEX IF NOT EXISTS idx_assessment_result_items_pack
  ON assessment_result_items(pack_id);
CREATE INDEX IF NOT EXISTS idx_assessment_result_items_source
  ON assessment_result_items(source_archive_file, source_question_no);
CREATE INDEX IF NOT EXISTS idx_assessment_result_items_assignment
  ON assessment_result_items(assignment_id);
CREATE INDEX IF NOT EXISTS idx_assessment_result_items_uid
  ON assessment_result_items(source_question_uid);

CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  standard_unit TEXT,
  difficulty TEXT
);

CREATE TABLE IF NOT EXISTS consultations (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  date TEXT NOT NULL,
  type TEXT,
  content TEXT NOT NULL,
  next_action TEXT,
  client_request_id TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS student_report_archives (
  id TEXT PRIMARY KEY,
  system_type TEXT NOT NULL DEFAULT 'apmath',
  student_id TEXT NOT NULL,
  report_type TEXT NOT NULL DEFAULT 'parent_report',
  title TEXT NOT NULL,
  range_start TEXT,
  range_end TEXT,
  period_label TEXT,
  payload_json TEXT NOT NULL DEFAULT '{}',
  final_message TEXT NOT NULL,
  consultation_id TEXT,
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  consultation_saved_at DATETIME
);

CREATE INDEX IF NOT EXISTS idx_student_report_archives_student
  ON student_report_archives (system_type, student_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS operation_memos (
  id TEXT PRIMARY KEY,
  memo_date TEXT,
  content TEXT NOT NULL,
  is_pinned INTEGER DEFAULT 0,
  is_done INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS exam_schedules (
  id TEXT PRIMARY KEY,
  school_name TEXT,
  grade TEXT,
  exam_name TEXT,
  exam_date TEXT NOT NULL,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS apms_public_holiday_years (
  year INTEGER PRIMARY KEY,
  dates_json TEXT NOT NULL,
  refreshed_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS academy_schedules (
  id TEXT PRIMARY KEY,
  schedule_type TEXT NOT NULL,
  title TEXT NOT NULL,
  schedule_date TEXT NOT NULL,
  start_time TEXT,
  end_time TEXT,
  target_scope TEXT DEFAULT 'global',
  student_id TEXT,
  teacher_name TEXT,
  memo TEXT,
  series_id TEXT,
  series_kind TEXT DEFAULT 'single',
  series_until TEXT,
  is_closed INTEGER DEFAULT 0,
  is_deleted INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS school_exam_records (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  class_id TEXT,
  school_name TEXT,
  grade TEXT,
  exam_year INTEGER NOT NULL,
  semester TEXT,
  exam_type TEXT NOT NULL,
  subject TEXT NOT NULL,
  score INTEGER,
  target_score_snapshot INTEGER,
  memo TEXT,
  is_deleted INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS exam_blueprints (
  archive_file TEXT NOT NULL,
  question_no INTEGER NOT NULL,
  source_archive_file TEXT,
  source_question_no INTEGER,
  source_question_uid TEXT,
  source_question_ordinal INTEGER,
  standard_unit_key TEXT,
  standard_unit TEXT,
  standard_course TEXT,
  concept_cluster_key TEXT,
  sub_unit_key TEXT,
  type_key TEXT,
  template_key TEXT,
  difficulty TEXT,
  metadata_revision TEXT,
  metadata_hash TEXT,
  metadata_json TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (archive_file, question_no)
);

CREATE TABLE IF NOT EXISTS exam_question_reviews (
  archive_file TEXT NOT NULL,
  question_no TEXT NOT NULL,
  review_text TEXT,
  answer TEXT,
  concept TEXT,
  error_tag TEXT,
  difficulty TEXT,
  question_type TEXT,
  updated_at TEXT DEFAULT (datetime('now')),
  updated_by TEXT,
  PRIMARY KEY (archive_file, question_no)
);

CREATE TABLE IF NOT EXISTS exam_student_reports (
  archive_file TEXT NOT NULL,
  student_id TEXT NOT NULL,
  session_id TEXT,
  report_type TEXT NOT NULL DEFAULT 'counsel',
  fields_json TEXT,
  ai_json TEXT,
  updated_at TEXT DEFAULT (datetime('now')),
  updated_by TEXT,
  PRIMARY KEY (archive_file, student_id, report_type)
);

CREATE TABLE IF NOT EXISTS exam_analysis_meta (
  archive_file TEXT PRIMARY KEY,
  overview_text TEXT,
  updated_at TEXT DEFAULT (datetime('now')),
  updated_by TEXT
);

CREATE INDEX IF NOT EXISTS idx_exam_question_reviews_archive
ON exam_question_reviews(archive_file);

CREATE TABLE IF NOT EXISTS class_exam_assignments (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL,
  exam_title TEXT NOT NULL,
  exam_date TEXT NOT NULL,
  question_count INTEGER DEFAULT 0,
  archive_file TEXT DEFAULT '',
  source_type TEXT DEFAULT 'archive',
  mixed_payload_json TEXT DEFAULT '',
  subject TEXT DEFAULT '',
  pdf_status TEXT DEFAULT 'pending',
  pdf_object_key TEXT DEFAULT '',
  pdf_content_hash TEXT DEFAULT '',
  pdf_qpp INTEGER DEFAULT 4,
  pdf_byte_size INTEGER DEFAULT 0,
  pdf_page_count INTEGER DEFAULT 0,
  pdf_generated_at TEXT,
  pdf_error TEXT,
  student_hidden INTEGER NOT NULL DEFAULT 0 CHECK (student_hidden IN (0,1)),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(class_id, exam_title, exam_date, archive_file)
);

CREATE INDEX IF NOT EXISTS idx_class_exam_assignments_student_visibility
  ON class_exam_assignments(student_hidden, class_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_class_exam_assignments_source_identity
ON class_exam_assignments (class_id, exam_date, archive_file);

CREATE INDEX IF NOT EXISTS idx_class_exam_assignments_pdf_status
ON class_exam_assignments(pdf_status);

CREATE INDEX IF NOT EXISTS idx_class_exam_assignments_pdf_hash
ON class_exam_assignments(pdf_content_hash);

CREATE TABLE IF NOT EXISTS class_exam_assignment_exclusions (
  assignment_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  reason TEXT DEFAULT 'subject_mismatch',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (assignment_id, student_id)
);

CREATE INDEX IF NOT EXISTS idx_assignment_exclusions_assignment
ON class_exam_assignment_exclusions(assignment_id);

CREATE INDEX IF NOT EXISTS idx_assignment_exclusions_student
ON class_exam_assignment_exclusions(student_id);

-- A class roster can change after an exam is issued.  Keep the original
-- recipients separately so a previously assigned paper never disappears
-- from a student's portal merely because the roster was edited later.
CREATE TABLE IF NOT EXISTS class_exam_assignment_recipients (
  assignment_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (assignment_id, student_id)
);

CREATE INDEX IF NOT EXISTS idx_assignment_recipients_student
ON class_exam_assignment_recipients(student_id);

CREATE INDEX IF NOT EXISTS idx_assignment_recipients_assignment
ON class_exam_assignment_recipients(assignment_id);

CREATE TABLE IF NOT EXISTS daily_journals (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL,
  teacher_name TEXT,
  content TEXT,
  feedback TEXT,
  status TEXT DEFAULT '작성중',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS class_textbooks (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL,
  title TEXT NOT NULL,
  status TEXT DEFAULT 'active',
  start_date TEXT,
  end_date TEXT,
  sort_order INTEGER DEFAULT 0,
  progress_curriculum_key TEXT,
  progress_level_key TEXT,
  progress_course_key TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS class_daily_records (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL,
  date TEXT NOT NULL,
  teacher_name TEXT,
  special_note TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS class_daily_progress (
  id TEXT PRIMARY KEY,
  record_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  textbook_id TEXT,
  textbook_title_snapshot TEXT,
  progress_text TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_students_status ON students(status);
CREATE INDEX IF NOT EXISTS idx_students_pin ON students(student_pin);
CREATE UNIQUE INDEX IF NOT EXISTS idx_students_identity_key
  ON students(student_identity_key)
  WHERE student_identity_key IS NOT NULL AND student_identity_key != '';

CREATE INDEX IF NOT EXISTS idx_classes_active ON classes(is_active);
CREATE INDEX IF NOT EXISTS idx_classes_teacher ON classes(teacher_name);

CREATE INDEX IF NOT EXISTS idx_teacher_classes_teacher ON teacher_classes(teacher_id);
CREATE INDEX IF NOT EXISTS idx_teacher_classes_class ON teacher_classes(class_id);

CREATE INDEX IF NOT EXISTS idx_class_students_class ON class_students(class_id);
CREATE INDEX IF NOT EXISTS idx_class_students_student ON class_students(student_id);

CREATE INDEX IF NOT EXISTS idx_attendance_student_date ON attendance(student_id, date);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance(date);

CREATE INDEX IF NOT EXISTS idx_homework_student_date ON homework(student_id, date);
CREATE INDEX IF NOT EXISTS idx_homework_date ON homework(date);

CREATE INDEX IF NOT EXISTS idx_exam_sessions_student ON exam_sessions(student_id);
CREATE INDEX IF NOT EXISTS idx_exam_sessions_class ON exam_sessions(class_id);
CREATE INDEX IF NOT EXISTS idx_exam_sessions_date ON exam_sessions(exam_date);
CREATE INDEX IF NOT EXISTS idx_exam_sessions_archive ON exam_sessions(archive_file);

CREATE INDEX IF NOT EXISTS idx_wrong_answers_session ON wrong_answers(session_id);
CREATE INDEX IF NOT EXISTS idx_wrong_answers_student ON wrong_answers(student_id);

CREATE INDEX IF NOT EXISTS idx_consultations_student_id ON consultations(student_id);
CREATE INDEX IF NOT EXISTS idx_consultations_date ON consultations(date);
CREATE INDEX IF NOT EXISTS idx_consultations_client_req ON consultations(client_request_id) WHERE client_request_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_operation_memos_date ON operation_memos(memo_date);
CREATE INDEX IF NOT EXISTS idx_operation_memos_done ON operation_memos(is_done);

CREATE INDEX IF NOT EXISTS idx_exam_schedules_date ON exam_schedules(exam_date);

CREATE INDEX IF NOT EXISTS idx_academy_schedules_date ON academy_schedules(schedule_date);
CREATE INDEX IF NOT EXISTS idx_academy_schedules_student ON academy_schedules(student_id);
CREATE INDEX IF NOT EXISTS idx_academy_schedules_deleted ON academy_schedules(is_deleted);
CREATE INDEX IF NOT EXISTS idx_academy_schedules_series ON academy_schedules(series_id);

CREATE INDEX IF NOT EXISTS idx_school_exam_records_student ON school_exam_records(student_id);
CREATE INDEX IF NOT EXISTS idx_school_exam_records_class ON school_exam_records(class_id);
CREATE INDEX IF NOT EXISTS idx_school_exam_records_year ON school_exam_records(exam_year);
CREATE INDEX IF NOT EXISTS idx_school_exam_records_deleted ON school_exam_records(is_deleted);

CREATE INDEX IF NOT EXISTS idx_exam_blueprints_archive ON exam_blueprints(archive_file);
CREATE INDEX IF NOT EXISTS idx_exam_blueprints_unit ON exam_blueprints(standard_unit_key);
CREATE INDEX IF NOT EXISTS idx_exam_blueprints_cluster ON exam_blueprints(concept_cluster_key);
CREATE INDEX IF NOT EXISTS idx_exam_blueprints_sub_unit ON exam_blueprints(sub_unit_key);
CREATE INDEX IF NOT EXISTS idx_exam_blueprints_metadata_hash ON exam_blueprints(metadata_hash);

CREATE INDEX IF NOT EXISTS idx_class_exam_assignments_class ON class_exam_assignments(class_id);
CREATE INDEX IF NOT EXISTS idx_class_exam_assignments_date ON class_exam_assignments(exam_date);

CREATE INDEX IF NOT EXISTS idx_daily_journals_date ON daily_journals(date);
CREATE INDEX IF NOT EXISTS idx_daily_journals_teacher ON daily_journals(teacher_name);

CREATE INDEX IF NOT EXISTS idx_class_textbooks_class ON class_textbooks(class_id);
CREATE INDEX IF NOT EXISTS idx_class_textbooks_status ON class_textbooks(status);
CREATE INDEX IF NOT EXISTS idx_class_textbooks_progress_course
  ON class_textbooks(class_id, progress_curriculum_key, progress_level_key, progress_course_key);

CREATE INDEX IF NOT EXISTS idx_class_daily_records_class_date ON class_daily_records(class_id, date);
CREATE INDEX IF NOT EXISTS idx_class_daily_progress_record ON class_daily_progress(record_id);
CREATE INDEX IF NOT EXISTS idx_class_daily_progress_class ON class_daily_progress(class_id);

CREATE TABLE IF NOT EXISTS class_progress_snapshots (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL,
  effective_date TEXT NOT NULL,
  updated_by_teacher_id TEXT,
  updated_by_teacher_name TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(class_id, effective_date)
);

CREATE TABLE IF NOT EXISTS class_progress_items (
  id TEXT PRIMARY KEY,
  snapshot_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  curriculum_key TEXT NOT NULL,
  level_key TEXT NOT NULL,
  course_key TEXT NOT NULL,
  canonical_path_key TEXT NOT NULL,
  l1_snapshot TEXT NOT NULL,
  l2_snapshot TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(snapshot_id, canonical_path_key)
);

CREATE INDEX IF NOT EXISTS idx_class_progress_snapshots_class_effective
  ON class_progress_snapshots(class_id, effective_date DESC);

CREATE INDEX IF NOT EXISTS idx_class_progress_items_snapshot_order
  ON class_progress_items(snapshot_id, sort_order, id);

CREATE INDEX IF NOT EXISTS idx_class_progress_items_class
  ON class_progress_items(class_id);

CREATE INDEX IF NOT EXISTS idx_class_progress_items_path
  ON class_progress_items(canonical_path_key);

CREATE TABLE IF NOT EXISTS homework_photo_assignments (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL,
  teacher_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  due_date TEXT NOT NULL,
  due_time TEXT,
  status TEXT DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (class_id) REFERENCES classes(id),
  FOREIGN KEY (teacher_id) REFERENCES teachers(id)
);

CREATE INDEX IF NOT EXISTS idx_homework_photo_assignments_class_due
  ON homework_photo_assignments(class_id, due_date);
CREATE INDEX IF NOT EXISTS idx_homework_photo_assignments_teacher
  ON homework_photo_assignments(teacher_id);
CREATE INDEX IF NOT EXISTS idx_homework_photo_assignments_status
  ON homework_photo_assignments(status);

CREATE TABLE IF NOT EXISTS homework_photo_submissions (
  id TEXT PRIMARY KEY,
  assignment_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  is_submitted INTEGER DEFAULT 0,
  submitted_at TEXT,
  synced_homework_date TEXT,
  synced_homework_status TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (assignment_id) REFERENCES homework_photo_assignments(id),
  FOREIGN KEY (student_id) REFERENCES students(id),
  UNIQUE(assignment_id, student_id)
);

CREATE INDEX IF NOT EXISTS idx_homework_photo_submissions_assignment
  ON homework_photo_submissions(assignment_id);
CREATE INDEX IF NOT EXISTS idx_homework_photo_submissions_student
  ON homework_photo_submissions(student_id);
CREATE INDEX IF NOT EXISTS idx_homework_photo_submissions_submitted
  ON homework_photo_submissions(is_submitted);

CREATE TABLE IF NOT EXISTS homework_photo_files (
  id TEXT PRIMARY KEY,
  submission_id TEXT NOT NULL,
  file_key TEXT NOT NULL,
  file_name TEXT,
  file_type TEXT,
  file_size INTEGER DEFAULT 0,
  expires_at TEXT NOT NULL,
  deleted_at TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (submission_id) REFERENCES homework_photo_submissions(id)
);

CREATE INDEX IF NOT EXISTS idx_homework_photo_files_submission
  ON homework_photo_files(submission_id);
CREATE INDEX IF NOT EXISTS idx_homework_photo_files_expires
  ON homework_photo_files(expires_at);
CREATE INDEX IF NOT EXISTS idx_homework_photo_files_deleted
  ON homework_photo_files(deleted_at);

CREATE TABLE IF NOT EXISTS student_enrollments (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  branch TEXT NOT NULL DEFAULT 'apmath',
  class_id TEXT NOT NULL,
  status TEXT DEFAULT 'active',
  start_date TEXT,
  end_date TEXT,
  tuition_amount INTEGER,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_student_enrollments_student ON student_enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_student_enrollments_class ON student_enrollments(class_id);
CREATE INDEX IF NOT EXISTS idx_student_enrollments_branch ON student_enrollments(branch);
CREATE INDEX IF NOT EXISTS idx_student_enrollments_status ON student_enrollments(status);

CREATE TABLE IF NOT EXISTS onboarding_tasks (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  class_id TEXT,
  enrollment_id TEXT,
  teacher_id TEXT,
  created_teacher_id TEXT,
  task_type TEXT NOT NULL,
  task_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending',
  onboarding_started_at TEXT NOT NULL,
  visible_from TEXT NOT NULL,
  due_date TEXT NOT NULL,
  deferred_until TEXT,
  completed_at TEXT,
  completed_by TEXT,
  completed_consultation_id TEXT,
  contact_method TEXT,
  last_contact_at TEXT,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, enrollment_id, task_type)
);
CREATE INDEX IF NOT EXISTS idx_onboarding_tasks_student ON onboarding_tasks(student_id);
CREATE INDEX IF NOT EXISTS idx_onboarding_tasks_class ON onboarding_tasks(class_id);
CREATE INDEX IF NOT EXISTS idx_onboarding_tasks_teacher_status ON onboarding_tasks(teacher_id, status);
CREATE INDEX IF NOT EXISTS idx_onboarding_tasks_visible ON onboarding_tasks(teacher_id, status, visible_from, due_date);
CREATE INDEX IF NOT EXISTS idx_onboarding_tasks_enrollment ON onboarding_tasks(enrollment_id);
CREATE INDEX IF NOT EXISTS idx_onboarding_tasks_type ON onboarding_tasks(task_type);
CREATE INDEX IF NOT EXISTS idx_onboarding_tasks_status ON onboarding_tasks(status);

CREATE TABLE IF NOT EXISTS class_time_slots (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL,
  day_of_week TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  room_name TEXT,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_class_time_slots_class ON class_time_slots(class_id);
CREATE INDEX IF NOT EXISTS idx_class_time_slots_day ON class_time_slots(day_of_week);
CREATE INDEX IF NOT EXISTS idx_class_time_slots_room ON class_time_slots(room_name);
CREATE INDEX IF NOT EXISTS idx_class_time_slots_time ON class_time_slots(day_of_week, start_time, end_time);

CREATE TABLE IF NOT EXISTS timetable_versions (
  id TEXT PRIMARY KEY,
  school_year INTEGER NOT NULL,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  source_version_id TEXT,
  effective_from TEXT,
  effective_to TEXT,
  created_by TEXT,
  activated_at TEXT,
  archived_at TEXT,
  cancelled_at TEXT,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_timetable_versions_year ON timetable_versions(school_year);
CREATE INDEX IF NOT EXISTS idx_timetable_versions_status ON timetable_versions(status);
CREATE INDEX IF NOT EXISTS idx_timetable_versions_effective ON timetable_versions(effective_from, effective_to);
CREATE INDEX IF NOT EXISTS idx_timetable_versions_source ON timetable_versions(source_version_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_timetable_versions_editable_year
ON timetable_versions(school_year)
WHERE status IN ('draft', 'scheduled');

CREATE TABLE IF NOT EXISTS timetable_version_slots (
  id TEXT PRIMARY KEY,
  version_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  day_of_week TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  room_name TEXT,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_timetable_version_slots_version ON timetable_version_slots(version_id);
CREATE INDEX IF NOT EXISTS idx_timetable_version_slots_class ON timetable_version_slots(class_id);
CREATE INDEX IF NOT EXISTS idx_timetable_version_slots_day ON timetable_version_slots(day_of_week);
CREATE INDEX IF NOT EXISTS idx_timetable_version_slots_room ON timetable_version_slots(room_name);
CREATE INDEX IF NOT EXISTS idx_timetable_version_slots_time ON timetable_version_slots(version_id, day_of_week, start_time, end_time);

CREATE TABLE IF NOT EXISTS timetable_conflict_logs (
  id TEXT PRIMARY KEY,
  conflict_type TEXT NOT NULL,
  target_id TEXT,
  branch_pair TEXT,
  class_a_id TEXT,
  class_b_id TEXT,
  day_of_week TEXT,
  overlap_start TEXT,
  overlap_end TEXT,
  severity TEXT DEFAULT 'warning',
  status TEXT DEFAULT 'open',
  resolved_by TEXT,
  resolved_at TEXT,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_timetable_conflict_logs_type ON timetable_conflict_logs(conflict_type);
CREATE INDEX IF NOT EXISTS idx_timetable_conflict_logs_target ON timetable_conflict_logs(target_id);
CREATE INDEX IF NOT EXISTS idx_timetable_conflict_logs_status ON timetable_conflict_logs(status);
CREATE INDEX IF NOT EXISTS idx_timetable_conflict_logs_day ON timetable_conflict_logs(day_of_week);

CREATE TABLE IF NOT EXISTS timetable_conflict_overrides (
  id TEXT PRIMARY KEY,
  conflict_type TEXT NOT NULL,
  target_id TEXT,
  conflict_key TEXT NOT NULL,
  reason TEXT,
  allowed_by TEXT,
  expires_at TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_timetable_conflict_overrides_key ON timetable_conflict_overrides(conflict_key);
CREATE INDEX IF NOT EXISTS idx_timetable_conflict_overrides_target ON timetable_conflict_overrides(target_id);
CREATE INDEX IF NOT EXISTS idx_timetable_conflict_overrides_type ON timetable_conflict_overrides(conflict_type);

CREATE TABLE IF NOT EXISTS billing_templates (
  id TEXT PRIMARY KEY,
  branch TEXT DEFAULT 'apmath',
  class_id TEXT,
  name TEXT NOT NULL,
  default_amount INTEGER NOT NULL DEFAULT 0,
  item_type TEXT,
  is_active INTEGER DEFAULT 1,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_billing_templates_branch ON billing_templates(branch);
CREATE INDEX IF NOT EXISTS idx_billing_templates_class ON billing_templates(class_id);
CREATE INDEX IF NOT EXISTS idx_billing_templates_active ON billing_templates(is_active);

CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  billing_run_id TEXT,
  year INTEGER NOT NULL,
  month INTEGER NOT NULL,
  total_amount INTEGER NOT NULL DEFAULT 0,
  paid_amount INTEGER DEFAULT 0,
  due_date TEXT,
  paid_date TEXT,
  status TEXT DEFAULT 'unpaid',
  payment_method TEXT,
  note TEXT,
  invoice_sent_at TEXT,
  receipt_sent_at TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_payments_student ON payments(student_id);
CREATE INDEX IF NOT EXISTS idx_payments_year_month ON payments(year, month);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_run ON payments(billing_run_id);

CREATE TABLE IF NOT EXISTS payment_items (
  id TEXT PRIMARY KEY,
  payment_id TEXT NOT NULL,
  branch TEXT DEFAULT 'apmath',
  enrollment_id TEXT,
  class_id TEXT,
  name TEXT NOT NULL,
  amount INTEGER NOT NULL DEFAULT 0,
  item_type TEXT,
  note TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_payment_items_payment ON payment_items(payment_id);
CREATE INDEX IF NOT EXISTS idx_payment_items_branch ON payment_items(branch);
CREATE INDEX IF NOT EXISTS idx_payment_items_enrollment ON payment_items(enrollment_id);

CREATE TABLE IF NOT EXISTS billing_adjustments (
  id TEXT PRIMARY KEY,
  payment_id TEXT NOT NULL,
  adjustment_type TEXT NOT NULL,
  name TEXT NOT NULL,
  amount INTEGER NOT NULL DEFAULT 0,
  reason TEXT,
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_billing_adjustments_payment ON billing_adjustments(payment_id);
CREATE INDEX IF NOT EXISTS idx_billing_adjustments_type ON billing_adjustments(adjustment_type);

CREATE TABLE IF NOT EXISTS billing_runs (
  id TEXT PRIMARY KEY,
  year INTEGER NOT NULL,
  month INTEGER NOT NULL,
  branch TEXT DEFAULT 'all',
  status TEXT DEFAULT 'draft',
  total_amount INTEGER DEFAULT 0,
  issued_count INTEGER DEFAULT 0,
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  issued_at TEXT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_billing_runs_year_month ON billing_runs(year, month);
CREATE INDEX IF NOT EXISTS idx_billing_runs_branch ON billing_runs(branch);
CREATE INDEX IF NOT EXISTS idx_billing_runs_status ON billing_runs(status);

CREATE TABLE IF NOT EXISTS parent_contacts (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  name TEXT,
  relation TEXT,
  phone TEXT NOT NULL,
  is_primary INTEGER DEFAULT 1,
  receive_attendance INTEGER DEFAULT 1,
  receive_payment INTEGER DEFAULT 1,
  receive_notice INTEGER DEFAULT 1,
  receive_report INTEGER DEFAULT 1,
  receive_marketing INTEGER DEFAULT 0,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_parent_contacts_student ON parent_contacts(student_id);
CREATE INDEX IF NOT EXISTS idx_parent_contacts_phone ON parent_contacts(phone);
CREATE INDEX IF NOT EXISTS idx_parent_contacts_primary ON parent_contacts(is_primary);

CREATE TABLE IF NOT EXISTS parent_contact_consents (
  id TEXT PRIMARY KEY,
  parent_contact_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  branch TEXT DEFAULT 'all',
  consent_type TEXT NOT NULL,
  is_allowed INTEGER DEFAULT 1,
  changed_by TEXT,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(parent_contact_id, student_id, branch, consent_type)
);
CREATE INDEX IF NOT EXISTS idx_parent_contact_consents_parent ON parent_contact_consents(parent_contact_id);
CREATE INDEX IF NOT EXISTS idx_parent_contact_consents_student ON parent_contact_consents(student_id);
CREATE INDEX IF NOT EXISTS idx_parent_contact_consents_branch ON parent_contact_consents(branch);
CREATE INDEX IF NOT EXISTS idx_parent_contact_consents_type ON parent_contact_consents(consent_type);

CREATE TABLE IF NOT EXISTS message_logs (
  id TEXT PRIMARY KEY,
  student_id TEXT,
  parent_contact_id TEXT,
  branch TEXT,
  message_type TEXT NOT NULL,
  channel TEXT NOT NULL,
  title TEXT,
  content TEXT,
  status TEXT DEFAULT 'pending',
  provider_message_id TEXT,
  error_message TEXT,
  sent_at TEXT,
  recipient_phone_snapshot TEXT,
  recipient_name_snapshot TEXT,
  relation_snapshot TEXT,
  consent_snapshot_json TEXT,
  template_key TEXT,
  provider TEXT,
  preview_batch_id TEXT,
  queued_at TEXT,
  delivered_at TEXT,
  failed_at TEXT,
  retry_of TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_message_logs_student ON message_logs(student_id);
CREATE INDEX IF NOT EXISTS idx_message_logs_parent ON message_logs(parent_contact_id);
CREATE INDEX IF NOT EXISTS idx_message_logs_type ON message_logs(message_type);
CREATE INDEX IF NOT EXISTS idx_message_logs_status ON message_logs(status);
CREATE INDEX IF NOT EXISTS idx_message_logs_created ON message_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_message_logs_preview ON message_logs(preview_batch_id);
CREATE INDEX IF NOT EXISTS idx_message_logs_template ON message_logs(template_key);

CREATE TABLE IF NOT EXISTS student_status_history (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  old_status TEXT,
  new_status TEXT NOT NULL,
  reason TEXT,
  changed_by TEXT,
  changed_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_student_status_history_student ON student_status_history(student_id);
CREATE INDEX IF NOT EXISTS idx_student_status_history_changed ON student_status_history(changed_at);

CREATE TABLE IF NOT EXISTS class_transfer_history (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  from_class_id TEXT,
  to_class_id TEXT,
  reason TEXT,
  changed_by TEXT,
  changed_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_class_transfer_history_student ON class_transfer_history(student_id);
CREATE INDEX IF NOT EXISTS idx_class_transfer_history_from ON class_transfer_history(from_class_id);
CREATE INDEX IF NOT EXISTS idx_class_transfer_history_to ON class_transfer_history(to_class_id);

CREATE TABLE IF NOT EXISTS staff_permissions (
  id TEXT PRIMARY KEY,
  teacher_id TEXT NOT NULL,
  branch TEXT DEFAULT 'all',
  permission_key TEXT NOT NULL,
  allowed INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_staff_permissions_teacher ON staff_permissions(teacher_id);
CREATE INDEX IF NOT EXISTS idx_staff_permissions_branch ON staff_permissions(branch);
CREATE INDEX IF NOT EXISTS idx_staff_permissions_key ON staff_permissions(permission_key);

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

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  actor_id TEXT,
  actor_role TEXT,
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  before_json TEXT,
  after_json TEXT,
  ip_address TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_audit_logs_actor ON audit_logs(actor_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_target ON audit_logs(target_type, target_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at);

CREATE TABLE IF NOT EXISTS privacy_access_logs (
  id TEXT PRIMARY KEY,
  actor_id TEXT,
  student_id TEXT,
  access_type TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_privacy_access_logs_actor ON privacy_access_logs(actor_id);
CREATE INDEX IF NOT EXISTS idx_privacy_access_logs_student ON privacy_access_logs(student_id);
CREATE INDEX IF NOT EXISTS idx_privacy_access_logs_type ON privacy_access_logs(access_type);
CREATE INDEX IF NOT EXISTS idx_privacy_access_logs_created ON privacy_access_logs(created_at);

CREATE TABLE IF NOT EXISTS foundation_sync_logs (
  id TEXT PRIMARY KEY,
  sync_type TEXT NOT NULL,
  status TEXT DEFAULT 'success',
  dry_run INTEGER DEFAULT 0,
  inserted_count INTEGER DEFAULT 0,
  skipped_count INTEGER DEFAULT 0,
  updated_count INTEGER DEFAULT 0,
  error_count INTEGER DEFAULT 0,
  summary_json TEXT,
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_foundation_sync_logs_type
  ON foundation_sync_logs(sync_type);

CREATE INDEX IF NOT EXISTS idx_foundation_sync_logs_created
  ON foundation_sync_logs(created_at);

-- =============================================================================
-- [WANGJI BILLING ACCOUNTING FOUNDATION] - Stage 0
-- 목적: 왕지교육 통합 수납·출납·회계 기반 구축
-- 원칙: 기존 payments/payment_items/billing_* 훼손 금지, TEXT id 기준 유지
-- =============================================================================

CREATE TABLE IF NOT EXISTS payment_methods (
  id TEXT PRIMARY KEY,
  method_key TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  is_active INTEGER DEFAULT 1,
  sort_order INTEGER DEFAULT 0,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_payment_methods_key ON payment_methods(method_key);
CREATE INDEX IF NOT EXISTS idx_payment_methods_category ON payment_methods(category);
CREATE INDEX IF NOT EXISTS idx_payment_methods_active ON payment_methods(is_active);

INSERT OR IGNORE INTO payment_methods (id, method_key, name, category, sort_order)
VALUES
('pm_card', 'card', '카드', 'card', 10),
('pm_cash', 'cash', '현금', 'cash', 20),
('pm_bank_transfer', 'bank_transfer', '계좌이체', 'transfer', 30),
('pm_kakaopay', 'kakaopay', '카카오페이', 'simple_pay', 40),
('pm_local_voucher', 'local_voucher', '지역상품권', 'voucher', 50),
('pm_mixed', 'mixed', '복합결제', 'mixed', 90),
('pm_other', 'other', '기타', 'other', 99);

CREATE TABLE IF NOT EXISTS payment_transactions (
  id TEXT PRIMARY KEY,
  payment_id TEXT,
  student_id TEXT NOT NULL,
  branch TEXT DEFAULT 'apmath',
  transaction_type TEXT NOT NULL DEFAULT 'payment',
  method_key TEXT NOT NULL,
  amount INTEGER NOT NULL DEFAULT 0,
  transaction_date TEXT NOT NULL,
  status TEXT DEFAULT 'completed',
  receipt_no TEXT,
  external_provider TEXT,
  external_transaction_id TEXT,
  note TEXT,
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_payment ON payment_transactions(payment_id);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_student ON payment_transactions(student_id);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_branch ON payment_transactions(branch);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_method ON payment_transactions(method_key);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_date ON payment_transactions(transaction_date);
CREATE INDEX IF NOT EXISTS idx_payment_transactions_status ON payment_transactions(status);

CREATE TABLE IF NOT EXISTS cashbook_entries (
  id TEXT PRIMARY KEY,
  entry_date TEXT NOT NULL,
  entry_type TEXT NOT NULL,
  category TEXT NOT NULL,
  branch TEXT DEFAULT 'all',
  amount INTEGER NOT NULL DEFAULT 0,
  status TEXT DEFAULT 'active',
  is_active INTEGER DEFAULT 1,
  payment_transaction_id TEXT,
  student_id TEXT,
  title TEXT NOT NULL,
  description TEXT,
  method_key TEXT,
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_cashbook_entries_date ON cashbook_entries(entry_date);
CREATE INDEX IF NOT EXISTS idx_cashbook_entries_type ON cashbook_entries(entry_type);
CREATE INDEX IF NOT EXISTS idx_cashbook_entries_category ON cashbook_entries(category);
CREATE INDEX IF NOT EXISTS idx_cashbook_entries_branch ON cashbook_entries(branch);
CREATE INDEX IF NOT EXISTS idx_cashbook_entries_status ON cashbook_entries(status);
CREATE INDEX IF NOT EXISTS idx_cashbook_entries_active ON cashbook_entries(is_active);
CREATE INDEX IF NOT EXISTS idx_cashbook_entries_transaction ON cashbook_entries(payment_transaction_id);
CREATE INDEX IF NOT EXISTS idx_cashbook_entries_student ON cashbook_entries(student_id);

CREATE TABLE IF NOT EXISTS refund_records (
  id TEXT PRIMARY KEY,
  payment_id TEXT,
  payment_transaction_id TEXT,
  student_id TEXT NOT NULL,
  branch TEXT DEFAULT 'apmath',
  refund_amount INTEGER NOT NULL DEFAULT 0,
  refund_method_key TEXT,
  refund_date TEXT NOT NULL,
  reason TEXT,
  status TEXT DEFAULT 'completed',
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_refund_records_payment ON refund_records(payment_id);
CREATE INDEX IF NOT EXISTS idx_refund_records_transaction ON refund_records(payment_transaction_id);
CREATE INDEX IF NOT EXISTS idx_refund_records_student ON refund_records(student_id);
CREATE INDEX IF NOT EXISTS idx_refund_records_date ON refund_records(refund_date);
CREATE INDEX IF NOT EXISTS idx_refund_records_status ON refund_records(status);

CREATE TABLE IF NOT EXISTS carryover_records (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  from_payment_id TEXT,
  to_payment_id TEXT,
  branch TEXT DEFAULT 'apmath',
  amount INTEGER NOT NULL DEFAULT 0,
  carryover_type TEXT NOT NULL DEFAULT 'credit',
  reason TEXT,
  status TEXT DEFAULT 'active',
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_carryover_records_student ON carryover_records(student_id);
CREATE INDEX IF NOT EXISTS idx_carryover_records_from_payment ON carryover_records(from_payment_id);
CREATE INDEX IF NOT EXISTS idx_carryover_records_to_payment ON carryover_records(to_payment_id);
CREATE INDEX IF NOT EXISTS idx_carryover_records_status ON carryover_records(status);

CREATE TABLE IF NOT EXISTS billing_policy_rules (
  id TEXT PRIMARY KEY,
  rule_key TEXT NOT NULL,
  branch TEXT DEFAULT 'all',
  rule_type TEXT NOT NULL,
  name TEXT NOT NULL,
  value_json TEXT,
  is_active INTEGER DEFAULT 1,
  memo TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_billing_policy_rules_key ON billing_policy_rules(rule_key);
CREATE INDEX IF NOT EXISTS idx_billing_policy_rules_branch ON billing_policy_rules(branch);
CREATE INDEX IF NOT EXISTS idx_billing_policy_rules_type ON billing_policy_rules(rule_type);
CREATE INDEX IF NOT EXISTS idx_billing_policy_rules_active ON billing_policy_rules(is_active);

CREATE TABLE IF NOT EXISTS accounting_daily_summaries (
  id TEXT PRIMARY KEY,
  summary_date TEXT NOT NULL,
  branch TEXT DEFAULT 'all',
  total_billed INTEGER DEFAULT 0,
  total_paid INTEGER DEFAULT 0,
  total_refunded INTEGER DEFAULT 0,
  total_discount INTEGER DEFAULT 0,
  total_outstanding INTEGER DEFAULT 0,
  by_method_json TEXT,
  by_category_json TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_accounting_daily_summaries_unique
  ON accounting_daily_summaries(summary_date, branch);

CREATE TABLE IF NOT EXISTS accounting_monthly_summaries (
  id TEXT PRIMARY KEY,
  year INTEGER NOT NULL,
  month INTEGER NOT NULL,
  branch TEXT DEFAULT 'all',
  total_billed INTEGER DEFAULT 0,
  total_paid INTEGER DEFAULT 0,
  total_refunded INTEGER DEFAULT 0,
  total_discount INTEGER DEFAULT 0,
  total_outstanding INTEGER DEFAULT 0,
  by_method_json TEXT,
  by_category_json TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_accounting_monthly_summaries_unique
  ON accounting_monthly_summaries(year, month, branch);

CREATE TABLE IF NOT EXISTS study_materials (
  id TEXT PRIMARY KEY,
  material_type TEXT NOT NULL,
  title TEXT NOT NULL,
  grade TEXT,
  semester TEXT,
  subject TEXT DEFAULT '수학',
  numbering_type TEXT DEFAULT 'global',
  number_start INTEGER,
  number_end INTEGER,
  status TEXT DEFAULT 'active',
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_study_materials_type
  ON study_materials(material_type);

CREATE INDEX IF NOT EXISTS idx_study_materials_grade_semester
  ON study_materials(grade, semester);

CREATE INDEX IF NOT EXISTS idx_study_materials_status
  ON study_materials(status);

CREATE TABLE IF NOT EXISTS material_unit_ranges (
  id TEXT PRIMARY KEY,
  material_id TEXT NOT NULL,
  unit_order INTEGER DEFAULT 0,
  unit_text TEXT NOT NULL,
  subunit_text TEXT,
  start_no INTEGER NOT NULL,
  end_no INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(material_id, start_no, end_no)
);

CREATE INDEX IF NOT EXISTS idx_material_unit_ranges_material
  ON material_unit_ranges(material_id);

CREATE INDEX IF NOT EXISTS idx_material_unit_ranges_range
  ON material_unit_ranges(material_id, start_no, end_no);

CREATE INDEX IF NOT EXISTS idx_material_unit_ranges_unit
  ON material_unit_ranges(material_id, unit_text);

CREATE TABLE IF NOT EXISTS material_question_tags (
  id TEXT PRIMARY KEY,
  material_id TEXT NOT NULL,
  question_no INTEGER NOT NULL,
  unit_text TEXT,
  type_text TEXT,
  tags TEXT,
  difficulty TEXT,
  page_no TEXT,
  memo TEXT,
  needs_review INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(material_id, question_no)
);

CREATE INDEX IF NOT EXISTS idx_material_question_tags_material_question
  ON material_question_tags(material_id, question_no);

CREATE INDEX IF NOT EXISTS idx_material_question_tags_unit
  ON material_question_tags(material_id, unit_text);

CREATE INDEX IF NOT EXISTS idx_material_question_tags_type
  ON material_question_tags(material_id, type_text);

CREATE TABLE IF NOT EXISTS class_material_assignments (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL,
  material_id TEXT NOT NULL,
  assignment_title TEXT,
  assigned_date TEXT NOT NULL,
  status TEXT DEFAULT 'active',
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_class_material_assignments_class
  ON class_material_assignments(class_id);

CREATE INDEX IF NOT EXISTS idx_class_material_assignments_material
  ON class_material_assignments(material_id);

CREATE INDEX IF NOT EXISTS idx_class_material_assignments_date
  ON class_material_assignments(assigned_date);

CREATE INDEX IF NOT EXISTS idx_class_material_assignments_status
  ON class_material_assignments(status);

CREATE TABLE IF NOT EXISTS student_material_submissions (
  id TEXT PRIMARY KEY,
  assignment_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  is_submitted INTEGER DEFAULT 0,
  is_no_wrong INTEGER DEFAULT 0,
  submitted_at TEXT,
  status TEXT DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(assignment_id, student_id)
);

CREATE INDEX IF NOT EXISTS idx_student_material_submissions_assignment
  ON student_material_submissions(assignment_id);

CREATE INDEX IF NOT EXISTS idx_student_material_submissions_student
  ON student_material_submissions(student_id);

CREATE INDEX IF NOT EXISTS idx_student_material_submissions_submitted
  ON student_material_submissions(is_submitted);

CREATE TABLE IF NOT EXISTS student_material_wrong_answers (
  id TEXT PRIMARY KEY,
  submission_id TEXT NOT NULL,
  assignment_id TEXT NOT NULL,
  material_id TEXT NOT NULL,
  student_id TEXT NOT NULL,
  class_id TEXT,
  teacher_id TEXT,
  grade TEXT,
  wrong_date TEXT NOT NULL,
  question_no INTEGER NOT NULL,
  status TEXT DEFAULT 'active',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_student_material_wrong_answers_submission
  ON student_material_wrong_answers(submission_id);

CREATE INDEX IF NOT EXISTS idx_student_material_wrong_answers_assignment
  ON student_material_wrong_answers(assignment_id);

CREATE INDEX IF NOT EXISTS idx_student_material_wrong_answers_material_question
  ON student_material_wrong_answers(material_id, question_no);

CREATE INDEX IF NOT EXISTS idx_student_material_wrong_answers_student
  ON student_material_wrong_answers(student_id);

CREATE INDEX IF NOT EXISTS idx_student_material_wrong_answers_class
  ON student_material_wrong_answers(class_id);

CREATE INDEX IF NOT EXISTS idx_student_material_wrong_answers_teacher
  ON student_material_wrong_answers(teacher_id);

CREATE INDEX IF NOT EXISTS idx_student_material_wrong_answers_grade
  ON student_material_wrong_answers(grade);

CREATE INDEX IF NOT EXISTS idx_student_material_wrong_answers_date
  ON student_material_wrong_answers(wrong_date);


-- Wangji public homepage inquiry intake
CREATE TABLE IF NOT EXISTS public_inquiries (
  id TEXT PRIMARY KEY,
  created_at TEXT DEFAULT (datetime('now', '+9 hours')),
  updated_at TEXT DEFAULT (datetime('now', '+9 hours')),
  source TEXT DEFAULT 'wangji_public_home',
  parent_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  phone_digits TEXT NOT NULL DEFAULT '',
  student_grade TEXT,
  interest TEXT,
  message TEXT,
  status TEXT DEFAULT 'new',
  handled_at TEXT,
  handled_by TEXT,
  memo TEXT,
  user_agent TEXT,
  ip_hash TEXT
);

CREATE INDEX IF NOT EXISTS idx_public_inquiries_created_at
  ON public_inquiries(created_at);

CREATE INDEX IF NOT EXISTS idx_public_inquiries_status
  ON public_inquiries(status);

CREATE INDEX IF NOT EXISTS idx_public_inquiries_phone
  ON public_inquiries(phone);

CREATE INDEX IF NOT EXISTS idx_public_inquiries_phone_digits
  ON public_inquiries(phone_digits);

-- Student self-study records (오답 다시 풀기 / 유사 문항). Same definition as
-- migrations/20261123_student_self_study_sets.sql; the Worker reports
-- FEATURE_UNAVAILABLE until the table exists and never creates it itself.
CREATE TABLE IF NOT EXISTS student_self_study_sets (
  student_id TEXT NOT NULL,
  assignment_id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('wrong', 'similar')),
  class_id TEXT,
  total INTEGER NOT NULL DEFAULT 0,
  correct INTEGER NOT NULL DEFAULT 0,
  wrong INTEGER NOT NULL DEFAULT 0,
  items_json TEXT NOT NULL DEFAULT '[]',
  started_at TEXT,
  updated_at TEXT,
  completed_at TEXT,
  PRIMARY KEY (student_id, assignment_id, kind)
);

CREATE INDEX IF NOT EXISTS idx_student_self_study_sets_assignment
  ON student_self_study_sets (assignment_id, kind);

CREATE INDEX IF NOT EXISTS idx_student_self_study_sets_class_updated
  ON student_self_study_sets (class_id, updated_at);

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

-- "그림이 이상해요" 신고. Same definition as migrations/20261124_figure_reports.sql; the Worker
-- reports FEATURE_UNAVAILABLE until the table exists and never creates it itself.
CREATE TABLE IF NOT EXISTS figure_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  report_day TEXT NOT NULL,
  question_uid TEXT NOT NULL DEFAULT '',
  archive_file TEXT NOT NULL DEFAULT '',
  question_no INTEGER NOT NULL DEFAULT 0,
  figure_path TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL CHECK (role IN ('problem', 'solution', 'choice')),
  reason_code TEXT NOT NULL CHECK (reason_code IN ('not_visible', 'text_unreadable', 'mismatch', 'missing_parts', 'other')),
  screen TEXT NOT NULL CHECK (screen IN ('exam', 'similar', 'original', 'self_study')),
  width_bucket TEXT NOT NULL CHECK (width_bucket IN ('xs', 'sm', 'md', 'lg')),
  limit_key TEXT NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_figure_reports_once
  ON figure_reports (limit_key, question_uid, archive_file, question_no, figure_path, role, reason_code)
  WHERE limit_key <> '';

CREATE INDEX IF NOT EXISTS idx_figure_reports_day
  ON figure_reports (report_day);

CREATE INDEX IF NOT EXISTS idx_figure_reports_figure
  ON figure_reports (figure_path, question_uid);

-- Additive only. No legacy rows are deleted, aliased or re-approved.
CREATE TABLE IF NOT EXISTS class_exam_assignment_questions (
  assignment_id TEXT NOT NULL REFERENCES class_exam_assignments(id) ON DELETE CASCADE,
  order_no INTEGER NOT NULL CHECK (order_no > 0),
  question_uid TEXT,
  source_archive_file TEXT,
  source_question_no TEXT,
  source_question_ordinal INTEGER,
  source_fingerprint TEXT,
  standard_unit_key TEXT,
  difficulty_at_assignment TEXT,
  metadata_revision TEXT,
  metadata_json TEXT,
  metadata_hash TEXT,
  resolution_status TEXT NOT NULL CHECK (resolution_status IN ('VERIFIED','LEGACY_INFERRED','UNRESOLVED')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (assignment_id, order_no),
  UNIQUE (assignment_id, question_uid),
  CHECK (resolution_status = 'UNRESOLVED' OR (question_uid IS NOT NULL AND source_archive_file IS NOT NULL AND source_question_ordinal > 0))
);
CREATE INDEX IF NOT EXISTS idx_assignment_questions_uid ON class_exam_assignment_questions(question_uid, assignment_id);

CREATE TABLE IF NOT EXISTS class_exam_assignment_lifecycle_events (
  event_id TEXT PRIMARY KEY NOT NULL,
  assignment_id TEXT NOT NULL,
  related_assignment_id TEXT,
  saved_paper_id TEXT,
  student_id TEXT,
  actor_teacher_id TEXT NOT NULL,
  operation TEXT NOT NULL CHECK (
    operation IN ('ADD_RECIPIENTS','EXCLUDE','RESTORE','CANCEL','REPLACEMENT_ASSIGNMENT')
  ),
  operation_identity TEXT NOT NULL UNIQUE,
  occurred_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  metadata_json TEXT NOT NULL DEFAULT '{}'
);

-- No assignment FK/cascade: legacy assignment cleanup must not erase lifecycle history.
CREATE INDEX IF NOT EXISTS idx_archive_assignment_events_assignment_time
ON class_exam_assignment_lifecycle_events(assignment_id,occurred_at,event_id);

CREATE INDEX IF NOT EXISTS idx_archive_assignment_events_related
ON class_exam_assignment_lifecycle_events(related_assignment_id);

CREATE TRIGGER IF NOT EXISTS trg_archive_assignment_events_immutable_update
BEFORE UPDATE ON class_exam_assignment_lifecycle_events
BEGIN
  SELECT RAISE(ABORT, 'ARCHIVE_ASSIGNMENT_EVENT_IMMUTABLE');
END;

CREATE TRIGGER IF NOT EXISTS trg_archive_assignment_events_no_delete
BEFORE DELETE ON class_exam_assignment_lifecycle_events
BEGIN
  SELECT RAISE(ABORT, 'ARCHIVE_ASSIGNMENT_EVENT_IMMUTABLE');
END;

-- Actual exam grading (also applied to existing D1 by the 20261208 migration).
CREATE UNIQUE INDEX IF NOT EXISTS eg_sid_owner ON exam_sessions(id,assignment_id,student_id);
CREATE UNIQUE INDEX IF NOT EXISTS eg_sid_student ON exam_sessions(id,student_id);
CREATE UNIQUE INDEX IF NOT EXISTS eg_live_one ON exam_sessions(assignment_id,student_id)
  WHERE grade_active=1 AND assignment_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS eg_hist_owner ON exam_sessions(assignment_id,student_id,grade_staged);
CREATE INDEX IF NOT EXISTS eg_wrong_lookup ON wrong_answers(session_id,student_id,question_id);

-- 2) 불변 배점판 · 봉인(합계=10000 강제) · 배정 채점 모드
CREATE TABLE IF NOT EXISTS exam_grade_rubric(
  a TEXT NOT NULL REFERENCES class_exam_assignments(id), v INTEGER NOT NULL CHECK(v>0),
  n INTEGER NOT NULL CHECK(n BETWEEN 1 AND 80), rule TEXT NOT NULL, source_hash TEXT NOT NULL,
  lineage_json TEXT NOT NULL CHECK(json_valid(lineage_json)), PRIMARY KEY(a,v)
);
CREATE TABLE IF NOT EXISTS exam_grade_line(
  a TEXT NOT NULL, v INTEGER NOT NULL, n INTEGER NOT NULL CHECK(n BETWEEN 1 AND 80),
  uid TEXT NOT NULL, file TEXT NOT NULL, ordinal INTEGER NOT NULL CHECK(ordinal>0),
  fmt TEXT NOT NULL CHECK(fmt IN ('objective','short_answer','essay')),
  cap INTEGER NOT NULL CHECK(typeof(cap)='integer' AND cap BETWEEN 1 AND 10000),
  proof TEXT NOT NULL CHECK(json_valid(proof)),
  PRIMARY KEY(a,v,n), UNIQUE(a,v,uid), UNIQUE(a,v,file,ordinal),
  FOREIGN KEY(a,v) REFERENCES exam_grade_rubric(a,v)
);
CREATE TABLE IF NOT EXISTS exam_grade_seal(
  a TEXT NOT NULL, v INTEGER NOT NULL, hash TEXT NOT NULL,
  PRIMARY KEY(a,v), FOREIGN KEY(a,v) REFERENCES exam_grade_rubric(a,v)
);
CREATE TRIGGER IF NOT EXISTS eg_seal_check BEFORE INSERT ON exam_grade_seal BEGIN
  SELECT CASE WHEN NOT EXISTS(
    SELECT 1 FROM exam_grade_rubric r JOIN exam_grade_line l ON l.a=r.a AND l.v=r.v
    WHERE r.a=NEW.a AND r.v=NEW.v GROUP BY r.n
    HAVING COUNT(*)=r.n AND MIN(l.n)=1 AND MAX(l.n)=r.n AND SUM(l.cap)=10000
  ) THEN RAISE(ABORT,'INVALID_RUBRIC') END;
END;
CREATE TRIGGER IF NOT EXISTS eg_no_late_line BEFORE INSERT ON exam_grade_line
  WHEN EXISTS(SELECT 1 FROM exam_grade_seal WHERE a=NEW.a AND v=NEW.v)
  BEGIN SELECT RAISE(ABORT,'SEALED'); END;

CREATE TABLE IF NOT EXISTS exam_grade_job(
  id TEXT PRIMARY KEY NOT NULL, a TEXT NOT NULL REFERENCES class_exam_assignments(id),
  kind TEXT NOT NULL CHECK(kind IN ('backfill','resync','rollback')), op_key TEXT NOT NULL UNIQUE,
  from_v INTEGER, to_v INTEGER,
  state TEXT NOT NULL CHECK(state IN ('planned','running','aborting','applied','aborted')),
  plan_hash TEXT NOT NULL, fence INTEGER NOT NULL DEFAULT 0, owner TEXT, lease_until TEXT,
  manifest TEXT NOT NULL CHECK(json_valid(manifest)), UNIQUE(a,id),
  FOREIGN KEY(a,from_v) REFERENCES exam_grade_seal(a,v),
  FOREIGN KEY(a,to_v) REFERENCES exam_grade_seal(a,v)
);
CREATE UNIQUE INDEX IF NOT EXISTS eg_one_job ON exam_grade_job(a) WHERE state IN ('running','aborting');

CREATE TABLE IF NOT EXISTS exam_grade_paper(
  a TEXT PRIMARY KEY NOT NULL REFERENCES class_exam_assignments(id),
  mode TEXT NOT NULL CHECK(mode IN ('actual100','blocked','resyncing')),
  active_v INTEGER, job_id TEXT, reason TEXT, epoch INTEGER NOT NULL DEFAULT 1 CHECK(epoch>=1),
  CHECK((mode='blocked' AND active_v IS NULL AND job_id IS NULL AND reason IS NOT NULL)
     OR (mode='actual100' AND active_v IS NOT NULL AND job_id IS NULL)
     OR (mode='resyncing' AND active_v IS NOT NULL AND job_id IS NOT NULL)),
  FOREIGN KEY(a,active_v) REFERENCES exam_grade_seal(a,v),
  FOREIGN KEY(a,job_id) REFERENCES exam_grade_job(a,id)
);
CREATE TRIGGER IF NOT EXISTS eg_epoch BEFORE UPDATE OF mode,active_v,job_id ON exam_grade_paper
  WHEN (NEW.mode IS NOT OLD.mode OR NEW.active_v IS NOT OLD.active_v OR NEW.job_id IS NOT OLD.job_id)
   AND NEW.epoch<>OLD.epoch+1 BEGIN SELECT RAISE(ABORT,'PAPER_EPOCH'); END;

-- 3) 세션 투영 · 문항 원장 확장 · 학생별 회차/버전 헤드
CREATE TABLE IF NOT EXISTS exam_grade_projection(
  sid TEXT PRIMARY KEY NOT NULL, a TEXT NOT NULL, t TEXT NOT NULL, attempt TEXT NOT NULL,
  round_no INTEGER NOT NULL CHECK(round_no>=1), v INTEGER NOT NULL,
  earned_x100 INTEGER NOT NULL CHECK(typeof(earned_x100)='integer' AND earned_x100 BETWEEN 0 AND 10000),
  missing INTEGER NOT NULL CHECK(missing BETWEEN 0 AND 80), input_hash TEXT NOT NULL,
  FOREIGN KEY(sid,a,t) REFERENCES exam_sessions(id,assignment_id,student_id),
  FOREIGN KEY(attempt,a,t) REFERENCES exam_sessions(id,assignment_id,student_id),
  FOREIGN KEY(a,v) REFERENCES exam_grade_seal(a,v)
);
CREATE INDEX IF NOT EXISTS eg_proj_attempt ON exam_grade_projection(a,t,attempt,v);

CREATE TABLE IF NOT EXISTS exam_grade_head(
  a TEXT NOT NULL REFERENCES class_exam_assignments(id), t TEXT NOT NULL,
  round_no INTEGER NOT NULL CHECK(round_no>=1), revision INTEGER NOT NULL CHECK(revision>=0),
  state TEXT NOT NULL CHECK(state IN ('empty','submitted','reset','withdrawn','legacy_hold')),
  edits_used INTEGER NOT NULL CHECK(edits_used IN (0,1)), sid TEXT,
  locked_at TEXT, locked_by TEXT, confirmed_at TEXT, confirmed_by TEXT,
  legacy_edit_unknown INTEGER NOT NULL DEFAULT 0 CHECK(legacy_edit_unknown IN (0,1)),
  PRIMARY KEY(a,t),
  CHECK((locked_at IS NULL)=(locked_by IS NULL)),
  CHECK((confirmed_at IS NULL)=(confirmed_by IS NULL) AND (confirmed_at IS NULL OR locked_at IS NOT NULL)),
  CHECK(state<>'withdrawn' OR edits_used=1),
  CHECK((state='submitted' AND sid IS NOT NULL)
     OR (state IN ('empty','reset','withdrawn') AND sid IS NULL AND locked_at IS NULL)
     OR state='legacy_hold'),
  FOREIGN KEY(sid,a,t) REFERENCES exam_sessions(id,assignment_id,student_id)
);

-- 4) 보류·미연결 식별 · 멱등 영수증 · 불변 감사 이벤트 · 백필/복구 · 자습 이력 · 사후검증
CREATE TABLE IF NOT EXISTS exam_grade_case(
  a TEXT NOT NULL REFERENCES class_exam_assignments(id), t TEXT NOT NULL, sid TEXT NOT NULL,
  disposition TEXT NOT NULL CHECK(disposition IN ('review','unrestorable','resolved','restored')),
  owned INTEGER NOT NULL CHECK(owned IN (0,1)), reason TEXT NOT NULL,
  proof TEXT NOT NULL CHECK(json_valid(proof)), PRIMARY KEY(a,t,sid),
  FOREIGN KEY(sid,t) REFERENCES exam_sessions(id,student_id)
);
CREATE UNIQUE INDEX IF NOT EXISTS eg_owned_case ON exam_grade_case(sid) WHERE owned=1;
CREATE UNIQUE INDEX IF NOT EXISTS eg_restore_one ON exam_grade_case(a,t) WHERE disposition='restored';
CREATE INDEX IF NOT EXISTS eg_case_sid ON exam_grade_case(sid,disposition);

CREATE TABLE IF NOT EXISTS exam_grade_unlinked(
  sid TEXT PRIMARY KEY NOT NULL REFERENCES exam_sessions(id),
  status TEXT NOT NULL CHECK(status IN ('review','unrestorable','resolved')),
  reason TEXT NOT NULL, proof TEXT NOT NULL CHECK(json_valid(proof)), at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS exam_grade_mutation(
  actor TEXT NOT NULL, scope TEXT NOT NULL, k TEXT NOT NULL, req_hash TEXT NOT NULL,
  guard_ok INTEGER NOT NULL CHECK(guard_ok=1), http INTEGER NOT NULL,
  receipt TEXT NOT NULL CHECK(json_valid(receipt)), at TEXT NOT NULL,
  PRIMARY KEY(actor,scope,k)
);
CREATE TABLE IF NOT EXISTS exam_grade_event(
  a TEXT NOT NULL REFERENCES class_exam_assignments(id), t TEXT NOT NULL, revision INTEGER NOT NULL,
  round_no INTEGER NOT NULL, sid TEXT,
  op TEXT NOT NULL CHECK(op IN ('student_submit','student_edit','student_withdraw','teacher_grade',
    'teacher_confirm','teacher_reset','backfill','resync','rollback')),
  role TEXT NOT NULL CHECK(role IN ('student','teacher','system','legacy_unknown')),
  actor TEXT, k TEXT NOT NULL, at TEXT NOT NULL,
  before_json TEXT NOT NULL CHECK(json_valid(before_json)),
  after_json TEXT NOT NULL CHECK(json_valid(after_json)),
  PRIMARY KEY(a,t,revision),
  FOREIGN KEY(sid,a,t) REFERENCES exam_sessions(id,assignment_id,student_id)
);
CREATE TABLE IF NOT EXISTS exam_grade_job_row(
  job TEXT NOT NULL REFERENCES exam_grade_job(id), t TEXT NOT NULL,
  old_sid TEXT REFERENCES exam_sessions(id), new_sid TEXT REFERENCES exam_sessions(id),
  base_rev INTEGER NOT NULL, base_round INTEGER NOT NULL, input_hash TEXT NOT NULL,
  phase TEXT NOT NULL CHECK(phase IN ('todo','ready','skipped')),
  PRIMARY KEY(job,t), UNIQUE(job,new_sid)
);
CREATE INDEX IF NOT EXISTS eg_backfill_rows ON exam_grade_job_row(job,phase,t);

CREATE TABLE IF NOT EXISTS exam_grade_recalc(
  sid TEXT NOT NULL REFERENCES exam_sessions(id), rule TEXT NOT NULL, rubric_hash TEXT NOT NULL,
  input_hash TEXT NOT NULL, job TEXT NOT NULL REFERENCES exam_grade_job(id),
  PRIMARY KEY(sid,rule,rubric_hash,input_hash)
);
CREATE TABLE IF NOT EXISTS exam_grade_backup(
  job TEXT NOT NULL REFERENCES exam_grade_job(id), t TEXT NOT NULL, part INTEGER NOT NULL,
  digest TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(job,t,part)
);
CREATE TABLE IF NOT EXISTS exam_grade_study_history(
  a TEXT NOT NULL REFERENCES class_exam_assignments(id), t TEXT NOT NULL, round_no INTEGER NOT NULL,
  revision INTEGER NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('wrong','similar')),
  body TEXT NOT NULL CHECK(json_valid(body)), PRIMARY KEY(a,t,round_no,revision,kind)
);
CREATE TABLE IF NOT EXISTS exam_grade_assert(ok INTEGER NOT NULL CHECK(ok=1));

-- 5) 현행/이력 조회 뷰 (blocked·review·unrestorable 기존 성적 보존 + 중복 후보 단일 투영)
CREATE VIEW IF NOT EXISTS exam_sessions_history AS SELECT * FROM exam_sessions WHERE grade_staged=0;

CREATE VIEW IF NOT EXISTS exam_sessions_live AS
WITH flags(sid, priority, verified_a) AS (
  SELECT sid,
         CASE disposition WHEN 'review' THEN 3 WHEN 'unrestorable' THEN 2 ELSE 1 END,
         CASE WHEN owned=1 THEN a END
  FROM exam_grade_case
  WHERE disposition IN ('review','unrestorable') OR (disposition='restored' AND owned=1)
  UNION ALL
  SELECT sid, CASE status WHEN 'review' THEN 3 ELSE 2 END, NULL
  FROM exam_grade_unlinked
  WHERE status IN ('review','unrestorable')
), per_session AS (
  SELECT sid, MAX(verified_a) AS verified_a,
         CASE MAX(priority) WHEN 3 THEN 'review' WHEN 2 THEN 'unrestorable' WHEN 1 THEN 'restored' END AS disposition
  FROM flags GROUP BY sid
)
SELECT s.*,
       COALESCE(NULLIF(s.assignment_id,''), f.verified_a) AS grade_assignment_id,
       p.attempt AS grade_attempt_id, p.v AS rubric_v,
       p.earned_x100, p.missing AS missing_count,
       g.mode AS grade_mode, f.disposition AS case_disposition,
       CASE WHEN s.grade_active IS NULL THEN 'legacy'
            WHEN p.missing>0 THEN 'provisional'
            ELSE 'complete' END AS scoring_status
FROM exam_sessions s
LEFT JOIN per_session f ON s.grade_active IS NULL AND f.sid=s.id
LEFT JOIN exam_grade_projection p ON p.sid=s.id
LEFT JOIN exam_grade_paper g ON g.a=COALESCE(NULLIF(s.assignment_id,''), f.verified_a)
WHERE s.grade_staged=0 AND (
  (s.grade_active=1 AND g.mode IN ('actual100','resyncing') AND g.active_v=p.v
   AND EXISTS (
     SELECT 1 FROM exam_grade_head h
     WHERE h.a=s.assignment_id AND h.t=s.student_id AND h.state='submitted' AND h.sid=s.id
   ))
  OR (s.grade_active IS NULL AND (g.a IS NULL OR g.mode='blocked' OR f.disposition IS NOT NULL))
);

CREATE VIEW IF NOT EXISTS exam_wrongs_live AS
  SELECT w.* FROM wrong_answers w JOIN exam_sessions_live s
  ON s.id=w.session_id AND s.student_id=w.student_id;

CREATE VIEW IF NOT EXISTS assessment_result_items_live AS
  SELECT i.* FROM assessment_result_items i JOIN exam_sessions_live s
  ON s.id=i.session_id AND (i.student_id=s.student_id OR (s.grade_active IS NULL AND i.student_id IS NULL));

CREATE TRIGGER IF NOT EXISTS exam_grade_rubric_UPDATE BEFORE UPDATE ON exam_grade_rubric
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_rubric_DELETE BEFORE DELETE ON exam_grade_rubric
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_line_UPDATE BEFORE UPDATE ON exam_grade_line
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_line_DELETE BEFORE DELETE ON exam_grade_line
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_seal_UPDATE BEFORE UPDATE ON exam_grade_seal
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_seal_DELETE BEFORE DELETE ON exam_grade_seal
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_event_UPDATE BEFORE UPDATE ON exam_grade_event
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_event_DELETE BEFORE DELETE ON exam_grade_event
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_mutation_UPDATE BEFORE UPDATE ON exam_grade_mutation
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_mutation_DELETE BEFORE DELETE ON exam_grade_mutation
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_recalc_UPDATE BEFORE UPDATE ON exam_grade_recalc
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_recalc_DELETE BEFORE DELETE ON exam_grade_recalc
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_backup_UPDATE BEFORE UPDATE ON exam_grade_backup
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_backup_DELETE BEFORE DELETE ON exam_grade_backup
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_study_history_UPDATE BEFORE UPDATE ON exam_grade_study_history
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS exam_grade_study_history_DELETE BEFORE DELETE ON exam_grade_study_history
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER IF NOT EXISTS eg_item_INSERT BEFORE INSERT ON assessment_result_items
  WHEN (NEW.cap_x100 IS NOT NULL OR EXISTS(
    SELECT 1 FROM exam_grade_projection WHERE sid=NEW.session_id))
  AND NOT EXISTS(
    SELECT 1 FROM exam_grade_projection p JOIN exam_grade_line l
      ON l.a=p.a AND l.v=p.v AND l.n=NEW.order_no
    WHERE p.sid=NEW.session_id AND p.a=NEW.assignment_id AND p.t=NEW.student_id
      AND l.uid=NEW.source_question_uid AND l.cap=NEW.cap_x100
      AND (l.fmt<>'objective' OR
           (NEW.earned_x100 IS NOT NULL AND NEW.earned_x100 IN (0,l.cap)))
      AND NEW.max_score IS (l.cap/100.0) AND NEW.score IS (NEW.earned_x100/100.0)
      AND NEW.result_status IS (CASE WHEN NEW.earned_x100 IS NULL THEN 'unchecked'
          WHEN NEW.earned_x100=0 THEN 'wrong' WHEN NEW.earned_x100=l.cap THEN 'correct'
          ELSE 'partial' END)
      AND NEW.is_correct IS (CASE WHEN NEW.earned_x100=0 THEN 0
                                 WHEN NEW.earned_x100=l.cap THEN 1 END)
      AND ((NEW.input_role IS NULL AND NEW.earned_x100 IS NULL AND NEW.input_actor IS NULL AND NEW.input_at IS NULL)
        OR (NEW.input_role='legacy_unknown' AND NEW.input_actor IS NULL)
        OR (NEW.input_role IN ('student','teacher') AND length(trim(NEW.input_actor, ' ' || char(9) || char(10) || char(13)))>0
            AND length(trim(NEW.input_at, ' ' || char(9) || char(10) || char(13)))>0)))
  BEGIN SELECT RAISE(ABORT,'INVALID_MARK'); END;

CREATE TRIGGER IF NOT EXISTS eg_item_UPDATE BEFORE UPDATE ON assessment_result_items
  WHEN (NEW.cap_x100 IS NOT NULL OR EXISTS(
    SELECT 1 FROM exam_grade_projection WHERE sid=NEW.session_id)
    OR OLD.cap_x100 IS NOT NULL OR EXISTS(
      SELECT 1 FROM exam_grade_projection WHERE sid=OLD.session_id))
  AND NOT EXISTS(
    SELECT 1 FROM exam_grade_projection p JOIN exam_grade_line l
      ON l.a=p.a AND l.v=p.v AND l.n=NEW.order_no
    WHERE p.sid=NEW.session_id AND p.a=NEW.assignment_id AND p.t=NEW.student_id
      AND l.uid=NEW.source_question_uid AND l.cap=NEW.cap_x100
      AND (l.fmt<>'objective' OR
           (NEW.earned_x100 IS NOT NULL AND NEW.earned_x100 IN (0,l.cap)))
      AND NEW.max_score IS (l.cap/100.0) AND NEW.score IS (NEW.earned_x100/100.0)
      AND NEW.result_status IS (CASE WHEN NEW.earned_x100 IS NULL THEN 'unchecked'
          WHEN NEW.earned_x100=0 THEN 'wrong' WHEN NEW.earned_x100=l.cap THEN 'correct'
          ELSE 'partial' END)
      AND NEW.is_correct IS (CASE WHEN NEW.earned_x100=0 THEN 0
                                 WHEN NEW.earned_x100=l.cap THEN 1 END)
      AND ((NEW.input_role IS NULL AND NEW.earned_x100 IS NULL AND NEW.input_actor IS NULL AND NEW.input_at IS NULL)
        OR (NEW.input_role='legacy_unknown' AND NEW.input_actor IS NULL)
        OR (NEW.input_role IN ('student','teacher') AND length(trim(NEW.input_actor, ' ' || char(9) || char(10) || char(13)))>0
            AND length(trim(NEW.input_at, ' ' || char(9) || char(10) || char(13)))>0)))
  BEGIN SELECT RAISE(ABORT,'INVALID_MARK'); END;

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

CREATE TABLE IF NOT EXISTS rollover_class_rosters (
  version_id TEXT NOT NULL, effective_date TEXT NOT NULL, class_id TEXT NOT NULL,
  class_name TEXT NOT NULL, teacher_id TEXT, student_id TEXT NOT NULL,
  grade TEXT, PRIMARY KEY(version_id,class_id,student_id)
);
CREATE INDEX IF NOT EXISTS idx_rollover_roster_date ON rollover_class_rosters(effective_date,teacher_id);
CREATE TABLE IF NOT EXISTS rollover_class_roster_teachers (
  version_id TEXT NOT NULL,
  class_id TEXT NOT NULL,
  teacher_id TEXT NOT NULL,
  PRIMARY KEY (version_id, class_id, teacher_id)
);
CREATE TABLE IF NOT EXISTS timetable_year_applications (
  school_year INTEGER PRIMARY KEY, version_id TEXT UNIQUE NOT NULL, applied_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS rollover_enrollment_origins (
  enrollment_id TEXT PRIMARY KEY, original_enrollment_id TEXT NOT NULL, billing_anchor_date TEXT
);

-- Additive only. Apply separately under approval, before provisioning QUESTION_REPORT_SECRET.
-- Group only the same issued UID, source, fingerprints and category. Neither
-- reporter identities, free text, assignment IDs, answers nor student work persist.
CREATE TABLE IF NOT EXISTS question_quality_reports (
  id INTEGER PRIMARY KEY,
  case_key TEXT NOT NULL,
  reporter_key TEXT NOT NULL,
  limit_key TEXT NOT NULL,
  reported_day TEXT NOT NULL,
  reported_at TEXT NOT NULL,
  question_uid TEXT NOT NULL,
  source_archive_file TEXT NOT NULL,
  source_question_ordinal INTEGER NOT NULL CHECK (source_question_ordinal > 0),
  source_fingerprint TEXT NOT NULL,
  metadata_hash TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('answer','explanation','figure','notation','condition','similar_link','type')),
  UNIQUE (case_key, reporter_key)
);
CREATE INDEX IF NOT EXISTS qq_daily ON question_quality_reports(reported_day);
CREATE INDEX IF NOT EXISTS qq_limit ON question_quality_reports(limit_key);

CREATE TABLE IF NOT EXISTS question_quality_cases (
  id INTEGER PRIMARY KEY REFERENCES question_quality_reports(id),
  case_key TEXT NOT NULL UNIQUE,
  reports INTEGER NOT NULL DEFAULT 1,
  last_report_at TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'open' CHECK (state IN ('open','review','correction','verified','dismissed')),
  revision INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS qq_queue ON question_quality_cases(state, id DESC);

CREATE TRIGGER IF NOT EXISTS qq_count AFTER INSERT ON question_quality_reports
BEGIN
  INSERT INTO question_quality_cases (id, case_key, last_report_at)
    VALUES (NEW.id, NEW.case_key, NEW.reported_at)
    ON CONFLICT(case_key) DO UPDATE SET reports=reports+1, last_report_at=MAX(last_report_at,excluded.last_report_at);
END;

-- Append-only events and the state projection commit together. A review
-- reference is an operator's attestation, never an automatic release approval.
CREATE TABLE IF NOT EXISTS question_quality_events (
  case_id INTEGER NOT NULL REFERENCES question_quality_cases(id),
  revision INTEGER NOT NULL CHECK (revision > 0),
  previous TEXT NOT NULL,
  next TEXT NOT NULL,
  reviewer_key TEXT NOT NULL,
  review_commit TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  PRIMARY KEY (case_id, revision),
  CHECK ((next='verified' AND length(review_commit)=40 AND review_commit NOT GLOB '*[^0-9a-f]*') OR
         (next<>'verified' AND review_commit='')),
  CHECK ((previous='open' AND next='review') OR
         (previous='review' AND next IN ('correction','dismissed')) OR
         (previous='correction' AND next IN ('review','verified')) OR
         (previous IN ('verified','dismissed') AND next='review'))
);
CREATE TRIGGER IF NOT EXISTS qq_transition AFTER INSERT ON question_quality_events
BEGIN
  UPDATE question_quality_cases SET state=NEW.next, revision=NEW.revision
    WHERE id=NEW.case_id AND state=NEW.previous AND revision=NEW.revision-1;
  SELECT CASE WHEN changes()<>1 THEN RAISE(ABORT,'STALE_REVIEW') END;
END;
CREATE TRIGGER IF NOT EXISTS qq_event_update BEFORE UPDATE ON question_quality_events
BEGIN SELECT RAISE(ABORT,'AUDIT_IMMUTABLE'); END;
CREATE TRIGGER IF NOT EXISTS qq_event_delete BEFORE DELETE ON question_quality_events
BEGIN SELECT RAISE(ABORT,'AUDIT_IMMUTABLE'); END;
