# 2022 매산고·순천고 1기말 고2 수학I 유사 SVG PLAN_ONLY

- 감사 기준 main: 42f61ca284e574754058ea9e2a961a381066bc84. main 646badd54759dedc4c5317fd68ca63d0f8485b3b까지 18커밋 59개 경로 compare에서 대상 직접 경로·계약 변경 없음. 정상 PR 병합 사용.
- 원문 blob: 22_매산고_1학기_기말_고2_수학I_유사 055ccaec06f1afda428dbb07867a9f8f9a8cbbe9, 22_순천고_1학기_기말_고2_수학I_유사 2af6ed591b659d45cddc9d756004e2da3b988b92
- 43문항, P/S 86축. R=2, B=9, E=74, BLOCKED=1.
- 기존 완료 10 PR 제외. 열린 PR 188건 제목·본문 대조, 변경 경로 187건 확인. #956의 변경 파일 API 422: EVIDENCE_DEBT 유지(본문은 CI 변경). #1985의 유사 이름은 기출 기하로 별도 경로. 로컬 큐 미사용.
- 공식 AGENTS, archive/AGENTS, common, visual-svg, typebank-figure-plan-execution, AUTHOR_GUIDE 현행 관련 계약 확인. 기존 7개 연결 SVG XML 및 기존 plan 직접 확인. 렌더·실물 시각검수는 NOT_RUN. 원본 PNG와 다른 수치의 기출 그림은 복사하지 않음.
- 기존 7개 P plan 보완, 신규 9개 S plan. 기존 JS·SVG·PNG·메타·엔진·기존 VISUAL_AUDIT 및 다른 WIP 변경 없음.
- literal sourceQuote 16/16, mappedTo 실제 경로 102/102, JSON 파싱/참조 정적검사 PASS. 이전 동일 내용 검증에서 길이·각·접촉·넓이·함수 경계 독립 수치 검산 PASS. 공식 shallow/full lint, 비렌더 테스트, 실제 렌더, JS 연결, 실물검수 NOT_RUN. STATIC 검토는 실제 그리기 성공과 구분.
- 순천 q11-P의 기존 plan은 최댓값 성립 대칭 배치이므로 후속 Codex에서 일반 위치 plan을 실행·검수 후 교체할 것. 현행 SVG는 이번 보존. 매산 q16-P 원 이름/반지름 표시는 후속 실물검수. 순천 q08-S CONTENT_CONFLICT_SOURCE 보존. #956 보존.

### 22_매산고_1학기_기말_고2_수학I_유사

|q|P 판정 및 근거|S 판정 및 근거|독립 계산 결과/쟁점|
|---|---|---|---|
|01|E: 삼각비 길이 직접 계산 — 원문 조건 충분|E: 삼각비 길이 직접 계산 — 식 전개 충분|21/2|
|02|E: 코사인값 직접 계산 — 원문 조건 충분|E: 코사인값 직접 계산 — 식 전개 충분|5/7|
|03|E: 수열 항 계산 — 원문 조건 충분|E: 수열 항 계산 — 식 전개 충분|10|
|04|E: 시그마 합 — 원문 조건 충분|E: 시그마 합 — 식 전개 충분|73|
|05|E: 등차수열 대입 — 원문 조건 충분|E: 등차수열 대입 — 식 전개 충분|63|
|06|E: 지수식 비교 — 원문 조건 충분|E: 지수식 비교 — 식 전개 충분|4|
|07|E: 사인법칙과 각의 합 — 원문 조건 충분|E: 사인법칙과 각의 합 — 식 전개 충분|105°|
|08|E: 등비수열 조건 — 원문 조건 충분|E: 등비수열 조건 — 식 전개 충분|9|
|09|E: 수열 합 — 원문 조건 충분|E: 수열 합 — 식 전개 충분|50|
|10|E: 등비합 — 원문 조건 충분|E: 등비합 — 식 전개 충분|20(10^15−1)/9|
|11|E: 정삼각형과 최소 조건 — 원문 조건 충분|B: 결정적 풀이 관계를 별도 solution plan에 작성|56|
|12|E: 등차수열 합 — 원문 조건 충분|E: 등차수열 합 — 식 전개 충분|−98|
|13|E: 귀납식 대입 — 원문 조건 충분|E: 귀납식 대입 — 식 전개 충분|64|
|14|E: 내분점과 다음 교점 — 원문 조건 충분|B: 결정적 풀이 관계를 별도 solution plan에 작성|4−4^-9|
|15|E: 수열 항 계산 — 원문 조건 충분|E: 수열 항 계산 — 식 전개 충분|48|
|16|R: 원 이름·반지름 식별 부족 보완 plan|B: 결정적 풀이 관계를 별도 solution plan에 작성|3√3k²|
|17|E: 수열 항 계산 — 원문 조건 충분|E: 수열 항 계산 — 식 전개 충분|15|
|18|E: 분수 합 — 원문 조건 충분|E: 분수 합 — 식 전개 충분|15/8|
|19|E: 현행 SVG 연결 보존; 기존 plan 원문 매핑 정비|E: 기존 문제 그림 재사용 가능|8|
|20|E: 현행 SVG 연결 보존; 기존 plan 원문 매핑 정비|E: 기존 문제 그림 재사용 가능|2√39, 2√13, 52π|
|21|E: 점화식과 부분합 — 원문 조건 충분|E: 점화식과 부분합 — 식 전개 충분|96|

