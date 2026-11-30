# 2019 팔마고·2020 매산고 고1 2학기 중간 원본 SVG production PLAN_ONLY 1사이클 — 2026-12-01

## 기준선·선정·PR 충돌 격리

- 착수 `origin/main` **`9c40e1044167f5d4a3678fd49eb998a44b10331f`**. 직전 **PR #4003 MERGED**를 GitHub 메타데이터에서 직접 확인하고 금당고·복성고의 기존 6파일·OPEN을 수정하지 않았다. 작업 중 main 이동은 PR 직전에 별도로 재조회한다.
- 우선 요청된 두 exact stem만 감사했다. `archive/exams/original/high/h1/2mid/19_팔마고_2학기_중간_고1_기출.js` **21문항**, `archive/exams/original/high/h1/2mid/20_매산고_2학기_중간_고1_기출.js` **20문항**. 두 파일의 id 1~21/1~20 중복 없음. 팔마고 `standardCourse`는 **수학(하) 11 / 수학(상) 10** 혼재, 매산고는 **수학(하) 20/20**이므로 임의 통일하지 않았다.
- 두 exact stem의 기존 공식 `archive/tools/geometry-equation/production/plans/<stem>/` JSON·`VISUAL_AUDIT.md` **0**. 다른 위치의 레거시 `_plans`·4-slot·figure-ledger는 공식 production plan이 아니다. 기존 시험지 JS, 자산·메타, 시각 출력·다른 작업자 파일과 Windows 큐를 변경하지 않았다.
- 본 작업 전 읽은 지침: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`, `docs/agents/typebank-figure-plan-execution.md`, 체크아웃의 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` 중 각 capability 계약(수직선·집합 그림 포함). 학생 화면·렌더를 추가하지 않는 이번 사용자 PLAN_ONLY 범위가 우선이다.
- 열린 PR **188건** 제목·본문/changed-files 확인 시도, changed-files **187/188 성공**, 조회 성공 경로 **4,004개 / 고유 3,822개**, 이번 신규 대상·정확한 plan/audit 경로와 교차 **0**. **#956 조회는 HTTP 422 `diff is taking too long to generate`**, 해당 PR만 경로 대조 증거 부족이므로 **EVIDENCE_DEBT/OPEN**. `#1985`의 **2020 금당고·복성고 원본 2mid JS** 경로는 다른 작업으로 보존하며 이번 두 exact stem은 포함되지 않는다. #1405 4-slot·기존 OPEN/Draft 역시 비대상이다.

## 전 문항 P/S 독립 감사·기존 자산

| 시험지 | 문항/P+S | P 연결 PNG / EXEMPT | S 정적 EXISTING / 새 BENEFICIAL / EXEMPT | S 연결 SVG |
|---|---:|---:|---:|---:|
| 2019 팔마고 2mid | 21 / 42 | 2 / 19 | 10 / **3** / 8 | 11 (q03은 기존 예시 보완) |
| 2020 매산고 2mid | 20 / 40 | 1 / 19 | 9 / **1** / 10 | 9 |
| **합계** | **41 / 82** | **3 / 38** | **19 / 4 / 18** | **20** |

