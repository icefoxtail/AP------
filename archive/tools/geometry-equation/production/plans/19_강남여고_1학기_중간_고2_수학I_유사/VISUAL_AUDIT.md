# VISUAL_AUDIT — 19_강남여고_1학기_중간_고2_수학I_유사

## 대상·기준·독립 감사 결과

- 현행 JS: `archive/exams/similar/high/h2/1mid/19_강남여고_1학기_중간_고2_수학I_유사.js`
- 문항 **30개**, 문제축 30·해설축 30, 합계 **60축**. REQUIRED **4**, BENEFICIAL **7**, EXEMPT **49**.
- 공식 실행형 JSON **6개**: 레거시 검토·수정 기반 편입 **1개**(`q28-P`), 신규 설계 **5개**(`q07-S,q08-S,q26-P,q26-S,q28-S`). 기존 공식 plan 수정 0·보존 0. JSON 전부 JSON 파싱·Schema·Shallow·Full·정적 두 항목 **6/6 PASS**.
- 대응 기출 `archive/exams/original/high/h2/1mid/19_강남여고_1학기_중간_고2_수학I.js` 및 `archive/assets/images/19_강남여고_1학기_중간_고2_수학I/` 전체를 조회했다. **기출 PNG 실제 열람**: q14, q15, q26, q28. 확인된 SVG 번호 변형: `q3-solution-v2.svg, q7-solution-v2.svg, q14-solution-v2.svg, q21-solution-v2.svg, q24-solution-v2.svg, q26-solution-v2.svg`(각 기본형 별도 포함). 직접 연결된 유사 SVG: `q14-problem.svg,q15-problem.svg,q28-problem.svg`.
- **ORIGINAL_EXAM_PNG_CONFLICT**: 기출 q15 PNG에 직접 보이는 극솟값은 `x=−π,3π`, 극댓값 `2`, 극솟값 `−4`; 현행 JS는 `x=−π/2,7π/2`, 극댓값 `5`, 극솟값 `−1`. 기출 q26 PNG에서 `P₁`은 B 가까이이고 `P_(2n−1)`이 A 가까이지만 현행 유사 JS는 **A에서 B로** 번호를 붙인다. 출처별 인덱스를 혼합하지 않았다.
- **ORIGINAL_EXAM_SVG_VARIANT_CONFLICT**: 실제 기출 `q3-solution-v2.svg`의 cos값 `−4/5`는 현행 q03의 `−5/13`과 다르고, `q7-solution-v2.svg`의 밑 3인 이동함수는 현행 q07의 밑 2와 다르다. `q14-solution-v2.svg`는 `f(x)=2^x/3`, `g(x)=2^x−2`이지만 현행 q14는 `3^x/2`, `3^x−2`이다. `q21-solution-v2.svg`의 밑 3과 구간 `1≤x≤4`는 현행 밑 2·구간 `1≤x≤3`과 다르다. `q24-solution-v2.svg`에는 `t²−kt+9` 경계 k=6이지만 현행 q24는 `t²−kt+16` 경계 k=8이다. `q26-solution-v2.svg`도 B에서 번호를 매긴 기출 배치다. 제목 및 SVG 속 실제 문구에서 확인했으며 기출 PNG에 없는 숫자를 PNG에 적혔다고 주장하지 않는다.
- **CONTENT_CONFLICT_SOURCE 2건**: q15 본문 자체의 사인 위상 모순(도식 불가), q26 해설의 호 분할 번호와 `∠BAP_k` 식의 부호 방향 오류(최종 합계·정답은 우연히 동일). 두 원문 JS는 수정하지 않는다.
- **ENGINE_CAPABILITY_PENDING 2개**: q14의 `x=log₃4` **정확한 초월수 지수곡선 교점 C를 양쪽 곡선 위에 동시에 배치·삼각형으로 잇는 multi-curve overlay point**; q20의 **같은 자유 매개변수 k에 결합된 `sin3x`·`sin6x` 두 그래프와 높이 `±k`의 2패널 교점 대응**. 둘을 부정확한 유리근사·단독곡선 도식으로 대체하지 않았다.
- 레거시 q14-P는 C의 x좌표를 `1262/1000`으로 입력해 실제 `log₃4`와 일치하지 않으므로 공식 편입 거절. 레거시 q15-P는 `phasePi=−1/4` 위상을 원문 `a sin bx+c`에 몰래 추가하므로 거절. q28-P는 A=(6,8), Q=(10,0), P=(10,40/3) 정확한 삼각형·사분원 관계를 독립 대조한 뒤 수선 직각 마크를 실제 `rightAngles` 필드에 보강해 편입.

