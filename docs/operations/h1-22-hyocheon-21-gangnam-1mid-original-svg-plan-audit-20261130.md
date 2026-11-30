# 2022 효천고·2021 강남여고 고1 1학기 중간 기출 SVG production PLAN_ONLY 감사 (2026-11-30)

## 대상 선정·main·열린 PR 경로

- **정확히 두 시험지**: `archive/exams/original/high/h1/1mid/22_효천고_1학기_중간_고1_기출.js`(22문항, `standardCourse: 수학(상)` 22/22), `archive/exams/original/high/h1/1mid/21_강남여고_1학기_중간_고1_기출.js`(26문항, `standardCourse` **미정의 26/26**). 총 **48문항 / 96 P·S축**. 강남여고의 교육과정 메타를 연도·단원에서 추정하거나 JS에 기입하지 않음.
- 최초 기준 원격 `main` **b97263ae0d24c785e1cc3c69796494ee3507bd57**. 작업 중 최신 원격이 **c08763365e60735ac7d5e975033a72e6005b85d3**로 5커밋 이동했으나 GitHub compare의 실제 변경 **5파일**은 `.github/workflows/` 2개와 `tests/` 3개뿐이고 이번 두 JS·이미지·공식 plan·감사 경로와 직접 중복 **0**. 최종 PR 생성·병합 시 최신 main 및 경로 다시 확인.
- 열린 PR **188건**의 제목·본문 검색 및 실제 파일 목록 **187건 성공**, 변경 파일 **3,993경로 / 고유 3,810경로**. 조회 가능한 PR의 두 대상 JS, `archive/assets/images/<stem>`, `production/plans/<stem>`, 신규 운영 감사 경로와 **직접 파일 충돌 0**. **#956**은 변경 파일 조회 GitHub API 422(`diff is taking too long to generate`)로 **EVIDENCE_DEBT**이며 188/188 성공이 아님.
- **#1405** 열린 일반 PR의 두 대상 경로는 `archive/data/item-4slot/original/high/h1/1mid/<stem>.4slot.json`만 해당한다. 이는 4-slot 분류 메타이며 실행형 `production/plans/<stem>/qNN-*.plan.json`과 계약·경로가 다르다. 레거시 `<stem>_plans`도 공식 production 계획으로 집계하지 않음.
- **#1985**는 열린 **Draft**이며 실제 변경 파일에 **2023 여수여고 고1 1mid JS**, q16/q17 문제 SVG 및 config가 있어 해당 여수여고는 다른 사이클의 직접 충돌 후보로 유지(이번 두 학교의 경로는 없음). **#3930**은 열린 **Draft**, Pages 관련 실제 6경로만 변경하며 직접 충돌 0. 직전 **#3948 2022 제일고·팔마고**는 `MERGED`로 확인하여 재작업 0.
- 작업 시작 전 정본 직접 열람: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, `typebank-figure-plan-execution.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 해당 `polynomial-spike-v1`·`number-line-figure-v1` 계약 및 `plan-lint.cjs` 소스. 기존 SVG·PNG·JS·엔진·4-slot·레거시·Windows 큐·타 라인 파일을 변경하지 않음.

## 48문항 / 96축 독립 감사와 계산·자산

| 시험지 | P REQUIRED(기존) | P EXEMPT | S BENEFICIAL(기존) | S BENEFICIAL(신규 plan) | S EXEMPT | 합계 |
|---|---:|---:|---:|---:|---:|---:|
| 22 효천고 | 0 | 22 | 1(q14 SVG·기존 공식 plan) | 1(q22) | 20 | 22문항/44축 |
| 21 강남여고 | 2(q16·q21 PNG) | 24 | 8(q03,q08,q09,q15,q21,q22,q25,q26 SVG) | 1(q16) | 17 | 26문항/52축 |
| **합계** | **2** | **46** | **9** | **2** | **37** | **48문항/96축** |

- 시험지별 `VISUAL_AUDIT.md`의 **22 + 26행** 각각에 문제·해설 두 축의 서로 다른 이유, 정답·해설 재계산을 적음. 96축 판정 누락 0, BLOCKED 0. 현행 JS `node --check` **2/2 PASS**, 문항 수·연속 id 대조, 누락된 강남여고 교육과정 값을 새로 기입하지 않음.
- 현행 JS의 실제 연결 자산 **11개**: 효천고 q14 해설 SVG 1, 강남여고 해설 SVG 8, 강남여고 발문 인라인 PNG q16/q21 2. **11/11 파일 실재**, 연결 SVG **9/9 XML 파싱·루트 role=img·title·desc 존재**. q08의 오래된 비연결 `q8-solution.svg` 대신 **실제로 연결된 `q8-solution-v2.svg`**를 감사. q16 벽/직각과 q21 반원/직사각형의 **원본 PNG 2/2 직접 열람**. 이는 기존 이미지의 구조적·수학적 대조이지 PC·모바일·인쇄용 시각 승인이 아님.
- 독립 재계산 주요 항목: 효천고 q11 짝수차 계수합 **29,526**, q14 정수 x **3개**/y **2개**, q15 복소수 최소 주기 **24**, q19 가능한 식 값 **−3,6**(합 3), q20 치환 다항식 계수 `(1/8,11/8,8,16,1)`(결과 24), q22 `p=1/2,q=−1/2`·두 근 `−1,1/2`(합 제곱 1/2). 강남여고 q13 몫 `2x²−5x+2`·나머지 **12**, q14 인수 `(x−2)(x+3)(x²+x−8)`, q16 S(a)=`20a−a²/2`·V(20,200), q21 `OB=OC=x+2`·`AB=y+3`, q25 근 `0,4`, q26 최소 6/최대 18. 이들 다항식 전개·최대점·근은 독립 SymPy로도 확인. 나머지 각 문항 계산은 학교별 감사 행에 명시.
- 원본 시험 PDF **실바이트 확보 없음 — EVIDENCE_DEBT**. 현행 JS와 실제 연결 PNG/SVG를 주된 판단 근거로 사용하고 PDF 원문과의 1:1 대조를 PASS로 쓰지 않음.

## 공식 plan·출처 계약·정적 feature parity

| qid / S 축 | 적용된 실제 필드·수학 관계 | sourceQuote 지원·원문 근거 | sourceConditions / mappedTo | 정적 feature parity |
|---|---|---|---|---|
| **효천 q14 기존 보존** | 기존 `number-line-figure-v1` x SET `[−1,2)`·y SET `[1,2]` | 수직선 top-level `sourceQuote` **비지원**; 현행 발문과 보존 plan의 부등식 수학 대조 | **기존 1조건의 `mappedTo=PRESERVED_ARCHIVE_BANK`는 실제 그리는 필드 경로가 아님: MAPPING_DEBT OPEN**, 기존 JSON 변경하지 않음 | 구간과 끝점의 **수학적 정적 일치**, provenance 완결 PASS 아님 |
| **효천 q22 신규** | `numberLine.rows[0].points` 정확히 `−1,0,1/2`·`spans`에 두 거리 1과 0.5(=1/2)를 실제 라벨로 표시 | 이 capability는 sourceQuote 비지원, 신규 JSON에 넣지 않음. 원문 연속 **35자** `부호가 다른 두 실근 $\alpha$, $\beta$를 갖는다.`를 학교 감사에 보존 | 신규 **3조건 / 실존 drawable 경로 3/3** | **PASS** — 양쪽 근 위치·원점 거리 쌍 독립 계산 |
| **강남 q16 신규** | `graphPlan.coefficients=[0,20,−1/2]`, `sourceDomain=[0,40]`, 실제 `requiredPoints=V(20,200)`, `applicationAxes`·실제 축 눈금 | 실제 발문 연속 **34자** `벽면을 빗변으로 하는 직각삼각형 모양의 꽃밭을 만들려고 한다.`; JSON top-level sourceQuote 계약 준수 | 신규 **3조건 / 실존 drawable 경로 3/3** | **PASS** — 함수·제약·꼭짓점 독립 계산, 문제 그림에 풀이값 미노출 |

- 신규 실행 가능한 공식 plan **2**. 신규 `sourceConditions` 총 **6/6**, **실제 `mappedTo` 6/6**, `newVisualInformation` 총 **3/3**, `caption`·`accessibilityDescription` 각 **2/2**. 기존 효천 q14의 매핑 빚을 신규 점수로 덮지 않는다. q22 분수형 span 라벨은 엔진의 허용 정규식이 `/`를 거절하므로 정확한 값인 `0.5`를 쓰되 점 좌표는 엄밀한 `1/2`로 유지.
- 신규 **문제 P plan 0**. q16은 발문 그림 PNG에 V·a=20·넓이 200을 더하지 않았고, 두 신규 SVG는 해설용 plan일 뿐 현행 JS에 링크하지 않았다. `DRAWN_FEATURE_PARITY`는 출처-필드·수학 의미의 **정적 PASS 2/2**이고 SVG 실제 렌더·레이아웃·시각 화소 1:1 판정은 수행하지 않았음.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <기존 q14 + 신규 q22 + 신규 q16>` **3 OK / 0 FAIL / 0 SKIP**. 공식 같은 명령의 `--json` 없는 shallow 경로와 `--json` **full: 3 OK / 0 FAIL / 0 SKIP**. full에서 기존 q14 **512×260**, 신규 q22 **512×323**, q16 그래프 spec/prepare PASS(실제 render는 미실행). 처음 희소 복제의 공용 모듈·잠금 폰트가 없어 발생한 `ERR_MODULE_NOT_FOUND`·폰트 ENOENT는 의존성 범위를 복원하고 `dependency-lock.json`에 일치하는 **NotoSansKR.ttf SHA-256 194018e6…**를 확인해 최종 full lint 성공으로 해소; 엔진 소스·테스트 완화 0.

