# 2019 연향중·이수중 중2 2학기 중간 유사 SVG PLAN_ONLY — 2026-12-01

## 최신 기준·선행 조사·권한 경계

- `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/common.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md` 및 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 capability별 계약을 읽고 적용하였다. 공식 작업은 `archive/tools/geometry-equation/production/plans/<시험지 stem>/`의 JSON·`VISUAL_AUDIT.md`와 이 감사서 작성뿐이다.
- 조사 시작 `main`은 `0afaa262a030e65f7f652aaeb446c714465d7b2d`, 변경 직전 최신 `main`은 **`63e979560144a38e86ae62e52d110eb738a91708`**. 중간에 병합된 #3990은 등록 카탈로그 파일 3개만 바꾸었고 대상 경로와 무관하며, 작업 브랜치는 최신 `main`으로 fast-forward했다. 직전 동산·신흥 2중간 유사 PR **#3980 병합 및 신규 7파일 원격 blob SHA 7/7 일치**는 선행 근거로만 사용하고 기존 자산을 재작성하지 않는다.
- 원본(읽기 전용) JS: `archive/exams/similar/middle/m2/2mid/19_연향중_2학기_중간_중2_유사.js` (blob `4ef80beb5125e0721fc25b90b59a830aa240afb9`)와 `19_이수중_2학기_중간_중2_유사.js` (blob `7cdbaa46211b21d3ecfc755fab7b7cd5e69d09ea`). 각각 24, 25문항이다. 둘 모두 시작 당시 같은 stem의 **공식 production plan·감사서 없음**; `archive/exams/.../_plans/`의 기존 레거시 계획과 4-slot 메타는 다른 제도이므로 덮지 않는다.
- GitHub 열린 PR **189개** 재조회, 이 중 **188개** 변경 파일 목록 조회 성공: **4,005경로 / 고유 3,823경로**, 두 JS·기존 SVG·해당 공식 plan 폴더·이번 운영 감사서와 **직접 경로 교차 0**. **#956** 변경 파일 목록 조회는 재차 GitHub API **422** (`diff is taking too long to generate`)여서 파일 무충돌을 단정할 수 없고 `EVIDENCE_DEBT`로 유지한다. 새로 열린 #3991은 `archive/tools/past-exam-pipeline/lib/portable-package.mjs`만 변경한다.
- **Draft #3964**는 최신 조회에서 계속 `OPEN`·`draft=true`, head `935d21557e89efe2bc7ffce65e6ab1bb0b5d2063`; 기존 **동산 2중간 q06 `BLOCKED_CONTENT`**, 다른 시험지의 **2019 신흥 2기말 q09, 2019 연향 2기말 q20, 2020 신흥 2기말 q05·q24 OPEN**을 그대로 유지한다. 해당 PR·문항·정답·해설·파일을 편집·종결·가로채지 않았다.

## 49문항 / 98개 독립 P·S축 전수 감사

| 시험지 | 문항 | P축 독립 판정 | S축 독립 판정 | 기존 P SVG | 신규 공식 plan |
| --- | ---: | --- | --- | ---: | ---: |
| 2019 연향중 2중간 유사 | 24 | KEEP 20 · PLAN 2 · EXEMPT 2 | PLAN 2 · EXEMPT 22 | 20 | P 2 · S 2 |
| 2019 이수중 2중간 유사 | 25 | KEEP 22 · PLAN 2 · EXEMPT 1 | PLAN 3 · EXEMPT 22 | 22 | P 2 · S 3 |
| **합계** | **49** | **KEEP 42 · PLAN 4 · EXEMPT 3** | **PLAN 5 · EXEMPT 44** | **42** | **9** |

