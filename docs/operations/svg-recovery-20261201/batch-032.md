# SVG 32배치 렌더 실패·게시 보류

렌더 성공 53건, 실패 7건. main 반영 41건, 게시 보류 12건.
렌더 기준 `652a0279256cff2a2283e2f76a7a12413f704e06`.

## 렌더 실패

| 문항 키 | 시험지 JS | 문항 ID | 역할 | Plan 경로 | 당시 사유 |
| --- | --- | --- | --- | --- | --- |
| `19_신흥중_1학기_기말_중3_유사-q18-problem` | `archive/exams/similar/middle/m3/1final/19_신흥중_1학기_기말_중3_유사.js` | `18` | 문제 | `archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q18-problem.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x--0.5-label"],"suppressed":[]}} |
| `19_연향중_1학기_기말_중3_유사-q9-solution` | `archive/exams/similar/middle/m3/1final/19_연향중_1학기_기말_중3_유사.js` | `9` | 해설 | `archive/tools/geometry-equation/production/plans/19_연향중_1학기_기말_중3_유사/q09-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-height-equation"],"suppressed":[]}} |
| `19_동산여중_2학기_기말_중3_유사-q23-solution` | `archive/exams/similar/middle/m3/2final/19_동산여중_2학기_기말_중3_유사.js` | `23` | 해설 | `archive/tools/geometry-equation/production/plans/19_동산여중_2학기_기말_중3_유사/q23-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["sol_BOA-label","A-name","h2"],"suppressed":[]}} |
| `19_연향중_2학기_기말_중3_유사-q3-problem` | `archive/exams/similar/middle/m3/2final/19_연향중_2학기_기말_중3_유사.js` | `3` | 문제 | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q03-problem.plan.json` | capture · POLICY_PROVENANCE_MISMATCH · {"status":"POLICY_PROVENANCE_MISMATCH","detail":{"reason":"COMPOSITE_PANEL_SVG_MISMATCH"}} |
| `19_연향중_2학기_기말_중3_유사-q5-problem` | `archive/exams/similar/middle/m3/2final/19_연향중_2학기_기말_중3_유사.js` | `5` | 문제 | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q05-problem.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A-name"],"suppressed":[]}} |
| `19_연향중_2학기_기말_중3_유사-q3-solution` | `archive/exams/similar/middle/m3/2final/19_연향중_2학기_기말_중3_유사.js` | `3` | 해설 | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q03-solution.plan.json` | compose · SOLID_LABELS_NO_ROOM · {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"SOLID_LABELS_NO_ROOM","detail":{"labels":["dim-4-label"]}}} |
| `19_연향중_2학기_기말_중3_유사-q5-solution` | `archive/exams/similar/middle/m3/2final/19_연향중_2학기_기말_중3_유사.js` | `5` | 해설 | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q05-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A-name"],"suppressed":[]}} |

## 게시 보류

| 문항 키 | 시험지 JS | 문항 ID | 역할 | Plan 경로 | 당시 사유 |
| --- | --- | --- | --- | --- | --- |
| `19_서울가산중_1학기_기말_중3_유사-q20-problem` | `archive/exams/similar/middle/m3/1final/19_서울가산중_1학기_기말_중3_유사.js` | `20` | 문제 | `archive/tools/geometry-equation/production/plans/19_서울가산중_1학기_기말_중3_유사/q20-problem.plan.json` | AUTOMATIC_BLOCK\|CLEAR_SOLUTION_CLUE:svg/1:title\|CLEAR_SOLUTION_CLUE:svg/2:desc\|CLEAR_SOLUTION_CLUE:final:imageAlt\|CLEAR_SOLUTION_CLUE:final:imageCaption |
| `19_신흥중_1학기_기말_중3_유사-q24-problem` | `archive/exams/similar/middle/m3/1final/19_신흥중_1학기_기말_중3_유사.js` | `24` | 문제 | `archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q24-problem.plan.json` | HOLD: alt가 A,B,C의 연결 관계를 보존한다는 말만 담아 B가 y절편이고 C가 양의 x절편이라는 문제 풀이에 필요한 정보를 전달하지 않는다. 화면 그래프의 수학적 관계는 적절하다. |
| `19_연향중_1학기_기말_중3_유사-q12-problem` | `archive/exams/similar/middle/m3/1final/19_연향중_1학기_기말_중3_유사.js` | `12` | 문제 | `archive/tools/geometry-equation/production/plans/19_연향중_1학기_기말_중3_유사/q12-problem.plan.json` | HOLD: alt가 꼭짓점 x좌표 -2와 y절편 12를 누락해 그림 없이 문제를 풀 수 없다. 두 화면의 표시와 정답 비노출은 확인했다. |
| `19_연향중_1학기_기말_중3_유사-q23-problem` | `archive/exams/similar/middle/m3/1final/19_연향중_1학기_기말_중3_유사.js` | `23` | 문제 | `archive/tools/geometry-equation/production/plans/19_연향중_1학기_기말_중3_유사/q23-problem.plan.json` | HOLD: 그림의 x절편 2가 직선식에서 계산되는 풀이 중간값으로 노출된다. 이 값을 숨긴 뒤 재검수해야 한다. |
| `19_서울가산중_1학기_기말_중3_유사-q20-solution` | `archive/exams/similar/middle/m3/1final/19_서울가산중_1학기_기말_중3_유사.js` | `20` | 해설 | `archive/tools/geometry-equation/production/plans/19_서울가산중_1학기_기말_중3_유사/q20-solution.plan.json` | STUDENT_LANGUAGE_FAILED |
| `19_신흥중_1학기_기말_중3_유사-q17-solution` | `archive/exams/similar/middle/m3/1final/19_신흥중_1학기_기말_중3_유사.js` | `17` | 해설 | `archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q17-solution.plan.json` | STUDENT_LANGUAGE_FAILED |
| `19_신흥중_1학기_기말_중3_유사-q20-solution` | `archive/exams/similar/middle/m3/1final/19_신흥중_1학기_기말_중3_유사.js` | `20` | 해설 | `archive/tools/geometry-equation/production/plans/19_신흥중_1학기_기말_중3_유사/q20-solution.plan.json` | STUDENT_LANGUAGE_FAILED |
| `19_동산중_1학기_기말_중3_유사-q23-solution` | `archive/exams/similar/middle/m3/1final/19_동산중_1학기_기말_중3_유사.js` | `23` | 해설 | `archive/tools/geometry-equation/production/plans/19_동산중_1학기_기말_중3_유사/q23-solution.plan.json` | 그래프의 (0,25), (2,45), (5,0)은 높이식과 일치하나 모바일 해설의 연립 계산식이 겹치고 줄이 깨져 읽기 어렵다. 고정 입력 JS의 aligned 행 구분이 단일 역슬래시로 기록되어 있어 해설 표시 수리 후 재확인 필요. |
| `19_왕운중_1학기_기말_중3_유사-q15-solution` | `archive/exams/similar/middle/m3/1final/19_왕운중_1학기_기말_중3_유사.js` | `15` | 해설 | `archive/tools/geometry-equation/production/plans/19_왕운중_1학기_기말_중3_유사/q15-solution.plan.json` | 교점 (-2,4), (3,9)과 넓이 15는 맞으나 모바일 해설에서 긴 넓이 식이 다음 텍스트 정답은 ⑤이다와 겹쳐 표시된다. 그림의 (-2,4) 표기도 교점보다 P 가까이에 놓여 혼동 가능하므로 가독성 수리 후 재확인 필요. |
| `19_이수중_1학기_기말_중3_유사-q14-solution` | `archive/exams/similar/middle/m3/1final/19_이수중_1학기_기말_중3_유사.js` | `14` | 해설 | `archive/tools/geometry-equation/production/plans/19_이수중_1학기_기말_중3_유사/q14-solution.plan.json` | 공통 꼭짓점 (2,3) 및 a=11 b=-2는 맞지만 모바일에서 표준형 변형의 aligned 두 식과 뒤 문장이 뒤엉켜 판독하기 어렵다. 고정 입력 JS의 행 구분이 단일 역슬래시이므로 표시 수리 후 재검 필요. |
| `19_이수중_1학기_기말_중3_유사-q17-solution` | `archive/exams/similar/middle/m3/1final/19_이수중_1학기_기말_중3_유사.js` | `17` | 해설 | `archive/tools/geometry-equation/production/plans/19_이수중_1학기_기말_중3_유사/q17-solution.plan.json` | 문항은 시간 t와 높이 h를 사용하지만 그래프의 양 축과 식은 x,y로만 표시되어 시간·높이 대응을 직접 알려 주지 않는다. 값 (3,45), (6,0)은 맞으나 축과 식에 t,h 또는 시간·높이를 명시해 재검 필요. |
| `19_이수중_1학기_기말_중3_유사-q22-solution` | `archive/exams/similar/middle/m3/1final/19_이수중_1학기_기말_중3_유사.js` | `22` | 해설 | `archive/tools/geometry-equation/production/plans/19_이수중_1학기_기말_중3_유사/q22-solution.plan.json` | k=2일 때 y=-x²+8x+2의 꼭짓점 (4,18)은 y=3x+6 위에 있고 그림은 정확하다. 다만 모바일 해설의 aligned 계산이 겹쳐 판독되지 않으며 고정 입력 JS에서 줄 구분이 단일 역슬래시이다. 표시 수리 후 재검이 필요하다. |
