# SVG batch 42 plan repair receipt

- Batch source: docs/operations/svg-recovery-20261201/batch-042.md (preserved)
- Render baseline: 646badd54759dedc4c5317fd68ca63d0f8485b3b
- Latest main used for source JS, plans, AUTHOR_GUIDE and lint engine: 6966de4006b533242ce845f5698449fda0f90478
- Handoff branch base after fast-forwarding remote peer receipts: 8c10c6dc4b0bbc87a42605e004ee270f0a841c70
- Scope: reviewed all 23 listed items against current main. Updated 20 plan files; left three plans unchanged with reasons below. Original batch MD and exam JS were not edited.
- AUTHOR_GUIDE: archive/tools/geometry-equation/production/AUTHOR_GUIDE.md, SHA-256 1d23daf14d7333dc43c5a48b0d405d4f320499eb21c5fa3ddcef52307b794a57. Contracts used: PLANE_FIGURE_v1, composite-panels-v1, point transforms, top-level rightAngles, plane-mark label ownership, graph axis titles and callouts.

## Final official plan-lint

- Script from latest main: archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs
- Engine/main basis: 6966de4006b533242ce845f5698449fda0f90478
- Shallow: 23 plans; OK 23, FAIL 0, SKIP 0 (exit 0).
- Full: 23 plans; OK 23, FAIL 0, SKIP 0 (exit 0).
- Interim shallow flagged an unsupported viewport on Palma q12; removed it and the hidden y-axis title, then both final lint modes passed.
- Interim full flagged rO on Yeonhyang q23. Exact midpoint coordinates for O were restored from the square's diagonal endpoints; both final lint modes passed.
- Chromium/render/screenshot review, exam JS linkage, and main merge: NOT_RUN; assigned to the render owner by the user.

## Repairs

