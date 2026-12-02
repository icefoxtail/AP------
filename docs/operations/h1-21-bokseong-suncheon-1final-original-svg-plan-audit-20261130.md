# 고1 기출 SVG production plan — 2021 복성고·순천고 1학기 기말 (2026-11-30)

## 대상 선정과 실제 경계

- 처리한 시험지는 **정확히 두 개**: `21_복성고_1학기_기말_고1_기출.js`와 `21_순천고_1학기_기말_고1_기출.js` (`archive/exams/original/high/h1/1final/` 아래). 직전 2021 매산고·매산여고 [PR #3835](https://github.com/icefoxtail/AP------/pull/3835)가 MERGED(`35f08b885db3c81fe177e459cc32be69ad1ecce6`)인 것을 재확인하고 재작업하지 않았다.
- 착수 시 최신 원격 `main`은 `104bf0ce3699281aaedcfb1baab522fefc106b08`. 열린 PR **147건**의 제목·본문과 실제 변경 경로 **3,868건** 전건 확인: 두 exact JS, 두 공식 production plan stem, 운영 감사서 경로에 직접 충돌 **0**. 대형 과거 PR #956의 통상 파일-list API는 422였으나 `per_page=20`의 REST 파일 7개 페이지로 **133/133개 복원**하여 확인했다.
- `main`의 두 정확한 stem에는 공식 production plan 폴더/기존 `VISUAL_AUDIT.md`가 없고, 운영 고1 감사 목록에도 정확한 시험지 완료명이 없다. 같은 이름의 다른 연도 복성고·순천고는 완료 증거로 취급하지 않았다.
- `archive/exams/original/high/h1/1final/21_복성고_1학기_기말_고1_기출.js`: blob `e9cdb479a50793ed2a46f297716e9637988a0231`, **22문항**, `수학(상)`.
- `archive/exams/original/high/h1/1final/21_순천고_1학기_기말_고1_기출.js`: blob `6a62867f3ac76bb1e92e0749bc8bd42c3037a511`, **22문항**, `수학(상)`.
- 적용 정본: 최신 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review,typebank-figure-plan-execution}.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 해당 수직선 capability 계약.

## 44문항·88 P/S축 전수 독립 감사

| 시험지 | 문항 / 축 | P 기존 PNG | P 신규 plan | P EXEMPT | S 기존 SVG | S 신규 BENEFICIAL plan | S EXEMPT |
|---|---:|---:|---:|---:|---:|---:|---:|
| 복성고 | 22 / 44 | 2 | 0 | 20 | 15 | 1 | 6 |
| 순천고 | 22 / 44 | 2 | 0 | 20 | 17 | 2 | 3 |
| **합계** | **44 / 88** | **4** | **0** | **40** | **32** | **3** | **9** |

- 모든 축의 판정 분모: **88/88**. 현행 연결 그림이 충족한 축 36(문제 PNG 4·해설 SVG 32), 새 계획 3, 개별 근거 있는 EXEMPT 49, 미충족 REQUIRED 0. 개별 P/S 사유·독립 계산 결과는 두 공식 `VISUAL_AUDIT.md`에 **22행씩** 남겼다.
- 현행 44문항의 발문·보기/서술형 답·해설을 따로 읽고 직접 풀어 일치 여부를 대조했다. **수학 정답 불일치 0**. 독립 SymPy/정수열거로 복성고 q07 k=0의 일차 퇴화, q16 상자 수 `{28,29,30,31}`, q20 가능한 a `1,3,2±2√2`, q21 중근 조건과 순천고 q01 해 구간, q09 p=(a+b)/2, q16 현의 길이제곱 42, q18 최대 조건, q21 **14개 정수쌍** 등을 별도 확인했다. 소스 문항 자체의 표기·정답을 수정할 사유는 확인되지 않았다.
- 기존 PNG 4개는 실물로 열어 발문·점의 좌표/수선/평행/교점 조건과 비교: 복성고 q17/q22, 순천고 q13/q14 **4/4**. 현행 해설 SVG **32/32** 참조 파일 존재·XML·루트 `role="img"`·title/desc 정적 대조. 두 자산 폴더의 연결 및 과거 변형 SVG **52/52 XML 파싱**. 기존 그림 렌더를 새로 수행한 결과가 아니며 픽셀·가독성 판정은 포함하지 않는다.

## 신규 공식 실행형 plan 3개

