-- Additive migration for existing D1 databases. The installer must check
-- exam_sessions.assignment_id and assessment_result_items.source_question_uid
-- before application. Fresh databases already include this DDL in schema.sql.

-- 1) exam_sessions 확장 및 활성/소유 인덱스
ALTER TABLE exam_sessions ADD COLUMN grade_active INTEGER
  CHECK(grade_active IN (0,1) AND (grade_active<>1 OR assignment_id IS NOT NULL));
ALTER TABLE exam_sessions ADD COLUMN grade_staged INTEGER NOT NULL DEFAULT 0
  CHECK(grade_staged IN (0,1) AND (grade_staged=0 OR grade_active IS 0));
CREATE UNIQUE INDEX eg_sid_owner ON exam_sessions(id,assignment_id,student_id);
CREATE UNIQUE INDEX eg_sid_student ON exam_sessions(id,student_id);
CREATE UNIQUE INDEX eg_live_one ON exam_sessions(assignment_id,student_id)
  WHERE grade_active=1 AND assignment_id IS NOT NULL;
CREATE INDEX eg_hist_owner ON exam_sessions(assignment_id,student_id,grade_staged);
CREATE INDEX eg_wrong_lookup ON wrong_answers(session_id,student_id,question_id);

-- 2) 불변 배점판 · 봉인(합계=10000 강제) · 배정 채점 모드
CREATE TABLE exam_grade_rubric(
  a TEXT NOT NULL REFERENCES class_exam_assignments(id), v INTEGER NOT NULL CHECK(v>0),
  n INTEGER NOT NULL CHECK(n BETWEEN 1 AND 80), rule TEXT NOT NULL, source_hash TEXT NOT NULL,
  lineage_json TEXT NOT NULL CHECK(json_valid(lineage_json)), PRIMARY KEY(a,v)
);
CREATE TABLE exam_grade_line(
  a TEXT NOT NULL, v INTEGER NOT NULL, n INTEGER NOT NULL CHECK(n BETWEEN 1 AND 80),
  uid TEXT NOT NULL, file TEXT NOT NULL, ordinal INTEGER NOT NULL CHECK(ordinal>0),
  fmt TEXT NOT NULL CHECK(fmt IN ('objective','short_answer','essay')),
  cap INTEGER NOT NULL CHECK(typeof(cap)='integer' AND cap BETWEEN 1 AND 10000),
  proof TEXT NOT NULL CHECK(json_valid(proof)),
  PRIMARY KEY(a,v,n), UNIQUE(a,v,uid), UNIQUE(a,v,file,ordinal),
  FOREIGN KEY(a,v) REFERENCES exam_grade_rubric(a,v)
);
CREATE TABLE exam_grade_seal(
  a TEXT NOT NULL, v INTEGER NOT NULL, hash TEXT NOT NULL,
  PRIMARY KEY(a,v), FOREIGN KEY(a,v) REFERENCES exam_grade_rubric(a,v)
);
CREATE TRIGGER eg_seal_check BEFORE INSERT ON exam_grade_seal BEGIN
  SELECT CASE WHEN NOT EXISTS(
    SELECT 1 FROM exam_grade_rubric r JOIN exam_grade_line l ON l.a=r.a AND l.v=r.v
    WHERE r.a=NEW.a AND r.v=NEW.v GROUP BY r.n
    HAVING COUNT(*)=r.n AND MIN(l.n)=1 AND MAX(l.n)=r.n AND SUM(l.cap)=10000
  ) THEN RAISE(ABORT,'INVALID_RUBRIC') END;
END;
CREATE TRIGGER eg_no_late_line BEFORE INSERT ON exam_grade_line
  WHEN EXISTS(SELECT 1 FROM exam_grade_seal WHERE a=NEW.a AND v=NEW.v)
  BEGIN SELECT RAISE(ABORT,'SEALED'); END;

CREATE TABLE exam_grade_job(
  id TEXT PRIMARY KEY NOT NULL, a TEXT NOT NULL REFERENCES class_exam_assignments(id),
  kind TEXT NOT NULL CHECK(kind IN ('backfill','resync','rollback')), op_key TEXT NOT NULL UNIQUE,
  from_v INTEGER, to_v INTEGER,
  state TEXT NOT NULL CHECK(state IN ('planned','running','aborting','applied','aborted')),
  plan_hash TEXT NOT NULL, fence INTEGER NOT NULL DEFAULT 0, owner TEXT, lease_until TEXT,
  manifest TEXT NOT NULL CHECK(json_valid(manifest)), UNIQUE(a,id),
  FOREIGN KEY(a,from_v) REFERENCES exam_grade_seal(a,v),
  FOREIGN KEY(a,to_v) REFERENCES exam_grade_seal(a,v)
);
CREATE UNIQUE INDEX eg_one_job ON exam_grade_job(a) WHERE state IN ('running','aborting');

