# 2026 동산중 중1 2학기 기말 유사1 — 작업 중 감사

- JS blob: a2c4c9f6226a060062f3f33a016ca5f2c6d8f7e0
- 24문항, 객관식 21/서술형 3, 100점.
- 정본 choice-order-lib.mjs(980ed921abe6172da362bd23584ee1ecfc40fb51), choice-order-check.mjs(f059b7ffce70d616b16a6c3653c099e777d562fa)의 원격 소스를 V8에서 모듈 입출력 연결만 대체하여 실행. target 기존 유지, judge 결함0/종료코드0. 네이티브 Node CLI NOT_RUN.
- 배열 4 5 4 2 1 2 5 4 3 4 1 4 5 5 3 1 1 3 3 2 2; 분포 4/4/4/5/4, 최대 연속2.
- q12 발문/해설 명료화, q15 분수 보기 통일, q18 오답 경로/표 배점 표기 수정. 정답 번호 유지.
- 아래는 기존 해설에 노출된 상태에서 재계산한 검산으로, 엄격한 블라인드 검수는 별도 필요.
- 최종 P/S 48축: REQUIRED 3(P3/S0, 모두 기존 PNG 연결), BENEFICIAL 26(P8/S18), EXEMPT 19(P13/S6). Plan 29(P11/S18), 미작성 0. 기존 PNG 재사용 및 조판용 plan 분리. 렌더 금지.
- 공식 plan-lint shallow/full, 정규 git diff, 렌더, 픽셀 parity NOT_RUN (체크아웃 확보 실패/DNS). SVG 생성 및 main 병합 금지.
- 현행 registry/binding/RPM 원격 재조회: 초기 PT/TPL ACTIVE·부모·바인딩 및 RPM 교육과정 일치 24/24. 의미상 TPL 7건 교체(q6,13,17,20,21,23,24); 최종 키 검사 별도 기록. compact 24행 작성 및 최종 JS blob 결속; 공식 compact 검사와 독립 검수 NOT_RUN.

|문항|P|S|메타 의미 후보|재계산 정답|검산 근거|
|---|---|---|---|---|---|
|1|EXEMPT|EXEMPT|호/중심각 비례|45|비례값 0.2, a=15,b=60|
|2|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|원·현·호·부채꼴·활꼴 정의|⑤|호와 두 반지름은 부채꼴|
|3|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|겹치는 반원·부채꼴, 공통부분과 두 비공통부분의 차|24−4π|반원·부채꼴 각각 8π, 비공통 각각 4π−8, 공통 4π+8|
|4|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|네 원 외접 끈의 직선·호|18|직선 24, 호 6π|
|5|EXEMPT|BENEFICIAL / PLAN_DRAFT|정다면체 면과 꼭짓점 비교|①|정사면체 3면, 정팔면체 4면|
|6|EXEMPT|BENEFICIAL / PLAN_DRAFT|각뿔대 구성요소|②|n=7, 면 n+2=9|
|7|EXEMPT|BENEFICIAL / PLAN_DRAFT|사각뿔 옆면 넓이|12|(256−64)/4=48, 8h/2=48|
|8|EXEMPT|BENEFICIAL / PLAN_DRAFT|회전체 수직·축 포함 단면|10π|20h=200π|
|9|EXEMPT|EXEMPT|구 부피 역산 후 겉넓이|144π|r³=216, r=6|
|10|EXEMPT|BENEFICIAL / PLAN_DRAFT|같은 밑면 원뿔·원기둥 부피비|5|15/(9/3)=5|
|11|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|원기둥과 반구 합성 겉넓이|112π|48π+64π|
|12|EXEMPT|BENEFICIAL / PLAN_DRAFT|굴린 원뿔의 전개도|80π|중심각90°, 모선16, 옆넓이64π|
|13|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|물에 잠긴 구의 부피|7|두 구 72π, 단면36π, 상승2|
|14|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|구 절단 곡면과 평면|144π|108π+2×18π|
|15|EXEMPT|EXEMPT|유일 최빈값 조건과 평균|37/7|x=6, 합37|
|16|EXEMPT|BENEFICIAL / PLAN_DRAFT|줄기잎 순위|32|오름차순 7번째 32|
|17|EXEMPT|EXEMPT|도수분포표 명제 검토|①|ㄱㄴ 참, ㄷㄹ 거짓|
|18|EXEMPT|EXEMPT|비율과 전체 도수 연립|(8,11)|B=40×.45−7=11, A=8|
|19|REQUIRED / KEEP_PNG / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|히스토그램 큰 순서 누적|35~45세 미만|2+6=8, 9번째는 다음 계급|
|20|REQUIRED / KEEP_PNG / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|다각형 누적 도수 판정|②|계급폭10, 40m 미만 도수 6+9+12=27|
|21|EXEMPT|EXEMPT|표의 두 계급 합과 상대도수 비교|(0.35,A)|A=(6+4)/25=.40, B=(8+6)/40=.35|
|22|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|중심각 비와 환형 부채꼴 둘레|21π/2+8|8x=360, 남긴 중심각135°, 두 호 합21π/2, 직선합8|
|23|BENEFICIAL / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|사다리꼴 회전·연장·원뿔대 겉넓이와 부피|210π,312π|큰 원뿔 높이12·모선15, 작은 원뿔 높이4·모선5; 옆넓이120π, 밑넓이90π, 부피324π−12π|
|24|REQUIRED / KEEP_PNG / PLAN_DRAFT|BENEFICIAL / PLAN_DRAFT|상대도수 두 계급 합과 가려진 계급 복원|72,250|200×(.24+.12)=72; 65/(1−.74)=250|

