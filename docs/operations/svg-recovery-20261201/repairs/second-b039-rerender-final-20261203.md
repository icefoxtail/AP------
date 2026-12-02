# 2차 배치 039 수리본 재렌더 결과

대상 32건: 렌더 성공 20·실패 12, 성공 중 main 반영 9·HOLD/기존 그림 유지 11. 첫 17묶음과 구분되는 새로운 수리 revision이다.

- PR #4242: https://github.com/icefoxtail/AP------/pull/4242 · head 8d9cf553ec4dd3438bf1a82c7c31e659d848fdf2 · merge e95f2e504c3e7fde4c6a1990b859f09010bc0a5f
- source pin: 04e0e45ba32d927f50f23114456357dc18b61903
- repair pin: 1757f809189da118ffa186b612a1de7af190adf6
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 다른 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 9건
- 기하_026_타원의정의의활용-타원위의점에서두초점까_고2_유형은행1-q1-problem
- 기하_026_타원의정의의활용-타원위의점에서두초점까_고2_유형은행1-q3-problem
- 기하_046_쌍곡선의방정식-타원과쌍곡선의초점을공유_고2_유형은행1-q3-problem
- 기하_052_쌍곡선의정의를이용한거리의합의최대최소_고2_유형은행1-q5-problem
- 기하_063_포물선의접선의성질_고2_유형은행1-q2-problem
- 기하_077_쌍곡선의접선의방정식의활용1-접점의좌표_고2_유형은행1-q3-problem
- 기하_100_도형에서벡터의연산과실수배_고2_유형은행1-q5-problem
- 기하_132_내적의최대최소-내적의정의를이용하는경우_고2_유형은행1-q5-problem
- 기하_132_내적의최대최소-내적의정의를이용하는경우_고2_유형은행1-q10-problem

## 렌더 실패 12건
- 기하_096_벡터의크기의최대최소-중점벡터를이용하는_고2_유형은행1-q3-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["vAP-text","vAQ-text"],"suppressed":[]}}
- 기하_099_두벡터로평면의모든벡터나타내기_고2_유형은행1-q4-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["vOP-text","vOQ-text","vOR-text"],"suppressed":[]}}
- 기하_099_두벡터로평면의모든벡터나타내기_고2_유형은행1-q5-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["vAB-text","vAD-text"],"suppressed":[]}}
- 기하_117_벡터의합의크기의합의최대최소_고2_유형은행1-q1-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x-5-label","tick-y-5-label","markP"],"suppressed":[]}}
- 기하_117_벡터의합의크기의합의최대최소_고2_유형은행1-q2-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["vOP-text"],"suppressed":[]}}
- 기하_118_평면벡터의내적-각도제시형_고2_유형은행1-q7-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["O-name"],"suppressed":[]}}
- 기하_119_내적의기하학적인의미_고2_유형은행1-q3-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["B-name"],"suppressed":[]}}
- 기하_123_평면벡터의내적-성분표시형_고2_유형은행1-q11-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A2-name","A3-name","A8-name"],"suppressed":[]}}
- 기하_142_공간에서위치관계_고2_유형은행1-q7-problem — compose / SOLID_NAME_ON_VERTEX: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"SOLID_STATIC_AUDIT_FAIL","detail":{"errors":["SOLID_NAME_ON_VERTEX:name-P"]}}}
- 기하_157_두평면이이루는각-이면각의크기구하기1_고2_유형은행1-q3-problem — compose / SOLID_ANGLE_LABEL_OFF_SIDE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"SOLID_STATIC_AUDIT_FAIL","detail":{"errors":["SOLID_ANGLE_LABEL_OFF_SIDE:an1"]}}}
- 기하_157_두평면이이루는각-이면각의크기구하기1_고2_유형은행1-q7-problem — compose / SOLID_LABELS_NO_ROOM: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"SOLID_LABELS_NO_ROOM","detail":{"labels":["name-H","name-B"]}}}
- 기하_159_정사면체_고2_유형은행1-q1-problem — compose / SOLID_LABELS_NO_ROOM: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"SOLID_LABELS_NO_ROOM","detail":{"labels":["name-M"]}}}

## HOLD/기존 그림 유지 11건
- 기하_022_타원의자취의방정식_고2_유형은행1-q2-problem — 반지름 8 표기가 점 P의 이름과 붙어 있고 선분 PA 위쪽에 위치하여 PA=8로 오인할 수 있다.
- 기하_024_타원의정의의활용-삼각형의둘레의길이와장_고2_유형은행1-q2-problem — FH 옆에 4√6 표시가 없는데 alt는 수선의 길이가 쓰였다고 서술해 학생 화면과 다르다.
- 기하_106_삼각형의무게중심의위치벡터_고2_유형은행1-q5-problem — 좌표 P(8,15)의 글자가 해당 중심 P와 떨어져 y축 맨 위에 표시돼 y축 위 점의 좌표로 오인할 수 있다.
- 기하_118_평면벡터의내적-각도제시형_고2_유형은행1-q4-problem — 발문과 대체 텍스트는 위쪽 반원만 지정하지만 학생 화면에는 전체 원이 그려져 두 표시가 서로 다르다.
- 기하_119_내적의기하학적인의미_고2_유형은행1-q7-problem — 대체 텍스트가 지름에 대한 원주각이 직각임을 직접 명시해 이 문항 풀이의 핵심 정리 적용 결과를 노출한다.
- 기하_119_내적의기하학적인의미_고2_유형은행1-q8-problem — 대체 텍스트가 지름에 대한 원주각 ∠APB, ∠AQB가 직각임을 직접 명시해 문제 풀이의 핵심 단서를 노출한다.
- 기하_121_평면벡터내적의부호의활용_고2_유형은행1-q2-problem — 원 위 동점 P의 대표 위치에 발문에 없는 45°가 실제 그림에 표기돼 동점 조건이 특정 각도로 고정된 것처럼 읽힐 수 있다.
- 기하_153_삼수선의정리의활용-여러가지도형_고2_유형은행1-q2-problem — 두 폭 그림에서 핵심 ∠EDF=120°가 보이지 않고 점과 선이 겹쳐 기둥의 관계를 식별하기 어렵다. 자동 차단도 유지한다.; 문제 gate CLEAR_SOLUTION_CLUE 자동 차단
- 기하_154_삼수선의정리의활용-서로직교하는세선분_고2_유형은행1-q7-problem — I·정사영 HI·각 θ가 작은 공간에서 겹쳐 각과 수선의 소속을 식별하기 어렵다. 자동 차단도 유지한다.; 문제 gate CLEAR_SOLUTION_CLUE 자동 차단
- 기하_157_두평면이이루는각-이면각의크기구하기1_고2_유형은행1-q1-problem — 이면각을 나타내는 θ 표기가 ∠MAN 내부가 아닌 선분 AN 바깥에 놓여 어느 각인지 오인할 수 있다.
- 기하_161_정사영의길이-각의크기구하기_고2_유형은행1-q2-problem — 정육면체가 작게 표시되고 AFH 평면과 입체대각선 주변의 선이 겹쳐 두 관계를 분간하기 어렵다.
