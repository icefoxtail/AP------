# VISUAL_AUDIT — 21_강남여고_1학기_중간_고2_수학I_유사

- 기준: 최신 재선정 main `1f7e61e4362ef7fa9a7009897c2b04e7f187c47d`의 `archive/exams/similar/high/h2/1mid/21_강남여고_1학기_중간_고2_수학I_유사.js` (30문항, P30/S30).
- 독립 두 축 판정: REQUIRED 1, BENEFICIAL 29, EXEMPT 30, 합 60축. 원문 JS 문제·보기·답·풀이가 제작 기준.
- 비교: 기출 JS와 PNG `q23.png`, `q25.png`, `q26.png`, `q29.png`; 기출 SVG `q12-solution.svg`, `q12-solution-v2.svg` (원격 Git 트리에서 모든 -vN 변형 검색); 직접 연결 유사 SVG `q25-problem.svg`, `q29-problem.svg`; 레거시 `q25-problem.plan.json`, `q29-problem.plan.json`. 기존 공식 폴더·VISUAL_AUDIT·공식 JSON은 없었다.
- 공식 실행형 JSON 신규 6개: `q11-solution`, `q21-solution`, `q25-problem`, `q25-solution`, `q29-problem`, `q29-solution`. 레거시 q25 P·q29 P 두 축은 조건 독립 검산 후 공식 계약에 맞게 수정 편입하였고, 해설축은 각각 별개 제작했다.
- 검증: JSON 파싱/Schema·엔진 계약/Shallow lint/Full lint 6/6 PASS, STATIC_FIELD_PARITY 6/6, DRAWN_FEATURE_PARITY 정적 완전 6/6. 실제 렌더 0/6, RENDER_NOT_RUN 6/6, SVG·PNG·모바일·A4 실제 검수 전부 NOT_RUN.
- 독립 SymPy 30/30 문항 답 일치; 추가로 q23 벡터 내적·두 변의 제곱길이, q25 단위원·수선·두 가능한 해, q26 직선 기울기·교점의 좌표를 별도 검산함. 시험지 소스와 assets 변경 없음.

## 전 문항 P/S 독립 분류 및 수학 검산

