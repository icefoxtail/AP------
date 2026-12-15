import { createHash } from 'node:crypto';

// Search suggestions for a fixed set of questions. Each row is [ordinal,
// SHA256(uid + ":" + current catalog sourceFingerprint), active type key].
// sourceFingerprint covers stem, choices, answer, solution and image. Never
// inherit from a neighbouring question, another variant or stale metadata.
export function pendingSearchResolver(files, activeTypes, activeTemplates) {
  const index = new Map();
  for (const [file, rows] of Object.entries(files)) {
    const byOrdinal = new Map();
    for (const [ordinal, digest, pt] of rows) {
      if (byOrdinal.has(ordinal) || !Number.isSafeInteger(ordinal) || ordinal < 1 ||
          !/^[a-f0-9]{64}$/.test(digest) || !pt) {
        throw new Error(`Invalid pending search entry: ${file}#${ordinal}`);
      }
      byOrdinal.set(ordinal, { digest, pt });
    }
    index.set(file, byOrdinal);
  }
  return (record, meta, question) => {
    const entry = index.get(record.sourceFile)?.get(record.sourceOrdinal);
    if (!entry || !activeTypes.has(entry.pt) ||
        meta?.metadataStatus !== 'registration_pending_semantic_review' ||
        record.identityStatus !== 'VERIFIED' || record.sourceGradeStatus !== 'VALID' ||
        !record.questionUid || !record.sourceFingerprint || record.semanticDisposition ||
        record.metaHintStatus || record.metaHintPT || record.metaHintTPL ||
        record.problemTypeKey || record.templateKey ||
        // A former key can remain on both the exam and metadata. Only allow
        // that exact pair when neither field has a current registry entry.
        (meta.problemTypeKey && (activeTypes.has(meta.problemTypeKey) ||
          meta.problemTypeKey !== question.problemTypeKey)) ||
        (meta.templateKey && (activeTemplates.has(meta.templateKey) ||
          meta.templateKey !== question.templateKey)) ||
        (activeTypes.has(question.problemTypeKey) && question.problemTypeKey !== entry.pt)) return;
    const digest = createHash('sha256').update(record.questionUid + ':' + record.sourceFingerprint).digest('hex');
    // This is bound to the current source independently of any old judgment.
    // Quality holds and metadata conflicts remain intact, including unbound rows.
    if (digest === entry.digest) return { metaHintPT: entry.pt, metaHintStatus: '-P-' };
  };
}
