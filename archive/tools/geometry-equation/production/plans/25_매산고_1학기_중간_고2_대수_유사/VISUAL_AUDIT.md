# 2025 매산고 1학기 중간 고2 대수 유사 — 전 문항 P/S 독립 감사

- 현행 정본: archive/exams/similar/high/h2/1mid/25_매산고_1학기_중간_고2_대수_유사.js (21문항).
- 대응 기출: archive/exams/original/high/h2/1mid/25_매산고_1학기_중간_고2_대수.js. 기출 SVG·직접 연결 유사 SVG는 각각 archive/assets/images/ 아래 해당 시험지 폴더에 있음.
- P=문제축, S=해설축. REQUIRED=정확 작도가 꼭 필요한 핵심 시각 조건; BENEFICIAL=계산 설명은 가능하나 보조 그림이 유익; EXEMPT=그림으로 추가되는 조건 정보가 없는 독립 대수·계수 계산.
- **21문항·42축: REQUIRED 3 / BENEFICIAL 13 / EXEMPT 26.** 공식 JSON 신규 **5**(P 2/S 3), 기존 수정0·보존0·레거시 직접 복사0.

## 전 문항의 P/S 독립 판정

| 문항 | 문제축 P — 판정·이유 | 해설축 S — 판정·이유 |
| --- | --- | --- |
| 01 | BENEFICIAL — 호 길이 \(2\pi\), 넓이 \(6\pi\)를 부채꼴 반지름·중심각 그림으로 보조 가능. | BENEFICIAL — 넓이 \(S=r\ell/2\)가 \(r=6\)을 주는 면적/호 관계 도해 유익. |
| 02 | EXEMPT — 음수의 세제곱근과 양수의 네제곱근을 수로 판정. | EXEMPT — \(a=-3,b=-2\), 곱6; 그림 불필요. |
| 03 | BENEFICIAL — \(0\le x<2\pi\)에서 \(\sin x=\sqrt3/2\)의 두 교점 탐색은 그래프가 유익. | BENEFICIAL — 사인곡선·높이 \(\sqrt3/2\)의 **실제 수평선**·교점 두 개 및 위치 \(\pi/3,2\pi/3\). **q03-solution.plan.json**. |
| 04 | EXEMPT — 상용로그의 가수·지표. | EXEMPT — \(a=4.25,n=3\), 합7.25; 기호 계산 완결. |
| 05 | BENEFICIAL — 직선 \(x-\sqrt3y+3=0\)과 x축 양의 방향의 각 \(\theta\)를 도형으로 보조 가능. | BENEFICIAL — 기울기 \(1/\sqrt3\), \(\theta=\pi/6\)의 삼각비 차 \(\sqrt3/3\)을 직각삼각형으로 연결 가능. |
| 06 | EXEMPT — \(x+1/x=3\)의 세제곱 차. | EXEMPT — \(x-1/x=\sqrt5\), 결과 \(8\sqrt5\); 항등식만 필요. |
| 07 | BENEFICIAL — 로그함수 \(2\log_5x\)와 역함수의 대칭관계 보기; 곡선 비교 유익. | BENEFICIAL — 역함수 \(y=(\sqrt5)^x\)와 \(y=x\) 대칭, (1,0) 통과를 시각화 가능. |
| 08 | EXEMPT — 모든 실수에서 정의되는 로그의 이차 진수 조건. | EXEMPT — 밑 \(a-1>0,\ne1\)과 진수 최소 \(16-4a>0\), 자연수 \(a=3\). |
| 09 | EXEMPT — 리히터 규모·최대진폭·에너지의 주어진 로그 비율; 지진 구조물 도형 조건 없음. | EXEMPT — 규모차3이면 진폭1000배, 에너지 \(10^4\sqrt{10}\), **발문 지정 \(\sqrt{10}=3.2\)** 적용 32000배. |
| 10 | EXEMPT — 세 유한 곱의 인수분해. | EXEMPT — \(2-a=2^{-7}\), 로그값 −7; 순수 산술. |
| 11 | **REQUIRED** — 최대5·최소−1, 인접한 두 최대점 x좌표 \(\pi/4,3\pi/4\), 정의역 전체 실수인 미정 사인곡선의 정확한 모양. **q11-problem.plan.json**. | **REQUIRED** — 진폭3·주기 \(\pi/2\)·위로2 이동, 위상 \(3\pi/2\), 해설의 두 최고점과 함수 관계를 실제 사인 렌더 필드에 구현. **q11-solution.plan.json**. |
| 12 | EXEMPT — \(\cos^2t+2a\sin t\) 최대값 문제는 기호상 완결; 필수 제시 그래프 없음. | BENEFICIAL — \(s=\sin t\in[-1,1]\)에서 포물선 \(-s^2+2as+1\)의 \(a=-3,0,4\) 꼭짓점·끝점 비교 유익; 합15. |
| 13 | EXEMPT — \(t=2^x>0\) 이차식의 양근 존부. | EXEMPT — \(t^2+at+9=0\), 실근 없음의 경계 \(a>-6\), 최소 정수 −5. |
| 14 | BENEFICIAL — 증가 지수 \(2^x-n\)과 그 역함수의 대칭·교점 구조는 시각 보조가 유익. | BENEFICIAL — \(2^x-x=n\)의 큰 근 및 정수 경계 \(n=2^m-m-1\), 최대 57을 곡선·계단으로 비교 가능. |
| 15 | EXEMPT — \(\log2=a,\log3=b\)에서 \(\log_3 5\)의 밑변환. | EXEMPT — \((1-a)/b\), 그림 필요 없음. |
| 16 | EXEMPT — \(\log2=a\)를 그대로 쓰는 단문. | EXEMPT — 결과 a, 그림 불필요. |
| 17 | EXEMPT — 연립방정식 \(xy^2=1\), 로그식을 만족하는 두 순서쌍 요구. | EXEMPT — \(y=27,1/3\), \(x=1/729,9\)를 대수로 정확 검산, 고정 도형 없음. |
| 18 | **REQUIRED** — 공통 중심 O의 두 부채꼴 호 AB·CD와 방사 구간 AC·BD로 이루어진 원환 부채꼴, 미지 AC의 **형상 배치** 필수. **q18-problem.plan.json**(둘레 정합 미완: PARTIAL). | BENEFICIAL — 둘레 \(36=(r_1+r_2)\theta+2x\)에서 넓이 \(S=-x^2+18x\), 최고점 (9,81)을 실제 곡선에 구현. **q18-solution.plan.json**. |
| 19 | EXEMPT — \(a^x+a^{-x}\)에 대한 3차 합 항등식. | EXEMPT — \(a^k+a^{-k}=4\), \(f(3k)=4^3-3\cdot4=52\). |
| 20 | EXEMPT — 이차방정식 근이 \(\sin\theta,\cos\theta\)인 계수 문제. | EXEMPT — \(a^2-a-1=0\), 판별식으로 음의 근 선택, 세제곱합 \((-1-\sqrt5)/4\) 유도. |
| 21 | EXEMPT — 로그 방정식의 양의 실근 한 개 조건. | BENEFICIAL — \(x^2+ax-a+8\)과 x축의 교점이 \(a=-8\)일 때 양의 중근, \(a>8\)일 때 양의 단일근인 경우그림이 가능; 대수 결론은 독립적. |