- 기준 GitHub 원격 main: `c0fd2ff0fc87d28e5673700bb3c55ab8c073cd56` (착수 시 직접 재조회). 전체 고2 유사 JS 117건/공식 감사 42건/열린 PR 87건·변경 3,573개를 직접 조사해 사전순 미완료·비충돌 2건을 선정했다. Windows 큐 미사용.
- **현재 유사 JS만 제작 기준**: 대응 기출 JS/PNG/SVG 및 모든 발견된 -v2 변형, 직접 연결된 기존 유사 SVG, 레거시 plan, 공식 plan·기존 감사 기록을 대조했다. 기출 PNG에서 시각적으로 확인한 숫자와 기출 JS의 숫자는 별개로 구분한다.
- 축 판정: REQUIRED(조건 전달에 도식 필수), BENEFICIAL(이해에 실제 도움), EXEMPT(텍스트·수식 충분). 모든 문항 P/S를 개별 사유로 판정했다.
- 공식 plan의 **JSON 파싱·엔진 Schema 계약·Shallow lint·Full lint는 각 파일 PASS**. STATIC_FIELD_PARITY는 capability·sourceConditions·mathPlan/graphPlan·표현 필드의 정적 대응 검사, DRAWN_FEATURE_PARITY는 실제 선·원호·직각·등길이·기능 점/곡선 필드의 정적 구성요소 검사만 PASS이다. **독립 렌더나 SVG 픽셀 관측 PASS가 아니다.**
- Chromium 재검사: `/usr/bin/chromium` 런처는 있으나 `/usr/lib/chromium/chromium` 실행 본체는 없음(127). 공식 `render-plan.mjs` 실제 재시도는 `/opt/google/chrome/chrome` 바이너리 부재로 `ARCHIVE_PREFLIGHT_FAIL`. 따라서 전체 공식 JSON은 **실제 SVG 렌더 0, RENDER_NOT_RUN**, SVG·PNG·모바일·A4 실제 육안 검수 전부 **NOT_RUN**. 정적 구성 검증과 혼동하지 않는다.
- 허용 변경: 이 시험지와 동시 선정된 정확히 하나의 다른 시험지, 즉 두 공식 `archive/tools/geometry-equation/production/plans/<stem>/` 폴더만. JS/기출/SVG/레거시/엔진/lint 규칙은 변경하지 않았다.

## 전 문항 문제·해설 2축 독립 판정 및 개별 검산

