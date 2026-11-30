# 고2 유사 PLAN_ONLY — 2019 강남여고·순천여고 1학기 중간 수학Ⅰ (Draft 보완, 2026-12-01)

> **DRAFT / ENV_BLOCKED.** 이 문서는 기존 2021 효천고·강남여고 WIP를 대체·완료·복구한 것이 아니다. 공식 shallow/full lint, 이번 변경의 공식 Node 비렌더 테스트와 실제 SVG 렌더를 실행하지 못했으며 PR 병합 금지.

## 재개 불가 사유 및 범위 선정

- 직전 WIP 로컬 브랜치 `plan/h2-2021-hyocheon-gangnam-sourcequote-20261201`, 커밋 `187664c8e02873fb3b4b71792d36e54eb7c41b4c`은 현재 허용 실행 환경에 체크아웃이 없고 원격 브랜치 검색 결과 없으며 원격 커밋 조회는 HTTP 422였다. 거절·취소된 파일 복원 경로를 재시도하거나 우회하지 않았다. 그 WIP의 51문항/102축, plan 14개, 비렌더 7/7 PASS는 직전 **보고 이력**이지 이번 실행의 재검증 결과가 아니다.
- 최신 확인 원격 `main`: `fe0c011b062dd4cbcf98342b8ae0886a180f73a1`. 같은 원격의 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `typebank-figure-plan-execution.md`, `common.md`, `outcome-method-review.md`, `git-evidence.md` 및 **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 sourceQuote(발문/해설 12~40자)·현행 capability 계약을 확인했다.
- 열린 PR **189개** 중 실제 변경 경로 **188개 PR** 조회; `#956`은 GitHub 422 `diff not_available`이므로 `EVIDENCE_DEBT / OPEN`이며 완전 무충돌이라고 주장하지 않는다. `2019 금당고`는 `#3849`, `2019 매산고`는 `#3855`가 해당 유사 JS를 수정하여 제외했다. 본 두 시험지와 확인된 경로의 **직접 충돌 0**.
- 선정: `archive/exams/similar/high/h2/1mid/19_강남여고_1학기_중간_고2_수학I_유사.js` (30문항, blob `5396446cdc090cc58909663dd3c5226fcd793f76`), `19_순천여고_1학기_중간_고2_수학I_유사.js` (22문항, blob `e12a0ffe141a4a564b5235c28239b757dd3103f6`). 정확한 공식 stem 폴더만 보완하고 레거시 `_plans`는 보존했다.

## 기존 전 문항 P/S 감사의 계승 범위

기존 `VISUAL_AUDIT.md` 두 파일에는 **강남여고 30문항·60축 (REQUIRED 4, BENEFICIAL 7, EXEMPT 49)**, **순천여고 22문항·44축 (REQUIRED 2, BENEFICIAL 14, EXEMPT 28)**의 문항별 독립 P/S 판정·근거와 수학 풀이가 기록되어 있다. 합계 **52문항·104축**, REQUIRED 6 / BENEFICIAL 21 / EXEMPT 77. 이번 원격 Draft는 그 판정과 원문 JS를 읽고 **기존 실행형 plan 21개만 출처·필드 결속 보완**했다. 신규 52문항 전체의 독립 수학 검산을 이번 환경에서 완전 재실행한 것으로 표시하지 않는다.

- 강남여고 `q15 CONTENT_CONFLICT_SOURCE` (사인 극값 위치 모순), `q26 CONTENT_CONFLICT_SOURCE` (호 인덱스·각식 방향 오류) 유지.
- 강남여고 `q14` 정확한 `log₃4` 교점 및 `q20` 결합된 두 삼각함수 패널은 `ENGINE_CAPABILITY_PENDING`; 순천여고 `q11-S` 주기함수·로그의 다중 교점도 `ENGINE_CAPABILITY_PENDING`.
- 두 시험지의 이미 존재하는 실제 SVG/PNG·JS `image`·`solutionImage`, 메타·4-slot, 다른 Draft·OPEN은 변경하지 않았다.
- 수치 표본 확인(임의 대표값/기존 풀이와 독립 산술): 강남 q07 이동 (p,q)=(5,7), q26 n=4 현 길이 제곱합 14, q28 a=1일 때 비 cos(π/4); 순천여고 q07 지수치환, q08 경계 4·81, q10 정수 6개, q17 차 4π/3, q18 경계합 2π, q19 값 −7, q20 cos(π/6), q21 3-4-5 직각관계, q22 중점 (1+32)/2=33/2을 수치 재검했다. **표본 산술 12/12**, 전 문항 신규 독립 검산은 NOT_RUN.

## 이번 수정 및 정적 검사

