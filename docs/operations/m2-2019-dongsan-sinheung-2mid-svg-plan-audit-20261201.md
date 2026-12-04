# 2019 동산중·신흥중 중2 2학기 중간 유사 SVG PLAN_ONLY — 2026-12-01

## 범위·충돌 사전조사

- 공식 지침 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/typebank-figure-plan-execution.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`와 **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`를 읽고 적용하였다.
- 대상 원본은 `archive/exams/similar/middle/m2/2mid/19_동산중_2학기_중간_중2_유사.js` (기준 blob `f85efef4fd48f15ea4d3ac3f184e5fc30f60de83`) 및 `19_신흥중_2학기_중간_중2_유사.js` (기준 blob `a688ba2a9bfe87123734ec50a11d7f410e87e74a`)이다. 읽기 전용으로 확인했으며 수정하지 않았다.
- 최초 조사 main `510483690e3f0194b884cb88fa93e6d77b0fabbf`; 직전 PR #3976 병합 확인. 열린 PR 189개를 수집, 그중 188개 변경 경로 총 4,005개(고유 3,822개)를 확인해 대상 시험지 JS·자산·공식 production plan·감사서와 직접 교차하는 경로 **0개**. **#956**의 변경 파일 목록 조회는 GitHub API **422**로 재현되어 **EVIDENCE_DEBT**로 유지: 해당 PR의 파일 충돌이 없다고 추정하지 않는다.
- 두 대상과 같은 stem의 공식 production plan 폴더 및 이전 `VISUAL_AUDIT.md`는 없었다. 별도 레거시 `_plans`와 기존 문제 SVG를 보존한다. **Draft #3964**, 다른 시험지의 기존 OPEN(2019 신흥중 2기말 q09, 2019 연향중 2기말 q20, 2020 신흥중 2기말 q05·q24)도 수정·종결하지 않는다.

## 독립 P/S 전수 감사 및 정적 패리티

| 시험지 | 문항 | P 축 | P 판정 | S 축 | S 판정 | 기존 문제 SVG |
| --- | ---: | ---: | --- | ---: | --- | ---: |
| 2019 동산중 중2 2중간 유사 | 25 | 25 | KEEP 19 / EXEMPT 5 / BLOCKED_CONTENT 1 | 25 | PLAN 2 / EXEMPT 22 / BLOCKED_CONTENT 1 | 20 |
| 2019 신흥중 중2 2중간 유사 | 23 | 23 | KEEP 21 / EXEMPT 2 | 23 | PLAN 2 / EXEMPT 21 | 21 |
| **합계** | **48** | **48** | **KEEP 40 / EXEMPT 7 / BLOCKED_CONTENT 1** | **48** | **PLAN 4 / EXEMPT 43 / BLOCKED_CONTENT 1** | **41** |

- 문항별 독립 조건·정답·풀이 검산은 각 공식 폴더의 `VISUAL_AUDIT.md`에 **q01부터 최종 문항까지 각각 한 행**으로 기록했다. 수학 판정은 기존 정답 신뢰만으로 종결하지 않았다.
- 기존 문제 SVG **41/41** 경로 실재·XML 파싱·`title`/`desc`·`role=img` 통과; 시험지 원문의 도형·표식과 정적 의미를 대조했다. 원본 JS `node --check` **2/2** 통과. 기존 SVG 파일 **수정 0**, 실제 픽셀/렌더 시각 패리티는 **NOT_RUN**.
- **신규 내용 문제 — 동산 q06 `BLOCKED_CONTENT` (P/S 각 1축)**: 직각삼각형 RHS 합동 조건상 `∠CAD=∠EAD=30°`인데, `DC=3`, `AC=5`로 `tan∠CAD=3/5 ≠ tan30°=1/√3`. 실현 불가능한 원문 조건이며 정답·해설의 적법한 도형 근거가 없다. 이번 범위에서 JS·문제 SVG·정답을 수정하지 않고 내용 수정 OPEN으로 인계한다.
- **경계 기록 — 신흥 q03**: '선분 AD 위 P'에 양 끝점을 허용하면 일부 각/삼각형이 정의되지 않는다. 내부점 의도에서 정답 ④. **동산 q19**: 마름모·정사각형 특수형에서 각 이등분선의 교점이 겹쳐 EFGH가 퇴화한다. '사각형을 이룬다'의 비퇴화 전제 명시 검토. 두 건 모두 원문 보존.

## 신규 공식 solution plan 4개

