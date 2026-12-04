# 2021 매산여고 고1 1학기 중간 — P/S 전수 독립 감사 (PLAN_ONLY)

- 기준: 현행 `archive/exams/original/high/h1/1mid/21_매산여고_1학기_중간_고1_기출.js`의 연속 id 1–22, 총 22문항, `standardCourse: 수학(상)` 22/22. 기존 JS·메타는 변경하지 않는다.
- 각 행은 문제축(P)과 해설축(S)을 **독립 판정**한다. `EXEMPT`는 장식/중복 도식이 필요 없다는 교육적 판정이지 미감사·미렌더 상태를 뜻하지 않는다.
- 합계 P **REQUIRED_EXISTING 1(q22 PNG) / EXEMPT 21**; S **BENEFICIAL_EXISTING 4(q11·13·16·22) / BENEFICIAL_PLAN 2(q07·14) / EXEMPT 16**. 따라서 **22 P + 22 S = 44축**. `PLAN`은 엔진에 공급할 JSON만 뜻하고 학생 화면 게시 완료가 아니다.

| qid | P: 독립 판정과 사유 | S: 독립 판정과 사유 | 독립 계산·현재 자산 |
|---|---|---|---|
| 01 | EXEMPT — 나눗셈식이 조건 전부 | EXEMPT — 몫·나머지는 다항식 전개로 바로 확인 | `Q=x+2`, `R=3x+4`, `Q(1)+R(−1)=4` → ② |
| 02 | EXEMPT — 항등식에 모든 계수 조건 표시 | EXEMPT — `t=x−1` 대입·동류항 비교로 충분 | `(a,b,c,d)=(1,7,16,13)`, 결과 5 → ⑤ |
| 03 | EXEMPT — 나누는 두 다항식의 조건 완전 | EXEMPT — 나머지 차수와 평가점 계산 | `R=x−2+(x+1)²/2`, `R(5)=21` → ② |
| 04 | EXEMPT — 인수 후보가 문자식으로 완전 | EXEMPT — `(A+x)(A−x)+x²=A²`로 충분 | `A=x²+6x+6`, 인수 ① |
| 05 | EXEMPT — 복소수 조건과 보기 완전 | EXEMPT — 실수·허수부를 계산해 구분 | `Im(conj(z)/z)=−2ab/(a²+b²)≠0`, ③·⑤ |
| 06 | EXEMPT — ㄱ·ㄴ·ㄷ 진위의 부호조건 | EXEMPT — 제곱근 부호 반례와 복소수 계산이 핵심 | ㄱ 반례 `x=y=−1`; ㄴ·ㄷ 참 → ④ |
| 07 | EXEMPT — 도형을 먼저 그리면 직각 결론 노출 | BENEFICIAL_PLAN — 판별식 0에서 나온 피타고라스 관계를 직각 표시와 세 변 라벨로 확인 | `a²+b²=c²`, 넓이 `ab/2` → ④; 신규 `q07-solution.plan.json` (대표 모양, 실제 비율 미지) |
| 08 | EXEMPT — 이차식의 두 근 정보 완전 | EXEMPT — 근과 계수의 관계만 적용 | `α+β=3`, `αβ=−3`, 결과 1 → ② |
| 09 | EXEMPT — 두 판별식의 매개변수 조건 | EXEMPT — 자연수 k·최소 정수 k를 별도로 셈 | `D₁=13−8k`, `M=1`; `D₂=−12k−59`, `m=−4`; 곱 −4 → ④ |
| 10 | EXEMPT — 근의 부호·차가 완전 | EXEMPT — 차의 제곱과 합·곱의 관계 | `a²−56=25`, `a>0`, `a=9` → ⑤ |
| 11 | EXEMPT — 포물선 식과 x축 조건 | BENEFICIAL_EXISTING — 접함/교차의 경계를 기존 SVG가 해설 | `D=4−4k≥0`, `k≤1` → ③; `q11-solution.svg` |
| 12 | EXEMPT — 삼각형 변의 대수 조건 | EXEMPT — `(b−c)(a+b)(a+b+c)=0`이면 `b=c` | 양수 변 조건으로 이등변삼각형 → ① |
| 13 | EXEMPT — 직선의 두 점·교점합 모두 주어짐 | BENEFICIAL_EXISTING — 기존 포물선과 직선·두 교점 표시 | `(b,c)=(2,2)`, `b−a=3`, `a=−1`, 합 3 → ③; `q13-solution-v2.svg` |
| 14 | EXEMPT — 막대 수·길이·직사각형 조건을 문자로 이해 가능 | BENEFICIAL_PLAN — 정수 막대 배열을 3·2·3·2개 길이로 실제 표시해 600을 설명 | `2m+2n=10`, `(m,n)=(1,4)` 또는 `(2,3)` 비교, 최대 `100×6=600` → ⑤; 신규 `q14-solution.plan.json` |
| 15 | EXEMPT — 허근의 거듭제곱 다항식 | EXEMPT — `ω³=1`, `ω²=−1−ω`로 순환합 계산 | 합 `3−2ω`, `a+b=1` → ① |
| 16 | EXEMPT — 이차함수와 닫힌 구간이 명시됨 | BENEFICIAL_EXISTING — 꼭짓점·구간 양 끝의 높이 비교 | 최댓값 `k+4`, 최솟값 `k−5`, `2k−1=11` → `k=6` → ③; `q16-solution.svg` |
| 17 | EXEMPT — 사차식과 근 조건 완전 | EXEMPT — 대수적 인수분해와 켤레근의 곱 | `(x−1)(x+3)(x²−2x+5)`, `a=−2,b=5`, 합 3 → ① |
| 18 | EXEMPT — 복소수 거듭제곱식 | EXEMPT — `i`의 4주기 계산 | `(1+i)/(1−i)=i`, `i^2021=i` |
| 19 | EXEMPT — 켤레 세제곱 합의 수치식 | EXEMPT — 소거 공식과 일의 자리 산술 | `N=2·2023²+6·2021`, 일의 자리 4 |
| 20 | EXEMPT — 두 수의 값과 두 계산식 명시 | EXEMPT — 합 4·곱 1 대칭식 계산 | `(x²+y²,x³+y³)=(14,52)` |
| 21 | EXEMPT — 복소수와 자연수 조건 | EXEMPT — 실·허수부 분해, 켤레근을 계산 | `n=4`, `z=8i`, `(a,b)=(0,64)` |
| 22 | REQUIRED_EXISTING — `오른쪽 그림`의 포물선·A/B/C·움직이는 P를 원본 PNG가 제공 | BENEFICIAL_EXISTING — 기존 SVG가 함수의 제한구간과 극값을 보조 | `A=(−3,0), C=(0,6)`, `−3≤x≤0`, `2(x+1)²+7` 최소 7·최대 15, 합 22; P `q22.png`, S `q22-solution.svg` |

