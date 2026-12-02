# 2021 팔마고 고1 1학기 기말 — P/S 독립 SVG 감사 (PLAN_ONLY)

- 원문: `archive/exams/original/high/h1/1final/21_팔마고_1학기_기말_고1_기출.js` (`수학(상)`, 21문항·42축).
- 최신 작업 출발점: `968c68acd0ca3e5bdc26f1ee2e13867fcb9cdcf5` (실제 JS blob은 운영 감사서와 원격 blob 검증에 기록).
- P 기존 PNG q04·q14·q18과 기존 공식 엔진 SVG q21 (4). S 기존 SVG q04·q07·q09·q10·q11·q13~q18·q20·q21 (13). 새 계획은 S q05·q06·q19 (3)만 작성했다.

## 전 문항 21 × 문제(P) / 해설(S) 판정과 수학 대조

| qid | P 독립 판정·이유 | S 독립 판정·이유 | 원문·보기/서답/풀이 독립 검산 결과 |
|---|---|---|---|
| q01 | EXEMPT — 허근의 거듭제곱 식만 제시 | EXEMPT — 6주기 대수 계산에 공간 정보 불필요 | ω³=−1, ω⁶=1 → ω/2−1(⑤) |
| q02 | EXEMPT — 삼차식 인수분해 조건 | EXEMPT — 근의 합·곱과 i의 주기 계산만 필요 | `(x−1)(x²−2x+2)`, α+β=αβ=2 → −i+i=0(③) |
| q03 | EXEMPT — 두 다항식이 연립 조건 | EXEMPT — x=y, x=−3y의 대입·최댓값 비교만 필요 | x+y=±2√3 또는 ±2, M/m=−1(②) |
| q04 | EXISTING_PNG — 삼각형과 ∠A 이등분선 D의 배치 | EXISTING_SVG — BD:DC=13:5의 내분 관계 | AB=13, AC=5, D=(3/2,−3/2), AD=√130/2(①) |
| q05 | EXEMPT — 연립식에서 매개변수를 미리 분류하면 답 노출 | BENEFICIAL_PLAN `q05-solution.plan.json` — 판별식 분기로 생긴 두 개의 분리된 k구간 | `s=(9−k)/6`, `s(s+12)≥0` → k=1~9 또는 81~99, 9+19=28(①) |
| q06 | EXEMPT — 연립일차부등식의 값이 이미 모두 주어짐 | BENEFICIAL_PLAN `q06-solution.plan.json` — 두 반직선·교집합 정수의 포함/제외 | x≥−2, x<3 → −2,−1,0,1,2의 5개(④) |
| q07 | EXEMPT — 두 직선과 지나는 점이 수식으로 유일 | EXISTING_SVG — 교점 (1,3)을 지나는 추가 직선 | 기울기 −4, 새 직선 y=−4x+7, 절편 7(④) |
| q08 | EXEMPT — 평행조건의 계수식 자체로 충분 | EXEMPT — 두 후보 중 일치하는 직선을 제외하는 대수 확인 | a²=4, a=−2는 같은 직선 → a=2(①) |
| q09 | EXEMPT — 세 꼭짓점 좌표가 수심을 규정 | EXISTING_SVG — 두 높이의 교점 | y=−x+7, y=2x−9 → H=(16/3,5/3), a+b=7(③) |
| q10 | EXEMPT — 지름 양끝과 가변 직선만 지정 | EXISTING_SVG — 원의 중심과 직선의 수선 거리 | M=(−1,2), r=3√2, −5<k<7 → 정수 11개(②) |
| q11 | EXEMPT — 해설에서 구할 두 원분의 모양을 문제에 확정하지 않음 | EXISTING_SVG — 같은 원에서 현 PQ=OQ와 수직이등분선 | P=(1,1), Q의 x=±1/√2, m=1±√2 → 곱 −1(④) |
| q12 | EXEMPT — 좌표 이동 규칙의 참거짓 선택 | EXEMPT — 각 보기의 상수항·부호 대입 비교로 완결 | x축 대칭 결과 x−y+1=0, 보기 ⑤ 부호 오류 |
| q13 | EXEMPT — P는 직선 위 가변점, 문제에서 최소점을 선공개 금지 | EXISTING_SVG — A의 반사점 A′과 P의 일직선 조건 | A′=(2,4), P=(4,4), [ABP]=2(②) |
| q14 | EXISTING_PNG — P₁,P₂,Q₁,Q₂ 삼등분점과 S₁,S₂의 위치가 필수 | EXISTING_SVG — 삼각형과 사각형 넓이 분할 | `S₁+S₂=2x(x+6)/3`, 9≤x≤15, 차 6 |
| q15 | EXEMPT — 해집합의 a 조건을 문제에 미리 노출 금지 | EXISTING_SVG — 두 이차부등식 교집합의 경계 | `(x+1)(x−2)≥0`, `(x−a)(x−4)<0` → −1≤a<2 |
| q16 | EXEMPT — AB와 연장선 위 Q·내분점 P 모두 문자로 충분 | EXISTING_SVG — 내분점·외부 Q·중점 M의 위치 | Q=(27,10), P=(6,3), M=(33/2,13/2), α−β=10 |
| q17 | EXEMPT — 점(1,2)과 원을 문자로 규정 | EXISTING_SVG — 원에 그은 수직·비스듬한 두 접선 | x=1 또는 3x−4y+5=0 |
| q18 | EXISTING_PNG — 삼각형 ABC와 A′B′C′의 대응 위치가 필수 | EXISTING_SVG — 공통 중점에 대한 중심대칭 변환 | 대칭 중심(−1/2,1), 원 중심 (−3,−1)→(2,3), `(x−2)²+(y−3)²=9` |
| q19 | EXEMPT — 두 판별식의 매개변수 분류는 풀이 | BENEFICIAL_PLAN `q19-solution.plan.json` — 열린 −1·1과 정수 0 하나 | D₁=k(5k−4)≥0은 모든 정수, D₂=12(k−1)(k+1)<0 → k=0 하나 |
| q20 | EXEMPT — 절댓값 합이 9 미만인 범위는 문자로 충분 | EXISTING_SVG — −2,3 분기 및 양 끝 정수 | −4<x<5, 정수 최소 −3·최대 4, 차 7 |
| q21 | EXISTING_SVG — H,P,R,S와 도로 직선의 주어진 배치 | EXISTING_SVG — 도로로 내린 수선의 최단거리 | 도로 `2x+3y−36=0`, P(24,0)의 거리 12/√13, 총 `24+12/√13` m |

