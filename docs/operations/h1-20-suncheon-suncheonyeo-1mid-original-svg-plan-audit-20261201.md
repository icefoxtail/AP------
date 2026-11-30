# 고1 2020 순천고·순천여고 1학기 중간 원본 기출 — SVG production PLAN_ONLY 1사이클

- 감사일 **2026-12-01 KST**. 착수 기준 `origin/main`: **`1bdfdda3a69f38a5d88f78eaceac9ec71a0d009f`** (#3969까지 병합). 중간 갱신 main **`5cd280a191216cff16fdbee621059bec82d45c26`**(변경 `docs/rules/MANIFEST.md` 1개), 제출 전 재조회 **`1ddccc3f07576bcd07e2c123caa2ca14a0ff20f4`**(추가 변경 `tests/test-inventory.json`, `tools/run-tests.js`). 두 번 모두 이번 신규 7경로와 충돌 0, 최신 main 기준으로 브랜치를 재배치했다. 병합 시 main을 다시 조회한다.
- 이번 범위는 정확히 **두 시험지 / 46문항 / P 46축 + S 46축 = 92축**. 엔진·JS·이미지·메타·Windows 큐를 수정하지 않는 공식 plan 및 감사 문서 작업만 수행했다.
- 읽은 정본: 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md` 및 현재 체크아웃의 **실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 수직선 capability/허용 필드·거절 계약. 별도 유형은행 큐의 대상 제한은 이번 기출 감사에 적용하지 않는다.

## 1. 최신 원천·열린 PR 실경로·중복 확인

| 정확한 원본 JS stem (`archive/exams/original/high/h1/1mid/`) | Git blob SHA1 | 교과·qid | 현행 문제 PNG | 현행 해설 SVG | 같은 stem 공식 plan |
|---|---|---|---|---|---|
| `20_순천고_1학기_중간_고1_기출.js` | `64ee97e4a786f0b3eafb797af41d9d04542c86c5` | 수학(상) 23/23, 1–23 | q02·15 = 2 | q02·11·12-v2·13-v2·14-v2·15·22-v2·23 = 8 | 0 |
| `20_순천여고_1학기_중간_고1_기출.js` | `969d9bc0fdef0a2998dcc3cb6b1f14be03230f59` | 수학(상) 23/23, 1–23 | q18·22 = 2 | q06·08-v2·11-v2·12·16·18·22·23-v2 = 8 | 0 |

두 JS는 문항 데이터를 독립 로드해 1–23, `content`/choices/`answer`/`solution`, 현행 `image`/`solutionImage` 및 문항별 교과를 확인했고, `node --check` 2/2. **문제 PNG 4/4** 존재·파일 헤더 정상(순천고 q02 390×300, q15 885×310; 순천여고 q18 440×330, q22 480×420). **해설 SVG 16/16** 존재·XML 파싱 성공·접근성 제목/설명 및 합성 패널 메타를 정적으로 확인했다. 현행 연결에서 제외된 이전 `-v2`/기본 버전은 16건에 중복 합산하지 않았다.

GitHub 열린 PR **190건** 전부의 changed-files 조회를 시도했다. **189/190 성공**, 조회된 변경 경로 **4,006항목 / 고유 3,823경로**. 대상 JS, 현재 PNG/SVG, 이번 신규 `production/plans/<정확한 기출 stem>` 및 본 운영 감사 문서와 **직접 경로 충돌 0**. **#956**은 `422 Server Error: Sorry, this diff is taking too long to generate` / `not_available`이므로 **EVIDENCE_DEBT / OPEN**, 190/190 열람으로 포장하지 않는다.

| 구분 | 상태·작업 경계 |
|---|---|
| 직전 **#3965·#3967** | 조회 시 **MERGED**. #3965 merge SHA `d65ca5578ffee4793da40502aae24b36d3acdd54`, #3967 `1a1627b5b26adad629d347409b68c04deb305e32`. 이전 신규 blob 9/9 일치 보고는 인계로만 취급하고 이번에 재작성하지 않음 |
| **#1405** 4-slot | 두 `archive/data/item-4slot/original/high/h1/1mid/20_순천(여)고_...기출.4slot.json` 경로 실제 변경 있음. 이 경로는 **이번 공식 plan·VISUAL_AUDIT·원본 JS와 다름**. 4-slot 메타 불변 |
| **#1985**, **#3930** | 두 PR 모두 OPEN/Draft; 190건 경로 검사에서 이번 신규 파일들과 직접 중복 없음. 타 작업 수정하지 않음 |
| **2022 효천고 q14-S 매핑 부채** | 기존 OPEN 보존, 이번 평가의 통과·병합 분모에 넣지 않음 |
| 레거시 `_plans` · 유사 전용 plan | `archive/exams/.../_plans` 및 `.../production/plans/20_..._유사/`는 기출의 **공식 production plan 경로가 아님**. 이들 파일 보존 |

## 2. P/S 독립 감사 및 수학 검산

각 문항의 **P와 S 독립 판정·사유, 현재 자산·별도 수학 검산**은 아래 23행씩 별도 기록(총 46행·92축)했다.

- `archive/tools/geometry-equation/production/plans/20_순천고_1학기_중간_고1_기출/VISUAL_AUDIT.md`
- `archive/tools/geometry-equation/production/plans/20_순천여고_1학기_중간_고1_기출/VISUAL_AUDIT.md`

| 시험지 | 문제축 P 23 | 해설축 S 23 | 합계 |
|---|---|---|---:|
| 순천고 | REQUIRED_EXISTING **2**, EXEMPT **21** | BENEFICIAL_EXISTING **8**, BENEFICIAL_PLAN **3**(q17·19·20), EXEMPT **12** | 46 |
| 순천여고 | REQUIRED_EXISTING **2**, EXEMPT **21** | BENEFICIAL_EXISTING **8**, BENEFICIAL_PLAN **1**(q15), EXEMPT **14** | 46 |
| **합계** | 기존 **4**, 신규 0, EXEMPT **42** | 기존 **16**, 신규 **4**, EXEMPT **26** | **92** |

문항별 정답은 발문·보기·해설에서 직접 재계산했다. 수학적 경계가 중요한 검산 예:

1. 순천고 q17: `−2<x<4` ⇒ 가능한 정수 `−1,0,1,2,3` 및 최소+최대 `2`.
2. 순천고 q19: `x>−2`, `−4≤x≤−1` ⇒ 교집합 `−2<x≤−1`, `a+b=−3`.
3. 순천고 q20: 완성 당일의 생산 한계 `7×29<N≤7×30`, `9×22<N≤9×23` ⇒ `N=204,205,206,207`, 하루 10대면 `21`일.
4. 순천여고 q15: `(x−y)²≥0` ⇒ `x²+y²≥9/2`, `k≥11/2`. 실제 `k=6`의 증인 `(1,2)`.
5. 순천고 q22: 조각 함수 `|x²+x−6|+2x`의 내부 꼭짓점 `25/4`와 오른 경계 `4`, 등호 제외 ⇒ `4<k<25/4`.
6. 순천여고 q23: `f=a(x+1)²−4a`, `g(p)=a(|p+2|+1)²−4a` ⇒ `min g=−3a=−6`, `a=2`.

## 3. 네 개의 공식 plan·실제 엔진 계약·정적 패리티

| 신규 공식 plan | capability와 그림에 **실제 쓰인 필드** | 독립 검산 |
|---|---|---|
| 순천고 `q17-solution.plan.json` | 수직선 `SET.pieces`의 **−2 OPEN / 4 OPEN**, `integerPoints` 5개 | `−1,0,1,2,3` |
| 순천고 `q19-solution.plan.json` | 두 `SET.pieces`와 계산형 마지막 `RESULT`; **−2 OPEN / −1 CLOSED** | 교집합 경계·포함 규칙 일치 |
| 순천고 `q20-solution.plan.json` | 두 SET **203 OPEN/210 CLOSED, 198 OPEN/207 CLOSED**; 결과 정수 `integerPoints` | `204,205,206,207` |
| 순천여고 `q15-solution.plan.json` | `11/2 CLOSED`에서 시작하는 SET와 자연수 `integerPoints` | 최초 자연수 `6` |

- **`sourceQuote`**: `number-line-figure-v1`의 공식 AUTHOR_GUIDE 허용 최상위 키에 **포함되지 않음**. `sourceQuote`를 넣으면 `NUMBER_LINE_FIGURE_PLAN_INVALID`이므로 4개 모두 **계약상 생략 / 유효**. 일반 그래프·작도의 12–40자 정책을 이 capability에 기계적으로 적용하지 않았다.
- **`sourceConditions.mappedTo`**: **10/10** 실제 `numberLine.rows[i].pieces[0]`, `integerPoints`, `rows[i]` JSON 경로가 존재하고 각 서술의 수학 조건을 표현. **`newVisualInformation` 8항목**은 열린/닫힌 점, 결과 구간, 정수점 등 **실제 그려지는 필드**와 대응. 문제축 신규 plan **0**이므로 문제에 답 선공개하지 않음.
- 공식 `solveNumberLineFigure`를 렌더하지 않고 호출해 **4/4** 구간·정수 계산 대조: q17 정수 다섯, q19 교집합 `(−2,−1]`, q20 정수 네 개, q15 첫 정수 6을 확인. **NEW_STATIC_DRAWN_FEATURE_PARITY 4/4**는 이 정적 필드/연산 대조만 의미한다.
- 공식 `plan-lint.cjs --shallow`: **4 OK / FAIL 0 / SKIP 0**. 공식 `plan-lint.cjs` full: **4 OK / FAIL 0 / SKIP 0**. 디렉터리 인자로 0건이 수집되는 도구의 수집 필터 때문에 최종 검사는 각 `*.plan.json`을 **명시적으로 전달**했다. 입력 4개 분모 고정.
- **엔진 capability 미지원**: 이번 신규 4개에 **0건**. 향후 발견되면 정확한 qid·필드·필요 연산을 `ENGINE_CAPABILITY_PENDING`으로 별도 기록하고 엔진을 이번 PR에서 수정하지 않는다.

## 4. 기존 자산의 정적 한계, 금지 범위, 인계

- 연결된 기존 SVG의 XML 파싱은 모두 통과했지만 **순천고 q12-S 현행 v2**는 '두 교점 예/교점 없는 예'이고 필수 접점 T(−1,−2)의 결정적 그림이 빠진 **STATIC_PARITY_GAP / OPEN**이다. 비연결 `q12-solution.svg`에는 T 접촉 설명이 있으나 이번에 JS 링크를 바꾸지 않았다.
- **순천여고 q23-S 현행 v2**는 `a=1` 예시이며 실제 정답 `a=2`를 보여 주는 최종 도식은 아니다: **ILLUSTRATIVE_ONLY / EVIDENCE_DEBT**. 예시와 풀이의 실제 계수를 구분해 인계한다. 이와 같은 기존 SVG 한계를 감추기 위해 전체 기존 그림의 `DRAWN_FEATURE_PARITY=PASS`를 선언하지 않는다.
- 신규 SVG·PNG 렌더/생성, 기존 그림 복구, 엔진 개발·수정, JS 이미지 연결, 학생 PC·모바일·390px·A4·인쇄·등록·배포·픽셀 시각검사 모두 **NOT_RUN**. 이번 과제는 **PLAN_ONLY**. 원시 PDF/원본 스캔 지면 직접 대조는 미확보로 **EVIDENCE_DEBT**.
- 신규 제출물 **7경로**: 새 `*.plan.json` **4**, `VISUAL_AUDIT.md` **2**, 본 운영 감사 **1**. 기존 JS·PNG·SVG·레거시 plan·4-slot·분류 메타·타 작업·Windows 큐·#956 예외·2022 효천고 q14-S OPEN을 모두 보존. `git diff --check` 및 `git diff --cached --check`를 포함해 PR 전 다시 검사하고, 조건 충족 시 정상 PR 병합 후 **7개 신규 파일 각각 원격 main Git blob SHA**를 비교한다.

### 다음 1사이클 후보(최신 원격 재검증 필수)

1. `archive/exams/original/high/h1/1mid/19_순천고_1학기_중간_고1_기출.js` — 현행 **21문항**, `수학(상)` 21/21, 문제 자산 3·해설 자산 13.
2. `archive/exams/original/high/h1/1mid/19_순천여고_1학기_중간_고1_기출.js` — 현행 **23문항**, `standardCourse`에 **수학(상)·수학(하) 혼재**: 추정 통일 금지, 문항별 확인 필요. 문제 자산 2·해설 자산 4.

두 후보는 이 감사 당시 기출용 공식 production plan/감사 **0**, 열린 PR 접근 가능 189건의 대상 JS·plan 경로 직접 충돌 0이고, **#1405의 별도 4-slot 경로만 일치**했다. 다음 착수 때 최신 main·전 PR 경로·기존 감사·정확한 stem을 다시 확인하고 충돌/기완료 시 적격 두 건으로 대체한다. **#956 조회 예외**와 **2022 효천고 q14-S 매핑 부채**는 계속 OPEN으로 인계한다.
