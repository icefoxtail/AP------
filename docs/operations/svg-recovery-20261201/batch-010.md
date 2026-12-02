# SVG 10배치 렌더 실패·게시 보류

렌더 성공 57건, 실패 3건. main 반영 45건, 게시 보류 12건.
렌더 기준 `652a0279256cff2a2283e2f76a7a12413f704e06`.

## 렌더 실패

| 문항 키 | 시험지 JS | 문항 ID | 역할 | Plan 경로 | 당시 사유 |
| --- | --- | --- | --- | --- | --- |
| `25_연향중_2학기_기말_중3_유사-q7-problem` | `archive/exams/similar/middle/m3/2final/25_연향중_2학기_기말_중3_유사.js` | `7` | 문제 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q07-problem.plan.json` | compose · HIDDEN_POINT_MARKER_AT_POINT · {"status":"STATIC_PRIMITIVE_AUDIT_FAIL","detail":{"errors":["HIDDEN_POINT_MARKER_AT_POINT:X"]}} |
| `25_연향중_2학기_기말_중3_유사-q7-solution` | `archive/exams/similar/middle/m3/2final/25_연향중_2학기_기말_중3_유사.js` | `7` | 해설 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q07-solution.plan.json` | compose · HIDDEN_POINT_MARKER_AT_POINT · {"status":"STATIC_PRIMITIVE_AUDIT_FAIL","detail":{"errors":["HIDDEN_POINT_MARKER_AT_POINT:X"]}} |
| `25_연향중_2학기_기말_중3_유사-q9-solution` | `archive/exams/similar/middle/m3/2final/25_연향중_2학기_기말_중3_유사.js` | `9` | 해설 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q09-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["angle_ADC-label","derived_ABC-label"],"suppressed":[]}} |

## 게시 보류