CREATE TABLE exam_grade_paper(
  a TEXT PRIMARY KEY NOT NULL REFERENCES class_exam_assignments(id),
  mode TEXT NOT NULL CHECK(mode IN ('actual100','blocked','resyncing')),
  active_v INTEGER, job_id TEXT, reason TEXT, epoch INTEGER NOT NULL DEFAULT 1 CHECK(epoch>=1),
  CHECK((mode='blocked' AND active_v IS NULL AND job_id IS NULL AND reason IS NOT NULL)
     OR (mode='actual100' AND active_v IS NOT NULL AND job_id IS NULL)
     OR (mode='resyncing' AND active_v IS NOT NULL AND job_id IS NOT NULL)),
  FOREIGN KEY(a,active_v) REFERENCES exam_grade_seal(a,v),
  FOREIGN KEY(a,job_id) REFERENCES exam_grade_job(a,id)
);
CREATE TRIGGER eg_epoch BEFORE UPDATE OF mode,active_v,job_id ON exam_grade_paper
  WHEN (NEW.mode IS NOT OLD.mode OR NEW.active_v IS NOT OLD.active_v OR NEW.job_id IS NOT OLD.job_id)
   AND NEW.epoch<>OLD.epoch+1 BEGIN SELECT RAISE(ABORT,'PAPER_EPOCH'); END;

-- 3) 세션 투영 · 문항 원장 확장 · 학생별 회차/버전 헤드
CREATE TABLE exam_grade_projection(
  sid TEXT PRIMARY KEY NOT NULL, a TEXT NOT NULL, t TEXT NOT NULL, attempt TEXT NOT NULL,
  round_no INTEGER NOT NULL CHECK(round_no>=1), v INTEGER NOT NULL,
  earned_x100 INTEGER NOT NULL CHECK(typeof(earned_x100)='integer' AND earned_x100 BETWEEN 0 AND 10000),
  missing INTEGER NOT NULL CHECK(missing BETWEEN 0 AND 80), input_hash TEXT NOT NULL,
  FOREIGN KEY(sid,a,t) REFERENCES exam_sessions(id,assignment_id,student_id),
  FOREIGN KEY(attempt,a,t) REFERENCES exam_sessions(id,assignment_id,student_id),
  FOREIGN KEY(a,v) REFERENCES exam_grade_seal(a,v)
);
CREATE INDEX eg_proj_attempt ON exam_grade_projection(a,t,attempt,v);

ALTER TABLE assessment_result_items ADD COLUMN earned_x100 INTEGER
  CHECK(earned_x100 IS NULL OR (typeof(earned_x100)='integer' AND earned_x100 BETWEEN 0 AND 10000));
ALTER TABLE assessment_result_items ADD COLUMN cap_x100 INTEGER
  CHECK(cap_x100 IS NULL OR (typeof(cap_x100)='integer' AND cap_x100 BETWEEN 1 AND 10000
    AND (earned_x100 IS NULL OR earned_x100<=cap_x100)));
ALTER TABLE assessment_result_items ADD COLUMN input_role TEXT
  CHECK(input_role IN ('student','teacher','legacy_unknown'));
ALTER TABLE assessment_result_items ADD COLUMN input_actor TEXT;
ALTER TABLE assessment_result_items ADD COLUMN input_at TEXT;