| qid | P 판정·독립 이유 | S 판정·독립 이유 | 독립 수학 검산 | 공식 plan |
|---|---|---|---|---|
| q01 | EXEMPT — sin(5π/3)라는 단일 각의 함수값만 묻고 위치가 추가 조건이 아니다. | EXEMPT — 5π/3=2π−π/3의 대칭과 사인 부호로 풀이가 완결된다. | -√3/2, ① | P — / S — |
| q02 | EXEMPT — 2+log_3 27은 단순 로그 산술식이다. | EXEMPT — log_3 27=3을 더하면 5다. | 5, ③ | P — / S — |
| q03 | EXEMPT — 31π/6의 2π 나머지를 구하는 산술 문제다. | BENEFICIAL — 해설에서 두 바퀴 회전 뒤 제3사분면 동경 7π/6을 보여 주면 동경 해석이 쉬워진다. | θ=7π/6, ⑤ | P — / S — |
| q04 | EXEMPT — 제3사분면과 cos=-5/13을 문장으로 명시한다. | BENEFICIAL — 제3사분면 5-12-13 수선 그림이 sin의 음수 선택을 설명한다. | tan=12/5, ② | P — / S — |
| q05 | EXEMPT — 3^(2−3x)=√3의 지수 비교만으로 충분하다. | EXEMPT — 2−3x=1/2의 일차방정식을 풀면 된다. | x=1/2, ④ | P — / S — |
| q06 | BENEFICIAL — 주어진 반지름 8과 호 4π의 부채꼴을 보면 원주 부분의 위치가 명확하다. | BENEFICIAL — l=rθ 및 S=rl/2의 각·호·넓이를 한 도식에서 확인할 수 있다. | 중심각 π/2, 넓이16π, ab=8, ① | P — / S — |
| q07 | BENEFICIAL — 수평 점근선 y=2와 수직 점근선 x=−a의 y=x 대칭이 공간 관계다. | BENEFICIAL — 해설에서 y=2↔x=2 대칭 및 두 점근선을 도식화하면 부호 -a가 명확하다. | a=-2, ④ | P — / S — |
| q08 | EXEMPT — 중첩 거듭제곱근 a의 지수 계산에 형상 조건이 없다. | EXEMPT — 두 유리 지수를 11/18=(3+k)/12로 놓으면 된다. | k=13/3, ② | P — / S — |
| q09 | BENEFICIAL — 증가 지수함수와 역함수의 두 교점을 y=x 대칭선과 함께 보면 관계가 명확하다. | BENEFICIAL — 해설에서 (3,3),(4,4) 및 역함수 대칭을 겹쳐 보면 m,n의 역할이 명확하다. | m=3,n=2, 합5, ⑤ | P — / S — |
| q10 | EXEMPT — 예각 조건과 삼각함수 합만으로 수식을 정리한다. | BENEFICIAL — 제1사분면 3-4-5 삼각형이 sin=4/5, cos=3/5를 직관화한다. | cos=3/5, ③ | P — / S — |
| q11 | EXEMPT — 0≤x<2π와 2sin²x−3cosx=0이 모든 조건을 준다. | BENEFICIAL — y=cos x와 y=1/2 교점 두 개를 한 주기 곡선에 표시하면 해의 위치가 즉시 보인다. | x=π/3,5π/3, 합2π, ① | P — / S [q11-solution.plan.json](./q11-solution.plan.json) |
| q12 | BENEFICIAL — cos>1/2와 sin<0의 교집합을 호로 보면 여러 부등식을 한 번에 해석할 수 있다. | BENEFICIAL — 두 부등식에서 제4사분면의 열린 구간 (5π/3,2π)을 겹쳐 보여 주면 좋다. | a+b=11/3, ⑤ | P — / S — |
| q13 | EXEMPT — 2^(−8/n)의 자연수성은 정수 약수 조건이다. | EXEMPT — n∈{-1,-2,-4,-8}을 나열하면 된다. | 정수 n의 합 -15, ③ | P — / S — |
| q14 | EXEMPT — t=3^x>0인 이차식의 전역 양수 판정이다. | EXEMPT — (t−3)²+k−11>0에서 최솟값을 계산한다. | k_min=12, ② | P — / S — |
| q15 | BENEFICIAL — 예각삼각형 A,B,C와 각의 합 π의 기하 배치가 삼각함수 진위 설명에 유익하다. | BENEFICIAL — 내각 합을 삼각형에 표시하면 (가) 보각 절반과 (다) tan의 부호를 이해하기 쉽다. | (가),(다) 참, ④ | P — / S — |
| q16 | EXEMPT — 밑 조건이 있는 두 로그 식에서 합·곱을 구한다. | EXEMPT — a+b=8, ab=8을 대칭식에 넣는다. | a²+b²=48, ① | P — / S — |
| q17 | BENEFICIAL — 주기적인 사인 곡선과 직선 y=x/n의 다수 교점을 세는 그림이 유익하다. | BENEFICIAL — n=1,2의 교점 차이와 원점 대칭을 구간별로 보여 주면 개수 검산에 유익하다. | f(1)=7, f(2)=11, 합18, ② | P — / S — |
| q18 | BENEFICIAL — 두 입체도형 직육면체·정육면체의 구조 비교가 문제 조건을 정리한다. | BENEFICIAL — 세 변의 곱과 한 모서리 세제곱을 서로 대비하면 지수 계산 이해를 돕는다. | V_A=2^(17/6), n/m=17/18, m+n=35, ⑤ | P — / S — |
| q19 | EXEMPT — x+y=1을 이용한 2^x5^y·5^x2^y 곱의 상수성 문제다. | EXEMPT — AM-GM의 등호 x=y=1/2로 최솟값을 얻는다. | √10/5, ④ | P — / S — |
| q20 | EXEMPT — r=4/a에 따른 증감과 구간 경계의 최댓값 비교다. | BENEFICIAL — 해설에서 밑 r>1와 r<1의 반대 방향을 두 지수곡선으로 보면 경우 나누기가 명료하다. | a=4/3 또는36, 곱48, ③ | P — / S — |
| q21 | BENEFICIAL — 시간에 따른 해수면 사인함수의 24시간 두 주기를 그리면 접안 가능 구간이 보인다. | BENEFICIAL — y=5.8 기준선과 두 주기 교차 및 각 4시간을 표시하는 도식이 계산을 도와준다. | 한 주기 4시간, 하루 8시간, ① | P — / S [q21-solution.plan.json](./q21-solution.plan.json) |
| q22 | EXEMPT — 2^28에서 n제곱근의 정수 지수 조건만 판정한다. | EXEMPT — n은 28의 2 이상인 약수 다섯 개다. | n=2,4,7,14,28 다섯 개, ④ | P — / S — |
| q23 | BENEFICIAL — 로그곡선의 점근선과 직각이등변삼각형 APQ, 수평 넓이 이등분선은 도식이 유익하다. | BENEFICIAL — Q의 높이와 AP·AQ 수직·등길이 관계를 그림에서 함께 검증하기 쉽다. | P(3,0), Q(12,3), a=b=3, 합6, ③ | P — / S — |
| q24 | EXEMPT — 불연속 조각함수와 f(0)<f(a)<f(1)은 대수적 경우 나누기를 정의한다. | BENEFICIAL — 경계 a=0,1에 따라 가지가 달라지는 조각그래프는 3가지 경우를 비교하는 데 도움 된다. | 3<3^a<9/2, p+q=15/2, ② | P — / S — |
| q25 | BENEFICIAL — 단위원과 A,B,C,D의 수선·교점은 삼각비가 실제 어디서 나오는지 보여 준다. | BENEFICIAL — BD=sinθ, 1/OC=cosθ를 두 직각삼각형과 연결하면 항의 결합이 분명하다. | sin+cos=6/5, 식의 값6/5, ⑤ | P [q25-problem.plan.json](./q25-problem.plan.json) / S [q25-solution.plan.json](./q25-solution.plan.json) |
| q26 | REQUIRED — 두 로그곡선과 세 직선의 반복 수직·교차 및 E,D의 거리비가 위치관계 조건의 핵심이라 도식이 사실상 필수다. | BENEFICIAL — 교점 좌표 B,C,E,D와 서로 수직인 연속 직선을 한 그림에 표시하면 해설 추적에 유익하다. | B(5,4),D(41,0), BD²=1312, ① | P — / S — |
| q27 | EXEMPT — 네 거듭제곱근 값을 기호로 합하는 연산이다. | EXEMPT — 각 항을 8,1,5,8로 바꾸면 된다. | 22 | P — / S — |
| q28 | EXEMPT — 로그 진수 조건 x>2와 밑2의 증가성으로 구간을 푼다. | EXEMPT — (x−2)(x+2)<12와 진수 조건을 교차한다. | 2<x<4, a+b=6 | P — / S — |
| q29 | BENEFICIAL — 최고·최저 높이와 연속 두 최고점이 코사인파의 모양·주기 조건이다. | BENEFICIAL — 한 주기의 극점과 높이 5·-1을 그림에서 읽어 a,b,c,d를 검산할 수 있다. | a=3,b=2,c=π/6,d=2, abcd=2π | P [q29-problem.plan.json](./q29-problem.plan.json) / S [q29-solution.plan.json](./q29-solution.plan.json) |
| q30 | EXEMPT — 소리 세기 I=k/d² 및 데시벨 S=10log(I/I0)는 비율 관계식이다. | EXEMPT — 로그 차를 20log(d1/d2)로 줄이고 주어진 근삿값을 대입한다. | 92+20log(4/20)=78 dB | P — / S — |

