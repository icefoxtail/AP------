import { sign } from 'node:crypto';
import delivery from '../../../archive/archive-data-delivery.js';
import { digest } from '../../lib/archive-public-data.mjs';
import { FORMAT, openReader, verifyDescriptor } from './reader.mjs';
import { sha, hashJSON } from './ledger.mjs';
import { stageSnapshot } from './snapshot.mjs';
import { registrationTargets, validateRegistration, drainRegistration } from './registration.mjs';

const proofKey = id => 'proofs/' + id + '.json';

// Only this publisher owns the private signing key. A verifier/consumer needs
// just the public key, app contract and the student's public transport.
export function publisher({ ledger, store, proofs, privateKey, publicKey, app, authorize, student }) {
  const trust = { publicKey, app };
  const recover = async row => {
    if (!row) throw Error('RELEASE_NOT_FOUND');
    const release = await verifyDescriptor(JSON.parse(row.envelope), {
      ...trust, generation: row.generation, expectedDigest: row.digest,
    });
    const bytes = await proofs.read(proofKey(row.private_hash));
    if (digest(bytes) !== release.binding) throw Error('UNBOUND_HISTORY');
    const record = JSON.parse(bytes);
    if (record.event !== row.event_id || record.kind !== row.kind ||
        record.snapshot.manifest !== release.manifest || record.snapshot.indexVersion !== release.indexVersion)
      throw Error('INCONSISTENT_RELEASE');
    return record.snapshot;
  };
  async function verifyView(row, snapshot, transport, paths) {
    const view = await openReader({ ...transport, delivery, ...trust, generation: row.generation, expectedDigest: row.digest });
    for (const path of paths) {
      const expected = snapshot.files[path];
      if (!expected) throw Error('UNPUBLISHED_PATH:' + path);
      const bytes = await view.bytes(path);
      if (bytes.length !== expected[1] || digest(bytes) !== expected[0]) throw Error('READBACK_MISMATCH:' + path);
    }
    return view;
  }

  async function publish({ event, parent, input, rollbackTo, indexOf }) {
    if (!sha.test(event) || !parent || (rollbackTo !== undefined && indexOf !== undefined)) throw Error('RELEASE_REQUEST');
    const kind = rollbackTo !== undefined ? 'rollback' : indexOf !== undefined ? 'index' : 'source';
    const intent = hashJSON({ event, parent, kind, rollbackTo, indexOf, receipt: input?.receipt,
      exams: input?.exams, images: input?.images, held: input?.held, retired: input?.retired, delta: input?.delta });
    const prior = await ledger.byEvent(event);
    if (prior) {
      const bytes = await proofs.read(proofKey(prior.private_hash));
      if (JSON.parse(bytes).intent !== intent) throw Error('EVENT_CONFLICT');
      await recover(prior);
      return { row: prior, replay: true };
    }
    const current = await ledger.current();
    if ((current?.digest ?? '') !== parent.digest || (current?.generation ?? 0) !== parent.generation)
      throw Error('STALE_PARENT');
    const previous = current ? await recover(current) : null;
    if (kind === 'index' && (current?.digest !== indexOf || current?.state !== 'GIT_SAVED' ||
        input.receipt.registeredMainSHA !== current.git_sha)) throw Error('UNREGISTERED_INDEX');
    let snapshot, metrics;
    if (kind === 'rollback') {
      const old = await ledger.get(rollbackTo);
      if (old?.state !== 'DONE' || rollbackTo >= parent.generation) throw Error('ROLLBACK_NOT_VERIFIED');
      snapshot = await recover(old);
      metrics = { changed: Object.keys(snapshot.files) };
    } else {
      if (await authorize({ kind, previous, input, parent }) !== true) throw Error('RELEASE_NOT_AUTHORIZED');
      ({ snapshot, metrics } = await stageSnapshot({ ...input, previous, store, kind, parent, app }));
      if (kind === 'source' && previous && snapshot.manifest === previous.manifest && snapshot.indexVersion === previous.indexVersion &&
          hashJSON([snapshot.exams,snapshot.held,snapshot.retired]) === hashJSON([previous.exams,previous.held,previous.retired]))
        return { row: current, unchanged: true, metrics };
    }
    if (kind !== 'rollback') {
      const unresolved = current && current.state !== 'DONE' ? previous.affected : [];
      snapshot.affected = [...new Set([...metrics.affected, ...unresolved])].sort();
      snapshot.changed = metrics.changed.filter(path => Object.hasOwn(snapshot.files, path));
      const affected = new Set(snapshot.affected);
      const prior = new Map((previous?.exams ?? []).map(e => [e.file, e]));
      const carry = new Set(current?.state === 'DONE' ? [] : previous?.registerUids);
      const held = new Set((previous?.held ?? []).map(e => e.id));
      snapshot.registerUids = snapshot.exams.filter(e => affected.has(e.id)).flatMap(e => {
        const before = prior.get(e.file);
        if (!before || before.id !== e.id || held.has(e.id) || !snapshot.questionHashes[e.file] ||
            !previous.questionHashes[e.file]) return e.uids;
        return e.uids.filter((uid,i) => carry.has(uid) || before.uids[i] !== uid ||
          previous.questionHashes[e.file][i] !== snapshot.questionHashes[e.file][i]);
      });
    }
    const bytes = Buffer.from(JSON.stringify({ kind, event, intent, snapshot }));
    const privateHash = digest(bytes);
    await proofs.put(proofKey(privateHash), bytes);
    const payload = { schema: FORMAT, generation: parent.generation + 1, parent: parent.digest,
      app, manifest: snapshot.manifest, indexVersion: snapshot.indexVersion, binding: privateHash };
    const signature = sign('sha256', Buffer.from(JSON.stringify(payload)),
      { key: privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64');
    const envelope = { payload, signature };
    const stage = { generation: payload.generation, digest: hashJSON(envelope) };
    const check = new Set(metrics.changed.filter(path => Object.hasOwn(snapshot.files, path)));
    const selected = new Set(snapshot.affected);
    for (const exam of snapshot.exams) if (selected.has(exam.id))
      for (const p of [exam.file, ...exam.images]) check.add(p);
    await verifyView(stage, snapshot, { descriptor: async () => Response.json(envelope), readObject: store.read }, check);
    // Staging does not hold the lease. Recheck approval and ancestry after lengthy I/O.
    const token = await ledger.claim(parent);
    try {
      if (await authorize({ kind, previous, input, parent, snapshot, rollbackTo }) !== true)
        throw Error('RELEASE_NOT_AUTHORIZED');
      const row = await ledger.commit({ token, event, kind, envelope, privateHash });
      return { row, metrics };
    } finally { await ledger.release(token); }
  }

  // The student probe must verify UID order, selection and role-specific behavior.
  // Interrupted runs resume from the durable state, never a workflow's exit code.
  async function resume({ probe, lookupGit, register, compareIndex, groupTargets, budget = 300 }) {
    let row = await ledger.current();
    const snapshot = await recover(row);
    if (row.state === 'DONE') return row;
    const targets = registrationTargets(snapshot);
    const id = row.digest;
    const studentCheck = async () => {
      const selected = new Set(snapshot.affected);
      const paths = new Set(row.kind === 'rollback' ? Object.keys(snapshot.files) : snapshot.changed);
      for (const exam of snapshot.exams) if (selected.has(exam.id))
        for (const path of [exam.file, ...exam.images]) paths.add(path);
      const view = await verifyView(row, snapshot, student, paths);
      if (await probe({ view, snapshot: structuredClone(snapshot), kind: row.kind }) !== true)
        throw Error('STUDENT_NOT_CONFIRMED');
      if ((await ledger.head()).digest !== id) throw Error('STALE_STUDENT_VIEW');
    };
    if (row.state === 'CHECK_STUDENT') {
      await studentCheck();
      row = await ledger.advance(row, row.kind === 'source' && targets.length ? 'REGISTER' : 'DONE', null, targets.length === 0);
    }
    if (row.state === 'REGISTER') {
      const job = { id, source: snapshot.receipt.registeredMainSHA, targets };
      const scope = hashJSON(job);
      const request = () => ({ ...structuredClone(job), scope });
      const token = await ledger.claim({ generation:row.generation, digest:id }, 1800);
      try {
        let git = await lookupGit(request());
        if (!git) {
          await ledger.renew(token);
          const renew = () => ledger.renew(token);
          if (groupTargets) {
            const result = await drainRegistration({ job:request(), groups:await groupTargets(request()),
              budget, renew, lookupGit, persist:register });
            if (result.blocked.length) return { ...row, blocked:result.blocked };
          } else {
            if (targets.length > budget) throw Error('BATCH_GROUPS_REQUIRED');
            await register(request(), renew);
          }
          await ledger.renew(token);
          git = await lookupGit(request());
        }
        if (!git) throw Error('GIT_READBACK_PENDING');
        await ledger.renew(token);
        row = await ledger.advance(row, 'GIT_SAVED', validateRegistration(request(), git));
      } finally { await ledger.release(token); }
    }
    if (row.state === 'GIT_SAVED') {
      const result = await compareIndex({ snapshot, commit: row.git_sha, receiptHash: row.receipt_hash, parent: id });
      if (result === 'REQUIRES_INDEX') return row;
      if (result !== 'IDENTICAL') throw Error('INDEX_NOT_VERIFIED');
      await studentCheck();
      row = await ledger.advance(row, 'DONE');
    }
    return row;
  }
  return { publish, recover, resume };
}
