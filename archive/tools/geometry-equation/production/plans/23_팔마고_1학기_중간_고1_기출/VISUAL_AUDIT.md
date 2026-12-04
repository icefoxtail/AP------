# 2023 팔마고 1학기 중간 고1 — 원본 P/S 독립 SVG 감사 (PLAN_ONLY)

- 기준 JS: `archive/exams/original/high/h1/1mid/23_팔마고_1학기_중간_고1_기출.js` (`main` 35a922c1559d81bef7204b141df81dc6b6778073). **22문항 / P 22축 + S 22축**. 현행 `standardCourse`: 공통수학1 **22/22**.
- 본표의 `EXEMPT`는 원본·현재 연결 그림·발문·해설·수학을 확인해 **신규 도판이 필요하지 않다**는 판정이다. 기존 PNG/SVG가 없다는 뜻이 아니다. `BENEFICIAL`은 해설 관계를 새 그림으로 명확하게 보여 주는 경우다.
- 기존 JS가 직접 연결한 문제 PNG 2개(q05·q19)와 해설 SVG 4개(q05·q07·q17·q20)는 **6/6 경로 존재**; PNG 원본 직접 열어 q05의 P-Q-R-O 직사각형 및 직선 기울기 −2, q19의 조립제법 빈 칸과 계수 순서 1,−2,−1,3 확인. SVG XML 4/4 통과, 루트 `role=img`, `<title>`, `<desc>` 존재. 원본·기존 SVG는 변경하지 않았다.
- 각 qid의 마지막 열은 해설 복사가 아닌 직접 대수·판별식·대칭성·극값 또는 SymPy 1.14 계산의 핵심 증거다. 이미지가 없는 계산형도 P와 S를 각각 평가했다.

| qid | 문제 P 독립 판정 | 해설 S 독립 판정 | 수학 검산·현행 그림 대조 |
| --- | --- | --- | --- |
| 01 | EXEMPT: 나머지정리 수식만으로 충분 | EXEMPT: 대입 한 줄 | `P(-1)=1` |
| 02 | EXEMPT: 복소수의 상등 | EXEMPT: 실수·허수 계수 비교 | `x=-2,y=1,xy=-2` |
| 03 | EXEMPT: 근과 계수의 관계 | EXEMPT: 합·곱 계산 | `(α+β)/(αβ)=3/1=3` |
| 04 | EXEMPT: 중근 판별식 | EXEMPT: 선형 정리 | `D/4=8-2k=0 → k=4` |
| 05 | EXEMPT: 연결 P PNG에 직사각형·수선·직선이 이미 있음 | EXEMPT: 연결 S SVG가 넓이 포물선·꼭짓점을 설명 | `S=a(4-2a)=-2(a-1)²+2`, 최대 `2`; PNG의 직사각형이 실제 축과 일치 |
| 06 | EXEMPT: 사차식의 대수 판별 | EXEMPT: 치환 분기 계산 | `t=x+1/x`에서 `t=1,-5`: 판별식 `−3,21`, 두 실근의 합 `−5`, 허근의 곱 `1` |
| 07 | EXEMPT: 조건만으로 부등식 판단 | EXEMPT: 연결 S SVG가 두 실교점의 모양을 설명 | `4-20k>0 → k<1/5`, 선택지 중 `0` |
| 08 | EXEMPT: 세제곱 계산 | EXEMPT: 합·곱 공식 | `x+y=2√2,xy=1`, 결과 `10√2` |
| 09 | EXEMPT: 전개 계수 계산 | EXEMPT: 항 차수별 합산 | `6−48+32=−10` |
| 10 | EXEMPT: 치환 항등식 | EXEMPT: 계수 비교 | `t=x−1`에서 `t³+7t²+9t+6`, 합 `22` |
| 11 | EXEMPT: 근과 중근 조건 | EXEMPT: 연립·판별식 계산 | `b-a²=9`, `a=3,b=18`, `k=54` |
| 12 | EXEMPT: 대칭식과 부호 조건 | EXEMPT: 공식 대입 | `x+1/x=4`, `x−1/x=2√3`, 결과 `30√3` |
| 13 | EXEMPT: 근의 일차변환 | EXEMPT: 비에타 계산 | `[(1−r₁)(1−r₂)]/4=3/2` |
| 14 | EXEMPT: 세 근 변환 진위 | EXEMPT: 역수·부호 치환 | ㄱ만 참; ㄴ은 모두 `−α,−β,−γ`가 근, ㄷ은 상수배 반례 |
| 15 | EXEMPT: 복소수 거듭제곱 | EXEMPT: 주기 계수 | `z⁴=−1,z⁸=1`, `n≡4(mod 8)`, 13개 |
| 16 | EXEMPT: 복소수의 근과 켤레 | EXEMPT: 3개 명제 대수 확인 | `ω²−ω+1=0`, 합 `1`, 켤레 역수 합 `−1`; 3개 참 |
| 17 | EXEMPT: f와 g의 정의를 텍스트로 제시 | EXEMPT: 연결 S SVG에 중심 구간 [1,3]의 양 끝값 비교가 있음 | `f=A(x−2)²−4A`, `min g=−3A=−3/2 → A=1/2`, `f(2)=−2` |
| 18 | EXEMPT: 다항식 나머지 | EXEMPT: 계수 결정 | `R=4x+3+(x−2)²`, `R(1)=8` |
| 19 | EXEMPT: 연결 P PNG가 조립제법 표를 정확히 제공 | EXEMPT: 순차 계수 계산 | 계수 `1,−2,−1,3` → 몫 `x²−1`, 나머지 `1`; PNG는 풀이 전 빈 칸만 표시 |
| 20 | EXEMPT: 그래프를 그리라는 과제이므로 P에 해답 그래프를 선공개하지 않음 | EXEMPT: 연결 S SVG에 꼭짓점·절편·x=3 안내가 있음 | `y=−(x−1)²+4`; 꼭짓점 `(1,4)`, 영점 `−1,3`, `f(0)=3`, 구간 최대 `4`·최소 `0` |
| 21 | EXEMPT: 사차식 근 관계 | EXEMPT: 켤레근과 상수항 계산 | `P=(x²+x−4)²+6>0`(실수), 네 근의 곱 `P(0)=22` |
| 22 | EXEMPT: 주어진 식만으로 추론 가능 | **BENEFICIAL**: 신규 `q22-solution.plan.json`, 세 변 같은 눈금으로 정삼각형 결론 명확화 | 인수분해 후 `Σ(a−b)²=0 → a=b=c>0`; `l²/S=9a²/(√3a²/4)=12√3` |