- P와 S는 동일 문항이어도 별도 판단했다. 문제별 발문·보기·정답·풀이를 독립 수학 검산하고 **49개 행**을 두 `VISUAL_AUDIT.md`에 남겼다. `BLOCKED` 또는 현재 식별된 `ENGINE_CAPABILITY_PENDING` 축은 0이다.
- 기존 42개 문제 SVG 모두 현행 JS 이미지 경로 존재, XML 정적 파싱, `role="img"`, `title`·`desc`의 내용, `aria-labelledby`의 각 ID 매핑을 확인해 **42/42 PASS**. 원문 도형 조건과 정적 의미를 대조했고 `node --check` JS **2/2 PASS**. 기존 SVG 파일을 수정하지 않았다. 이것은 실제 이미지 렌더·학생 화면·화소 패리티 검사가 아니다.
- **이수 q23 내용 정밀도 OPEN:** 문제의 “면 BFGC와 닮은 면을 모두”라는 문구에는 원래 입체의 맞은편 `AEHD`도 포함되지만 원본 `answer`는 이를 “포함 가능”으로 표현한다. 채점용 완전성의 모호성이므로 원본 답을 바꾸지 않았다. 신규 P는 문제에 나온 면 `BFGC`만 강조해 정답을 미리 표시하지 않는다. 독립 산술상 닮음비 2:3, x=9, y=12, 합 21은 일치한다.

## 새 production plan 9개와 도형 검산

| 시험지 | 축 | 파일 | 새 시각 정보 · 좌표 및 수학 독립 검산 |
| --- | --- | --- | --- |
| 연향 | q16-S | `q16-solution.plan.json` | 높이 CD와 양쪽 직각, DB=16 표시. CD²=4×16=64, AB=20, ∠ACB=90° 내적 0 |
| 연향 | q18-P | `q18-problem.plan.json` | 평행선 AB·CD·EF, 두 교차선 A-O-C-E/B-O-D-F, 주어진 AO6·OC2·CE6·CD3만. x9·y12는 표시하지 않음 |
| 연향 | q20-P | `q20-problem.plan.json` | A-G/H 변의 B,C 중점과 B-F/G 변의 D,E 중점, DE3. △BFG:△CGH=1:3, BC9는 표시하지 않음 |
| 연향 | q21-S | `q21-solution.plan.json` | RHA 합동·세 직각·BE7·EC4 표시. EA·ED 내적 0, 빗변 제곱 각각 65, BC11 |
| 이수 | q04-S | `q04-solution.plan.json` | 각이등분선에서 AC로 내린 DH 수선과 부분 넓이 24·30. H=(36/5,12/5), DH4, DH⊥AC, 총 54 |
| 이수 | q12-S | `q12-solution.plan.json` | 평행사변형의 P-O-Q 직선과 합동 △OBQ12, 기존 △ODP12·△OCQ20. △OBC32, 전체 128 |
| 이수 | q22-S | `q22-solution.plan.json` | AE·BF의 두 각이등분 호 묶음과 O의 직각. AD=2AB, EC=CD=DF=AB, AE⊥BF |
| 이수 | q23-P | `q23-problem.plan.json` | 두 닮은 직육면체와 첫 BFGC 면만 강조, 첫 모서리 4·6·8 및 둘째 6·x·y; 계산 결과는 숨김 |
| 이수 | q24-P | `q24-problem.plan.json` | AB∥CD·AE∥BC, E∈BD의 비직각 배치와 주어진 AB8·CD12·AE10; 구하는 BC15는 숨김 |

- capability: **`construction-spike-v1` / `PLANE_FIGURE_v1` 8개**, **`solid-figure-v1` 1개**. 실제 입력 모델 좌표·선분·표식을 읽어 8개 평면 계획의 길이, 수선·평행·중점·내적·넓이 불변식과 1개 입체의 세 변 길이 비를 별도 계산으로 **9/9 PASS**. 각 P축의 미지 답은 시각 요소로 선공개하지 않는다.
- `sourceQuote`: 해당 원본 JS의 **연속 부분 문자열 9/9**, 길이 **연향 29·40·31·30자, 이수 34·32·32·19·33자**로 모두 12–40자 계약 내. `sourceConditions[*].mappedTo` **49/49** 실제 존재하는 각 plan의 도형/표식 경로를 지시. `newVisualInformation` **9/9개 plan에 각각 2항목, 총 18항목**, 실제 display 요소·라벨·영역에 매핑한다.

