# 2021 강남여고·금당고 고1 2학기 중간 원본 SVG production PLAN_ONLY 감사 — 2026-12-01

## 대상·원격 선정 근거

- 착수 원격 `origin/main`: `44dcec8c02ea31142996f7f9e9bfe486fa3bfde9`. 직전 [PR #4013](https://github.com/icefoxtail/AP------/pull/4013)은 GitHub에서 **MERGED**, merge commit `c6fc1905c0963459c8ba96e8403c79d36e3e4ebe`로 확인. 사용자 보고의 8/8 원격 SHA와 그 파일은 재작업·변경하지 않았다.
- 정확히 두 원본 exact stem: `archive/exams/original/high/h1/2mid/21_강남여고_2학기_중간_고1_기출.js`(26문항) 및 `archive/exams/original/high/h1/2mid/21_금당고_2학기_중간_고1_기출.js`(22문항). 두 `window.questionBank`의 id 각각 1~26, 1~22이고 과목 `standardCourse`는 **수학(하) 48/48**, 서로 다른 연도/학기·레거시 `_plans`·4-slot 메타와 혼용하지 않았다.
- 두 exact stem의 기존 공식 `production/plans/` 제작 plan·시험지별 `VISUAL_AUDIT.md`는 **0**, 기존 운영 감사의 기완료 내역과 일치하지 않음. 기존 학생 자산·메타·JS는 변경하지 않음.
- 열린 PR **188개**의 제목/본문 및 changed filenames를 전체 조회 시도. **187/188** 실제 경로 조회 성공, **4,004 경로 항목 / 고유 3,822개**. 이번 두 JS·5개 연결 원본 PNG·29개 연결 해설 SVG·신규 공식 plan 2개 디렉터리·운영 감사서의 조회 가능한 187건에서 직접 변경 경로 중복 **0**. 단 **#956** changed-files는 GitHub 422 `diff is taking too long to generate`로 **EVIDENCE_DEBT/OPEN**. 해당 한 건까지 무충돌이라고 확정하지 않는다.
- 직접 읽은 현행 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` 및 `set-diagram-figure-v1`·`number-line-figure-v1` 현행 계약. 사용자가 고정한 PLAN_ONLY 종료 범위를 따른다.

## P/S 전수 판정 및 원본 자산

| 시험지 | 문항/독립 축 | P 기존 PNG | S 기존 SVG | P EXEMPT | S EXEMPT | S BENEFICIAL | REQUIRED / BLOCKED |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2021 강남여고 | 26/52 | 3 (q19·q21·q22) | 15 | 26 | 24 | 2 (q03·q25) | 0/0 |
| 2021 금당고 | 22/44 | 2 (q14·q17) | 14 | 22 | 20 | 2 (q09·q13) | 0/0 |
| **합계** | **48/96** | **5** | **29** | **48** | **44** | **4** | **0/0** |

- 각 공식 stem의 `VISUAL_AUDIT.md`에 **48행, 각 행마다 독립 P 근거·독립 S 근거·수학 검산**을 기록했다. 따라서 P 48/48·S 48/48, 총 96/96축이다. 신규 `BENEFICIAL`은 S만 4개이고, 기존 P PNG 또는 S SVG가 이미 필요 시각정보를 충족하는 축은 **추가 SVG 제작 기준으로 EXEMPT**이다. `EXEMPT`가 원본 그림의 불필요·미확인이나 렌더 PASS를 뜻하지 않는다.
- JS 발문·해설의 인라인 `<img>/<svg>/<picture>/<figure>`는 **0/0**. 현행 직접 참조 자산 34/34 존재, 그중 SVG **29/29 XML parse PASS**, 루트 `<title>`·`<desc>` 구비 **29/29**. 단 SVG 안에 포개진 그림의 픽셀·선/라벨 정확성은 이 정적 검사로 보증하지 않는다. 원본 PNG 5개의 실제 시각·스캔 비교는 **NOT_RUN**.
- 기존 효천 q15-S 접근성 결함은 **이번 시험지의 29/29와 별개**이며 해결/삭제하지 않았다.

## 문항별 수학적 외부 판정 근거

- 48문항 전체의 정답·풀이·경계·문장조건을 두 개 `VISUAL_AUDIT.md`의 마지막 열과 현행 JS에 대조했다. 짧은 집합·명제·산술 문항은 실제 원소 나열/대수식·반례를 적용했다. 아래는 다른 계산 경로로 추가 확인한 까다로운 사례이다.
- 강남여고 q17: `A={2,3,5,7}`, 연속 4원소 `S`에 대해 `B=A△S`를 `n=1..7` 전수 생성하면 `|B|=4`인 `n={1,3,4,5}`, 합 **13**. q19: `g(1)=3,g(2)=5`를 고정하고 나머지 `3!` 순열 전체 검사 → 식의 최댓값 **7**. q21: `CH=3a+1/(2a)` 미분/AM-GM의 양의 최소 **√6**. q22: `(f³)(x)−x` 8차식의 `[0,1]` 서로 다른 실근 **8개**를 별도 고정점 수치해로 재확인. q25: `f∘g=g∘f`, `g(1)=4`에서 순환 5원소를 독립 전파하여 `g=(4,5,1,2,3)`, 합식 **10**.
- 금당고 q13: 항등 f·상수 g=2·일대일 h로 `h=(2,8,4,6)`이 확정되고 최종 합 **16**. q14: 합성함수의 구간 `[0,1]`, `[1,3/2]`, `[3/2,2]`을 각각 풀어 교점 **3개**. q17: 두 유한 전단사 함수의 `4!×4!` 후보 중 주어진 조건의 유일 후보를 별도 열거, `f(1)g(3)=8`. q18: 이차방정식의 두 근 `a,a+2` 포함과 두 부등식 구간을 대조, `a=2,4`, 곱 **8**. q20: `[−2,2]`를 정수·반정수 경계로 나누어 정확한 근 **8개**. q22: 정의역 `D=[−2,4]`, 단위 대각선 **6개**, 길이 제곱 **72**.
- 수학 감사는 독립 대수식·열거를 이용한 문항 수준 검산이며 형식증명 전체 또는 실제 SVG 화소 검증을 뜻하지 않는다.

## 새 공식 solution plan — 4개

| 공식 plan (각 stem 아래) | capability | 결정적 새 관계 |
|---|---|---|
| `21_강남여고_2학기_중간_고1_기출/q03-solution.plan.json` | `set-diagram-figure-v1` / MAPPING | 정의역 −1,0,1의 x² 대응, −1과 1이 같은 공역 원소 1로 가도 함수임을 표시 |
| `21_강남여고_2학기_중간_고1_기출/q25-solution.plan.json` | `set-diagram-figure-v1` / MAPPING | `f∘g=g∘f`로 결정한 g의 5대응, 합에서 쓰는 g(2)·g(3)·g(4) 강조 |
| `21_금당고_2학기_중간_고1_기출/q09-solution.plan.json` | `number-line-figure-v1` | 판별식 `4(k+3)(k−1)≤0`에서 k=−3·1 닫힌 경계, 사이 구간 표시 |
| `21_금당고_2학기_중간_고1_기출/q13-solution.plan.json` | `set-diagram-figure-v1` / MAPPING | h(2)=2, h(4)=8, h(6)=4에서 전단사의 남은 h(8)=6을 마지막 화살표로 강조 |

- 4개 모두 실제 `diagram.arrows` 또는 `numberLine.rows[].pieces[]`에 풀이의 결정 관계를 기록한다. `caption`/접근성 문구만으로 도형을 대신하지 않았다. P plan은 없으므로 문제에 새 정답 선공개 없음.
- 현행 두 capability의 최상위 허용 키 목록에 `sourceQuote`가 **없어 4/4 생략**한다(12~40자 인용 규약을 다른 capability에 강제하지 않음). `sourceConditions` **12개**, `mappedTo` **22/22 실제 JSON 경로**, `newVisualInformation` **8개**, 각 plan의 `accessibilityDescription` 1문장. 원문에서 해설 대응을 유도할 수 있고 도형 필드가 수학 결론과 일치한다.
- 공식 model-only 검사 `solveDiagram` 3개: q03 함수·비단사, q25와 금당 q13 함수·전단사. `solveNumberLineFigure` 1개: q09 **[-3,1] 양끝 CLOSED**, `expandNumberLineFigure` 합성 패널 생성 구조. 직접 입력-필드 독립 대조 포함 정적 **DRAWN_FEATURE_PARITY 4/4 PASS**. 신규 SVG 실제 렌더·픽셀 parity는 **NOT_RUN**.
- 현행 계약에서 이번 4 plan에 필요한 엔진 기능은 모두 지원되어 신규 `ENGINE_CAPABILITY_PENDING` **0**. 다만 계획 검증이 라벨 배치나 렌더 성공을 예측해 보증하지는 않는다.

## 검증 및 명시적 제외

| 검증 | 결과 |
|---|---|
| 현행 원본 JS 구문, id·course·인라인 이미지 | `node --check` **2/2 PASS**; id 순서 1~26/1~22, 전 문항 `수학(하)`, 인라인 이미지 0 |
| 원본 연결 자산 존재·SVG XML/접근성 정적 검사 | **34/34** 참조 존재, **29/29 XML·title·desc** 확인 |
| P/S 독립 감사 및 수학 검산 | **48/48 문항·96/96축**, 위 열거·문항별 표의 근거 확인 |
| plan JSON / capability별 `sourceQuote` | **4/4 JSON PASS**, 금지 필드 4/4 미기재 |
| `sourceConditions`/`mappedTo`/`newVisualInformation` | **12조건, 22/22 경로 PASS, 8개 시각 항목** |
| 공식 model-only / 정적 DRAWN_FEATURE_PARITY | **4/4 PASS**, 실제 렌더 parity **NOT_RUN** |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **4 OK / 0 FAIL / 0 SKIP** (4개 정확한 파일 경로를 직접 지정) |
| 공식 `ops/claude-batch/plan-lint.cjs` full | **4 OK / 0 FAIL / 0 SKIP**, 별도 렌더·Chrome 호출 없음 |
| 관련 비렌더 테스트 | `node --test archive/tools/geometry-equation/tests/plan-lint-notes.test.mjs` **7/7 PASS**; 모델 검산 별도 PASS. Chrome을 사용하는 set-diagram/number-line 전체 렌더 테스트는 **NOT_RUN** |
| `git diff --check`, `git diff --cached --check` | **PASS / PASS**; 의도한 신규 텍스트 7파일만 staged, 원본·엔진·자산·메타 변경 0 |
| 신규 파일 원격 main blob SHA | 병합 전 **NOT_RUN**; 병합 조건 충족 및 보호 병합 후 개별 재조회 예정 |

**계속 NOT_RUN:** 엔진 개발·수정, 실제 renderer/Chromium 실행·복구, PNG/SVG 생성·변환·교체, JS `image`/`solutionImage` 연결, 학생 PC·모바일·390px·A4·인쇄·PDF, 실제 화면/화소·픽셀 parity, 배포·등록·출고. `PLAN_ONLY / RENDER_NOT_RUN`의 경계를 무너뜨리지 않는다.

## 별도 OPEN·보존 및 다음 작업

- **#956** 실제 경로 조회 **422 / EVIDENCE_DEBT/OPEN**, 이 건의 무충돌 증거를 만들거나 예외 조회를 우회하지 않는다.
- **2019 복성고 2mid q16-S** 기존 `STATIC_PARITY_OPEN`(원명제/역의 자리 차이, title/desc 결여)과 3열 비교 `ENGINE_CAPABILITY_PENDING`을 **별도 OPEN**으로 유지한다. 이번 현행 두 시험지의 `BLOCKED 0`으로 이를 닫지 않는다.
- **2020 효천고 2mid q15-S**의 기존 `<title>`/`<desc>` 접근성 누락 `ACCESSIBILITY_OPEN`을 유지한다. 2022 효천고 q14-S 매핑, 기존 금당·복성 내용 OPEN 및 다른 라인의 Draft #3964·#3960·#3930 등은 수정하지 않는다.
- 신규 텍스트 파일 **7개**(plan 4, 두 VISUAL_AUDIT, 이 감사서 1) 외 기존 파일/자산·레거시 `_plans`·메타/4-slot·엔진·타 작업을 그대로 보존한다. 기술 검사·PR/main·렌더·배포는 서로 다른 완료 상태다.
- **다음 후보, 미착수:** `archive/exams/original/high/h1/2mid/21_매산고_2학기_중간_고1_기출.js` + `21_복성고_2학기_중간_고1_기출.js`. 이번 조회 시 정확한 stem의 공식 plan·감사 미존재, 확인된 187개 열린 PR 경로 직접 중복 0. 다음 사이클에는 **새 `origin/main`/전체 열린 PR/원본 문제·기존 이미지**를 다시 대조하고 충돌·완료 시 다른 적격 두 시험지로 대체한다.
