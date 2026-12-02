# 2019 금당고·효천고 고1 1학기 중간 원본 SVG production — PLAN_ONLY 1사이클 (2026-12-01)

## 최신 기준·중복/충돌 검사

- 착수 당시의 최신 `origin/main`은 **`dc468b3ebda9b4c83ad81896d6247ceb5716cc99`**(초기 클론 `a7e99a647...`에서 추가 fast-forward 1회). 직전 2019 매산고·매산여고 PR **#3993 MERGED**, merge SHA `343c0f852a17dee5c857621199ff73b17df81ead` 확인. 직전의 기존 5파일·두 시험지는 재작업하지 않았다.
- 정확히 두 현행 원본: `archive/exams/original/high/h1/1mid/19_금당고_1학기_중간_고1_기출.js` **22문항**(blob `86311f2b6306dfaef50d271841d177944cd80ac6`), `archive/exams/original/high/h1/1mid/19_효천고_1학기_중간_고1_기출.js` **22문항**(blob `370ab21f890737835e4a60163631a3a828d2e44e`). 두 JS 모두 `standardCourse: 수학(상)` **44/44**. 메타를 새로 추정하거나 변경하지 않았다.
- 동일 stem의 `archive/tools/geometry-equation/production/plans/<stem>/`에서 기존 공식 plan·`VISUAL_AUDIT` **0**, 해당 감사를 가리키는 운영 감사도 **0**임을 원격 main Git tree로 확인했다. 오래된 `_plans`나 #1405 4-slot은 공식 제작 plan이 아니다.
- 열린 PR **189건**의 제목·본문(189/189)을 최신 목록에서 열거하고 실제 파일 패치를 일괄 조회: **188/189 완전**, 조회 성공 파일 경로 **4,005개/고유 3,823개**. 이번 신규 7개 경로와 직접 충돌 **0**. #1405는 두 시험지의 `archive/data/item-4slot/original/high/h1/1mid/<stem>.4slot.json`을 고치므로 **관련 stem이나 서로 다른 소유 경로**임을 구분해 보호한다. #1985·#3930을 포함한 조회 성공 PR에 신규 plan 경로 직접 중복 없음.
- **#956 조회 예외 = EVIDENCE_DEBT / OPEN**. 공식 GitHub changed-files 응답이 `HTTP 422: diff is taking too long to generate`여서 파일 목록 전체를 확보하지 못함. 이번 검색을 `189/189 경로 전수 PASS`로 과장하지 않는다. 이전 감사의 #956 OPEN 상태를 유지한다.

## 모든 문항 P/S 독립 감사·검산

| 대상 | 문항 / P·S 축 | P 기존 PNG / EXEMPT | S 기존 연결 SVG / 신규 BENEFICIAL plan / EXEMPT | 신규 렌더 |
|---|---:|---:|---:|---:|
| 19 금당고 1mid | 22 / 44 | 6 / 16 | 1 / **3** / 18 | NOT_RUN |
| 19 효천고 1mid | 22 / 44 | 1 / 21 | 4 / **1** / 17 | NOT_RUN |
| **합계** | **44 / 88** | **7 / 37** | **5 / 4 / 35** | **NOT_RUN** |

- 두 파일의 `questionBank` 각 22개 전 문항에 대해 발문·보기·정답·해설을 읽고 수학적 핵심 항등식/근/범위/복소수·순열 성질을 확인했다. **44문항의 서로 다른 P/S 사유와 개별 답 검산**은 각 시험지의 `VISUAL_AUDIT.md`(아래 신규 경로)에 qid별로 기록. 미작성 제작 plan을 기존 시각 자산으로 세지 않는다.
- 독립 SymPy **13개 그룹 PASS**: 금당 q15 무리근쌍, q18 함수값·영점, q20 네 정수·21일, q21 포물선/직선 교점, q22 켤레 세제곱합; 효천 q09 접선 k 두 값, q11 중근과 허근 교차, q13 최고점·시간, q15 정수 인수 순서쌍 8종, q17 복소수 열 항, q19 다항식 항등식, q20 치환 함수 극값, q22 몫/나머지. 나머지 문항도 위 개별 산술·선택지 대조는 했지만 **13그룹을 44문항 자동 증명으로 쓰지 않는다**.
- 현재 연결 P PNG **7/7** 파일·PNG 헤더/실제 치수 정상. 연결 S SVG **5/5** XML 파싱, `<svg role="img">` 루트·`<title>`·`<desc>` 존재. 금당 q14 v3는 중첩 `<svg>`/path 글리프이며 효천 q09·13·18·20의 v2는 각 `<image>`를 2개씩 포함하는 패널 이미지이므로 XML 속성만으로 모든 글자·곡선·픽셀의 기하 패리티를 입증하지 못한다. 예전 비연결 SVG는 전부 보존. 원본 PDF/스캔 직접 파일 대조는 `EVIDENCE_DEBT`.