| 문항 키 | plan 경로 | 수정 요약 | shallow / full | 남은 사유 |
| --- | --- | --- | --- | --- |
| 25_왕운중_2학기_중간_중2_유사-q8-solution | `archive/tools/geometry-equation/production/plans/25_왕운중_2학기_중간_중2_유사/q08-solution.plan.json` | Converted hidden helper H from SOURCE_POINT to TRANSLATE_POINT based at A by (1,0), marked DERIVED_INTERMEDIATE. | OK / OK | Renderer retest pending. |
| 24_팔마고_1학기_기말_고2_수학I_유사-q12-solution | `archive/tools/geometry-equation/production/plans/24_팔마고_1학기_기말_고2_수학I_유사/q12-solution.plan.json` | Removed the hidden y-axis title and unsupported viewport. Kept x=t; caption/accessibility define u=T(t)/16−√2/2 and the 1–12 month range. | OK / OK | Renderer retest pending. |
| 24_금당중_1학기_기말_중2_유사-q13-solution | `archive/tools/geometry-equation/production/plans/24_금당중_1학기_기말_중2_유사/q13-solution.plan.json` | Changed equal-length refs to the valid segment IDs sAB and sCD; retained BE=CF=AB=CD and EF=2x−y in the figure text. | OK / OK | Renderer retest pending. |
| 24_금당중_1학기_기말_중2_유사-q16-solution | `archive/tools/geometry-equation/production/plans/24_금당중_1학기_기말_중2_유사/q16-solution.plan.json` | Moved the right-angle declaration from planeMarks.rightAngles to top-level rightAngles and updated its source-condition mapping. | OK / OK | Renderer retest pending. |
| 24_금당중_1학기_기말_중2_유사-q17-solution | `archive/tools/geometry-equation/production/plans/24_금당중_1학기_기말_중2_유사/q17-solution.plan.json` | Moved the right-angle declaration from planeMarks.rightAngles to top-level rightAngles and updated its source-condition mapping. | OK / OK | Renderer retest pending. |
| 24_금당중_1학기_기말_중2_유사-q21-solution | `archive/tools/geometry-equation/production/plans/24_금당중_1학기_기말_중2_유사/q21-solution.plan.json` | Converted hidden helper X from SOURCE_POINT to TRANSLATE_POINT based at B by (1,0), marked DERIVED_INTERMEDIATE. | OK / OK | Renderer retest pending. |
| 24_삼산중_1학기_기말_중2_유사-q19-solution | `archive/tools/geometry-equation/production/plans/24_삼산중_1학기_기말_중2_유사/q19-solution.plan.json` | Moved the right-angle declaration from planeMarks.rightAngles to top-level rightAngles and updated its source-condition mapping. | OK / OK | Renderer retest pending. |
| 25_삼산중_2학기_중간_중2_유사-q22-solution | `archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q22-solution.plan.json` | Changed the composite to one column and enlarged both plane panels to 480×340 so dAO has room. | OK / OK | Renderer retest pending. |
| 25_연향중_2학기_중간_중2_유사-q21-solution | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중2_유사/q21-solution.plan.json` | Assigned each expression label to its intended segment end with labelAt START/END to remove ambiguous ownership. | OK / OK | Renderer retest pending. |
| 25_연향중_2학기_중간_중2_유사-q23-solution | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중2_유사/q23-solution.plan.json` | Set O to the exact midpoint of square diagonals, (11313708499/2000000000, 11313708499/2000000000), preserving E on AC and making ∠BOE exactly 90°. | OK / OK | Renderer retest pending. |
| 25_왕운중_2학기_중간_중2_유사-q21-solution | `archive/tools/geometry-equation/production/plans/25_왕운중_2학기_중간_중2_유사/q21-solution.plan.json` | Removed crossing dFH/dEO dimensions; kept FH=14 cm and EO=7 cm in the panel caption and retained equal-half marks. | OK / OK | Renderer retest pending. |
| 25_왕운중_2학기_중간_중2_유사-q24-solution | `archive/tools/geometry-equation/production/plans/25_왕운중_2학기_중간_중2_유사/q24-solution.plan.json` | Replaced crossing/ambiguous dimension labels with outside callouts for AD, DB and AB; updated caption and accessibility text. | OK / OK | Renderer retest pending. |
| 24_팔마고_1학기_기말_고2_수학I_유사-q7-solution | `archive/tools/geometry-equation/production/plans/24_팔마고_1학기_기말_고2_수학I_유사/q07-solution.plan.json` | No plan edit. Plan fields are canonical typed numbers, but compose raised NON_CANONICAL_NUMBER at build; requires renderer/engine tracing. | OK / OK | ENGINE HOLD: composer emits NON_CANONICAL_NUMBER; no plan-level cause found. |
| 24_연향중_1학기_기말_중2_유사-q23-solution | `archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중2_유사/q23-solution.plan.json` | Removed the x-axis title that was not at the axis end; caption/accessibility identify x as time in minutes. | OK / OK | Renderer retest pending. |
| 25_연향중_2학기_중간_중2_유사-q6-problem | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중2_유사/q06-problem.plan.json` | Replaced the problem plan description with a neutral account of the three boundary lines and interior triangle. | OK / OK | PARTIAL: plan description is neutral; exam JS final:imageAlt still exposes solution results and needs JS-owner follow-up. |
| 25_왕운중_2학기_중간_중2_유사-q9-problem | `archive/tools/geometry-equation/production/plans/25_왕운중_2학기_중간_중2_유사/q09-problem.plan.json` | No plan edit. The plan already stacks its panels; 390px rendering still makes each figure too small and needs renderer/JS responsive scaling. | OK / OK | RENDERER HOLD: no plan-level responsive scale control for the 390px layout. |
| 24_연향중_1학기_기말_중2_유사-q22-solution | `archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중2_유사/q22-solution.plan.json` | Reworded the graph labels in natural Korean, including 시간(시), 방류량(톤), and a clear caption for elapsed time after 2 pm. | OK / OK | Student/render review pending. |
| 24_승평중_1학기_기말_중2_유사-q20-solution | `archive/tools/geometry-equation/production/plans/24_승평중_1학기_기말_중2_유사/q20-solution.plan.json` | Suppressed coordinate tags on A, B and P; caption now states all three coordinates so the triangle names remain visible. | OK / OK | Renderer retest pending. |
| 24_승평중_1학기_기말_중2_유사-q22-solution | `archive/tools/geometry-equation/production/plans/24_승평중_1학기_기말_중2_유사/q22-solution.plan.json` | Removed coordinate/partial length tags that made 20 look like only part of the base; added BC=20 at the right endpoint with an outside callout. | OK / OK | Renderer retest pending. |
| 24_왕운중_1학기_기말_중2_유사-q18-solution | `archive/tools/geometry-equation/production/plans/24_왕운중_1학기_기말_중2_유사/q18-solution.plan.json` | No plan edit. The source lacks a constant-speed condition needed for the solution's unique meeting time; source correction is required. | OK / OK | SOURCE HOLD: underdetermined without a constant-speed condition; outside plan-only scope. |
| 25_연향중_2학기_중간_중2_유사-q12-solution | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중2_유사/q12-solution.plan.json` | Rebuilt as stacked △ACD and △AHD panels, with shared AD and matching CD/DH lengths and acute-angle marks; caption explains RHA and area. | OK / OK | Renderer retest pending. |
| 25_연향중_2학기_중간_중2_유사-q14-solution | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중2_유사/q14-solution.plan.json` | Moved the full ∠D=64° label outside its wedge with a leader. | OK / OK | Renderer retest pending. |
| 25_왕운중_2학기_중간_중2_유사-q16-solution | `archive/tools/geometry-equation/production/plans/25_왕운중_2학기_중간_중2_유사/q16-solution.plan.json` | Rebuilt as stacked △ABC and △CDA panels, with color-matched corresponding sides and shared AC; caption states the ASA correspondence. | OK / OK | Renderer retest pending. |

## Remaining holds

- 24_팔마고_1학기_기말_고2_수학I_유사-q7-solution: compose reports NON_CANONICAL_NUMBER at build although stored plan numeric fields use canonical typed scalars. The plan itself passes both lint modes; tracing the worker error needs the renderer/engine owner.
- 25_연향중_2학기_중간_중2_유사-q6-problem: the plan description now hides the answer. The current JS final:imageAlt still contains the solution values; a JS metadata owner must remove that leak.
- 25_왕운중_2학기_중간_중2_유사-q9-problem: plan already uses a single column with 480×340 panels, but at 390px each remains too small. Responsive scaling is not exposed by this plan capability.
- 24_왕운중_1학기_기말_중2_유사-q18-solution: the source does not specify constant speeds, so the meeting-time claim is not determined. Source correction and re-review are required.

## Next

Continue from the latest remote ledger. This receipt does not change batch-042.md, exam JS, engine code or main.
