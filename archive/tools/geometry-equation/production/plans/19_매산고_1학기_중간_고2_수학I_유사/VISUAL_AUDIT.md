# VISUAL_AUDIT — 19 매산고 1학기 중간 고2 수학Ⅰ 유사

- 감사 대상: `archive/exams/similar/high/h2/1mid/19_매산고_1학기_중간_고2_수학I_유사.js`; **20문항, 40축** (문제 20 / 해설 20).
- 독립 판정: **REQUIRED 1, BENEFICIAL 9, EXEMPT 30**. 그림의 효익과 공식 엔진 기능 지원 여부를 별도 기록한다.
- 제작 기준: 현행 유사 JS의 문제·선택지·정답·해설. 대응 원본 JS·PNG·SVG와 번호 변형, 연결된 기존 유사 SVG, q10 레거시 plan, 공식 plan 및 기출 감사 기록을 대조했다.
- 공식 실행형 plan: **6개** (신규 5, 레거시 q10-problem 엄밀 검토·교정 편입 1, 기존 공식 수정/보존 0). 나머지 불가능한 축을 억지 근사하지 않는다.

## 문항별 문제축(P)·해설축(S) 독립 감사

| 문항 | 문제축 P | P 개별 사유 | 해설축 S | S 개별 사유·수학 확인 | 공식 plan |
|---|---|---|---|---|---|
| q01 | EXEMPT | 분수 지수 연산에 도형·그래프 조건이 없다. | EXEMPT | 지수 법칙으로 값9를 얻는다. 그림이 풀이를 돕지 않는다. | − |
| q02 | EXEMPT | 로그 표현 두 변수의 대수 전개만 사용한다. | EXEMPT | (2b+a)(2b−a)=4b²−a²로 완결된다. | − |
| q03 | EXEMPT | 주어진 지수함수의 y절편/점근선은 식에서 읽을 수 있다. | BENEFICIAL | y=5·3^(x−1)−4의 수평 점근선 y=−4와 기준점 (1,1)을 한 그림에 대응한다. | q03-solution |
| q04 | EXEMPT | 로그 부등식의 대소 순서만 고른다. | EXEMPT | 밑·진수의 증가성으로 b<a<c를 논증한다. | − |
| q05 | EXEMPT | tan x=−√3의 해를 특정 범위에서 찾는다. | EXEMPT | 2π/3,5π/3의 두 해와 합 7π/3으로 충분하다. | − |
| q06 | EXEMPT | 음수의 짝수 제곱근 실수 개수라는 기호 조건이다. | EXEMPT | 정의·부호 논리로 선택지의 오답을 검산한다. | − |
| q07 | EXEMPT | 정수 k의 조건부 구간 수열 합만 필요하다. | EXEMPT | −11부터 −1까지 합−66을 직접 계산한다. | − |
| q08 | EXEMPT | 로그표의 수치가 원문에 제공되어 별도 도식은 중복이다. | EXEMPT | 표에서 읽은 수를 대수식에 대입하여 3364를 확인한다. | − |
| q09 | EXEMPT | 방정식의 정수 인수/약수 목록을 묻는다. | EXEMPT | −12의 약수 대칭 관계로 합−28을 얻는다. | − |
| q10 | BENEFICIAL | 평행 이동된 코사인 곡선의 두 상승 통과점 x=π/2,9π/2와 수평선 y=2의 위치를 실제 그래프에 보인다. | BENEFICIAL | 최댓값5·최솟값−1 및 극값 위치로 a=3,b=1/2,c=3/4,d=2의 관계를 확인한다. | q10-problem / q10-solution |
| q11 | EXEMPT | 삼각함수 부호·항등식 중 참인 것을 고르는 문자 명제다. | EXEMPT | 제3사분면 부호로 양의 항 세 개를 직접 확인한다. | − |
| q12 | EXEMPT | 매년 변하는 금액과 기하급수 항 계산을 문장으로 제시한다. | EXEMPT | 등비수열 합 S25, 기간 n15를 식으로 결정한다. | − |
| q13 | EXEMPT | 음수 밑과 유리수 지수의 정의역을 논리로 구별한다. | EXEMPT | ②의 정의되지 않는 거듭제곱을 반례로 판단한다. | − |
| q14 | EXEMPT | 합성 로그함수의 최댓값·명제 판정은 식만으로 가능하다. | BENEFICIAL | y=log_(1/2)((x−3)²+4)에서 x=3을 중심으로 y=−2 최대임을 곡선 형태로 직관화하려면 정확한 합성 로그-이차 그래프가 필요하다. | ENGINE_CAPABILITY_PENDING (S) |
| q15 | EXEMPT | sinθ−cosθ=1/3의 항등식 계산 문제다. | EXEMPT | 2sinθcosθ=8/9, (sinθ+cosθ)^4=49/81을 직접 계산한다. | − |
| q16 | EXEMPT | 여러 각의 sin² 값 합산이 항등식으로 완결된다. | EXEMPT | sin²x+sin²(π/2−x)=1의 23쌍 합23을 검산한다. | − |
| q17 | BENEFICIAL | 지수곡선 y=3^x 위 두 점의 x거리2와 현의 기울기1을 정확히 표시하면 조건 전달에 도움된다. 미지원 정확한 초월수 좌표라 보류. | BENEFICIAL | α=log_3(1/4), β=α+2인 현을 그릴 때 가로2·세로2를 함께 검증해야 한다. 근사 정답과 정확한 값은 구별한다. | ENGINE_CAPABILITY_PENDING (P/S) |
| q18 | EXEMPT | 합성 함수 교점 개수는 식과 지정 구간만으로 규정된다. | BENEFICIAL | 절댓값 코사인과 floor(log₂x)의 계단함수에 대한 교점12개는 정확한 두 곡선을 같은 좌표축에 그리면 검산에 도움된다. | ENGINE_CAPABILITY_PENDING (S) |
| q19 | EXEMPT | 역함수 f,g와 지수부등식이 명시되어 있고 비교 대상이 완결됐다. | BENEFICIAL | f(x)=3^(x−1)−3과 역로그 g(x)=log₃(x+3)+1을 y=x 대칭축 위에서 비교한다. | q19-solution |
| q20 | REQUIRED | 원문은 제4사분면 단위원의 동경·수선발·교점 B와 서로 다른 삼각형 S₁,S₂의 위치를 정확히 지정한다. 기하 조건을 실제 필드로 구현한다. | BENEFICIAL | 직각삼각형 OCD,ABC의 서로 다른 밑변·높이에서 S₁/S₂=cos⁴θ/sin²θ를 독립 구성한다. | q20-problem / q20-solution |