## 신규 공식 제작용 해설 plan **4개**

아래 경로는 모두 `archive/tools/geometry-equation/production/` 아래의 상대경로. 4개 모두 **solution 축만**, 신규 문제 그림 **0**.

| 공식 JSON 경로 | capability | 풀이에서 실제로 보여 주는 추가 관계 |
|---|---|---|
| `plans/19_금당고_1학기_중간_고1_기출/q18-solution.plan.json` | `polynomial-spike-v1` | `f=2(x+2)(x−4)`, 영점 −2·4, 구간 오른끝 C(8,80) 최대 및 D(−5,54) 값 비교 |
| `plans/19_금당고_1학기_중간_고1_기출/q20-solution.plan.json` | `number-line-figure-v1` | 생산 대수 `203<n≤210`, `198<n≤207`의 교집합과 정수 `204,205,206,207`; 소문자 n은 해설에서의 N과 같은 대수 |
| `plans/19_금당고_1학기_중간_고1_기출/q21-solution.plan.json` | `polynomial-spike-v1` | `f=(x−1)²/2−8`과 `y=2x−10`의 두 교점 A(1,−8), B(5,0); 구간 최소 A가 첫 교점과 일치 |
| `plans/19_효천고_1학기_중간_고1_기출/q11-solution.plan.json` | `number-line-figure-v1` | 중근 후보 `k=2,5`를 열린 경계 `k>4`와 같은 눈금에 그려 채택/배제를 구별 |

- **현행 AUTHOR_GUIDE 계약 확인:** `polynomial-spike-v1` 두 계획의 발문 연속 원문 `sourceQuote` **27자·26자**, 둘 다 JS에 그대로 존재. `number-line-figure-v1`의 최상위 허용 키 계약은 **`sourceQuote`를 금지**하므로 두 수직선 계획에는 그 필드를 넣지 않았다(조건은 `sourceConditions`로 근거 제공). 계약별 허용/금지를 뒤섞지 않음.
- `sourceConditions` **11/11**, 실제 JSON 필드로 해석되는 `mappedTo` **25/25**, `newVisualInformation` **7개**. 주어진 조건은 원문과 풀이에서 얻은 도출값을 분리했다. 새 그래프의 이름 A~D는 **해설 계획에서만 도입**, 문제축 답 선공개 없음. `caption`·`accessibilityDescription`은 각 도형에서 실제 그리는 관계를 서술하며 이 두 필드만으로 기하 정보를 대체하지 않았다.
- **정적 수치 패리티**: 공식 `frame_graph → graph → specFor`에서 금당 q18 포인트 `(-2,0),(4,0),(8,80),(-5,54)` 및 q21 포인트 `(1,-8),(5,0)`과 직선 계수 `[2,-1,-10]` 확인. 공식 `solveNumberLineFigure`는 금당 q20 `RESULT` 정수 `204,205,206,207`, 효천 q11 SET/POINTS 줄의 별도 후보 표시를 확인. 화소 DRAWN_FEATURE_PARITY는 **NOT_RUN**.
- 이번 두 시험지에서 별도 **ENGINE_CAPABILITY_PENDING 신규 0**. 지원하지 않는 기능을 다른 도형으로 가짜 대체하지 않았으며 기존 이력의 미지원·품질 부채를 닫지 않는다.

## 공식 검사와 PLAN_ONLY 경계

