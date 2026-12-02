# SVG 배치 14 플랜 수리 기록

- 작업일: 2026-12-02
- 기준 main SHA: b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5
- 시작 handoff SHA: ccec15797085b4ccddb17124fb8dfb2850eaac6e
- 렌더 기준 SHA: 652a0279256cff2a2283e2f76a7a12413f704e06
- 공식 검사: archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs (기준 main b20775f)
- batch 실패·보류 plan shallow: 45/45 OK, FAIL 0, SKIP 0, 종료 코드 0
- q24 수정 plan shallow: 1/1 OK, FAIL 0, SKIP 0, 종료 코드 0
- q24 수정 plan full: 1/1 OK, FAIL 0, SKIP 0, 종료 코드 0
- q11 현재 plan full 진단: 1/1 OK, FAIL 0, SKIP 0, 종료 코드 0
- 렌더·PNG·학생 화면·JS 연결: NOT_RUN (렌더 담당 범위)

## 플랜 수정 1건

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| 24_신흥중_2학기_중간_중3_유사-q24-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q24-solution.plan.json | 해설 그림에서 중복 14cm 선분 라벨 AD를 제거하고, AD와 AE에 같은 길이 눈금을 추가했다. 문제에서 준 AE=14cm 한 번은 유지하고 캡션·대체 설명에 AD=AE 관계를 밝혀 두 접선 전체 길이가 모호하지 않게 했다. 둘레 답 28cm는 그림에 추가하지 않았다. | OK | OK |

## 재확인·담당 이관

- q11-solution의 당시 오류 LAYOUT_INVENTORY_INCOMPLETE:hand는 current main의 plan을 공식 full로 실행했을 때 재현되지 않아 plan을 고치지 않았다. current main JS에는 q11 해설 image/solutionPlanRef가 없으므로 실제 렌더와 연결은 렌더 담당이 확인해야 한다.
- q24-solution도 current main JS에는 문제 그림과 problemPlanRef만 있고 해설 그림 참조가 없다. 수정 plan은 lint 통과했지만, 실제 SVG·PNG와 해설 자산 연결은 렌더 담당 후속 작업이다.
- 렌더 기준 이후 해당 시험지 JS에는 q8–10, q12–23의 일부 해설 image 필드가 추가되어 있었지만 batch14 실패 목록의 해당 축을 해결한 변경은 아니었다. 이를 해결 완료로 세지 않았다.

## 환경 보류 43건

아래 43건의 원장 오류는 모두 FONT_HASH_LOCK_REQUIRED이다. current main 공식 shallow는 모두 OK였고 plan은 바꾸지 않았다. 렌더 오류는 typography.mjs가 폰트 SHA 누락 또는 lock 불일치에서 멈춘 경우이므로 plan으로 고칠 수 없어 full은 실행하지 않았다.

| 문항 키 | Plan 경로 | 원장 오류 | shallow | full |
| --- | --- | --- | --- | --- |
| 24_풍덕중_2학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q14-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q15-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q15-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q16-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q17-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q17-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q18-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q18-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q19-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q19-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q20-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q21-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q21-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q22-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q22-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_풍덕중_2학기_기말_중3_유사-q23-solution | archive/tools/geometry-equation/production/plans/24_풍덕중_2학기_기말_중3_유사/q23-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q2-problem | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q02-problem.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q1-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q01-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q2-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q02-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q4-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q04-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q5-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q05-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q6-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q06-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q7-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q07-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q8-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q08-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q9-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q09-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q10-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q10-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q11-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q11-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q12-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q12-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q13-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q13-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q14-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q15-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q15-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q16-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q17-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q17-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q18-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q18-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q19-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q19-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q20-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q20-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q21-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q21-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q22-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q22-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q23-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q23-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_금당중_2학기_중간_중3_유사-q24-solution | archive/tools/geometry-equation/production/plans/24_금당중_2학기_중간_중3_유사/q24-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_신흥중_2학기_중간_중3_유사-q4-problem | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q04-problem.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_신흥중_2학기_중간_중3_유사-q11-problem | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q11-problem.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_신흥중_2학기_중간_중3_유사-q18-problem | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q18-problem.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_신흥중_2학기_중간_중3_유사-q19-problem | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q19-problem.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_신흥중_2학기_중간_중3_유사-q1-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q01-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_신흥중_2학기_중간_중3_유사-q2-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q02-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_신흥중_2학기_중간_중3_유사-q4-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q04-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_신흥중_2학기_중간_중3_유사-q6-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q06-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |
| 24_신흥중_2학기_중간_중3_유사-q7-solution | archive/tools/geometry-equation/production/plans/24_신흥중_2학기_중간_중3_유사/q07-solution.plan.json | FONT_HASH_LOCK_REQUIRED | OK | NOT_RUN |

## 남은 실제 화면 확인

- q24의 equal-length 표시와 단일 AE 길이 라벨이 학생 화면에서도 분명한지 PNG를 확인해야 한다. plan-lint는 통과했으나 실제 렌더·PNG는 NOT_RUN이다.
- 43개 FONT_HASH_LOCK_REQUIRED의 font SHA 준비와 렌더 재시도, q11/q24 해설 SVG 연결은 렌더 담당 후속.