BENEFICIAL 미제작 축은 텍스트 해설이 수학적으로 완결된 보조 후보일 뿐 실제 시각 검증 완료를 뜻하지 않는다. 문제축의 설명·라벨에는 모르는 답/매개변수의 풀이값을 선공개하지 않았다.

## 현행 문제·보기·답·해설, 기출/원본 자산, 레거시

1. 현행 21문항 전체를 독립 SymPy·정확 산술·조건별 검산했다. **21/21 정합**, CONTENT_CONFLICT_SOURCE 확정0. 대표: q03 두 삼각근의 합 \(\pi\); q11 \(a=3,b=4,c=3\pi/2,d=2\)에서 18; q13 양의 근 소멸 경계 −5; q14 정수 경계 n=57; q18 둘레 일반식에서 \(S(x)=-(x-9)^2+81\); q21 \(a=-8\)에서 x=4 중근, \(a>8\)에서 하나의 양근. q09는 본문의 근삿값 \(\sqrt{10}=3.2\)를 그대로 사용.
2. 기출 JS와 현행 수치를 별도로 읽음: q11 **기출** 최고3·최저−1, 인접 최대 \(x=\pi/2,3\pi/2\) ↔ **현행** 최고5·최저−1, \(\pi/4,3\pi/4\). q18 **기출** 둘레48 ↔ **현행** 둘레36. 원본 숫자와 현행 정답을 혼용하지 않음.
3. 원본 SVG 직접 확인: 기출 q11.svg, q11-problem-v2.svg, q11-solution.svg, q18.svg, q18-problem-readable-v2.svg, q18-solution.svg(각 기본·변형 별개); 연결 유사 SVG q11-problem.svg 및 q18-problem.svg. q11 유사 SVG에는 정의역이 모든 실수인 주기함수인데도 **x=0,π에 열린 끝점처럼 보이는 시각 표식**이 있다. 공식 JSON은 원 정본대로 sourceDomain=ALL_REALS를 구현하고 가짜 끝점을 두지 않음. 기출 q11/q18 원본 이미지 자산 중 해당 PNG가 없으므로 PNG에 숫자가 인쇄됐다고 주장하지 않는다.
4. 인접 레거시 2개: q11-problem.plan.json의 열린 끝점·원문/변형 혼동 가능성과 무효 mappedTo를 파악하고 현행 정본으로 **공식 신규 재작성**; q18-problem.plan.json의 임의 도식 반지름/각을 발문의 둘레36으로 단정할 수 없어 **공식 개형으로 신규 재작성 + 부분 정합 표기**. 레거시 직접 복사0. 시작 시 이 공식 폴더에 기존 JSON·VISUAL_AUDIT.md 없음.
5. ORIGINAL_EXAM_SVG_VARIANT_CONFLICT는 기본형과 -v2 차이를 구별하는 범주로 기록하고 현행 숫자로 덮어쓰지 않는다. ORIGINAL_EXAM_PNG_CONFLICT는 실제 PNG 없는 축에 무리하게 부여하지 않음. SOURCE_INTERPRETATION_RISK 확정0, CONTENT_CONFLICT_SOURCE 확정0.

