# 2024 팔마고 1학기 중간 고2 수학Ⅰ 유사 — 전 문항 P/S 독립 감사

- 현행 정본: archive/exams/similar/high/h2/1mid/24_팔마고_1학기_중간_고2_수학I_유사.js (22문항).
- 대응 기출: archive/exams/original/high/h2/1mid/24_팔마고_1학기_중간_고2_수학I.js, 동명 archive/assets/images/ 원본 폴더, 유사 연결 폴더.
- P=문제축, S=해설축. REQUIRED=조건을 정확 작도할 필요, BENEFICIAL=보조도형이 유익하나 대수 풀이로도 완결, EXEMPT=상응 시각 정보가 필요 없는 순수 기호 판단.
- **22문항·44축, REQUIRED 4 / BENEFICIAL 15 / EXEMPT 25.** 공식 JSON 신규 7(P 2/S 5), 수정0·기존 보존0·레거시 직접 복사0.

## 모든 문항: P와 S 서로 독립 평가

| 문항 | 문제축 P — 판정과 구체적 이유 | 해설축 S — 판정과 구체적 이유 |
| --- | --- | --- |
| 01 | EXEMPT — 5개 거듭제곱근 선지의 참거짓 판단; 제시 도형 없음. | EXEMPT — 음수 홀수·짝수차 실근과 복소근 수는 식으로 완결, 정답③. |
| 02 | BENEFICIAL — 로그함수 평행이동 보기와 증가/감소를 비교하면 시각 이득이 있음. | BENEFICIAL — 증가 로그곡선 \(y=\log_3(x-2)-1\), 점근선 \(x=2\), 점 \((5,0)\)를 그림 필드에 구현. **q02-solution.plan.json**. |
| 03 | EXEMPT — 유계 구간 지수함수의 끝점 최솟값만 묻고 별도 도형 없음. | EXEMPT — \(p=-1,m=3\), 합2를 단조성과 대입으로 얻음. |
| 04 | BENEFICIAL — 시초선·동경과 제3사분면 일반각은 회전 그림으로 비교 가능. | BENEFICIAL — 동경이 같더라도 각의 크기는 유일하지 않음을 그림으로 설명 가능, ㄱ·ㄷ 참. |
| 05 | EXEMPT — 로그 밑·진수의 정의 조건을 기호로 직접 얻음. | BENEFICIAL — \(-2<x<5\), \(x\ne-1\) 사이 정수 0…4를 수직선으로 볼 이점, 답5. |
| 06 | EXEMPT — \(a^x=b^{2y}=c^{3z}=5\) 대수 관계. | EXEMPT — \(1/x+1/(2y)+1/(3z)=3\)에서 답18; 도형 불필요. |
| 07 | EXEMPT — 로그 밑변환 산술. | EXEMPT — \(x=\log_3 40\)에서 \(3^x=40\). |
| 08 | EXEMPT — 연속 로그 합 계산. | EXEMPT — 망원합 \(\log_2((n+4)/4)=3\)에서 \(n=28\). |
| 09 | EXEMPT — 자연수 \(m,n\)의 지수식. | EXEMPT — \((m-6)(n-2)=12\)의 여섯 정수쌍을 전수열거, \(m-n\) 최소 −7. |
| 10 | BENEFICIAL — \(a^n<b^n\)의 두 지수곡선 증가·감소 경우 비교 유익. | BENEFICIAL — \(a<b\), \(b>1,a>1,ab<1\) 분기와 ㄴ·ㄷ 참 관계를 시각 보조 가능. |
| 11 | BENEFICIAL — 반지름7 부채꼴, 동경 \(\theta,5\theta\)의 x축 대칭 그림 유익. | BENEFICIAL — \(6\theta=2j\pi\), 최대 \(2\pi/3\), 호 \(14\pi/3\)을 각 위치로 보조 가능. |
| 12 | EXEMPT — \(b^2<b<a\)의 수 순서 판단. | EXEMPT — \(0<b<1\), 감소 로그·부호의 대수 증명으로 ㄱ·ㄷ. |
| 13 | **REQUIRED** — AB=12인 반원 위 P, 호 BP=2π, Q는 AB 위, AP=AQ, A 중심 호 PQ: 실제 기하 배치 필수. **q13-problem.plan.json**. | **REQUIRED** — 중심각 60°, 원주각 30°, 직각 APB, \(AP=AQ=6\sqrt3\), 면적 \(9\pi\)의 정확 기하 관계. **q13-solution.plan.json**. |
| 14 | EXEMPT — \(3^x=t>0\) 치환 이차식의 두 양근 판정. | BENEFICIAL — \(t^2-(k-1)t+9\)의 판별식·두 양근의 위치 그림 가능, \(k=8,\ldots,11\). |
| 15 | EXEMPT — 양수 거듭제곱의 자연수 순서쌍 수. | EXEMPT — \(2a+b=42\), \(a=3,\ldots,19\)로 17개. |
| 16 | **REQUIRED** — \(2^{\lvert x-1\rvert}+3\)와 \(\log_2(x+k)\)의 미정 k에 따른 두 교점의 \(0<x_1<1<x_2<2\) 위치가 발문의 중심. **ENGINE_CAPABILITY_PENDING**. | BENEFICIAL — \(15<k<30\)의 정수 \(16,\ldots,29\)만 별도 수직선에 정확 표시. **q16-solution.plan.json**; 원 두 곡선의 교점을 표시한 것은 아님. |
| 17 | EXEMPT — \(3^{1/3}+3^{-1/3}\)의 항등식 계산. | EXEMPT — \(3x^3-9x-4=6\)을 직접 전개. |
| 18 | **REQUIRED** — 미정 k,m의 역함수 그래프가 (2,0)을 지나고 수평 점근선 y=−4를 갖는 조건. **q18-problem.plan.json**(계수 해설 라벨 숨김). | BENEFICIAL — 역함수식 \(f(x)=m+(1/k)(1/2)^x\), \(m=-4,k=1/16\), 합 −63/16의 대수 풀이는 완결, 그래프 보조 유익. |
| 19 | EXEMPT — 로그 지수의 자연수 n 및 a≤16. | EXEMPT — \(a=2^{n/2}\), \(n=1,\ldots,8\), 곱 \(2^{18}\). |
| 20 | EXEMPT — 주어진 로그함수 최댓값은 대수로 구하며 도형 제시 없음. | BENEFICIAL — \(\log_3((x-2)(8-x))\) 곡선 최대 (5,2)의 필드. **q20-solution.plan.json**. |
| 21 | EXEMPT — 부채 감소·자본 증가의 시간 모형 설명. | BENEFICIAL — \(5(0.9)^n\), \(1.2^n\) 추세와 5→6년 역전을 두 함수로 그림. **q21-solution.plan.json**. |
| 22 | EXEMPT — \(\log_2x\) 치환 이차부등식 정수해 수. | BENEFICIAL — 두 근 \(2,\log_2n-1\) 사이 정수 구간의 수직선이 유익; \(n=1,15,16\), 합32. |