## 기출·유사 원본 대조 및 독립 검산

- 원본 경로 `archive/exams/original/high/h2/1mid/19_매산고_1학기_중간_고2_수학I.js`와 `archive/assets/images/19_매산고_1학기_중간_고2_수학I/`의 PNG·SVG, 현행 JS에 직접 연결된 `archive/assets/images/19_매산고_1학기_중간_고2_수학I_유사/` SVG, q10 레거시를 교차 확인했다. 원본 기출 JS의 수치와 PNG에 직접 표기된 숫자는 분리해 말한다.
- **ORIGINAL_EXAM_PNG_CONFLICT / 기출과의 표시 차이:** q10 기출 PNG의 코사인 최대·최소는 ±4이고 수평선의 통과 위치는 π,9π이지만 현행 JS는 최대5·최소−1, 직선 y=2의 상승 통과 x=π/2,9π/2이다. q17 기출 원본의 지수 밑은 2이고 현행은 3이다. q20 기출 원본에서 동경의 점 A는 제2사분면 경로와 연결되지만, 현행 JS는 P가 **제4사분면**, A=(1,0)으로 명시한다. 기출 그림을 현행 도식에 복사하지 않았다. SVG 번호 변형은 실제 확인된 것만 열거했고 새로운 변형 충돌은 확정하지 않는다.
- **q03:** f(x)=5·3^(x−1)−4는 수평 점근선 y=−4, (1,1)을 지나므로 해설 그래프의 도메인·필드를 재확인한다.
- **q05:** tan x=−√3의 [0,2π) 해는 2π/3과5π/3, 합7π/3이다. **q07:** k=−11,…,−1의 합은 −66.
- **q10:** `y=a cos(bx−cπ)+d`, 최댓값5 최솟값−1에 의해 a=3,d=2. 상승 수평선 통과 간격4π로 주기4π 및 b=1/2; 위상은 c=3/4. 두 그래프 모두 정확한 함수, y=2, 구간, 해당 x축 눈금이 실제 엔진 필드이다. 레거시 q10-problem은 수학·표현을 독립 대조하고 원문 x눈금을 보완해 공식 편입; a+b+c+d=25/4.
- **q11:** θ가 제3사분면일 때 1/tanθ>0, cos(π+θ)>0, sin(3π/2+θ)>0의 세 개. **q15:** (sinθ−cosθ)²=1/9 ⇒ sinθcosθ=4/9 ⇒ (sinθ+cosθ)^4=49/81.
- **q14 — ENGINE_CAPABILITY_PENDING (해설축):** 정확한 함수 `log_(1/2)((x−3)²+4)`는 합성 로그-이차의 전역 그래프이며 수직 이차이동을 단일 LOGARITHMIC curve가 지원하는 범위에서 재현할 수 없다. 최대점(3,−2)만 찍어 완전한 함수의 그래프라고 하지 않는다. 문장·대수 해설로 최대 −2 및 ㄱ/ㄷ을 검산한다.
- **q16:** 주기쌍의 sin²합1을 23쌍 합해 23. **q17:** 기울기1을 갖는 y=3^x의 현에서 β−α=2이면 `3^α(3²−1)/2=1`, `3^α=1/4`, α=log₃(1/4), β=α+2, 합 `2−4log₃2`; 제시된 log2=.30,log3=.48을 써서 −1/2(근사)로 확인한다. 현행 원문 수식에 `lpha`로 표기된 부분은 α의 오탈자로 보이는 **SOURCE_INTERPRETATION_RISK**이며 JS는 수정하지 않았다. 수학적으로 정확한 α·β의 초월수 절편을 일반 유리·근호 point 필드와 결합한 실제 현 도식은 불가하므로 **ENGINE_CAPABILITY_PENDING (문제·해설축)**.
- **q18 — ENGINE_CAPABILITY_PENDING (해설축):** `|2cos(πx)+1|`과 `⌊log₂x⌋`의 구간별 계단 함수를 같은 공식 축에 정확히 나타내고 교점 수 12를 가려내는 합성 절댓값·주기·floor graph 기능을 확인하지 못했다. 모양만 비슷한 근사 그래프는 등록하지 않았다.
- **q19:** f(x)=3^(x−1)−3, g(x)=log₃(x+3)+1은 역함수. 부등식 `(1/3)^{f(x)}>3^{-g(x)}`는 f(x)<g(x)와 동치. 정수해 −2,−1,0,1,2의 5개를 독립 확인하고, y=x 점선을 실제 curve 필드로 그린다.
- **q20:** 정확한 대표 좌표 O=(0,0), A=(1,0), P=(4/5,−3/5), B=(1,−3/4), C=(16/25,−12/25), D=(16/25,0). `OP=1`, B가 OP와 x=1의 교점, `(A−C)·(O−C)=0`, CD⊥OD. 삼각형 OCD 넓이 96/625, ABC 넓이27/200, 비256/225=`(4/5)^4/(3/5)^2`. 임의의 θ에서 α=2π−θ라고 하면 `S1=sinα cos³α/2`, `S2=sin³α/(2cosα)`, 최종 `cos⁴θ/sin²θ`. 대표 3-4-5 수치는 원문의 추가 조건이 아니며 문제축 caption·설명에 넓이비 정답을 노출하지 않는다. 원과 세 직각·두 실제 색칠 삼각형을 엔진 필드로 표시한다.
- **CONTENT_CONFLICT_SOURCE:** 두 시험지 현행 JS 안에서 확정한 신규 계산상 자기모순 없음. q17의 `lpha`는 해석상 위험으로만 분류한다.

