# 2021 복성고 고1 1학기 기말 기출 — P/S 독립 감사 (PLAN_ONLY)

- 현행 JS: `archive/exams/original/high/h1/1final/21_복성고_1학기_기말_고1_기출.js`
- `main` 출발점: `104bf0ce3699281aaedcfb1baab522fefc106b08`; JS blob: `e9cdb479a50793ed2a46f297716e9637988a0231`
- 교육과정 `수학(상)`; 22문항, 문제 22축·해설 22축(총 44축).
- 기존 실제 연결: 문제 PNG 2개(q17, q22), 해설 SVG 15개. 연결 SVG의 존재·XML·루트 `role="img"`·title/desc를 정적으로 확인했다. 연결되지 않은 옛 SVG 변형 8개는 중복 제작 대상이 아니다.
- `EXEMPT`는 축마다 계산 내용에 비해 시각적인 새 정보를 주지 않는 경우, `EXISTING`은 현행 JS가 이미 그림을 가리키는 경우이다. `BENEFICIAL_PLAN`은 아직 렌더·게시되지 않은 신규 공식 JSON이다.

## 22문항 × P/S 판정 및 독립 수학 대조

| 문항 | 문제 그림(P) 판정·독립 사유 | 해설 그림(S) 판정·독립 사유 | 수학 검산의 결정적 값 |
|---|---|---|---|
| q01 | EXEMPT — 복소근의 대칭식은 식·보기로 완결 | EXEMPT — 근과 계수 계산을 도형으로 옮길 이점 없음 | α+β=−2, αβ=2, 값 0(③) |
| q02 | EXEMPT — 허근의 3주기 수열은 문자로 충분 | EXEMPT — 33묶음 소거와 마지막 항만 계산 | 1+ω+ω²=0, 합 1(⑤) |
| q03 | EXEMPT — |x−1|<3이 문자 조건 자체 | EXISTING_SVG — 양끝 열린 구간·정수점을 수직선으로 구분 | −2<x<4, 정수 5개(③) |
| q04 | EXEMPT — A, B 좌표가 직접 주어짐 | EXISTING_SVG — Δx=5, Δy=−5의 직각 삼각형 | AB=5√2(③) |
| q05 | EXEMPT — 두 점과 미지 a가 식에 명시됨 | EXISTING_SVG — 한 직선 위 세 점의 관계 | y=−3x+1, a=4(④) |
| q06 | EXEMPT — 한 점과 직선식이 명확 | EXISTING_SVG — 수선의 발과 거리 해석 | |−2−4+1|/√5=√5(②) |
| q07 | EXEMPT — 연립식 대입으로 해 개수 정의 | EXEMPT — 일차로 퇴화하는 k=0까지 분리하는 판별식 계산 | k=0,1,4; 합 5(⑤) |
| q08 | EXEMPT — 두 다항식만으로 경우를 나눌 수 있음 | EXEMPT — y=±2x 대입 후 값 비교가 핵심 | 각 경우 4x=±4√6, 2x+y=0; 최대 4√6(④) |
| q09 | EXEMPT — 두 부등식만으로 범위 결정 | EXISTING_SVG — x>3과 x<(a−1)/3의 상대 경계 | a≤10, 최대 10(②) |
| q10 | EXEMPT — 절댓값의 대수적 구간 조건 | EXISTING_SVG — t=|x|≥0 및 해 구간을 연결 | 0≤t<5 → −5<x<5, 폭 10(⑤) |
| q11 | EXEMPT — 세 점의 좌표와 변 AB가 주어짐 | EXISTING_SVG — AB 위 P의 최소 거리 위치 | 2(t+1)²+11, P=(−1,0), m+a=10(①) |
| q12 | EXEMPT — 주어진 A, B와 3:2 비로 유일 | EXISTING_SVG — 내분 P와 외분 Q의 다른 위치 | P=(−1,1), Q=(−7,13), PQ=6√5(⑤) |
| q13 | EXEMPT — 45° 기울기와 지나는 점으로 정의 | EXISTING_SVG — 기울기 1의 직각이등변 관계 | a=2,b=−2, a−b=4(①) |
| q14 | EXEMPT — 내분비·수직 조건이 문자로 명시 | EXISTING_SVG — C의 선분 내 위치와 수직선 | A=(−1,−3), C=(1,1), a−b=2(②) |
| q15 | EXEMPT — 평행 두 직선 식과 거리 제공 | EXISTING_SVG — 같은 법선의 수선 거리 | k=2,−8; 합 −6(③) |
| q16 | EXEMPT — 상자 수·남는 기념품 수는 대화 속 수치로 충분 | BENEFICIAL_PLAN `q16-solution.plan.json` — 두 부등식의 공통 정수 28~31을 단계별 수직선으로 확인 | 13(x−4)+1≤10x+42<13(x−3), 28≤x≤31, M+m=59(②) |
| q17 | EXISTING_PNG — 좌표·이등분 직선의 위치를 원본 그림이 제공 | EXISTING_SVG — 삼각형 APQ의 넓이와 교점 관계 | |OAB|=8, (4+k)²=10, a²=10(①) |
| q18 | EXEMPT — 내·외분비가 발문에서 규정됨 | EXISTING_SVG — E가 B 바깥, F가 AB 연장인 넓이비 | B=(0,0),C=(1,0),E=(−2,0),F=(2u,2v), k=6(③) |
| q19 | EXEMPT — i의 홀수 거듭제곱 곱은 대수 | EXEMPT — 두 항 곱 2의 거듭제곱만 필요 | n=2m,2^m=128 → n=14(④) |
| q20 | EXEMPT — 두 근의 위치를 값 a로 결정하는 식 | EXISTING_SVG — 길이 3/4일 때 정수 포함 차이 | a=1,3,2±2√2; 합 8(①) |
| q21 | EXEMPT — 삼차방정식 중근 조건이 대수 | EXEMPT — 공통근과 이차식 판별식 두 경우가 충분 | (x−1)(x²+ax+a), a=−1/2,0,4; 합 7/2 |
| q22 | EXISTING_PNG — 원본 OAB와 두 수선의 교점 P가 필수 배치 | EXISTING_SVG — 수선 두 개와 삼각형 OAP 높이 | P=(1,2), |OAP|=5/2 |

