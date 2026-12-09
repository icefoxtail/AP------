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
  return { DB: {
    prepare(sql) {
      return { bind(...params) {
        return {
          all: async () => ({ results: db.prepare(sql).all(...params) }),
          first: async () => db.prepare(sql).get(...params) ?? null,
          run: async () => db.prepare(sql).run(...params)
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