## 공식 plan 정적·렌더 증거

- 공식 JSON: q03-solution, q10-problem, q10-solution, q19-solution, q20-problem, q20-solution. **JSON 파싱 6/6 PASS, 공식 Schema·엔진 계약 6/6 PASS, 공식 Shallow lint 6/6 PASS, 공식 Full lint 6/6 PASS, STATIC_FIELD_PARITY 6/6 PASS, DRAWN_FEATURE_PARITY 정적 구성요소 6/6 PASS.** 원점·교점·반지름·수선·넓이비 등 독립 SymPy 검산 PASS.
- planeMarks.angles/rightAngles/regions, displaySegments/displayCircles는 **실제 그려지는 필드**로 확인한다. 그래프 sourceConditions나 caption에만 수치를 적어 DRAWN_FEATURE_PARITY를 통과시키지 않는다.
- **RENDER_NOT_RUN 6/6.** 새 환경: Chromium 런처 `/usr/bin/chromium`은 있지만 실제 `/usr/lib/chromium/chromium` 및 `/opt/google/chrome/chrome` 바이너리가 없어 version exit 127. `render-plan.mjs`로 q20-problem 실제 렌더 시도 결과 `stage=measure`, `ARCHIVE_PREFLIGHT_FAIL`; 다른 5개도 동일 환경 의존이라 렌더 미실행. **실제 SVG 렌더 0/6**, SVG·PNG·모바일·A4 시각검수 **NOT_RUN**. 정적 PASS와 실제 시각 검수 PASS를 혼동하지 않는다.