- 각 시험지 exact stem의 `VISUAL_AUDIT.md`에 **41개 qid마다 P와 S 두 축을 별도 판정**하고, 정답·해설의 실제 수학 근거를 행마다 기재. 수학(상) 혼재를 문항별 보존했다. 추가로 SymPy 및 유한집합·순열 전수 열거 **42계산 그룹/42 PASS**(팔마고 22, 매산고 20). 이는 41문항 전체의 형식증명·도판 출력 PASS와 다르다.
- 연결 P PNG **3/3 존재·magic/IHDR 확인**: 팔마 `q14.png` 485×475·`q17.png` 1045×570, 매산 `q05.png` 933×513. **문제 신규 plan 0**; 정답/풀이를 P에 선공개하지 않는다.
- 연결 S SVG **20/20 존재·XML 파싱·루트 `role="img"`·`<title>`·`<desc>` 20/20**. 팔마 q03의 SVG 내부 `<image>` 1개와 q17의 2개(**3개 내장 래스터**)는 구조 확인만 가능하다. 매산 연결 SVG에는 내장 `<image>` 0개. 기존 이미지의 실제 시각 패리티를 정적 태그 검사로 PASS라 하지 않는다.
- **기존 SVG 정적 관계의 OPEN과 새 정보**: 팔마 q03-S는 연결 SVG에서 **k=-3 한 사례**만 표현되어 `A⊂B, A≠∅` 전체의 닫힌 `[-4,-2]` 경계를 보여 주지 못한다. q18-S는 `(0,8)`과 `a=8` 중근 허용·정수 `1..8`을 새로 구별해야 하며, q20-S는 A∩B/A−B/B−A **세 원소 영역**의 구분이 도움이 된다. 매산 q15-S는 `155/2<k≤193/2`의 두 경계/19개 자연수를 시각화하면 도움이 된다. 새 JSON은 렌더·JS 연결되지 않은 **후속 OPEN**으로 유지한다.
- 원본 시험지 PDF·스캔 바이트 대조는 실제 권위 원시 자료 부재로 **EVIDENCE_DEBT**. 현행 JS와 연결 SVG/PNG의 정적 정보·수학은 검증했지만, SVG 출력 픽셀·문구 잘림·라벨 교차·PC/390px/A4 품질은 **NOT_RUN**.

## 신규 공식 solution plan 4개·능력 계약

| exact stem / qid | 공식 capability | 그려지는 새 정보 |
|---|---|---|
| `19_팔마고_2학기_중간_고1_기출/q03-solution.plan.json` | `number-line-figure-v1` | `k∈[-4,-2]` 양 끝 **CLOSED**, 기존 k=-3 단일 사례 보완 |
| `19_팔마고_2학기_중간_고1_기출/q18-solution.plan.json` | `number-line-figure-v1` | a의 (0,8] **OPEN/CLOSED**, 정수 1~8, 별도 중근 경계 a=8 |
| `19_팔마고_2학기_중간_고1_기출/q20-solution.plan.json` | `set-diagram-figure-v1` (`VENN`) | A∩B={5,7}, A−B={6,9}, B−A={8,10}; 구하는 B−A만 의미상 색칠 |
| `20_매산고_2학기_중간_고1_기출/q15-solution.plan.json` | `number-line-figure-v1` | `155/2<k≤193/2` 끝점과 정수 k=78~96 **19개** |

- 네 계획의 `caption`·`accessibilityDescription`은 실제 풀이 관계를 풀어 쓰고, `sourceConditions` **11개**와 그 `mappedTo` **25/25** 실제 JSON 경로·`newVisualInformation` **8항목**을 대조했다. 캡션만으로 나타내지 않고 숫자·끝점·원소·영역·정수점 등 엔진이 그리는 필드에 연결했다.
- 공식 GUIDE에서 `number-line-figure-v1`·`set-diagram-figure-v1` **top-level `sourceQuote`는 허용되지 않으므로 4개 모두 의도적 미기재**. 구형/다른 capability의 12~40자 인용 요구를 스키마 금지 축에 억지로 적용하지 않는다. 현행 JS의 발문과 해설로 각 조건의 수학 근거를 재대조했다.
- 엔진 **정적 모델 4/4**: `solveNumberLineFigure`로 q03 `[-4,-2]`, q18 `(0,8]`·정수 8개와 점 8, 매산 q15 `(77.5,96.5]`·정수 19개를 계산; `solveDiagram`은 원소 6개 중 `B−A`의 원자 영역 cell2만 선택하고 5·7/6·9/8·10의 소속이 정확함을 반환. 이것은 **실제 SVG `DRAWN_FEATURE_PARITY` 검사가 아니다**.
- 새 **ENGINE_CAPABILITY_PENDING 0**(현재 지원 모델만 사용). 다만 정수점 19개의 실제 화면 간격 등은 렌더를 금지한 이번 사이클에서 확인할 수 없어 별도 **RENDER_NOT_RUN**, 후속 실제 그림 단계의 품질 판정이 필요하다. 기존 타 시험지의 ENGINE_CAPABILITY_PENDING은 계속 OPEN이다.

## 검증·격리·NOT_RUN

