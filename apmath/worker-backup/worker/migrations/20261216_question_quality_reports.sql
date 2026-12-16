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
