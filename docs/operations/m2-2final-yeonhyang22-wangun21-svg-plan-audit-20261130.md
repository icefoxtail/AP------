# 중2 2학기 기말 유사 — 2022 연향중·2021 왕운중 SVG PLAN_ONLY 1사이클 감사

## 기준·정확히 두 시험지 선정

- 기준 원격 `main`: `fd41ebee43cc3bae8c97d6395bff9a6bce3b9816` (2026-11-30). 직전 2023 신흥중·연향중 #3958 **MERGED** (`3ec03823f7a139f46a1487835327606dc68e0edf`) 및 기존 신규 7개 파일 재작업 없음.
- 출고 직전 원격 `main`이 `7deeadb87fbe1739865b06d266e3c47bd4ae7731`로 이동한 것을 재조회했다. 초기 기준과의 변경 8경로는 인쇄·클리닉·배치·관련 테스트이며 두 대상·공식 엔진·AUTHOR_GUIDE·lint 경로와 겹침 0. 새 원격 브랜치와 PR의 부모는 이동 후 최신 `main`으로 잡는다.
- GitHub 열린 PR **192건**의 제목·본문과 실제 변경 경로를 대조했다. 변경 파일 조회 **191/192건**, 총 경로 **4,020개 / 고유 3,827개**. 두 대상 stem의 **조회 가능한 직접 변경 경로 0개**. #956은 GitHub diff/files `422 not_available`로 조회가 불가능해 `EVIDENCE_DEBT`로 별도 유지하며 직접 충돌 없음 확정 범위에 포함하지 않는다.
- #3761은 2023 매산중 2final 유사의 JS·q21 문제 SVG·공식 production plan **3개 직접 경로**를 변경하므로 매산중은 제외. #1862(2025 신흥중 중3 2final 후보 JS/메타), #1893(2025 풍덕중 중3 2final 후보 JS/메타)은 아직 열려 있고 현행 `main`과 의미 충돌 해소 근거가 없어 해당 중3 범위에서 `SEMANTIC_CONFLICT_UNRESOLVED`; 금번 **중2 2022 연향·2021 왕운** 경로에는 직접 일치하지 않는다.
- 대상 현행 파일: `archive/exams/similar/middle/m2/2final/22_연향중_2학기_기말_중2_유사.js`, `.../21_왕운중_2학기_기말_중2_유사.js`.
- `main`의 각 `archive/tools/geometry-equation/production/plans/<stem>/`에는 기존 공식 plan·`VISUAL_AUDIT.md`가 없었다. JS 옆 `_plans/`는 **연향 10개·왕운 13개 레거시 문제용 plan**으로 공식 production plan 완료 수에 넣지 않았다. JS 옆 `.4slot.json`과 `.meta-*.json`도 production plan이 아니다.

## 직접 읽은 계약·전 문항 감사