| 문항 | 문제축 P · 독립 판정·사유 | P 공식 plan / 검증 | 해설축 S · 독립 판정·사유 | S 공식 plan / 검증 | 독립 수학 검산·출처 확인 |
|---|---|---|---|---|---|
| q01 | EXEMPT · 거듭제곱 18·27^(−2/3)은 연산 기호만으로 완전하다. | — | EXEMPT · 3³의 분수지수 계산만 거치므로 시각 요소가 해설을 보태지 않는다. | — | 27^(−2/3)=1/9, 결과2. |
| q02 | EXEMPT · 부채꼴의 반지름6과 중심각 π/3이 숫자로 모두 주어져 그림 없이 호 길이를 정할 수 있다. | — | EXEMPT · 호 길이 rθ의 일회 대입이 전부라 부채꼴 작도는 불필요하다. | — | 6·π/3=2π. |
| q03 | EXEMPT · 제2사분면과 cosθ=−5/13 조건이 문장과 수식에 정확히 명시돼 있다. | — | EXEMPT · 부호 선택 sinθ>0과 피타고라스 항등식만 사용한다. | — | sinθ=+√(1−25/169)=12/13. |
| q04 | EXEMPT · 밑 변환·로그 차의 대수 계산식이다. | — | EXEMPT · 1/log₂3=log₃2로 바꿔 진수 나눗셈만 수행한다. | — | log₃54−log₃2=log₃27=3. |
| q05 | EXEMPT · 다섯 지수·근호 등식 중 거짓 찾기여서 그래프 데이터가 없다. | — | EXEMPT · ④ 2^(2/√3)≠4를 비롯해 각각 항등 계산으로 검증된다. | — | ①0,②4,③6,④거짓,⑤6. |
| q06 | EXEMPT · 밑 1/3인 세 로그의 진수 관계를 글로 완전히 주었다. | — | EXEMPT · 감소함수에서 진수 순서 1/5<3<5가 로그값 순서를 역전시킨다. | — | a=log₁/₃5 < −1=c < b=log₁/₃(1/5). |
| q07 | EXEMPT · 수평·수직 이동량 p,q는 함수식의 지수와 상수항 비교로 결정된다. | — | BENEFICIAL · 두 지수곡선을 같은 좌표축에 그려 점근선 −3→4와 오른쪽 이동을 분명히 한다. | q07-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | 2^(x+2)−3→2^(x−3)+4이므로 p5,q7,합12. |
| q08 | EXEMPT · 정의역·점근선·증가/감소의 진위를 기호식으로 판정할 수 있다. | — | BENEFICIAL · 감소하는 log_(1/3)(x+2)−4와 증가하는 log₃x를 실제 곡선으로 대조하고 점(-1,-4)을 표시한다. | q08-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | log_(1/3)(x+2)−4=−log₃(x+2)−4, x>−2; 오답②. |
| q09 | EXEMPT · 삼각함수 덧셈 각의 항등식 결합으로 문항이 완결된다. | — | EXEMPT · 코사인 항 상쇄와 sin²+cos²=1의 계산만 있어 단위원 그림이 없어도 된다. | — | cosθ−cosθ+3cos²θ+3sin²θ=3. |
| q10 | EXEMPT · 두 근 sinθ,cosθ와 이차계수 관계를 수식으로 주었다. | — | EXEMPT · 두 근의 합1/2, 곱k/4를 항등식으로 결합하면 충분하다. | — | 1=(1/2)²−2(k/4)⇒k=−3/2. |
| q11 | EXEMPT · 중첩 근호의 거듭제곱 법칙을 묻는 순수 문자 계산이다. | — | EXEMPT · 안쪽부터 3/2→3/8→11/8→11/24의 지수 계산만 남는다. | — | a·sqrt(a)=a^(3/2), 전체=a^(11/24), m+n=35. |
| q12 | EXEMPT · 모든 x에 대한 f(x+π/2)=f(x)는 주기식의 논리 판별이다. | — | EXEMPT · sin4x만 주기 π/2이고 tan(5x−π/3)의 주기 π/5와 cos2x의 주기 π는 불일치한다. | — | (가)만, 답③. tan은 극점에서 정의되지 않으므로 '모든 실수' 문구는 보기의 함수 정의역 주의 필요. |
| q13 | EXEMPT · 로그 부등식과 정수 최댓값은 진수 제한·인수분해로 충분하다. | — | EXEMPT · x<6,x≠3과 (x−5)(x+3)>0을 교집합으로 처리한다. | — | 정수해 x≤−4, 최댓값−4. |
| q14 | REQUIRED · 원문은 두 지수곡선 y축 교점 A,B 및 서로의 교점 C를 연결한 삼각형을 전제로 하므로 정확한 교점 그림이 핵심이다. | — | BENEFICIAL · 해설에서도 A(0,1/2),B(0,−1),C(log₃4,2)의 위치·면적 높이가 이해를 돕는다. 레거시의 x≈1.262 근사 C는 정확한 곡선 교점이 아니다. | — | 3^x=4 ⇒ C=(log₃4,2); 면적(3/4)log₃4=(3/2)log₃2, 3^area=2√2. ENGINE_CAPABILITY_PENDING: exact transcendental curve intersection log₃4. |
| q15 | REQUIRED · 극값 및 두 x 위치를 함께 전달할 그래프가 문제상 필수지만 현행 식과 위치가 모순되어 제작할 수 없다. | — | EXEMPT · 해설은 주기에서 b=1/2을 얻지만 해당 함수가 지정 x에서 극솟값을 갖는지 검증하지 않으므로 그림으로 보강 불가. | — | CONTENT_CONFLICT_SOURCE: 최대5·최소−1 ⇒ a3,c2; 연속 극솟값 간격4π ⇒ b1/2. x=−π/2에서 sin(bx)=−√2/2≠−1. 레거시는 위상 −π/4를 몰래 추가해 원문 함수와 다름. |
| q16 | EXEMPT · m이 2의 자연수 거듭제곱인지의 조건부 합산은 값 목록으로 전달된다. | — | EXEMPT · 2,4,8,16,32 다섯 항과 나머지45항을 직접 세는 것이 핵심이다. | — | 45+15log₅2, a+b=60. n을 고정 변수로 읽으면 함수 정의가 달라질 수 있어 SOURCE_INTERPRETATION_RISK. |
| q17 | EXEMPT · 두 삼각부등식과 0≤x<π의 겹치는 해집합은 구간 표기로 완결된다. | — | EXEMPT · (π/2,3π/4)∩[π/3,2π/3]=(π/2,2π/3]를 집합식으로 표시한다. | — | sin(π/2)+tan(2π/3)=1−√3. |
| q18 | EXEMPT · x³−4의 인수 정리와 중첩 거듭제곱을 묻는 식 문제다. | — | EXEMPT · a^(3/2)=4에서 a^(9/4)=8로 치환해 나머지4를 얻는다. | — | f(a^(3/4))=a^(9/4)−4=4. |
| q19 | EXEMPT · 농도 변화의 시간 로그식과 한 측정값이 문장으로 전달된다. | — | EXEMPT · log_a8=3log_a2의 배수 관계로 T=3·4분이다. | — | 초기x20,T4이면 x50,T12. |
| q20 | BENEFICIAL · 두 사인곡선 sin3x, sin6x와 수평선 ±k의 네 교점 순서가 문제의 핵심이므로 비교 그래프가 실질적으로 유익하다. | — | BENEFICIAL · 첫 곡선의 대칭축 x=π/6, 둘째 음의 골짜기 대칭축 x=π/4를 함께 보이면 a+b 및 c+d가 도출된다. | — | a+b=π/3,c+d=π/2, cos(5π/6)=−√3/2. ENGINE_CAPABILITY_PENDING: shared-k dual trigonometric panels. |
| q21 | EXEMPT · 1≤x≤3의 지수·로그 합성식만 주어진다. | — | EXEMPT · t=log₂x, 2(t−1)²의 경계값과 꼭짓점 비교가 텍스트로 명확하다. | — | min1 at x2, max4 at x1; 차3. |
| q22 | EXEMPT · a²<a<b<b²와 지수 부등식 진위는 수 순서로 주어진다. | — | EXEMPT · 0<a<1<b 및 (a/b)^1<(a/b)^a로 (다)를 반박한다. | — | (가),(나) 참; (다) 거짓, 답③. |
| q23 | EXEMPT · n,a,b 자연수 조건과 두 로그의 동치가 전부 대수로 지정된다. | — | EXEMPT · n−a=−(n+b), n+b=2^k와 합 제한으로 후보를 직접 열거한다. | — | a=b+2n; n1 b1 한 개, n3 b1,5,13,29 네 개, 합5. |
| q24 | EXEMPT · 지수방정식을 t=2^x+2^−x로 치환하는 판별 범위 문제다. | — | EXEMPT · t≥2에서 t²−kt+16의 양수성을 꼭짓점과 끝점으로 나눠 본다. | — | k<4에서는 끝점 양수, k≥4에서는 k<8, 합 k<8. |
| q25 | EXEMPT · 지수함수 위 점 한 좌표만 자연수와 y<50은 집합 세기 조건이다. | — | EXEMPT · y자연수 49개에서 2거듭제곱6개 제외하고 x자연수 n−1개 더한다. | — | 43+n−1=n+42≥60⇒n≥18. |
| q26 | REQUIRED · 반원 호를 A에서 B까지 2n등분한 Pk의 실제 순서와 BPk 현이 문제 해석에 필수다. | q26-problem.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | BENEFICIAL · 대표 n=4로 A 쪽 첫 점 P1의 위치를 표시하면 원문 해설의 각 인덱스 오류를 독립 확인할 수 있다. | q26-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | CONTENT_CONFLICT_SOURCE(해설): 실제 ∠BAPk=(2n−k)π/(4n), BPk=2cos(kπ/(4n)). 원문 해설의 kπ/(4n), 2sin 식은 역순 번호에 해당. 합은 여전히 4n−2, 최소 n18. 기출 PNG에서는 P1이 B 가까이에 있음. |
| q27 | EXEMPT · 1080°,−270°,4π/3,7π/6의 항등각 계산만 있다. | — | EXEMPT · 주기와 사분면 부호로 (1)1, (2)−1/2을 계산한다. | — | cos1080°=1,sin−270°=1; sin4π/3·tan7π/6=−1/2. |
| q28 | REQUIRED · 사분원 호 A, 수선발 B, 직선 x=r 위 P, θ와 Q의 연결은 정확한 도형 없이 혼동된다. | q28-problem.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | BENEFICIAL · 실제 직각표식이 있는 두 삼각형 OAB와 OPQ를 통해 r sinθ와 r tanθ가 각각 어느 변인지 보여 준다. | q28-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | 대표 O(0,0),Q(10,0),A(6,8),B(6,0),P(10,40/3); AB/PQ=8/(40/3)=3/5=cosθ, a=4/3 예시. 일반값 1/√(1+a²). |
| q29 | EXEMPT · 상용로그 두 식과 실수 x의 열린 구간이 모두 명시됐다. | — | EXEMPT · 5/4·log x가 5/4과 5/2 사이이므로 유일 정수2를 택한다. | — | log x=8/5, x=10^(8/5). |
| q30 | EXEMPT · 에빙하우스 관계식 P=P0/(t+1)^c와 세 부문이 수치 텍스트로 정의된다. | — | EXEMPT · 상용로그 근사와 c의 대소 비교를 각각 수행하면 해설이 완결된다. | — | (1)t15, (2) logP1.56⇒P36.3, (3) c0.2<c0.25이므로 시험 B. |

