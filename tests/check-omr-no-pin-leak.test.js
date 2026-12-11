const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const moduleUrl = pathToFileURL(path.join(__dirname, '..', 'apmath', 'worker-backup', 'worker', 'routes', 'check-omr.js')).href;

// A tiny stand-in for D1: answers by matching the SQL text, and records every statement it was asked to run.
function fakeDb({ students = [] } = {}) {
  const statements = [];
  const prepare = sql => {
    statements.push(sql);
    let bound = [];
    const stmt = {
      bind(...args) { bound = args; return stmt; },
      async first() {
        if (/FROM teacher_classes/.test(sql)) return bound[0] === 'teacher-1' && bound[1] === 'c1' ? { allowed: 1 } : null;
        if (/FROM classes WHERE id = \?/.test(sql)) return { name: '중3A' };
        return null;
      },
      async all() {
        if (/FROM students WHERE id IN/.test(sql)) {
          // Return only the columns the statement asked for, the way a database would.
          const columns = /SELECT (.+?) FROM students/.exec(sql)[1].split(',').map(name => name.trim());
          return { results: students.map(row => Object.fromEntries(columns.map(name => [name, row[name]]))) };
        }
        return { results: [] };
      }
    };
    return stmt;
  };
  return { db: { prepare }, statements };
}

const teacher = { id: 'teacher-1', role: 'teacher' };
const checkInit = classId => new Request(`https://example.test/api/check-init?class=${classId}&exam=t&date=2026-11-29`);

test('anonymous check-init never reads students or exams', async () => {
  const { handleCheckOmr } = await import(moduleUrl);
  const { db, statements } = fakeDb();
  const request = checkInit('c1');
  const response = await handleCheckOmr(request, { DB: db }, null, ['api', 'check-init'], new URL(request.url));
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { error: 'Unauthorized' });
  assert.deepEqual(statements, []);
});

test('check-init limits staff to their assigned classes', async () => {
  const { handleCheckOmr } = await import(moduleUrl);
  const { db, statements } = fakeDb();
  const request = checkInit('other-class');
  const response = await handleCheckOmr(request, { DB: db }, teacher, ['api', 'check-init'], new URL(request.url));
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { error: 'Forbidden' });
  assert.equal(statements.length, 1);
  assert.match(statements[0], /FROM teacher_classes/);
});

test('authorized class roster does not contain student PINs', async () => {
  const { handleCheckOmr } = await import(moduleUrl);
  const { db, statements } = fakeDb({
    students: [
      { id: 's1', name: '학생1', school_name: '학교', grade: '중3', student_pin: '1234' },
      { id: 's2', name: '학생2', school_name: '학교', grade: '중3', student_pin: '5678' }
    ]
  });
  const request = checkInit('c1');
  const response = await handleCheckOmr(request, { DB: db }, teacher, ['api', 'check-init'], new URL(request.url));
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.students.length, 2);
  assert.equal(JSON.stringify(body).includes('1234'), false);
  assert.equal(JSON.stringify(body).includes('student_pin'), false);
  const studentQuery = statements.find(sql => /FROM students WHERE id IN/.test(sql));
  assert.ok(studentQuery, 'the class roster is read');
  assert.doesNotMatch(studentQuery, /student_pin/);
});

test('retired check-pin returns a portal notice without reading student data', async () => {
  const { handleCheckOmr } = await import(moduleUrl);
  const { db, statements } = fakeDb();
  const request = new Request('https://example.test/api/check-pin', { method: 'POST' });
  const response = await handleCheckOmr(request, { DB: db }, null, ['api', 'check-pin'], new URL(request.url));
  assert.equal(response.status, 410);
  assert.equal((await response.json()).success, false);
  assert.deepEqual(statements, []);
});

test('printed QR links still go to the student portal OMR list', () => {
  const landing = readFileSync(path.join(__dirname, '..', 'check', 'index.html'), 'utf8');
  assert.match(landing, /\.\.\/apmath\/student\/\?omr=1/);
  assert.doesNotMatch(landing, /<script[^>]+src=[^>]*check\.js/i);
});
