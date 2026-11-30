# 고1 기출 SVG production PLAN_ONLY — 2020 매산여고·순천여고 1학기 기말 (2026-11-30)

## 착수·중복·충돌 확인

- 이번 사이클은 정확히 **2개**: `archive/exams/original/high/h1/1final/20_매산여고_1학기_기말_고1_기출.js` 및 `20_순천여고_1학기_기말_고1_기출.js`. 직전 2020 금당고·매산고 **PR #3854**는 완료 보고를 근거로 재작업하지 않았다.
- 착수 원격 `main=60d8edc959c273a7e8fe8f247cec835db9f3082a`. 열린 PR **157건**의 제목·본문 조회 및 실제 변경 파일 확인. 일반 파일목록 API **156/157건**, **3,789개 경로**. PR **#956**은 일반 파일목록 조회 오류로 REST `pulls/956/files?per_page=20&page=1..7`에서 **133/133개** 실제 파일명을 복원했다. 최종 **157/157건, 3,922개 경로(고유 3,746개)** 중 두 정확한 JS stem, 두 공식 production plan stem, 신규 운영 감사 문서 경로 직접 충돌 **0**.
- 공식 `production/plans/<exact stem>/` 경로와 기존 고1 운영 감사에서 이번 두 시험지 완료 기록·공식 plan 파일 **0**. 학생 JS에 연결된 과거 SVG는 **기존 자산**이지 실행형 공식 plan으로 허위 집계하지 않는다. Windows 큐 사용 없음.
- 원본 JS Git blob: 매산여고 `ee4f18bb4d6352bcfbeb1e855adfcd739333d6dd`(22문항), 순천여고 `181d165276de3c2d020bb206cc348d8d0df95d7b`(23문항). 두 파일 모두 `standardCourse=수학(상)`; 중복 ID·빈 풀이·정답 없음 **0**.
- 읽은 정본: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{visual-svg,common,git-evidence,outcome-method-review,typebank-figure-plan-execution}.md`, **실제 현행** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 작도·수직선·출처 계약. 별도 작업용 희소 worktree, 루트 main 및 기존 작업을 변경하지 않았다.

## 전 문항 P/S 독립 감사: 45문항 × 2축 = 90축

| 시험지 | 문항 / P+S | 현행 P PNG | 현행 S SVG | 현행 그림 충족 축 | EXEMPT | 신규 plan 필요 축 |
|---|---:|---:|---:|---:|---:|---:|
| 2020 매산여고 | 22 / 44 | 1 | 19 | 19(P 1 + S 18) | 24(P 21 + S 3) | **1(S q13)** |
| 2020 순천여고 | 23 / 46 | 3 | 22 | 25(P 3 + S 22) | 21(P 20 + S 1) | 0 |
| **합계** | **45 / 90** | **4** | **41** | **44** | **45** | **1** |

- `production/plans/20_매산여고_1학기_기말_고1_기출/VISUAL_AUDIT.md`에 **44/44축**, `production/plans/20_순천여고_1학기_기말_고1_기출/VISUAL_AUDIT.md`에 **46/46축**을 문제/해설의 서로 다른 이유와 문항별 독립 계산으로 기록. 기존 그림의 실제 학생 화면 품질을 새로 PASS했다고 주장하지 않는다.
- **45/45문항** 발문·보기·정답·해설을 다시 풀어 해의 경계·등호·부호·경우·점의 방향을 확인했다. 독립으로 구성한 SymPy 계산 검증 **45/45 PASS**(첫 실행의 부동소수점 비교로 인한 검사 코드 오탐 5개는 정확 유리수로 보정 후 재검증; 원본 JS와 수학 결론 무변경).
- 핵심 계산 예: 매산여고 q03 `−2≤a<3`, q09 P(−3,1)·M(1,5), q10 거리제곱 최솟값 30, q12 면적 이등분 `k=2√3`, q13 D(17,−8)·E(3,10)·F(−18,−1)·G(2/3,1/3), q14 마름모 `a=−5,−1`, q21 `3/8`. 순천여고 q04 일치되는 `a=−2` 제외, q09 `a<−2`, q11 두 근 `−1/3,1`의 바깥 구간, q16 열린 끝 `a_{max}=−2`, q18 `2+2√10`, q20 접힌 중심 (3,−6), q23 접선 기울기 `2,1/2` 및 이등분 `m=2/3`.
- 원본 문제 PNG **4/4 직접 열람**: 매산여고 q20의 A/B/C 순서와 좌표, 순천여고 q11 아래로 열린 포물선과 근 −3·1, q18 원과 x/y축 절편, q20 접기 전·후 원호 및 현 PQ/접점. PNG는 선명도에 차이가 있으나 주어진 점·선·방향을 식별 가능했다. **390px·A4 축소 실견은 NOT_RUN**.
- 현행 연결 참조 **45/45 실존**. 연결 SVG **41/41 XML 파싱·`role=img`**, `title` **40/41**, `desc` **40/41**. 오래된 버전 포함 두 자산 폴더의 SVG **81/81 XML 정상 파싱**. 원본 PNG **4/4 규격 확인**. 실제 SVG의 텍스트 좌표와 루트 viewBox를 정적 대조하여 **매산여고 q13 1개** 확정 결함 외 현재 연결된 40 SVG에서 직접 좌표 월경 탐지 0. 텍스트 실제 폭·자간·겹침·폰트 렌더는 이 검사에 포함하지 않는다.

## 신규 공식 실행형 plan: 매산여고 해설 q13 한 건

- 현행 `assets/images/20_매산여고_1학기_기말_고1_기출/q13-solution.svg`는 **viewBox `0 0 1100 540`**인데 `D(17,−8)`의 `<text x="1167.50" y="359.00">`가 화면 밖에 있다. `<title>`과 `<desc>`도 없음. 수학값은 맞지만 결정적인 D 좌표 라벨을 제대로 보여 주지 못한다. 기존 파일을 고치거나 새 SVG를 수작업으로 만들지 않았다.
- 새 `archive/tools/geometry-equation/production/plans/20_매산여고_1학기_기말_고1_기출/q13-solution.plan.json`: **`construction-spike-v1`**, 원문 A/B/C를 `SOURCE_POINT`, D/E/F를 **각 변의 3:2 EXTERNAL `DIVISION_POINT`**, G를 `CENTROID`로 구성. 학생에게 계산상 결정적인 원래 삼각형 3변, 연장선 3개, 외분점 삼각형 3변, 7점과 D/E/F/G의 좌표 라벨을 도형 필드에 넣었다. 해설 S 전용이므로 기존 P 슬롯·선공개 금지에 영향 없음.
- 현행 발문에서 연속 발췌한 `sourceQuote` **27자, 1/1 PASS**. `sourceConditions` **3/3 발문에 직접 일치**, `mappedTo` **9/9 실제 JSON 필드 존재**, `displaySegments.refs` 및 `coordinateLabels` 참조 무결성 **PASS**. 좌표·외분 방향·중심 관계의 `DRAWN_FEATURE_PARITY` **정적 1/1 PASS**, 수학 계산 D/E/F/G **4/4 일치**.
- 공식 `plan-lint.cjs --shallow` **1 OK / FAIL 0 / SKIP 0**, `plan-lint.cjs` **full 1 OK / FAIL 0 / SKIP 0**. full 검증의 종속성은 공식 잠금 파일 SHA와 동일한 NotoSansKR.ttf, MathJax SVG, CindyJS 및 SymPy 1.14.0, mpmath 1.3.0로 확인했다. **full lint는 실제 SVG 렌더·화면 잘림 검사가 아니다.** 새 plan은 렌더/연결 전이므로 학생 화면 결함은 **OPEN**이며, 720×540 안의 실제 라벨 배치가 성공할지 확인되지 않았다.
- **수직선 sourceQuote 예외:** 현행 `number-line-figure-v1` 최상위 허용 필드는 `capability`, `numberLine`, `pointNames`, `numberLineCaption`, `caption`, `accessibilityDescription`, `sourceConditions`, `newVisualInformation`이며 **`sourceQuote` 없음**. 넣으면 `NUMBER_LINE_FIGURE_PLAN_INVALID`; 이 capability에 대해서는 sourceQuote 원문 증거를 감사서에 따로 둔다. 이번 신규 작도 q13은 해당 예외가 없어서 JSON에 유효한 sourceQuote를 포함했다.

## PLAN_ONLY 검증 경계·병합 범위

| 항목 | 결과 |
|---|---|
| 45문항 P/S 독립 감사 | **90/90축 기록** |
| 수학 원문·정답·풀이 | 문항별 45/45, SymPy 45/45 PASS |
| 기존 문제 PNG | 4/4 직접 열람·원문 대조 |
| 현행 SVG 정적 | XML·role 41/41, title·desc 40/41, q13 기존 잘림 OPEN |
| 신규 q13 sourceQuote·mappedTo·정적 도형 패리티 | 1/1 · 9/9 · 1/1 PASS |
| 신규 q13 shallow/full lint | 각 **1 OK / 0 FAIL / 0 SKIP** |
| 실제 신규 SVG 렌더·PNG, Chromium, 렌더 픽셀 패리티, PC·390px 학생 화면, A4 PDF·잘림, JS 그림 신규 연결·게시·운영 노출 | **NOT_RUN (사용자 PLAN_ONLY 지시)** |

- 변경은 **정확히 4개 신규 파일**: 매산여고 `q13-solution.plan.json` + 매산여고·순천여고 각각 `VISUAL_AUDIT.md` + 이 운영 감사서. 기존 JS·SVG·PNG·엔진·테스트·다른 시험지/라인은 수정하지 않았다. 기존 레거시 그림의 정적 결함 1건은 후속 렌더에서 고친 뒤 공식 연결해야 한다.
- 이 문서의 기술 검사는 PR 제출 전에 수행한 결과다. PR 번호·정상 병합 SHA·원격 파일별 blob은 원격 확인 이후 별도 종료 보고에서만 확정한다. main 반영은 실제 학생 배포·시각 품질 확인과 구별한다.

## 다음 사이클 우선 후보 (이번에는 전수 감사·제작하지 않음)

1. `archive/exams/original/high/h1/1final/20_효천고_1학기_기말_고1_기출.js` — 현재 조회 **23문항 / 예상 46축**, 기존 완료 감사·공식 stem plan 없음, 열린 PR의 정확한 경로 충돌 0.
2. `archive/exams/original/high/h1/1final/19_강남여고_1학기_기말_고1_기출.js` — 현재 조회 **25문항 / 예상 50축**, 기존 완료 감사·공식 stem plan 없음, 열린 PR의 정확한 경로 충돌 0.

합계 예상 **48문항 / 96축**. 다음 작업자는 착수 시 다시 최신 main·열린 PR 전체 실제 변경 경로·기존 감사/plan·현행 JS/이미지/inline 그림을 재조회하고 충돌·기완료면 비충돌 대상으로 교체해 정확히 두 시험지만 감사한다. 본 문서의 후보 상태를 미래의 완료 증명으로 사용하지 않는다.