## 확정 원문 모순의 재현·처리

1. **q15 CONTENT_CONFLICT_SOURCE**: $a+c=5,\ -a+c=-1$이므로 $a=3,c=2$. 연속 최소점 간격 4π는 기본 주기 $2π/b=4π$라서 $b=1/2$를 강제한다. 그러나 첫 최소점 $x=-π/2$에서 $\sin(bx)=\sin(-π/4)=-\sqrt2/2\ne-1$이다. 따라서 원문 형태 `a sin bx+c`는 두 최소점의 위치를 동시에 만족할 수 없다. 레거시의 비영(非零) 위상은 원문을 바꾼 것이므로 공식 plan 없음. 정답 10은 간격·극값만 따로 결합한 형식적 값이고 원문 함수는 존재하지 않는다.
2. **q26 CONTENT_CONFLICT_SOURCE (해설의 방향 오류, 최종 수치는 정상)**: 원문 순서 A→B에서 중심각으로 Pk의 위치각은 $(2n-k)π/(2n)$이므로 $∠BAP_k=(2n-k)π/(4n)$, $BP_k=2\cos(kπ/(4n))$이다. 원문 해설의 $kπ/(4n)$과 $2\sin(kπ/(4n))$는 **B→A 역순 번호**에 대응한다. 합에서는 k→2n−k 치환으로 두 제곱합이 모두 $4n−2$이고 최소 n=18이라는 최종 답은 동일하다. 기출 PNG의 번호 방향과 현행 JS의 글은 서로 다르므로 현행 A→B를 따랐다.
3. **q14 ENGINE_CAPABILITY_PENDING**: 정확한 C=(log₃4,2)가 주어진 두 지수곡선 위에 있어야 한다. 레거시 점 `x=1262/1000`은 약 1.262일 뿐 `log₃4`와 정확히 같지 않다. 현재 official multi-curve overlay는 유리수/근호 좌표와 선형 교점은 지원하지만 이 교점을 정확한 연산으로 생성할 수 없으므로 등록하지 않았다.
4. **q20 ENGINE_CAPABILITY_PENDING**: 한 자유 $0<k<1$에 대해 첫 그래프의 수평선 y=k 교점 a,b와 두 번째 그래프의 y=−k 교점 c,d를 **같은 k 값의 연동된 두 패널**로 비교해야 한다. 사인 하나만의 실험 그래프를 원문 전체 조건 구현이라 주장하지 않았다.
5. **q16 SOURCE_INTERPRETATION_RISK**: 원문의 `f(m)` 분기에서 `m=2^n`의 n은 고정 자연수라고 읽기보다 존재하는 자연수 지수로 읽어야 해설의 2,4,8,16,32 다섯 항 합산과 일치한다.

