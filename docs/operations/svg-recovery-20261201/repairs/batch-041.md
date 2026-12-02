# SVG batch 41 plan repair receipt

- Batch source: docs/operations/svg-recovery-20261201/batch-041.md (preserved)
- Render baseline: 646badd54759dedc4c5317fd68ca63d0f8485b3b
- Latest main used for source JS, plans, AUTHOR_GUIDE and lint engine: eae88d3156559679f7bc7902c0765141004ca0de
- Handoff branch base after fast-forwarding remote peer receipts: 777fb7bc4e7f5178eaf202feac03d551ab6413c1
- Scope: all 28 plan paths below were absent from the handoff branch and unchanged on main since the render baseline. Current source JS was re-read from latest main; each plan started from latest-main bytes.
- AUTHOR_GUIDE: current archive/tools/geometry-equation/production/AUTHOR_GUIDE.md. Contracts used: SOURCE_COORDINATE_AXES_v1, PLANE_FIGURE_v1, multi-curve, ellipse-figure, composite-panels-v1, piecewise-polynomial reference lines, angle/region label placement and graph overlays.

## Final official plan-lint

- Script from latest main: archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs
- Engine/main basis: eae88d3156559679f7bc7902c0765141004ca0de
- Shallow: 28 plans; OK 28, FAIL 0, SKIP 0 (exit 0).
- Full: 28 plans; OK 28, FAIL 0, SKIP 0 (exit 0).
- During repair, shallow first caught an undisplayed helper source point in the OAD/OBD panels; each panel now defines only its displayed exact vertices. Full lint then caught missing publication text after both Dongshan q4 dimensions were removed; the dimensions were restored and canvas enlarged. Both final reruns passed.
- Chromium render, screenshot review, exam JS linkage, and main merge: NOT_RUN; assigned to the render owner by the user.

## Repairs

