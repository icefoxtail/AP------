const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const root = path.resolve(__dirname, '..');
const workerDir = path.join(root, 'apmath/worker-backup/worker');

function toFileUrl(filePath) {
  return String(new URL(`file:///${filePath.replace(/\\/g, '/')}`));
}

function createMockD1(db) {
  function runStatement(statement) {
    const result = db.prepare(statement.sql).run(...statement.bindings);
    return { success: true, meta: { changes: Number(result.changes || 0) } };
  }
  return {
    prepare(sql) {
      return {
        sql,
        bindings: [],
        bind(...values) {
          this.bindings = values.map(value => value === undefined ? null : value);
          return this;
        },
        async first() {
          const row = db.prepare(this.sql).get(...this.bindings);
          return row ? { ...row } : null;
        },
        async all() {
          return { results: db.prepare(this.sql).all(...this.bindings).map(row => ({ ...row })) };
        },
        async run() {
          return runStatement(this);
        }
      };
    },
    async batch(statements) {
      db.exec('BEGIN');
      try {
        const results = statements.map(runStatement);
        db.exec('COMMIT');
        return results;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    }
  };
}

function buildDb() {
  const db = new DatabaseSync(':memory:');
  db.exec(fs.readFileSync(path.join(workerDir, 'schema.sql'), 'utf8'));
  for (const name of ['20260518_timetable_versions_foundation.sql', '20260520_timetable_version_student_assignments.sql', '20260520_timetable_version_classes_foundation.sql', '20261209_rollover_cohorts.sql', '20261209_timetable_editable_year.sql']) {
    db.exec(fs.readFileSync(path.join(workerDir, 'migrations', name), 'utf8'));
  }
  return db;
}

(async () => {
  const mod = await import(toFileUrl(path.join(workerDir, 'routes/timetable-versions.js')));
  const admin = { id: 'admin-1', login_id: 'owner', role: 'admin' };

  function harness() {
    const db = buildDb();
    const env = { DB: createMockD1(db) };
    const api = {
      env,
      run: (sql, ...p) => db.prepare(sql).run(...p),
      get: (sql, ...p) => db.prepare(sql).get(...p),
      all: (sql, ...p) => db.prepare(sql).all(...p),
      async call(method, parts, body = {}) {
        const response = await mod.handleTimetableVersions({ method }, env, admin, ['api', 'timetable-versions', ...parts], new URL(`https://worker.local/api/timetable-versions/${parts.join('/')}`), body);
        return { status: response.status, body: await response.json() };
      },
      student(id, name, status = '재원') { api.run('INSERT INTO students (id, name, grade, status, student_pin) VALUES (?, ?, ?, ?, ?)', id, name, '중1', status, `pin-${id}`); },
      join(c, s) { api.run('INSERT INTO class_students (class_id, student_id) VALUES (?, ?)', c, s); }
    };
    return api;
  }

  // 같은 연도 생성 요청은 동시에 와도 같은 초안을 받는다. 예약 이후 재요청은 날짜와 배치를 보존한다.
  {
    const h = harness();
    h.run("INSERT INTO classes (id, name, grade, is_active) VALUES ('c1','중1 A반','중1',1)");
    h.run("INSERT INTO class_time_slots (id, class_id, day_of_week, start_time, end_time) VALUES ('t1','c1','월','17:00','19:00')");
    h.run("INSERT INTO timetable_versions (id, school_year, title, status) VALUES ('ttv_active', 2030, '운영', 'active')");
    h.student('s1', '가'); h.join('c1', 's1');

    const create = (school_year, effective_from) => h.call('POST', ['create-next-draft'], { school_year, effective_from });
    const simultaneous = await Promise.all([create(2031, '2031-01-11'), create(2031, '2031-01-11')]);
    assert.deepStrictEqual(simultaneous.map(r => r.status), [200, 200]);
    assert.strictEqual(simultaneous.filter(r => r.body.created).length, 1);
    const vid = simultaneous[0].body.timetable_version.id;
    assert.strictEqual(simultaneous[1].body.timetable_version.id, vid);
    const childTables = ['timetable_version_classes', 'timetable_version_slots', 'timetable_version_student_assignments'];
    for (const table of childTables) {
      assert.deepStrictEqual(h.all(`SELECT version_id FROM ${table}`).map(r => r.version_id), [vid]);
    }

    assert.strictEqual((await h.call('POST', [vid, 'students', 'unassign'], { student_id: 's1' })).status, 200);
    assert.strictEqual((await h.call('PATCH', [vid], { status: 'scheduled' })).status, 200);
    const retry = await create(2031, '2031-02-01');
    assert.strictEqual(retry.status, 200);
    assert.strictEqual(retry.body.created, false);
    assert.strictEqual(retry.body.timetable_version.id, vid);
    assert.strictEqual(retry.body.timetable_version.effective_from, '2031-01-11');
    assert.strictEqual(retry.body.timetable_version.status, 'scheduled');
    assert.strictEqual(retry.body.timetable_version.auto_apply_armed, 1);
    assert.strictEqual(h.get('SELECT version_class_id FROM timetable_version_student_assignments WHERE version_id = ?', vid).version_class_id, '__unassigned__');

    h.run("INSERT INTO timetable_versions (id, school_year, title, status) VALUES ('historical', 2031, '이전 초안', 'cancelled')");
    assert.strictEqual((await h.call('PATCH', ['historical'], { status: 'draft' })).status, 409);
    assert.throws(() => h.run("UPDATE timetable_versions SET status = 'draft' WHERE id = 'historical'"), /UNIQUE constraint failed/);

    // 복사 도중 실패하면 처음 생성은 행을 남기지 않고, 재시작은 기존 예약을 보존한다.
    h.run("CREATE TRIGGER reject_seed_slot BEFORE INSERT ON timetable_version_slots BEGIN SELECT RAISE(ABORT, 'fixture seed failure'); END");
    await assert.rejects(create(2032, '2032-01-11'), /fixture seed failure/);
    assert.strictEqual(h.get('SELECT COUNT(*) AS n FROM timetable_versions WHERE school_year = 2032').n, 0);
    await assert.rejects(h.call('POST', [vid, 'restart']), /fixture seed failure/);
    assert.strictEqual(h.get('SELECT status FROM timetable_versions WHERE id = ?', vid).status, 'scheduled');
    h.run('DROP TRIGGER reject_seed_slot');

    const restarts = await Promise.all([h.call('POST', [vid, 'restart']), h.call('POST', [vid, 'restart'])]);
    assert.deepStrictEqual(restarts.map(r => r.status).sort(), [200, 409]);
    const replacement = restarts.find(r => r.status === 200).body.timetable_version.id;
    assert.deepStrictEqual(h.all("SELECT id FROM timetable_versions WHERE school_year = 2031 AND status IN ('draft', 'scheduled')").map(r => r.id), [replacement]);
    for (const table of childTables) {
      assert.deepStrictEqual(h.all(`SELECT version_id FROM ${table}`).map(r => r.version_id).sort(), [vid, replacement].sort());
    }
  }

  // ───────────── 1. 세대가 이어져도 반 id가 길어지지 않고 충돌하지 않는다 ─────────────
  {
    const h = harness();
    h.run("INSERT INTO classes (id, name, grade, subject, teacher_name, is_active) VALUES ('cls_1700000000001','중1 A반','중1','수학','박',1), ('cls_1700000000002','중1 B반','중1','수학','박',1)");
    h.student('s1', '가'); h.student('s2', '나'); h.student('s3', '다');
    h.join('cls_1700000000001', 's1'); h.join('cls_1700000000001', 's3'); h.join('cls_1700000000002', 's2');
    h.run("INSERT INTO class_time_slots (id, class_id, day_of_week, start_time, end_time) VALUES ('t1','cls_1700000000001','월','17:00','19:00'), ('t2','cls_1700000000002','화','17:00','19:00')");
    h.run("INSERT INTO timetable_versions (id, school_year, title, status) VALUES ('ttv_active', 2026, '운영', 'active')");

    let maxVc = 0;
    let maxApplied = 0;
    for (let gen = 1; gen <= 4; gen += 1) {
      const created = await h.call('POST', ['create-next-draft'], { school_year: 2026 + gen });
      assert.strictEqual(created.status, 200, `gen ${gen} create: ${JSON.stringify(created.body)}`);
      const vid = created.body.timetable_version.id;
      const vcs = h.all('SELECT id, source_class_id FROM timetable_version_classes WHERE version_id = ?', vid);
      const opsActive = h.all('SELECT id FROM classes WHERE is_active = 1');
      assert.strictEqual(vcs.length, opsActive.length, `gen ${gen}: 초안 반 수 = 운영 활성 반 수`);
      assert.strictEqual(new Set(vcs.map(v => v.id)).size, vcs.length, `gen ${gen}: 개편안 반 id가 서로 다르다`);
      if (gen === 1) {
        // 이미 저장된 기존 초안과 같은 값(짧은 id는 예전 규칙 그대로)
        assert.deepStrictEqual(vcs.map(v => v.id).sort(), [`tvc_${vid}_cls_1700000000001`, `tvc_${vid}_cls_1700000000002`]);
      }
      const slotCount = h.get('SELECT COUNT(*) AS n FROM timetable_version_slots WHERE version_id = ?', vid).n;
      assert.strictEqual(slotCount, 2, `gen ${gen}: 슬롯이 반마다 하나씩 복사`);
      assert.strictEqual(h.get('SELECT COUNT(*) AS n FROM timetable_version_student_assignments WHERE version_id = ?', vid).n, 3, `gen ${gen}: 학생 3명`);
      const open = await h.call('GET', [vid]);
      assert.strictEqual(open.body.roster_sync.changed, 0, `gen ${gen}: 만든 직후에는 명단이 맞아 있다(새 반 가져오기가 충돌로 무시되지 않는다)`);
      const activated = await h.call('POST', [vid, 'activate']);
      assert.strictEqual(activated.status, 200, `gen ${gen} activate: ${JSON.stringify(activated.body)}`);
      const after = h.all('SELECT id FROM classes WHERE is_active = 1');
      assert.strictEqual(after.length, vcs.length, `gen ${gen}: 적용 뒤 운영 활성 반 수`);
      assert.strictEqual(h.all('SELECT class_id FROM class_students WHERE class_id IN (SELECT id FROM classes WHERE is_active = 1)').length, 3, `gen ${gen}: 적용 뒤 학생 3명 모두 반에 있다`);
      for (const v of vcs) maxVc = Math.max(maxVc, v.id.length);
      for (const c of after) maxApplied = Math.max(maxApplied, c.id.length);
    }
    assert.ok(maxVc <= 165, `개편안 반 id 길이 상한 (${maxVc})`);
    assert.ok(maxApplied <= 120, `운영 반 id 길이 상한 (${maxApplied})`);
  }

  // ───────────── 2. 운영에서 닫힌 반은 개편안에서 removed ─────────────
  {
    const h = harness();
    h.run("INSERT INTO classes (id, name, grade, subject, teacher_name, is_active) VALUES ('c1','중1 A반','중1','수학','박',1), ('c2','중1 B반','중1','수학','박',1), ('c3','중1 C반','중1','수학','박',1)");
    for (const [id, name] of [['s1', '가'], ['s2', '나'], ['s4', '라'], ['s3', '다']]) h.student(id, name);
    h.join('c1', 's1'); h.join('c2', 's2'); h.join('c2', 's4'); h.join('c3', 's3');
    h.run("INSERT INTO timetable_versions (id, school_year, title, status) VALUES ('ttv_active', 2026, '운영', 'active')");
    const created = await h.call('POST', ['create-next-draft'], { school_year: 2031 });
    const vid = created.body.timetable_version.id;
    const vcOf = src => h.get('SELECT * FROM timetable_version_classes WHERE version_id = ? AND source_class_id = ?', vid, src);
    const assigned = () => Object.fromEntries(h.all('SELECT student_id, version_class_id FROM timetable_version_student_assignments WHERE version_id = ?', vid).map(r => [r.student_id, r.version_class_id]));

    // 운영에서 c2를 닫음: s2는 c1로 옮겼고(원장이 개편안에서 손대지 않음) s4는 반이 없다
    h.run("UPDATE classes SET is_active = 0 WHERE id = 'c2'");
    h.run("DELETE FROM class_students WHERE class_id = 'c2' AND student_id = 's2'"); h.join('c1', 's2');

    const blocked = await h.call('POST', [vid, 'activate']);
    assert.strictEqual(blocked.status, 409, '닫힌 반이 남아 있으면 적용 차단(되살아남 방지)');
    assert.deepStrictEqual(blocked.body.roster_diff.closed_classes.map(c => c.ops_class_id), ['c2']);

    const open = await h.call('GET', [vid]);
    assert.deepStrictEqual(open.body.roster_sync.closed_classes.map(c => c.name), [vcOf('c2').name_snapshot]);
    assert.strictEqual(vcOf('c2').status, 'removed');
    assert.strictEqual(assigned().s2, vcOf('c1').id, '손대지 않은 학생은 옮겨 간 반을 따라간다');
    assert.strictEqual(assigned().s4, '__unassigned__', '남은 학생은 미배정');
    assert.strictEqual((await h.call('GET', [vid])).body.roster_sync.changed, 0, '멱등');

    // 원장이 되살리면 다음 갱신이 다시 지우지 않는다
    const restored = await h.call('POST', [vid, 'classes', 'restore'], { class_id: vcOf('c2').id });
    assert.strictEqual(restored.status, 200);
    assert.strictEqual(vcOf('c2').status, 'draft');
    const again = await h.call('GET', [vid]);
    assert.strictEqual(again.body.roster_sync.changed, 0, '되살린 반을 sync가 다시 지우지 않는다');
    assert.strictEqual(vcOf('c2').status, 'draft');
    // 지운 채 적용하는 경우: 닫힌 반이 활성 반으로 되살아나지 않는다
    await h.call('POST', [vid, 'classes', 'remove'], { class_id: vcOf('c2').id });
    assert.strictEqual((await h.call('GET', [vid])).body.roster_sync.changed, 0);
    const activated = await h.call('POST', [vid, 'activate']);
    assert.strictEqual(activated.status, 200, JSON.stringify(activated.body));
    assert.strictEqual(h.get("SELECT is_active FROM classes WHERE id = 'c2'").is_active, 0);
    assert.strictEqual(h.get("SELECT COUNT(*) AS n FROM classes WHERE promotion_version_id = ? AND parent_class_id = 'c2'", vid).n, 0, '닫힌 반은 새 운영 반으로 만들어지지 않는다');
  }

  // ───────────── 3. 적용 예약 + 적용일 자동 반영 ─────────────
  {
    const h = harness();
    h.run("INSERT INTO classes (id, name, grade, subject, teacher_name, is_active) VALUES ('c1','중1 A반','중1','수학','박',1), ('c2','중1 B반','중1','수학','박',1)");
    h.student('s1', '가'); h.student('s2', '나');
    h.join('c1', 's1'); h.join('c2', 's2');
    h.run("INSERT INTO class_time_slots (id, class_id, day_of_week, start_time, end_time) VALUES ('t1','c1','월','17:00','19:00'), ('t2','c2','화','17:00','19:00')");
    h.run("INSERT INTO timetable_versions (id, school_year, title, status) VALUES ('ttv_active', 2026, '운영', 'active')");

    assert.strictEqual(mod.kstDateString(new Date('2031-01-09T14:59:59Z')), '2031-01-09');
    assert.strictEqual(mod.kstDateString(new Date('2031-01-09T15:00:00Z')), '2031-01-10', 'UTC 15:00 = KST 다음 날 0:00');
    assert.strictEqual(mod.kstDateString(new Date('2031-01-09T15:05:00Z')), '2031-01-10');

    const created = await h.call('POST', ['create-next-draft'], { school_year: 2031 });
    const vid = created.body.timetable_version.id;
    // 짜는 동안 신입이 생기고, 원장이 한 명을 미배정으로 뺌
    await h.call('POST', [vid, 'students', 'unassign'], { student_id: 's2' });
    h.student('n1', '신입생'); h.join('c1', 'n1');

    // draft는 날짜가 지나도 자동 적용하지 않는다
    const draftRun = await mod.runScheduledTimetableActivation(h.env, new Date('2031-02-01T15:05:00Z'));
    assert.strictEqual(draftRun.due_count, 0);
    assert.strictEqual(h.get('SELECT status FROM timetable_versions WHERE id = ?', vid).status, 'draft');

    // 예약: 적용일이 오늘 이전·없음이면 거절, 뒤면 scheduled
    assert.strictEqual((await h.call('PATCH', [vid], { status: 'scheduled', effective_from: '2020-01-01' })).status, 400);
    assert.strictEqual((await h.call('PATCH', [vid], { status: 'scheduled', effective_from: '' })).status, 400);
    const scheduled = await h.call('PATCH', [vid], { status: 'scheduled', effective_from: '2031-01-10' });
    assert.strictEqual(scheduled.status, 200, JSON.stringify(scheduled.body));
    assert.strictEqual(scheduled.body.timetable_version.status, 'scheduled');
    // 예약 뒤에도 배치 수정은 된다
    assert.strictEqual((await h.call('POST', [vid, 'students', 'assign'], { student_id: 's1', target_class_id: h.get('SELECT id FROM timetable_version_classes WHERE version_id = ? AND source_class_id = ?', vid, 'c2').id })).status, 200);
    // 예약 상태에서 적용일을 과거로 바꾸는 것은 거절(다음 cron이 몰래 적용하는 것을 막음)
    assert.strictEqual((await h.call('PATCH', [vid], { effective_from: '2020-01-01' })).status, 400);
    // 예약 취소는 draft로
    assert.strictEqual((await h.call('PATCH', [vid], { status: 'draft' })).body.timetable_version.status, 'draft');
    assert.strictEqual((await h.call('PATCH', [vid], { status: 'scheduled' })).body.timetable_version.status, 'scheduled');

    // 적용일 전(한국 시간 1월 9일 23:59)에는 적용 안 됨
    const before = await mod.runScheduledTimetableActivation(h.env, new Date('2031-01-09T14:59:59Z'));
    assert.strictEqual(before.due_count, 0);
    assert.strictEqual(h.get('SELECT status FROM timetable_versions WHERE id = ?', vid).status, 'scheduled');

    // UTC 15:05 = KST 1월 10일 0:05 → 그날 날짜로 판정되어 적용
    const run1 = await mod.runScheduledTimetableActivation(h.env, new Date('2031-01-09T15:05:00Z'));
    assert.strictEqual(run1.today, '2031-01-10');
    assert.strictEqual(run1.due_count, 1);
    assert.strictEqual(run1.results[0].success, true, JSON.stringify(run1));
    assert.strictEqual(h.get('SELECT status FROM timetable_versions WHERE id = ?', vid).status, 'active');
    const appliedOf = sid => h.get('SELECT c.name FROM class_students cs JOIN classes c ON c.id = cs.class_id WHERE c.promotion_version_id = ? AND cs.student_id = ?', vid, sid);
    assert.ok(appliedOf('n1'), '적용 전에 명단이 맞춰져 신입이 들어가 있다');
    assert.ok(appliedOf('s1'));
    assert.ok(!appliedOf('s2'), '미배정 학생은 반 없이 적용된다(적용은 진행)');

    // 로그: 성공, 반 수·학생 수, 미배정 이름, sync로 바뀐 것
    const logs = h.all("SELECT * FROM timetable_version_apply_logs WHERE status = 'auto_success'");
    assert.strictEqual(logs.length, 1);
    const summary = JSON.parse(logs[0].summary_json);
    assert.strictEqual(summary.source, 'scheduled');
    assert.strictEqual(summary.applied_on, '2031-01-10');
    assert.strictEqual(summary.class_count, 2);
    assert.strictEqual(summary.student_count, 2, 's1, n1');
    assert.deepStrictEqual(summary.unassigned_students, ['나']);
    assert.deepStrictEqual(summary.roster_sync.added.map(a => a.name), ['신입생']);

    const latest = await h.call('GET', ['auto-apply-latest']);
    assert.strictEqual(latest.body.auto_apply.status, 'auto_success');
    assert.strictEqual(latest.body.auto_apply.summary.unassigned_students[0], '나');
    assert.strictEqual(latest.body.auto_apply.version_id, vid);

    // 같은 날 cron이 또 돌거나 이미 적용된 경우 중복 적용 없음
    const classCount = h.get('SELECT COUNT(*) AS n FROM classes').n;
    const run2 = await mod.runScheduledTimetableActivation(h.env, new Date('2031-01-09T15:05:00Z'));
    assert.strictEqual(run2.due_count, 0);
    assert.strictEqual(h.get('SELECT COUNT(*) AS n FROM classes').n, classCount);
    assert.strictEqual(h.all("SELECT id FROM timetable_version_apply_logs WHERE status IN ('auto_success','auto_failed')").length, 1);

    // 실패: 반이 모두 삭제된 예약 개편안은 적용되지 않고 scheduled로 남으며 다음 날 다시 시도한다
    const second = await h.call('POST', ['create-next-draft'], { school_year: 2032 });
    const vid2 = second.body.timetable_version.id;
    const vcs2 = h.all("SELECT id FROM timetable_version_classes WHERE version_id = ? AND status != 'excluded'", vid2);
    for (const vc of vcs2) await h.call('POST', [vid2, 'classes', 'remove'], { class_id: vc.id });
    assert.strictEqual((await h.call('PATCH', [vid2], { status: 'scheduled', effective_from: '2032-01-01' })).status, 200);
    const failRun = await mod.runScheduledTimetableActivation(h.env, new Date('2031-12-31T15:05:00Z'));
    assert.strictEqual(failRun.results[0].success, false);
    assert.strictEqual(h.get('SELECT status FROM timetable_versions WHERE id = ?', vid2).status, 'scheduled', '실패하면 예약 상태로 남는다');
    assert.strictEqual(JSON.parse(h.get("SELECT summary_json FROM timetable_version_apply_logs WHERE status = 'auto_failed'").summary_json).error, 'version has no classes');
    assert.strictEqual((await h.call('GET', ['auto-apply-latest'])).body.auto_apply.status, 'auto_failed');
    await h.call('POST', [vid2, 'classes', 'restore'], { class_id: vcs2[0].id });
    const retry = await mod.runScheduledTimetableActivation(h.env, new Date('2032-01-01T15:05:00Z'));
    assert.strictEqual(retry.results[0].success, true, '원인을 고치면 다음 날 cron이 다시 시도해 적용한다');
  }

  // ───────────── 4. 자동 적용은 새 [적용 예약] 흐름으로 예약된 개편안만 ─────────────
  {
    const h = harness();
    h.run("INSERT INTO classes (id, name, grade, subject, teacher_name, is_active) VALUES ('c1','중1 A반','중1','수학','박',1)");
    h.student('s1', '가'); h.join('c1', 's1');
    h.run("INSERT INTO timetable_versions (id, school_year, title, status) VALUES ('ttv_active', 2026, '운영', 'active')");
    const vid = (await h.call('POST', ['create-next-draft'], { school_year: 2031 })).body.timetable_version.id;
    const statusOf = () => h.get('SELECT status FROM timetable_versions WHERE id = ?', vid).status;
    const markers = () => h.all("SELECT status, summary_json FROM timetable_version_apply_logs WHERE version_id = ? AND status LIKE 'schedule_%' ORDER BY rowid", vid);

    // 예전에 API/DB로 scheduled + 과거 적용일만 남은 옛 개편안: 표식이 없으므로 cron이 건드리지 않는다
    h.run("UPDATE timetable_versions SET status = 'scheduled', effective_from = '2026-01-01' WHERE id = ?", vid);
    const legacy = await mod.runScheduledTimetableActivation(h.env, new Date('2026-11-18T15:05:00Z'));
    assert.strictEqual(legacy.due_count, 0);
    assert.strictEqual(legacy.skipped_count, 1);
    assert.strictEqual(legacy.results[0].reason, 'not_scheduled_by_director');
    assert.strictEqual(statusOf(), 'scheduled');
    assert.strictEqual(h.get("SELECT COUNT(*) AS n FROM classes WHERE promotion_version_id = ?", vid).n, 0, '운영에 아무것도 적용되지 않는다');
    const listed = (await h.call('GET', [])).body.timetable_versions.find(v => v.id === vid);
    assert.strictEqual(listed.auto_apply_armed, 0, '화면은 이 개편안을 직접 적용 띠로 안내할 수 있다');
    assert.strictEqual((await h.call('GET', ['auto-apply-latest'])).body.auto_apply, null, '표식·건너뜀은 자동 적용 결과로 나오지 않는다');

    // 새 흐름으로 예약하면 표식이 남고 그날 적용된다
    h.run("UPDATE timetable_versions SET status = 'draft' WHERE id = ?", vid);
    const reserved = await h.call('PATCH', [vid], { status: 'scheduled', effective_from: '2031-01-10' });
    assert.strictEqual(reserved.body.timetable_version.auto_apply_armed, 1);
    assert.deepStrictEqual(markers().map(m => m.status), ['schedule_requested']);
    assert.strictEqual(JSON.parse(markers()[0].summary_json).effective_from, '2031-01-10');
    assert.strictEqual(JSON.parse(markers()[0].summary_json).requested_by, 'owner');
    assert.strictEqual((await h.call('GET', ['auto-apply-latest'])).body.auto_apply, null);

    // 예약 → 취소 → (직접 status만 scheduled로 바꿈): 최근 표식이 취소이므로 적용 안 함
    const cancelled = await h.call('PATCH', [vid], { status: 'draft' });
    assert.strictEqual(cancelled.body.timetable_version.status, 'draft');
    assert.deepStrictEqual(markers().map(m => m.status), ['schedule_requested', 'schedule_cancelled']);
    h.run("UPDATE timetable_versions SET status = 'scheduled' WHERE id = ?", vid);
    const afterCancel = await mod.runScheduledTimetableActivation(h.env, new Date('2031-01-09T15:05:00Z'));
    assert.strictEqual(afterCancel.due_count, 0);
    assert.strictEqual(afterCancel.skipped_count, 1);
    assert.strictEqual(statusOf(), 'scheduled');

    // 다시 예약한 뒤 적용일을 바꾸면 표식이 새 날짜로 남고, 새 날짜에 적용된다(옛 날짜에는 안 됨)
    await h.call('PATCH', [vid], { status: 'scheduled' });
    assert.strictEqual(markers().at(-1).status, 'schedule_requested');
    const moved = await h.call('PATCH', [vid], { effective_from: '2031-01-20' });
    assert.strictEqual(moved.body.timetable_version.auto_apply_armed, 1);
    assert.strictEqual(JSON.parse(markers().at(-1).summary_json).effective_from, '2031-01-20');
    const early = await mod.runScheduledTimetableActivation(h.env, new Date('2031-01-14T15:05:00Z'));
    assert.strictEqual(early.due_count, 0, '옛 적용일(1월 10일) 이후라도 새 적용일 전에는 적용 안 됨');
    assert.strictEqual(statusOf(), 'scheduled');
    // 표식 뒤에 적용일이 직접(DB) 바뀌어 표식의 날짜와 다르면 적용하지 않는다
    h.run("UPDATE timetable_versions SET effective_from = '2031-01-15' WHERE id = ?", vid);
    assert.strictEqual((await mod.runScheduledTimetableActivation(h.env, new Date('2031-01-15T15:05:00Z'))).due_count, 0);
    h.run("UPDATE timetable_versions SET effective_from = '2031-01-20' WHERE id = ?", vid);
    const onDate = await mod.runScheduledTimetableActivation(h.env, new Date('2031-01-19T15:05:00Z'));
    assert.strictEqual(onDate.due_count, 1);
    assert.strictEqual(onDate.results[0].success, true, JSON.stringify(onDate));
    assert.strictEqual(statusOf(), 'active');
  }

  // cron 진입점: 다른 예약 작업과 allSettled로 분리되어 있다
  const indexSource = fs.readFileSync(path.join(workerDir, 'index.js'), 'utf8');
  assert.ok(indexSource.includes('runScheduledTimetableActivation(env, scheduledAt)'), 'index.js scheduled가 적용 예약 작업을 호출해야 함');
  assert.ok(/Promise\.allSettled\(tasks\)/.test(indexSource), '예약 작업은 Promise.allSettled로 서로 분리');
  assert.ok(/cron === '5 15 \* \* \*'/.test(indexSource));

  {
    const h=harness();
    const pin=await import(toFileUrl(path.join(workerDir,'helpers/admin-db.js')));
    const studentRoute=await import(toFileUrl(path.join(workerDir,'routes/students.js')));
    const teacher = { id: 't2', name: '선생가', role: 'teacher' };
    const colleague = { id: 't3', name: '선생나', role: 'teacher' };
    const outsider = { id: 's1', name: '선생가', role: 'student' };
    h.run("INSERT INTO teachers(id,name,login_id,password_hash) VALUES('t2','선생가','teach2','fixture'),('t3','선생나','teach3','fixture')");
    for (const [id,grade,name] of [['m','중3','선생가'],['m1','중1','선생나'],['h','고3','선생가'],['h1','고1','선생나']]) {
      h.run("INSERT INTO classes(id,name,grade,teacher_name,is_active) VALUES(?,?,?,?,1)",id,grade+'A',grade,name);
    }
    h.student('existing','기존');h.join('m','existing');h.join('m1','existing');
    h.run("UPDATE students SET grade='중3',student_pin='1149' WHERE id='existing'");
    h.run("INSERT INTO student_enrollments(id,student_id,branch,class_id,status,start_date,tuition_amount) VALUES('enr1','existing','apmath','m','active','2026-09-05',150000)");
    h.run("INSERT INTO students(id,name,grade,status) VALUES('senior','졸업예정','고3','재원')");
    h.join('h','senior');
    const createdStudent=await studentRoute.handleStudents({method:'POST'},h.env,admin,['api','students'],new URL('https://local.test'),{
      name:'선등록생',grade:'중1',middle_entry_year:2027,class_id:'m1',school_name:'가상학교'
    });
    assert.strictEqual(createdStudent.status,200);
    assert.strictEqual(h.get("SELECT student_pin FROM students WHERE name='선등록생'").student_pin,'7001');
    assert.strictEqual(await pin.generateUniqueStudentPin('중1',h.env,{schoolYear:2031}),'1150');
    assert.strictEqual(await pin.generateUniqueStudentPin('중1',h.env,{schoolYear:2030}),'0001');
    const created=await h.call('POST',['create-next-draft'],{school_year:2027});
    const vid=created.body.timetable_version.id;
    const vc=h.get("SELECT id FROM timetable_version_classes WHERE source_class_id='m' AND version_id=?",vid).id;
    const callAs = (actor, method, parts, data = {}) => mod.handleTimetableVersions(
      { method }, h.env, actor, ['api', 'timetable-versions', ...parts], new URL('https://local.test'), data
    );
    const shared = await (await callAs(teacher, 'GET', [vid])).json();
    assert.deepStrictEqual(shared.timetable_classes.map(c => c.source_class_id).sort(), ['h1', 'm', 'm1']);
    assert.deepStrictEqual(shared.editable_timetable_class_ids.slice().sort(), shared.timetable_classes.map(c => c.version_class_id).sort());
    assert.strictEqual(shared.can_manage_timetable_drafts, true);
    const versions = await (await callAs(colleague, 'GET', [])).json();
    assert.strictEqual(versions.can_manage_timetable_drafts, true);
    assert.ok(shared.timetable_classes.some(c => c.source_class_id === 'm' && c.grade === '고1'));
    assert.ok(shared.timetable_version_student_assignments.some(a => a.student_id === 'existing' && a.version_class_id === vc));
    const other = h.get("SELECT id FROM timetable_version_classes WHERE source_class_id='m1' AND version_id=?", vid).id;
    const otherHigh = h.get("SELECT id FROM timetable_version_classes WHERE source_class_id='h1' AND version_id=?", vid).id;
    const save = (actor, data) => callAs(actor, 'POST', [vid, 'slots', 'save-class-slot'], data);
    assert.strictEqual((await save(outsider, { class_id: otherHigh })).status, 403);
    assert.strictEqual((await callAs(outsider, 'GET', [vid])).status, 403);
    assert.strictEqual((await callAs(outsider, 'POST', [vid, 'activate'])).status, 403);
    assert.strictEqual((await callAs(outsider, 'PATCH', [vid], { status: 'scheduled' })).status, 403);
    assert.strictEqual((await callAs(teacher, 'GET', ['auto-apply-latest'])).status, 200);
    assert.strictEqual((await callAs(teacher, 'POST', ['ensure-active'])).status, 403);

    const registration = await (await callAs(admin, 'POST', [vid, 'students', 'draft-create'], {
      class_id: other, name: '개편안 등록생', grade: '중2', student_pin: '2754', parent_phone: '01000001111'
    })).json();
    assert.ok(registration.success);
    const studentId = registration.student.id;
    const draftStudentFrom = (rows) => rows.find(row => row.student_id === studentId);
    const assertPlacementDetails = (row) => {
      assert.ok(row);
      assert.strictEqual(row.student_name_snapshot, '개편안 등록생');
      assert.strictEqual(row.next_grade, '중2');
      assert.ok(!('student_snapshot' in row));
      assert.ok(!('memo' in row));
    };
    const details = await (await callAs(colleague, 'GET', [vid])).json();
    assertPlacementDetails(draftStudentFrom(details.timetable_version_student_assignments));
    const unassigned = await (await callAs(colleague, 'POST', [vid, 'students', 'unassign'], {
      student_id: studentId, source_class_id: other
    })).json();
    assert.ok(unassigned.success);
    assertPlacementDetails(draftStudentFrom(unassigned.timetable_version_unassigned_students));
    const unassignedDetail = await (await callAs(teacher, 'GET', [vid])).json();
    assertPlacementDetails(draftStudentFrom(unassignedDetail.timetable_version_unassigned_students));
    const reassigned = await (await callAs(teacher, 'POST', [vid, 'students', 'assign'], {
      student_id: studentId, target_class_id: other
    })).json();
    assert.ok(reassigned.success);
    assertPlacementDetails(draftStudentFrom(reassigned.timetable_version_student_assignments));
    assert.strictEqual((await callAs(teacher, 'POST', [vid, 'roster-sync'])).status, 200);

    const lesson = {
      class_id: vc, day_of_week: '월', start_time: '18:30', end_time: '20:30',
      slot_request_id: 'local-draft-slot-1'
    };
    const firstSlot = await (await save(teacher, lesson)).json();
    assert.ok(firstSlot.success, JSON.stringify(firstSlot));
    assert.strictEqual((await save(teacher, lesson)).status, 200);
    assert.strictEqual(h.get('SELECT count(*) AS n FROM timetable_version_slots WHERE version_class_id = ?', vc).n, 1);
    const firstId = firstSlot.timetable_version_slots[0].id;
    assert.strictEqual((await save(teacher, {
      class_id: vc, day_of_week: '토', start_time: '10:00', end_time: '12:00'
    })).status, 200);
    const moved = await (await save(teacher, { ...lesson, slot_id: firstId, day_of_week: '화' })).json();
    assert.ok(moved.success, JSON.stringify(moved));
    assert.deepStrictEqual(moved.timetable_version_slots.map(s => [s.day_of_week, s.start_time]), [
      ['sat', '10:00'], ['tue', '18:30']
    ]);
    assert.strictEqual((await save(teacher, {
      class_id: otherHigh, day_of_week: '수', start_time: '19:00', end_time: '21:00'
    })).status, 200, '모든 교사는 다른 교사의 고등부 반 시간을 배치할 수 있다');
    const middle = await callAs(teacher, 'POST', [vid, 'slots', 'replace-class-slots'], {
      class_id: other,
      slots: [{ day_of_week: 'tue', start_time: '18:30', end_time: '20:00' }]
    });
    assert.strictEqual(middle.status, 200, '모든 교사는 다른 교사의 중등부 반 시간을 배치할 수 있다');
    const preview = await h.call('POST', [vid, 'scan-preview']);
    assert.strictEqual(preview.body.counts.student, 0, '동일 학생의 중등·고등 수업은 따로 배치한다');
    assert.strictEqual(h.get('SELECT count(*) AS n FROM class_time_slots').n, 0, '개편안 편집은 운영에 쓰지 않는다');
    const effectiveFrom = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
    const scheduled = await (await callAs(teacher, 'PATCH', [vid], { status: 'scheduled', effective_from: effectiveFrom })).json();
    assert.ok(scheduled.success, JSON.stringify(scheduled));
    assert.strictEqual(scheduled.timetable_version.status, 'scheduled');
    assert.strictEqual(scheduled.timetable_version.auto_apply_armed, 1);
    const cancelled = await (await callAs(colleague, 'PATCH', [vid], { status: 'draft' })).json();
    assert.ok(cancelled.success, JSON.stringify(cancelled));
    assert.strictEqual(cancelled.timetable_version.status, 'draft');
    h.run("INSERT OR IGNORE INTO teacher_classes(teacher_id, class_id) VALUES (?, 'm'), (?, 'm')", teacher.id, colleague.id);
    h.run("CREATE TRIGGER simulate_interruption BEFORE INSERT ON student_rollover_history BEGIN SELECT RAISE(ABORT,'fixture rollback'); END");
    assert.ok((await h.call('POST',[vid,'activate'])).status>=400);
    assert.strictEqual(h.get("SELECT grade FROM students WHERE id='existing'").grade,'중3');
    assert.strictEqual(h.get("SELECT count(*) AS n FROM timetable_year_applications").n,0);
    h.run("DROP TRIGGER simulate_interruption");
    assert.strictEqual((await callAs(colleague, 'POST', [vid, 'activate'])).status, 200);
    assert.strictEqual(h.get("SELECT grade FROM students WHERE name='선등록생'").grade,'중1');
    assert.strictEqual(h.get("SELECT grade FROM students WHERE id='existing'").grade,'고1');
    assert.strictEqual(h.get("SELECT student_pin FROM students WHERE id='existing'").student_pin,'1149');
    assert.strictEqual(h.get("SELECT student_pin FROM students WHERE name='개편안 등록생'").student_pin,'2754');
    assert.strictEqual(h.get("SELECT count(*) AS n FROM class_students WHERE student_id='existing'").n,2);
    assert.strictEqual(h.get("SELECT status FROM students WHERE id='senior'").status,'퇴원');
    assert.strictEqual(h.get("SELECT billing_anchor_date FROM rollover_enrollment_origins WHERE original_enrollment_id='enr1'").billing_anchor_date,'2026-09-05');
    assert.strictEqual(h.get("SELECT count(*) AS n FROM student_enrollments WHERE student_id='existing' AND status='active' AND tuition_amount=150000").n,1);
    h.run("INSERT INTO attendance(id,student_id,status,date) VALUES ('history-attendance','existing','출석','2027-01-10')");
    const stale=await studentRoute.handleStudents({method:'PATCH'},h.env,admin,['api','students','existing'],new URL('https://local.test'),{grade:'중3'});
    assert.strictEqual(stale.status,409);
    const attendance=await import(toFileUrl(path.join(workerDir,'routes/attendance-homework.js')));
    h.run("UPDATE rollover_class_rosters SET effective_date='2027-01-11' WHERE version_id=?",vid);
    h.run("UPDATE students SET created_at='2026-01-01' WHERE id='existing'");
    const oldLedger=await attendance.handleAttendanceHomework({method:'GET'},h.env,admin,['api','attendance-history'],new URL('https://local.test?date=2027-01-10'));
    const former=(await oldLedger.json()).roster.find(s=>s.id==='existing' && s.class_id==='m');
    assert.strictEqual(former.grade,'중3');
    assert.deepStrictEqual(h.all("SELECT teacher_id FROM rollover_class_roster_teachers WHERE version_id = ? AND class_id = 'm' ORDER BY teacher_id", vid)
      .map(row => row.teacher_id), [teacher.id, colleague.id].sort());
    for (const actor of [teacher, colleague, { id: 'other-staff', role: 'teacher' }]) {
      const isFormerTeacher = actor === teacher || actor === colleague;
      for (const [endpoint, url, list] of [
        ['attendance-history', 'https://local.test?date=2027-01-10', 'roster'],
        ['attendance-month', 'https://local.test?month=2027-01', 'rollover_roster'],
      ]) {
        const result = await attendance.handleAttendanceHomework({ method: 'GET' }, h.env, actor, ['api', endpoint], new URL(url));
        const body = await result.json();
        assert.strictEqual(body[list].some(row => row.id === 'existing' && row.class_id === 'm'), isFormerTeacher);
        assert.strictEqual(body.attendance.some(row => row.id === 'history-attendance'), isFormerTeacher);
      }
    }
    const newLedger=await attendance.handleAttendanceHomework({method:'GET'},h.env,admin,['api','attendance-history'],new URL('https://local.test?date=2027-01-11'));
    assert.strictEqual((await newLedger.json()).roster,undefined,'전환일에는 운영 명단을 사용한다');
    const portal=await import(toFileUrl(path.join(workerDir,'routes/student-portal.js')));
    const login=await portal.handleStudentPortal({method:'POST',json:async()=>({name:'선등록생',pin:'7001'})},h.env,null,
      ['api','student-portal','auth'],new URL('https://local.test'));
    assert.strictEqual(login.status,200);
    assert.strictEqual((await login.json()).student.grade,'중1');
    const liveClass = h.get("SELECT id, schedule_days FROM classes WHERE parent_class_id = 'm' AND promotion_version_id = ?", vid);
    assert.strictEqual(liveClass.schedule_days, '2,6');
    assert.strictEqual(h.get('SELECT count(*) AS n FROM class_time_slots WHERE class_id = ?', liveClass.id).n, 2);
    const applied = await (await callAs(teacher, 'GET', [vid])).json();
    assert.strictEqual(applied.timetable_version.status, 'active');
    assert.strictEqual((await callAs(teacher, 'PATCH', [vid], { title: '활성본 수정' })).status, 403);
    assert.strictEqual((await save(teacher, { ...lesson, slot_id: firstId })).status, 400, '적용된 개편안의 수정은 차단한다');
    assert.strictEqual((await h.call('POST',[vid,'activate'])).status,400);
  }
  // Pause at the real write batch and let the timetable API change the booking.
  // A fresh booking for the same date must also invalidate the old run.
  for (const kind of ['postpone', 'cancel', 'rebook']) {
    const h = harness();
    h.run("INSERT INTO classes (id,name,grade,is_active) VALUES ('race-class','중1 경합 반','중1',1)");
    h.student('race-student', '합성 학생');
    h.join('race-class', 'race-student');
    h.run("INSERT INTO class_time_slots (id,class_id,day_of_week,start_time,end_time) VALUES ('race-slot','race-class','월','17:00','18:30')");
    const created = await h.call('POST', ['create-next-draft'], { school_year: 2031, effective_from: '2031-01-10' });
    assert.strictEqual(created.status, 200);
    const vid = created.body.timetable_version.id;
    assert.strictEqual((await h.call('PATCH', [vid], { status: 'scheduled' })).status, 200);

    const batch = h.env.DB.batch.bind(h.env.DB);
    let changed = false;
    h.env.DB.batch = async statements => {
      if (!changed && statements.some(statement => statement.sql.includes('INSERT INTO timetable_year_applications'))) {
        changed = true;
        if (kind === 'postpone') {
          assert.strictEqual((await h.call('PATCH', [vid], { effective_from: '2031-02-10' })).status, 200);
        } else {
          assert.strictEqual((await h.call('PATCH', [vid], { status: 'draft' })).status, 200);
          if (kind === 'rebook') {
            assert.strictEqual((await h.call('PATCH', [vid], { status: 'scheduled' })).status, 200);
          }
        }
      }
      return batch(statements);
    };
    const result = await mod.runScheduledTimetableActivation(h.env, new Date('2031-01-09T15:05:00Z'));
    assert.ok(changed, kind);
    assert.strictEqual(result.results[0].reason, 'schedule_changed', JSON.stringify(result));
    assert.strictEqual(h.get('SELECT COUNT(*) AS n FROM timetable_year_applications').n, 0);
    assert.strictEqual(h.get('SELECT COUNT(*) AS n FROM classes WHERE promotion_version_id = ?', vid).n, 0);
    assert.strictEqual(h.get("SELECT grade FROM students WHERE id = 'race-student'").grade, '중1');
    assert.strictEqual(h.get('SELECT status FROM timetable_versions WHERE id = ?', vid).status,
      kind === 'cancel' ? 'draft' : 'scheduled');
  }

  console.log('apmath-timetable-draft-lifecycle: all assertions passed');
})().catch(error => {
  console.error(error);
  process.exit(1);
});
