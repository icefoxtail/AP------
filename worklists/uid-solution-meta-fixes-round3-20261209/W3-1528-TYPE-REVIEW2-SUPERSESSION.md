# W3 #1528: 순천고 수학Ⅱ 4번 승인 분류 정정
- 정확한 UID: `qid_v1_d8a129073505feb690bfcd2d450deee0d369b18ed883e9aa145d370fd179dde2`. 2023 순천고 고2 2학기 중간 수학Ⅱ 원본 Q4. 정답 ⑤(4), 발문·보기·해설에 변화 없음.
- 현행 2015 일반 통합 검색의 승인 전용 토글을 켜도 `PT_LIMIT_PARAMETER_DETERMINATION` 및 `TPL_LIMIT_FINITE_CONDITION_PARAMETER`로 노출된다. 매개변수를 구하는 것이 아니라 고정된 식을 인수분해한 뒤 약분해 극한을 구한다. 상위 단원은 함수의 극한이 맞다.
- 정본 `archive/data/meta-foundation/compiled/taxonomy_registry.json`에서 ACTIVE `TPL_LIMIT_FACTOR_CANCEL`의 supportingQuestionUids에 이 UID 자체가 있다. 이 TPL의 ACTIVE 부모는 `PT_LIMIT_VALUE_CALC`. `compiled/curriculum_bindings.json`에서 해당 PT가 2015 수학Ⅱ `H15-M2-01/H15-M2-01-LIMIT`로 연결된다.
- 현행 shard `archive/data/question-metadata/v1/4ebf9c59bfd29a3922a82adce7f3e4ab5fee38841736cbbe94d2fe1d68b9e1b3.json`와 v2 영수증 `luna-cls-7124f95c6dc7-38c6f2e3.json`은 기존 오분류를 REVIEW2로 승인했다. 일반 직접 판정 등록기는 이미 승인된 ACTIVE 값을 덮어쓸 수 없고, 빈 TPL을 위한 경로도 해당하지 않는다. 공식 FINAL_QA 철회는 현재 REVIEW2와 다른 경로다. 단순히 값을 지우면 구식 텍스트 힌트가 다시 노출될 수 있다.
- 권한 검수에서 이 기존 판단을 정확한 근거로 대체하는 정식 경로를 먼저 확정한다. 기존 승인 영수증·정본 shard·공통 엔진을 손으로 고치지 않는다. 이후 오분류 검색에서 빠지고 정확한 새 PT/TPL과 원과목 일반 통합 검색에서만 조회되는지 검증한다. strict 권한을 확대하지 않는다.
