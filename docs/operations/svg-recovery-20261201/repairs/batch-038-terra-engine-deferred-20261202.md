# 038배치 엔진·실행 후속

- 장부 기록 기준 당시 렌더 `652a0279256cff2a2283e2f76a7a12413f704e06`, 재현 실행 NOT_RUN. 현재 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`. 아래는 플랜 임의 변경 없이 정확한 키와 당시 오류를 전달한다.
- plan-lint shallow/full: NOT_RUN (plan 수정 없음). UID 문자는 인코딩·경로 계약 확인, 캡처 불일치는 측정·산출 출처 확인, timeout은 worker 실행 조건을 조사한다.

| key | qid | plan | 당시 오류 |
| --- | --- | --- | --- |
| `비상_대수_지수함수와로그함수_중단원학습점검_고2-q16-solution` | `16` | `archive/tools/geometry-equation/production/plans/비상_대수_지수함수와로그함수_중단원학습점검_고2/q16-solution.plan.json` | compose · WORKER_TIMEOUT · {"status":"WORKER_ERROR","detail":{"stage":"build","code":"WORKER_TIMEOUT"}} |
| `비상_미적분1_적분_대단원학습평가_고2-q08-solution` | `8` | `archive/tools/geometry-equation/production/plans/비상_미적분1_적분_대단원학습평가_고2/q08-solution.plan.json` | compose · WORKER_TIMEOUT · {"status":"WORKER_ERROR","detail":{"stage":"prepare","code":"WORKER_TIMEOUT"}} |
| `비상_미적분1_적분_익힘책_고2-q18-solution` | `18` | `archive/tools/geometry-equation/production/plans/비상_미적분1_적분_익힘책_고2/q18-solution.plan.json` | compose · WORKER_TIMEOUT · {"status":"WORKER_ERROR","detail":{"stage":"build","code":"WORKER_TIMEOUT"}} |
| `비상_미적분1_정적분의활용_중단원학습점검_고2-q04-solution` | `4` | `archive/tools/geometry-equation/production/plans/비상_미적분1_정적분의활용_중단원학습점검_고2/q04-solution.plan.json` | compose · WORKER_TIMEOUT · {"status":"WORKER_ERROR","detail":{"stage":"build","code":"WORKER_TIMEOUT"}} |
| `비상_확률과통계_통계_익힘책_고2-q12-solution` | `12` | `archive/tools/geometry-equation/production/plans/비상_확률과통계_통계_익힘책_고2/q12-solution.plan.json` | capture · POLICY_PROVENANCE_MISMATCH · {"status":"POLICY_PROVENANCE_MISMATCH","detail":{"reason":"INTRINSIC_SVG_DIFFERS_FROM_MEASURED","measured":{"width":804,"height":854},"svg":{"width":806,"height":854}}} |
| `비상_확률과통계_확률분포_중단원학습점검_고2-q11-solution` | `11` | `archive/tools/geometry-equation/production/plans/비상_확률과통계_확률분포_중단원학습점검_고2/q11-solution.plan.json` | compose · WORKER_TIMEOUT · {"status":"WORKER_ERROR","detail":{"stage":"build","code":"WORKER_TIMEOUT"}} |
| `비상_확률과통계_확률분포_중단원학습점검_고2-q13-solution` | `13` | `archive/tools/geometry-equation/production/plans/비상_확률과통계_확률분포_중단원학습점검_고2/q13-solution.plan.json` | capture · POLICY_PROVENANCE_MISMATCH · {"status":"POLICY_PROVENANCE_MISMATCH","detail":{"reason":"INTRINSIC_SVG_DIFFERS_FROM_MEASURED","measured":{"width":548,"height":772},"svg":{"width":548,"height":760}}} |
| `비상_확률과통계_확률분포_중단원학습점검_고2-q18-solution` | `18` | `archive/tools/geometry-equation/production/plans/비상_확률과통계_확률분포_중단원학습점검_고2/q18-solution.plan.json` | capture · POLICY_PROVENANCE_MISMATCH · {"status":"POLICY_PROVENANCE_MISMATCH","detail":{"reason":"INTRINSIC_SVG_DIFFERS_FROM_MEASURED","measured":{"width":548,"height":772},"svg":{"width":548,"height":760}}} |
