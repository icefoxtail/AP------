import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { handleClasses } from '../apmath/worker-backup/worker/routes/classes.js';

const routeSource = readFileSync(new URL('../apmath/worker-backup/worker/routes/classes.js', import.meta.url), 'utf8');
const teacher = { id: 'teacher-a', role: 'teacher' };

function setup(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(`
    CREATE TABLE classes (id TEXT PRIMARY KEY, is_active INTEGER, parent_class_id TEXT);
    CREATE TABLE teacher_classes (teacher_id TEXT, class_id TEXT);
    CREATE TABLE class_time_slots (class_id TEXT);
    INSERT INTO classes VALUES ('own', 0, NULL), ('other', 1, NULL);
    INSERT INTO teacher_classes VALUES ('teacher-a', 'own'), ('teacher-b', 'other');
    INSERT INTO class_time_slots VALUES ('own'), ('other');
  `);
  // Model the remaining reference tables with just the columns the route reads.
  const blockers = routeSource.match(/const CLASS_DELETE_BLOCKERS = \[([\s\S]*?)\];/)[1];
  const tables = new Map();
  for (const [, table, column] of blockers.matchAll(/\['(\w+)', '(\w+)'\]/g)) {
    if (table === 'classes') continue;
    if (!tables.has(table)) tables.set(table, []);
    tables.get(table).push(column);
  }
  for (const [table, columns] of tables) {
    db.exec(`CREATE TABLE ${table} (${columns.map(column => `${column} TEXT`).join(', ')})`);
  }
  const DB = {
    prepare(sql) {
      return {
        bind(...params) {
          const statement = db.prepare(sql);
          const args = sql.includes('?1')
            ? [Object.fromEntries(params.map((value, index) => [`?${index + 1}`, value]))]
            : params;
          return {
            first: () => statement.get(...args) ?? null,
            run: () => ({ meta: statement.run(...args) })
          };
        }
      };
    },
    async batch(statements) {
      db.exec('BEGIN');
      try {
        const results = statements.map(statement => statement.run());
        db.exec('COMMIT');
        return results;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    }
  };
  return { db, env: { DB } };
}

function purge(env, actor, id) {
  const url = new URL(`https://worker.test/api/classes/${id}/purge`);
  return handleClasses(new Request(url, { method: 'POST' }), env, actor, url.pathname.slice(1).split('/'), url);
}

test('a teacher can permanently remove their empty class and its timetable slots', async t => {
  const { db, env } = setup(t);
  const result = await purge(env, teacher, 'own');
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { success: true, mode: 'deleted', id: 'own' });
  assert.equal(db.prepare('SELECT id FROM classes').get().id, 'other');
  assert.equal(db.prepare('SELECT class_id FROM teacher_classes').get().class_id, 'other');
  assert.equal(db.prepare('SELECT class_id FROM class_time_slots').get().class_id, 'other');
  assert.equal((await purge(env, teacher, 'own')).status, 404);
});

test('a different teacher and a student cannot delete the class', async t => {
  const { db, env } = setup(t);
  assert.equal((await purge(env, teacher, 'other')).status, 403);
  assert.equal((await purge(env, { ...teacher, role: 'student' }, 'own')).status, 403);
  assert.equal(db.prepare('SELECT count(*) AS n FROM classes').get().n, 2);
});

test('an active class must be hidden before a teacher can delete it', async t => {
  const { db, env } = setup(t);
  for (const status of [1, null]) {
    db.prepare("UPDATE classes SET is_active = ? WHERE id = 'own'").run(status);
    const result = await purge(env, teacher, 'own');
    assert.equal(result.status, 409);
    assert.equal((await result.json()).error, 'class_must_be_hidden');
    assert.equal(db.prepare('SELECT count(*) AS n FROM teacher_classes').get().n, 2);
    assert.equal(db.prepare('SELECT count(*) AS n FROM class_time_slots').get().n, 2);
  }
  db.prepare("UPDATE classes SET is_active = 0 WHERE id = 'own'").run();
  assert.equal((await purge(env, teacher, 'own')).status, 200);
});

test('student, exam, draft or billing links block deletion and leave class metadata intact', async t => {
  const { db, env } = setup(t);
  for (const [table, column] of [
    ['class_students', 'class_id'],
    ['school_exam_records', 'class_id'],
    ['class_exam_assignments', 'class_id'],
    ['timetable_version_classes', 'source_class_id'],
    ['payment_items', 'class_id']
  ]) {
    db.prepare(`INSERT INTO ${table} (${column}) VALUES (?)`).run('own');
    const result = await purge(env, teacher, 'own');
    assert.equal(result.status, 409, table);
    assert.equal((await result.json()).error, 'class_delete_blocked');
    assert.equal(db.prepare('SELECT count(*) AS n FROM classes').get().n, 2);
    assert.equal(db.prepare('SELECT count(*) AS n FROM teacher_classes').get().n, 2);
    assert.equal(db.prepare('SELECT count(*) AS n FROM class_time_slots').get().n, 2);
    db.prepare(`DELETE FROM ${table} WHERE ${column} = ?`).run('own');
  }
});