| 검증 | 실행 결과 |
|---|---|
| 현행 원본 `node --check` | **2/2 PASS**; id 41개 unique, 과목 혼재 보존 |
| 독립 SymPy·조합/순열 계산 | **42/42 PASS** (팔마 22, 매산 20) |
| 계획 JSON·조건 경로·정적 엔진 모델 | **4/4**, sourceConditions 11·mappedTo 25/25·newVisualInformation 8 |
| 공식 `ops/claude-batch/plan-lint.cjs --shallow` | **4 OK / 0 FAIL / 0 SKIP** |
| 공식 `ops/claude-batch/plan-lint.cjs` full | **4 OK / 0 FAIL / 0 SKIP** |
| 공식 비렌더 `tests/plan-lint-notes.test.mjs` | **7/7 PASS**, FAIL 0, SKIP 0 |
| 연결 정적 자산 | PNG IHDR **3/3**, SVG XML·role·title/desc **20/20** (3 embedded images는 시각 내용 미확인) |
| `git diff --check`·staged diff | 커밋·PR 제출 직전 확인. 최종 변경은 **신규 JSON 4+VISUAL_AUDIT 2+본 감사 1=7 텍스트 파일만** |

**PLAN_ONLY에서 반드시 NOT_RUN:** 엔진 개발·수정, 공식/임의 SVG 렌더 및 복구, PNG·SVG 생성/교체, JS 이미지 연결, Chrome·학생 PC/모바일·390px·A4·PDF·인쇄·배포 검증, 생성 SVG의 픽셀/그려진 특징 `DRAWN_FEATURE_PARITY`. `XML_STATIC_PASS`와 `DRAWN_FEATURE_PARITY_PASS`를 동일시하지 않는다. 시각 렌더가 필요한 비렌더 외 테스트는 실행하지 않았다.

## 이어받을 OPEN·다음 두 후보

- **종전 OPEN 전부 보존**: #956 변경 경로 조회 422/EVIDENCE_DEBT; **2019 복성고 2mid q16-S `STATIC_PARITY_OPEN`**(기존 SVG ㄱ 행의 **원명제·역 표기가 서로 반대**, title/desc 부재; 형식 논리 3열 표 `ENGINE_CAPABILITY_PENDING`), 금당 q18-S·복성 q17·q19-S 미렌더/미연결. 2022 효천고 1mid q14-S 매핑 부채; 2020 순천고 1mid q12-S 접점·순천여고 1mid q23-S 경우 분리; 2019 순천고 1mid q06·q10-S, 순천여고 1mid q10·q22·q20-S의 정적 표시/접근성; 2019 매산고 1mid q05-S·매산여고 1mid q23-S 미렌더; 매산여고 1mid q13-S 12³/10³ 격자 ENGINE_CAPABILITY_PENDING; 강남여고 1mid q12-S k=3 접점 미렌더. 이 사이클의 **팔마 q03·q18·q20-S, 매산 q15-S**도 렌더·연결 후속 OPEN이다. 타 Draft·기존 PR/자산/4-slot 변경 금지.
- **다음 우선 후보(미착수, 후속 최신 main/OPEN PR 전수 재확인 필수)**: `archive/exams/original/high/h1/2mid/20_매산여고_2학기_중간_고1_기출.js`와 `archive/exams/original/high/h1/2mid/20_순천고_2학기_중간_고1_기출.js`. 착수 기준 두 정확한 stem의 공식 production plan/감사 **0**, 조회 성공 187개 OPEN PR의 직접 변경 경로 0이다. #956 조회 예외로 전체 충돌 부재를 증명한 것은 아니다. 2020 팔마고 같은 시기 exact JS는 실제 main에 **없어** 후보에서 제외했다.
- PR 전 최신 main 전진·해당 7경로의 직접 중복·`git diff --check`·실제 HEAD/base를 재확인한다. 보호 규칙을 우회하지 않고 조건이 맞으면 정상 plan PR 병합 후 **신규 7파일을 각각 원격 main blob SHA와 대조**한다. 병합/원격 대조 실패나 승인 차단은 NOT_DONE/OPEN으로 인계한다.
