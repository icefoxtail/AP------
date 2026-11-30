# 2026 금당고 고2 2학기 중간 기하 유사2 — SVG production 재감사

- 기준: `main` `104bf0ce3699281aaedcfb1baab522fefc106b08`; 현행 시험지 `archive/exams/similar/high/h2/2mid/26_금당고_2학기_중간_고2_기하_유사2.js`.
- 범위: **20문항 × P/S 별도 = 40축**. 기존 `VISUAL_AUDIT.md` 및 공식 JSON 30개를 보존했다. 기존 감사의 상세 점·선·원본 변형 판정을 재대조하고 신규 제작 축을 추가하지 않았다.
- 열린 PR: 147건의 실제 파일 목록, 합계 3,735경로(목록 API 성공 146건), 현재 두 대상 직접 충돌 0. #956의 목록 API 422는 해당 PR의 base/head Git 비교로 대상 경로 차이가 없음을 별도 확인했다.
- 이번 변경: 기존 JSON 중 인용문이 40자를 넘었던 26개의 `sourceQuote`만 현행 발문 중 **정확히 12~40자**로 교체. 기존 4개는 유지. `conic`, `points`, `lines`, `segments`, `graphPlan`, `panels` 등 **도형 관련 사양 변경 0**.
- 표의 PLAN은 실제로 존재하는 공식 실행형 plan을 의미한다. 아래 정적 판정은 기존 SVG/원문/plan 필드를 비교한 것이며 신규 엔진 렌더·화소 검수의 통과를 뜻하지 않는다.

## 문항별 P/S 독립 감사

| q | 문제(P) | 해설(S) | 수학 재검산 및 원본 비교 |
|---|---|---|---|
| 01 | EXEMPT — 장축 끝점의 차는 식에 직접 있음 | EXEMPT — 중심·장반경 계산 | 중심 (2,-1), 세로 장반경 6, 차 **12** |
| 02 | EXEMPT — 꼭짓점 두 좌표가 제공됨 | EXEMPT — 주축 길이의 단순 차 | x=-3,5, 주축 **8** |
| 03 | EXEMPT — 초점·준선이 수치로 명확함 | PLAN `q03-solution` — F·V·준선 거리 시각화 | F(5,0), 준선 x=-1, V(2,0), 거리 **3** |
| 04 | EXEMPT — 완전제곱으로 정해짐 | PLAN `q04-solution` — 세로 포물선의 초점 위치 | (x+3)²=8py, p=2, b=-3, 합 **-1** |
| 05 | EXEMPT — 초점거리의 제곱 공식 | PLAN `q05-solution` — 두 세로 초점 | 중심 (1,-2), c²=7, (2c)²=**28** |
| 06 | PLAN `q06-problem` — 점근선 둘과 x=9 | PLAN `q06-solution` — 밑변·높이 관계 | 밑변 12·높이 8 → 넓이 **48**; 기출의 수평선 변형과 다름 |
| 07 | EXEMPT — 타원·접점·직선 조건이 문자로 완결 | PLAN `q07-solution` — 접선과 x=1의 교점 | 접선 3(x-1)/25+(y+1)/5=1 → **y=4** |
| 08 | EXEMPT — 접선의 평행 조건은 대수식 | PLAN `q08-solution` — 쌍곡선과 평행 접선 | 접선 기울기 3√2/a=√2/2 → **a=6** |
| 09 | PLAN `q09-problem` — AG와 BH 공간대각선 | PLAN `q09-solution` — 두 벡터 방향 | 내적 4, 각 길이 2√3 → cosθ=**1/3**. 기출 PNG는 AG·CF를 강조 |
| 10 | EXEMPT — 외부점에서의 두 접선은 계산 가능 | PLAN `q10-solution` — 포물선과 접점 2개 | m의 방정식 3m²-2m-2=0, 합 **2/3** |
| 11 | PLAN `q11-problem` — 삼각형·무게중심 G | PLAN `q11-solution` — 초점·준선 등거리 | yA+yB+yC=12, AF+BF+CF=**18**. 기출 G=F는 유사에서 G(0,4)로 변경 |
| 12 | PLAN `q12-problem` — AH와 BD의 3차원 각 | PLAN `q12-solution` — 정사영 OH·45° | AH=√3a/2, BD방향 성분 a/(2√2) → cosθ=**1/√6**. 기출은 BC와 비교 |
| 13 | PLAN `q13-problem` — 타원·포물선의 공통 P | PLAN `q13-solution` — 두 접선 기울기 | mP=1, mE=-b²/(2a²)=-2 → a²=18,b²=72, 합 **90**. 기출 4x와 혼동 금지 |
| 14 | PLAN `q14-problem` — 법선 l과 재교점 R | PLAN `q14-solution` — 중점 M·초점 F | R(9,-6), M(5,-2), F(1,0), MF=**2√5** |
| 15 | PLAN `q15-problem` — 타원·원과 거리차 | PLAN `q15-solution` — F′·C의 거리 | F′(-4,0), CF′=13 → t=**5**. 문제축의 대표 배치는 답을 표시하지 않음 |
| 16 | PLAN `q16-problem` — 네 교점 사각형 | PLAN `q16-solution` — 평행한 현 두 개 | x=13,15; 길이 10,18; 간격 2 → 넓이 **28** |
| 17 | PLAN `q17-problem` — 접선·좌표축 삼각형 | PLAN `q17-solution` — 최소 넓이 접점 | x₁y₁≤9, 넓이 162/(x₁y₁)≥**18** |
| 18 | PLAN `q18-problem` — 접선·준선·수평선 | PLAN `q18-solution` — 직각변·빗변 | 둘레 (4+2√2)p=12+6√2 → p=3, 초점-준선 거리 **6** |
| 19 | PLAN `q19-problem` — 항구·기지국·공장과 도로 | PLAN `q19-solution` — 초점·준선 최단 경로 | x²=16y, B(-3,8), 최단 경로 **12**. 기출 조건과 다름 |
| 20 | PLAN `q20-problem` — 두 접선·마름모 | PLAN `q20-solution` — 접선 절편 삼각형 | k=4, t=64, 삼각형 넓이 **32√2**. 기출의 고정 타원과 달리 매개 t |

