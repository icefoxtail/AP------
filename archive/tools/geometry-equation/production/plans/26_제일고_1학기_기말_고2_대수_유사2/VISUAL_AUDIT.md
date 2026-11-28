# VISUAL_AUDIT — 26_제일고_1학기_기말_고2_대수_유사2

## 대상·기준·독립 감사 결과

- 현행 JS: `archive/exams/similar/high/h2/1final/26_제일고_1학기_기말_고2_대수_유사2.js`
- 문항 **21개**, 문제축 21·해설축 21, 합계 **42축**. REQUIRED **2**, BENEFICIAL **8**, EXEMPT **32**.
- 공식 실행형 JSON **10개**: 레거시 독립 검토·필요 교정 편입 **6개**(`q07-S,q08-S,q14-S,q16-S,q17-S,q19-S`), 신규 설계 **4개**(`q13-S,q16-P,q17-P,q19-P`). 기존 공식 plan 수정 0·보존 0. JSON 전부 JSON 파싱·Schema·Shallow·Full·정적 두 항목 **10/10 PASS**.
- 원본 대응 `archive/exams/original/high/h2/1final/26_제일고_1학기_기말_고2_대수.js` 및 `archive/assets/images/26_제일고_1학기_기말_고2_대수/` 전체를 확인했다. 원본 `q16.png`, `q17.png`, `q19.png`를 직접 읽었고, `q19-solution.svg`와 `q19-solution-v2.svg`를 별도 변형으로 조사했다. 직접 연결된 유사 SVG는 `q7-S,q8-S,q14-S,q16-S,q17-S,q19-S`이다.
- **ORIGINAL_EXAM_PNG_CONFLICT / ORIGINAL_EXAM_SVG_VARIANT_CONFLICT**: 원본 q19 PNG에는 `y=2x`, `y=−3x`가 직접 찍혀 있고 원본 `q19-solution-v2.svg`의 제목도 이 두 기울기를 명시하지만, 현행 유사2 JS는 `y=±√3x`이다. 원본 q17 PNG도 현행 A,B 두 접점 구성과 달리 추가 C가 있는 별도 도식이다. 원본 수치를 유사2 그림에 옮기지 않았다.
- **CONTENT_CONFLICT_SOURCE 0건**. **ENGINE_CAPABILITY_PENDING 0건**. 문제축에서 정답·풀이 중간값을 숨겼다.

- 기준 GitHub 원격 main: `c0fd2ff0fc87d28e5673700bb3c55ab8c073cd56` (착수 시 직접 재조회). 전체 고2 유사 JS 117건/공식 감사 42건/열린 PR 87건·변경 3,573개를 직접 조사해 사전순 미완료·비충돌 2건을 선정했다. Windows 큐 미사용.
- **현재 유사 JS만 제작 기준**: 대응 기출 JS/PNG/SVG 및 모든 발견된 -v2 변형, 직접 연결된 기존 유사 SVG, 레거시 plan, 공식 plan·기존 감사 기록을 대조했다. 기출 PNG에서 시각적으로 확인한 숫자와 기출 JS의 숫자는 별개로 구분한다.
- 축 판정: REQUIRED(조건 전달에 도식 필수), BENEFICIAL(이해에 실제 도움), EXEMPT(텍스트·수식 충분). 모든 문항 P/S를 개별 사유로 판정했다.
- 공식 plan의 **JSON 파싱·엔진 Schema 계약·Shallow lint·Full lint는 각 파일 PASS**. STATIC_FIELD_PARITY는 capability·sourceConditions·mathPlan/graphPlan·표현 필드의 정적 대응 검사, DRAWN_FEATURE_PARITY는 실제 선·원호·직각·등길이·기능 점/곡선 필드의 정적 구성요소 검사만 PASS이다. **독립 렌더나 SVG 픽셀 관측 PASS가 아니다.**
- Chromium 재검사: `/usr/bin/chromium` 런처는 있으나 `/usr/lib/chromium/chromium` 실행 본체는 없음(127). 공식 `render-plan.mjs` 실제 재시도는 `/opt/google/chrome/chrome` 바이너리 부재로 `ARCHIVE_PREFLIGHT_FAIL`. 따라서 전체 공식 JSON은 **실제 SVG 렌더 0, RENDER_NOT_RUN**, SVG·PNG·모바일·A4 실제 육안 검수 전부 **NOT_RUN**. 정적 구성 검증과 혼동하지 않는다.
- 허용 변경: 이 시험지와 동시 선정된 정확히 하나의 다른 시험지, 즉 두 공식 `archive/tools/geometry-equation/production/plans/<stem>/` 폴더만. JS/기출/SVG/레거시/엔진/lint 규칙은 변경하지 않았다.

