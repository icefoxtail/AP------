# 배치 023 수정본 재렌더·출고 결과

기준 20 plan, 렌더 성공 13·실패 7. 성공 중 독립 학생 검수 및 문제 게이트를 거쳐 main 반영 5·실물 HOLD 8. 최초 배치 023 원장 이력은 보존한다.

- repair pin: 784303f5ed7ee44f5e742473a9b6173eb021417b
- PR #4184: head 11d53303445a061f20c2a81b8ffa57bdcaf0abaf, merge 393d51fd463e3c2e52b21a8b3e0cd1a31e6b974d; 4건.
- PR #4186: head cc28f2884948449a5483b6e147a93b3f44ab88e1, merge ab77cc5ad3a4812877246b8a776271ed78c85496; 1건. 기존 legacy plan blob 900c14cd3aeebdb67ebbf92a8306898cb49ed468 보존 확인.
- 문제 게이트: PASS_CONDITIONAL 3. 학생 배포 및 CI: NOT_RUN.

## main 반영 5건
- 22_연향중_2학기_기말_중3_유사-q15-solution
- 22_신흥중_2학기_중간_중3_유사-q4-solution
- 22_매산중_2학기_중간_중3_유사-q12-problem
- 22_매산중_2학기_중간_중3_유사-q13-problem
- 22_신흥중_2학기_중간_중3_유사-q4-problem

## 공식 렌더 실패 7건
- 22_동산중_2학기_중간_중3_유사-q9-solution — compose / AXIS_FOLD_TOO_CLOSE
- 22_매산중_2학기_중간_중3_유사-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_매산중_2학기_중간_중3_유사-q24-solution — capture / POLICY_PROVENANCE_MISMATCH
- 22_신흥중_2학기_중간_중3_유사-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_연향중_2학기_중간_중3_유사-q5-solution — compose / LAYOUT_INVENTORY_INCOMPLETE
- 22_이수중_2학기_중간_중3_유사-q18-solution — compose / DIMENSION_LABEL_AMBIGUOUS_OWNER
- 22_이수중_2학기_중간_중3_유사-q24-solution — capture / TARGET_HORIZONTAL_OVERFLOW

## 실물 검수 HOLD 8건
- 22_풍덕중_2학기_기말_중3_유사-q11-problem — 각 ABC의 x가 BA와 BC 사이가 아니라 BA와 BP 사이에 배치되어 물은 각을 잘못 가리키며 주어지지 않은 OA·OB 보조선도 표시된다.
- 22_동산중_2학기_중간_중3_유사-q8-problem — 실제 그래프는 위로 볼록인데 alt는 아래로 볼록이라고 하여 서로 반대이다. 축과 절편은 대조된다.
- 22_동산중_2학기_중간_중3_유사-q23-problem — A, B, C 점 이름이 실제 그래프에 표시되지 않고 그래프가 지나치게 좁아 삼각형 ABC를 식별하기 어렵다.
- 22_이수중_2학기_중간_중3_유사-q5-solution — 실제 alt가 점과 선분, 원을 확인한다는 일반 문구뿐이어서 40도, 반지름 1과 두 삼각비의 대응을 전달하지 못한다.
- 22_이수중_2학기_중간_중3_유사-q15-solution — 현 전체 AB의 10√3 라벨이 C에서 B 쪽에만 놓여 부분현으로 읽히며 alt도 길이와 수선 관계를 전달하지 않는다.
- 22_이수중_2학기_중간_중3_유사-q16-solution — 반지름과 현의 길이는 해설에 맞지만 실제 alt가 도형을 특정하지 않아 현의 중점과 10, 16, 6의 관계를 전달하지 않는다.
- 22_이수중_2학기_중간_중3_유사-q19-solution — 전체 현 AB의 2√31 라벨이 부분현 쪽에 놓여 귀속이 불명확하고 alt가 두 수선과 동등한 현의 관계를 설명하지 않는다.
- 22_이수중_2학기_중간_중3_유사-q22-solution — 실제 alt가 존재하지 않는 원을 언급하고 건물 간 거리, 30도와 45도 관측 관계를 전달하지 못한다.