| 검사 | 사실 기준 결과 |
|---|---|
| 현재 두 JS `node --check`, id·과목·연결 경로 | **2/2 PASS**, 44문항 유일 id / 수학(상) 44/44, P7+S5 기존 연결 경로 **12/12**, 인라인 `<img>`·`<svg>`·`[그림]` 슬롯 **0** |
| 4 JSON 파싱 및 capability별 `sourceQuote` 계약 | **4/4 PASS**; 허용 2/2 정확/12~40자, 금지 2/2 미기재 |
| `sourceConditions`·`mappedTo`·`newVisualInformation` | **11/11, 25/25, 7항목** 확인 |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **4/4 OK**, FAIL 0 SKIP 0 |
| 공식 `ops/claude-batch/plan-lint.cjs` full | **4/4 OK**, FAIL 0 SKIP 0. 공식 `setup-spikes.mjs`로 격리된 잠금 npm/Python과 원본 잠금 NotoSansKR.ttf SHA256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252` 확인 |
| 비렌더 `graph-overlays`, `plan-lint-notes`, `polynomial-notation` 테스트 | **12/12 PASS**; Chrome·새 SVG 파일 생성 없음 |
| 직접 독립 SymPy / 정적 수치 spec·수직선 solver | **13그룹 PASS / 4계획 PASS**; 실물 렌더는 아님 |
| `git diff --check`·`git diff --cached --check`·최종 브랜치/`origin/main...HEAD` diff | **커밋·PR 게이트에서 실행하고 결과 확정**; 미수행을 사전 PASS로 표시하지 않음 |

**NOT_RUN (명시 금지 준수)**: 엔진 개발·변경, 공식 Chromium SVG 렌더, PNG/SVG 생성·교체·복구, JS `image`/`solutionImage` 연결, 학생 PC·모바일/390px·A4·PDF·인쇄/실제 프린터·게시·배포, 실제 픽셀 검수와 신규 도판의 눈 검수. 공식 lint PASS 또는 XML 헤더 확인은 렌더·학생 화면·배포 PASS가 아니다.

## 기존 OPEN 보존·다음 후보

- **별도 OPEN 유지:** #956 파일목록 422; 2022 효천고 1mid **q14-S** 기존 mapping debt; 2020 순천고 **q12-S** 접점, 2020 순천여고 **q23-S** 경우 분리; 2019 순천고 **q06-S·q10-S** 정적 관계, 2019 순천여고 **q10·q22-S** title/desc 및 **q20-S** title 의미; 2019 매산고 **q05-S**, 매산여고 **q23-S**는 기존 SVG에 반영되지 않은 이전 plan의 렌더 후속; 2019 매산여고 **q13-S** 12³ 외피/내부 10³ 격자 도식의 `ENGINE_CAPABILITY_PENDING`. 타 PR·이전 감사의 OPEN을 이번에 수리하거나 삭제하지 않았다.
- 변경 범위는 **신규 JSON 4 + 신규 시험지별 감사서 2 + 본 운영 감사서 1 = 텍스트 7파일만**. 기존 JS·PNG·SVG·4-slot·메타·엔진·테스트·Windows 로컬 큐·타 작업을 그대로 보존. PR 병합은 필수 검사·보호 규칙이 허용할 때만 수행하고, 병합 후 신규 7파일 **각각** 원격 main Git blob SHA로 검증한다.
- **다음 우선 후보(미착수·새 사이클 시 재확정):** `archive/exams/original/high/h1/1mid/19_강남여고_1학기_중간_고1_기출.js`(**26문항/52축**, 수학(상), P1/S7 연결), `archive/exams/original/high/h1/1mid/19_팔마고_1학기_중간_고1_기출.js`(**21문항/42축**, 수학(상), P1/S3 연결). 두 정확한 stem 모두 현재 `main`에서 공식 제작 plan/동일 캠페인 운영 감사 0을 확인. 합계 예비 **47문항/94축**. 다음 창은 반드시 최신 `main`·열린 PR의 **실제 변경 파일**·기존 audit·공식 plan을 다시 대조하여 충돌 시 대체한다. 이번 작업에 이 후보들을 추가로 감사하거나 수정하지 않았다.