## 공식 검증·NOT_RUN 경계

| 검증 | 결과 | 범위 |
| --- | --- | --- |
| 공식 `plan-lint.cjs --shallow` | **9 OK / 0 FAIL / 0 SKIP** | 신규 계획 9개 |
| 공식 `plan-lint.cjs` full | **9 OK / 0 FAIL / 0 SKIP** | 신규 계획 9개; 잠금된 NotoSansKR 폰트 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 및 고정 npm 모듈을 **무시되는 임시 의존성 디렉터리**에만 마련 |
| `author-guide.test.mjs`, `author-guide-coverage.test.mjs`, `plan-lint-notes.test.mjs` | **총 19 / PASS 18 / FAIL 0 / SKIP 1** | 단일 SKIP은 기존 예제 검사용 별도 Python 의존성 경로 `.tmp/apmath-visual-engine/dependencies/python` 미설치. 해당 테스트의 `NOT_RUN`이지 신규 9 plan의 full lint 오류가 아님 |
| 원본 JS 구문·기존 SVG 정적 구조·새 plan 기하 제약 | **2/2 · 42/42 · 9/9 PASS** | 이미지 렌더 없이 읽기 전용 검증 |

- 현재 지원 불가 신규 표식은 확인되지 않아 **`ENGINE_CAPABILITY_PENDING 0`**. 후속 작업에서 미지원이 발견되면 요구되는 기하 도형·표식, 공식 validation 오류, 영향을 받는 P/S축을 그 상태명으로 명세하고 엔진 수정 없이 중지할 것.
- **`NOT_RUN`**: 엔진 개발·수정, 도형 렌더·복구, PNG/SVG 생성, JS 이미지 연결, 학생 화면, 모바일, A4, 인쇄, 배포/프로덕션, 브라우저·픽셀 시각 패리티. lint는 정적 plan 검증이며 실제 렌더·배포가 아니다. 원본 JS·기존 SVG·기존 레거시 `_plans`·타 PR·다른 작업 파일 변경 0.
- 이번 제출 범위는 신규 공식 JSON **9개** + `VISUAL_AUDIT.md` **2개** + 이 운영 감사서 **1개**, **신규 파일 12개**만. 병합 전에 실제 변경 경로 12개·`git diff --check`·latest main 재확인. 병합 후 원격 `main`의 신규 각 파일 blob SHA를 로컬 `git hash-object`와 **12/12** 대조한다. 실패 시 병합·SHA 동치를 허위 보고하지 않는다.

## 다음 사이클 잠정 후보·인계

1. `archive/exams/similar/middle/m2/2mid/20_금당중_2학기_중간_중2_유사.js` — 24문항, 현행 P SVG 21개.
2. `archive/exams/similar/middle/m2/2mid/20_왕의중_2학기_중간_중2_유사.js` — 24문항, 현행 P SVG 9개.

합계 잠정 **48문항 / 96개 P·S축 / 기존 문제 SVG 30개**. 최신 조회 시 이 두 정확한 stem의 공식 production plan 폴더가 없고 조회 성공 OPEN PR의 파일명 직접 교차가 0이었다. 다음 사이클 **시작 때 다시** 최신 `main`, 모든 OPEN PR 변경 경로, 선행 감사·공식 plan, 원본 blob·이미지를 대조해 중복·충돌 시 다른 적격 두 시험지로 대체한다. #956의 `EVIDENCE_DEBT`, 동산 q06 및 이수 q23 내용 OPEN, #3964 Draft, 타 기존 OPEN을 그대로 이관한다.
