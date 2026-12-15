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
      if (!byPath.has(key)) byPath.set(key, []);
      byPath.get(key).push(row);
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
    const matches = byPath.get(pathKey(question, question.rpm));
    if (!matches) return;
    const pt = matches[0].problemTypeKey;
    const candidate = question.ptTplCandidate;
    if (!problemTypes.has(pt) || !active.has(bindingKey(question, pt)) ||
        (candidate?.problemTypeKey && candidate.problemTypeKey !== pt)) return;

    // A family can establish a parent without identifying a specific method.
    // Never discard a conflicting row to make an ambiguous path look unique.
    const methods = new Set();
    for (const row of matches) {
      if (row.problemTypeKey !== pt || row.bindingStatus !== 'ACTIVE') return;
      if (row.mappingStatus === 'DIRECT_ACTIVE') {
        methods.add(row.templateKey);
      } else if (row.mappingStatus === 'FAMILY_ACTIVE' &&
          Array.isArray(row.templateCandidates) && row.templateCandidates.length) {
        for (const method of row.templateCandidates) methods.add(method?.templateKey);
      } else return;
    }
    for (const key of methods) {
      if (!key || templates.get(key)?.parentProblemTypeKey !== pt) return;
    }
    const declared = candidate?.templateKey;
    if (declared && !methods.has(declared)) return;
    const direct = matches.length === 1 && matches[0].mappingStatus === 'DIRECT_ACTIVE';
    const tpl = direct ? matches[0].templateKey : candidate?.problemTypeKey === pt && declared;
    if (!tpl) return { metaHintPT: pt, metaHintStatus: '-P-' };
    return { metaHintPT: pt, metaHintTPL: tpl, metaHintStatus: '-PP' };
  };
}
