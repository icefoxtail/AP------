# 2020 순천여고 고1 1학기 기말 — P/S 독립 SVG production 감사 (PLAN_ONLY)

- 정본: `archive/exams/original/high/h1/1final/20_순천여고_1학기_기말_고1_기출.js`; **23문항 / 46축**, 모두 `standardCourse=수학(상)`.
- 현행 문제 PNG 3개(q11·q18·q20), 해설 SVG 22개(q01–q20·q22·q23). 연결된 25개 파일 모두 실제 존재. 문제와 해설 그림을 별개의 필요 판단으로 집계한다.
- `REQUIRED·기존`/`BENEFICIAL·기존`은 기존 그림이 그 축을 설명하는 것으로 판정했다는 뜻이며, 이 작업에서 재렌더·학생 화면을 PASS했다는 뜻은 아니다.

| qid | 문제(P) 판정·독립 근거 | 해설(S) 판정·독립 근거 | 원문/정답 독립 검산 핵심 |
|---|---|---|---|
| 01 | EXEMPT — 수직선 두 좌표와 거리 3만으로 양쪽 경우 정의 | BENEFICIAL·기존 `q1-solution-v2.svg` — 기준점 좌우 거리 3의 대칭 | |a+1|=3 → a=2,−4, 합−2(①) |
| 02 | EXEMPT — 지나가는 점과 기울기가 직접 명시됨 | BENEFICIAL·기존 `q2-solution-v2.svg` — 직선의 기울기와 축 절편 | y+1=−3(x−2) → 3x+y−5=0(④) |
| 03 | EXEMPT — 지름 양 끝점이 좌표로 주어짐 | BENEFICIAL·기존 `q3-solution-v2.svg` — 원의 중심·반지름과 지름 | 중심 (1,−2), r²=10 → (x−1)²+(y+2)²=10(⑤) |
| 04 | EXEMPT — 두 직선의 식만으로 평행 조건 충분 | BENEFICIAL·기존 `q4-solution-v2.svg` — 서로 다른 평행과 일치 경우를 구분 | a²=4; a=−2는 일치, a=2만 평행(④) |
| 05 | EXEMPT — 평행한 직선의 계수가 모두 식에 있음 | BENEFICIAL·기존 `q5-solution-v2.svg` — 두 직선 사이 수선 | |6−(−4)|/5=2(②) |
| 06 | EXEMPT — P의 직선 제약과 두 거리식이 명시됨 | BENEFICIAL·기존 `q6-solution-v2.svg` — 거리 같은 점의 수직이등분선 | a+b=2, a+2b=9/2 → (a,b)=(−1/2,5/2), b−a=3(③) |
| 07 | EXEMPT — AP:PB와 y축 위 조건이 수식으로 결정됨 | BENEFICIAL·기존 `q7-solution-v2.svg` — 내분점·y축 및 비율 | xP=(2+2a)/3=0 → a=−1(②) |
| 08 | EXEMPT — 무게중심 좌표와 중점 정의가 글로 완전 | BENEFICIAL·기존 `q8-solution-v2.svg` — 중선의 2:1 비율 | a+c=−3, b+d=9 → 중점 합 (−3+9)/2=3(⑤) |
| 09 | EXEMPT — 두 이차부등식·목표 닫힌 구간이 명시됨 | BENEFICIAL·기존 `q9-solution-v2.svg` — 두 해집합과 −2의 엄격한 배제 | [−2,5]∩{(x−4)(x−a)≥0}=[4,5] → a<−2, 최대 정수−3(①) |
| 10 | EXEMPT — 교점과 원점까지 최대 거리 조건이 식으로 결정됨 | BENEFICIAL·기존 `q10-solution-v2.svg` — 원점·교점과 그 수직 직선 | I=(3,4), OI=5, 최댓거리 직선 3x+4y−25=0(④) |
| 11 | REQUIRED·기존 `q11.png` — 발문이 아래로 열린 포물선의 **실제 그림**을 참조 | BENEFICIAL·기존 `q11-solution-v2.svg` — 바뀐 이차식의 두 근과 부호 | a<0, b=2a, c=−3a → cx²+bx+a=−a(3x+1)(x−1)≥0은 x≤−1/3 또는 x≥1(③) |
| 12 | EXEMPT — 두 함수의 높이 비교를 수식·주어진 구간으로 정의 | BENEFICIAL·기존 `q12-solution-v2.svg` — 아래로 열린 높이차와 두 근 | D(x)=−(x+1)(x−2), a=2,b=−3 → a+b=−1(②) |
| 13 | EXEMPT — O,A,B의 좌표·외분비·넓이를 명시 | BENEFICIAL·기존 `q13-solution-v2.svg` — A 바깥 외분점과 높이 | Qy=−3m/(n−m), 6m/(n−m)=4 → (m,n)=(2,5), 합7(④) |
| 14 | EXEMPT — 네 꼭짓점과 마름모 조건으로 좌표 결정 | BENEFICIAL·기존 `q14-solution-v2.svg` — 마름모의 같은 변·대각선 중점 | b=a+2, a=3 또는 −9 → ab=15 또는63; 보기⑤ |
| 15 | EXEMPT — 두 점·선분·직선 식이 완전 | BENEFICIAL·기존 `q15-solution-v2.svg` — 끝점에서 접하는 두 매개변수 경계 | F(A)=−6(k+1), F(B)=2−k → −1≤k≤2, M+m=1(④) |
| 16 | EXEMPT — 열린 x구간과 이차식이 명시됨 | BENEFICIAL·기존 `q16-solution-v2.svg` — 열린 우측 끝점의 극한 경계 | (x+1)²<9 for −2<x<2; a≤−2, 최대 정수−2(②) |
| 17 | EXEMPT — 제한 구간과 두 p값이 수식에 명시됨 | BENEFICIAL·기존 `q17-solution-v2.svg` — 좌단 최대·구간 안 꼭짓점의 두 경우 | g(−2)=4, g(1)=2 → 합6(③) |
| 18 | REQUIRED·기존 `q18.png` — 발문이 **원 그림**에서 축 교점을 읽도록 요구 | BENEFICIAL·기존 `q18-solution-v2.svg` — 등위선의 접점과 최대 방향 | 중심(2,2), r=2√2 → max(2x−y)=2+2√10(⑤) |
| 19 | EXEMPT — A,B 및 원의 방정식이 모두 숫자로 명시됨 | BENEFICIAL·기존 `q19-solution-v2.svg` — 원에서 AB까지 최장 수선 | C=(1,−2), r=√5, d(C,AB)=8/√5, AB=2√5 → 넓이13(③) |
| 20 | REQUIRED·기존 `q20.png` — 접는 현·원호의 앞뒤 배치를 그림과 같이 제시 | BENEFICIAL·기존 `q20-solution-v2.svg` — 중심 A와 접힌 A′, 수직이등분선 PQ | A=(1,−5), A′=(3,−6), AA′=√5 → 4d²=5(②) |
| 21 | EXEMPT — 다항식의 나머지 조건만으로 방정식을 정함 | EXEMPT — f(2)=−1, f(−1)=2의 연립 계수 비교가 가장 직접적 | p=−2, q=−1 → f(x)=x²−2x−1 |
| 22 | EXEMPT — 모든 실수 조건·k가 식으로 명확 | BENEFICIAL·기존 `q22-solution-v2.svg` — 접하는 경계와 이차항 0인 상수 경우 | A=1−k, 아래로 열림·D≤0, k=1 포함 → 1≤k≤4 |
| 23 | EXEMPT — 원·외부점·두 접선·y축이 글로 유일하게 지정 | BENEFICIAL·기존 `q23-solution-v2.svg` — 삼각형·접점·넓이 절반의 분할선 | 접선 y=2x−4, y=x/2+2; O=(0,0), E=(3,2), m=2/3 |