- **공식 plan JSON 21개 검토 / 실제 변경 20개**(강남 6, 순천여고 14; 순천여고 q10-S는 현행 계약상 무변경) 중 `sourceQuote` 허용 capability **19개**에 현행 JS `content`의 **정확한 연속 12~40자**를 추가/교체했다. **19/19 PASS**. `number-line-figure-v1` 2개(q10-S·q22-S)는 실제 AUTHOR_GUIDE 1319항에서 최상위 허용 키에 `sourceQuote`가 없으므로 **CAPABILITY_SOURCEQUOTE_EXEMPT 2/2**로 보존한다. 시험지/문항 번호 교차 일치 21/21.
- `sourceConditions`의 `mappedTo`를 정밀화했다. 각 원문 조건 45개에 연결된 68개 경로는 보완된 JSON 내 실제 존재하는 필드/배열 요소로 확인했고 **45조건/68경로 존재 검사 PASS**. 특히 강남 q28-P/S의 허구적 `PRESERVED_ARCHIVE_BANK` 매핑을 `mathPlan.nodes`, `displaySegments`, `displayCircles`, `planeMarks.angles`로 정정했다.
- 모든 plan `newVisualInformation` 실재 21/21 확인. 변경 전후에서 **`sourceQuote`와 `mappedTo`를 제외한 JSON 데이터 구조가 21/21 동일**함을 대조. 실제 그리기 필드 `mathPlan`·`graphPlan`·`numberLine`·`planeMarks`·`display*`는 수정하지 않았으므로 기존 감사에서 검토한 정적 도형 관계를 임의 변경하지 않았다.
- **이번 변경 21/21 JSON.parse PASS**, quote exact 19/19 (number-line 2 exempt), path existence 68/68. 이는 공식 shallow/full lint 및 실제 `DRAWN_FEATURE_PARITY` 결과를 대체하지 않는다.

| 공식 plan | capability | sourceQuote 글자 | 변경한 mappedTo 조건 수 |
|---|---|---:|---:|
| `19_강남여고_1학기_중간_고2_수학I_유사/q07-solution.plan.json` | multi-curve-figure-v1 | 26 | 0 |
| `19_강남여고_1학기_중간_고2_수학I_유사/q08-solution.plan.json` | multi-curve-figure-v1 | 19 | 0 |
| `19_강남여고_1학기_중간_고2_수학I_유사/q26-problem.plan.json` | construction-spike-v1 | 22 | 0 |
| `19_강남여고_1학기_중간_고2_수학I_유사/q26-solution.plan.json` | construction-spike-v1 | 22 | 0 |
| `19_강남여고_1학기_중간_고2_수학I_유사/q28-problem.plan.json` | construction-spike-v1 | 13 | 1 |
| `19_강남여고_1학기_중간_고2_수학I_유사/q28-solution.plan.json` | construction-spike-v1 | 13 | 1 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q07-problem.plan.json` | piecewise-polynomial-spike-v1 | 25 | 2 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q07-solution.plan.json` | exponential-affine-spike-v1 | 25 | 2 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q08-solution.plan.json` | exponential-affine-spike-v1 | 26 | 1 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q09-solution.plan.json` | multi-curve-figure-v1 | 24 | 2 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q10-solution.plan.json` | number-line-figure-v1 | — (계약 비허용) | 0 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q12-problem.plan.json` | construction-spike-v1 | 23 | 2 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q12-solution.plan.json` | construction-spike-v1 | 23 | 2 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q16-solution.plan.json` | trigonometric-spike-v1 | 23 | 1 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q17-problem.plan.json` | trigonometric-spike-v1 | 20 | 1 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q17-solution.plan.json` | trigonometric-spike-v1 | 20 | 1 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q18-solution.plan.json` | trigonometric-spike-v1 | 24 | 0 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q19-solution.plan.json` | construction-spike-v1 | 18 | 2 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q20-solution.plan.json` | trigonometric-spike-v1 | 24 | 1 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q21-solution.plan.json` | construction-spike-v1 | 23 | 1 |
| `19_순천여고_1학기_중간_고2_수학I_유사/q22-solution.plan.json` | number-line-figure-v1 | — (계약 비허용) | 2 |

## 미실행 검사와 병합 제한

| 검사 | 이번 상태 | 다음 작업 |
|---|---|---|
| 공식 `ops/claude-batch/plan-lint.cjs` shallow/full | **ENV_BLOCKED / NOT_RUN** | 허용된 저장소 작업용 체크아웃에서 현행 AUTHOR_GUIDE와 입력 연결 후 21개 전수 실행 |
| 관련 Node 비렌더 테스트 | **ENV_BLOCKED / NOT_RUN** | 대상 capability 테스트·정적 계약 테스트 실행 |
| 정적 DRAWN_FEATURE_PARITY (그리는 필드 실체) | **PARTIAL** | 21개 전 문항값·점/선·각·호·영역을 문항별 다시 대조. 이번 변경에선 그리기 필드 불변만 검증 |
| `git diff --check` / `git diff --cached --check` | **NOT_RUN** | 정상 체크아웃에서 실행; 원격 PR 변경 목록·패치는 별도 확인 |
| 공식 엔진 SVG 렌더, SVG/PNG 생성·복구 | **NOT_RUN** (지시상 제외) | 다른 담당 라인 |
| 학생 화면, PC/모바일, A4, 인쇄, 배포 | **NOT_RUN** (지시상 제외) | 후속 단계 |

**이 Draft는 공식 lint 및 남은 검증 전에는 ready 전환/병합 금지.** #956 422 `EVIDENCE_DEBT`를 보존하고 최신 main 및 열린 PR을 병합 전에 다시 조회한다. 보호규칙·접근 승인 취소를 우회하지 않는다.

## 기존 2021 WIP는 별도 인계

2021 효천고·강남여고: `ENGINE_CAPABILITY_PENDING` 10축, `PARTIAL` 3개, 효천고 q19 `CONTENT_CONFLICT_SOURCE`, 효천고 q20-S·q23-S 정적 PARTIAL, 그 밖의 OPEN과 #956 `EVIDENCE_DEBT` 보존. **이 Draft와 파일 경로가 다르며 그 2021 작업을 완료하거나 대체한 것으로 보고하지 않는다.**