## 차이 검증·미실행·인계

| 단계 | 최종 상태 |
|---|---|
| 현재 JS 구문/수학·연결 자산·기존 SVG XML/접근성 | 위 기재 분모에 한하여 **PASS**; 원 PDF는 EVIDENCE_DEBT |
| 신규 JSON 출처·실제 mappedTo·newVisualInformation·정적 정보 parity | **2/2 PASS**; 효천 q14 기존 매핑 1건 **MAPPING_DEBT OPEN** |
| 공식 shallow/full plan-lint(기존 1 + 신규 2) | 각각 **3/3 PASS** |
| `git diff --check` / `git diff --cached --check` | 대상 신규 5파일만 스테이징한 상태에서 **둘 다 PASS**(오류·경고 0, 그 밖의 추적 파일 변경 0) |
| 신규 SVG 렌더, 새 PNG, Chromium / 원본과 실제 pixel parity | **NOT_RUN** — PLAN_ONLY 명시 범위 |
| PC·390px·A4·인쇄·학생 문제/해설 화면, 게시/배포 | **NOT_RUN** — PLAN_ONLY 명시 범위 |
| 정상 PR 생성·병합 및 main blob SHA | 병합 후 **원격 각 신규 파일별** SHA를 로컬 `git hash-object`와 별도 대조하고 완료 보고에 기록 |

