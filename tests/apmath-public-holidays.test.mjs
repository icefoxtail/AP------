import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import {
  readPublicHolidayDates,
  readStaffPublicHolidays,
  refreshPublicHolidayCalendars
} from '../apmath/worker-backup/worker/helpers/public-holidays.js';
import { handleAttendanceHomework } from '../apmath/worker-backup/worker/routes/attendance-homework.js';

function createEnv(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const worker = new URL('../apmath/worker-backup/worker/', import.meta.url);
  db.exec(readFileSync(new URL('schema.sql', worker), 'utf8'));
  db.exec(readFileSync(new URL('migrations/20261209_apms_public_holiday_years.sql', worker), 'utf8'));
  return { db, DB: {
    prepare(sql) {
      return { bind(...params) {
        assert.ok(params.length <= 100, 'D1 supports at most 100 bound values per query');
        return {
          all: async () => ({ results: db.prepare(sql).all(...params) }),
          first: async () => db.prepare(sql).get(...params) ?? null,
          run: async () => ({ meta: { changes: db.prepare(sql).run(...params).changes } })
        };
      } };
    }
  } };
}

function yearResponse(year, holidayDates = [], ordinaryDates = []) {
  return Response.json([
    ...[`${year}-01-01`, `${year}-12-25`, ...holidayDates].map(date => ({ date, holiday: true })),
    ...ordinaryDates.map(date => ({ date, holiday: false }))
  ]);
}

test('syncs Korean calendar years and both staff roles see the same monthly holidays', async t => {
  const env = createEnv(t);
  const requestedYears = [];
  const beforeNewYearKst = new Date('2026-12-31T14:59:59Z');
  const results = await refreshPublicHolidayCalendars(env, beforeNewYearKst, async url => {
    const year = Number(url.slice(-9, -5));
    requestedYears.push(year);
    return yearResponse(year, [`${year}-01-02`, `${year}-01-02`], [`${year}-01-05`]);
  });
  assert.deepEqual(requestedYears, [2026, 2027]);
  assert.deepEqual(results.map(row => row.count), [3, 3]);
  assert.ok((await readStaffPublicHolidays(env, new Date('2027-01-01T12:00:00Z'))).includes('2026-12-25'));
  for (const role of ['admin', 'teacher']) {
    const response = await handleAttendanceHomework({ method: 'GET' }, env, { id: role, name: role, role },
      ['api', 'attendance-month'], new URL('https://test.local/api/attendance-month?month=2027-01'));
    assert.equal(response.status, 200);
    assert.deepEqual((await response.json()).public_holidays, ['2027-01-01', '2027-01-02']);
  }
});

test('year refresh keeps the last usable calendar during outages and refreshes newly published dates', async t => {
  const env = createEnv(t);
  const afterMidnightKst = new Date('2026-12-31T15:05:00Z');
  const results = await refreshPublicHolidayCalendars(env, afterMidnightKst, async url => {
    return url.endsWith('/2027.json') ? yearResponse(2027, ['2027-02-09']) : new Response(null, { status: 404 });
  });
  assert.deepEqual(results.map(row => row.year), [2027, 2028]);
  assert.match(results[1].error, /404/);
  const readFebruary = () => readPublicHolidayDates(env, '2027-02-01', '2027-02-28');
  assert.deepEqual(await readFebruary(), ['2027-02-09']);

  const nextDay = new Date('2027-01-01T15:05:00Z');
  const bad = await refreshPublicHolidayCalendars(env, nextDay, async url =>
    url.endsWith('/2027.json') ? yearResponse(2027, ['2027-02-30']) : Response.json([]));
  assert.ok(bad.every(row => row.error));
  assert.deepEqual(await readFebruary(), ['2027-02-09']);

  await refreshPublicHolidayCalendars(env, nextDay, async url =>
    yearResponse(Number(url.slice(-9, -5)), url.endsWith('/2027.json') ? ['2027-02-09', '2027-02-10'] : []));
  assert.deepEqual(await readFebruary(), ['2027-02-09', '2027-02-10']);
  assert.deepEqual(await readPublicHolidayDates(env, '2028-01-01', '2028-01-31'), ['2028-01-01']);
});