합계: **REQUIRED 24축**(P12/S12), **BENEFICIAL 6축**(P0/S6), **EXEMPT 10축**(P8/S2), 총 **40/40**. 계획 파일은 문제 12개·해설 18개 = 30개. EXEMPT 파일을 가짜 실행형 JSON으로 세지 않았다.

## 원본·기존 SVG와 정적 도형 불변성

- 현행 JS의 직접 연결 SVG **30/30 존재**. SVG 슬롯은 해당 P/S plan의 q 번호와 일치한다. 원본 시험지 PNG/SVG의 좌표·교선·수치와 유사판을 구별한다.
- 원본 기출 q09 PNG에서 강조한 공간선분은 AG와 CF이고, 현행 유사판은 AG와 BH다. 원본 q11/q12/q13의 조건·그림도 유사판과 수치/대응선이 다르다. 이 차이는 출처 변형이지 현재 유사 plan의 오류로 처리하지 않는다.
- 기존 `VISUAL_AUDIT.md`의 원본 충돌 목록(q06·q09·q11~q16·q18~q20)과 정적 대응 판정을 재확인했다. 기출 `-v2`/`-v3` 변형 SVG 및 원본 PNG를 현행 유사 SVG 대신 사용하지 않는다.
- 직접 연결 SVG에서 흰 전체 배경 `rect fill="#fff"`가 **26/30**에 존재. 나머지 q09·q12의 3차원 그림 4개는 해당 rect가 없다. 26개만 `ENGINE_CAPABILITY_PENDING: TRANSPARENT_CANVAS_OPTION` 대상으로 남긴다. 기존 SVG나 도형 엔진은 이번 범위에서 변경하지 않았다.
- 기존 공식 plan 30개의 `sourceQuote`·`sourceConditions[].mappedTo`·`newVisualInformation`을 현행 JS 및 실제 JSON 필드와 다시 대조하고, 인용문 외 모든 JSON 필드의 구조적 동일성을 기준 main과 비교했다.

## 검증·제작 상태

- 정확 인용(12~40자 및 원문 부분 문자열) **30/30 PASS**; `mappedTo` 실제 필드 **30/30 PASS**; `newVisualInformation` **30/30 PASS**.
- 도형 사양 불변 **30/30 PASS**(`sourceQuote` 필드만 제외한 기준 main JSON과 구조 동일). `STATIC_FIELD_PARITY` 및 `DRAWN_FEATURE_PARITY`는 이전 `VISUAL_AUDIT.md`와 직접 연결 SVG 요소 대조에 근거한 정적 판정 **30/30**.
- 공식 `plan-lint.cjs --shallow`: **30/30 PASS**(두 폴더 총 38/38, FAIL/SKIP 0). 공식 full lint: **30/30 PASS**(합계 38/38, FAIL/SKIP 0). 렌더는 lint의 대체가 아니다.
- 공식 `render-plan.mjs`의 q06 문제축 실제 Chromium(158.0.8127.0) 재시도: **ARCHIVE_BOUND 1/1**, `figure-solution.svg` 임시 생성. 기본 브라우저 경로에서 먼저 난 `ARCHIVE_PREFLIGHT_FAIL`은 실행 바이너리 지정 후 해결했다. 이어 발생한 `MATH_TYPESET_INCOMPLETE`는 로컬 MathJax 정식 파일 누락(희소 체크아웃)을 복원해 해결했다.
- 나머지 공식 계획 **29건은 RENDER_NOT_RUN**(이번 사이클에서 실제 렌더 실행 없음). q06만 엔진 생성 성공이며 30개 전체 픽셀 패리티 PASS가 아니다. 임시 렌더 산출물은 Git에 넣지 않았다. 학생 화면·390px·A4 눈검은 별도 `NOT_RUN`.
- JS·기존 SVG/PNG·원본·엔진 코드 변경 없음. Windows 로컬 큐와 수작업 SVG 사용 없음.