## 전 문항 문제·해설 2축 독립 판정 및 개별 검산

| 문항 | 문제축 P · 독립 판정·사유 | P 공식 plan / 검증 | 해설축 S · 독립 판정·사유 | S 공식 plan / 검증 | 독립 수학 검산·출처 확인 |
|---|---|---|---|---|---|
| q01 | EXEMPT · 주어진 A각과 맞은편 한 변이 문자로 완전히 지정되어 별도 작도 없이 외접반지름을 물을 수 있다. | — | EXEMPT · R=BC/(2sin A)로 한 번 대입하므로 외접원 형상은 계산을 개선하지 않는다. | — | sin45°=√2/2, R=8. |
| q02 | EXEMPT · 공차와 제4항만으로 일반항이 정의되어 점·도형 조건이 없다. | — | EXEMPT · a_n=1−3(n−4)=13−3n의 항 이동만 필요하다. | — | a4=13−12=1. |
| q03 | EXEMPT · 유한 제곱합의 항과 상하한이 기호로 모두 표시된다. | — | EXEMPT · j=k+2 치환과 1²,2²의 제외는 식만으로 명확하다. | — | Σ_{j=3}^{10}j²=385−5=380. |
| q04 | EXEMPT · 선형성에 관한 다섯 등식의 진위 판별로 시각 조건이 없다. | — | EXEMPT · ④의 Σa_kb_k≠(Σa_k)(Σb_k)는 두 항 반례로 설명 가능하다. | — | n=2, 모든 a_i=b_i=1이면 2≠4. |
| q05 | EXEMPT · a4=12,a12=−20과 다섯 대수 진술이 전부다. | — | EXEMPT · 공차−4, a1=24, S12=24의 선형 계산으로 비교된다. | — | d=(−20−12)/8=−4; S12=24. |
| q06 | EXEMPT · 세제곱 항을 더하는 기호식 자체가 조건이다. | — | EXEMPT · (k+1)³−3k(k+1)−1=k³ 전개로 즉시 정리된다. | — | Σ_{2..10}k³=3025−1=3024. |
| q07 | EXEMPT · AC cosC+AB cosB=AC라는 코사인 투영 등식만으로 판별 가능하며 동일변 표시가 결론을 노출한다. | — | BENEFICIAL · 코사인 투영의 합이 BC가 됨을 실제 이등변삼각형의 동일 길이 눈금으로 설명한다. | q07-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | AC cosC+AB cosB=BC; BC=AC ⇒ ∠A=∠B. |
| q08 | EXEMPT · 부피216, 총 모서리76과 등비 조건은 세 변수 l,m,n만으로 완전하다. | — | BENEFICIAL · l,m,n을 서로 수직인 실제 직육면체 모서리 4,6,9에 대응시키면 겉넓이의 세 면을 추적하기 쉽다. | q08-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | m³=216, m=6, l+n=13, ln=36 ⇒ {l,n}={4,9}; 겉넓이228. |
| q09 | EXEMPT · a1=4,b8=88와 이웃 항 관계가 문자 수열로 주어졌다. | — | EXEMPT · a8+a10=2a9의 중항 성질은 1차식으로 직접 계산된다. | — | a9=44,d=5,a12=59. |
| q10 | EXEMPT · 홀짝 항 차이와 전체합은 식의 계수 부호만 판정하면 된다. | — | EXEMPT · cos(kπ)=(−1)^k로 부호를 뒤집는 일만 남고 그래프가 필요 없다. | — | Σc_kcos kπ=−Σ(c_(2j−1)−c_2j)=−12; 총합84는 불필요. |
| q11 | EXEMPT · S_n=3n²+n와 유리식 합의 범위를 텍스트로 모두 지정한다. | — | EXEMPT · a_n=6n−2, 역수 망원합의 경계 두 항으로 축약된다. | — | (1/6)(1/10−1/40)=1/80. |
| q12 | EXEMPT · 각의 쌍 합 비율과 BC값은 방정식으로 곧바로 복원된다. | — | EXEMPT · A=60° 이후 사인법칙 한 줄이며 부정확한 임의 각도의 삼각형은 불필요하다. | — | A+B=96°,B+C=120°,C+A=144°⇒A=60°,R=10. |
| q13 | EXEMPT · 사인비4:5:7은 문제에서 아직 변8,10,14를 알리지 않았으므로 수치 삼각형을 먼저 그리면 풀이 노출이다. | — | BENEFICIAL · 해설에서 구한 세 변과 C의 둔각을 엄밀 좌표로 보여 코사인법칙의 대응변을 명확히 한다. | q13-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | B(0,0),C(8,0),A(10,4√6): AB14,AC10,BC8, cosC=−1/5, 넓이16√6. |
| q14 | EXEMPT · x=4와 y=a√x,y=√x의 교점은 문자식으로 정해져 있어 미지 a의 정답 그래프를 먼저 그릴 이유가 없다. | — | BENEFICIAL · 풀이에서 a=4를 구한 뒤 A(4,8),B(4,2),C(4,0)과 BC·OC·AC를 동위치 세로선에 나타낸다. | q14-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | BC2,OC4,AC2a, 4²=2·2a⇒a4; 레거시 좌표 정확. |
| q15 | EXEMPT · S_n과 a_(n+1)의 재귀 관계를 문자로 충분히 정의한다. | — | EXEMPT · S_n 차분에서 a_(n+1)/a_n=(n+3)/(n+2)의 곱 소거가 핵심이다. | — | a2=4,a9=11,S8=55. |
| q16 | REQUIRED · 선분 AC와 지름 BC의 반원 교점 D, 작은 호 CD의 등현점 E를 문장만으로는 혼동하기 쉬워 실제 위치가 필수다. | q16-problem.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | BENEFICIAL · BD⊥AC, 현 CD 중점 M 및 호 중점 E에서 EM=1을 도식으로 보여 준다. | q16-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | C(0,0),B(10,0),A(6,8),D(18/5,24/5),M(9/5,12/5),E(1,3); CD6,OM4,EM1, 넓이3. |
| q17 | REQUIRED · 원 밖 P에서 두 접선 PA,PB, 현 AB와 OP의 교점 M 및 직각을 알아야 길이 비의 대상이 정해진다. | q17-problem.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | BENEFICIAL · OA⊥PA, OP⊥AB로 이루는 직각삼각형이 AM과 PM을 구하는 구조를 나타낸다. | q17-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | O(0,0),P(5,0),A(9/5,12/5),B(9/5,−12/5),M(9/5,0): OA3,PA4,AM12/5,PM16/5, 비3/4. |
| q18 | EXEMPT · 조건별 점화식과 a5=7·초항 범위가 문자로 완결된다. | — | EXEMPT · 역추적 두 분기를 네 번 나열하고 전진 검산하면 도표 없이 후보를 확정한다. | — | a1∈{7,10,13,20}; 합50, 전진 경로 각각 7→8→5→6→7 등 확인. |
| q19 | BENEFICIAL · 기울기 ±√3 두 직선과 둔각 θ의 실제 교차 개형은 어느 각을 묻는지 명확히 한다. 문제축에는 120°를 표시하지 않는다. | q19-problem.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | BENEFICIAL · O(0,0), P(1,√3), Q(1,−√3)를 연결하여 대변 PQ와 코사인법칙을 대응시킨다. | q19-solution.plan.json · SCHEMA/SHALLOW/FULL/STATIC_FIELD/DRAWN_FEATURE 정적 PASS · RENDER_NOT_RUN | OP=OQ=2,PQ=2√3, cosθ=−1/2, θ=120°. 기출 PNG에는 y=2x, y=−3x로 수치가 다름. |
| q20 | EXEMPT · 등비합 S_n=c·2^n+k와 a4=24는 함수열의 산술 관계만 요구한다. | — | EXEMPT · a_n=S_n−S_(n−1) 및 S1=a1로 c3,k−3을 구한다. | — | a4=8c=24, c3,k=−3,S6=189. |
| q21 | EXEMPT · 3^(2n)−1의 8배수 귀납 증명은 대수적 명제다. | — | EXEMPT · 귀납식 9(3^(2k)−1)+8이 8의 배수임이 식으로 완결된다. | — | 기초 n1=8, 귀납 단계 8(9m+1). |

