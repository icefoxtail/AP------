# 2019 금당고·복성고 고1 2학기 중간 원본 SVG production — PLAN_ONLY 1사이클 (2026-12-01)

## 기준선·원본·열린 작업 분리

- 착수 기준선 `origin/main` **`b13ed709644ae7b6854cccca989c2cf7c2670c10`**. PR 직전 `origin/main`이 **`4e72764b25d68651f206fc3f22978422fc18e3c1`**로 전진한 것을 다시 fetch하여 **추가 8경로**(2021 왕운중·이수중 2mid 유사 plan·감사)와 이번 6경로가 **불일치**함을 확인했다. 직전 **2019 강남여고·팔마고 1mid PR #4001은 MERGED** 상태임을 별도 확인했고, 신규 파일 6/6 원격 SHA 일치의 이전 보고는 유지한다. 기존 1mid 산출물은 수정하지 않았다.
- 우선 지정된 정확한 두 원본을 선정했다. `archive/exams/original/high/h1/2mid/19_금당고_2학기_중간_고1_기출.js` (main blob **`564c0a1859fe15076d2cc9f93f476edc64c20427`**)와 `archive/exams/original/high/h1/2mid/19_복성고_2학기_중간_고1_기출.js` (main blob **`b371bcd127b912dafc1c33f189ba31c7836633d2`**). 각각 22문항, id 1~22 중복 없음, `standardCourse` **수학(하) 44/44**. JS·자산·메타를 고치지 않았다.
- 두 exact stem의 공식 `archive/tools/geometry-equation/production/plans/<stem>/`에는 기존 plan 및 `VISUAL_AUDIT.md` **0**이었다. 관련 작업 지침 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review,typebank-figure-plan-execution}.md` 및 실제 `production/AUTHOR_GUIDE.md`를 읽고 capability별 허용 스키마를 적용했다. `_plans`/4-slot/별도 figure 추적 기록은 공식 production plan으로 오인하지 않았다.
- 착수 때 열린 PR **188/188** 제목·본문·실제 changed-files 조회 시도, **187/188 성공**, 전체 조회 성공 변경 경로 **4,004개 / 고유 3,822개**. 이번 새 **6경로와 직접 교차 0**. #1985의 **2020 금당고·복성고 원본 JS** 등 타 업무, #1405의 별도 메타, 다른 OPEN PR은 수정하지 않았다. **#956 = EVIDENCE_DEBT / OPEN**: GitHub changed-files API `HTTP 422: diff is taking too long to generate`로 조회 실패. **188/188 changed-files PASS 또는 #956 충돌 부재를 증명했다고 적지 않는다.**

## 전 문항 P/S 독립 판정·정적 자산·수학 검산

| 원본 | qid / P+S 축 | P 기존 PNG / EXEMPT | S 기존 충분 / 새 BENEFICIAL / ENGINE_CAPABILITY_PENDING / EXEMPT | 연결 S SVG |
|---|---:|---:|---:|---:|
| 금당고 2mid | 22 / 44 | 3 / 19 | 4 / **1** / 0 / 17 | 5 (q18은 보완 대상) |
| 복성고 2mid | 22 / 44 | 2 / 20 | 12 / **2** / **1** / 7 | 14 (q16 오류, q19 보완) |
| **합계** | **44 / 88** | **5 / 39** | **16 / 3 / 1 / 24** | **19** |

- **44개 전 문항의 P와 S를 각각 독립 이유·정답·계산으로 판단**한 행별 원장은 두 exact stem의 `VISUAL_AUDIT.md`. 별도 **SymPy 30그룹/30 PASS**(금당 15, 복성 15)로 주요 대수·집합·경계·반례·함수 합성·역함수·최적화·순열을 독립 재계산했다. 이는 44문항 모두를 자동으로 형식 증명했다는 뜻은 아니다.
- 기존 P PNG **5/5** 파일 존재·PNG signature/IHDR·RGB 확인. 금당 **q07 550×590, q11 500×370, q21 800×600**, 복성 **q6 636×515, q14 515×485**. 연결 S SVG **19/19** 파일 존재·XML 파싱·루트 `role="img"`, 그중 **18/19** `<title>`와 `<desc>` 쌍 존재. SVG 내부 `<image>` data URI는 **금당 4개(q16 2·q20 2), 복성 8개(q10 1·q13 3·q15 2·q20 2)**로 합계 12개. **이미지 내용·실제 렌더 품질은 검증하지 않았다**. 과거·비연결 자산 역시 보존.
- **복성 q16-S STATIC_PARITY_OPEN (확정):** 현행 `q16-solution.svg`는 `role="img"`이지만 `<title>`·`<desc>`가 없으며, **ㄱ 행 `원명제` 칸에 역 `xyz=0 ⇒ |xy|+|yz|+|zx|=0`, `역` 칸에 원명제**가 뒤바뀌어 적혔다. ㄱ의 역은 반례 `(0,1,1)`로 거짓, ㄴ의 역만 참, ㄷ의 역 `(3/2,3/2)`으로 거짓이라는 계산 결과와 열 의미를 정확히 분리했다. 현행 원본/기존 SVG를 고치지 않았고 해당 자산을 정적 패리티 PASS로 처리하지 않았다. **논리 명제의 원명제·역·판정 3열 표**는 현행 공식 `set-diagram`의 **원소 소속표**와 다르므로 무리하게 전용하지 않고 **ENGINE_CAPABILITY_PENDING**으로 명세했다.
- **금당 q18-S 기존 자산 보완 OPEN:** 현재 `q18-solution.svg`는 ㄱ 반례의 Q 하나만 그린 예시다. ㄷ의 다른 반례 `a=2,b=3,c=1`에서는 `p(3/4)=−1/8`, `q(3/4)=−11/16`이고 `p(1)=0,q(1)=−1`, `R={1}`이다. 두 곡선을 동시 비교해야 참·거짓이 읽히므로 추가 plan을 작성했지만 렌더/JS 연결은 하지 않았다.
- **복성 q17-S 신규 보완 OPEN:** ㄷ 반례 `A={1},B={2},C={1}`의 두 진포함관계와 A≠B를 원소 소속으로 보인다. **복성 q19-S 기존 자산 보완 OPEN:** 연결 SVG는 `f∘f` 입력 3개 표본 `−5,0,13`만 그렸고, 해 집합 **연속구간 `[-4,12]`**의 닫힌 양 끝을 새 plan으로 보완했다. 둘 다 미렌더·미연결이다.
- 원본 PDF/스캔과 직접 대조할 자료는 없으므로 **EVIDENCE_DEBT**. 정적 파일/텍스트와 모델의 PASS를 화면·픽셀·A4/인쇄의 DRAWN_FEATURE_PARITY PASS로 대체하지 않는다.

## 신규 공식 solution plan 3개 및 capability별 원문 근거

세 파일 모두 `archive/tools/geometry-equation/production/plans/` 하위에만 추가한다. P 새 plan **0**, S 새 plan **3**. 기존 그림 연결·재생성은 범위 밖이다.

| exact stem / qid-S | capability | 실제 JSON으로 명세한 새로운 시각 정보 |
|---|---|---|
| `19_금당고_2학기_중간_고1_기출/q18-solution.plan.json` | `multi-curve-figure-v1` | ㄷ 반례의 `p=2x²−3x+1`, `q=x²−3x+1` **두 곡선**, `x=1` 선과 `(1,0)`, `(1,−1)` 두 점, 공통 음수 구간 |
| `19_복성고_2학기_중간_고1_기출/q17-solution.plan.json` | `set-diagram-figure-v1` (`MEMBERSHIP_TABLE`) | 반례의 원소 `1∈A,C`, `2∈B`와 `A∪C⊂B∪C`, `B∩C⊂A∩C` 성립/A≠B 대비 |
| `19_복성고_2학기_중간_고1_기출/q19-solution.plan.json` | `number-line-figure-v1` | `f=f⁻¹`의 해 집합 전체 **`[-4,12]`**, 양 끝 `CLOSED`, 바깥 제외 |

- 실제 금당 q18 발문 안에 연속 문자열 **`"ㄷ. $P\\cap Q\\ne\\emptyset$이면"`**이 그대로 존재하며, 인용 허용 `multi-curve-figure-v1`의 `sourceQuote` **1/1, 26자**를 확인. **`set-diagram-figure-v1`, `number-line-figure-v1` top-level에는 `sourceQuote` 허용되지 않아 2/2 의도적 미기재.** 스키마를 넘는 임의 속성을 넣지 않았다.
- `sourceConditions` **7개**, 그 `mappedTo` **15/15** 실제 plan 객체 경로 존재, `newVisualInformation` **6항목**. 단순 caption이 원문 조건을 대신하지 않는다.
- 렌더 없이 공식 정적 모델만 검사: `frame_graph`의 `multiCurveFeatures`가 p/q **두 곡선**을 반환하고 점 오버레이 2개 인식; `solveDiagram`은 세 집합·원소 2개의 소속을 정확히 반환; `solveNumberLineFigure`은 `[−4,12]` 양 끝 `CLOSED`인 한 **연속 구간**을 반환. 대수적 반례 및 경계는 독립 SymPy 체크와도 일치했다. **DRAWN_FEATURE_PARITY=NOT_RUN**.
- 이번 신규 plan 3개에서 **새로 발견한 engine capability 미지원 0**. 다만 q16의 **진릿값/역 비교 3열 논리표는 ENGINE_CAPABILITY_PENDING**으로 별도 유지하며, 잘못된 기존 표를 set-diagram의 원소 소속표로 가장하지 않는다. 종전 ENGINE_CAPABILITY_PENDING도 계속 OPEN.

## 공식 lint·관련 비렌더 테스트·diff·금지 작업

| 검증 범위 | 결과 |
|---|---|
| 두 원본 `node --check`, qid·과목·연결 경로 | **2/2 PASS**, id 44 unique, 수학(하) **44/44**, 연결 P5+S19 **24/24** 존재 |
| JSON 파싱·스키마별 인용·원문 조건·도형 모델 | **3/3 PASS**, 인용 1/1, `sourceConditions` 7, `mappedTo` 15/15, `newVisualInformation` 6, 정적 모델 3/3 |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **3/3 OK**, FAIL 0, SKIP 0 |
| 공식 `ops/claude-batch/plan-lint.cjs` (full) | **3/3 OK**, FAIL 0, SKIP 0. 잠금 의존성 및 NotoSansKR.ttf SHA256 **`194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`** 확인; temp에만 배치 |
| 관련 공식 비렌더 `plan-lint-notes.test.mjs` | **7/7 PASS**, FAIL 0, SKIP 0. SVG 생성/Chrome 합성 테스트는 요구 범위 밖이라 실행하지 않음 |
| 독립 수학·기존 정적 파일 | **SymPy 30/30**, PNG 5/5, SVG XML·role 19/19, title/desc **18/19**. q16 결함은 OPEN, 화소 패리티는 미확인 |
| `git diff --check`, staged diff 경로 및 내용 확인 | **커밋 전 별도 확인**; 신규 파일 **6개(계획 3·시험지 감사 2·본 감사 1)** 외 수정 금지. 원격 병합·blob 비교는 별도 게이트 |

**절대 NOT_RUN (PLAN_ONLY):** 엔진 개발·수정, 공식/임의 SVG 렌더 및 복구, PNG/SVG 생성·교체, JS 이미지 연결, Chrome/학생 화면·모바일·390px·A4·PDF·인쇄·실배포 검증, 화소 단위 DRAWN_FEATURE_PARITY. 테스트 중 SVG를 만드는 경로도 의도적으로 실행하지 않았다. 변경은 신규 **JSON·Markdown 텍스트 6개만**이며 기존 JS/SVG/PNG/메타/다른 브랜치나 PR은 보존한다.

## OPEN 이관·다음 후보·원격 병합 게이트

- **OPEN 보존**: #956 changed-files 422; 2022 효천고 1mid **q14-S** mapping debt; 2020 순천고 **q12-S** 접점·순천여고 **q23-S** 경우 분리; 2019 순천고 **q06·q10-S** 정적 관계, 순천여고 **q10·q22-S** title/desc 및 **q20-S** title 의미; 2019 매산고 **q05-S**, 매산여고 **q23-S** 미렌더 후속; 2019 매산여고 **q13-S** 12³/10³ 격자 **ENGINE_CAPABILITY_PENDING**; 2019 강남여고 1mid **q12-S** `k=3` 접점 미렌더/미연결. 여기에 금당 **q18-S**, 복성 **q17·q19-S** 미렌더/미연결과 복성 **q16-S STATIC_PARITY_OPEN / ENGINE_CAPABILITY_PENDING**을 추가한다. 해결되지 않은 일을 CLOSED라고 적지 않는다.
- **다음 예비 후보(미착수, 후속 재조회 필수)**: `archive/exams/original/high/h1/2mid/19_팔마고_2학기_중간_고1_기출.js`, `archive/exams/original/high/h1/2mid/20_매산고_2학기_중간_고1_기출.js`. 기준 main의 두 exact stem에 공식 production plan/audit가 없고, 조회 성공 187개 OPEN PR 경로에도 직접 교차가 없었다. 반면 2020 금당고·복성고 원본은 #1985의 changed-files 경로에 있어 이번 인계 후보에서 제외했다. #956 미조회 예외는 그대로다.
- PR을 올리기 직전에 **최신 main 전진과 열린 PR 경로**를 다시 확인하고, `git diff --check`·staged diff를 통과하며 보호 규칙상 merge 가능한 경우에만 **plan PR 병합**한다. 병합됐다면 **새 파일 6개의 원격 main Git blob SHA를 각각** 커밋 파일 SHA와 대조한다. 병합 불가이면 그대로 OPEN 상태로 다음 담당자에게 넘기고 사실대로 적는다.