## 합계·신규 도판 패리티

- P: EXEMPT **22** / REQUIRED 0 / BENEFICIAL 0 / BLOCKED 0. S: EXEMPT **21**, BENEFICIAL **1**(q22) / REQUIRED 0 / BLOCKED 0. 총 **44축**.
- q22-S 신설 plan은 `construction-spike-v1`의 `PLANE_FIGURE_v1`로 작도된다. A=(0,0), B=(4,0), C=`POLAR_POINT(A,B,4,60°)`라는 **답과 무관한 대표 비례척도**를 사용하며 `|AB|=|BC|=|CA|=4`, 동일 길이 눈금 3개가 `planeMarks.equalLengths[0]`에 그려진다. 한 변의 `a`는 `planeMarks.expressionLabels[0]`에 표시된다. 실제 길이 4를 원문 조건이라고 주장하지 않는다.
- `sourceQuote`는 현행 q22 발문의 연속 부분 문자열(지원 capability). `sourceConditions[].mappedTo`는 실제 그려지는 node·segment·equalLengths 필드를 가리킨다. `newVisualInformation`의 정삼각형 눈금은 caption만의 약속이 아니라 `planeMarks` 출력 필드다. **DRAWN_FEATURE_PARITY(정적)**: 세 변의 벡터/길이·표식·답 비노출을 독립 검산 대상으로 삼는다.
- 기존 SVG의 XML/메타 확인은 실제 신규 렌더의 시각·픽셀 검증이 아니다. **신규 SVG 렌더, PNG, Chromium, PC·390px·A4·인쇄·학생 화면, 실제 시각/픽셀 패리티는 모두 NOT_RUN**. JS·자산 연결·엔진·4-slot/메타·Windows 큐 변경은 0.
