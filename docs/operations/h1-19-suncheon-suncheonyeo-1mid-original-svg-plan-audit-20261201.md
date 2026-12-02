# 2019 순천고·순천여고 고1 1학기 중간 원본 SVG production — PLAN_ONLY 1사이클 (2026-12-01)

## 범위 및 대상 선정

- 기준 `origin/main`: `dc08b6b42403106bcd39fb92f9d4c110a4fa8b92`, 직전 PR #3972는 **MERGED**(2020 순천고·순천여고 신규 7파일) 확인. 직전 완료본은 변경/재작업하지 않는다.
- 실제 원본 JS `archive/exams/original/high/h1/1mid/19_순천고_1학기_중간_고1_기출.js` (**21문항, 수학(상) 21**)와 `19_순천여고_1학기_중간_고1_기출.js` (**23문항, 수학(상) 20·수학(하) 3**) 정확히 2개. 순천여고 수학(하)은 **q05·q13·q20**만이며 문항별 현행 `standardCourse`를 보존.
- 기존 공식 production plan 폴더의 **두 정확한 stem**은 `main`에 존재하지 않았으며, 레거시 `_plans`·고2 순천여고 같은 이름의 별도 폴더는 이 기출의 plan으로 세지 않았다. 기존 같은 기간 감사의 중복 없음. 원본 JS Git blob은 순천고 `459205af7e23304069204b28e61f068dedccba1a`, 순천여고 `cc0d3263111e3b0bfc1ecbdba2b5b11281ff7b1e`.
- 열린 PR **189건** 제목·본문을 확인하고 실제 `changed files`를 189건 조회 시도: **188/189 성공**, 4,005개 경로(고유 3,822개). 이 사이클 5개 새 경로와 직접 충돌 **0**. #1405가 두 시험지의 `archive/data/item-4slot/original/high/h1/1mid/*.4slot.json`을 수정하나 공식 `production/plans/<stem>/` 및 이 감사서와 **경로가 달라** 그대로 보존. #1985·#3930 등 타 PR 파일도 유지.
- **#956 조회 예외:** `list pull-request files`가 GitHub API **422**, `diff not_available`(diff 생성 시간 초과)로 실패. 제목/본문 조회와 별개이며 모든 PR 변경 경로 확인 **189/189 PASS는 주장하지 않음**. `EVIDENCE_DEBT / OPEN`.

## 전 문항 P/S 독립 감사 — 44문항·88축

| 정확한 시험지 | 문항 | 문제 P 기존/신규/면제 | 해설 S 기존/신규 plan/면제 | 전축 |
|---|---:|---|---|---:|
| 19 순천고 1mid 고1 | 21 | PNG 3 / 0 / EXEMPT 18 | SVG 13 / **q19-S 1** / EXEMPT 7 | 42 |
| 19 순천여고 1mid 고1 | 23 | PNG 2 / 0 / EXEMPT 21 | SVG 4 / **q12-S 1** / EXEMPT 18 | 46 |
| **합계** | **44** | **5 / 0 / 39** | **17 / 2 / 25** | **88** |

원본 발문·보기/정답·해설을 **44문항** 독립 대조하고 각 문항의 계산과 P/S별 교육 효과·존재/부재 이유를 아래 두 감사에 44행씩 아닌 **21행 + 23행**으로 문항별 기록했다.

1. `archive/tools/geometry-equation/production/plans/19_순천고_1학기_중간_고1_기출/VISUAL_AUDIT.md`
2. `archive/tools/geometry-equation/production/plans/19_순천여고_1학기_중간_고1_기출/VISUAL_AUDIT.md`