## 등록 plan의 DRAWN_FEATURE_PARITY 정적 구성요소·독립 수학 대조

- q07 S: 두 실제 `EXPONENTIAL` 곡선 `4·2^x−3`, `2^x/8+4`, 점근선 −3과 4를 분리 표시. 이동 (p,q)=(5,7) 검산.
- q08 S: `LOGARITHMIC` 두 곡선 `log_(1/3)(x+2)−4`와 `log₃x` 및 원문의 점 (−1,−4); 정의역·감소/증가 대조.
- q26 P/S: B=(1,0), A=(−1,0), O=(0,0), 반지름1, 8등분 대표 n=4. P1..P7의 중심각은 A→B 순서에서 157.5°,135°,112.5°,90°,67.5°,45°,22.5°로 모두 22.5° 간격. 실제 `POLAR_POINT`·호·BP 현 필드가 있고, **대표 n=4는 부등식의 최종 해 n≥18을 미리 표시하는 답 도식이 아니라 분할 구조 설명용**이다. SymPy 독립 검산: n=4에서 BP1²+⋯+BP7²=14=4·4−2, n=18에서 4n−2=70.
- q28 P/S: O=(0,0),Q=(10,0),A=(6,8),B=(6,0),P=(10,40/3)으로 원 위 A·OP 공선·AB⊥OQ·PQ⊥OQ를 검산. 실제 `rightAngles`, `planeMarks.arcs`, θ 각호·반지름 `r`을 그리는 필드에 구현. 대표 tanθ=4/3에서 AB/PQ=3/5, 일반식 $1/\sqrt{1+a²}$과 일치. P 도식에는 일반 정답을 적지 않는다.

## 승인·검증 기록

- **독립 수학 검산**: 30문항·60축의 각각 위 사유 및 식 대조, 특히 q14·q15·q26·q28에 SymPy 사용.
- **STATIC_FIELD_PARITY 6/6 PASS (정적)**, **DRAWN_FEATURE_PARITY 6/6 PASS (정적 구성요소)**. 원문 q14·q15·q20은 plan이 없으므로 PASS를 주장하지 않는다.
- **RENDER_NOT_RUN 6/6**, 실제 SVG·PNG·모바일·A4 검수 **NOT_RUN**.
