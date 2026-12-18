# Archive Exams SOP

Use for exam source data and image asset work.

## Startup boundary

For a normal existing Archive exam with an already-assigned stage, **do not use `apmath-archive-exams` as a mandatory startup skill**.

Use [common.md](../agents/common.md) for scope and the [project router](../../AGENTS.md) for the assigned stage. Check latest Git main and actual JS/assets. Consult Notion only when the relevant authority or a conflict requires it.

The `apmath-archive-exams` skill is reserved for true route selection: first-time original-exam import, shared system/pipeline work, explicit legacy R2E recovery, genuine route ambiguity, or explicit user invocation.

SVG, Meta, render, difficulty, or repeated local defects inside an assigned exam do not by themselves justify reopening route selection or entering pipeline-core.

## Protected Areas

- `archive/exams`
- `archive/assets/images`

## Procedure

1. Confirm the exact exam files allowed by the task.
2. Avoid broad recursive rewrites.
3. Preserve image paths and question identifiers.
4. Validate parse/syntax for changed JS data files.
5. Record any skipped large-asset checks.

## Default Lock

Inventory and sampling are allowed for report tasks. Edits require explicit exam-data scope.
