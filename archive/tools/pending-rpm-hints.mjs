// Display only. Never write reviewed fields or infer from a sibling question.
const exact = values => values.every(v => typeof v === 'string' && v.trim())
  ? JSON.stringify(values) : null;
const pathKey = (row, rpm) => exact([row.curriculum, row.standardUnitKey, row.subUnitKey,
  rpm?.majorUnit, rpm?.midUnit, rpm?.l3, rpm?.l4]);
const bindingKey = (row, pt) => exact([row.curriculum, typeof row.standardCourse === 'string' ? row.standardCourse.replaceAll(' ', '') : null,
  row.standardUnitKey, row.subUnitKey, pt]);

export function pendingRpmResolver({ crosswalks, bindings, problemTypes, templates }) {
  const active = new Set(bindings.filter(b => b.status === 'ACTIVE')
    .map(b => bindingKey(b, b.problemTypeKey)).filter(Boolean));
  const byPath = new Map();
  for (const { status, records } of crosswalks) {
    if (status !== 'ACTIVE_REFERENCE') continue;
    for (const row of records) {
      const key = pathKey(row, row.rpmPath);
      if (!key) continue;
      // Even a second non-direct mapping makes the leaf ambiguous.
      byPath.set(key, byPath.has(key) ? null : row);
    }
  }
  return (record, meta, question) => {
    if (meta?.metadataStatus !== 'registration_pending_semantic_review' ||
        meta.sourceFingerprint !== record.sourceFingerprint || !record.sourceFingerprint ||
        record.sourceStatus !== 'VERIFIED' || record.identityStatus !== 'VERIFIED' ||
        record.metaBinding !== 'text' || record.sourceGradeStatus !== 'VALID' ||
        record.metadataConflicts.length || record.sourceIssueHold || question.hold ||
        record.semanticDisposition === 'HOLD' || record.metaHintStatus ||
        [record, meta, question].some(r => r.problemTypeKey || r.templateKey || r.typeKey)) return;
    const match = byPath.get(pathKey(question, question.rpm));
    if (match?.mappingStatus !== 'DIRECT_ACTIVE' || match.bindingStatus !== 'ACTIVE') return;
    const { problemTypeKey: pt, templateKey: tpl } = match;
    if (!problemTypes.has(pt) || templates.get(tpl)?.parentProblemTypeKey !== pt ||
        !active.has(bindingKey(question, pt))) return;
    const candidate = question.ptTplCandidate;
    if ((candidate?.problemTypeKey && candidate.problemTypeKey !== pt) ||
        (candidate?.templateKey && candidate.templateKey !== tpl)) return;
    return { metaHintPT: pt, metaHintTPL: tpl, metaHintStatus: '-PP' };
  };
}
