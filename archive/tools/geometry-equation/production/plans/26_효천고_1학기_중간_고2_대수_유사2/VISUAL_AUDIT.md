# 2026 효천고 고2 1학기 중간 대수 유사2 — P/S 독립 감사

- 대상 JS: `archive/exams/similar/high/h2/1mid/26_효천고_1학기_중간_고2_대수_유사2.js`
- 기준 `main`: `83d10bcd8febafb899f9cbc8b195560600d986b2`; 원본 JS blob `a0455fa8f015cb226dc7a73ccd1b47b959e63ed9`.
- 23문항·46축을 **문제 P / 해설 S 별개**로 판정한다. 현행의 세 엔진 SVG는 연결 유지, 신규 공식 제작 plan은 해설 S축 3개다. legacy `*_plans` JSON과 실제 학생 연결은 새 공식 plan으로 간주하지 않는다.

| qid | P 판단 및 독립 사유 | S 판단 및 독립 사유 | 수학 검산·조건 대조 |
|---|---|---|---|
| 01 | EXEMPT — 지수 등식 | EXEMPT — 지수 법칙 단독 적용 | `3^(x−2)=3²`, `x=4` |
| 02 | EXEMPT — 로그·지수 항등식 객관식 | EXEMPT — 선지별 양변 비교 | ①~④ 참, `log_(1/3)9=−2`이므로 ⑤가 거짓 |
| 03 | EXEMPT — 주어진 상용로그 수치 | EXEMPT — 진수 비를 직접 역산 | `10x/2.5=100`, `x=25` |
| 04 | EXEMPT — 도·라디안 두 숫자 | EXEMPT — 비례환산 | `a=40,b=1/4`, 곱 10 |
| 05 | EXEMPT — 탄젠트·사분면 텍스트 | EXEMPT — 부호가 주어진 3:4:5 비 | 제4사분면, `sinθ=−4/5` |
| 06 | EXEMPT — 구의 겉넓이 공식 | EXEMPT — 반지름 분수 지수 계산 | `r=2^(5/2)`, `m+n=7` |
| 07 | EXEMPT — 두 지수가 자연수인 조건 | EXEMPT — 분모의 약수 겹침 | `n−1,n+1` 모두 12의 약수, `n=2,3,5` 합 10 |
| 08 | EXEMPT — 로그 연쇄 관계 | EXEMPT — 밑변환 분수 | `(1+a)/[ab(1+c)]` |
| 09 | EXEMPT — 4시간마다 80%라는 조건이 명확 | EXEMPT — 로그 감소율에 대한 반올림/올림 계산 | `n≥1.8060/0.0970≈18.62`, 첫 관측 19회=76시간 |
| 10 | EXEMPT — 제4사분면 부호 지정 | EXEMPT — 두 삼각식 제곱과 부호 조합 | `sinθ−cosθ=−√7/2` |
| 11 | EXEMPT — 지수 관계식 한 줄 | EXEMPT — 같은 밑의 지수 선형식 | `6(2/x+1/y+1/z)=4`, 답 `2/3` |
| 12 | EXEMPT — 문제의 수직선 B,C와 점근선은 문장에 설명됨 | **EXISTING** `q12-solution.svg` — A(4,12),B(4,0),C(4,−4)와 밑변/높이 표시 | `BC=4, AB=12, t=4, a=2`, 곱 8 |
| 13 | EXEMPT — `log₃(3n)` 조건 | EXEMPT — 자연수 4개 산술합 | `n=1,9,81,729`, 합 820 |
| 14 | EXEMPT — 실근과 매개변수는 식으로 완전 제시 | EXEMPT — 홀짝 부호 구분과 1~9 전수 수치 비교 | `n+k`: 최솟값 `−15(n=1)`, 최댓값 `8+2^(5/8)(n=8)`, 답 `197/8` |
| 15 | EXEMPT — 로그 두 곡선과 중점 직선이 발문에 정의됨 | **PLAN `q15-solution`** — 두 교점의 실제 배치와 중점 직선 | 근 `−9,−1`, 교점 `(−9,0),(−1,2)`, 중점 `(−5,1)`에서 `a=5/2` |
| 16 | EXEMPT — 두 조각 함수와 방정식은 독립적으로 완전 | **PLAN `q16-solution`** — 수평선 높이에 따른 교점 수 변화 | `f=n`/`n+2`, 높이 12에서 1개, `(12,20)` 2개, 20 이상 1개; `n=12,18,19`, 합 49 |
| 17 | EXEMPT — 조각 함수의 경계/부등식 문자 정의 | **EXISTING** `q17-solution.svg` — k 필요 범위와 정수 입력 구별 | `−1<k<−1/2`, `g` 첫 가지 사용; `a=−3,−2,−1,0`에서 `b` 각각 1,3,4,5개, 총 13 |
| 18 | EXEMPT — 사분면 부호 두 조건 | EXEMPT — cos 양수·tan 음수의 부호 판정 | 제4사분면 |
| 19 | EXEMPT — 로그 네 수의 대소만 질문 | EXEMPT — 밑변환 분수 직접 비교 | `Q=5/2>R=4/5>P=2/5>S=1/5` |
| 20 | EXEMPT — 로그부등식과 진수 조건 문자 명시 | **EXISTING** `q20-solution.svg` — 열린 구간 표현 | 밑 `1/3` 감소 방향 전환, `2<x<7/2` |
| 21 | EXEMPT — 지수 방정식 실근 비 | EXEMPT — `t=5^x`의 두 양근을 대수로 대조 | `r,r²`의 합/곱에서 `r=4`, `k=20`, 두 근 비 1:2 |
| 22 | EXEMPT — 네 로그와 조건 부등식 제시 | EXEMPT — `2<log_b a<3`의 역수 비교 | `1/3<P<1/2`, `Q=1/P,R=2P,S=P/2`, 따라서 `Q>R>P>S` |
| 23 | EXEMPT — A,B,C와 수직선/기울기−1 조건이 모두 발문에 주어짐 | **PLAN `q23-solution`** — 역함수 대칭·삼각형의 밑변/높이 | `AB=3√2` ⇒ `4^α−α=3`, 넓이6 ⇒ `4^α−log₄α=4`, 차 1; 검산 `α=1` |