수학 독립 검산: 양쪽 전체 44문항의 핵심 항등식·근/계수·판별식·범위·경우의 수를 각 행에 적었다. 별도 실행 산술/열거 반례 검사는 대표적 경계/복합 문제 9묶음 PASS: 순천고 q19 사분면 구간, 순천여고 q12 판별식과 자연수, 순천여고 q13 주사위 **36쌍 전수**에서 24쌍, 순천여고 q20 **70개 의자 조합 전수**에서 비인접 배치 5개×4!, 순천고 q16 꼭짓점, q18 접선, q21 인수 항등식, 순천여고 q22 복소수 주기, 순천고 q15 판별식. 이 스팟 테스트를 44문항 자동증명의 대용으로 보고하지 않는다.

## 신규 공식 제작용 JSON 2개

| plan | 정확한 해설 정보 | capability 및 계약 |
|---|---|---|
| `plans/19_순천고_1학기_중간_고1_기출/q19-solution.plan.json` | x=1−a>0, y=−a−2<0 → a<1·a>−2; 열린 양 끝과 교집합 −2<a<1 | `number-line-figure-v1`: SET 2·RESULT 1; `mappedTo` 3/3 |
| `plans/19_순천여고_1학기_중간_고1_기출/q12-solution.plan.json` | D=24−4k≥0, k는 자연수 → 1,2,3,4,5,6 | `number-line-figure-v1`: 닫힌 [1,6] SET, 정수점 6; `mappedTo` 2/2 |

위 `plans/` 경로는 모두 `archive/tools/geometry-equation/production/` 아래의 상대경로다. 두 계획 모두 **문제 P가 아니라 해설 S**에 한정한다. 공식 `AUTHOR_GUIDE.md`의 `number-line-figure-v1` 허용 최상위 키에는 `sourceQuote`가 **없다**. 따라서 두 plan 모두 **최상위 sourceQuote 0(정상; 넣으면 `NUMBER_LINE_FIGURE_PLAN_INVALID`)**이며 sourceConditions의 실제 수학 조건에 근거를 적었다. `sourceConditions.mappedTo` **5/5 실제 JSON 필드 경로 확인**, `newVisualInformation` **4항목**. 모든 신설 plan에는 한글 `caption`과 `accessibilityDescription`이 있고 수직선의 실제 눈금·끝점·정수점 필드에 의미가 반영됨을 정적 확인. 문제축 정답·풀이 힌트 신규 노출 **0**.

## 연결 자산의 정적 대조, 남긴 OPEN

- 현행 JS 링크 P PNG **5/5** 파일/PNG 헤더, S SVG **17/17** 파일/XML 정상; SVG 루트 `role=img` 17/17. 기존 연결 SVG와 같은 폴더의 비연결 구판·-v2를 구분. 화면에 표시되는 그림이 맞는지는 렌더 없이 단정하지 않음.
- **19 순천고 q10-S STATIC_PARITY_GAP / OPEN**: 첫째 복소 제곱근 조건의 정확한 해는 `x≤2 또는 x=4`이나 연결 `q10-solution-v2.svg` 내부의 첫 번째 수직선에서 고립점 `x=4`가 없다. base64 내부 패널까지 정적으로 풀어 구간 행 `(-∞,2]`, `[1,3)`, `[1,2]`만 확인. 최종 교집합 `[1,2]`은 수학적으로 맞지만 원 조건 하나가 누락. 비연결 `q10-solution.svg`는 본래 조건을 설명하며 변경 없음.
- **19 순천고 q06-S LIMITED_EXAMPLE / OPEN**: 연결 v2의 a=2(겹침)·a=6(공집합) 예시는 유효하나 정확한 경계 a=4 접합 장면은 직접 표현하지 않음. 이 작업에서 자산을 재생성하거나 JS 링크를 바꾸지 않음.
- **19 순천여고 q10·q22-S A11Y_METADATA_DEBT / OPEN**: 기존 SVG의 `<title>`·`<desc>` 없음. **q20-S A11Y_LABEL_DEBT / OPEN**: 연결 엔진 SVG의 TREE 분기는 실제 빈자리 다섯 곳(왼끝·틈1·틈2·틈3·오른끝)과 같지만 title은 `확률 나무그림`으로 주제 의미가 어긋남. 원본 이미지 변경 금지.
- **기존 별도 OPEN 유지**: 2022 효천고 고1 1mid **q14-S** mapping debt; 2020 순천고 **q12-S** 접점 누락(연결 v2); 2020 순천여고 **q23-S** a=1 예시와 최종 a=2 구분. 어떤 것도 이번 새 plan PASS에 포함하지 않음.
- 현재 신규 2개 plan에는 계약으로 구현 불가능한 필수 표현이 없어 `ENGINE_CAPABILITY_PENDING` **0**. 기존 자산의 정적 정보 부족은 미지원 엔진을 가장해 해소하지 않고 별도 `OPEN`으로 명세.

