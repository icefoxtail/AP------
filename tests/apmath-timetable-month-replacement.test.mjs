import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { handleTimetableMonths, saveCurrentMonthTimetableArchive } from '../apmath/worker-backup/worker/routes/timetable-months.js';

const worker = new URL('../apmath/worker-backup/worker/', import.meta.url);
const apply = (db, file) => db.exec(readFileSync(new URL(file, worker), 'utf8'));

function fixture(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  apply(db, 'schema.sql');
  apply(db, 'migrations/20260618_ap_timetable_month_snapshots.sql');
  db.exec(`
    INSERT INTO classes(id,name,grade,is_active) VALUES ('class','합성 반','중1',1);
    INSERT INTO class_time_slots(id,class_id,day_of_week,start_time,end_time)
    VALUES ('slot','class','월','18:30','20:00');
    INSERT INTO students(id,name,grade,status) VALUES ('student','합성 학생','중1','재원');
    INSERT INTO class_students(class_id,student_id) VALUES ('class','student');
  `);
  const execute = ({ sql, args }) => {
    const stmt = db.prepare(sql);
    return stmt.columns().length
      ? { results: stmt.all(...args) }
      : { results: [], meta: { changes: stmt.run(...args).changes } };
  };
  const prepare = (sql, args = []) => ({
    sql, args, bind: (...values) => prepare(sql, values),
    async first() { return db.prepare(sql).get(...args) ?? null; },
    async all() { return execute({ sql, args }); },
  });
  const env = { DB: {
    prepare,
    async batch(statements) {
      db.exec('BEGIN');
      try {
        const results = statements.map(execute);
        db.exec('COMMIT');
        return results;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
  } };
  const call = (method, key, body) => handleTimetableMonths(
    { method }, env, { id: 'owner', role: 'admin' },
    ['api', 'timetable-months', ...key.split('?')[0].split('/')], new URL('https://fixture.invalid/api/timetable-months/' + key), body
  );
  const replace = () => call('POST', 'snapshot', { mode: 'upsert', month_key: '2027-01', snapshot_date: '2027-01-31' });
  return { db, env, call, replace };
}

test('a failed monthly replacement keeps the previous header, cells and students readable', async t => {
  const f = fixture(t);
  const before = await (await f.replace()).json();
  assert.equal(before.created, true);
  assert.equal(before.timetable_cells.length, 1);
  assert.equal(before.students.length, 1);

  f.db.exec(`
    UPDATE classes SET name = '수정된 합성 반' WHERE id = 'class';
    CREATE TRIGGER fail_snapshot_student BEFORE INSERT ON ap_timetable_month_snapshot_students
    BEGIN SELECT RAISE(ABORT, 'fixture write failed'); END;
  `);
  await assert.rejects(f.replace(), /fixture write failed/);

  const preserved = await (await f.call('GET', '2027-01')).json();
  assert.equal(preserved.snapshot.id, before.snapshot.id);
  assert.deepEqual(preserved.timetable_cells, before.timetable_cells);
  assert.deepEqual(preserved.students, before.students);

  f.db.exec('DROP TRIGGER fail_snapshot_student');
  const updated = await (await f.replace()).json();
  assert.equal(updated.created, true);
  assert.notEqual(updated.snapshot.id, before.snapshot.id);
  assert.deepEqual(updated.timetable_cells.map(row => row.class_name), ['수정된 합성 반']);
  assert.equal(updated.students[0].snapshot_cell_id, updated.timetable_cells[0].id);
  assert.equal(f.db.prepare('SELECT COUNT(*) AS count FROM ap_timetable_month_snapshot_students').get().count, 1);
});

test('two simultaneous month-end jobs publish one complete archive', async t => {
  const f = fixture(t);
  const date = new Date('2027-01-30T15:05:00.000Z');
  const [left, right] = await Promise.all([
    saveCurrentMonthTimetableArchive(f.env, date),
    saveCurrentMonthTimetableArchive(f.env, date),
  ]);
  assert.equal([left, right].filter(result => result.created).length, 1);
  assert.equal([left, right].filter(result => result.skipped === 'already_exists').length, 1);
  const archived = await (await f.call('GET', '2027-01')).json();
  assert.equal(archived.students.length, 1);
  assert.equal(archived.timetable_cells[0].assigned_students[0].id, archived.students[0].id);
});

test('timetable snapshots omit private student data on save, detail and comparison', async t => {
  const f = fixture(t);
  f.db.exec(`
    UPDATE students SET student_pin='fixture-pin', student_phone='fixture-phone', school_name='합성 학교' WHERE id='student';
  `);
  const january = await (await f.replace()).json();
  assert.equal(january.students[0].school_name, '합성 학교');
  assert.equal(f.db.prepare('SELECT raw_meta_json FROM ap_timetable_month_snapshot_students').get().raw_meta_json, null);
  f.db.prepare('UPDATE ap_timetable_month_snapshot_students SET raw_meta_json = ?').run(
    JSON.stringify({ student: { student_pin: 'fixture-pin', student_phone: 'fixture-phone' } })
  );
  const february = await f.call('POST', 'snapshot', { month_key: '2027-02', snapshot_date: '2027-02-28' });
  assert.equal(february.status, 200);
  for (const key of ['2027-01', '2027-02/changes?compare=2027-01']) {
    const response = await f.call('GET', key);
    assert.equal(response.status, 200);
    const payload = await response.json();
    const saved = payload.previous || payload;
    assert.equal(saved.students[0].display_name, '합성 학생');
    assert.equal(saved.timetable_cells[0].assigned_students[0].school_name, '합성 학교');
    assert.equal(Object.hasOwn(saved.students[0], 'raw_meta_json'), false);
    assert.doesNotMatch(JSON.stringify(payload), /fixture-pin|fixture-phone/);
  }
});
