# 2020 매산여고 고1 1학기 기말 — P/S 독립 SVG production 감사 (PLAN_ONLY)

- 정본: `archive/exams/original/high/h1/1final/20_매산여고_1학기_기말_고1_기출.js`; **22문항 / 44축**, 모두 `standardCourse=수학(상)`.
- 기존 문제 그림 **q20 PNG 1개**; 기존 연결 해설 SVG **19개**(q03, q05–q22). 참조 20/20 존재. q01·q02·q04는 현행 해설 그림이 없으며 각 축별로 면제 사유를 판정했다.
- `REQUIRED·기존`, `BENEFICIAL·기존`은 현행 참조 그림의 교육적 기능을 뜻하며 신규 렌더 PASS가 아니다. q13은 현행 SVG의 라벨 잘림을 직접 확인한 **REQUIRED·PLAN_ONLY / 운영 미반영** 항목이다.

| qid | 문제(P) 판정·독립 근거 | 해설(S) 판정·독립 근거 | 발문/정답 독립 검산 핵심 |
|---|---|---|---|
| 01 | EXEMPT — 허근의 켤레와 식 계산이 모두 기호로 완결 | EXEMPT — 복소수 항등식만으로 단계가 설명됨 | ω³=−1, ω·ω̄=1, 1+ω²=ω → −2(①) |
| 02 | EXEMPT — 연립식과 자연수 조건이 수식으로 명확 | EXEMPT — 중근 판별식으로 유일해를 직접 확인 | D=12(a²−1)=0, 자연수 a=1(①) |
| 03 | EXEMPT — 부등식 두 개와 목표 해 구간이 문자로 완결 | BENEFICIAL·기존 `q3-solution-v2.svg` — 양쪽 해집합의 교집합·열림 경계 | (x−3)(x+2)≥0, (x−a)(x−5)<0 → −2≤a<3(③) |
| 04 | EXEMPT — 두 연립방정식의 대수 풀이 | EXEMPT — x=3y 또는 x=−y의 네 경우를 식으로 분리 | y² 합 1+1+13+13=28(④) |
| 05 | EXEMPT — 절댓값·이차부등식만으로 정수 집합 결정 | BENEFICIAL·기존 `q5-solution-v2.svg` — 7개 정수와 열린 구간 비교 | x∈[−2,4] 정수 7개, max|x−2|=4 → a=5(⑤) |
| 06 | EXEMPT — 두 일차부등식의 해 없음은 계수 판정 | BENEFICIAL·기존 `q6-solution-v2.svg` — 반직선 두 방향의 공통 경계 | |2a−1|=0, b−4=0 → ab=2(①) |
| 07 | EXEMPT — 모든 실수 조건이 판별식으로 해석됨 | BENEFICIAL·기존 `q7-solution-v2.svg` — 열린 파라미터 경계·정수점 | (a−6)(a+2)<0 → 정수 −1,…,5의 합 14(②) |
| 08 | EXEMPT — 세 직선 식·평행·수직 조건 충분 | BENEFICIAL·기존 `q8-solution-v2.svg` — 평행 두 선과 수직 방향 | ab=−3, a=2−b, b<0 → (a,b)=(3,−1), 합 10(③) |
| 09 | EXEMPT — 내분·외분비가 식으로 명시됨 | BENEFICIAL·기존 `q9-solution-v2.svg` — A·M·B·P의 직선상 위치 | M=(1,5), P=(−3,1), MP/AM=2(②) |
| 10 | EXEMPT — 두 고정점과 P가 속한 직선이 명시됨 | BENEFICIAL·기존 `q10-solution-v2.svg` — 중점에서 제약 직선까지의 수선 | M=(−1,−1), AB²=52, PM²최소=2 → 30(⑤) |
| 11 | EXEMPT — 직선의 두 절편만으로 방정식 결정 | BENEFICIAL·기존 `q11-solution-v2.svg` — 절편과 추가 점 표시 | y=(3/2)x+6, y=15 → a=6(②) |
| 12 | EXEMPT — 세 꼭짓점·절단선이 모두 주어짐 | BENEFICIAL·기존 `q12-solution-v2.svg` — 작은 삼각형과 넓이 절반 | 전체 6, O쪽 넓이 k²/4=3, 0<k<4 → 2√3(④) |
| 13 | EXEMPT — A,B,C 좌표와 각 변의 외분비가 충분 | **REQUIRED·신규 `q13-solution.plan.json`** — 기존 `q13-solution.svg`의 D(17,−8) 라벨 x=1167.5가 viewBox 최대 x=1100을 벗어나 해설 정보가 잘림; 공식 외분·무게중심 작도 plan으로 재설계, 미렌더·미연결 | D=(17,−8), E=(3,10), F=(−18,−1), G=(2/3,1/3), m+n=1(①) |
| 14 | EXEMPT — A,B,C,D 좌표와 마름모 조건이 기재됨 | BENEFICIAL·기존 `q14-solution-v2.svg` — 대각선의 같은 중점·두 배치 | b=a+5, a=−1 또는 −5 → 최댓값 25(④) |
| 15 | EXEMPT — 두 직선 방정식에서 이등분선 두 후보 결정 | BENEFICIAL·기존 `q15-solution-v2.svg` — 두 이등분선과 양의 기울기 선택 | x+7y−6=0, 7x−y+4=0 → 7+4=11(⑤) |
| 16 | EXEMPT — 두 점·직선의 수직 조건이 모두 주어짐 | BENEFICIAL·기존 `q16-solution-v2.svg` — 수직인 두 직선 위치 | (1−a)/6·(−3/a)=−1, a=1/3; a=0 제외 → 9a=3(③) |
| 17 | EXEMPT — 평행 두 직선·거리 조건으로 완결 | BENEFICIAL·기존 `q17-solution-v2.svg` — 기준선 양옆 두 거리 | |k−6|/√13=√13 → k=19,−7, 합12(④) |
| 18 | EXEMPT — B가 직각인 조건과 세 좌표가 명시됨 | BENEFICIAL·기존 `q18-solution-v2.svg` — 두 직각 꼭짓점 후보의 삼각형 | (a+3)(1−a)=−6 → a²+2a−9=0, 곱−9 |
| 19 | EXEMPT — 절댓값 연쇄 부등식이 좌표 없이도 결정됨 | BENEFICIAL·기존 `q19-solution-v2.svg` — −1≤x<2 교집합 수직선 | 첫째 x<2, 둘째 x≥−1 → 최솟정수 −1 |
| 20 | REQUIRED·기존 `q20.png` — 발문이 세 점의 원래 삼각형 배치를 그림으로 제시 | BENEFICIAL·기존 `q20-solution-v2.svg` — AC 밑변과 B에서 내린 수선·직각 | AC=3√5, AC: x−2y−3=0, d=8/√5, 넓이12 |
| 21 | EXEMPT — 세 직선 식만으로 평행·동시점 여부를 판정 | BENEFICIAL·기존 `q21-solution-v2.svg` — 삼각형이 없는 세 배치 비교 | a=3/2,−3,15/8 → 합3/8 |
| 22 | EXEMPT — 모든 실수 조건과 m이 식으로 명확 | BENEFICIAL·기존 `q22-solution-v2.svg` — 위로 열린 이차함수·상수함수 경계 비교 | t=m−3, t=0 또는 0<t<5 → 3≤m<8 |

