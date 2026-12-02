# 고1 기출 SVG production PLAN_ONLY — 2019 금당고·매산고 1학기 기말 (2026-11-30)

> **재개 검증(2026-11-30):** 이 문서 아래의 `NOT_RUN` 및 `PENDING`은 환경 연결 중단 시점의 초안 스냅숏이다. 복구 작업트리에서 금당고 q10 공식 shallow/full `plan-lint` 1/1씩 PASS, 원문 17자·6/6 `mappedTo`·닫힌 1/열린 4와 정수점 1·2·3의 수학적 정적 패리티 PASS, Git `diff --check` 및 staged diff 검사 PASS. 최신 `main=e8d4f23b123c7f9e5be83ca14d1e276904181d15`, 열린 PR 167건의 실제 변경 경로 3,974개(#956 파일 API 빈 목록은 compare API 133경로로 복원) 중 #3875 외 동일한 네 경로/후속 두 시험지 충돌 없음. 실제 SVG/PNG/학생 화면/PC/390px/A4는 계속 `NOT_RUN (PLAN_ONLY)`. PR 병합·원격 파일별 SHA 결과는 병합 후 따로 대조한다.

## 범위와 최신 원격 선정

- 직전 완료 PR #3869(2020 효천고·2019 강남여고)을 반복하지 않는다. 새 범위는 `archive/exams/original/high/h1/1final/19_금당고_1학기_기말_고1_기출.js`(22문항, Git blob `fb483f0b31d3fd8e497eb2ff444163f555c53696`)와 `19_매산고_1학기_기말_고1_기출.js`(20문항, blob `d40f3460eb92410ca4fb49f7279d682e6db84d57`) **정확히 두 건**.
- 기준 최신 `main=72cd4dcaa0e7d4c817b689b530f4a9b84678b5ca` (조회 시점). 열린 PR **164건**의 제목/본문과 실제 변경 경로 **164/164건 3,963개(고유 3,787)**를 조회; 두 정확한 JS·자산·공식 plan·이 감사 문서의 직접 변경 경로 충돌 **0**. PR #956은 일반 파일 API 422를 숨기지 않고 base `053329c40948e8d18a4c0121bf4c7d9be6ef7c3b` ↔ head `2464f200c8dedba00918f254206b876df9c7d07c` 비교 API로 133개 경로를 복원했다.
- 두 시험지의 현재 공식 `production/plans/<exact-stem>` 폴더는 404(없음), 완료 운영 감사의 정확한 2019 시험지명 일치도 없다. 과거 `h1-geumdang-maesan-1final` 감사는 **2023 금당고·매산고** 대상이므로 기완료로 혼동하지 않았다. Windows 로컬 큐 사용 없음.
- 실제 원격 판본 조회한 지침: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review,typebank-figure-plan-execution}.md`, `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` 중 현행 수직선 계약. 매산고 레거시 JS의 `standardCourse` 값은 명시되지 않았으며 추정치로 채우지 않았다.

## P/S 84개 독립 축과 기존 그림

| 시험지 | 문항·P/S축 | 문제 그림(P) | 해설 SVG(S) | 새 해설 plan(S) | 추가 그림 없이 완결된 축 |
|---|---:|---:|---:|---:|---:|
| 2019 금당고 | 22 / 44 | 0 | 10 | **1(q10)** | 33 |
| 2019 매산고 | 20 / 40 | 4(PNG) | 11 | 0 | 25 |
| **합계** | **42 / 84** | **4** | **21** | **1** | **58** |

- 각 qid별 P/S 판정·수학 검산 42줄은 두 공식 `VISUAL_AUDIT.md`에 기록했다. 원문·보기·정답·해설을 현행 JS에서 직접 읽고 독립 계산값을 적었다. 특이점 금당고 q22: 제곱 전 동등성으로 가짜 해 2개 제외; 실제 두 해 약 4.8710543·68.4629318, 곱 약 333.4866554. 매산고 q16·17·18·20은 각각 좌표 비·접선 길이·현 길이·사영 최댓값을 직접 다시 계산했다.
- 현행 연결 SVG 21/21 원격 파일 존재 및 태그 구조 균형. **금당고 구형 SVG 6건(q06,13,14,19,21,22)은 `role=img`만 있고 `title`·`desc` 누락**; 이 메타 누락이 기존 자료 교체 허가는 아니다. SVG 화면 렌더/글꼴·가림/클리핑은 검사하지 않았으므로 실물 PASS가 아니다.
- 매산고 `content` 인라인 PNG q16,17,18,20의 실제 바이트/그림을 열어 각 원문 조건(평행·등길이 / 음의 근·접선 / 두 수선과 현 / 원·지름·아래쪽 교점)을 눈으로 대조했다. 금당고에는 인라인 PNG·문제 이미지가 없다. 기존 JS·PNG·SVG·엔진 변경 0.

## 신규 공식 plan q10 해설과 계약

- `archive/tools/geometry-equation/production/plans/19_금당고_1학기_기말_고1_기출/q10-solution.plan.json`: 현행 공식 `number-line-figure-v1`; 두 SET `x≥1`(CLOSED) 및 `x<7−a`(OPEN), 엔진 RESULT `integerPoints:true`. 허용 범위 `3≤a<4` 중 **a=3 예시**에서 교집합 `[1,4)`, 정수 `{1,2,3}`. 발문/문제 측에 정답 범위를 미리 그리지 않고 **S 전용**이다.
- `sourceConditions` 3개, `mappedTo` 6개의 실제 JSON 객체 필드 존재 **정적 확인**; `newVisualInformation` 2개의 대응은 열린/닫힌 경계와 결과 정수점이다. 독립 산술적 패리티 `[1,4)∩ℤ={1,2,3}` 확인. 현행 수직선 capability는 최상위 `sourceQuote`를 받지 않으므로 JSON에 넣지 않았다. 원문 연속 인용 `만족시키는 정수가 $3$개일 때`(17자)는 금당고 `VISUAL_AUDIT.md`에 별도 기록하며, 잘못된 JSON `sourceQuote PASS`로 집계하지 않는다.
- **공식 shallow/full `plan-lint.cjs`는 로컬 실행 환경 연결이 중단되어 NOT_RUN**. JS 인메모리 구문 확인과 `mappedTo` 존재 검사는 공식 lint PASS가 아니다. `git diff --check`·`git diff --cached --check`도 NOT_RUN. 따라서 검증이 회복되기 전에는 정상 병합·원격 blob 대조를 완료로 보고하지 않는다.

## PLAN_ONLY 및 실행 차단

| 게이트 | 상태 |
|---|---|
| 최신 main·열린 PR 164건 실제 파일 충돌 검사 | 완료, 직접 충돌 0 |
| 정확히 두 시험지·42문항·84개 P/S축 기록 | 감사 문서 작성 |
| 기존 문제 PNG 4건 실물 열람 | 4/4 확인 |
| 기존 해설 SVG 21건 구조 검사 | 21/21 태그 균형, SVG title/desc 누락 6건 분리 |
| q10 JSON 수학·mappedTo 정적 확인 | 1/1 사례, 3조건·6경로 |
| 공식 shallow/full lint, git diff 검사 | **NOT_RUN — 실행 환경 연결 해제** |
| 신규 SVG·PNG 렌더, Chromium, 학생 PC/390px, A4, 픽셀 패리티, JS 연결/배포 | **NOT_RUN — 사용자 PLAN_ONLY 고정** |
| PR 정상 병합·main 원격 파일별 blob SHA | **PENDING — 공식 lint/변경 검사가 먼저 필요** |

- 처음 `/workspace` 디스크 여유가 약 1MB여서 저장소 얕은 복제에 실패했다. `/tmp` treeless fetch는 성공했으나 필요한 파일 checkout 중 실행 환경 연결이 끊겼다. 기존 사용자 작업 파일·Windows 큐·JS/자산·엔진은 손대지 않았다. GitHub API 읽기와 신설 작업 브랜치의 문서 저장만 수행하는 단계다.
- 작업 브랜치 `codex/h1-19-geumdang-maesan-planonly-20261130-wip`에 4파일을 실제 저장했고, **draft PR #3875**를 생성했다. 브랜치 원격 readback 4/4 바이트 일치, 파일별 Git blob SHA: 금당고 q10 plan `becf1a06f3444829cbaf78b26a52c1fd2d027ab6`, 금당고 VISUAL_AUDIT `11ec8e4e94cb7287f1f77ecf11439eb2c361f696`, 매산고 VISUAL_AUDIT `3c09ac7ecf736eea7d4e97948dc191276f226da4`, 이 운영 감사서의 이전 초안 `197838fdf3486aa641b86dcf4907368897e3b52e`. 마지막 문서는 아래 PR 상태 추가 기록으로 blob 값이 다시 바뀐다. **이는 branch 검증이고 main blob 검증이 아니다.**
- PR 작성 시 base main은 `4b38feceecf7b5885680d2592e5ee058c3b3b548`로 갱신되어 있었다. 착수 SHA `72cd4d...`에서의 원격 변경 2개는 2020 신흥중 중3 유사 plan 및 운영 감사서이며, 이번 정확한 4개 파일과 경로가 겹치지 않았다.
- 본 기록은 미완료 게이트를 숨기지 않는 **검증 중 초안**이다. 정상 병합하기 전 실행 환경 회복 후 원본 repo 워크트리에서 공식 lint shallow/full, source/mappedTo/패리티, diff 2종, PR 변경 경로 재검사를 실행하고, 보호 규칙 준수 병합 후 네 신규 파일 각각의 원격 blob SHA를 다시 확인한다.

## 다음 사이클 후보 (이번 제작 범위 밖)

1. `archive/exams/original/high/h1/1final/19_순천고_1학기_기말_고1_기출.js` — 21문항, `standardCourse=수학(상)`, 기존 공식 exact-stem folder 없음, 현시점 열린 PR 경로 충돌 0.
2. `archive/exams/original/high/h1/1final/19_팔마고_1학기_기말_고1_기출.js` — qid 21개, `String.raw` 발문·`standardCourse` 항목 21개, 기존 공식 exact-stem folder 없음, 현시점 열린 PR 경로 충돌 0.

※ `19_매산여고_1학기_기말_고1_기출`은 이미 공식 plan 4개가 존재해 다음 간편 후보에서 일단 제외했다. 두 후보 모두 **다음 착수 때 최신 main·PR·완료 감사 재검증 필수**이며 이번에 감사·제작하지 않았다.
