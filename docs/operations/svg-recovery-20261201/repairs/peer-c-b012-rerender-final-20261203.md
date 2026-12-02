# Peer C 배치 012 수리본 재렌더 결과

대상 9건: 렌더 성공 8·실패 1, 성공 중 main 반영 6·HOLD 2. 이전 원장과 별도 후속 시도다.

- PR #4215: https://github.com/icefoxtail/AP------/pull/4215 · head c20699c0b99f3f4a168de6a9fd964c74695e9833 · merge bceefc16b3a45c2e78c0b1bb06f75ca9bb0acc0e
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 6건
- 24_팔마고_1학기_기말_고2_수학I_유사-q9-solution
- 24_팔마고_1학기_기말_고2_수학I_유사-q11-solution
- 24_강남여고_1학기_중간_고2_수학I_유사-q17-solution
- 24_강남여고_1학기_중간_고2_확률과통계_유사-q11-problem
- 24_금당고_1학기_중간_고2_유사-q18-solution
- 24_금당고_1학기_중간_고2_유사-q21-solution

## 렌더 실패 1건
- 24_팔마고_1학기_기말_고2_수학I_유사-q16-solution — compose / MEASURED_OWNER_LAYOUT_COMPETITOR_LOOKUP_FAIL: {"status":"LAYOUT_REPAIR_BINDING_FAIL","detail":{"labelId":"C-coordinates","code":"MEASURED_OWNER_LAYOUT_COMPETITOR_LOOKUP_FAIL"}}

## HOLD 2건
- 24_강남여고_1학기_중간_고2_수학I_유사-q15-solution — 발전 기준선이 없어 핵심 경계가 그림에 드러나지 않으며 실제 학생용 캡션에 엔진 기능상 생략이라는 내부 설명이 노출된다.
- 24_금당고_1학기_중간_고2_유사-q15-solution — 실제 그래프의 구간은 ±3π/2이나 대체 텍스트는 ±4π/3이라 다르다. 학생 캡션의 양쪽 끝의 근 표현도 실제 양끝이 근이 아니므로 잘못되며 최소 경계를 그림이 직접 보여주지 못한다.