## 기출·유사 자산 1:1 비교: 출처 차이와 현재 기준

1. `ORIGINAL_EXAM_SVG_VARIANT_CONFLICT` q12 S: 기출 JS의 (가) `sinθ>1/2`, (나) `cosθ<0`는 기출 SVG 본판 **및** `-v2`의 각도 구간 (π/2, 5π/6)에 대응한다. 현행 유사는 `cosθ>1/2`, `sinθ<0`로 바뀌어 (5π/3,2π)이며, 두 기출 SVG 도식을 현행에 재활용하지 않았다.
2. `ORIGINAL_EXAM_PNG_CONFLICT` q23: 기출 PNG에는 **A(4,4)**가 직접 표기되고, 로그곡선·P·Q·수평선·삼각형 개형이 보인다. 현행 유사 JS는 **A(6,6)**, `log_a(bx−9)`이며 P의 x좌표가 6보다 작다는 조건을 추가한다. 기출 PNG에 6이나 `bx−9`가 있다고 하지 않았다. 기출 JS는 `log_a(bx−12)`이다.
3. q25: 기출 PNG에는 O/A/B/C/D, θ, 두 직각의 **구조만** 보인다. 기출 JS의 길이 식 우변은 **4/3**이고, 현행 유사 JS는 **6/5**다. 숫자 4/3·6/5가 PNG에 직접 인쇄돼 있다고 주장하지 않았다. 직접 연결된 유사 SVG는 현행 원·수선 구조에 해당한다.
4. q26: 기출 PNG는 두 로그 곡선과 l1,l2,l3, A/B/C/D/E의 위치 및 직각 표시를 보여 주지만 **30° 또는 비 1:3을 PNG에 숫자로 쓰지 않는다**. 숫자는 기출 JS에 `30°`, `AE:ED=1:3`; 현행 유사 JS는 `45°`, `1:4`이다. PNG를 현행 숫자 도식처럼 복제하지 않았다.
5. `ORIGINAL_EXAM_PNG_CONFLICT` q29: 기출 PNG에는 최고 높이 **3**, 최저 **−1**, 첫 최고점 아래 **π/12**, 그다음 최저점 아래 **7π/12**가 직접 보인다. 현행 유사 JS는 최고 **5**, 최저 **−1**, 연속 두 최고점의 위치 **π/6, 7π/6**를 명시한다. 공식 q29 P/S는 현행 한 주기 조건을 사용했다. 기존 유사 `q29-problem.svg`는 현행 값을 사용하지만 렌더 검증의 대체물은 아니다.
6. q25 원의 조건 `BD+1/OC=6/5`에 대해 `cosθ=(6−√14)/10`, `sinθ=(6+√14)/10`인 한 **정확한 대표 분기**를 선택했다. `cosθ`와 `sinθ`를 서로 바꾼 별도 해도 존재하나 구하는 식이 같고 원문의 모든 조건을 만족한다. 이 `SOURCE_INTERPRETATION_RISK`를 표시하고 유일한 B라고 주장하지 않았다. 현행 유사 레거시 B·C·D 수식 좌표는 원 위의 점·각·수선을 SymPy로 재검산했고 근사 θ값 76.94805943133°를 실제 배치에 맞게 조정했다. 문제축 설명에는 해의 중간 숫자나 최종 답을 적지 않았다.

