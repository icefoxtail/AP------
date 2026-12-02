# SVG 4배치 렌더 실패·게시 보류

렌더 성공 56건, 실패 4건. main 반영 47건, 게시 보류 9건.
렌더 기준 `652a0279256cff2a2283e2f76a7a12413f704e06`.

## 렌더 실패

| 문항 키 | 시험지 JS | 문항 ID | 역할 | Plan 경로 | 당시 사유 |
| --- | --- | --- | --- | --- | --- |
| `26_왕의중_2학기_중간_중2_유사-q13-solution` | `archive/exams/similar/middle/m2/2mid/26_왕의중_2학기_중간_중2_유사.js` | `13` | 해설 | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q13-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["areaLabelrgABCD"],"suppressed":[]}} |
| `26_왕의중_2학기_중간_중2_유사-q15-solution` | `archive/exams/similar/middle/m2/2mid/26_왕의중_2학기_중간_중2_유사.js` | `15` | 해설 | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q15-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["areaLabelrgABC"],"suppressed":[]}} |
| `26_팔마중_2학기_중간_중2_유사-q20-problem` | `archive/exams/similar/middle/m2/2mid/26_팔마중_2학기_중간_중2_유사.js` | `20` | 문제 | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q20-problem.plan.json` | capture · POLICY_PROVENANCE_MISMATCH · {"status":"POLICY_PROVENANCE_MISMATCH","detail":{"reason":"COMPOSITE_PANEL_SVG_MISMATCH"}} |
| `26_팔마중_2학기_중간_중2_유사-q4-solution` | `archive/exams/similar/middle/m2/2mid/26_팔마중_2학기_중간_중2_유사.js` | `4` | 해설 | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q04-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["solvedArea"],"suppressed":[]}} |

## 게시 보류

| 문항 키 | 시험지 JS | 문항 ID | 역할 | Plan 경로 | 당시 사유 |
| --- | --- | --- | --- | --- | --- |
| `26_왕운중_2학기_중간_중2_유사-q3-problem` | `archive/exams/similar/middle/m2/2mid/26_왕운중_2학기_중간_중2_유사.js` | `3` | 문제 | `archive/tools/geometry-equation/production/plans/26_왕운중_2학기_중간_중2_유사/q03-problem.plan.json` | 124° 표기가 점 O의 각 EOD에서 떨어져 점 E 부근에 배치되어 24°와 함께 어느 각을 뜻하는지 혼동된다. 두 폭에서 확인되며 정답값 노출은 없다. |
| `26_왕의중_2학기_중간_중2_유사-q11-problem` | `archive/exams/similar/middle/m2/2mid/26_왕의중_2학기_중간_중2_유사.js` | `11` | 문제 | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q11-problem.plan.json` | AC 전체 길이 6x의 표기가 O와 C 사이 바로 옆에만 있어 OC의 길이로 오인된다. 두 폭 모두 해당하며 대각선 전체에 소속되도록 표시 보완이 필요하다. |
| `26_왕의중_2학기_중간_중2_유사-q16-problem` | `archive/exams/similar/middle/m2/2mid/26_왕의중_2학기_중간_중2_유사.js` | `16` | 문제 | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q16-problem.plan.json` | HOLD: 대체 텍스트와 캡션의 대응각 62°는 미지수 y가 62°임을 드러내 풀이 중간값을 노출한다. 실물 두 크기, 출제 조건과 합성 엔진 출처를 확인했다. |
| `26_왕의중_2학기_중간_중2_유사-q21-problem` | `archive/exams/similar/middle/m2/2mid/26_왕의중_2학기_중간_중2_유사.js` | `21` | 문제 | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q21-problem.plan.json` | HOLD: BD=7, ∠B=35°, ∠ADC=70°이면 삼각형 BDC의 각 D=110°, 각 C=35°이므로 BC=14cos35°≈11.47로 BC=11과 모순된다. 대체 텍스트에 원문 불일치 작업 메모도 노출된다. 두 화면과 엔진 출처를 확인했다. |
| `26_팔마중_2학기_중간_중2_유사-q1-problem` | `archive/exams/similar/middle/m2/2mid/26_팔마중_2학기_중간_중2_유사.js` | `1` | 문제 | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q01-problem.plan.json` | HOLD: 그림의 a가 AM에, 2a가 BN에 놓여 있는데 발문상 AM=BN이다. 두 등분선분에 다른 길이를 표시하여 모순을 준다. 두 크기와 접근성 설명, 공식 엔진 출처를 확인했다. |
| `26_팔마중_2학기_중간_중2_유사-q22-problem` | `archive/exams/similar/middle/m2/2mid/26_팔마중_2학기_중간_중2_유사.js` | `22` | 문제 | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q22-problem.plan.json` | HOLD: 그림에서 AB=BC=CA 같은 변 표식이 문항 ①의 정삼각형 결론을 직접 노출하며 SVG title/desc와 alt/caption도 정삼각형이라고 명시한다. 해당 결론 노출을 제거하고 재검해야 한다. 시험 그림과 문항 맥락의 390·1440 화면, 원문·보기, alt/caption 및 geometry-visual-v1 원시 SVG 출처를 확인했다. |
| `26_팔마중_2학기_중간_중2_유사-q23-problem` | `archive/exams/similar/middle/m2/2mid/26_팔마중_2학기_중간_중2_유사.js` | `23` | 문제 | `archive/tools/geometry-equation/production/plans/26_팔마중_2학기_중간_중2_유사/q23-problem.plan.json` | HOLD: OA=OC와 OE=OF에 같은 길이 표식이 있어 각 증명 문항의 결론이 보조선 관계로 미리 주어지고, 이를 이용하는 AECF의 종류 판단에도 풀이가 직접 노출된다. 해당 추론 표식 제거 후 재검해야 한다. 시험 그림과 문항 맥락의 390·1440 화면, 원문·보기, alt/caption 및 geometry-visual-v1 원시 SVG 출처를 확인했다. 1440 문항 맥락 캡처 상단은 도구막대에 일부 가려졌으나 390 맥락에서 발문 전체를 확인했다. |
| `26_왕의중_2학기_중간_중2_유사-q21-solution` | `archive/exams/similar/middle/m2/2mid/26_왕의중_2학기_중간_중2_유사.js` | `21` | 해설 | `archive/tools/geometry-equation/production/plans/26_왕의중_2학기_중간_중2_유사/q21-solution.plan.json` | STUDENT_LANGUAGE_FAILED |
| `26_삼산중_1학기_기말_중3_유사-q19-solution` | `archive/exams/similar/middle/m3/1final/26_삼산중_1학기_기말_중3_유사.js` | `19` | 해설 | `archive/tools/geometry-equation/production/plans/26_삼산중_1학기_기말_중3_유사/q19-solution.plan.json` | STUDENT_LANGUAGE_FAILED |
