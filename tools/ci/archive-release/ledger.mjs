// Accept a dedicated D1 binding or the local SQLite adapter. No binding or
// credentials are discovered implicitly. The only public read is descriptor().
import { randomUUID } from 'node:crypto';
import { digest } from '../../lib/archive-public-data.mjs';

export const sha = /^[a-f0-9]{64}$/;
export const gitSha = /^[a-f0-9]{40}$/;
export const hashJSON = value => digest(JSON.stringify(value));
const changed = result => {
  if (result?.meta?.changes !== 1) throw Error('RELEASE_CONFLICT');
};

export async function openLedger(binding, app) {
  if (!sha.test(app)) throw Error('APP_DIGEST_REQUIRED');
  // Without a D1 session D1 uses its primary. Never cache a current pointer.
  const sql = (query, ...values) => {
    const db = binding.withSession ? binding.withSession('first-primary') : binding;
    const stmt = db.prepare(query);
    return values.length ? stmt.bind(...values) : stmt;
  };
  await sql('INSERT OR IGNORE INTO release_head(singleton,app) VALUES(1,?)', app).run();
  const head = () => sql('SELECT generation,digest,app FROM release_head WHERE singleton=1').first();
  if ((await head()).app !== app) throw Error('APP_NOT_COMPATIBLE');
  const history = where => 'SELECT h.*, w.state, w.git_sha, w.receipt_hash FROM release_history h ' +
    'JOIN release_work w ON h.generation=w.generation WHERE ' + where;
  const get = generation => sql(history('h.generation=?'), generation).first();
  const byEvent = id => sql(history('h.event_id=?'), id).first();
  const current = () => sql(history('h.generation=(SELECT generation FROM release_head WHERE singleton=1)')).first();
  return {
    head, get, byEvent, current,
    async descriptor() {
      const row = await current();
      return new Response(row?.envelope ?? '', { status: row ? 200 : 503,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
    },
    async claim(parent, seconds = 120) {
      if (!Number.isInteger(seconds) || seconds < 1 || seconds > 1800) throw Error('INVALID_LEASE_DURATION');
      const token = randomUUID();
      changed(await sql('UPDATE release_head SET lease=?,expires=unixepoch()+? WHERE singleton=1 ' +
        'AND generation=? AND digest=? AND app=? AND (lease IS NULL OR expires<=unixepoch())',
        token, seconds, parent.generation, parent.digest, app).run());
      return token;
    },
    async renew(token) {
      changed(await sql('UPDATE release_head SET expires=unixepoch()+1800 WHERE singleton=1 AND lease=? AND expires>unixepoch()',
        token).run());
    },
    async release(token) {
      await sql('UPDATE release_head SET lease=NULL,expires=NULL WHERE singleton=1 AND lease=?', token).run();
    },
    async commit({ token, event, kind, envelope, privateHash }) {
      const { generation, parent, app: required } = envelope.payload;
      if (required !== app || !sha.test(privateHash) || !sha.test(event) || !Number.isSafeInteger(generation))
        throw Error('INVALID_RELEASE');
      const hash = hashJSON(envelope);
      const prior = await byEvent(event);
      if (prior) {
        if (prior.digest !== hash || prior.private_hash !== privateHash || prior.kind !== kind) throw Error('EVENT_CONFLICT');
        return prior;
      }
      // D1 meta.changes may include the trigger's history/work writes. RETURNING
      // counts only the singleton pointer updated by this conditional statement.
      const result = await sql('UPDATE release_head SET generation=generation+1,digest=?,event_id=?,kind=?,' +
        'envelope=?,private_hash=?,lease=NULL,expires=NULL WHERE singleton=1 AND generation=? AND digest=? ' +
        'AND app=? AND lease=? AND expires>unixepoch() RETURNING generation,digest', hash, event, kind, JSON.stringify(envelope),
        privateHash, generation - 1, parent, app, token).first();
      if (result?.generation !== generation || result.digest !== hash) throw Error('RELEASE_CONFLICT');
      return byEvent(event);
    },
    async advance(row, next, git = null, empty = false) {
      const allowed = row.state === 'CHECK_STUDENT' ? (row.kind === 'source' && !empty ? 'REGISTER' : 'DONE')
        : row.state === 'REGISTER' ? 'GIT_SAVED' : row.state === 'GIT_SAVED' ? 'DONE' : null;
      if (!allowed || next !== allowed || (next === 'GIT_SAVED' &&
          (!gitSha.test(git?.commit) || !sha.test(git?.receiptHash)))) throw Error('INVALID_RELEASE_STEP');
      changed(await sql('UPDATE release_work SET state=?,git_sha=coalesce(?,git_sha),receipt_hash=coalesce(?,receipt_hash) ' +
        'WHERE generation=? AND state=? AND EXISTS (SELECT 1 FROM release_head WHERE generation=? AND digest=? AND app=?)',
        next, git?.commit ?? null, git?.receiptHash ?? null, row.generation, row.state, row.generation, row.digest, app).run());
      return get(row.generation);
    },
  };
}

export async function localLedger(filename, app) {
  const { DatabaseSync } = await import('node:sqlite');
  const { readFileSync } = await import('node:fs');
  const db = new DatabaseSync(filename);
  db.exec(readFileSync(new URL('./ledger.sql', import.meta.url), 'utf8'));
  const binding = { prepare(query) {
    const statement = db.prepare(query);
    const bind = (...args) => ({
      first: () => statement.get(...args) ?? null,
      run: () => ({ meta: { changes: statement.run(...args).changes } }),
    });
    return { ...bind(), bind };
  } };
  try { return { ...await openLedger(binding, app), close: () => db.close() }; }
  catch (error) { db.close(); throw error; }
}
