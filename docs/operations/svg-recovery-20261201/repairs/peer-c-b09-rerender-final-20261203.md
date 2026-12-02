# Peer C 배치 09 수리본 재렌더 결과

대상 13건: 렌더 성공 11·실패 2, 성공 중 main 반영 7·HOLD 4. 이전 원장과 별도 후속 시도다.

- PR #4208: https://github.com/icefoxtail/AP------/pull/4208 · head 154431347ef56332ea6282b43d8fe5da43d1e8be · merge f63cefd31005db07f3f8d6a5d4b8e7ff2bec9000
- PR #4209: https://github.com/icefoxtail/AP------/pull/4209 · head 35a7a81dd11e6f87b9acb8abd6b734a7feb65817 · merge 090caed5644acd77ed4baa459790d4ad590a5f78
- source pin: 69253ce5d68f30fb123f10db1a8bf11c18b0276a
- repair pin: 60d3abf448889510a71556319ef84c5acd05e45f
- 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 7건
- 25_매산여고_2학기_기말_고2_수학II_유사-q22-solution
- 25_제일고_2학기_기말_고2_확률과통계_유사-q19-solution
- 25_제일고_2학기_중간_고2_확률과통계_유사-q19-solution
- 25_연향중_1학기_기말_중3_유사-q17-solution
- 25_왕운중_1학기_기말_중3_유사-q20-solution
- 25_왕운중_1학기_기말_중3_유사-q20-problem
- 25_왕운중_1학기_기말_중3_유사-q22-problem

## 렌더 실패 2건
- 25_제일고_2학기_기말_고2_확률과통계_유사-q14-solution — capture / POLICY_PROVENANCE_MISMATCH: {"status":"POLICY_PROVENANCE_MISMATCH","detail":{"reason":"INTRINSIC_SVG_DIFFERS_FROM_MEASURED","measured":{"width":548,"height":794},"svg":{"width":548,"height":798}}}
- 25_왕운중_1학기_기말_중3_유사-q18-solution — compose / AXIS_FOLD_ELEMENT_IN_FOLD: {"status":"STATIC_GRAPH_AUDIT_FAIL","detail":{"errors":["AXIS_FOLD_ELEMENT_IN_FOLD:axis-y","AXIS_FOLD_ELEMENT_IN_FOLD:ref-curve-g-equation"]}}

## HOLD 4건
- 25_풍덕중_1학기_기말_중3_유사-q19-solution — 포물선이 아래로 길게 축소되어 사다리꼴의 네 점과 두 밑변이 작게 겹치므로 핵심인 밑변과 높이의 비교를 읽기 어렵다.
- 25_왕운중_1학기_기말_중3_유사-q10-problem — 발문은 길이 차 12만 주는데 큰 변을 x, 작은 변을 x−12로 놓는 풀이 설정을 문제 그림과 alt에 직접 제시한다.
- 25_풍덕중_1학기_기말_중3_유사-q25-problem — 삼각형 OAB의 넓이를 묻지만 A점과 선분 OA·AB가 그림에서 완전히 빠져 삼각형을 식별할 수 없다.
- 25_매산여고_2학기_기말_고2_수학II_유사-q21-solution — (1,0) 접점과 (3,-4) 극소점이 x축에 지나치게 붙어 있어 부호 유지와 변화의 핵심 개형을 식별하기 어렵다.
