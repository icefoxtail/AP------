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

## Round 2 latest rerender repairs (2026-12-03)

- 대상: latest second-b041 rerender report에서 열린 12건(렌더 실패 9, 게시 보류 3). 발문·보기·정답·해설은 latest origin/main `3cdb6c2d4663bc6763b27f8ee71c51eee338efa8`에서 다시 확인했다.
- AUTHOR_GUIDE SHA-256: `1d23daf14d7333dc43c5a48b0d405d4f320499eb21c5fa3ddcef52307b794a57`; visual-svg SHA-256: `196f1cd9973eb4a9331be4eac4619993b5a7dc2da14171a8774a7288e1ee6900`.
- 공식 latest-main plan-lint SHA-256: `bd0d82ee2fba9d5b9a528cfc4344a5dadf01a71a4252a52b521237bf48d585d7`. Shallow 12/12 OK, FAIL 0, SKIP 0; full 12/12 OK, FAIL 0, SKIP 0. Full은 잠금 NotoSansKR SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`와 고정 Node/Python 의존성으로 실행했다.
- 10개는 `재렌더 대기`. q9·q26은 린트는 통과했으나 조각함수 `referenceLines` 식 위치/길이를 조절하는 AUTHOR_GUIDE 필드가 없어 엔진 보류다. 필요한 변경은 reference-line 식 라벨의 작성자 위치/단축 제어이며, 정확한 `intersectionX` 감사를 유지해야 한다. 렌더·엔진·문항 본문 수정과 main 병합은 NOT_RUN. 원본 batch-041.md는 보존했다.

| 문항·역할 | 원래 실패·보류 사유 | 수정 또는 보류 근거 | shallow / full | 플랜 경로 · SHA-256 | 상태 |
| --- | --- | --- | --- | --- | --- |
| `26_왕의중_1학기_기말_중2_유사-q17-problem` | LAYOUT_INVENTORY_INCOMPLETE: y=2,8 tick labels | Kept both given y ticks, moved their labels left of the axis, and placed the two y-intercept coordinates to the right. | OK / OK | `archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q17-problem.plan.json` · `d4101d5fd526fbde47dac86eb8628f5be3a56ede227d4070c97336d9d763d4e4` | 재렌더 대기 |
| `26_왕의중_1학기_기말_중2_유사-q17-solution` | LAYOUT_INVENTORY_INCOMPLETE: y=2,8 tick labels | Kept both y ticks and placed their labels left of the axis; the solution intersection remains (3,5). | OK / OK | `archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q17-solution.plan.json` · `d5dd07a30551a1cdddb39028c13891322955b8aca41bf33307422ffe75cb8743` | 재렌더 대기 |
| `26_동산중_2학기_기말_중1_기출-q4-solution` | LAYOUT_INVENTORY_INCOMPLETE: side4-label | Changed center distance 4 cm to a BAR dimension and enlarged the canvas to 720x600. | OK / OK | `archive/tools/geometry-equation/production/plans/26_동산중_2학기_기말_중1_기출/q04-solution.plan.json` · `fa96bc1cce1d6a73f9ef183bee1623b730a18f6ec68d624e11078d0086e97f7b` | 재렌더 대기 |
| `26_효천고_1학기_중간_고1_유사-q9-solution` | LAYOUT_INVENTORY_INCOMPLETE: two reference-line equations and T label | Added T as a named required point and removed its redundant overlay callout. Reference-line equation placement still needs engine support. | OK / OK | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사/q09-solution.plan.json` · `5424a6f9f9fe3f00a6b3b76c2cb68a9ef04ada63caa23beee2b5c917d03b597a` | 보류: 엔진 |
| `26_효천고_1학기_중간_고1_유사-q26-solution` | LAYOUT_INVENTORY_INCOMPLETE: reference line k equation in panel 1 | No documented plan field positions or shortens a piecewise reference-line equation; requires engine support. | OK / OK | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사/q26-solution.plan.json` · `54ef2efa86616e1675df5926c27452324ec608bd91c287e3a899df35769751db` | 보류: 엔진 |
| `26_왕의중_1학기_기말_중2_유사-q11-solution` | LAYOUT_INVENTORY_INCOMPLETE: y=-5,4 tick labels | Kept both ticks, moved their labels left, and placed coordinate A(0,4) to the right of its point. | OK / OK | `archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q11-solution.plan.json` · `c178e1eec81eda377a6dff3ee6dbefbb34cb2268ae3f9308e7ee82746d3dac38` | 재렌더 대기 |
| `26_왕의중_1학기_기말_중2_유사-q22-solution` | LAYOUT_INVENTORY_INCOMPLETE: H1 coordinates | Moved H1 coordinate text to the opposite side of the nearby point cluster. | OK / OK | `archive/tools/geometry-equation/production/plans/26_왕의중_1학기_기말_중2_유사/q22-solution.plan.json` · `f8d4527028652753490c01ba6eb002d7e2149270d04d1e62f3269e53f19093f0` | 재렌더 대기 |
| `25_삼산중_2학기_중간_중2_유사-q13-solution` | LAYOUT_INVENTORY_INCOMPLETE: aODP-label | Removed the failed forced leader, enlarged the canvas, and hinted the derived angle label toward the left interior. | OK / OK | `archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q13-solution.plan.json` · `df069223ea4f3489c8225253cddf85421cf55741d92a78b8db15bbdced146e1f` | 재렌더 대기 |
| `25_효천고_2학기_중간_고1_유사문제-q8-solution` | TEXT_LABEL_TOO_FAR: ex | Shortened the representative-example text and anchored it inward beside P. | OK / OK | `archive/tools/geometry-equation/production/plans/25_효천고_2학기_중간_고1_유사문제/q08-solution.plan.json` · `23f40fb49d0ed05d6d0b49f0f5b0da40ca267e39f2643b43244a368c7ef534da` | 재렌더 대기 |
| `26_효천고_1학기_중간_고1_유사-q15-solution` | The original roots 2,5 were labelled R2,R5 and merged visually with the numbers | Removed invented point names and displayed the original roots as unnamed coordinates (2,0),(5,0), separated above the axis. | OK / OK | `archive/tools/geometry-equation/production/plans/26_효천고_1학기_중간_고1_유사/q15-solution.plan.json` · `4c4d734c6ba5f0600f75d6e83510a2291c02f803894295de8a1d65be42836a3c` | 재렌더 대기 |
| `25_삼산중_2학기_중간_중2_유사-q10-solution` | AC=16 missing; BD=15 dimension sat near AO | Added AC=16 and moved BD=15 to an outside BAR dimension; kept both perpendicular diagonals and the 2:3 ratio. | OK / OK | `archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q10-solution.plan.json` · `eeb3b4bc6042e6d7b68a171ff1dd789185ed1e8c6b7a48bd5a741127babe2a76` | 재렌더 대기 |
| `25_삼산중_2학기_중간_중2_유사-q4-solution` | The RHA corresponding acute angles were described but not marked in either panel | Added one unlabeled arc to ∠ABD and ∠CAE, using the plan geometry’s equal 50.1944289-degree measure. | OK / OK | `archive/tools/geometry-equation/production/plans/25_삼산중_2학기_중간_중2_유사/q04-solution.plan.json` · `1bfe08cf017eab1b0c465383ce2690e1d562c95b6ee044bb3644bf7762b1a101` | 재렌더 대기 |

## 운영 병합 #4312

독립 화면 검수 APPROVE, merge `41cb284ca7edce4c23d3c66f907cceed4429bb18`. 배포 결과 별도 확인.

- `25_삼산중_2학기_중간_중2_유사-q4-solution`: plan SHA-256 `1bfe08cf017eab1b0c465383ce2690e1d562c95b6ee044bb3644bf7762b1a101`; SVG SHA-256 `50ee208fbe1ba1569871dabdddfee23c90ffc212777d6bd53b3adc44b440a65c`.
- `25_효천고_2학기_중간_고1_유사문제-q8-solution`: plan SHA-256 `23f40fb49d0ed05d6d0b49f0f5b0da40ca267e39f2643b43244a368c7ef534da`; SVG SHA-256 `b10c001f2823e7a06983c334f25276a215f1fb87ee509401819ea2c17fc62432`.
- `26_효천고_1학기_중간_고1_유사-q15-solution`: plan SHA-256 `4c4d734c6ba5f0600f75d6e83510a2291c02f803894295de8a1d65be42836a3c`; SVG SHA-256 `0c41886c77bec1f592976f15cd09f287c2e3c497a3192d9f0d1e241428511ced`.
