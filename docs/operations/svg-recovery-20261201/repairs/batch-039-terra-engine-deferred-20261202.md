# 039배치 엔진·실행 후속

- 장부 기록 기준 당시 렌더 `652a0279256cff2a2283e2f76a7a12413f704e06`, 재현 실행 NOT_RUN. 현재 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`. 아래는 플랜 임의 변경 없이 정확한 키와 당시 오류를 전달한다.
- plan-lint shallow/full: NOT_RUN (plan 수정 없음). UID 문자는 인코딩·경로 계약 확인, 캡처 불일치는 측정·산출 출처 확인, timeout은 worker 실행 조건을 조사한다.

| key | qid | plan | 당시 오류 |
| --- | --- | --- | --- |
| `기하_110_OP=mOA+nOB를만족시키는점P가나_고2_유형은행1-q4-problem` | `4` | `archive/tools/geometry-equation/production/plans/기하_110_OP=mOA+nOB를만족시키는점P가나_고2_유형은행1/q04-problem.plan.json` | measure · ARCHIVE_INPUT_INVALID · {"status":"ARCHIVE_INPUT_INVALID","detail":{"reason":"EXAM_UID_NOT_PATH_SAFE"}} |
| `기하_151_삼수선의정리2_고2_유형은행1-q3-problem` | `3` | `archive/tools/geometry-equation/production/plans/기하_151_삼수선의정리2_고2_유형은행1/q03-problem.plan.json` | capture · POLICY_PROVENANCE_MISMATCH · {"status":"POLICY_PROVENANCE_MISMATCH","detail":{"reason":"COMPOSITE_PANEL_SVG_MISMATCH"}} |