CREATE TABLE exam_grade_head(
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
CREATE TABLE exam_grade_case(
  a TEXT NOT NULL REFERENCES class_exam_assignments(id), t TEXT NOT NULL, sid TEXT NOT NULL,
  disposition TEXT NOT NULL CHECK(disposition IN ('review','unrestorable','resolved','restored')),
  owned INTEGER NOT NULL CHECK(owned IN (0,1)), reason TEXT NOT NULL,
  proof TEXT NOT NULL CHECK(json_valid(proof)), PRIMARY KEY(a,t,sid),
  FOREIGN KEY(sid,t) REFERENCES exam_sessions(id,student_id)
);
CREATE UNIQUE INDEX eg_owned_case ON exam_grade_case(sid) WHERE owned=1;
CREATE UNIQUE INDEX eg_restore_one ON exam_grade_case(a,t) WHERE disposition='restored';
CREATE INDEX eg_case_sid ON exam_grade_case(sid,disposition);

CREATE TABLE exam_grade_unlinked(
  sid TEXT PRIMARY KEY NOT NULL REFERENCES exam_sessions(id),
  status TEXT NOT NULL CHECK(status IN ('review','unrestorable','resolved')),
  reason TEXT NOT NULL, proof TEXT NOT NULL CHECK(json_valid(proof)), at TEXT NOT NULL
);

CREATE TABLE exam_grade_mutation(
  actor TEXT NOT NULL, scope TEXT NOT NULL, k TEXT NOT NULL, req_hash TEXT NOT NULL,
  guard_ok INTEGER NOT NULL CHECK(guard_ok=1), http INTEGER NOT NULL,
  receipt TEXT NOT NULL CHECK(json_valid(receipt)), at TEXT NOT NULL,
  PRIMARY KEY(actor,scope,k)
);
CREATE TABLE exam_grade_event(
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
CREATE TABLE exam_grade_job_row(
  job TEXT NOT NULL REFERENCES exam_grade_job(id), t TEXT NOT NULL,
  old_sid TEXT REFERENCES exam_sessions(id), new_sid TEXT REFERENCES exam_sessions(id),
  base_rev INTEGER NOT NULL, base_round INTEGER NOT NULL, input_hash TEXT NOT NULL,
  phase TEXT NOT NULL CHECK(phase IN ('todo','ready','skipped')),
  PRIMARY KEY(job,t), UNIQUE(job,new_sid)
);
CREATE INDEX eg_backfill_rows ON exam_grade_job_row(job,phase,t);

CREATE TABLE exam_grade_recalc(
  sid TEXT NOT NULL REFERENCES exam_sessions(id), rule TEXT NOT NULL, rubric_hash TEXT NOT NULL,
  input_hash TEXT NOT NULL, job TEXT NOT NULL REFERENCES exam_grade_job(id),
  PRIMARY KEY(sid,rule,rubric_hash,input_hash)
);
CREATE TABLE exam_grade_backup(
  job TEXT NOT NULL REFERENCES exam_grade_job(id), t TEXT NOT NULL, part INTEGER NOT NULL,
  digest TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(job,t,part)
);
CREATE TABLE exam_grade_study_history(
  a TEXT NOT NULL REFERENCES class_exam_assignments(id), t TEXT NOT NULL, round_no INTEGER NOT NULL,
  revision INTEGER NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('wrong','similar')),
  body TEXT NOT NULL CHECK(json_valid(body)), PRIMARY KEY(a,t,round_no,revision,kind)
);
CREATE TABLE exam_grade_assert(ok INTEGER NOT NULL CHECK(ok=1));

-- 5) 현행/이력 조회 뷰 (blocked·review·unrestorable 기존 성적 보존 + 중복 후보 단일 투영)
CREATE VIEW exam_sessions_history AS SELECT * FROM exam_sessions WHERE grade_staged=0;

CREATE VIEW exam_sessions_live AS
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

CREATE VIEW exam_wrongs_live AS
  SELECT w.* FROM wrong_answers w JOIN exam_sessions_live s
  ON s.id=w.session_id AND s.student_id=w.student_id;

CREATE VIEW assessment_result_items_live AS
  SELECT i.* FROM assessment_result_items i JOIN exam_sessions_live s
  ON s.id=i.session_id AND (i.student_id=s.student_id OR (s.grade_active IS NULL AND i.student_id IS NULL));

CREATE TRIGGER exam_grade_rubric_UPDATE BEFORE UPDATE ON exam_grade_rubric
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_rubric_DELETE BEFORE DELETE ON exam_grade_rubric
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_line_UPDATE BEFORE UPDATE ON exam_grade_line
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_line_DELETE BEFORE DELETE ON exam_grade_line
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_seal_UPDATE BEFORE UPDATE ON exam_grade_seal
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_seal_DELETE BEFORE DELETE ON exam_grade_seal
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_event_UPDATE BEFORE UPDATE ON exam_grade_event
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_event_DELETE BEFORE DELETE ON exam_grade_event
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_mutation_UPDATE BEFORE UPDATE ON exam_grade_mutation
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_mutation_DELETE BEFORE DELETE ON exam_grade_mutation
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_recalc_UPDATE BEFORE UPDATE ON exam_grade_recalc
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_recalc_DELETE BEFORE DELETE ON exam_grade_recalc
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_backup_UPDATE BEFORE UPDATE ON exam_grade_backup
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_backup_DELETE BEFORE DELETE ON exam_grade_backup
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_study_history_UPDATE BEFORE UPDATE ON exam_grade_study_history
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER exam_grade_study_history_DELETE BEFORE DELETE ON exam_grade_study_history
  BEGIN SELECT RAISE(ABORT,'IMMUTABLE'); END;

CREATE TRIGGER eg_item_INSERT BEFORE INSERT ON assessment_result_items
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

CREATE TRIGGER eg_item_UPDATE BEFORE UPDATE ON assessment_result_items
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