## 현행 그림·실행형 필드 정적 대조

- 기존 세 SVG(`q12-solution.svg`, `q17-solution.svg`, `q20-solution.svg`)를 열어 엔진 표식과 `<title>`·`<desc>`의 실제 설명을 확인했다. q12의 점근선 −4/세 점, q17의 k 경계와 네 정수 a, q20의 양 끝 열린 해집합이 발문·해설과 일치한다. 자산 바이트는 변경하지 않는다.
- `q15-solution`: `graphPlan.curves[f,g,mid]`에 `log₃(−9/x)`, `log₃(x+10)`, `y=(x+7)/2`를 직접 지정하고 `overlays.points`에 두 교점과 중점 세 점을 놓았다. 중점이 실제 직선 위인지 독립 대입했다.
- `q16-solution`: `curves[left,right,twelve,twenty]`에 두 지수곡선, 수평선 y=12 및 y=20을 담았다. `(3,12)`이 접합점이며 관측 범위 외의 모든 무한 꼬리를 잘못 그렸다고 주장하지 않는다. 경계에서 `x=3`은 왼쪽 가지에 속하고 두 가지의 값이 같아 열린 점 오해를 피한다.
- `q23-solution`: 지수와 역로그, 기울기 −1인 직선, 점 A/B/C 및 수평 수선발 D(1,1)을 `overlays.points`, `segments`, `rightAngles`에 실제 배치했다. 평행선/직각/좌표는 수학적으로 정확하다.
- 계획별 원문 `sourceQuote`는 JS 해설의 연속 인용으로, 각 `sourceConditions[].mappedTo`는 plan의 실제 필드/배열·ID에 대응한다. `DRAWN_FEATURE_PARITY`는 해당 필드의 정적 존재와 수학 조건이 맞는지의 검사이며 렌더된 SVG 품질 PASS와는 별개다.
- 검증(공식 `plan-lint.cjs`): 대상 3 plan 모두 shallow **PASS 3/3**, full **PASS 3/3**. JS의 연속 원문 인용과 `sourceConditions[].mappedTo` 실제 필드/ID 정적 대조 **PASS 3/3**. 이 결과는 `DRAWN_FEATURE_PARITY`의 **정적** 검증이지 렌더된 품질 PASS가 아니다.
- 렌더 **NOT_RUN**(환경 차단): 같은 배치의 순천고 q10을 공식 `render-plan.mjs`로 시도했으나 `ARCHIVE_PREFLIGHT_FAIL`로 중단되었다. `/usr/bin/chromium`이 참조하는 실제 바이너리(`/usr/lib/chromium/chromium`)가 없고 공식 Playwright 브라우저 다운로드도 CDN HTTP 403이었다. 이 3 plan의 실제 렌더, PC/390px·A4 육안 확인 및 운영 JS 연결은 **NOT_RUN**으로 남긴다. 기존 자산은 유지한다.
