# 고1 기출 SVG production plan — 2021 매산고·매산여고 1학기 기말 (2026-11-30)

## 선정·원격 충돌

- 정확히 두 시험지만 처리. 직전 2021 고흥고·금당고는 [PR #3826](https://github.com/icefoxtail/AP------/pull/3826)에서 MERGED(`ea4b63205d7d9c826556a3b0a2b4ebcf71640d9a`) 확인 후 재작업하지 않았다.
- 착수 시 원격 `main`: `bdff7a466908eb3f1b4ef20ef4dc40a610bbe116`. 열린 PR **146/146**의 제목·본문 및 변경 파일 **3,854경로(고유 3,684)** 확인. 오래된 #956은 일반 diff API 오류(422) 이후 파일 API를 20개씩 페이지 조회하여 **133/133** 복구했다. 두 exact stem JS·공식 plan·감사서와 직접 경로 충돌 **0**.
- PR 준비 직전 재조회한 `main`: `d548c8da766ca89c273bb4e9efaa2bf88f6b21b0` (전 최초 버전 대비 12개 커밋/10개 파일); 10개 변경 경로에 이번 범위와 직접 충돌 0. 현재 열린 PR **147건**, 이전 목록에서 #3828·#3825 제외, 신규 #3834·#3833·#3830의 변경 경로를 확인해 총 **3,875경로**, 이번 두 시험과 직접 충돌 0.
- 최종 게시 직전 다시 `main` `851da4c1faf879103a4fed61918345784a9038d1` 확인: 직전 대비 2커밋/17파일(중3 가산중·이수중 계획 및 감사서), 이번 범위와 직접 충돌 0. 열린 PR **146건**으로 감소(이전 확인 목록의 부분집합; 추가 신규 없음), 정확한 대상 경로 충돌 0.
- 대상 JS 및 blob:
  1. `archive/exams/original/high/h1/1final/21_매산고_1학기_기말_고1_기출.js` — `2dc46a73baa501a2b928957ec8985661c22bca52`, 20문항, `수학(상)`.
  2. `archive/exams/original/high/h1/1final/21_매산여고_1학기_기말_고1_기출.js` — `a5f7a761f54513a4edd449f8af7e34c5e10ecf26`, 22문항, `수학(상)`.
- 기존 정확한 stem의 공식 production plan 폴더는 최초 조회 때 모두 HTTP 404. 운영 감사 문서의 목록에 두 정확한 시험지명이 완료 대상으로 나오지 않았다. 다음 후보는 아래에서 별도 선정하며 제3시험지는 제작하지 않는다.

## 42문항/84축 전수 독립 감사

| 시험지 | 문항/P·S축 | P 기존 PNG | P 새 plan | P EXEMPT | S 기존 SVG | S 새 plan | S EXEMPT |
|---|---:|---:|---:|---:|---:|---:|---:|
| 21 매산고 | 20/40 | 1 | 0 | 19 | 20 | 0 | 0 |
| 21 매산여고 | 22/44 | 2 | 1 | 19 | 15 | 2 | 5 |
| **합계** | **42/84** | **3** | **1** | **38** | **35** | **2** | **5** |

- P/S별 총 판정 **84/84**. 기존 그림 충족 **38축**, 새 실행형 plan **3축(BENEFICIAL)**, 구체 사유가 있는 면제 **43축**, REQUIRED 미제작 0축. 각 축의 수학·교육적 이유와 문항별 정답 검산은 두 공식 `VISUAL_AUDIT.md`에 각각 20/22행으로 정리했다.
- 현행 JS의 42개 발문·선택지 또는 서답형 정답·해설을 독립 대조했으며 수학 정답 불일치 **0**. 추가 SymPy 연산/열거에서 매산고 q11 중심(-1,1),(3,5), q20 정수쌍 16개; 매산여고 q03 외분점(-5,15), q05 넓이 35/12, q17 두 직선 교점(-3,0), q22 세 점까지 외심 거리제곱 170/9 등을 확인했다.
- 기존 문제 PNG는 매산고 q06(대화·좌표), 매산여고 q10(원·삼각형), q16(원·선분) **3/3 실물 판독**. 기존 해설 SVG 연결 **35/35 파일 실재/역할·제목·설명 정적 확인**. 두 이미지 폴더의 모든 연결·미연결 SVG 변형 **60/60 XML 파싱 PASS**. 구버전 1개(매산여고 `q11-solution.svg`)에는 접근성 세 항목이 없으나 **미연결**이고 현행 `q11-solution-v2.svg`는 세 항목이 있다. 그 파일은 보존했다.
- SVG의 XML·제목·노드 검증은 실제 SVG 렌더/픽셀·학생 화면 패리티가 아니다.

## 신규 공식 plan 3개 (실행형 JSON)

1. `archive/tools/geometry-equation/production/plans/21_매산여고_1학기_기말_고1_기출/q03-solution.plan.json`: `construction-spike-v1/SOURCE_COORDINATE_AXES_v1`. 내분 P=(-1,3)와 외분 Q=(-5,15)를 각각 `DIVISION_POINT`으로 계산, Q-A-P-B의 실제 순서와 좌표를 표시한다. 원문으로 b=1, a=1 계산한 후의 해설 사례.
2. `.../q05-problem.plan.json`: `construction-spike-v1/PLANE_FIGURE_v1`. 정사각형 한 변 5를 `POLAR_POINT`와 치수선으로 드러내고, E,F는 `MIDPOINT`, P,Q는 `LINE_INTERSECTION`으로 구성한다. 임의의 좌표 배치임을 밝힌 동형 도식이며 **문제 화면에 정답 35/12·47 또는 P/Q의 계산 좌표가 없다**.
3. `.../q17-solution.plan.json`: `construction-spike-v1/SOURCE_COORDINATE_AXES_v1`. a=6일 때 `L:x+6y+3=0`과 `M:6x+y+18=0`을 각각 실제 선으로 보이고, `LINE_INTERSECTION`으로 I=(-3,0)을 만들어 x축 교차를 표시한다.

- 원문 `sourceQuote` 3/3 연속 일치, 문자수 **22/27/32** (각각 12~40). `sourceConditions.mappedTo` **31/31** 실제 수학 노드·그려지는 선분/치수·lineLabels 참조에 대응. 소스 인용과 모든 경로는 현행 JS blob 해시가 같은 자료로 검증했다.
- **DRAWN_FEATURE_PARITY 정적 3/3 PASS**: (q03) 두 비 1:2의 내·외분 위치; (q05) 길이 5·90도·중점·교점 도형 연산, 문제 정답 비노출; (q17) 직선 식·교점 I와 x축 관계. 수학 결과는 원 plan 연산 결과를 신뢰하지 않고 SymPy/별도 직접 식으로 대조했다.
- 기존 그림을 새 SVG로 교체하거나 JS에 `image`/`solutionImage` 링크를 추가하지 않았다.

## 공식 검사·미실행

| 검사 | 실제 결과 |
|---|---|
| 원본 JS 42문항 수학·답·해설 독립 검산 | 42/42 일치, 표시 결함 2곳 별도 기록 |
| 기존 PNG/연결 SVG 존재·비연결 SVG XML | PNG 3/3 직접 확인, SVG 연결 35/35, XML 60/60 PASS |
| `sourceQuote` 12~40자·원문 연속 일치 | 3/3 PASS |
| `sourceConditions.mappedTo`·실제 필드 | 31/31 PASS |
| 독립 수학·DRAWN_FEATURE_PARITY 정적 검증 | 신규 plan 3/3 PASS |
| 공식 `plan-lint.cjs --shallow` (3개 파일 명시 지정) | **3 OK / 0 FAIL / 0 SKIP** |
| 공식 `plan-lint.cjs` full (3개 파일 명시 지정) | **3 OK / 0 FAIL / 0 SKIP** |
| 신규 SVG 렌더·PNG 생성·Chromium·PC·390px 학생 화면·A4·픽셀 비교·JS 게시 | **NOT_RUN (PLAN_ONLY)** |

- 원격 source를 활용해 로컬 검증용 엔진 라이브러리와 공식 lint host를 격리 복원. `NotoSansKR.ttf`는 공식 `dependency-lock.json`의 **SHA-256 194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252** 대조 PASS. 엔진 고정 `runtime-package-lock.json`으로 `npm ci`를 수행했고 full lint 최종 3 OK. 초기 의존성 누락/잘못된 시야프레임 q17은 수정·복원 후 통과했으며 실패한 시도를 PASS로 세지 않았다.
- 현행 매산여고 q11의 `k\\ne0`와 q19의 `b\\ne2a`는 JS 문자열 안에서 TeX `\\ne`가 실제 LF+문자 `e`로 깨지는 **발문 표기 결함 2건**이다. 수학적 답 계산과는 별개이며 이번 계획 한정에서 **기존 JS 수정 금지**로 보존, 별도 JS 최소 교정 필요.
- 기존 시험지 JS·이미지/SVG·레거시·공식 엔진 소스·다른 라인·Windows 로컬 큐 변경 없음. 렌더 전이므로 학생에게 표시되는 최종 가독성·클리핑은 미판정이며 새 그림 게시는 후속 렌더 라인 책임.

## 다음 사이클 예비 후보 (이번 제작 밖)

1. `archive/exams/original/high/h1/1final/21_복성고_1학기_기말_고1_기출.js` — 22문항/44축, source blob `e9cdb479a50793ed2a46f297716e9637988a0231`.
2. `archive/exams/original/high/h1/1final/21_순천고_1학기_기말_고1_기출.js` — 22문항/44축, source blob `6a62867f3ac76bb1e92e0749bc8bd42c3037a511`.

선정 시점에 열린 PR 전건 변경 경로에 두 exact stem과 직접 충돌 0. **다음 작업 시작 시 반드시 새 `main`/열린 PR/기존 감사·공식 plan·실제 문항수를 다시 확인**하고 충돌·기완료면 대체한다. 신규 두 대상 제작은 하지 않았다.
두 예비 후보의 정확한 공식 production plan 폴더는 최종 `main`에서 각각 HTTP 404(미생성)이며, 열린 PR 충돌도 0이었다.