## 공식 엔진 공백·정적 상태 경계

| 공식 plan | STATIC_FIELD_PARITY의 실제 엔진 필드 | DRAWN_FEATURE_PARITY 정적 |
|---|---|---|
| q11 S | `graphPlan.function=COS`, `referenceLines.y=1/2`, 교점 2개, 정의역 `[0,2π)` | PASS: 두 해가 코사인곡선에서 산출됨 |
| q21 S | `ratePi=1/6`, `[18/5,4]`, `[0,24)`, `referenceLines.y=29/5`, 교점 4개 | PASS: 두 주기와 기준 높이가 실제 필드에 있음 |
| q25 P | `CIRCLE_CENTER_RADIUS=1`, 정확한 B/C/D 식노드, `sOA/sOB/sAC/sBD`, `rightAngles` 두 곳 | PASS: 모든 위치·수직·원 위 조건과 6/5 길이 관계를 독립 대수 확인 |
| q25 S | 같은 원·수선·동경과 정확한 B/C/D, 해설용 캡션 | PASS: 삼각비로 해석하는 두 선분이 실제 그려짐 |
| q29 P | `trigonometric COS`, `coefficients=[3,2,2]`, `phasePi=-1/3`, `rangePi=[1/6,7/6]`, y눈금 5·−1 | PASS: 양 끝 최고점과 최저 높이를 실제 곡선 필드로 구현 |
| q29 S | 같은 코사인 곡선·한 주기, 해설용 접근성 설명과 문항 조건 연결 | PASS: 진폭·주기 계산과 일치, 문제축의 텍스트에서 정답 누출 없음 |

