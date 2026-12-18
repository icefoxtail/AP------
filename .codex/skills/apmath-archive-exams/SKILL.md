---
name: apmath-archive-exams
description: Special JS Archive route selector. Use only when explicitly invoked, when the task is a true new original-exam import, system/pipeline infrastructure work, explicit legacy R2E recovery, or when the route is genuinely ambiguous. Do not use for already-assigned existing-exam CREATE/REVIEW1/REVIEW2/BATCH/FINAL/repair/solution/layout/image/SVG/Meta/difficulty work.
---

# APMath Archive Exams — SPECIAL ROUTER

## Select only an unassigned route

Follow the [project router](../../../AGENTS.md), [scope and repair contract](../../../docs/agents/common.md) and the current user assignment. For existing JS with a known stage, exit immediately. Do not load this skill’s references, Notion lifecycle or a second pipeline to reinterpret a bounded task. Use [exam production](../../../docs/agents/exam-pipeline.md) for the current Fast Lane, repair responsibilities, first incomplete stage and actual quality checks.

## 1. USE THIS SKILL ONLY FOR TRUE ROUTE SELECTION

Use this skill only when at least one of these is true:

1. the user explicitly invokes `$apmath-archive-exams` or asks which Archive route/pipeline to use;
2. a **new original exam** is being ingested from PDF/scan/source and there is no current Archive JS;
3. the task itself is **shared system infrastructure** such as a generator/validator/common engine/pipeline contract or repository-wide migration;
4. the task is explicitly a **legacy R2E recovery/release** operation;
5. the task is genuinely ambiguous between those route families.

If none applies, this skill is not applicable.

## 2. ROUTE OUTCOMES

### DIRECT_EXISTING_EXAM

This is the outcome for ordinary existing-exam work.

Exit this skill and follow the assigned stage directly. Read only the relevant current production rule(s), for example:

- parent existing-exam production contract when needed: `docs/rules/02_PIPELINES/Archive_GPT_Artifact_First_Lightweight_v1.md`
- source/layout: `docs/rules/01_CANONICAL/JS아카이브_문항조판_운영규칙_v1.md`
- student solution: `docs/rules/01_CANONICAL/JS아카이브_학생용해설_운영규칙_v1.md`
- routine visual: `docs/agents/visual-svg.md`. For official geometry-equation plans, also follow `docs/agents/typebank-figure-plan-execution.md` and `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`. Apply the current task's requested scope; plan-only tasks do not imply browser rendering.
- write-finalization failure: `docs/rules/02_PIPELINES/Archive_Authority_Write_Pending_Materialization_v1.md`

Do not read unrelated pipeline documents.

### NEW_IMPORT_V3

Check the [extracted source contract](../../../docs/rules/02_PIPELINES/Archive_Extracted_Source_First_v1.md) first. Use extracted JS/assets directly. Consult a PDF only for a concrete source defect or actual missing intake. Use V3 only for a true first import or explicit V3 request.

Authority:
- `docs/rules/02_PIPELINES/Past_Exam_V3_COMPLETE.md`
- current Past Exam V3 tooling and its required system contracts

### SYSTEM_PIPELINE

Use only when the user's task **is the shared system itself**, such as:

- common generator/validator development;
- pipeline-core/provider bridge work;
- shared visual engine changes;
- canonical/runtime/compiled architecture changes;
- repository-wide migration;
- pipeline reproducibility/idempotence as the actual goal.

A single exam needing existing canonical assignment/materialization is not SYSTEM_PIPELINE.

### LEGACY_R2E

Use `docs/rules/02_PIPELINES/JS_ARCHIVE_R2E_INTAKE_TO_MAIN_v3.md` only for an explicitly identified frozen legacy R2E recovery/release job.

### SIMILAR QUESTIONS

Use the [current GPT instructions](../../../docs/agents/gpt-similar-exam-execution-prompt.md) for GPT similar sets, [AI Studio guidance](../../../docs/agents/aistudio-similar.md) for AI Studio and [ALIVE production](../../../docs/agents/alive-generated.md) for Generated work. Only an explicit request for the old local workflow selects its skill.

## 3. NO ESCALATION FROM SUBTASKS

None of the following, by itself, is a reason to enter NEW_IMPORT_V3 or SYSTEM_PIPELINE:

- SVG/solutionImage exists or needs repair;
- Meta/RPM/L3/L4/difficulty is part of the assigned exam;
- a render is needed;
- a source typo needs deterministic repair;
- one exam needs compiled/runtime materialization from already-approved canonical data;
- the same defect pattern was seen in more than one exam.

For repeated defects, repair the currently assigned exam first. Move to a shared-system task only when the user/current authority explicitly makes the common system defect or repository-wide migration the task.

## 4. LEGACY REFERENCE BOUNDARY

`references/rules-routing.md` is a **legacy pointer only**. Do not preload it for routine work.

This skill intentionally does not restate CREATE/REVIEW contracts, Meta rules, V3 lifecycle, render matrices, or pipeline-core details. Those belong to their own current authorities and should be opened only when the selected task actually requires them.