## 기존 자산·신규 plan의 정적 검증

- 문제 PNG q17은 O(0,0), A(4,0), B(3,4), 직선 `y=x+k`의 주어진 배치와 맞는다. q22는 O(0,0), A(4,3), B(−2,6), O와 A에서 내린 서로 다른 수선과 P를 표현한다. 둘 다 원본을 직접 열어 확인했고 보존했다.
- 연결 해설 SVG 15/15가 현행 JS 경로에 있고 정적 XML 파싱·루트 이미지 역할·제목·설명을 갖춘다. 이미지 폴더의 전체 23 SVG 모두 XML 파싱됨. 이는 신규 픽셀 렌더, 시각 겹침·가독성의 증거가 아니다.
- 신규 `q16-solution.plan.json`: 원문 27자 발췌 `모든 상자에 10개씩 담으면 기념품이 42개 남아`가 q16 발문에 연속 일치. `sourceConditions.mappedTo`는 SET 두 행의 실제 `lo/hi`와 RESULT의 `integerPoints` 3곳에 대응. x≤31과 x>27에서 교집합 정수 28,29,30,31이 생기는 정적 DRAWN_FEATURE_PARITY·독립 정수열거 **PASS**.
- **엔진 계약 예외:** 현행 `number-line-figure-v1`은 최상위 `sourceQuote`를 허용하지 않아 `NUMBER_LINE_FIGURE_PLAN_INVALID`로 거절한다(실제 초기 shallow lint에서 확인). 원문 인용을 이 문서에서 12~40자·원문 연속 여부로 검증하고 실행형 plan에는 엔진이 허용한 필드만 둔다. 엔진 소스·검사 기준을 바꾸지 않았다.
- `plan-lint.cjs --shallow`: q16 **1 OK / 0 FAIL / 0 SKIP**. `plan-lint.cjs` full: **1 OK / 0 FAIL / 0 SKIP**. full은 plan의 모델·구조 검사이지 새 SVG의 실제 렌더 검사 결과가 아니다.

## 상태 분리

| 분류 | 결과 |
|---|---|
| P/S 판정 | 22/22 + 22/22 완료. P=기존 PNG 2·EXEMPT 20, S=기존 SVG 15·BENEFICIAL_PLAN 1·EXEMPT 6 |
| 원문·보기/서답형 답·해설 독립 수학 검산 | 22/22 일치; q07 k=0 일차 퇴화, q20 정수 양끝 구분 포함 |
| sourceQuote 원문 연속 확인(감사서)·mappedTo·정적 시각정보 대조 | 1/1·3/3·1/1 PASS; plan 최상위 `sourceQuote`는 capability 계약상 비지원 |
| 신규 엔진 SVG 렌더, PNG 생성, Chromium, PC·390px 학생 화면, A4, 픽셀·잘림 검수, JS 게시 | **NOT_RUN — PLAN_ONLY** |

기존 시험지 JS·PNG·SVG·레거시·엔진·다른 시험지·Windows 로컬 큐에 쓰기 없음. 새 plan은 후속 렌더·실물 검수·학생 화면 연결 전까지 게시 완료가 아니다.
