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

// RPM and school classifications diverge only in these reviewed M1 families.
export function matchesM1RpmSubUnit(row, key) {
  if (!key || !row?.subUnitKey) return false;
  if (row.subUnitKey === key) return true;
  if (row.subUnitKey === 'M1-05-BASIC_FIGURE' && key === 'M1-05-CONSTRUCTION_CONGRUENCE')
    return /^M1-RPM-(?:18[5-9]|19[0-3]|18[67]-AP-20261216)$/.test(row.id);
  if (row.subUnitKey === 'M1-01-GCD_LCM' && key === 'M1-01-PRIME_FACTORIZATION')
    return ['M1-RPM-124','M1-RPM-125'].includes(row.id);
  return row.subUnitKey === 'M1-02-INTEGER_RATIONAL_NUMBER' &&
    key === 'M1-02-RATIONAL_NUMBER_OPERATIONS' && row.id === 'M1-RPM-130';
}

// Read-only path evidence for a new M1 source registered by MAIN_MERGE.
// No assignment, approval, selection or legacy projection status is granted here.
export function mergedM1RpmResolver(loadCrosswalk) {
  let byId;
  return (record, meta, question) => {
    const id = meta?.rpmPrimaryRecordId;
    if (typeof id !== 'string' || !id.startsWith('M1-RPM-') || question.rpmPrimaryRecordId !== id ||
        !/^(?:types|similar)\/middle\/m1\//.test(record.sourceFile) ||
        record.sourceStatus !== 'VERIFIED' || record.identityStatus !== 'VERIFIED' ||
        record.sourceGradeStatus !== 'VALID' || record.metaBinding !== 'text' || record.metadataConflicts.length ||
        record.sourceIssueHold || record.semanticDisposition === 'HOLD' || question.hold ||
        !record.metadataAssignmentEvidence || record.metadataAssignmentEvidence.rpmMetadata ||
        !meta.questionUid || record.questionUid !== meta.questionUid || meta.curriculum !== '2022' ||
        meta.metadataStatus !== 'registered_merged_source' || meta.metadataRegistrationStatus !== 'REGISTERED' ||
        meta.metadataApprovalType !== 'MAIN_MERGE' || meta.metadataRegistrationBasis !== 'MAIN_MERGED_EXPLICIT_METADATA' ||
        meta.rpmProjectionRevision || meta.rpmSemanticStatus || meta.rpmPathStatus === 'HOLD_NO_EQUIVALENT_PATH') return;
    const request = /^archive-main-merge-meta-v1:(main-[a-f0-9]{16}-[a-f0-9]{24})$/.exec(meta.metadataRevision)?.[1];
    if (!request || !meta.registrationEvidence?.includes('.archive-meta-register/auto/receipts/' + request + '.json')) return;
    if (!byId) {
      const doc = loadCrosswalk();
      byId = new Map();
      if (doc.status === 'ACTIVE_REFERENCE') for (const row of doc.records)
        byId.set(row.id, byId.has(row.id) ? null : row);
    }
    const row = byId.get(id);
    if (!row || row.curriculum !== meta.curriculum || row.standardUnitKey !== meta.standardUnitKey ||
        !matchesM1RpmSubUnit(row, meta.subUnitKey) ||
        !/^M1-[12]$/.test(row.scope)) return;
    const rpm = { rpmPrimaryRecordId: id, rpmCurriculum: row.curriculum, rpmScope: row.scope };
    for (const [i, key] of ['majorUnit', 'midUnit', 'l3', 'l4'].entries()) {
      const field = 'rpmL' + (i + 1);
      if (!meta[field] || meta[field] !== row.rpmPath?.[key]) return;
      rpm[field] = meta[field];
    }
    return rpm;
  };
}