## 원자산·신규 필드의 경계

- 현행 JS가 참조하는 문제 PNG **q22 1개**, 해설 SVG **q11·q13-v2·q16·q22 4개**. `q13-solution.svg`는 비연결 구버전으로 `-v2`와 혼동하지 않는다. 공식 JSON이 없다는 이유만으로 기존 검수 그림을 대체하지 않는다.
- `q07-solution.plan.json`: `rightAngles[0]`와 세 `planeMarks.expressionLabels`가 **실제로 그려질** 직각·변 이름이다. 예시 좌표는 3:4:5 형태이지만 원문에 그런 비율이 있다는 주장은 아니다. 문항 P에는 직각 관계를 사전 공개하지 않는다.
- `q14-solution.plan.json`: `displaySegments[10]`의 각각이 길이 10이고, `planeMarks.equalLengths[0]`에서 동일 길이 표식을 소유한다. `dimensions[0/1]`은 30·20을 그린다. 실제 막대 3+2+3+2=10과 600 cm² 독립 재계산. P에는 최대 배치·정답 미공개.
- 두 plan의 `sourceQuote`는 **현행 JS 연속 발췌**이며 `construction-spike-v1` 최상위에서 지원한다. `sourceConditions.mappedTo`는 모두 실제 plan 필드, `newVisualInformation`은 각 도형의 표시 요소에 대응한다.
- 기존 PNG·SVG와 현행 JS의 논리·XML·그림 모양을 구분해 검수한다. 스캔 원시험지 PDF의 직접 바이트가 확보되지 않아 그 PDF와의 픽셀 동일성은 `EVIDENCE_DEBT`. 신규 계획의 **렌더된 도판 패리티·PNG·학생 PC/390px/A4/인쇄 화면은 NOT_RUN**.
