import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { serializeQuestionIndex } from './question-index-source-fields.mjs';

function addCount(text, pattern, delta) {
  const matches = [...text.matchAll(pattern)];
  if (matches.length !== 1) throw new Error('SCOPED_INDEX_COUNT_FIELD_MISSING: ' + pattern);
  const next = Number(matches[0][2]) + delta;
  if (!Number.isSafeInteger(next) || next < 0) throw new Error('SCOPED_INDEX_COUNT_OUT_OF_RANGE');
  return text.replace(pattern, (_, label, value, unit) => label + next + unit);
}

// Source, baseline index and report bytes have already been bound by the shared
// lane. Only visual flags can change on this path. Duplicate or missing joins
// return to the ordinary producer before the writer commits any result.
export function refreshScopedQuestionIndex(archive, sources, byteDelta) {
  const edits = new Map();
  for (const source of sources) for (const edit of source.visualIndexChanges || []) {
    const key = source.sourceFile + '#' + edit.ordinal;
    if (edits.has(key)) throw new Error('SCOPED_INDEX_DUPLICATE_EDIT: ' + key);
    edits.set(key, edit);
  }
  const reportPath = path.join(archive, 'question-index-report.md');
  let report = fs.readFileSync(reportPath, 'utf8');
  report = addCount(report, /^(- 시험지 JS 총 크기: )(\d+)( bytes)$/gm, byteDelta);
  if (edits.size) {
    const indexPath = path.join(archive, 'question-index.js');
    const auditPath = path.join(archive, 'question-index-audit.md');
    const previous = fs.readFileSync(indexPath, 'utf8');
    const window = {};
    vm.runInNewContext(previous, { window }, { filename: indexPath, timeout: 10000 });
    let explicit = 0, visual = 0;
    for (const row of window.questionIndex) {
      const key = row.sourceFile + '#' + row.sourceOrdinal;
      const edit = edits.get(key);
      if (!edit) continue;
      if (row.id !== edit.id || row.hasImage !== edit.before.hasImage || row.hasSolutionImage !== edit.before.hasSolutionImage)
        throw new Error('SCOPED_INDEX_PREVIOUS_ROW_MISMATCH: ' + key);
      row.hasImage = edit.after.hasImage;
      row.hasSolutionImage = edit.after.hasSolutionImage;
      explicit += Number(edit.after.explicitImage) - Number(edit.before.explicitImage);
      visual += Number(edit.after.hasImage) - Number(edit.before.hasImage);
      edits.delete(key);
    }
    if (edits.size) throw new Error('SCOPED_INDEX_MISSING_ROW');
    const next = serializeQuestionIndex(window.questionIndex);
    report = addCount(report, /^(- 인덱스 크기: )(\d+)( bytes)$/gm, Buffer.byteLength(next) - Buffer.byteLength(previous));
    report = addCount(report, /^(- q\.image 보유: )(\d+)()$/gm, explicit);
    report = addCount(report, /^(- 시각요소 보유\(hasImage=true, OR 합산\): )(\d+)()$/gm, visual);
    let audit = fs.readFileSync(auditPath, 'utf8');
    audit = addCount(audit, /^(\| q\.image 보유 \| )(\d+)( \|)$/gm, explicit);
    audit = addCount(audit, /^(\| 시각요소 보유\(hasImage=true\) \| )(\d+)( \|)$/gm, visual);
    if (next !== previous) fs.writeFileSync(indexPath, next);
    if (explicit || visual) fs.writeFileSync(auditPath, audit);
  }
  fs.writeFileSync(reportPath, report);
}
