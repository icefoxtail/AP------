# Peer I 배치 034 수리본 재렌더 결과

대상 35건: 렌더 성공 24·실패 11, 성공 중 main 반영 15·HOLD/기존 그림 유지 9. 이전 원장과 별도 후속 시도다.

- PR #4233: https://github.com/icefoxtail/AP------/pull/4233 · head 88922aed2595658e9f883ad291a94722458bb3e6 · merge 13ca65f6b0b7f3da33a1950905802fd658d0846e
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 15건
- 17_경북대도중_1학기_기말_중3_유사-q6-solution
- 17_경북대도중_1학기_기말_중3_유사-q13-solution
- 17_경북대도중_1학기_기말_중3_유사-q15-solution
- 17_경북대도중_1학기_기말_중3_유사-q24-problem
- 17_경북대도중_1학기_기말_중3_유사-q24-solution
- 17_경북영신중_1학기_기말_중3_유사-q11-solution
- 17_경북영신중_1학기_기말_중3_유사-q13-solution
- 17_경북영신중_1학기_기말_중3_유사-q16-solution
- 17_경북영신중_1학기_기말_중3_유사-q24-solution
- 17_경북창포중_1학기_기말_중3_유사-q8-solution
- 17_경북창포중_1학기_기말_중3_유사-q17-solution
- 18_연향중_1학기_기말_중2_유사-q19-solution
- 18_연향중_1학기_기말_중3_유사-q20-solution
- 18_연향중_2학기_기말_중3_유사-q7-solution
- 18_연향중_2학기_중간_중3_유사-q23-problem

## 렌더 실패 11건
- 17_경북대도중_1학기_기말_중3_유사-q9-solution — compose / EQUAL_UNIT_SCALE_MISMATCH: {"status":"STATIC_GRAPH_AUDIT_FAIL","detail":{"errors":["EQUAL_UNIT_SCALE_MISMATCH"]}}
- 17_경북대도중_1학기_기말_중3_유사-q11-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-f-equation"],"suppressed":[]}}
- 17_경북영신중_1학기_기말_중3_유사-q18-solution — compose / MEASURED_OWNER_LAYOUT_VORONOI_BOX_FAIL: {"status":"LAYOUT_REPAIR_BINDING_FAIL","detail":{"labelId":"A-name","code":"MEASURED_OWNER_LAYOUT_VORONOI_BOX_FAIL"}}
- 17_경북영신중_1학기_기말_중3_유사-q22-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-g-equation"],"suppressed":[]}}
- 17_경북창포중_1학기_기말_중3_유사-q6-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["D-name"],"suppressed":[]}}
- 17_경북창포중_1학기_기말_중3_유사-q6-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["D-coordinates"],"suppressed":[]}}
- 17_경북창포중_1학기_기말_중3_유사-q19-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-f-equation"],"suppressed":[]}}
- 18_연향중_1학기_기말_중2_유사-q9-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["dBridge-label","E-name"],"suppressed":[]}}
- 18_연향중_1학기_기말_중3_유사-q23-solution — compose / AXIS_FOLD_TOO_CLOSE: {"status":"STATIC_GRAPH_AUDIT_FAIL","detail":{"errors":["AXIS_FOLD_TOO_CLOSE:axis-x"]}}
- 18_연향중_2학기_기말_중2_유사-q10-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":1,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["dCB-label"],"suppressed":[]}}}
- 18_연향중_2학기_기말_중3_유사-q3-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["P-name"],"suppressed":[]}}

## HOLD/기존 그림 유지 9건
- 17_경북영신중_1학기_기말_중3_유사-q8-solution — t=0과 t=8에서 높이 0이어야 하나 포물선의 양 끝이 수평축 위에 떠 있고 시작점도 세로축 오른쪽에 있어 좌표축과 모델이 모순된다.
- 17_경북영신중_1학기_기말_중3_유사-q23-solution — LANG_OR_ALT_FAIL
- 17_경북창포중_1학기_기말_중3_유사-q9-solution — 두 너비 모두 Alternate text differs로 캡처가 실패하여 실제 학생 화면을 검수할 수 없다.
- 17_경북창포중_1학기_기말_중3_유사-q10-solution — y=9에서의 바깥 교점 x좌표 ±9를 학생용 캡션과 대체 텍스트가 x절편 ±9라고 잘못 지칭한다. 실제 두 포물선의 x절편은 0이다.
- 17_경북창포중_1학기_기말_중3_유사-q15-problem — ref 영향 HOLD: 기존 plan은 아래로 볼록한 포물선 곡선과 꼭짓점 및 주어진 점을 나타내지만 신규 실물은 좌표축과 두 점만 표시해 곡선이 빠진다. 앞선 단독 실물 PASS와 별도로 참조 전환을 보류한다.
- 17_경북창포중_1학기_기말_중3_유사-q20-solution — 공의 물리적 높이 그래프가 착지 이후에도 x축 아래 음의 높이까지 뻗어 있어 실제 운동의 범위를 오해할 수 있다. 착지 시각에서 곡선을 끝내야 한다.
- 18_연향중_1학기_기말_중3_유사-q10-solution — 학생 화면에서 포물선은 120m 부근의 작은 꼭대기만 표시되고 지상에서 출발하여 다시 내려오는 나머지 곡선이 보이지 않아 첫 도달과 재도달의 시간 관계를 충분히 보여주지 못한다.
- 18_연향중_1학기_기말_중3_유사-q13-solution — 곡선이 x축 바로 아래에서 화면에 잘려 제3·4사분면을 지나는 핵심 조건이 실제 학생 화면에서 보이지 않는다.
- 18_연향중_2학기_중간_중3_유사-q9-problem — alt는 ∠ABC, ∠BCD, ∠CDE가 직각이라고 잘못 설명한다. 실제 표시와 해설의 직각은 ∠OBC, ∠OCD, ∠ODE이다.