## 기존 원문 그림·SVG 정적 검증

- q11 PNG를 직접 열어 두 x절편 −3,1과 **아래로 열린** 포물선 방향을 확인했다. q18 PNG는 x절편 0,4 및 y절편 0,4의 원·P를 확인했다. q20 PNG는 원래 실선 원호, 접힌 점선 원호, P–Q 접는 현과 x축 접점 (3,0)의 상대 위치를 확인했다. 세 그림 모두 발문과 부합하며 새 PNG로 교체하지 않는다.
- 연결 SVG **22/22 XML 정상 파싱·`role=img`·`title`·`desc` 존재**. 정적 SVG 텍스트 위치의 바깥 좌표 탐지 **0건**. 실제 픽셀의 글자 겹침·선·화살표·색·모바일 판독은 **NOT_RUN**으로 분리한다.
- 축 집계: P 23 = 기존 REQUIRED 3 + EXEMPT 20; S 23 = 기존 BENEFICIAL 22 + EXEMPT 1. **46축 중 기존 충족 25, EXEMPT 21, 신규 부족 축 0**. 중복 플랜 0건.
- 본 시험지에는 신규 실행형 plan을 생성하지 않았다. `number-line-figure-v1` 정본은 최상위 `sourceQuote`를 받지 않으며, 수직선 sourceQuote 원문 대조는 감사서에서만 수행한다. 기존 SVG를 공식 plan이 있는 것으로 잘못 집계하지 않는다.
- 신규 SVG·PNG, 픽셀 패리티, PC·390px 학생 화면, A4 PDF·페이지 잘림, JS 연결·게시: **NOT_RUN (PLAN_ONLY)**. 원본 JS/기존 PNG·SVG/엔진 무변경.