- `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md` 및 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `stat-chart-figure-v1`·`DICE_TABLE`(직사각형 포함)·`TREE` 계약. 공식 검사기는 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`.
- 현행 JS를 실행 컨텍스트에서 읽어 확인: 연향 **23문항**, 왕운 **24문항**, 합계 **47문항·94축**. 두 시험 모두 100점, 연속 qid·중복 없음, 인라인 img/별도 본문 이미지 0. 연향 `standardCourse='중2'` 23/23; 왕운은 **빈 문자열 24/24**이므로 교육과정 값을 추정해 채우지 않았다.
- 기존 `image` P 연결은 연향 10·왕운 13, 합계 **23**; `solutionImage`는 0. 기존 SVG를 모두 실제 열어 `<title>/<desc>`와 발문·해설의 점·길이·배치를 대조했고 정적 XML·접근성 구조·Git blob 대조는 **23/23 PASS**. 단 왕운 q10의 **기존 SVG는 DE∥BC, JS 발문은 DF∥BC**라 의미 패리티는 23/23 PASS가 **아니다**. 실제 픽셀·렌더 패리티도 확인하지 않았다.
- 문항별 독립 P/S 판정·실제 계산과 부채 근거는 아래 두 파일에 47행 전부 기록했다.
  - `archive/tools/geometry-equation/production/plans/22_연향중_2학기_기말_중2_유사/VISUAL_AUDIT.md`
  - `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_기말_중2_유사/VISUAL_AUDIT.md`

| 시험지 | 문제 P 판정 (문항 수 일치) | 해설 S 판정 (문항 수 일치) |
|---|---|---|
| 2022 연향중 23문항 | KEEP 10 / TEXT 11 / SOURCE_VISUAL_GAP 2 | PLAN 3 / TEXT 19 / CONFLICT 1 |
| 2021 왕운중 24문항 | KEEP 12 / KEEP_CONFLICT 1 / TEXT 11 | PLAN 3 / TEXT 17 / CONFLICT 2 / REVIEW 2 |
| 합계 47문항·94축 | KEEP 22 / KEEP_CONFLICT 1 / TEXT 22 / GAP 2 | PLAN 6 / TEXT 36 / CONFLICT 3 / REVIEW 2 |

## 독립 검산·source 부채

- 연향 q10: 원시 JS는 '색칠한 두 초승달'을 요구하지만 기존 `image`도 인라인 그림도 없다. 6·8·10 삼각형과 초승달 정리를 전제하면 24이나 실제 칠 영역 지정 근거가 없어 **P=SOURCE_VISUAL_GAP**. 그림으로 임의 보충하지 않았다.
- 연향 q22: 정오각형 A~E 그림이 없는데 반시계 방향 이동을 요구한다. A→B→C가 반시계이면 합 2/7/12가 가능하여 **8/36=2/9**, A→E→D라면 C는 세 칸 뒤여서 합 3/8의 **7/36**. 방향 배치가 발문에 확정되지 않으므로 **P=SOURCE_VISUAL_GAP, S=CONTENT_CONFLICT_SOURCE**이며 해당 그림·확률표 plan을 만들지 않았다.
- 왕운 q10: 두 점 D,F가 AB 위에 있어 DF는 AB에 놓이는데 발문은 `DF∥BC`라고 했다. 비퇴화 삼각형에서 성립 불가. 기존 SVG·해설은 **`DE∥BC`**를 사용하여 그 수정 가정 아래에만 DB=20/3. 현행 JS와 SVG를 보존하고 **CONTENT_CONFLICT_SOURCE**로 기록했다.
- 왕운 q20: 세 학생의 개별 정답확률만 제시됐고 독립성이 명시되지 않았다. 23/24는 **독립이라는 추가 가정이 있을 때만** 가능한 계산. **SOURCE_SEMANTIC_DEBT**로, 이를 확정 사실로 만드는 시각 plan은 작성하지 않았다.
- 왕운 q11/q15: 실제 계산은 각각 선택지 ①의 12, 선택지 ⑤의 넓이 96으로 맞지만 현행 학생 해설에 `잠시 검토`, `선지 수정`, `완벽한 STRICT_VARIANT` 및 선택지 변경을 논의한 내부 메모가 남아 있다. **SOURCE_SOLUTION_PUBLIC_TEXT_DEBT**로 따로 명시한다.
- 왕운 q01/q02의 현행 `category=지수법칙`은 실제 닮음 문제와 불일치하고 `standardCourse` 24개가 빈 문자열인 점은 메타 소유 라인에 인계한다. 이번 PLAN_ONLY에서 메타·JS를 수정하지 않는다.
- 이 부채는 외부 화면·배포 완료로 잘못 해석하지 않으며, 이 작업과 무관한 기존 JS·SVG를 덮어쓰지 않는다.

## 신규 공식 production plan·계약·검증

- 연향 q16-S `stat-chart-figure-v1/TREE`: 서로 다른 동전 3개의 8경로 중 여사건 7경로 표시.
- 연향 q18-S `stat-chart-figure-v1/DICE_TABLE`: 2a+b=10을 만족하는 (2,6),(3,4),(4,2) **3/36**.
- 연향 q20-S `stat-chart-figure-v1/DICE_TABLE`: `colFaces=[1,2,3,4]`, `rowFaces=[1..6]`의 **4×6**에서 합 7 이상인 **10/24**.
- 왕운 q16-S `stat-chart-figure-v1/DICE_TABLE`: b가 2a의 배수인 (1,2),(1,4),(1,6),(2,4),(3,6) **5/36**.
- 왕운 q21-S `stat-chart-figure-v1/TREE`: 동전 앞/뒤 → 주사위 1~3·4~6 묶음 → 개별 눈의 **12** 경로 중 앞면·소수 2,3,5의 **3/12**; 수형도 2~5분기 계약을 따른다.
- 왕운 q24-S `stat-chart-figure-v1/DICE_TABLE`: 두 일차식 일치 조건 a=3b의 (3,1),(6,2) **2/36**.
- 독립 검증 코드는 6개 plan의 칠한 칸·수형도 강조 경로를 각 발문 조건에서 별도 재열거하여 모두 같은 집합·개수임을 확인했다. 통계 capability는 최상위 `sourceQuote`를 **허용하지 않으므로 6/6 생략**(위반 0). `sourceConditions` **16개**, 실제 plan 필드에 닿는 `mappedTo` **21개 경로**, `newVisualInformation` **12개**를 별도 정적 검사했고 누락 경로 0. 모두 S축이므로 문제에 답을 선공개하는 신규 P plan 0.
- 공식 lint 명령 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <위 6개 명시 JSON>`: **6/6 OK, FAIL 0, SKIP 0**. 같은 입력을 `--shallow` 없이 실행한 공식 **full 6/6 OK, FAIL 0, SKIP 0**. 두 시험 JS `node --check` 통과. `git diff --check`는 최종 변경 묶음에서 검사한다.

## 절대 미실행·변경 범위·인계

- **NOT_RUN (명시적 PLAN_ONLY 경계):** 실제 공식 렌더·실패 복구, 신규 SVG/PNG 만들기, 실제 학생 문제·해설 화면 PC/390px·A4·인쇄, 픽셀·화면 패리티, 게시/등록/배포. `plan-lint`와 기존 SVG 정적 검사를 렌더·학생 화면 PASS로 해석하지 않는다.
- 새 파일만 **9개**: 두 학교 공식 S plan 6개, 학교별 VISUAL_AUDIT 2개, 운영 감사서 1개. 기존 시험 JS·SVG·PNG·메타·4-slot·레거시 `_plans`·엔진 소스·Windows 큐·publication follow-up·타 작업 보존.
- 다음 **잠정 후보 두 건**: `21_신흥중_2학기_기말_중2_유사.js` 및 `21_연향중_2학기_기말_중2_유사.js` — 기준 PR 경로 스캔에서 stem 직접 중복 0, 기준 `main` 공식 production plan·기존 운영 감사 미확인. 다음 착수 때 fresh main/열린 PR 전체, 수학·원본·SVG 존재와 공식 plan 중복을 다시 대조해 충돌 시 교체한다. #956 예외는 지속 기록.
- 정상 PR 병합 뒤 **신규 9개 각각**의 원격 `main` Git blob SHA를 실제로 재조회하여 로컬 Git blob과 대조하고, 확인한 수량·결과를 최종 보고한다. 병합 자체는 렌더·학생 공개 완료가 아니다.