## 이번 보완 및 보기 검토
- q3: 16−8π, 8−4π, 4π−16, 16−4π, 32−4π의 값은 증가순. 배수 오류·삼각형 넓이 누락·차 방향 반전 등을 반영. q7: 3,4,6,8,12의 역산 과정 오류 후보. q14: 135π는 절단면 넓이 일부 누락. q16: 자료49 추가, 작은 순서7번째32와 큰 순서7번째34가 달라짐. q13: 두 구는 바닥에 나란히 배치. q24: B 상대도수 .10,.40,.30,.20으로 정수 도수9,36,27,18 확보. q15·18의 기존 오답 경로 보완 보존.
- 기존 및 신규 정답 번호·값 유지, 21개 객관식 배열 V8 target/judge 결함 0. 복합 수식 크기순은 별도 직접 비교. 전 보기의 의미 경로 독립 검수는 미완료.
- plan 28개 원격 정적 검사: JSON 및 sourceQuote 67/67, mappedTo 86/86 (q16 인용 최종 수정은 직접 대조). q24 동일 끝점 중복 강조 제거. 공식 lint/엔진 실행 아님.
- 원본 JS 24문항 전수 대응 및 난도 숫자 동일: 1/2/3/4/5단계=2/12/5/5/0. 원본 이미지 미대조. q3·19·20·21·22·23·24의 시각 추론/읽기 부담 감소 가능성을 experience-ledger에 기록. q8·23 TPL 표현 범위 한계 기록.

## 차단 사항
공식 native target/judge, shallow/full lint, compact validator, 전체 필독 완독 확인, 원본 이미지 대조 및 엄격한 블라인드 재풀이, 오답 경로/실질 난도 최종 승인 NOT_RUN 또는 미완료. 이번 환경 Node 존재하나 정본 체크아웃 없음; 직전 DNS 실패 기록 보존. 공식 SVG 렌더 및 main 병합 금지. 완성 시험지 0/4, 동산중 완료 전 다음 학교 착수 금지.

## 2026-12-02 후속 검수 (최종 JS 7db276e9cab6eb0afaf4f20fa74d4aba7e43aab7)
- main 확인: 466136e37de43069e90a34a373fe3669bd07daa6. AGENTS 및 실행 프롬프트 원문 확인; AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637의 평면도형/영역/입체/통계 관련 계약 직접 확인. 나머지 지정 필독 전체 완독 확인 미완료. 사용자 지시로 Draft 유지, SVG 생성·main 병합 금지.
- 기존 발문·보기 분리 24문항 재계산 일치. 기존 답안 노출 이력으로 독립 블라인드 승인 아님. 원본 JS 및 해설 대조, PNG q03 fetch_file은 바이너리 UTF-8 디코딩 오류로 실물 미확인.
- q3: 추론 단계 복원 및 질문 목표 변화. 답 ④ 유지, 값 16−4π → 24−4π. 오답은 각각 비공통 한 조각, 삼각형, 비공통 두 조각 합, 비공통 한 조각만 빼는 오류. 수치순 직접 확인. q22: 3x+5x=360으로 중심각을 결정. q23: 직각사다리꼴 회전과 연장선 치수로 두 원뿔 관계를 해석. q22·23 답 유지. P/S plan 6개 및 q11-P 적층 입체의 외측 높이 치수(side) 제거. 신규 축 없음.
- 최종 28 plan 원격 JSON 파싱, sourceQuote 73/73 (12~40자 및 원문/해설 일치), mappedTo 103/103 실제 경로 존재. 이것은 엔진 lint/렌더 PASS가 아니다.
- 최종 공식 choice-order-check.mjs·choice-order-lib.mjs 원격 소스의 V8 I/O 어댑터 실행: target 기존 배열 유지, judge 종료코드0/결함0. native CLI NOT_RUN.
- 4-slot q10/q13 RETIRED 341 제거, q3/4/22/23 의미 보완. 최종 compact blob fddaeccac6a28645f6237261f508e2e5b5ebf084. tests/item-4slot-data.test.cjs a53061b95d147f314d0649d1201579e0d8aa9163의 대상 파일 검사 루프를 원격 자료·V8 I/O 어댑터로 실행: problems0, stale0, openItems0, DRAFT1(evidence branch/commit 없음). 네이티브 전체 테스트와 등록 검증 NOT_RUN. DRAFT 유지.
- RPM resolver 정본 questionUidForSource 경로·ordinal SHA-256 산식 Node 실행 및 원격 ledger와 대조: 유사 UID24/24, 원본 UID24/24 일치. 등록 identity map/Consumer 검증과는 별도.
- q19/20/21/24는 수치 데이터의 텍스트 제공으로 그래프·표 읽기 부담 차이 잔존. 전체 오답 경로 및 실제 난도 승인 미완료. 공식 shallow/full lint 28개 및 native target/judge·compact는 정본 체크아웃 부재로 NOT_RUN. 완성 0/4, 다음 학교 착수 금지.