### 22_순천고_1학기_기말_고2_수학I_유사

|q|P 판정 및 근거|S 판정 및 근거|독립 계산 결과/쟁점|
|---|---|---|---|
|01|E: 함수 변환 식 — 원문 조건 충분|B: 결정적 풀이 관계를 별도 solution plan에 작성|−cos x|
|02|E: 삼각비 직접 계산 — 원문 조건 충분|E: 삼각비 직접 계산 — 식 전개 충분|3|
|03|E: 등차수열 — 원문 조건 충분|E: 등차수열 — 식 전개 충분|23|
|04|E: 이차방정식 — 원문 조건 충분|E: 이차방정식 — 식 전개 충분|1|
|05|E: 수열 합 — 원문 조건 충분|E: 수열 합 — 식 전개 충분|63|
|06|E: 시그마 합 — 원문 조건 충분|E: 시그마 합 — 식 전개 충분|210|
|07|E: 탄젠트 부등식 — 원문 조건 충분|B: 결정적 풀이 관계를 별도 solution plan에 작성|1/12|
|08|E: 탄젠트 정의역·주기 — 원문 조건 충분|BLOCKED: CONTENT_CONFLICT_SOURCE: ㄹ의 모든 실수 표현은 극점에서 미정의; 정의역 한정 필요. JS 보존.|ㄹ의 정의역 한정 필요; 의도 답 3|
|09|E: 삼각방정식 — 원문 조건 충분|E: 삼각방정식 — 식 전개 충분|π|
|10|E: 현행 SVG 연결 보존; 기존 plan 원문 매핑 정비|E: 기존 문제 그림 재사용 가능|2/5|
|11|R: 최댓값을 드러내는 대칭 위치를 일반 위치로 교정 plan|B: 결정적 풀이 관계를 별도 solution plan에 작성|360|
|12|E: 수열 조건 — 원문 조건 충분|E: 수열 조건 — 식 전개 충분|2|
|13|E: 수열 합 — 원문 조건 충분|E: 수열 합 — 식 전개 충분|8n²+4n|
|14|E: 등차수열 — 원문 조건 충분|E: 등차수열 — 식 전개 충분|2021/2|
|15|E: 수열 조건 — 원문 조건 충분|E: 수열 조건 — 식 전개 충분|9|
|16|E: 현행 SVG 연결 보존; 기존 plan 원문 매핑 정비|B: 결정적 풀이 관계를 별도 solution plan에 작성|13.2km(지정 근삿값)|
|17|E: 현행 SVG 연결 보존; 기존 plan 원문 매핑 정비|B: 결정적 풀이 관계를 별도 solution plan에 작성|3√3|
|18|E: 수열 합의 두 경우 — 원문 조건 충분|E: 수열 합의 두 경우 — 식 전개 충분|71|
|19|E: 수열 항 계산 — 원문 조건 충분|E: 수열 항 계산 — 식 전개 충분|30|
|20|E: 수열 합 — 원문 조건 충분|E: 수열 합 — 식 전개 충분|37|
|21|E: 원 운동 주기·극값 — 원문 조건 충분|B: 결정적 풀이 관계를 별도 solution plan에 작성|−4|
|22|E: 연립식 — 원문 조건 충분|E: 연립식 — 식 전개 충분|100|

## 변경 plan
- archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_수학I_유사/q16-problem.plan.json
- archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_수학I_유사/q19-problem.plan.json
- archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_수학I_유사/q20-problem.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q10-problem.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q11-problem.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q16-problem.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q17-problem.plan.json
- archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_수학I_유사/q11-solution.plan.json
- archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_수학I_유사/q14-solution.plan.json
- archive/tools/geometry-equation/production/plans/22_매산고_1학기_기말_고2_수학I_유사/q16-solution.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q01-solution.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q07-solution.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q11-solution.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q16-solution.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q17-solution.plan.json
- archive/tools/geometry-equation/production/plans/22_순천고_1학기_기말_고2_수학I_유사/q21-solution.plan.json
