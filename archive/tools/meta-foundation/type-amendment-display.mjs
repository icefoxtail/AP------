import { readPriorAmendedType } from "./register-type-judgment.mjs";
import { textFingerprint } from "./text-binding-lib.mjs";

// The hints have already passed the ACTIVE key and template parent checks.
// Give this pair precedence only when the issued TYPE_ONLY receipt is still
// the exact row authority for the current stem and choices.
export function typeAmendmentDisplayRequestId(meta, question, hint, bindings, loadReceipt) {
  const approval = meta.typeApproval;
  if (!approval?.amendment || hint.metaHintStatus?.slice(1) !== "AA" ||
      hint.metaHintPT !== meta.problemTypeKey || hint.metaHintTPL !== meta.templateKey) return "";
  const currentText = textFingerprint(question);
  if (!currentText || currentText !== approval.textBindingFingerprint) return "";

  const prior = readPriorAmendedType(meta, loadReceipt);
  if (!prior) return "";

  let curriculum = meta.curriculum || meta.curriculumKey;
  const course = meta.standardCourse || meta.courseKey;
  if (!curriculum && approval.amendment.bindingRepair) {
    // A binding repair can retain the issued curriculum on an older row that
    // never stored one. Confirm the unchanged source scope before using it.
    const retained = prior.typeApproval?.scope?.curriculum;
    const sourceCurriculum = question.curriculum || question.curriculumKey;
    if (approval.scope?.curriculum === retained && approval.scope?.standardCourse === course &&
        (!sourceCurriculum || sourceCurriculum === retained) && question.standardCourse === course &&
        question.standardUnitKey === meta.standardUnitKey && question.subUnitKey === meta.subUnitKey)
      curriculum = retained;
  }
  const activeScope = bindings.some(binding =>
    curriculum && binding.status === "ACTIVE" && binding.curriculum === curriculum &&
    binding.standardCourse === course && binding.standardUnitKey === meta.standardUnitKey &&
    binding.subUnitKey === meta.subUnitKey && binding.problemTypeKey === meta.problemTypeKey);
  return activeScope ? approval.requestId : "";
}