test('teacher month keeps pre- and post-rollover records with over 100 combined students', async t => {
  const env = createEnv(t);
  env.db.exec(`
    INSERT INTO classes(id,name) VALUES ('old','이전 반'),('current','현재 반');
    INSERT INTO teacher_classes(teacher_id,class_id) VALUES ('teacher','current');
    WITH RECURSIVE ids(n) AS (VALUES (1) UNION ALL SELECT n+1 FROM ids WHERE n<111)
    INSERT INTO students(id,name) SELECT printf('s%03d',n),printf('학생 %03d',n) FROM ids;
    INSERT INTO class_students(class_id,student_id)
    SELECT 'current',id FROM students WHERE id BETWEEN 's056' AND 's110';
    INSERT INTO rollover_class_rosters(version_id,effective_date,class_id,class_name,teacher_id,student_id)
    SELECT 'fixture','2027-01-15','old','이전 반','teacher',id FROM students WHERE id <= 's055';
    INSERT INTO attendance(id,student_id,status,date) VALUES
      ('old-before','s001','출석','2027-01-10'),('old-after','s001','출석','2027-01-20'),
      ('new-before','s056','출석','2027-01-10'),('new-after','s056','출석','2027-01-20'),
      ('other','s111','출석','2027-01-20');
    INSERT INTO homework(id,student_id,status,date) SELECT id,student_id,status,date FROM attendance;
    INSERT INTO academy_schedules(id,schedule_type,title,schedule_date,target_scope,student_id)
    SELECT id,'fixture',id,date,'student',student_id FROM attendance;
  `);
  const response = await handleAttendanceHomework({ method: 'GET' }, env, { id: 'teacher', name: '선생님', role: 'teacher' },
    ['api', 'attendance-month'], new URL('https://fixture.invalid/api/attendance-month?month=2027-01'));
  assert.equal(response.status, 200);
  const month = await response.json();
  assert.equal(month.rollover_roster.length, 55);
  assert.equal(month.current_roster.length, 55);
  assert.equal(month.class_student_meta.length, 55);
  for (const rows of [month.attendance, month.homework]) {
    assert.deepEqual(rows.map(row => row.id).sort(), ['new-after', 'new-before', 'old-before']);
  }
  assert.deepEqual(month.academy_schedules.map(row => row.id), ['old-before', 'new-after']);
});

test('a partial feed with both year anchors keeps the last complete calendar', async t => {
  const env = createEnv(t);
  env.db.exec(`
    INSERT INTO apms_public_holiday_years(year, dates_json, refreshed_at)
    VALUES (2027, '["2027-01-01","2027-02-09","2027-08-15","2027-12-25"]', '2026-12-10T00:00:00.000Z')
  `);
  const partialFeed = async url => {
    const year = new URL(url).pathname.slice(1, 5);
    return new Response(JSON.stringify(['01-01', '12-25'].map(day => ({ date: year + '-' + day, holiday: true }))));
  };
  const result = await refreshPublicHolidayCalendars(env, new Date('2027-01-05T00:00:00.000Z'), partialFeed);
  assert.equal(result[0].skipped, 'older_or_partial_calendar');
  assert.deepEqual(await readPublicHolidayDates(env, '2027-01-01', '2027-12-31'),
    ['2027-01-01', '2027-02-09', '2027-08-15', '2027-12-25']);
  assert.equal(env.db.prepare('SELECT refreshed_at FROM apms_public_holiday_years WHERE year = 2027').get().refreshed_at,
    '2026-12-10T00:00:00.000Z');
});

test('attendance uses the current class scope before rollover schema deployment', async t => {
  const env = createEnv(t);
  env.db.exec(`
    DROP TABLE rollover_class_roster_teachers;
    DROP TABLE rollover_class_rosters;
    INSERT INTO classes(id,name) VALUES ('current','담당 반');
    INSERT INTO students(id,name) VALUES ('own','담당 학생'), ('other','다른 학생');
    INSERT INTO teacher_classes(teacher_id,class_id) VALUES ('teacher','current');
    INSERT INTO class_students(class_id,student_id) VALUES ('current','own');
    INSERT INTO attendance(id,student_id,status,date) VALUES
      ('own-attendance','own','출석','2027-01-10'), ('other-attendance','other','출석','2027-01-10');
  `);
  for (const [endpoint,url] of [
    ['attendance-history','https://fixture.invalid/api/attendance-history?date=2027-01-10'],
    ['attendance-month','https://fixture.invalid/api/attendance-month?month=2027-01'],
  ]) {
    const response = await handleAttendanceHomework({ method: 'GET' }, env, { id: 'teacher', name: '선생님', role: 'teacher' },
      ['api', endpoint], new URL(url));
    assert.equal(response.status, 200);
    assert.deepEqual((await response.json()).attendance.map(row => row.id), ['own-attendance']);
  }
});

test('an equal-sized response cannot remove a confirmed holiday', async t => {
  const env = createEnv(t);
  const feed = dates => async url => {
    const year = new URL(url).pathname.slice(1, 5);
    return Response.json(dates.map(day => ({ date: year + '-' + day, holiday: true })));
  };
  const confirmed = ['01-01', '03-01', '08-15', '12-25'];
  await refreshPublicHolidayCalendars(env, new Date('2027-01-05T00:00:00Z'), feed(confirmed));
  const refreshed = await refreshPublicHolidayCalendars(env, new Date('2027-01-06T00:00:00Z'),
    feed(['01-01','03-01','10-03','12-25']));
  assert.equal(refreshed[0].skipped, 'older_or_partial_calendar');
  assert.deepEqual(await readPublicHolidayDates(env, '2027-01-01','2027-12-31'),
    confirmed.map(day => '2027-' + day));
  await refreshPublicHolidayCalendars(env, new Date('2027-01-07T00:00:00Z'),
    feed([...confirmed,'10-03']));
  assert.ok((await readPublicHolidayDates(env, '2027-01-01','2027-12-31')).includes('2027-10-03'));
});
