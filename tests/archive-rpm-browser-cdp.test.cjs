'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { connectCdp } = require('../tools/check-archive2-finder-filter-browser.cjs');
const checkMiddle = require('../tools/check-archive-rpm-middle-browser.cjs');

class Socket extends EventTarget {
  sent = [];
  send(bytes) { this.sent.push(JSON.parse(bytes)); }
  receive(message) { this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(message) })); }
  open() {
    const connected = connectCdp(this);
    this.dispatchEvent(new Event('open'));
    return connected;
  }
}

test('browser CDP matches replies by id; a page command error still allows failure capture', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const socket = new Socket(), send = await socket.open();
  const first = send('Runtime.evaluate'), second = send('Page.navigate');
  const [a, b] = socket.sent;
  socket.receive({ method: 'Page.loadEventFired' });
  socket.receive({ id: b.id, result: { frameId: 'b' } });
  socket.receive({ id: a.id, error: { code: -1, message: 'bad evaluation' } });
  await assert.rejects(first, /Runtime.evaluate.*bad evaluation/);
  assert.deepEqual(await second, { frameId: 'b' });
  t.mock.timers.tick(60_000); // No stale timer is allowed to close the session.
  const capture = send('Page.captureScreenshot');
  socket.receive({ id: socket.sent.at(-1).id, result: { data: 'shot' } });
  assert.equal((await capture).data, 'shot');
});

test('an unanswered connection or double-animation-frame evaluation cannot hang cleanup', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const opening = connectCdp(new Socket());
  t.mock.timers.tick(32_000);
  await assert.rejects(opening, /connect.*32000ms/);
  const socket = new Socket(), send = await socket.open();
  const paint = send('Runtime.evaluate', { expression: 'requestAnimationFrame(render)', awaitPromise: true });
  t.mock.timers.tick(32_000);
  await assert.rejects(paint, /Runtime.evaluate.*32000ms/);
  socket.receive({ id: socket.sent[0].id, result: {} });
  await assert.rejects(send('Page.captureScreenshot'), /no response/);
  assert.equal(socket.sent.length, 1);
});

for (const cause of ['close', 'error', 'Inspector.targetCrashed', 'Inspector.detached']) {
  test(`browser CDP ${cause} drains pending calls and rejects follow-ups`, async () => {
    const socket = new Socket(), send = await socket.open();
    const replies = [send('Page.navigate'), send('Runtime.evaluate')];
    if (cause.startsWith('Inspector.')) socket.receive({ method: cause });
    else socket.dispatchEvent(new Event(cause));
    for (const promise of [...replies, send('Page.captureScreenshot')])
      await assert.rejects(promise, new RegExp(cause));
    assert.equal(socket.sent.length, 2);
  });
}

test('RPM transport failure saves its last stage, fails the check, and cannot block on more CDP calls', async t => {
  const reportDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rpm-browser-transport-'));
  t.after(() => fs.rmSync(reportDir, { recursive: true, force: true }));
  const socket = new Socket(), send = await socket.open();
  socket.send = bytes => {
    const command = JSON.parse(bytes);
    socket.sent.push(command);
    if (command.method === 'Page.navigate') socket.receive({ method: 'Inspector.targetCrashed' });
    else socket.receive({ id: command.id, result: { identifier: '1' } });
  };
  const error = t.mock.method(console, 'error', () => {});
  await assert.rejects(checkMiddle({
    send, run: async () => null, wait: async () => assert.fail('entered wait after crash'),
    baseUrl: 'http://127.0.0.1:1', reportDir,
  }), /Page.navigate.*Inspector.targetCrashed/);
  const read = name => JSON.parse(fs.readFileSync(path.join(reportDir, name), 'utf8'));
  const report = read('rpm-middle-browser-report.json');
  assert.equal(report.status, 'FAIL');
  assert.equal(report.lastStage.phase, 'navigate');
  assert.deepEqual(read('rpm-middle-browser-stage.json'), report.lastStage);
  assert.match(error.mock.calls[0].arguments[0], /RPM_MIDDLE_CHROME_FAILURE_STAGE/);
  assert.equal(socket.sent.at(-1).method, 'Page.navigate');
  assert.deepEqual(socket.sent.find(c => c.method === 'Network.setBlockedURLs').params.urls,
    ['*workers.dev/*', '*supabase.co/*']);
});
