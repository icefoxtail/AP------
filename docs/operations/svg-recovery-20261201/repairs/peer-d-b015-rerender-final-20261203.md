# Peer D 배치 015 수리본 재렌더 결과

대상 7건: 렌더 성공 6·실패 1, 성공 중 main 반영 1·HOLD/기존 그림 유지 5. 이전 원장과 별도 후속 시도다.

- PR #4217: https://github.com/icefoxtail/AP------/pull/4217 · head 71b66c09ff88ecf96a9d8402274be46a56a548bb · merge 97c6086e858f26a64d063231f68169c99382788e
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 1건
- 24_연향중_2학기_중간_중3_유사-q16-problem

## 렌더 실패 1건
- 23_복성고_1학기_기말_고1_기출-q21-problem — compose / DIMENSION_CROSSES_STROKE: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_CROSSES_STROKE:dAB:dAC-line","DIMENSION_CROSSES_STROKE:dAC:sAB","DIMENSION_CROSSES_STROKE:dAC:sBC","DIMENSION_CROSSES_STROKE:dAC:dAB-curve"]}}

## HOLD/기존 그림 유지 5건
- 24_연향중_2학기_중간_중3_유사-q13-problem — alt는 좌표평면과 A(0,0), B(−3,2), C(2,3)의 표시를 설명하지만 실물에는 좌표축이나 좌표가 없고 삼각형만 보여 발문과 다르다.
- 24_연향중_2학기_중간_중3_유사-q21-problem — 구할 ∠NDH의 x 표기가 DH와 DN 사이가 아니라 D에서 DA 방향에 놓여 요청한 각을 올바르게 가리키지 않는다.
- 24_왕운중_2학기_중간_중3_유사-q5-problem — 1440과 390 모두 Alternate text differs로 native preview가 FAILED이며 학생 캡처가 없어 독립 실물 검수를 할 수 없다.
- 24_왕운중_2학기_중간_중3_유사-q22-problem — 문제 그림에 완전제곱식 −1/2(x−2)²+6이 표시되어 문제에서 구해야 할 꼭짓점 좌표와 넓이 계산의 중간 결과를 드러낸다.
- 24_왕운중_2학기_중간_중3_유사-q5-solution — 두 너비 캡처가 Alternate text differs로 실패하여 실제 학생 화면 및 가독성을 확인할 수 없다.
