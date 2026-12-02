# 2021 매산고·복성고 고1 2학기 중간 원본 SVG production PLAN_ONLY 감사 — 2026-12-01

## 선정 근거와 범위

- 착수 최신 `origin/main` = `fe0c011b062dd4cbcf98342b8ae0886a180f73a1`. 직전 [#4015](https://github.com/icefoxtail/AP------/pull/4015)는 GitHub에서 `MERGED`, merge SHA도 `fe0c011b062dd4cbcf98342b8ae0886a180f73a1`로 직접 확인했다. 기존 7/7 원격 blob 일치는 사용자 보고이며, #4015의 7개 파일은 다시 작성하지 않았다.
- 실제 JS exact stem 두 개만: `archive/exams/original/high/h1/2mid/21_매산고_2학기_중간_고1_기출.js`(20문항, 수학(하) 20/20), `archive/exams/original/high/h1/2mid/21_복성고_2학기_중간_고1_기출.js`(22문항, 수학(상) 11·수학(하) 11). 두 `window.questionBank`의 id는 1부터 20/22까지 연속이며 `window.examTitle`도 정확한 stem에 일치한다. **복성고의 혼재 과목을 임의로 통일하지 않았다.**
- 두 exact stem의 기존 공식 `archive/tools/geometry-equation/production/plans/<exact stem>/` 및 시험지별 `VISUAL_AUDIT.md`는 착수 main에서 0건. `docs/operations`의 동명 완료 감사도 0건. 다른 연도·1mid·레거시 `_plans`·#1405 4-slot 메타와 혼용하지 않았다.
- 열린 PR **189건**의 번호·제목/본문 확인 범위와 변경 경로를 갱신했다. `github_list_pr_changed_filenames` **188/189 조회 성공**, 전체 파일 경로 항목 **4,008개 / 고유 3,826개**. 이번 두 JS·현행 40개 연결 자산·신규 공식 plan/감사 경로와 **조회 성공한 188개 PR의 직접 변경 경로 중복은 0**. 단 **#956** 파일 조회는 기존과 같은 `GitHub API 422: Sorry, this diff is taking too long to generate`로 **EVIDENCE_DEBT / OPEN**. 이 한 건까지 충돌 없음이라고 확정하지 않는다.
- 직접 확인한 지침: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md`, 체크아웃의 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` 및 `set-diagram-figure-v1`, `composite-panels-v1` 현행 계약. 이번 사용자의 PLAN_ONLY 범위와 충돌하는 일반 렌더·엔진 확장 지시는 실행하지 않았다.

## P/S 독립 전수 감사와 기존 이미지

| 시험지 | 문항·축 | P 기존 PNG | S 기존 SVG | P EXEMPT | S EXEMPT | S BENEFICIAL | S BLOCKED |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2021 매산고 | 20 / 40 | 1 (q12) | 14 | 20 | 17 | 2 (q11,q15) | 1 (q20) |
| 2021 복성고 | 22 / 44 | 4 (q01,q09,q11,q21) | 21 | 22 | 22 | 0 | 0 |
| **총계** | **42 / 84** | **5** | **35** | **42** | **39** | **2** | **1** |

- 각 exact stem의 공식 `VISUAL_AUDIT.md`에 **42개 qid 각각 P 이유·S 이유·정답을 검산한 한 행**을 남겼다. `EXEMPT`는 **추가 plan 불필요**라는 판정으로, 기존 SVG/PNG의 렌더·픽셀 무결성이나 필요성 부정이 아니다. 따라서 **84/84축 감사**와 새 SVG 84개 제작을 혼동하지 않는다.
- JS에 직접 연결된 `image`/`solutionImage`는 **40/40 실제 존재**. 연결 SVG **35/35 XML parse 및 루트 `<title>`·`<desc>` 정적 PASS**. 발문·해설 인라인 `<img>/<svg>/<picture>/<figure>`는 0/0. 본 검사는 원본 PNG 화질과 SVG 속 점·선·한글의 시각적 정확성까지 보증하지 않으며 그 검사는 `NOT_RUN`이다.
- 원문과 해설의 독립 수학 검산은 42/42. 어려운 사례는 다른 방식으로 확인: 매산 q11 순열 6×6후 조건으로 정확히 두 h=(1,3,2),(3,2,1), 비는 둘 다 1; q14 부분집합 2¹⁰ 전체를 열거하여 닫힌 6원소 A 2개; q15 4! 전단사 후보에서 f=(6,4,3,5) 하나; q17 구간별 적분 넓이 6 및 교점 2; q18 가우스기호 j=0..4의 5개 양수 x², 두 부호에서 10근, a=5는 11근; q20 판별식 Dₖ로 n=19,20에서 39근, 인접 n=18,21은 35/43근. 복성 q09 두 접선 거리식 및 제1사분면 분기, q12 열린/닫힌 집합 끝점, q16 두 높이선의 접촉·교점 개수, q18 세 거리 하한 12√5/5 달성, q21 AM-GM 등호, q22 두 대칭 중심 거리10을 따로 계산했다.

## 제작 가능한 새 공식 해설 plan — 2개

| 파일 (production/plans/21_매산고_2학기_중간_고1_기출/ 아래) | capability | 실제 그려지는 결정적 관계 |
|---|---|---|
| `q11-solution.plan.json` | `composite-panels-v1` + 두 `set-diagram-figure-v1` MAPPING 패널 | h=(1,3,2)에서는 1→1, 2→3, 3→2; h=(3,2,1)에서는 1→3, 2→2, 3→1. 양쪽에서 h(1)과 1의 역상이 같다는 화살표를 강조 |
| `q15-solution.plan.json` | `set-diagram-figure-v1` MAPPING | f(2)=6, f(3)=4, f(4)=3, f(5)=5가 모두 다른 Y 원소로 가며 부등식과 남은 공역 원소에서 도출된 세 화살표를 강조 |

- 두 plan 모두 해설축이며 문제 정답 선공개용 그림은 없다. `caption`·`accessibilityDescription`은 의미를 설명하고, **그림의 실제 `diagram.arrows`/`highlight` 필드**가 결정 관계를 표시한다. 면 채움 없음.
- 실제 AUTHOR_GUIDE의 이번 두 capability는 최상위 `sourceQuote` 필드를 요구·열거하지 않으므로 **0/2, 임의 추가 금지** (다른 capability의 12~40자 인용 규칙을 강요하지 않음). `sourceConditions` **8개**, `mappedTo` **18/18 실제 JSON 필드 경로 존재**, `newVisualInformation` **5개**, 접근성 설명 **2개**. q11의 두 경우 각각 세 화살표, q15의 네 화살표를 원문·해설과 독립적으로 대조한 **정적 DRAWN_FEATURE_PARITY 2/2 plan, 내부 3/3 패널 PASS**. 렌더 화소 parity는 별도 `NOT_RUN`.
- **매산고 q20-S = ENGINE_CAPABILITY_PENDING 1건**. 현행 4조각 이내의 조각함수·제한적 composite로는 8주기의 이차 조각을 수십 주기 반복하여 39개의 실제 교점과 좌우 대칭·접촉 경계를 한 도형에서 정확히 배치할 계약이 없다. 필요 API: 주기형 piecewise polynomial의 반복 구간, 유리 기울기 직선과 주기별 근 계산·중복 제거, 원점 포함 39교점과 패리티의 독립 검증. q20-S의 plan은 **미작성**이며 수치 텍스트나 한 주기 예시를 실제 제작 가능 plan이라고 세지 않는다. 엔진 기능 작업은 후속 엔진 라인에 인계한다.

## 검사 결과 및 작업 금지선

| 검사 | 결과 |
|---|---|
| 현행 두 JS 구문/id/course 검사 | `node --check` **2/2 PASS**, 1~20/1~22 id·과목 혼재 확인 |
| 기존 연결 자산·인라인 태그 | **40/40 존재, 35/35 SVG XML/title/desc PASS**, 인라인 0 |
| P/S 독립 판정·문항별 수학 검산 | **42/42문항·84/84축 기록 및 검산** |
| 새 plan JSON, capability별 sourceQuote | **2/2 JSON PASS**, 미지원·미열거 필드 `sourceQuote` 0개 |
| 조건 필드/시각 정보 | **sourceConditions 8, mappedTo 18/18, newVisualInformation 5** |
| 모델 전개·정적 DRAWN_FEATURE_PARITY | **plan 2/2, MAPPING 패널 3/3 PASS**; 픽셀 parity NOT_RUN |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **2 OK / 0 FAIL / 0 SKIP** |
| 공식 `ops/claude-batch/plan-lint.cjs` full | **2 OK / 0 FAIL / 0 SKIP**, 실제 Chromium/renderer 따로 실행하지 않음 |
| 관련 Node 비렌더 테스트 | `node --test archive/tools/geometry-equation/tests/plan-lint-notes.test.mjs` **7/7 PASS** |
| git diff --check / staged diff --check | **최종 staged 5파일 확정 이후 확인** |
| 신규 파일 원격 main Git blob SHA | **보호 병합 이후 개별 조회 예정; 현재 NOT_RUN** |

**계속 NOT_RUN:** 엔진 개발·수정, 렌더·복구·Chromium 실행, PNG/SVG 생성·교체, 원본 PNG 스캔 실물 검수, 학생 PC/모바일/390px/A4/인쇄·PDF·화소 parity, JS `image`/`solutionImage` 연결, 게시·등록·출고·배포. PLAN_ONLY 산출물은 학생에게 그림이 보인다는 판정이 아니다.

## 기존 OPEN·보존 및 다음 인계

- `#956` changed-files **422 / EVIDENCE_DEBT/OPEN**, 조회 예외를 성공으로 바꾸거나 한 건의 무충돌을 추정하지 않는다.
- **2019 복성고 2mid q16-S**의 원명제/역 정적 차이(`STATIC_PARITY_OPEN`), 3열 비교용 `ENGINE_CAPABILITY_PENDING`, title/desc 부채를 **별도 OPEN**으로 보존. 현재 2021 복성고 q16-S의 기존 SVG를 다뤘다는 이유로 닫지 않는다.
- **2020 효천고 2mid q15-S**의 `<title>`/`<desc>` 접근성 문제 `ACCESSIBILITY_OPEN`, **2022 효천고 1mid q14-S** mappedTo 부채, 기존 내용상 OPEN, Draft #3964/#3960 및 기타 PR 경로·#1985·#3930은 변경하지 않는다.
- 변경 범위는 이번 **신규 텍스트 5파일**(제작 plan 2, 시험지별 VISUAL_AUDIT 2, 운영 감사서 1)뿐. 기존 JS·SVG·PNG·해시·메타·4-slot·레거시 `_plans`·엔진·Windows 큐·다른 작업은 그대로 보존한다.
- **다음 미착수 후보 정확히 두 개:** `archive/exams/original/high/h1/2mid/21_순천고_2학기_중간_고1_기출.js`(22문항·44축, 문제 이미지 1·해설 이미지 16)와 `21_제일고_2학기_중간_고1_기출.js`(22문항·44축, 문제 이미지 3·해설 이미지 14), 합계 **44문항·88축**. 두 학교 모두 수학(상)·수학(하) 혼재를 확인했다. 착수 main에 두 JS가 존재하고 정확한 stem의 공식 plan/전용 감사 0, 조회 가능한 188개 PR의 직접 경로 중복 0. 다음 사이클 시작 전에 fresh main·189개 이상 열린 PR 실제 경로·교육과정·원문/기존 자산을 다시 확인하고 충돌/기완료 시 다른 두 적격 시험지로 교체한다.