BENEFICIAL로 분류했으나 JSON을 만들지 않은 축은 수식 해설이 독립적으로 완결하는 낮은 우선순위의 보조 시각 후보이다. 작성하지 않은 축에 엔진 검증 PASS를 주장하지 않는다.

## 원문·기출·기존 자산 직접 대조

1. 현행 유사 JS 22개 문항의 발문·보기/서답형·정답·해설을 각각 읽고 별도 SymPy·정확 산술·열거 계산으로 확인: **22/22 일치, CONTENT_CONFLICT_SOURCE 0**. q09 자연수쌍 (7,14),(8,8),(9,6),(10,5),(12,4),(18,3); q16 k=16…29 14개; q22 n=1,15,16. q13 좌표·내적·거리·원 위 조건 별도 검산.
2. 기출과 현행의 차이: q11 기출 반지름5·동경 \(4\theta\)·y축 대칭, 현행 반지름7·\(5\theta\)·x축 대칭. q13 기출 지름8·호 BP \(4\pi/3\), 현행 지름12·호 BP \(2\pi\). q18 기출 그림의 점근선 −3·x절편1, 현행 점근선 −4·점(2,0). 기출 표현을 현행 정본으로 덮어쓰지 않았다.
3. 실제 원본 파일 확인: 기출 SVG q11-solution.svg/-v2.svg, q13-solution.svg/-v2.svg, q16-solution.svg/-v2.svg를 기본형과 변형으로 따로 확인; 기출 PNG q13.png·q18.png, 유사 연결 SVG q13-problem.svg·q18-problem.svg 대조. **기출 q13 PNG에서 A,B,P,Q의 그림에 보이지 않는 숫자를 인쇄된 값이라고 주장하지 않는다.** 숫자 조건은 기출·현행 JS 텍스트로 확인. 원본 SVG 변형 차이는 ORIGINAL_EXAM_SVG_VARIANT_CONFLICT 범주로 별도 관리하고 현행 JS에 강제 적용하지 않았다. ORIGINAL_EXAM_PNG_CONFLICT도 원본 세대 차이와 현행 충돌을 구분한다.
4. 인접 레거시 계획 q13-problem.plan.json, q18-problem.plan.json을 전부 직접 읽음. 이전 계획의 PRESERVED_ARCHIVE_BANK 같은 무효 mappedTo 및 현재 숫자·좌표 차이 때문에 직접 이관0, 현행 JS와 독립 검산에 맞춰 **2개 공식 계획 신규 계약 재작성**. 시작 시 해당 공식 폴더의 기존 JSON·VISUAL_AUDIT.md 없음.
5. SOURCE_INTERPRETATION_RISK 확정0. ENGINE_CAPABILITY_PENDING은 **q16-P 1축**: 미정 k의 로그곡선과 두 해의 위치를 정확히 동시에 보여 주되 구해야 할 k를 문제축에 노출하지 않는 단일 정적 그래프 계약이 확인되지 않음. q11-P/S의 회전 동경은 BENEFICIAL 미제작일 뿐 정확 구현을 주장하지 않는다.

