// The OMR check endpoints (check-init, check-pin) are reachable without a login. A student's PIN is all it takes
// to open that student's portal, so nothing these endpoints return may contain a PIN, and check-pin must not
// say "ok" for a student id that does not exist.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const moduleUrl = pathToFileURL(path.join(__dirname, '..', 'apmath', 'worker-backup', 'worker', 'routes', 'check-omr.js')).href;

// A tiny stand-in for D1: answers by matching the SQL text, and records every statement it was asked to run.
function fakeDb({ students = [], studentById = {} } = {}) {
  const statements = [];
  const prepare = sql => {
    statements.push(sql);
    let bound = [];
    const stmt = {
      bind(...args) { bound = args; return stmt; },
      async first() {
        if (/FROM students WHERE id = \?/.test(sql)) return studentById[bound[0]] || null;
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

const request = (method, body) => ({ method, json: async () => body });

test('check-init does not return any student PIN', async () => {
  const { handleCheckOmr } = await import(moduleUrl);
  const { db, statements } = fakeDb({
    students: [
      { id: 's1', name: '학생1', school_name: '학교', grade: '중3', student_pin: '1234' },
      { id: 's2', name: '학생2', school_name: '학교', grade: '중3', student_pin: '5678' }
    ]
  });
  const url = new URL('https://example.test/api/check-init?class=c1&exam=t&date=2026-11-29');
  const response = await handleCheckOmr(request('GET'), { DB: db }, null, ['api', 'check-init'], url);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.students.length, 2);
  assert.equal(JSON.stringify(body).includes('1234'), false);
  assert.equal(JSON.stringify(body).includes('student_pin'), false);
  const studentQuery = statements.find(sql => /FROM students WHERE id IN/.test(sql));
  assert.ok(studentQuery, 'the class roster is read');
  assert.doesNotMatch(studentQuery, /student_pin/);
});

test('check-pin: an unknown student id is refused, a wrong PIN is refused, the right PIN and a PIN-less student pass', async () => {
  const { handleCheckOmr } = await import(moduleUrl);
  const { db } = fakeDb({ studentById: { s1: { student_pin: '1234' }, s2: { student_pin: '' } } });
  const call = body => handleCheckOmr(request('POST', body), { DB: db }, null, ['api', 'check-pin'], new URL('https://example.test/api/check-pin'));

  const unknown = await call({ student_id: 'nobody', pin: '0000' });
  assert.equal(unknown.status, 401);
  assert.equal((await unknown.json()).success, false);

  const wrong = await call({ student_id: 's1', pin: '0000' });
  assert.equal(wrong.status, 401);

  const right = await call({ student_id: 's1', pin: '1234' });
  assert.equal(right.status, 200);
  assert.equal((await right.json()).success, true);

  const noPin = await call({ student_id: 's2', pin: '' });
  assert.equal(noPin.status, 200);
});