## 기존 자산 대조·신규 계획의 수학적 시각정보

- 원본 PNG **3/3 실물 확인**: q04의 A(0,4),B(−5,−8),C(4,1) 및 이등분선 D, q14의 직사각형 삼등분점 P₁/P₂/Q₁/Q₂와 넓이 영역, q18의 A/B/C와 A′/B′/C′ 좌표가 발문에 대응한다. q04·q14는 원본 스캔의 글자/선이 흐린 부분이 있어 **학생 화면 가독성은 NOT_RUN/EVIDENCE_DEBT**; 이 작업은 기존 원본 그림을 새 SVG로 교체하지 않는 PLAN_ONLY이다.
- q21 문제 연결 SVG는 원본 이미지를 덮지 않은 기존 엔진 산출물로, 정적 XML에서 H(0,0), P(24,0), R(0,12), S(18,0)의 점, HP 수평선, RS를 지나는 도로 사선을 각각 확인했다. 문제 그림에 수선의 발이나 정답 거리 표시가 없다. 현행 P+S 연결 SVG **14/14** 존재·XML·`role=img`·title/desc 확인. 두 축을 포함한 폴더 SVG **26/26 XML 파싱**(미연결 구버전은 내용/접근성 PASS 집계에 포함하지 않음).
- q05: 점 28개를 찍으면 capability의 integerPoints 상한 25를 넘으므로 **점 대신 SET의 두 유한 구간** `[1,9] ∪ [81,99]`를 실제 `numberLine.rows[0].pieces[0..1]` 필드에 배치했다. 두 구간의 개수 9+19는 직접 계산했고, **DRAWN_FEATURE_PARITY 정적 PASS**. 원문의 두 분기·100 미만 자연수 조건과 일치한다.
- q06: 첫 SET lo=−2 CLOSED, 둘째 SET hi=3 OPEN, RESULT integerPoints=true. 정수 −2,−1,0,1,2를 직접 대입. **DRAWN_FEATURE_PARITY 정적 PASS**.
- q19: 둘째 판별식 `12(k−1)(k+1)<0`에 대응하여 한 SET의 lo=−1 OPEN, hi=1 OPEN, integerPoints=true. 첫째 판별식과 `k+2≠0`도 본문에서 확인했다. **DRAWN_FEATURE_PARITY 정적 PASS**.
- `sourceConditions` **7/7**(q05 2·q06 3·q19 2), 내부 `mappedTo` 실제 경로 **10/10**(q05 4·q06 3·q19 3) 확인, 새 문제(P) plan **0**으로 정답 선공개 없음. 수직선의 원문·교육적 의미는 caption만의 허위 표기가 아니라 실제 SET 경계/정수점 필드에 존재한다.
- 원문 발췌는 원문 연속·12~40자 대조: q05 **32자** `만족시키는 실수인 $x,y$가 존재하도록 하는 100 미만`; q06 **23자** `다음 연립부등식을 만족하는 정수의 개수는?`; q19 **31자** `이차방정식 $x^2-kx-k(k-1)=0$은 실근을 갖고`. `number-line-figure-v1`은 **top-level `sourceQuote`를 지원하지 않음**. 계획에 그 키를 넣으면 `NUMBER_LINE_FIGURE_PLAN_INVALID`이므로 원문 근거는 이 감사서에 보존했고 **plan 내 sourceQuote 0/3(기능 비지원)**으로 분리한다. 엔진·lint 수정 없음.

## 축별 분모와 실행 상태

| 축 | 현행 연결 그림 | 신규 BENEFICIAL_PLAN | EXEMPT | 합계 |
|---|---:|---:|---:|---:|
| P | PNG 3 + SVG 1 | 0 | 17 | 21 |
| S | SVG 13 | 3 | 5 | 21 |

새 엔진 SVG/PNG 렌더, Chromium, PC·390px 학생 화면, A4/PDF·쪽수/잘림·실제 픽셀 패리티, JS 연결·배포는 모두 **NOT_RUN — 사용자 지정 PLAN_ONLY**. 기존 JS·PNG·SVG·엔진·타 작업·Windows 큐를 건드리지 않았다.