## 실행형 도식의 정적 구성요소·수학 독립 대조

- q07 S: C(0,0), B(7,0), A는 C→B 기준 40°·거리7로 생성. BC=CA=7을 실제 `planeMarks.equalLengths` 선분 눈금으로 표시한다.
- q08 S: 직육면체의 세 변 4·6·9는 `solid-figure-v1`의 실제 `PRISM` 치수이며 곱216, 네 벌 모서리 총합76, 겉넓이228을 별도 검산한다.
- q13 S: 엄밀 좌표 B=(0,0), C=(8,0), A=(10,4√6)에서 AB=14, AC=10, BC=8, 넓이16√6을 검산했다. 숫자 라벨은 그 해당 선분의 `expressionLabels` 필드다.
- q14 S: 제곱근 곡선 `4√x`, `√x`와 x=4에 대해 A(4,8),B(4,2),C(4,0); 레거시를 실 수학과 대조해 편입했다.
- q16 P/S: C=(0,0), B=(10,0), A=(6,8), D=(18/5,24/5), M=(9/5,12/5), E=(1,3). AC=BC=10, 면적 ABC=40, BC 지름 반원 위 D·E, CE=DE, CD=6, OM=4, EM=1, [CDE]=3을 SymPy로 확인. P 도식에는 [CDE]=3·CD=6·M의 풀이선을 노출하지 않고, 등길이·호·선분을 렌더 필드로 표시했다.
- q17 P/S: O=(0,0), P=(5,0), A=(9/5,12/5), B=(9/5,−12/5), M=(9/5,0). OA=OB=3, PA=PB=4, OA⊥PA, OB⊥PB, AM=12/5, PM=16/5를 확인. 실제 `rightAngles`·길이 라벨을 사용하며 P 도식에 AM/PM의 결과값 없음.
- q19 P/S: O=(0,0), 두 방사선의 예시 P=(1,√3), Q=(1,−√3)에서 OP=OQ=2, PQ=2√3, ∠POQ=120°를 검산. P 도식은 `θ`만, S 도식에서만 `120`을 각호에 쓴다.

## 승인·검증 기록

- **독립 수학 검산**: 위 기하문항과 q01~q21의 각 항목별 대수식·선택지·정답·해설을 별도 계산했다.
- **STATIC_FIELD_PARITY 10/10 PASS (정적)**, **DRAWN_FEATURE_PARITY 10/10 PASS (정적 구성요소)**. 실제 엔진 SVG의 후처리·손 SVG 제작 없음.
- **RENDER_NOT_RUN 10/10**, 실제 SVG·PNG·모바일·A4 검수 **NOT_RUN**.
