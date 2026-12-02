# 2026 동산중 중1 2학기 기말 유사1 — 작업 중 감사

- JS blob: 3dd886ec486058f0d891b79acb7d247d53193dbf
- 24문항, 객관식 21/서술형 3, 100점.
- 정본 choice-order-lib.mjs(980ed921abe6172da362bd23584ee1ecfc40fb51), choice-order-check.mjs(f059b7ffce70d616b16a6c3653c099e777d562fa)의 원격 소스를 V8에서 모듈 입출력 연결만 대체하여 실행. target 기존 유지, judge 결함0/종료코드0. 네이티브 Node CLI NOT_RUN.
- 배열 4 5 4 2 1 2 5 4 3 4 1 4 5 5 3 1 1 3 3 2 2; 분포 4/4/4/5/4, 최대 연속2.
- q12 발문/해설 명료화, q15 분수 보기 통일, q18 오답 경로/표 배점 표기 수정. 정답 번호 유지.
- 아래는 기존 해설에 노출된 상태에서 재계산한 검산으로, 엄격한 블라인드 검수는 별도 필요.
- P/S 판정은 초안: B=28, E=20, REQUIRED=0. plan 초안 13, 미작성 B축 15. E는 발문 자체 조건/표 또는 단순 계산으로 충분하다는 판단. 문제 plan은 정답 선노출 금지.
- 공식 plan-lint shallow/full, 정규 git diff, 렌더, 픽셀 parity NOT_RUN (체크아웃 확보 실패/DNS). SVG 생성 및 main 병합 금지.
- PT/TPL ACTIVE/부모/바인딩 24/24는 이전 작업 인수 기록이며 이번 독립 재검증 아님. 의미 근거는 아래 표; 정식 메타 결속과 4-slot 미완료.

|문항|P|S|메타 의미 후보|재계산 정답|검산 근거|
|---|---|---|---|---|---|
|1|EXEMPT|EXEMPT|호/중심각 비례|45|비례값 0.2, a=15,b=60|
|2|BENEFICIAL / PLAN_PENDING|BENEFICIAL / PLAN_PENDING|원·현·호·부채꼴·활꼴 정의|⑤|호와 두 반지름은 부채꼴|
|3|BENEFICIAL / PLAN_PENDING|BENEFICIAL / PLAN_PENDING|직각 부채꼴과 활꼴 면적 차|16−4π|부채꼴 4π, 삼각형 8, 활꼴 4π−8|
|4|BENEFICIAL / PLAN_PENDING|BENEFICIAL / PLAN_PENDING|네 원 외접 끈의 직선·호|18|직선 24, 호 6π|
|5|EXEMPT|BENEFICIAL / PLAN_DRAFT|정다면체 면과 꼭짓점 비교|①|정사면체 3면, 정팔면체 4면|
|6|EXEMPT|BENEFICIAL / PLAN_DRAFT|각뿔대 구성요소|②|n=7, 면 n+2=9|
|7|EXEMPT|BENEFICIAL / PLAN_PENDING|사각뿔 옆면 넓이|12|(256−64)/4=48, 8h/2=48|
|8|EXEMPT|BENEFICIAL / PLAN_PENDING|회전체 수직·축 포함 단면|10π|20h=200π|
|9|EXEMPT|EXEMPT|구 부피 역산 후 겉넓이|144π|r³=216, r=6|
|10|EXEMPT|BENEFICIAL / PLAN_PENDING|같은 밑면 원뿔·원기둥 부피비|5|15/(9/3)=5|
|11|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|원기둥과 반구 합성 겉넓이|112π|48π+64π|
|12|EXEMPT|BENEFICIAL / PLAN_PENDING|굴린 원뿔의 전개도|80π|중심각90°, 모선16, 옆넓이64π|
|13|BENEFICIAL / PLAN_PENDING|BENEFICIAL / PLAN_PENDING|물에 잠긴 구의 부피|7|두 구 72π, 단면36π, 상승2|
|14|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|구 절단 곡면과 평면|144π|108π+2×18π|
|15|EXEMPT|EXEMPT|유일 최빈값 조건과 평균|37/7|x=6, 합37|
|16|EXEMPT|BENEFICIAL / PLAN_DRAFT|줄기잎 순위|32|오름차순 7번째 32|
|17|EXEMPT|EXEMPT|도수분포표 명제 검토|①|ㄱㄴ 참, ㄷㄹ 거짓|
|18|EXEMPT|EXEMPT|비율과 전체 도수 연립|(8,11)|B=40×.45−7=11, A=8|
|19|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|히스토그램 큰 순서 누적|30~40 미만|3+7=10, 11번째는 다음 계급|
|20|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|도수분포다각형 읽기|②|계급폭4, 도수합30|
|21|EXEMPT|EXEMPT|상대도수 비교|(0.35,A)|10/25=.4,14/40=.35|
|22|BENEFICIAL / PLAN_PENDING|BENEFICIAL / PLAN_PENDING|환형 부채꼴 둘레|21π/2+8|두 호 합21π/2, 직선합8|
|23|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|원뿔대 겉넓이·부피|210π,312π|옆넓이120π, 밑넓이90π; 부피324π−12π|
|24|EXEMPT|BENEFICIAL / PLAN_PENDING|상대도수 합과 인원 복원|48,90|80×.6=48; 18/.2=90|

## 보기 추가 검토
q15: 31/7은 x 누락, 31/6은 알려진 자료 평균, 39/7은 x=8 오판, 37/6은 개수 오류. q18: (1,18)은 두 계급 합을 B로 오판, (12,7)은 알려진 도수를 B로 사용, (12,11)은 4명 누락, (15,11)은 7명 누락. q3 복합식은 공식 수치 파서 범위 밖이므로 직접 비교: 모두 공통 −4π, 상수 4,8,12,16,24 오름차순. q7/q8/q14/q16 일부 오답은 실제 오개념 경로 재설계 필요. 모든 오답 의미 경로 승인으로 간주 금지.

## 차단 사항
필독 전체 문서 완독, 원본 24문항 변형 대응과 의미/난이도 독립 비교, UID·sourceQid·variationType 정본 확인, 정식 4-slot 결속 및 검증, 나머지 B축 plan 작성 및 모든 공식 lint 필요. 완성 0/4. Draft 전용.