## 엄격한 도형 조건과 엔진 보류

- q11-P/S: 함수 \(y=3\sin(4x+3\pi/2)+2\)는 \(\pi/4\), \(3\pi/4\)에서 최고5이고 최저−1. sourceDomain=ALL_REALS이며 problem 축에서 a,b,c,d를 공식 식 라벨로 보여 주지 않았다. 실제 graphPlan의 coefficients, phasePi, sourceDomain, x/y 눈금 및 S축 guides로 기하 조건을 구현했다. 기존 유사 SVG 열린 끝점 오류를 그대로 복사하지 않았다.
- **q18-P의 문제는 둘레36이 단일 도식의 실제 호 길이·선분 길이와 일치함을 증명해야 한다는 점이다.** 도식 대표 좌표는 내반지름6·외반지름12·중심각60°로서 실제 둘레 \(12+6\pi\)이며 **36이 아니다**. 그래프에 수치 반지름·각도를 라벨로 표시하지 않고, 그림의 동심호·방사선 위 배치·미지 x는 정확하나 둘레36의 수치 정합은 미구현으로 엄격히 구분한다. **DRAWN_FEATURE_PARITY 정적 PARTIAL q18-P, ENGINE_CAPABILITY_PENDING q18-P**. 정확 원문 둘레36을 보이는 비근사 단일 폴라 각도/반지름 엔진 구현이 검증되기 전 FULL 금지.
- q18-S는 대표 도식이 아닌 해설의 **기호적 유도**를 통해 \(S=-x^2+18x\)를 얻고 별개 해설 그래프 정점(9,81)을 정확 구현한다. 따라서 q18-P의 PARTIAL 결함을 q18-S가 해소한다고 주장하지 않는다.

## 검증 범위

- 공식 JSON 신규 5개 파싱/Schema/실제 엔진 계약, 공식 Shallow·Full lint **5/5 PASS**. sourceQuote(허용되는 schema 필드에만), sourceConditions.mappedTo 실경로 및 STATIC_FIELD_PARITY 검사 결과는 사이클 합계와 별도로 대조.
- DRAWN_FEATURE_PARITY는 **정적** 필드 충실성 검사. q18-P는 본문에 적힌 둘레36의 수치 정합이 없어 **PARTIAL**, 나머지 4계획은 **정적 FULL**.
- Chromium 본체 /usr/lib/chromium/chromium 부재로 실물 렌더0/5, **RENDER_NOT_RUN 5/5**. SVG·PNG·모바일390px·A4 시각 검사 **NOT_RUN**. 정적 PASS를 시각 검수 PASS로 칭하지 않음.