| 문항 키 | 시험지 JS | 문항 ID | 역할 | Plan 경로 | 당시 사유 |
| --- | --- | --- | --- | --- | --- |
| `25_연향중_2학기_기말_중3_유사-q6-problem` | `archive/exams/similar/middle/m3/2final/25_연향중_2학기_기말_중3_유사.js` | `6` | 문제 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q06-problem.plan.json` | 발문은 접선 TT′인데 도형의 끝점이 T,U로 표시된다. 대체 설명도 점과 선의 관계나 각을 전달하지 못한다. |
| `25_연향중_2학기_기말_중3_유사-q9-problem` | `archive/exams/similar/middle/m3/2final/25_연향중_2학기_기말_중3_유사.js` | `9` | 문제 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q09-problem.plan.json` | 주어진 ∠BAO의 70°가 꼭짓점 A에서 멀리 떨어져 B와 OB 아래에 놓여 소속이 모호하고 대체 설명도 관계를 전달하지 않는다. |
| `25_연향중_2학기_기말_중3_유사-q11-problem` | `archive/exams/similar/middle/m3/2final/25_연향중_2학기_기말_중3_유사.js` | `11` | 문제 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q11-problem.plan.json` | 대체 텍스트가 단순한 일반 문구여서 P에서 그은 접선 두 개, 접점 A·B와 작은 호 위 C의 관계를 전달하지 못한다. |
| `25_연향중_2학기_기말_중3_유사-q21-problem` | `archive/exams/similar/middle/m3/2final/25_연향중_2학기_기말_중3_유사.js` | `21` | 문제 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_기말_중3_유사/q21-problem.plan.json` | 대체 텍스트에 현 AB, 그 중점 M, 수직선 CMO 및 표시된 길이와 대응 선분이 빠져 실제 그림을 전달하지 못한다. |
| `25_신흥중_2학기_중간_중3_유사-q4-problem` | `archive/exams/similar/middle/m3/2mid/25_신흥중_2학기_중간_중3_유사.js` | `4` | 문제 | `archive/tools/geometry-equation/production/plans/25_신흥중_2학기_중간_중3_유사/q04-problem.plan.json` | HOLD: 반지름 1은 AD 전체이나 그림의 숫자 1이 BD 위에 놓여 BD=1로 읽힌다. 대체 텍스트도 점의 배치와 x,y 각을 설명하지 않아 그림에 의존하는 관계를 전달하지 못한다. 두 폭과 엔진 출처를 확인했다. |
| `25_신흥중_2학기_중간_중3_유사-q6-problem` | `archive/exams/similar/middle/m3/2mid/25_신흥중_2학기_중간_중3_유사.js` | `6` | 문제 | `archive/tools/geometry-equation/production/plans/25_신흥중_2학기_중간_중3_유사/q06-problem.plan.json` | HOLD: AB=12 cm 조건인데 12 cm 표시가 부분선분 AD 바로 위에 놓여 AD의 길이로 오인된다. 대체 텍스트가 D가 AB 위, E가 BC 위라는 필수 배치를 설명하지 않는다. 두 폭과 엔진 출처를 확인했다. |
| `25_신흥중_2학기_중간_중3_유사-q15-problem` | `archive/exams/similar/middle/m3/2mid/25_신흥중_2학기_중간_중3_유사.js` | `15` | 문제 | `archive/tools/geometry-equation/production/plans/25_신흥중_2학기_중간_중3_유사/q15-problem.plan.json` | HOLD: alt가 단순히 15번 도형이라는 일반 문구라 원 O, 현 AB, 교점 M과 반지름 OC의 배치를 전달하지 못한다. 화면에서는 CM=4의 라벨이 선분 CM 대신 MB 쪽에 놓여 BM의 길이로 오인될 수 있다. 접근성 설명과 라벨 위치를 수정한 뒤 재검해야 한다. 원문·보기, 390·1440 시험 및 문항 맥락, geometry-visual-v1 원시 SVG 출처를 확인했다. |
| `25_신흥중_2학기_중간_중3_유사-q17-problem` | `archive/exams/similar/middle/m3/2mid/25_신흥중_2학기_중간_중3_유사.js` | `17` | 문제 | `archive/tools/geometry-equation/production/plans/25_신흥중_2학기_중간_중3_유사/q17-problem.plan.json` | HOLD: 일반적인 17번 도형이라는 alt로는 P에서 원 O에 접하는 접점 A·B 및 현 AB의 배치를 전달하지 못한다. 두 접선과 44° 표시는 실물에서 발문과 일치하며 정답은 표시되지 않는다. 도형 관계를 설명하는 alt 보완 후 재검해야 한다. 원문·보기, 390·1440 시험 및 문항 맥락, geometry-visual-v1 원시 SVG 출처를 확인했다. |
| `25_연향중_2학기_중간_중3_유사-q12-problem` | `archive/exams/similar/middle/m3/2mid/25_연향중_2학기_중간_중3_유사.js` | `12` | 문제 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중3_유사/q12-problem.plan.json` | HOLD: alt가 12번 도형이라는 일반 문구라 A,B,C의 원주상 위치와 OA, OB 및 삼각형 배치를 알려 주지 못한다. 원주상 점과 주어진 호의 비, 반지름 관계에 맞으며 정답 넓이는 표시되지 않는다. 도형의 실질적 alt를 보완하고 재검해야 한다. 원문·보기, 390·1440 시험 및 문항 맥락, geometry-visual-v1 원시 SVG 출처를 확인했다. |
| `25_연향중_2학기_중간_중3_유사-q22-problem` | `archive/exams/similar/middle/m3/2mid/25_연향중_2학기_중간_중3_유사.js` | `22` | 문제 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중3_유사/q22-problem.plan.json` | HOLD: alt가 22번 도형이라는 일반 문구라 삼각형의 세 꼭짓점 A, B, C 및 표시 좌표를 설명하지 못한다. 화면의 세 점·좌표와 연결 관계는 발문과 맞고 정답은 표시되지 않는다. 삼각형과 좌표를 설명하는 alt 보완 후 재검해야 한다. 원문·보기, 390·1440 시험 및 문항 맥락, geometry-visual-v1 원시 SVG 출처를 확인했다. |
| `25_금당중_2학기_중간_중3_유사-q9-solution` | `archive/exams/similar/middle/m3/2mid/25_금당중_2학기_중간_중3_유사.js` | `9` | 해설 | `archive/tools/geometry-equation/production/plans/25_금당중_2학기_중간_중3_유사/q09-solution.plan.json` | STUDENT_LANGUAGE_FAILED |
| `25_연향중_2학기_중간_중3_유사-q19-solution` | `archive/exams/similar/middle/m3/2mid/25_연향중_2학기_중간_중3_유사.js` | `19` | 해설 | `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중3_유사/q19-solution.plan.json` | AT의 길이 12가 B 바로 왼쪽에 있어 AB 길이로 읽히고 아래 접점 T′를 식별할 라벨이 없음 |