## 정확 기하 및 정적/실물 판정

- q13 공식 좌표: \(A=(-6,0),O=(0,0),B=(6,0),P=(3,3\sqrt3),Q=(-6+6\sqrt3,0)\). SymPy로 \(|OP|=6\), \(\overrightarrow{OB}\cdot\overrightarrow{OP}/36=1/2\), \(\overrightarrow{PA}\cdot\overrightarrow{PB}=0\), \(|AP|=|AQ|=6\sqrt3\) 확인. 면적 \(\tfrac12(6\sqrt3)^2(\pi/6)=9\pi\). 실제 mathPlan 노드·planeMarks의 각/등길이/호/치수·rightAngles 필드에 구현했다. 발문에서 도출할 중간값은 문제축 설명·라벨에 직접 쓰지 않았다.
- 신규 7개 JSON 파싱, Schema·실제 엔진 계약, 공식 plan-lint Shallow/Full **7/7 PASS**. sourceQuote 및 sourceConditions.mappedTo는 별도 실경로 검증. DRAWN_FEATURE_PARITY는 그림 필드 기준 **정적** 판정이며 실제 이미지 확인과 무관.
- Chromium 본체 /usr/lib/chromium/chromium 부재로 렌더 0/7, **RENDER_NOT_RUN 7/7**. SVG·PNG·모바일390px·A4 실제 시각 감사 **NOT_RUN**. 정적 검사가 실제 렌더 성공을 의미하지 않는다.
