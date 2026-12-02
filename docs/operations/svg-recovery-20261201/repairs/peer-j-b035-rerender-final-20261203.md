# Peer J 배치 035 수리본 재렌더 결과

대상 31건: 렌더 성공 20·실패 11, 성공 중 main 반영 14·HOLD 6. 이전 원장과 별도 후속 시도다.

- PR #4234: https://github.com/icefoxtail/AP------/pull/4234 · head 6a7c789bf5d816cd169caafa5bec76a176738b6b · merge 6309601f1cf6926fe6fe5a179b13d292d5b78d26
- PR #4235: https://github.com/icefoxtail/AP------/pull/4235 · head 54c8185373034906a9e10f89378f4c6032561325 · merge 6966de4006b533242ce845f5698449fda0f90478
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 14건
- 17_풍덕중_1학기_기말_중3_유사-q18-solution
- 16_가람중_1학기_기말_중3_유사-q6-problem
- 17_대구오성중_1학기_기말_중3_유사-q9-problem
- 17_대구오성중_1학기_기말_중3_유사-q22-problem
- 17_대구오성중_1학기_기말_중3_유사-q23-problem
- 17_풍덕중_1학기_기말_중3_유사-q9-problem
- 17_풍덕중_1학기_기말_중3_유사-q24-problem
- 16_가람중_1학기_기말_중3_유사-q22-problem
- 17_경북환호여중_1학기_기말_중3_유사-q14-solution
- 17_경북환호여중_1학기_기말_중3_유사-q22-solution
- 17_대구동도중_1학기_기말_중3_유사-q17-solution
- 17_대구오성중_1학기_기말_중3_유사-q16-solution
- 17_대구오성중_1학기_기말_중3_유사-q18-solution
- 17_대구오성중_1학기_기말_중3_유사-q19-solution

## 렌더 실패 11건
- 17_경북환호여중_1학기_기말_중3_유사-q9-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-f-equation"],"suppressed":[]}}
- 17_대구동도중_1학기_기말_중3_유사-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-f-equation","curve-g-equation"],"suppressed":[]}}
- 17_대구동도중_1학기_기말_중3_유사-q18-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-g-equation"],"suppressed":[]}}
- 17_대구동도중_1학기_기말_중3_유사-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["D-coordinates"],"suppressed":[]}}
- 17_대구동도중_1학기_기말_중3_유사-q21-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["overlay-quadrant-q2-label"],"suppressed":[]}}
- 17_대구동도중_1학기_기말_중3_유사-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-f-equation"],"suppressed":[]}}
- 17_대구오성중_1학기_기말_중3_유사-q11-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["axis-x"],"suppressed":[]}}
- 17_대구오성중_1학기_기말_중3_유사-q14-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-h-equation"],"suppressed":[]}}
- 17_풍덕중_1학기_기말_중3_유사-q25-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x--2-label","tick-x-4-label","tick-y-8-label"],"suppressed":[]}}
- 17_신흥중_2학기_기말_중3_유사-q8-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["dAH-label","H-name"],"suppressed":[]}}
- 17_대구동도중_1학기_기말_중3_유사-q24-solution — compose / DIMENSION_CROSSES_STROKE: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_CROSSES_STROKE:dAB:dPB-line","DIMENSION_CROSSES_STROKE:dAB:dPB-tick-from","DIMENSION_LABEL_AMBIGUOUS_OWNER:dBE:dBQ","DIMENSION_LABEL_AMBIGUOUS_OWNER:dPB:dAB","DIMENSION_CROSSES_STROKE:dPB:dAB-curve"]}}

## HOLD 6건
- 17_경북환호여중_1학기_기말_중3_유사-q12-solution — LANG_OR_ALT_FAIL
- 17_경북환호여중_1학기_기말_중3_유사-q23-problem — 이차함수의 식을 구하는 문제에서 학생 그림 위에 풀이 첫 단계인 꼭짓점형 y=a(x−2)²−1을 직접 써 놓았다.
- 17_연향중_1학기_기말_중3_유사-q11-problem — 다섯 포물선과 문자 a b c d e가 한곳에 지나치게 작고 겹쳐 특히 휴대폰에서 폭과 이름의 대응을 식별하기 어렵다.
- 17_대구오성중_1학기_기말_중3_유사-q9-solution — 풀이가 P·B·O·A를 반복해 사용하지만 실제 그림에는 네 점 이름 없이 좌표만 표시되어 각 문장과 도형을 연결하기 어렵다.
- 17_연향중_1학기_기말_중3_유사-q24-problem — 문제는 그림에서 두 포물선 A B 사이의 넓이를 구하라고 하지만 새 그림에 A B 이름, 두 곡선의 식, y축 수치나 간격이 없어 넓이를 결정할 정보가 빠졌다.
- 17_연향중_1학기_기말_중3_유사-q25-solution — 시간 t에 따른 넓이 그래프가 t=0과 t=5에서 S=0이지만 양 끝이 축 위에 닿지 않고 중간에 끊겨 학생이 정의구간과 끝값을 읽기 어렵다.