| 시험지 | qid | 도형·새 해설 정보 | 독립 수학 점검 |
| --- | --- | --- | --- |
| 동산 | q17 | 직사각형 대각선·각이등분선·수선발 H와 거리, △AEC 넓이 | AB=12, BC=9, EH=BE=4, 넓이 30 |
| 동산 | q25 | 사다리꼴에서 AE∥CD·AE=CD, 수선발 G, 합동·넓이 보조 영역 | △AEF≡△DCF, BD=9, AG=6, 넓이 27 |
| 신흥 | q14 | 평행사변형 E중점, CF⊥BE 수선발 F, 연장점 G, 외심 거리 | DG=DC=DF=6, F 직각 성립 |
| 신흥 | q18 | 대응 각·변을 표시한 분리 3:4:5 닮음 삼각형 | 9:12:15 → 3:4:5, 둘레 12 |

- 네 plan 모두 `construction-spike-v1` / `PLANE_FIGURE_v1`; 출처 문자열은 해당 JS의 **연속된 원문 부분 문자열**, `sourceQuote` 길이 각각 **35·28·22·34자**(허용 12–40자), 조건 **21/21**에 실제 모델/표식 경로를 `mappedTo`로 지정, `newVisualInformation` **2개씩 8개**. 독립 대수·좌표·합동·피타고라스·넓이 계산을 유리수 좌표로 확인했다.
- 공식 `plan-lint.cjs --shallow` **4 OK / 0 FAIL / 0 SKIP**; 공식 `plan-lint.cjs` 전체 검사 **4 OK / 0 FAIL / 0 SKIP**. 기존 엔진 소스는 수정하지 않았다. 임시 검사 미러에 기존 모듈, 잠금 파일에 고정된 폰트(sha256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`)와 npm 의존성만 마련했다.
- 관련 공식 Node 테스트 `author-guide.test.mjs`, `author-guide-coverage.test.mjs`, `plan-lint-notes.test.mjs`: **총 19 / PASS 18 / FAIL 0 / 환경 조건에 따른 SKIP 1**. 그 1개는 별도 Python 의존성 경로 `.tmp/apmath-visual-engine/dependencies/python`이 미설치된 기존 테스트의 명시적 `NOT_RUN`이며 본 4개 plan의 공식 full lint는 정상 통과했다.
- 이번에 요구되는 도형은 공식 엔진이 표현·검증했다. 현재 식별된 **ENGINE_CAPABILITY_PENDING 0건**. 만약 후속 문항에서 지원 불가 기능이 드러나면 실행 우회·엔진 변경 없이 요구 형상, 미지원 근거, 차단 범위를 `ENGINE_CAPABILITY_PENDING`으로 별도 명세할 것.

## 변경 제한·진행 요건

- 신규 파일은 **공식 `VISUAL_AUDIT.md` 2개, 해설 `*.plan.json` 4개, 운영 감사서 1개 = 총 7개**. 기존 JS, SVG, 타 plan, 레거시 자산, 다른 PR·Draft의 파일은 수정하지 않는다.
- `NOT_RUN`: 엔진 개발·수정, 실제 렌더·복구, PNG/SVG 생성, JS 이미지 연결, 학생 화면·모바일·A4·인쇄·배포 검증, 픽셀 시각 패리티. 이번 full lint는 도형 정적 모델·라벨의 공식 검증이지 이미지 산출·배포 검증이 아니다.
- 변경 경로의 독점성, `git diff --check`, shallow/full lint, 관련 테스트, 새 파일만의 PR을 확인한 뒤 병합 가능. 병합 뒤 **새 파일별 원격 main Git blob SHA 7/7**와 로컬 `git hash-object` 비교 필수. #956 변경 파일 미확인 예외는 추적을 유지한다.

## 다음 사이클 후보 및 인계

1. `archive/exams/similar/middle/m2/2mid/19_연향중_2학기_중간_중2_유사.js` — 기준 blob `4ef80beb5125e0721fc25b90b59a830aa240afb9`; 24문항, P SVG 20개.
2. `archive/exams/similar/middle/m2/2mid/19_이수중_2학기_중간_중2_유사.js` — 기준 blob `7cdbaa46211b21d3ecfc755fab7b7cd5e69d09ea`; 25문항, P SVG 22개.

잠정 합계 49문항·98 P/S축·기존 P SVG 42개. 188개 조회 성공 PR의 직접 경로 교차는 0개였지만, **다음 사이클에 최신 main·열린 PR·감사·production plan을 재조회하고 #956 예외를 다시 기록**할 것. 같은 PLAN_ONLY 경계 및 기존 내용 OPEN·Draft #3964의 보존을 유지한다.
