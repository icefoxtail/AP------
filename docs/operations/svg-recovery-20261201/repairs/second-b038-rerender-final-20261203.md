# 2차 배치 038 수리본 재렌더 결과

대상 34건: 렌더 성공 18·실패 16, 성공 중 main 반영 10·HOLD 8. 첫 17묶음과 구분되는 새로운 수리 revision이다.

- PR #4239: https://github.com/icefoxtail/AP------/pull/4239 · head 80641284f2fbce39f76a2b4bc8371ceeab41f768 · merge aca75a2f0c18c3fd105a8ccb280db99c1f76aa85
- source pin: 04e0e45ba32d927f50f23114456357dc18b61903
- repair pin: 1757f809189da118ffa186b612a1de7af190adf6
- main 반영 건은 1440·390 독립 검수 및 main readback 확인. 기존 다른 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 10건
- 비상_기하_이차곡선_익힘책_고2-q5-solution
- 비상_기하_이차곡선_익힘책_고2-q14-solution
- 비상_대수_삼각함수_중단원학습점검_고2-q13-solution
- 비상_대수_지수함수와로그함수_중단원학습점검_고2-q11-solution
- 비상_대수_지수함수와로그함수_중단원학습점검_고2-q12-solution
- 비상_미적분1_부정적분과정적분_중단원학습점검_고2-q12-solution
- 비상_미적분1_적분_익힘책_고2-q15-solution
- 비상_미적분1_적분_익힘책_고2-q19-solution
- 비상_미적분1_적분_익힘책_고2-q21-solution
- 비상_미적분1_정적분의활용_중단원학습점검_고2-q12-solution

## 렌더 실패 16건
- 비상_기하_벡터_익힘책_고2-q7-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["vp-text","vq-text","vr-text"],"suppressed":[]}}
- 비상_기하_벡터_익힘책_고2-q8-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["B-name"],"suppressed":[]}}
- 비상_기하_벡터_익힘책_고2-q8-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["B-name"],"suppressed":[]}}
- 비상_기하_벡터의성분과내적_중단원학습점검_고2-q1-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["P-name","Q-name"],"suppressed":[]}}
- 비상_기하_벡터의성분과내적_중단원학습점검_고2-q9-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["vAP-text"],"suppressed":[]}}
- 비상_기하_벡터의연산_중단원학습점검_고2-q4-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["O-name"],"suppressed":[]}}
- 비상_기하_이차곡선_대단원학습평가_고2-q2-problem — capture / TARGET_HORIZONTAL_OVERFLOW: {"status":"ARCHIVE_PHONE_DISPLAY_FAIL:TARGET_HORIZONTAL_OVERFLOW","detail":{"status":"FAIL","viewport":{"width":390,"height":844},"imageRect":{"x":109.609375,"y":927.15625,"width":170.78125,"height":340},"displayScale":0.7943313953488372,"outsideScreenPx":0,"reasons":["TARGET_HORIZONTAL_OVERFLOW"],"errors":["TARGET_HORIZONTAL_OVERFLOW:va-62925e843cb4fd6ba3e76cdc1175de039945f81f02569d9cd564d5560b7c9f9e"]}}
- 비상_기하_이차곡선_대단원학습평가_고2-q2-solution — capture / TARGET_HORIZONTAL_OVERFLOW: {"status":"ARCHIVE_PHONE_DISPLAY_FAIL:TARGET_HORIZONTAL_OVERFLOW","detail":{"status":"FAIL","viewport":{"width":390,"height":844},"imageRect":{"x":77.828125,"y":927.15625,"width":234.34375,"height":340},"displayScale":0.794385593220339,"outsideScreenPx":0,"reasons":["TARGET_HORIZONTAL_OVERFLOW"],"errors":["TARGET_HORIZONTAL_OVERFLOW:va-62925e843cb4fd6ba3e76cdc1175de039945f81f02569d9cd564d5560b7c9f9e"]}}
- 비상_기하_이차곡선_대단원학습평가_고2-q4-solution — compose / MEASURE_LEADER_UNDECLARED: {"status":"ELLIPSE_FIGURE_STATIC_AUDIT_FAIL","detail":{"errors":["MEASURE_LEADER_UNDECLARED:label-point-B"]}}
- 비상_기하_이차곡선_대단원학습평가_고2-q5-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A-name"],"suppressed":[]}}
- 비상_대수_지수함수와로그함수_중단원학습점검_고2-q1-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["B-name"],"suppressed":[]}}}
- 비상_대수_지수함수와로그함수_중단원학습점검_고2-q5-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":1,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-g-equation"],"suppressed":[]}}}
- 비상_대수_지수함수와로그함수_중단원학습점검_고2-q8-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["B-name"],"suppressed":[]}}
- 비상_미적분1_적분_대단원학습평가_고2-q7-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["required-point-1-coordinate-panel"],"suppressed":[]}}
- 비상_미적분1_함수의연속_중단원학습점검_고2-q7-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["overlay-line-v-equation"],"suppressed":[]}}
- 비상_확률과통계_통계_익힘책_고2-q14-solution — compose / STAT_LABELS_TOO_CLOSE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"STAT_LABELS_TOO_CLOSE","detail":{"labels":["x-tick-1-label","x-tick-2-label"]}}}

## HOLD 8건
- 비상_기하_이차곡선_익힘책_고2-q2-solution — 캡션이 두 포물선이 공통 초점 F에서 만난다고 서술하지만 초점 F는 두 곡선 위의 점이 아니므로 수학적으로 틀리다.
- 비상_대수_삼각함수_중단원학습점검_고2-q16-solution — 풀이가 삼각형 BOC를 쓰지만 새 도형에는 B 이름 없이 좌표만 있어 발문·풀이의 B와 그림을 연결하기 어렵다.
- 비상_대수_지수함수와로그함수_익힘책_고2-q25-solution — 로그곡선과 평행사변형 그림이 세로로 압축되어 대각선들이 x축과 겹쳐 보이며 두 대각선의 공통 중점 M이 식별되지 않는다.
- 비상_미적분1_적분_익힘책_고2-q14-solution — 두 곡선의 이름이 곡선에서 멀리 떨어져 있고 f(x)는 x축 옆에 놓여 어느 곡선이 위인지 그림에서 구분하기 어렵다.
- 비상_미적분1_적분_익힘책_고2-q24-solution — 시각 1~2와 2~3의 두 부호 영역이 x축 주변에 과도하게 압축되어 S₂를 식별하기 어렵다.
- 비상_미적분1_정적분의활용_중단원학습점검_고2-q11-solution — t=8/3 끝점이 눈금으로 표시되지 않고 축 아래 음의 영역 S₂가 너무 좁아 두 넓이의 상쇄를 읽기 어렵다.
- 비상_확률과통계_통계_대단원학습평가_고2-q5-solution — 확률 1/10을 나타내는 0~1의 음영이 거의 보이지 않고 1/5 눈금과 2/5 꼭짓점이 가깝게 겹쳐 구별하기 어렵다.
- 비상_확률과통계_통계_익힘책_고2-q7-solution — 높이 1/12의 밀도 선과 8~12의 직사각형 음영이 x축에 겹쳐 보이지 않아 확률 넓이를 확인할 수 없다.
