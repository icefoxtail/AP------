# SVG batch 005 plan repairs

- Batch source: `docs/operations/svg-recovery-20261201/batch-005.md` (original preserved).
- Baseline `origin/main` SHA: `bfe0387c6d2e1739a30860e98fea15232a96b77f`.
- Handoff branch SHA at batch start: `43acdc975936ee179b8a8639940fcaba28533de9`.
- Batch source render SHA: `652a0279256cff2a2283e2f76a7a12413f704e06`.
- Review outcome: 12 rows reviewed; 6 plan repairs (5 render failures and 1 publication hold), 1 engine handoff, and 5 evidence-based language holds. Four modified plans were absent from the handoff branch, so the current-main versions were copied first and then repaired. The q22 and q04 plans were already present and matched current main.
- Official latest-main linter: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`, engine baseline `bfe0387c6d2e1739a30860e98fea15232a96b77f`. Final shallow: 6/6 OK, exit 0. Final full: 6/6 OK, exit 0.
- Baseline refresh: `origin/main` advanced after the first lint pass. The new main changed only unrelated plan files; the relevant AUTHOR_GUIDE, linter, source JS, and source plans were unchanged. One refreshed shallow invocation exited 1 before processing plans because an input path had a folder-name typo; the corrected invocation is the final 6/6 result above.
- Renderer, Chromium/student-screen review, and JS asset connection: `NOT_RUN` (renderer-owned follow-up).

## Plan repairs

| Item key | Plan path | Repair | Shallow | Full | Remaining work |
| --- | --- | --- | --- | --- | --- |
| `26_왕운중_1학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q15-solution.plan.json` | Removed the duplicate coordinate label from root point L; the x tick −3 and named point remain. Roots −3, 3, y-intercept −9, and the solution value f(4)=7 agree with current JS. | OK | OK | Renderer to confirm final label placement. |
| `26_팔마중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q19-solution.plan.json` | Removed x-axis tick 1, which duplicated point P(1,−1); P, V(3,−9), and the source line y=−3x remain. | OK | OK | Renderer to confirm final label placement. |
| `26_팔마중_1학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q20-solution.plan.json` | Removed x-axis ticks −1 and 5, which duplicated the coordinate labels for A and B; A(−1,0), B(5,0), C(2,9), and the triangle construction remain. | OK | OK | Renderer to confirm final label placement. |
| `26_팔마중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q23-solution.plan.json` | Removed x-axis tick −2, which duplicated the vertex V(−2,0); P(−3,−4), the shared vertex, and the y-intercept −16 remain. | OK | OK | Renderer to confirm final label placement. |
| `26_삼산중_2학기_중간_중3_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/26_삼산중_2학기_중간_중3_유사/q22-solution.plan.json` | Set the given 5° angle `tilt5` to `labelPlacement:"LEADER"`, placing its label outside the narrow wedge as allowed by AUTHOR_GUIDE §3-8. The 5°, 85°, 45°, and 48 m values match the current solution. | OK | OK | Renderer to confirm final label placement. |
| `26_왕운중_2학기_중간_중3_유사-q4-solution` | `archive/tools/geometry-equation/production/plans/26_왕운중_2학기_중간_중3_유사/q04-solution.plan.json` | Set expression label `tAB` (AB=8) to `labelAt:"START"`, placing it near A and away from perpendicular DE. AB=8 and AC=15 match current JS. | OK | OK | Renderer to confirm final label placement. |

## Engine handoff and unchanged holds

| Item key | Plan path | Status and evidence | Lint |
| --- | --- | --- | --- |
| `26_왕운중_1학기_기말_중3_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q16-solution.plan.json` | **ENGINE HANDOFF**: renderer reports `B-name` and `C-name` collision. Current JS uses two parabolas and their four intersections at y=1/2; B and C are close and both names are needed to identify AC and BD. The current plan keeps exact coordinates. AUTHOR_GUIDE §3-14 scopes `overlays.callouts` to single-curve graphs; §3-40 multi-curve overlays do not define named point callouts. `overlays.points[].labelDirection` applies to coordinate labels, but these points intentionally have `coordinates:false`. Needed engine capability: point-name placement or leader callouts for `referenceCurves` / multi-curve intersections. No plan-only change was made. | NOT_RUN (unchanged) |
| `26_삼산중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q23-solution.plan.json` | **HOLD — EVIDENCE_DEBT**: `STUDENT_LANGUAGE_FAILED` has no failing SVG text or element attached. Current JS solution and plan values provide no located plan field to repair. | NOT_RUN (unchanged) |
| `26_왕운중_1학기_기말_중3_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q14-solution.plan.json` | **HOLD — EVIDENCE_DEBT**: `STUDENT_LANGUAGE_FAILED` has no failing SVG text or element attached; no plan-only correction can be grounded. | NOT_RUN (unchanged) |
| `26_왕운중_1학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q18-solution.plan.json` | **HOLD — EVIDENCE_DEBT**: `STUDENT_LANGUAGE_FAILED` has no failing SVG text or element attached; no plan-only correction can be grounded. | NOT_RUN (unchanged) |
| `26_왕운중_1학기_기말_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/26_왕운중_1학기_기말_중3_유사/q23-solution.plan.json` | **HOLD — EVIDENCE_DEBT**: `STUDENT_LANGUAGE_FAILED` has no failing SVG text or element attached; no plan-only correction can be grounded. | NOT_RUN (unchanged) |
| `26_팔마중_1학기_기말_중3_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/26_팔마중_1학기_기말_중3_유사/q11-solution.plan.json` | **HOLD — EVIDENCE_DEBT**: `STUDENT_LANGUAGE_FAILED` has no failing SVG text or element attached. The current JS solution explains the coefficient range in Korean and supplies no specific SVG text error to map to a plan edit. | NOT_RUN (unchanged) |

## Review scope

Compared each repair with the current main JS question/solution and the actual latest-main `AUTHOR_GUIDE.md` contracts for graph overlays, tick/point labels, `planeMarks.angles[].labelPlacement`, and `planeMarks.expressionLabels[].labelAt`. The removed ticks duplicate exact solution-point labels; no source values or answer-bearing facts were changed. No Chromium render or screen-readability claim is made by plan-lint. The q16 capability gap and five language holds remain for the renderer/engine owner to resolve or provide diagnostic evidence.