## 동산중 전용 최종 마감 보완 — 2026-12-02
- 범위: 동산중 중1 기말 유사1만. 다른 학교 작업 제외. Draft #4134 유지, 실제 SVG 생성 및 main 병합 금지.
- 원본 PNG 16/16을 GitHub base64 바이너리로 열어 육안 대조. q01 0fe68d9fb5e63d2319b5993a5cd0898cb48908b8; q02 60b0b1df531c9708684cfedc23ee90a805bb6049; q03 e3dc4b38413fe68033e3b3cc3d06cd2239d8aa3a; q04 8b5c513d948771ba07fa2a9e3fdb2b38d90fee68; q07 046c13b2259dd2ad8b5d4550feab34c596bf7025; q08 d42b6ff61af2267f52816cc8f593d3d220f527b7; q10 85d76f17107bd848f9107cd1dfd009245752e725; q11 c7b3a00b29f0b37133899ebf50fbcef3bbd8ce3e; q12 dc0c244e2ba6536b541c9798b056257efde8819a; q13 913de06b89c6b333c04ba9a9c573e7e48f7243df; q14 8f6bf11956b7549b52fcc867983e69787b6e736f; q19 a939f08f1b227d05dc0941c4854ec11913c89bec; q20 2c07a37014007fa1455f61318055d18be284e598; q22 4c3ac7f18e28c1a5389978255d899888e3302df7; q23 01731215b4cd1e0b67c7a4bf0a68a6886b539893; q24 1b1e679d0bcd59593c4ef19b5ce17d6d224cc001.
- q19 원본 PNG 재사용, 큰 순서 9번째로 방향·경계 변경. q20 원본 PNG 재사용, 40m 미만 누적 도수 판정. q21 표 5행으로 대상 두 계급의 도수 합 및 비율 비교 복원. q24 원본 PNG 재사용, 여학생 두 계급 합 및 남학생 가려진 계급 복원(72명,250명). 3개 필수 P 자산이 실제로 존재하고 발문과 맞음; 새 SVG 미생성.
- q19/20 P/S 및 q24-S 기존 plan 5개 수정, q24-P 신규 1개(남학생 마지막 상대도수 null). AUTHOR_GUIDE 20ffcaf22119e78134ba6cd307d3a0351afd8637 §3-11 실제 계약 확인. plan 29/29 JSON, 인용 74/74(12~40자), mappedTo 103/103 경로 일치. 엔진 공식 lint와 렌더는 별개이며 NOT_RUN.
- 최종 JS a2c4c9f6226a060062f3f33a016ca5f2c6d8f7e0, compact 5048d99b2f561963f8b89ab891842a2a64b191b0, ledger fbba9dfded0279c93406aa843e53154510163166. 공식 target/judge 소스 V8 I/O 어댑터 실행 결과 기존 배열 4 5 4 2 1 2 5 4 3 4 1 4 5 5 3 1 1 3 3 2 2 유지, judge 0. 공식 compact 대상 검사 루프 V8: problems0/stale0/open0/DRAFT1. native 실행 아님. 문항24/100점. 기존 원본 유지.
- 현재 로컬 Node v22.16.0/Git 2.47.3 존재하지만 허용된 정본 체크아웃 없음. GitHub CI 기존 HEAD 0ba6760e…의 shared-meta job 성공; CI 및 SVG jobs 조회 당시 queued. 최종 HEAD의 native target/judge/compact/표 검사 및 공식 shallow/full lint는 NOT_RUN. 이전 DNS 실패 경로 반복하지 않음.
- 별도 블라인드 검수/등록 승인 및 전체 필독 완독 근거 없음. 위의 실물 대조와 작성자 검산을 독립 승인으로 확대하지 않음. 기존 답안 노출 상태의 동일 세션 검수는 블라인드 아님. q19/20/21/24 시각 해석 복원 완료. 최종 외부 검수 및 실제 공식 실행만 남김. Draft 유지.