| 문항 키 | plan 경로 | 수정 요약 | shallow / full | 남은 상태 |
| --- | --- | --- | --- | --- |
| 26_신흥중_1학기_기말_중2_유사-q4-solution | archive/tools/geometry-equation/production/plans/26_신흥중_1학기_기말_중2_유사/q04-solution.plan.json | x=3 line label removed because the source-coordinate frame has no y-span; P and the vertical line remain, and the caption states x=3. | OK / OK | Plan fix complete; renderer retest pending |
| 26_왕의중_1학기_기말_중2_유사-q17-problem | archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q17-problem.plan.json | Removed unsupported graphPlan.equalUnits from the multi-curve problem plan; given intercepts stay unchanged. | OK / OK | Plan fix complete; renderer retest pending |
| 26_왕의중_1학기_기말_중2_유사-q17-solution | archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q17-solution.plan.json | Removed unsupported graphPlan.equalUnits from the multi-curve solution plan; equations and solution point stay unchanged. | OK / OK | Plan fix complete; renderer retest pending |
| 26_동산중_2학기_기말_중1_기출-q4-solution | archive/tools/geometry-equation/production/plans/26_동산중_2학기_기말_중1_기출/q04-solution.plan.json | Kept exact radius-2 and side-4 dimension labels; enlarged coordinateCanvas to 720×560 for label room. | OK / OK | Plan fix complete; renderer retest pending |
| 26_동산중_2학기_기말_중1_기출-q13-solution | archive/tools/geometry-equation/production/plans/26_동산중_2학기_기말_중1_기출/q13-solution.plan.json | Removed the crowded ball-center radius label; caption/solidCaption states radius 2 cm, while cylinder dimensions remain. | OK / OK | Plan fix complete; renderer retest pending |
| 26_동산중_2학기_기말_중1_기출-q22-solution | archive/tools/geometry-equation/production/plans/26_동산중_2학기_기말_중1_기출/q22-solution.plan.json | Removed crowded DB=3 dimension label; retained OD=DB tick marks and stated OD=DB=3 cm plus both radii in the caption. | OK / OK | Plan fix complete; renderer retest pending |
| 26_효천고_1학기_중간_고1_유사-q9-solution | archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사/q09-solution.plan.json | Moved T name to an NW callout. Three near-parallel reference-line equation labels still lack plan-level placement controls; ENGINE HOLD. | OK / OK | PARTIAL / ENGINE HOLD |
| 26_효천고_1학기_중간_고1_유사-q15-solution | archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사/q15-solution.plan.json | Removed colliding x ticks 2 and 5; made duplicate translated-root points R4/R7 unlabelled while caption maps roots 2,5→4,7. | OK / OK | Plan fix complete; renderer retest pending |
| 26_효천고_1학기_중간_고1_유사-q22-solution | archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사/q22-solution.plan.json | Removed unsupported ellipse line equation labels; caption/accessibility identifies b=a and b=−a/2 by slope. | OK / OK | Plan fix complete; renderer retest pending |
| 26_효천고_1학기_중간_고1_유사-q26-solution | archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사/q26-solution.plan.json | Suppressed nonessential L,V,R point labels in both graph panels; retained exact intersections, breakpoint ticks and dashed boundary lines. | OK / OK | Plan fix complete; renderer retest pending |
| 26_신흥중_1학기_기말_중2_유사-q8-solution | archive/tools/geometry-equation/production/plans/26_신흥중_1학기_기말_중2_유사/q08-solution.plan.json | Removed crowded y ticks −2 and 5/2; line equations and caption retain values. | OK / OK | Plan fix complete; renderer retest pending |
| 26_신흥중_1학기_기말_중2_유사-q12-solution | archive/tools/geometry-equation/production/plans/26_신흥중_1학기_기말_중2_유사/q12-solution.plan.json | Removed y=3 tick duplicated at B(0,3); point coordinate label retains it. | OK / OK | Plan fix complete; renderer retest pending |
| 26_신흥중_1학기_기말_중2_유사-q13-solution | archive/tools/geometry-equation/production/plans/26_신흥중_1학기_기말_중2_유사/q13-solution.plan.json | Removed crowded y ticks −2 and 4; curve labels and caption retain line values. | OK / OK | Plan fix complete; renderer retest pending |
| 26_왕의중_1학기_기말_중2_유사-q9-solution | archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q09-solution.plan.json | Removed crowded y ticks −5 and 2; curve equations and caption retain values. | OK / OK | Plan fix complete; renderer retest pending |
| 26_왕의중_1학기_기말_중2_유사-q11-solution | archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q11-solution.plan.json | Changed C to a name-only point and added C(3,2) to caption; removed y ticks −5 and 4. | OK / OK | Plan fix complete; renderer retest pending |
| 26_왕의중_1학기_기말_중2_유사-q12-solution | archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q12-solution.plan.json | Removed crowded x ticks −4,2 and y tick 8; point coordinates, segments and caption preserve triangle data. | OK / OK | Plan fix complete; renderer retest pending |
| 26_왕의중_1학기_기말_중2_유사-q16-solution | archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q16-solution.plan.json | Removed crowded x=−1 and y=1 ticks; plan still states this is the a=1,b=−1 sign example. | OK / OK | Plan fix complete; renderer retest pending |
| 26_왕의중_1학기_기말_중2_유사-q22-solution | archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q22-solution.plan.json | Removed crowded x=−2,y=7 ticks; directed H1 coordinate label NW to keep (2,1) readable. | OK / OK | Plan fix complete; renderer retest pending |
| 25_삼산중_2학기_중간_중2_유사-q10-solution | archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q10-solution.plan.json | Removed dAC dimension, stated AC=16cm and BD=15cm in caption, and moved area-24 region label outside with LEADER. | OK / OK | Plan fix complete; renderer retest pending |
| 25_삼산중_2학기_중간_중2_유사-q13-solution | archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q13-solution.plan.json | Removed dBD dimension, stated BD=14cm in caption, and moved the 32° angle label outside with LEADER. | OK / OK | Plan fix complete; renderer retest pending |
| 25_왕의중_1학기_기말_중2_유사-q13-solution | archive/tools/geometry-equation/production/plans/25_왕의중_1학기_기말_중2_유사/q13-solution.plan.json | Suppressed coordinate labels on A,B,C,D so names show; caption now lists A(3,0), B(−6,0), C(0,−6), D(0,−3). | OK / OK | Plan fix complete; renderer retest pending |
| 25_삼산중_2학기_중간_중2_유사-q1-solution | archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q01-solution.plan.json | Moved whole angle ABC=64° outside its wedge with LEADER so it cannot read as the 32° half-angle. | OK / OK | Plan fix complete; renderer retest pending |
| 25_왕의중_1학기_기말_중2_유사-q24-solution | archive/tools/geometry-equation/production/plans/25_왕의중_1학기_기말_중2_유사/q24-solution.plan.json | Removed the length label from only the full vertical side; accessibility text identifies the full vertical span as 4. | OK / OK | Plan fix complete; renderer retest pending |
| 25_삼산중_2학기_중간_중2_유사-q2-solution | archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q02-solution.plan.json | Rebuilt as two vertically stacked PLANE_FIGURE panels △OAD/△OBD; matching blue OA/OB and warm OD, with both right angles. | OK / OK | Plan fix complete; renderer retest pending |
| 25_삼산중_2학기_중간_중2_유사-q4-solution | archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q04-solution.plan.json | Rebuilt as two vertically stacked PLANE_FIGURE panels △ABD/△CAE; blue/warm/green correspondences, BD=5cm, CE=6cm, and RHA/DE=11cm caption. | OK / OK | Plan fix complete; renderer retest pending |
| 26_신흥중_1학기_기말_중2_유사-q19-solution | archive/tools/geometry-equation/production/plans/26_신흥중_1학기_기말_중2_유사/q19-solution.plan.json | Changed A/B to name-only labels and stated A(2,18), B(4,10) in the caption. | OK / OK | Plan fix complete; renderer retest pending |
| 26_신흥중_1학기_기말_중2_유사-q22-solution | archive/tools/geometry-equation/production/plans/26_신흥중_1학기_기말_중2_유사/q22-solution.plan.json | Removed overlapping x-axis ticks 15 and 25; coordinate labels on the data points remain. | OK / OK | Plan fix complete; renderer retest pending |
| 25_효천고_2학기_중간_고1_유사문제-q8-solution | archive/tools/geometry-equation/production/plans/25_효천고_2학기_중간_고1_유사문제/q08-solution.plan.json | Added a visible 대표 예시 text label at P; the numeric figure remains explicitly a representative example. | OK / OK | Plan fix complete; renderer retest pending |

## Remaining engine hold

- Key: 26_효천고_1학기_중간_고1_유사-q9-solution
- Plan: archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사/q09-solution.plan.json
- The T name was moved to an NW leader callout. The batch layout still reports line-below-equation and line-edge-equation for the three near-parallel reference-line equation labels. Current AUTHOR_GUIDE 3-3 places these equations automatically in the graph band and exposes no per-reference-line placement or shortening field.
- Needed engine capability: authored placement or short-label controls for piecewise-polynomial-spike-v1 referenceLines equations while retaining exact intersectionX observer checks.
- Current plan lint is shallow/full OK; render is NOT_RUN and this item is not represented as render-passed.

## Next

Continue with batch 42 from the current remote ledger. This receipt does not change the original batch MD, exam JS, engine code or main.