## 자산 정적 대조 및 후속

- 기존 q20 PNG를 직접 열어 A(−1,−2), B(1,3), C(5,1), 좌표축과 세 변이 발문에 대응함을 확인했다. 모바일 축소·인쇄 판독성은 **NOT_RUN**.
- 연결 SVG **19/19 XML 파싱·`role=img`**, `title`·`desc`는 각각 **18/19**. 기존 q13 SVG에는 `title`·`desc`가 없고 `<text x="1167.50" ...>D(17,−8)</text>`가 `viewBox="0 0 1100 540"` 밖이다. 해당 결함을 신규 plan의 근거로 기록하며 기존 SVG·JS는 손대지 않았다.
- q13 공식 plan은 A,B,C를 SOURCE_POINT, D/E/F를 `DIVISION_POINT(EXTERNAL,3:2)`, G를 `CENTROID`로 파생한다. `displaySegments`가 원래 세 변·세 연장선·삼각형 DEF를, `coordinateLabels`가 D/E/F/G의 값 표시를 담당한다. 필드가 있는지와 수학 좌표를 검산하되, 실제 라벨 배치·잘림 해결은 후속 렌더의 **EVIDENCE_DEBT**다.
- 축 집계: P 22 = 기존 REQUIRED 1 + EXEMPT 21; S 22 = 기존 BENEFICIAL 18 + 신규 REQUIRED 1 + EXEMPT 3. **44축 중 현행 충족 19, EXEMPT 24, 렌더·연결 대기 1**.
- `number-line-figure-v1`의 계약 최상위 키는 `sourceQuote`를 지원하지 않는다. 수직선 제작 시 원문 인용은 감사 기록으로 분리해야 한다. 이번 신규 q13은 `construction-spike-v1`으로 `sourceQuote`를 허용한다.
- 신규 SVG·PNG 렌더, 기존/신규 픽셀 비교, PC·390px, A4 PDF, JS 신규 연결 및 학생 운영 확인은 **NOT_RUN (PLAN_ONLY)**. 기존 원본 PNG·SVG·JS·엔진 변경 없음.