- q09 S: 지수함수 `2^(x−3)+2` 및 역로그함수와 대칭축·두 교점을 공식 `exp-log-pair-spike-v1`로 시도했으나 Full lint가 `DUPLICATE_SEMANTIC_LABEL`로 거절. 근거 없는 겹침·비공식 렌더로 우회하지 않았다. `ENGINE_CAPABILITY_PENDING: EXP_LOG_PAIR_TWO_INTERSECTIONS_LABEL_OWNERSHIP`.
- q23 S: 풀어 얻은 로그곡선 `log_3(3x−9)`, A(6,6), P(3,0), Q(12,3), T(9/2,3) 및 직각 표식을 `logarithmic-affine-spike-v1` overlay로 시도했으나 `OVERLAY_POINT_OUTSIDE_VIEWPORT:A`로 거절. 직각이등변/수평 등분선을 허위 근사로 대체하지 않음. `ENGINE_CAPABILITY_PENDING: LOG_CURVE_TRIANGLE_OVERLAY_VIEWPORT`.
- q26 P/S: 임의 밑 `a>1`의 두 로그곡선과 세 연쇄 수직선, `AE:ED=1:4` 및 교점의 동일 매개변수 결속을 현재 단일 그래프·작도 계약으로 정확하게 구현하지 못한다. `ENGINE_CAPABILITY_PENDING: PARAMETRIC_LOG_MULTICURVE_PERPENDICULAR_CHAIN`. q26 P는 REQUIRED이나 미제작이므로 완료 도식으로 집계하지 않는다.
- q17 P/S의 `3sin(πx)`와 두 기울기의 교점 총수, q18 P/S의 입체 비교, q07 P/S의 점근선 대칭, q12 P/S의 사분면 호 겹침, q15 P/S의 일반 예각삼각형 등은 BENEFICIAL이지만 이번 JSON에 연결되지 않았다. 이것만으로 특정 엔진 기능이 없다고 단정하거나 자동으로 EXEMPT 처리하지 않는다. 후속 제작 백로그로 남긴다.
- 기출 원문과 바뀐 수치는 변형 차이이며 현행 30문항의 정답·보기를 독립 검산한 결과 신규 `CONTENT_CONFLICT_SOURCE` 0건. q25는 비유일 대표 도식 해석 위험으로 분리한다.
- 공식 렌더러 `render-plan.mjs`를 q11 S에 대해 두 차례 시도했다. sparse 출처 `archive/engine.html`을 보충한 뒤의 실제 blocker는 `ARCHIVE_PREFLIGHT_FAIL`: `/opt/google/chrome/chrome` 부재. `/usr/bin/chromium` 런처는 존재하지만 `/usr/lib/chromium/chromium` 본체가 없다. 따라서 모든 6개 plan에 `RENDER_NOT_RUN`을 기록하고 정적 PASS를 실물 PASS로 부르지 않는다.