## 실제 기술 검증, 범위 경계

| 검증 | 확인 결과 |
|---|---|
| JS `node --check` | **2/2 PASS** |
| qid 연속·본문/해설·연결 파일·문항별 과목 | **44/44** 유효, P 5/5·S 17/17 파일 존재 |
| 새 JSON 파싱·mappedTo·newVisualInformation·sourceQuote 허용 계약 | **2/2**, 5/5, 4항목, 비허용 0건 |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **2/2 OK**, FAIL 0, SKIP 0 |
| 공식 `ops/claude-batch/plan-lint.cjs` full | **2/2 OK**, FAIL 0, SKIP 0 |
| 관련 수직선 비렌더 모델 테스트 | **4/4 PASS** (`number-line-figure`, `number-line-row-labels`에서 모델·계약 검증만 선택) |
| plan-lint 메시지 비렌더 테스트 | **7/7 PASS** (`plan-lint-notes.test.mjs`) |
| 소스/plan 필드 정적 패리티 | **신규 2/2 검토**, 새 그림 실제 DRAWN_FEATURE_PARITY는 NOT_RUN |
| `git diff --check` / `git diff --cached --check` / `git diff origin/main...HEAD --check` | **전부 PASS**, 포맷·공백 오류 0 |

**PLAN_ONLY / NOT_RUN:** 공식 렌더·Chromium, SVG/PNG 생성·복구·기존 자산 수정, 엔진 개발/수정, JS 이미지 연결, 학생 화면·390px 모바일·A4·인쇄·PDF·게시·배포·픽셀/시각 DRAWN_FEATURE_PARITY는 **모두 NOT_RUN**. 미실행을 PASS로 기재하지 않음. 원본 PDF/스캔 본문과의 직접 화소/판형 대조는 자료를 확보하지 않아 **EVIDENCE_DEBT**.

변경 대상은 **신규 production plan 2·VISUAL_AUDIT 2·운영 감사서 1 = 총 5개 새 텍스트 파일**만. 원본 JS·기존 SVG/PNG·4-slot·공유 메타·엔진·테스트 소스·Windows 로컬 큐·타 PR/작업을 변경하지 않음.

## 병합 후 인계

- PR/main 반영은 리뷰·병합 결과와 원격 `main` **신규 5개 파일 개별 Git blob SHA**를 별도 확인해서 보고한다. 파일만 생성된 상태를 병합이나 학생 게시 완료로 적지 않는다.
- 다음 **재검사 후보 두 시험지**: `19_매산고_1학기_중간_고1_기출.js`, `19_매산여고_1학기_중간_고1_기출.js` (둘 다 `archive/exams/original/high/h1/1mid/` 아래 존재; 현 main 공식 같은 stem plan 없음). 열린 PR 변경 경로는 현재 #1405의 다른 폴더 `.4slot.json` 각 1개 이외 직접 대상 경로 없음. 착수할 때는 반드시 **그때의 fresh main·열린 PR 전수 변경 경로·기존 감사/plan**을 다시 확인하고 충돌·기완료 시 적격 대체.
