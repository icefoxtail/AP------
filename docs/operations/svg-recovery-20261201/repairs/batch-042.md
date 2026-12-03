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


## Round 2 latest rerender repairs (2026-12-03)

- 대상: latest second-b042 rerender report의 미해결 6건(실패 2, 게시 보류 4). 본문 비교는 latest origin/main `3cdb6c2d4663bc6763b27f8ee71c51eee338efa8`의 발문·보기·정답·해설을 사용했다.
- AUTHOR_GUIDE SHA-256: `1d23daf14d7333dc43c5a48b0d405d4f320499eb21c5fa3ddcef52307b794a57`; visual-svg SHA-256: `196f1cd9973eb4a9331be4eac4619993b5a7dc2da14171a8774a7288e1ee6900`.
- 공식 lint는 latest main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (SHA-256 `bd0d82ee2fba9d5b9a528cfc4344a5dadf01a71a4252a52b521237bf48d585d7`)로 실행했다. Shallow 6/6 OK, FAIL 0, SKIP 0; full 6/6 OK, FAIL 0, SKIP 0. Full은 잠금 NotoSansKR SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`와 고정 Node/Python 의존성을 사용했다.
- 수정 6건 전부 상태는 `재렌더 대기`. 렌더·PNG/브라우저 확인, 문항 JS·엔진 수정, main 병합은 NOT_RUN. 남은 본문/엔진 보류 0건. 원본 batch-042.md는 보존했다.

| 문항·역할 | 원래 실패·보류 사유 | 수정 | shallow / full | 플랜 경로 · SHA-256 | 상태 |
| --- | --- | --- | --- | --- | --- |
| `25_삼산중_2학기_중간_중2_유사-q22-solution` | LAYOUT_INVENTORY_INCOMPLETE: panel 0 dAO-label unresolved | Changed dAO=5 cm to a BAR dimension below AO, removed extensions, and enlarged the panel to 560x400. | OK / OK | `archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q22-solution.plan.json` · `67b97edd4b3f6b5477f5b18dbb3848831034602611cc1eeb6d4781b021483517` | 재렌더 대기 |
| `25_연향중_2학기_중간_중2_유사-q23-solution` | Latest rerender: LAYOUT_INVENTORY_INCOMPLETE O-name; preceding run had UNVERIFIED_SEMANTIC_MARK rO | Added an O-name placement hint and enlarged the canvas while retaining the exact diagonal midpoint and source geometry. | OK / OK | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중2_유사/q23-solution.plan.json` · `445b7259322cb2baf88d867f4905abccb5772efe84a57b5ae334f6e11c9df96e` | 재렌더 대기 |
| `25_왕운중_2학기_중간_중2_유사-q21-solution` | The second square used O although the source names its diagonal intersection O′ | Renamed the second-panel point with pointNames and updated that panel caption, alt text, and condition to EO′=7. | OK / OK | `archive/tools/geometry-equation/production/plans/25_왕운중_2학기_중간_중2_유사/q21-solution.plan.json` · `6243d67a22b4e782bdeef2a152b2fb4d2c3d5a4649bd48f0344de0dc2391c3c2` | 재렌더 대기 |
| `25_왕운중_2학기_중간_중2_유사-q24-solution` | LANG_OR_ALT_FAIL | Rewrote the accessibility text in natural Korean with the given right angles and verified congruence lengths. | OK / OK | `archive/tools/geometry-equation/production/plans/25_왕운중_2학기_중간_중2_유사/q24-solution.plan.json` · `6665d3c31476dd0fb87c26e25932a7cc4fed696842719ca301c59163f6029b7c` | 재렌더 대기 |
| `24_연향중_1학기_기말_중2_유사-q23-solution` | AXIS_TITLE_NOT_AT_AXIS_END:x | Set the horizontal title to x(분) and corrected the alt text to describe only the stated time/volume graph and its plotted intersection. | OK / OK | `archive/tools/geometry-equation/production/plans/24_연향중_1학기_기말_중2_유사/q23-solution.plan.json` · `f42024796150beb38ed210500b39d7f280804b5830dac05f77f0cf5a27901a0f` | 재렌더 대기 |
| `24_승평중_1학기_기말_중2_유사-q22-solution` | A and C point names absent; BC=20 label appeared to belong to only the left subinterval | Added coordinates/direction for A and C and replaced the endpoint callout with a length mark on the full B-C segment. | OK / OK | `archive/tools/geometry-equation/production/plans/24_승평중_1학기_기말_중2_유사/q22-solution.plan.json` · `52d3efcaf69420b834974635695dd63de87d77b9a378466358f224126ec1e29b` | 재렌더 대기 |

## 운영 병합 #4312

독립 화면 검수 APPROVE, merge `41cb284ca7edce4c23d3c66f907cceed4429bb18`. 배포 결과 별도 확인.

- `24_승평중_1학기_기말_중2_유사-q22-solution`: plan SHA-256 `52d3efcaf69420b834974635695dd63de87d77b9a378466358f224126ec1e29b`; SVG SHA-256 `b643e7c29e812520d8bdec98a473b411bdecd10704b532b506e35ceb15385739`.
- `24_연향중_1학기_기말_중2_유사-q23-solution`: plan SHA-256 `f42024796150beb38ed210500b39d7f280804b5830dac05f77f0cf5a27901a0f`; SVG SHA-256 `0e90527d05a04ea6ed999fa6ab97c0fd8182c3ed9c05f588febaf6fc1f163e5d`.
- `25_왕운중_2학기_중간_중2_유사-q24-solution`: plan SHA-256 `6665d3c31476dd0fb87c26e25932a7cc4fed696842719ca301c59163f6029b7c`; SVG SHA-256 `2d80a0c95b7b305fb8d4998666f97c3cde4f6c89be6b6065a1b596f619ca7ce4`.

## 운영 병합 #4313

독립 화면 검수 APPROVE, merge `2fb5307366c3c53a3e084a9bee18696915c40769`. 배포 결과 별도 확인.

- `25_왕운중_2학기_중간_중2_유사-q21-solution`: plan SHA-256 `6243d67a22b4e782bdeef2a152b2fb4d2c3d5a4649bd48f0344de0dc2391c3c2`; SVG SHA-256 `0db8bfc67d9da884dbf1d8445cb6c5c304e1128c0c60e0b5f529566a66648cfe`.
