/* Student portal: "유사문제 풀어보기" entry on a past-exam card.
   Self-study only. Nothing is recorded, nothing is submitted, no teacher action is involved: the entry is a
   plain link that opens the similar-problem exam in the shared archive engine with the same
   engine.html?data=exams/<file>&mode=exam|sol|ans contract the teacher screens use.
   The past-exam -> similar-files map is the small file the Pages build writes
   (tools/lib/build-similar-links.mjs); the portal never downloads the 75 MB catalog. If the map is missing
   or broken the entry is simply absent and every card stays exactly as it was. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.StudentSimilarLink = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  const Net = root.StudentFetch || (typeof require === 'function' ? require('./student-fetch.js') : null);
  const MAP_PATH = '../../archive/data/similar-links-v1.json';
  const ENGINE_PATH = '../../archive/engine.html';
  const MODES = ['exam', 'ans', 'sol'];

  /** Assignment archive_file ("exams/<file>") -> map key ("<file>"); '' for anything that is not an original exam file. */
  function originalFileOf(archiveFile) {
    const text = String(archiveFile || '').trim().replace(/\\/g, '/');
    if (!text || text.startsWith('MIXED:')) return '';
    return text.replace(/^\.?\//, '').replace(/^archive\//, '').replace(/^exams\//, '');
  }

  /** Cleans a loaded builder table into { "<source>": [{ file, count }] }; anything malformed is dropped. */
  function normalizeTable(value) {
    const out = Object.create(null);
    const source = value && typeof value === 'object' ? value : {};
    for (const key of Object.keys(source)) {
      const sets = (Array.isArray(source[key]) ? source[key] : [])
        .map((row) => ({ file: String(Array.isArray(row) ? row[0] : '').trim(), count: Number(Array.isArray(row) ? row[1] : 0) || 0 }))
        .filter((row) => row.file.startsWith('similar/') && row.file.endsWith('.js') && !row.file.includes('..'));
      if (sets.length) out[key] = sets;
    }
    return out;
  }

  function normalizeTextbookTable(value) {
    const out = Object.create(null);
    const source = value && typeof value === 'object' ? value : {};
    for (const key of Object.keys(source)) {
      const raw = source[key];
      if (typeof raw?.uids === 'string' && Array.isArray(raw.files) && Array.isArray(raw.orders)) {
        let bytes;
        try {
          const binary = atob(raw.uids);
          bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
        } catch { continue; }
        if (!bytes.length || bytes.length % 32 !== 0 || raw.orders.length < 3 || raw.files.length !== raw.orders.length) continue;
        const uids = [];
        for (let offset = 0; offset < bytes.length; offset += 32) {
          let hex = '';
          for (let i = offset; i < offset + 32; i++) hex += bytes[i].toString(16).padStart(2, '0');
          uids.push(`qid_v1_${hex}`);
        }
        const rounds = raw.orders.map((order, index) => {
          const roundFiles = Array.isArray(raw.files[index]) ? raw.files[index].map((file) => String(file || '').trim()) : [];
          const rows = Array.isArray(order) && order.length ? order : raw.orders[0];
          if (!Array.isArray(rows) || rows.length !== uids.length) return null;
          const counts = Array(roundFiles.length).fill(0);
          const sourceQuestions = Object.create(null);
          rows.forEach((row, qidIndex) => {
            if (!Array.isArray(row) || row.length < 2) return;
            const fileIndex = Number(row[0]);
            const questionNo = Number(row[1]);
            if (!Number.isInteger(fileIndex) || fileIndex < 0 || fileIndex >= roundFiles.length || !Number.isInteger(questionNo) || questionNo < 1) return;
            counts[fileIndex]++;
            sourceQuestions[uids[qidIndex]] = { sourceQid: qidIndex + 1, file: roundFiles[fileIndex], questionNo };
          });
          const files = roundFiles.map((file, fileIndex) => ({ file, count: counts[fileIndex] }))
            .filter((row) => row.file.startsWith('similar/') && row.file.endsWith('.js') && !row.file.includes('..'));
          if (files.length !== roundFiles.length || Object.keys(sourceQuestions).length !== uids.length) return null;
          return { round: index + 1, files, count: uids.length, sourceQuestions };
        });
        if (rounds.some((round) => !round)) continue;
        out[key] = { rounds };
        continue;
      }
      // Current build contract groups split files by verified round. Accept the earlier flat
      // table as a compatibility fallback while cached Pages assets roll over.
      const rawRounds = Array.isArray(raw) ? raw.map((row, index) => ({ round: index + 1, files: [row] }))
        : (Array.isArray(raw?.rounds) ? raw.rounds : []);
      const rounds = rawRounds.map((entry, index) => {
        const round = Number(entry?.round) || index + 1;
        const files = (Array.isArray(entry?.files) ? entry.files : [])
          .map((row) => ({ file: String(row?.file || (Array.isArray(row) ? row[0] : '')).trim(), count: Number(row?.count ?? (Array.isArray(row) ? row[1] : 0)) || 0 }))
          .filter(row => row.file.startsWith('similar/') && row.file.endsWith('.js') && !row.file.includes('..'));
        const sourceQuestions = Object.create(null);
        const sq = entry?.sourceQuestions && typeof entry.sourceQuestions === 'object' ? entry.sourceQuestions : {};
        for (const uid of Object.keys(sq)) {
          const val = sq[uid];
          if (Array.isArray(val) && val.length >= 3) {
            const fileIndex = Number(val[1]);
            if (Number.isInteger(fileIndex) && files[fileIndex]) sourceQuestions[uid] = { sourceQid: val[0], file: files[fileIndex].file, questionNo: val[2] };
          } else if (val && typeof val === 'object') {
            const file = String(val.file || '').trim();
            if (files.some(row => row.file === file)) sourceQuestions[uid] = { sourceQid: val.sourceQid, file, questionNo: val.questionNo };
          }
        }
        return { round, files, count: Number(entry?.count) || 0, sourceQuestions };
      }).filter(entry => Number.isSafeInteger(entry.round) && entry.round >= 1 && entry.files.length);
      if (rounds.length) out[key] = { rounds: rounds.sort((a, b) => a.round - b.round) };
    }
    return out;
  }

  /** Backward-compatible past-exam table plus the separately built, UID-verified textbook table. */
  function normalizeMap(value) {
    const valid = value && value.version === 1 && value.map && typeof value.map === 'object';
    const out = normalizeTable(valid ? value.map : {});
    Object.defineProperty(out, 'textbookMap', {
      value: normalizeTextbookTable(valid && value.textbookMap && typeof value.textbookMap === 'object' ? value.textbookMap : {}),
      enumerable: false
    });
    return out;
  }

  function setsForSource(map, archiveFile) {
    const key = originalFileOf(archiveFile);
    if (!key || !map) return [];
    const textbook = key.startsWith('textbooks/');
    const table = textbook ? (map.textbookMap || map) : map;
    if (!Object.hasOwn(table, key)) return [];
    const value = table[key];
    if (!textbook || Array.isArray(value)) return Array.isArray(value) ? value : [];
    return (value.rounds || []).flatMap(group => group.files.map(file => ({ ...file, round: group.round })));
  }

  function roundsForSource(map, archiveFile) {
    const key = originalFileOf(archiveFile);
    if (!key || !map) return [];
    const textbook = key.startsWith('textbooks/');
    const table = textbook ? (map.textbookMap || map) : map;
    const value = Object.hasOwn(table, key) ? table[key] : null;
    if (textbook && value && !Array.isArray(value)) return value.rounds || [];
    return (Array.isArray(value) ? value : []).map((file, index) => ({ round: index + 1, files: [file], count: file.count, sourceQuestions: Object.create(null) }));
  }

  function setsFor(map, exam) {
    return setsForSource(map, exam?.archive_file);
  }

  /** engine.html?data=exams/<file>&mode=... ; studentReview keeps the student image base and the way back to the portal. */
  function buildUrl(file, mode, baseUrl, returnTarget) {
    const url = new URL(ENGINE_PATH, baseUrl);
    url.searchParams.set('data', `exams/${file}`);
    url.searchParams.set('mode', MODES.includes(mode) ? mode : 'exam');
    url.searchParams.set('fit', 'screen');
    url.searchParams.set('studentReview', '1');
    url.searchParams.set('submitQr', '0');
    if (returnTarget) url.searchParams.set('studentReturnTo', returnTarget);
    return url.href;
  }

  /** Card markup, or '' when this exam has no linked similar set. Condition for 정답·해설 equals the card's own review buttons. */
  function renderEntry(exam, map, { baseUrl, returnTarget = '', guarded = false, escapeHtml = (v) => String(v) } = {}) {
    const sourceKey = originalFileOf(exam?.archive_file);
    const isMixed = String(exam?.archive_file || '').startsWith('MIXED:');
    const mixedRows = (() => {
      if (!isMixed) return [];
      try {
        const payload = JSON.parse(String(exam?.mixed_payload_json || 'null'));
        return (Array.isArray(payload?.questions) ? payload.questions : []).map((question, index) => ({ question, index }))
          .map(row => {
            const q = row.question || {};
            const file = originalFileOf(q._sourceFile || q.sourceTextbookFile || q.sourceArchiveFile || q._sourceArchiveFile || '');
            const uid = String(q.questionUid || q._sourceQuestionUid || q._questionUid || '').trim();
            return { ...row, file, uid };
          }).filter(row => row.file.startsWith('textbooks/') && /^qid_v1_[a-f0-9]{64}$/i.test(row.uid));
      } catch { return []; }
    })();
    const groups = sourceKey.startsWith('textbooks/') ? roundsForSource(map, sourceKey) : [];
    const mixedGroups = isMixed ? (() => {
      // A repeated source UID cannot represent two independently verified questions.
      // Do not show an entry that the round builder must later reject as a duplicate.
      if (new Set(mixedRows.map(row => row.uid)).size !== mixedRows.length) return [];
      const files = [...new Set(mixedRows.map(row => row.file))];
      if (!files.length) return [];
      const perFile = files.map(file => ({ file, rounds: roundsForSource(map, file) }));
      return perFile[0].rounds.map(({ round: roundNo }) => {
        const selected = mixedRows.filter(row => perFile.some(source => source.file === row.file &&
          source.rounds.find(group => group.round === roundNo)?.sourceQuestions?.[row.uid]));
        const sourceGroups = perFile.map(source => source.rounds.find(group => group.round === roundNo)).filter(Boolean);
        const complete = selected.length === mixedRows.length && selected.length > 0;
        return { round: roundNo, groups: sourceGroups, complete };
      }).filter(group => group.complete);
    })() : [];
    if (sourceKey.startsWith('textbooks/') && !groups.length) return '';
    const sets = setsFor(map, exam);
    if (!sets.length && !groups.length && !mixedGroups.length) return '';
    const makeRow = (group, index, { file = '', mixed = false } = {}) => {
      const numbered = sourceKey.startsWith('textbooks/') || mixed;
      const name = numbered ? `유사 ${group.round || index + 1}` : (sets.length > 1 ? `유사 ${index + 1}` : '유사문제');
      const chip = (mode, label, spoken, extraClass = '') => {
        if (!guarded && file && !mixed) return `<a class="similar-chip${extraClass}" href="${escapeHtml(buildUrl(file, mode, baseUrl, returnTarget))}" target="_blank" rel="noopener" aria-label="${escapeHtml(`${name} ${spoken}`)}">${label}</a>`;
        const handler = guarded ? 'openGuardedSimilarRound' : mixed ? 'openMixedSimilarRound' : 'openTextbookSimilarRound';
        const source = encodeURIComponent(guarded || mixed ? String(exam?.assignment_id || '') : sourceKey).replace(/'/g, '%27');
        return `<button type="button" class="similar-chip${extraClass}" onclick="${handler}('${source}', ${Number(group.round || index + 1)}, '${mode}')" aria-label="${escapeHtml(`${name} ${spoken}`)}">${label}</button>`;
      };
      return `<div class="similar-set">${numbered || sets.length > 1 ? `<span class="similar-set-name">${escapeHtml(name)}</span>` : ''}${chip('exam', '풀어보기', '풀어보기', ' similar-open')}${chip('ans', '정답', '정답 보기')}${chip('sol', '해설', '해설 보기')}</div>`;
    };
    let rows = '';
    if (isMixed) {
      rows = mixedGroups.map((group, index) => makeRow(group, index, { mixed: true })).join('');
    } else if (groups.length) {
      rows = groups.map((group, index) => makeRow(group, index, { file: group.files.length === 1 ? group.files[0].file : '' })).join('');
    } else {
      rows = sets.map((set, index) => makeRow({ round: index + 1 }, index, { file: set.file })).join('');
    }
    return `<section class="similar-entry${sets.length === 1 ? ' is-single' : ''}" aria-label="유사문제">
      <div class="similar-entry-head"><strong>유사문제</strong><span class="similar-entry-note">자습용 · 기록 안 됨</span></div>
      ${rows}
    </section>`;
  }

  // The menu still accepts an empty map on failure. Practice needs to distinguish a retry from exhaustion.
  const failures = new WeakMap();
  const loadFailure = (map) => failures.get(map) || '';
  function failedMap(map, kind) { failures.set(map, kind); return map; }

  /** Never throws: a failed, slow (time limit in student-fetch.js) or malformed download means "no similar entries". */
  async function load(fetchImpl, baseUrl) {
    try {
      const data = await Net.request(fetchImpl, new URL(MAP_PATH, baseUrl).href, { read: 'json' });
      if (data?.version !== 1 || !data.map || typeof data.map !== 'object') return failedMap(Object.create(null), 'map');
      if (data.hasTextbooks === true) {
        try {
          const url = new URL('../../archive/data/textbook-similar-links-v1.json', baseUrl);
          const books = await Net.request(fetchImpl, url.href, { read: 'json' });
          if (books?.version === 1 && books.textbookMap && typeof books.textbookMap === 'object') return normalizeMap({ ...data, textbookMap: books.textbookMap });
        } catch {
          // A missing textbook file must leave existing past-exam links usable.
        }
        return failedMap(normalizeMap(data), 'textbooks');
      }
      return normalizeMap(data);
    } catch {
      return failedMap(Object.create(null), 'map');
    }
  }

  return { originalFileOf, normalizeTable, normalizeTextbookTable, normalizeMap, setsForSource, roundsForSource, setsFor, buildUrl, renderEntry, load, loadFailure, MAP_PATH };
});
