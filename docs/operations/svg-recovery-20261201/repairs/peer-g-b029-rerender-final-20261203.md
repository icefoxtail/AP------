# Peer G 배치 029 수리본 재렌더 결과

대상 19건: 렌더 성공 12·실패 7, 성공 중 main 반영 4·HOLD/기존 그림 유지 8. 이전 원장과 별도 후속 시도다.

- PR #4228: https://github.com/icefoxtail/AP------/pull/4228 · head 2f9a18bf484e09386e54daf5e0f37cb3c489ed7c · merge e41373a499be1c422c5dade682bacfb1f6b9d854
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수와 main readback 확인. 기존 그림·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 4건
- 20_제일고_1학기_중간_고2_수학I_유사-q16-solution
- 20_신흥중_2학기_기말_중2_유사-q6-solution
- 20_연향중_1학기_기말_중3_유사-q13-solution
- 20_왕의중_2학기_중간_중2_유사-q4-solution

## 렌더 실패 7건
- 20_풍덕중_2학기_중간_중2_수학-q16-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["a5"],"suppressed":[]}}
- 20_연향중_2학기_기말_중2_유사-q16-solution — compose / NUMBER_LINE_LABELS_TOO_CLOSE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"NUMBER_LINE_LABELS_TOO_CLOSE","detail":{"labels":["r1-pt-H-name","r1-ratio-G-second"]}}}
- 20_왕의중_2학기_중간_중2_유사-q11-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["O-name"],"suppressed":[]}}
- 20_연향중_2학기_기말_중3_유사-q1-problem — compose / LABEL_DEGREE_SIGN_MISMATCH: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["LABEL_DEGREE_SIGN_MISMATCH:x1-label"]}}}
- 20_연향중_2학기_기말_중3_유사-q5-solution — compose / ANGLE_LABEL_TOO_FAR: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["ANGLE_LABEL_TOO_FAR:aQ"]}}
- 20_이수중_2학기_기말_중3_유사-q12-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["aDOE-label","aDOF-label","aEOF-label","O-name"],"suppressed":[]}}
- 20_이수중_2학기_기말_중3_유사-q14-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["aABD-label","aCAD-label"],"suppressed":[]}}

## HOLD/기존 그림 유지 8건
- 20_금당고_1학기_중간_고1_유사-q19-solution — 두 폭 모두 기존 해설의 총이익 전개식이 심하게 깨져 총이익식의 계산 과정을 읽기 어렵다. 새 그림은 꼭짓점 (5,40500)을 표시하지만 학생 화면 전체를 보류한다.
- 20_매산여고_1학기_중간_고1_유사-q15-solution — 수직선의 세 점에 1, 2, 3과 원점 눈금이 표시되지 않아 가능한 자연수를 점과 연결하기 어렵다.
- 20_매산여고_1학기_중간_고2_수학I_유사-q20-solution — 직각이등변 조건의 A 직각 표식이 없고 대체 텍스트에 엔진 구현 정보가 노출된다.
- 20_연향중_2학기_기말_중3_유사-q1-solution — 대체 텍스트가 구체적 도형 설명 없이 공식 엔진 그림이라 말하고 캡션은 서로 다른 같은 길이의 현을 같은 현이라고 불러 오해를 준다.
- 20_신흥중_2학기_중간_중3_유사-q23-solution — 최솟값 −3과 최댓값 7을 비교하는 그림에서 두 꼭짓점이나 값이 표기되지 않아 그림만으로 어느 값인지 확인하기 어렵다.
- 20_연향중_1학기_기말_중3_유사-q20-problem — 두 포물선이 지나치게 좁아 P·Q 및 음영 경계를 읽기 어렵고 발문에 없는 h(x) 표기까지 있어 구할 영역을 분명히 식별할 수 없다.
- 20_순천고_1학기_중간_고1_유사-q2-problem — LANG_OR_ALT_FAIL
- 20_신흥중_2학기_중간_중3_유사-q2-solution — 양 폭 캡처가 대체 텍스트 불일치로 실패해 학생 PNG가 없다. 실제 1440/390 화면 검수는 NOT_RUN이다.
