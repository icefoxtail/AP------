import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import delivery from '../archive/archive-data-delivery.js';
import { planPublicData } from '../tools/lib/archive-public-data.mjs';

const base = 'https://example.test/AP------/archive/';
const path = 'archive/exams/similar/high/h1/2final/강남여고 (유사).js';
const shell = entry('archive/engine.html', '<main>archive</main>');
function entry(path, text) {
  const content = Buffer.from(text);
  return { path, content, bytes: content.length };
}

function transport(initial) {
  let selected = initial;
  const objects = new Map(initial.objects);
  const requests = [];
  const unavailable = new Set();
  const fetcher = async (input, init) => {
    const url = new URL(input);
    requests.push({ url: url.href, init });
    if (url.pathname.endsWith('/' + delivery.DESCRIPTOR)) return new Response(selected.pages.at(-1).content);
    if (url.href.startsWith(delivery.R2_BASE)) {
      const key = url.href.slice(delivery.R2_BASE.length);
      if (unavailable.has(key)) return new Response(null, { status: 503 });
      const row = objects.get(key);
      return row ? new Response(row.source.content) : new Response(null, { status: 404 });
    }
    throw new Error('Unexpected same-origin fallback: ' + url.href);
  };
  return {
    reader: () => delivery.createReader({ archiveBase: base, fetcher }),
    requests, unavailable,
    select(next) { selected = next; for (const [key, value] of next.objects) objects.set(key, value); },
  };
}

test('adding exam and catalog data grows only the R2 plan and reuses the earlier bytes', async () => {
  const archive = [
    entry(path, 'window.questionBank = [];'),
    entry('archive/data/archive2-catalog-shards-v1/student-type/index.json', '{"items":[]}'),
    entry('archive/exams/textbooks/high/native/q01.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>'),
  ];
  const first = await planPublicData([shell, ...archive]);
  const second = await planPublicData([shell, ...archive, ...archive.map(e => ({ ...e, path: e.path.replace(/(\.[a-z]+)$/, '-next$1') }))]);
  assert.equal(second.data.length, 2 * first.data.length);
  assert.equal(second.pages.reduce((n, e) => n + e.bytes, 0), first.pages.reduce((n, e) => n + e.bytes, 0));
  assert.deepEqual(first.pages.map(e => e.path), [shell.path, delivery.DESCRIPTOR]);
  assert.notEqual(second.manifest, first.manifest);
  const objectCount = plan => [...plan.objects.keys()].filter(key => key.startsWith('objects/')).length;
  assert.equal(objectCount(second), objectCount(first));
});

test('browser and Worker readers pin a release, encode Korean paths and withhold credentials from R2', async () => {
  const first = await planPublicData([shell, entry(path, 'first'), entry('archive/data/catalog.json', 'first catalog')]);
  const next = await planPublicData([shell, entry(path, 'next'), entry('archive/data/catalog.json', 'next catalog')]);
  const net = transport(first);
  const reader = net.reader();
  const bank = new URL(path.substring('archive/'.length) + '?v=1', base);
  const options = { headers: { authorization: 'fixture' }, credentials: 'include' };
  assert.equal(await (await reader.fetch(bank, options)).text(), 'first');
  net.select(next);
  assert.equal(await (await reader.fetch('data/catalog.json')).text(), 'first catalog');
  assert.equal(await (await net.reader().fetch(bank)).text(), 'next');
  const delivered = net.requests.find(row => row.url.includes('/objects/'));
  assert.equal(delivered.init.credentials, 'omit');
  assert.equal(delivered.init.headers, undefined);
  assert.equal(delivered.init.integrity, 'sha256-' + createHash('sha256').update('first').digest('base64'));
  assert.equal(new URL(delivered.url).search, '');
  assert.equal(net.requests.filter(row => row.url.endsWith(delivery.DESCRIPTOR)).length, 2);
  assert.equal((await reader.fetch('data/unpublished.json')).status, 404);
  net.select(first);
  assert.equal(await (await net.reader().fetch(bank)).text(), 'first');
});

test('a missing or corrupt R2 lookup never reads from an older Pages release and can retry', async () => {
  const plan = await planPublicData([shell, entry(path, 'student data')]);
  const net = transport(plan);
  const reader = net.reader();
  const lookup = [...plan.objects.keys()].find(key => key.startsWith('lookups/'));
  net.unavailable.add(lookup);
  await assert.rejects(reader.fetch(new URL(path.slice('archive/'.length), base)), /ARCHIVE_DATA_INDEX_HTTP_503/);
  net.unavailable.delete(lookup);
  const bank = new URL(path.slice('archive/'.length), base);
  assert.equal(await (await reader.fetch(bank)).text(), 'student data');
  const object = plan.objects.get(lookup);
  object.source.content = Buffer.from('wrong manifest');
  await assert.rejects(net.reader().fetch(bank), /ARCHIVE_DATA_INDEX_DIGEST_MISMATCH/);
});

test('an older Pages site and a Git checkout read their own verified relative files', async () => {
  for (const descriptor of [new Response(null, { status: 404 }), Response.json({ schemaVersion: delivery.SCHEMA, manifest: null })]) {
    const urls = [];
    const reader = delivery.createReader({ archiveBase: base, fetcher: async (input) => {
      const url = new URL(input);
      urls.push(url.pathname);
      return url.pathname.endsWith('/' + delivery.DESCRIPTOR) ? descriptor : new Response('existing');
    } });
    const file = new URL(path.slice('archive/'.length), base);
    assert.equal(await (await reader.fetch(file)).text(), 'existing');
    assert.equal(await reader.resolve(file), file.href);
    assert.equal(urls.length, 2);
  }
});

test('the print transaction reads a published source that is absent from Pages', async () => {
  const bankText = 'window.questionBank = [];';
  const network = transport(await planPublicData([shell, entry(path, bankText)]));
  const bankUrl = new URL(path.slice('archive/'.length), base).href;
  let adapter;
  const window = {
    APArchiveData: network.reader(),
    APRenderStateNormalizer: { copy: structuredClone, semanticDigest: () => 'fixture' },
    APScreenRuntime: {
      create(value) {
        adapter = value;
        return {};
      },
    },
    addEventListener() {},
  };
  vm.runInNewContext(readFileSync(new URL('../archive/common-fast-runtime.js', import.meta.url), 'utf8'), {
    window, document: {}, location: { search: '' }, URLSearchParams, AbortController, setTimeout, clearTimeout,
    fetch: async () => new Response(null, { status: 404 }),
  });
  window.APCommonFastRuntime.create({
    name: 'ClinicAdapter',
    sourceIdentity: state => state,
    async prepareState(state, context) {
      state.bank = await context.fetchText(bankUrl, { cache: 'force-cache' });
    },
  });

  const { state } = await adapter.prepare({ state: {}, mode: 'exam', url: base }, {
    abortSignal: new AbortController().signal,
  });
  assert.equal(state.bank, bankText);
  const object = network.requests.find(row => row.url.includes('/objects/'));
  assert.ok(object?.init.signal instanceof AbortSignal);
});
