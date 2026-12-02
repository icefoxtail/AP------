# 고1 2022 강남여고·금당고 1학기 기말 기출 SVG production plan 감사 (2026-11-30)

## 범위·원격 충돌 증거

- 모드 **PLAN_ONLY**, 원본 기출 정확히 두 시험지만. 직전 2026 팔마고·효천고는 PR #3796 병합 SHA `65d8c1eff4f052b46c45dc127a883e0c032e82bd`로 완료되어 재처리하지 않았다.
- 최초 fresh fetch `origin/main`: `31217f332aba0a17671e135ac4ef0c4b63d3767c`. 대상 `archive/exams/original/high/h1/1final/22_강남여고_1학기_기말_고1_기출.js` **24문항**과 `22_금당고_1학기_기말_고1_기출.js` **21문항**. 둘 모두 `standardCourse`는 `수학(상)`, 예외 0.
- 열린 PR **137/137** 제목·본문 조회. 변경 파일 목록 **136/137** GitHub 공식 API로 모두 읽었다. #956은 API `422 diff taking too long`로 명시적 실패하여 실제 `base=053329c40948e8d18a4c0121bf4c7d9be6ef7c3b`, `head=2464f200c8dedba00918f254206b876df9c7d07c`의 `git diff --name-only` **133경로**를 직접 추출했다. 총 **3,806개 경로 항목** 확인. 대상 두 JS·각 원본 이미지 경로·해당 공식 plan 디렉터리 경로와 직접 충돌 **0**.
- `production/plans/<stem>/`와 `docs/operations`의 기존 감사 검색에서 두 stem의 기존 공식 plan **0**, 기존 완료 감사서 **0**. 이번 작업용 브랜치는 `work/h1-22-gangnam-geumdang-1final-plan-20261130`이며 원본 JS·원본 SVG·PNG·타 라인은 수정하지 않았다.
- 최신 `AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `git-evidence.md`, `outcome-method-review.md`, 실제 `production/AUTHOR_GUIDE.md`의 construction 및 수식·캡션·source 계약을 적용. Windows 로컬 큐 사용 **0**.

## 전 문항 P/S 독립 감사와 이미지 대조

- 강남여고 **24문항·48축**: P `REQUIRED(기존 PNG) 4 / EXEMPT 20`, S `BENEFICIAL(기존 SVG) 20 / BENEFICIAL(신규 plan) 1 / EXEMPT 3`. 신규는 **q12 해설** 한 건. 상세 24행, 각 축의 이유·독립 검산은 [강남여고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/22_강남여고_1학기_기말_고1_기출/VISUAL_AUDIT.md)에 기록.
- 금당고 **21문항·42축**: P `REQUIRED(기존 PNG) 1 / EXEMPT 20`, S `BENEFICIAL(기존 SVG) 21`. 신규 plan **0**: 이미 학생용에 연결된 21개 SVG의 역할·구성 요소와 풀이를 대조한 뒤 보존. 상세 21행은 [금당고 VISUAL_AUDIT](../../archive/tools/geometry-equation/production/plans/22_금당고_1학기_기말_고1_기출/VISUAL_AUDIT.md).
- 합계 **45문항 / P 45 + S 45 = 90/90축**, `REQUIRED(기존) 5`, `BENEFICIAL(기존) 41`, `BENEFICIAL(신규) 1`, `EXEMPT 43`, `ENGINE_CAPABILITY_PENDING 0`. 판정되지 않은 축 **0**. 신규 실행형 공식 plan **1**, 기존 plan 수정 **0**.
- 기존 학생용 참조 **46개/46개 파일 존재**: 문제 PNG **5개**(강남여고 q13·15·16·17, 금당고 q16) 실제 픽셀 직접 확인; 해설 SVG **41개**의 파일별 경로·구성요소·`title`·곡선/선/원 표식을 정적 조사했다. 기존 PNG의 발문과 접점·축·점 위치를 비교했으나 **새로운 렌더/학생 화면 검수는 아니다**.
- 기존 강남여고 q10 합성 해설 SVG의 루트에 `<title>`·`<desc>`가 없는 점은 확인된 접근성 후속 항목. 금당고 q16 기존 문제 PNG는 원 두 개와 x축만 표현하므로 P/Q·수선발의 실물 가독성은 후속 확인 대상. 이번 PLAN_ONLY에서 기존 자산이나 JS를 직접 고치지 않는다.

## 신규 공식 plan·수학·정적 패리티

`archive/tools/geometry-equation/production/plans/22_강남여고_1학기_기말_고1_기출/q12-solution.plan.json`

- 공식 capability `construction-spike-v1` / `PLANE_FIGURE_v1`. 해설에서 반사한 직선 `l:3x−y−4=0`, 반사한 원 중심 `C=(−3,−13)`, 반지름 `√5`를 `SOURCE_LINE`·`SOURCE_POINT`·`CIRCLE_CENTER_RADIUS`에 정확한 typed scalar로 넣었다. 원을 지나가는 직선이 아닌 **중심을 지나 넓이를 이등분하는 직선**이 핵심이다.
- 독립 수학 검산: 반사 전 원 중심 `(3,−k)`, 반사 후 `(-3,k)`. 직선 대칭은 `3x+y=4` → `3x−y=4`. `3(−3)−k=4` ⇒ `k=−13`. plan 실제 중심 좌표와 선 계수 대입 `3(−3)−(−13)−4=0`을 별도 확인, `r²=5`는 원의 방정식과 일치.
- `sourceQuote`: q12 실제 `solution`에 연속으로 존재하는 **32자**; `sourceConditions` **3/3**, `mappedTo` **14/14** 실제 필드 경로 존재. 각 조건의 좌표·계수·반지름을 독립 대조. `newVisualInformation` **2/2**는 plan의 실제 **점 1·직선 1·원 1**에 결속. `caption`과 `accessibilityDescription` 각각 작성, 숨긴 답을 P축에 넣지 않음. 정적 `DRAWN_FEATURE_PARITY` **1/1 PASS**(생성 이미지의 물리적 선 위치·겹침까지 보증하는 렌더 판정이 아님).

## 검증 결과 및 PLAN_ONLY 경계

| 검사 | 결과 |
|---|---|
| JS 배열·자산 경로 확인 | **45/45문항**, 자산 참조 **46/46 존재**, 문제 5 PNG 실물 대조·해설 41 SVG 정적 관찰 |
| 원문 수학 독립 검산 | **45/45** 계산 근거를 두 시험지 VISUAL_AUDIT.md에 기록, 고난도 수학 추가 독립 SymPy 교차 계산 포함 |
| 공식 JSON 파싱 및 `sourceQuote` | **1/1 PASS**, sourceQuote 32자 완전 일치 |
| `sourceConditions`·`mappedTo` | **3/3 조건**, **14/14 경로** 존재·의미 대조 |
| 정적 DRAWN_FEATURE_PARITY | **1/1 PASS** — 점 1·선 1·원 1 및 반지름·중심이 plan 데이터에 있음 |
| 공식 `plan-lint.cjs --shallow` | **1/1 OK**, FAIL 0, SKIP 0 |
| 공식 `plan-lint.cjs` full | **1/1 OK**, FAIL 0, SKIP 0; 최초 폰트 의존성 부재로 FAIL 1, 공식 `setup-spikes.mjs`로 고정 npm·Python·해시 검증 폰트 설치 후 최종 재실행 PASS. 초기 실패를 PASS로 바꾸어 세지 않음 |
| 실제 SVG 엔진 렌더·신규 PNG | **NOT_RUN** (사용자 PLAN_ONLY 제한) |
| 학생 PC·390px 화면·A4 | **NOT_RUN** (사용자 PLAN_ONLY 제한) |
| 학생 JS 새 그림 연결·운영 시각 게시 | **NOT_RUN** (범위 밖) |
| 손 SVG·원본 JS·기존 자산 변경 | **0** |

## PR·병합·원격 확인

변경은 신규 공식 실행형 JSON 1개 + 시험지별 공식 감사서 2개 + 이 운영 감사 문서 1개, 총 **4파일**만이다. PR 병합 및 원격 blob readback 확인을 완료한 뒤 외부 결과를 아래 인계 보고에 명시한다. **문서 자체만으로 병합 완료나 렌더 완료를 주장하지 않는다.**

## 다음 1사이클 후보 (선정만, 제작 금지)

1. `archive/exams/original/high/h1/1final/22_매산고_1학기_기말_고1_기출.js` — 이번 확인 시 **20문항**, 기존 P PNG 3개·S SVG 18개.
2. `archive/exams/original/high/h1/1final/22_매산여고_1학기_기말_고1_기출.js` — 이번 확인 시 **22문항**, 기존 P PNG 1개·S SVG 19개.

두 stem은 이번 `origin/main`에서 공식 plan·완료 감사가 없고, 열린 PR 137건의 변경 파일 경로와 직접 충돌 **0**이었다. 이 정보는 착수 시점의 근거이므로 다음 작업자는 새 원격 main과 열린 PR 전건을 다시 확인한다. 예상 **42문항·84축**, 다음 회차에서 재확정한다.
