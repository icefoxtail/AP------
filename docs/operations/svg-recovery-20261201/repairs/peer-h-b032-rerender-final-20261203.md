# Peer H 배치 032 수리본 재렌더 결과

대상 15건: 렌더 성공 11·실패 4, 성공 중 main 반영 5·HOLD/기존 그림 유지 6. 이전 원장과 별도 후속 시도다.

- 최초 입력 정규화 누락으로 발생한 INPUT_ROW_MISSING은 수정 후 언어 게이트를 다시 실행했으며 실제 언어 HOLD로 집계하지 않는다.
- PR #4231: https://github.com/icefoxtail/AP------/pull/4231 · head 287d82be2d529c2a4c4214c8a76a28ba227fddb3 · merge eae88d3156559679f7bc7902c0765141004ca0de
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 5건
- 19_서울가산중_1학기_기말_중3_유사-q20-solution
- 19_신흥중_1학기_기말_중3_유사-q20-solution
- 19_신흥중_1학기_기말_중3_유사-q24-problem
- 19_연향중_1학기_기말_중3_유사-q12-problem
- 19_이수중_1학기_기말_중3_유사-q17-solution

## 렌더 실패 4건
- 19_연향중_1학기_기말_중3_유사-q9-solution — compose / EQUAL_UNIT_SCALE_MISMATCH: {"status":"STATIC_GRAPH_AUDIT_FAIL","detail":{"errors":["EQUAL_UNIT_SCALE_MISMATCH"]}}
- 19_연향중_2학기_기말_중3_유사-q5-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A-name"],"suppressed":[]}}
- 19_연향중_2학기_기말_중3_유사-q3-solution — compose / SOLID_LABELS_NO_ROOM: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"SOLID_LABELS_NO_ROOM","detail":{"labels":["dim-4-label"]}}}
- 19_연향중_2학기_기말_중3_유사-q5-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["A-name"],"suppressed":[]}}

## HOLD/기존 그림 유지 6건
- 19_신흥중_1학기_기말_중3_유사-q18-problem — 대체 텍스트의 꼭짓점은 x축 위라는 표현이 x축에 놓인다는 뜻으로 읽혀 두 교점 설명과 모순될 수 있어 명확화 필요
- 19_동산여중_2학기_기말_중3_유사-q23-solution — 사분원 위 A의 라벨이 실제 호 위의 점에서 떨어져 x=1 선 부근에 놓여 읽기에 혼동을 주며, 캡션과 대체 텍스트는 파일명 및 독립 검산 등 내부 표현이라 학생에게 도형 관계를 설명하지 못한다.
- 19_서울가산중_1학기_기말_중3_유사-q20-problem — 특히 390px 화면에서 그래프가 지나치게 작아 꼭짓점과 y절편 판단에 필요한 3, −4, 5 축 눈금을 읽기 어렵다.
- 19_신흥중_1학기_기말_중3_유사-q17-solution — x=1의 검은 점에 높이 −4/3을 표시하지 않아 그림에서 그 값을 읽는다는 캡션을 두 화면에서 확인할 수 없다. 현행 문제 그림은 보존한다.
- 19_연향중_1학기_기말_중3_유사-q23-problem — ref 영향 HOLD: 기존은 직선 y=−3x+6 전체를 명시하지만 새 plan의 직선 domain은 [0,2]이며 기검수 그림도 두 절편 사이 끝나는 선분으로 보여 전체 직선이라는 정보가 손실된다. 앞선 실물 PASS와 별개로 참조 전환을 보류한다.
- 19_왕운중_1학기_기말_중3_유사-q15-solution — 대체 텍스트가 OP=6을 공통 높이라고 하지만 두 삼각형의 공통 밑변이며 각각의 높이는 2와 3이다. 또한 왼쪽 교점 좌표 (−2,4) 라벨이 실제 점에서 떨어져 있어 대응이 불분명하다.

## 기존 문제 별도 확인
- 19_서울가산중_1학기_기말_중3_유사-q20: 해설 그림은 반영했으나 기존 문제 image가 없고 problemPlanRef는 존재해 문제 역할 자산 필요성 확인이 별도로 남는다.