- 이번 신규 산출물은 **공식 제작 plan 2 + 시험지별 VISUAL_AUDIT 2 + 본 운영 감사 1 = 정확히 5개**. 원본·자산·엔진·4-slot·레거시·다른 PR·Windows 큐는 건드리지 않음.
- 기존 효천 q14 매핑은 보존 지시 때문에 수정하지 않았으며 후속 provenance 수리가 필요하면 **학생 화면 변화 없는 해당 파일만** 담당자가 실제 `numberLine.rows[0].pieces`·`rows[1].pieces`에 재매핑하고 검증하도록 인계. 이번 신규 plan·lint PASS가 이를 자동 치료한 것은 아님.

## 다음 1사이클 후보 — 이번 범위 밖

1. `archive/exams/original/high/h1/1mid/21_금당고_1학기_중간_고1_기출.js`
2. `archive/exams/original/high/h1/1mid/21_매산고_1학기_중간_고1_기출.js`

둘 다 착수 시 `origin/main` 파일 실재, 같은 stem 공식 `production/plans`·기존 본 라인 감사 **0**, 조회 가능한 열린 PR의 직접 원본·plan·자산 충돌 **0**. #1405는 둘의 `.4slot.json`만 변경하며 제작 plan과 별개. 다음 작업자는 **새로운 main과 열린 PR 188건 변화, 실제 JS 교육과정·문항 수·자산·기존 감사**부터 재확인하고 충돌·기완료 시 적격 두 건으로 대체할 것. 직전 #3948 및 이번 두 시험지는 재작업하지 말 것.
