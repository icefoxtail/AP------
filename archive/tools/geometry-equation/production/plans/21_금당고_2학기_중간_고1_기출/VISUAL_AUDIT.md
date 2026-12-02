# 2021 금당고 고1 2학기 중간 원본 — P/S 독립 SVG production PLAN_ONLY 감사

- 원본 exact stem: `archive/exams/original/high/h1/2mid/21_금당고_2학기_중간_고1_기출.js`; 현행 22문항, P/S 44축, `standardCourse` 전 문항 `수학(하)`.
- `EXEMPT`는 **새 SVG production plan 불필요**이며 기존 연결 PNG/SVG의 유지와 분리한다. `BENEFICIAL`은 풀이의 결정적인 관계를 시각화하는 신규 실제 plan이 있다. `REQUIRED` 0, `BLOCKED` 0.
- 신규 공식 plan: `q09-solution.plan.json`(판별식이 0 이하인 닫힌 매개변수 구간), `q13-solution.plan.json`(조건으로 결정되는 일대일대응 h). 원본 JS·기존 자산·메타·엔진 변경 없음.

| qid | P 판정·독립 사유 | S 판정·독립 사유 | 수학 검산 핵심 |
|---|---|---|---|
| 01 | EXEMPT — 모임의 명확성 판단은 보기 문장으로 완결 | EXEMPT — 집합 판별 기존 SVG 유지 | 기준이 주관적인 ⑤만 집합 아님 |
| 02 | EXEMPT — 두 유한집합 원소가 명시됨 | EXEMPT — 교집합 기존 SVG 유지 | {2,3,5,7}∩{2,4,6,7}={2,7}, ③ |
| 03 | EXEMPT — 포함 관계가 유한 원소로 명시됨 | EXEMPT — 자유 원소 분류 기존 SVG 유지 | A−B={1,9}, 2²=4, ② |
| 04 | EXEMPT — 단일 양수 식의 최솟값 | EXEMPT — AM≥GM 등호 2x=2/x는 수식으로 충분 | 2x+2/x≥4, x=1에서 등호, ① |
| 05 | EXEMPT — 문장 기호의 역 명제 | EXEMPT — q⇒¬p의 명제 변환만 사용 | 역은 q→~p, ⑤ |
| 06 | EXEMPT — 조각함수 두 값 대입 | EXEMPT — 함수의 정의 구간만 판별 | f(1)=1, f(−1)=1, 합 2, ② |
| 07 | EXEMPT — 합성함수 한 값의 계산 | EXEMPT — g(3)=1, f(1)=4로 충분 | (f∘g)(3)=4, ② |
| 08 | EXEMPT — 진리집합의 포함·서로소 조건을 글로 제시 | EXEMPT — P⊂Q 및 Q∩R=∅ 기존 SVG 유지 | P⊂Q, R⊂Qᶜ, P∩R=∅, ⑤ |
| 09 | EXEMPT — 전칭명제 부정과 이차식의 조건 | BENEFICIAL — D≤0인 k의 닫힌 구간과 경계 2개를 신규 수직선 plan으로 표시 | D=4(k+3)(k−1)≤0, k∈[−3,1], ④ |
| 10 | EXEMPT — 최소원소의 경우 분류 텍스트로 완결 | EXEMPT — 최소원소별 개수 기존 SVG 유지 | 1×8+2×4+4×2+8×1=32, ④ |
| 11 | EXEMPT — 집합 원소 수 3개만 주어짐 | EXEMPT — 대칭차와 포함배제 기존 SVG 유지 | 50−2t=20 ⇒ t=15, 합집합 35, ③ |
| 12 | EXEMPT — 세 진리집합의 구간 표기 | EXEMPT — 두 포함관계 기존 SVG 유지 | a최대=−4, b최소=−4, 곱 16, ① |
| 13 | EXEMPT — f·g·h의 관계를 텍스트로 제공 | BENEFICIAL — h(2),h(4),h(6),h(8)의 순차 결정·잔여값을 신규 대응도에 표현 | h=(2→2,4→8,6→4,8→6), 8+2+6=16, ④ |
| 14 | EXEMPT — f·g의 개형 `q14.png` 필수 조건을 보존 | EXEMPT — 합성 분할 그래프 기존 SVG 유지 | f(g(x))=x의 구간별 교점 3개, ③ |
| 15 | EXEMPT — 열린/닫힌 구간 조건의 대수식 | EXEMPT — 세 구간의 서로소 관계 기존 SVG 유지 | A=(0,3), B=(7,9), C=[a−1,a+3], a=4,10,11, 비공집합 부분집합 7, ① |
| 16 | EXEMPT — 정수에 대한 다항식 값·소수 판정 | EXEMPT — n=3,7의 소인수 검사는 산술로 충분 | f(3)=17 소수, f(7)=65 합성수, 교집합 1개, ① |
| 17 | EXEMPT — 유한함수 원본 대응 그림 `q17.png` 유지 | EXEMPT — 합성 조건 대응 기존 SVG 유지 | 유일한 f,g 순열 후보에서 f(1)g(3)=4×2=8, ③ |
| 18 | EXEMPT — 역·대우 명제의 근집합/구간 비교 | EXEMPT — 두 조건의 구간 관계 기존 SVG 유지 | a,a+2∈{2,4,6,8}, 후건 포함 ⇒ a=2,4, 곱 8, ② |
| 19 | EXEMPT — 세 양수와 코시 부등식 | EXEMPT — 분모 정리와 극한 하한은 대수·수치로 충분 | 식≥16, x=y→0⁺·z=1이면 16에 수렴, ⑤ |
| 20 | EXEMPT — 가우스기호와 절댓값의 식으로 범위 확정 | EXEMPT — 구간별 해 확인 기존 SVG 유지 | |x|≤2, 대칭인 양근 4개·음근 4개, 총 8, ④ |
| 21 | EXEMPT — 무리수 귀류법 논증 | EXEMPT — 짝수성 귀류 기존 SVG 유지 | √2=m/n 서로소 가정 ⇒ m,n 모두 짝수 모순 |
| 22 | EXEMPT — 반복 절댓값 함수와 길이 질문 | EXEMPT — 여섯 선분 개형 기존 SVG 유지 | D=[−2,4], 길이 6√2, 제곱 72 |

## 경계와 미실행

- 문제축 `EXEMPT` 22/22, 해설축 `EXEMPT` 20/22·`BENEFICIAL` 2/22, 총 44/44; 신규 두 plan은 해설축 전용이다.
- 기존 문제 PNG 2개와 연결 해설 SVG 14개 보존. `set-diagram-figure-v1`와 `number-line-figure-v1` 모두 최상위 `sourceQuote`를 허용하지 않으므로 넣지 않는다. `sourceConditions`는 실제 plan 경로에 매핑하고 `newVisualInformation`은 새로운 이해 관계를 설명한다.
- 엔진 수정, Chromium 렌더·복구, PNG/SVG 생성, JS 이미지 연결, 학생 PC·모바일·A4·인쇄, 화소 검증, 배포: **NOT_RUN** (PLAN_ONLY).