1. `archive/tools/geometry-equation/production/plans/21_복성고_1학기_기말_고1_기출/q16-solution.plan.json` — `number-line-figure-v1`; x≤31 / x>27 두 SET과 교집합 RESULT·정수점 28~31. 문장제 10x+42 및 부분 상자 조건으로 얻은 실제 범위이며 해설에서 최솟값+최댓값=59를 설명.
2. `archive/tools/geometry-equation/production/plans/21_순천고_1학기_기말_고1_기출/q01-solution.plan.json` — `number-line-figure-v1`; −1/2≤x≤13/4 닫힌 구간·정수 0,1,2,3. 절댓값의 경계별 계산과 일치.
3. `archive/tools/geometry-equation/production/plans/21_순천고_1학기_기말_고1_기출/q09-solution.plan.json` — `number-line-figure-v1`; **보기 ㄱ의 예시** a=1,b=5,m:n=1:2에서 A(1),P(3),B(5),C(7)의 실제 순서를 보임. AP:PC=BP:PC=1:2. 일반증명·다른 보기 판정을 대표 예시 그림으로 대체한다고 주장하지 않음.

- 정적 `DRAWN_FEATURE_PARITY`: 세 계획 모두 실제 `numberLine.rows`의 구간 끝점·결과 정수점 또는 네 점의 값으로 표현; 캡션만으로 수학 정보를 채우지 않았다. `sourceConditions.mappedTo` **10/10** 실제 plan 경로에 대응, `newVisualInformation` 각 plan에 수학적으로 새로운 시각 관계를 명시, 문제용 plan 0으로 정답 선공개 없음. 정적 검산 **3/3 PASS**.
- `sourceQuote` 12~40자/원문 연속 비교(감사서): 복성고 q16 **27자**, 순천고 q01 **31자**, 순천고 q09 **28자** — **3/3 PASS**. **기술상 예외:** 이 세 plan의 `number-line-figure-v1` capability는 top-level `sourceQuote` 키를 계약상 거절한다. 실제 최초 시도에서 `NUMBER_LINE_FIGURE_PLAN_INVALID`를 관측하여 plan 파일에서는 제거했으며, 정확한 인용 문자열·원문 대조는 각 `VISUAL_AUDIT.md`에 보존했다. **plan 내부 `sourceQuote` 검증은 비지원/미충족(0/3)**으로 분리 기록한다. 계약 위반 키를 넣어 lint를 실패시키거나 엔진·검사기를 수정하지 않았다. 후속 엔진 계약 확장은 이번 범위 밖이다.

## 검사 결과와 PLAN_ONLY 구분

| 검증 | 실제 상태 |
|---|---|
| JS 44문항 P/S 독립 감사·수학 검산 | 44/44 정답 일치, 88/88 축 판정 |
| 기존 PNG와 SVG | 기존 PNG 4/4 직접 대조; 연결 SVG 32/32 존재·정적 접근성; 전체 SVG 52/52 XML 파싱 |
| 원문 발췌 검증(감사서) | 3/3 PASS (27·31·28자); plan top-level `sourceQuote`는 capability 미지원 |
| `sourceConditions.mappedTo` 실경로·정적 DRAWN_FEATURE_PARITY | 10/10 PASS·3/3 PASS |
| 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow` | **3 OK / 0 FAIL / 0 SKIP** |
| 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` full | **3 OK / 0 FAIL / 0 SKIP** |
| 신규 SVG 렌더·PNG, Chromium, PC·390px 학생 화면, A4 PDF·클리핑·화소 패리티, JS 그림 연결·게시 | **NOT_RUN — 사용자 지정 PLAN_ONLY** |

- 원본 JS·기존 PNG/SVG·레거시·공유 메타·엔진 코드·검사기·다른 작업·Windows 로컬 큐는 보존했다. 새 계획은 렌더 전이라 학생에게 보일 결과의 실제 시각 검수가 완료되지 않았다.

## 다음 사이클 적격 후보 (제3시험지 제작 없음)

1. `archive/exams/original/high/h1/1final/21_제일고_1학기_기말_고1_기출.js` — **22문항 / 예상 44축**, `수학(상)`.
2. `archive/exams/original/high/h1/1final/21_팔마고_1학기_기말_고1_기출.js` — **21문항 / 예상 42축**, `수학(상)`.

두 파일 모두 최초 main에 실제 존재하며 정확한 stem 공식 production plan·운영 감사 완료명은 목록상 없음. 확인 당시 열린 PR **147건의 변경 경로와 직접 충돌 0**. 본 사이클에서는 두 후보의 제작·감사를 착수하지 않았다. **다음 착수자는 fresh main·열린 PR 전건·감사·공식 plan 재검증 후 확정**해야 한다.
