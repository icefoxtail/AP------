# 2022 복성고 고1 1학기 중간 기출 — P/S 독립 SVG 감사

- 기준: 원격 main 6e071ed3fc3beeaafe751675ca807ca715a5bae3. 현행 JS 22문항, 문항별 standardCourse 모두 수학(상), 44축 전수 판정.
- 범위: PLAN_ONLY. 현행 JS, 해설 SVG, 레거시 자료, 4-slot 메타, 엔진, Windows 큐를 수정하지 않는다. 렌더·PNG 신규 제작·PC·390px·A4·인쇄·학생 화면은 모두 NOT_RUN.
- P: EXEMPT 22, REQUIRED 0, BENEFICIAL 0. S: BENEFICIAL(기존 연결 SVG) 10, BENEFICIAL(신규 공식 plan) 1, EXEMPT 11. 미판정 0, BLOCKED 0.
- 연결 해설 SVG 10/10 존재, XML 구문·title·desc 10/10 정적 확인. 연결 문제 PNG/SVG 0. 사용하지 않는 옛 q20-solution.svg에는 title·desc가 없으나 현행 JS는 q20-solution-v2.svg를 가리킨다. 비연결 자산은 수정하지 않는다.
- 공식 production/plans/22_복성고_1학기_중간_고1_기출에는 착수 당시 실행형 plan·VISUAL_AUDIT가 없었다. production/exam-figure-ledger의 기존 행은 별도 장부다.

| qid | 문제 P — 개별 판단 | 해설 S — 개별 판단 및 독립 수학 검산 |
|---|---|---|
| 01 | EXEMPT — 두 점 좌표가 직접 제시되어 풀이에 그림이 필요하지 않음. | BENEFICIAL(기존 SVG) — Δx=2, Δy=1, AB=√5; 좌표 두 점과 직각삼각형 대응. |
| 02 | EXEMPT — 중심 (−1,4)과 반지름 2로 원의 식이 결정됨. | BENEFICIAL(기존 SVG) — (x+1)²+(y−4)²=4, 세 번째 보기. |
| 03 | EXEMPT — 다항식 계수 연산이며 공간 관계 없음. | EXEMPT — 2A−B=x²+2y², 첫 번째 보기; 별도 도형은 계산 중복. |
| 04 | EXEMPT — 항등식 전개가 전부 주어짐. | EXEMPT — a=1, b=2, c=5, 두 번째 보기; 계수비교 표도 반복. |
| 05 | EXEMPT — 점과 기울기로 함수가 유일하게 정해짐. | BENEFICIAL(기존 SVG) — y=2x+7, f(1)=9; 기울기와 점 표시. |
| 06 | EXEMPT — x−y, xy 두 수치로 식 계산 가능. | EXEMPT — (x−y)³+3xy(x−y)=64−36=28; 도형 정보 없음. |
| 07 | EXEMPT — 다항식 인수 보기의 대수 비교. | EXEMPT — (x−1)(2x+1)(2x²+1), 2x−1은 인수가 아님. |
| **08** | **EXEMPT** — 보기 ㄱ~ㄹ의 보편 명제를 문장으로 제시하며 문제에서 특정 점 배치를 요구하지 않음. | **BENEFICIAL(신규 q08-solution.plan.json)** — ㄱ만 참. ㄴ 반례를 예시 A=0, B=4, 3:1 내분 P=3과 BA의 1:3 외분 Q=6으로 비교. ㄷ은 반지름 제곱이 음수일 수 있고 ㄹ은 x=c 수직선 반례. |
| 09 | EXEMPT — 복소수 몫의 실수부·허수부 계산. | EXEMPT — (3+4i)/(4−3i)=i, a+b=1; 복소평면 불필요. |
| 10 | EXEMPT — 세 꼭짓점과 내분비가 모두 제시됨. | BENEFICIAL(기존 SVG) — D=(5/3,4/3), E=(11/3,7/3), F=(2/3,7/3), 무게중심 (2,2), a+b=4. |
| 11 | EXEMPT — 두 나머지와 제수 인수가 문자로 완결됨. | EXEMPT — R(x)=x−10, R(2)=−8. |
| 12 | EXEMPT — 두 평행 직선 식과 거리 2가 주어짐. | BENEFICIAL(기존 SVG) — |k+1|/5=2, k=9 또는 −11, 합 −2. |
| 13 | EXEMPT — 정수 계수 인수분해 조건. | EXEMPT — n=(a+1)²−1, 2≤|a+1|≤20, 서로 다른 n은 19개. |
| 14 | EXEMPT — 두 직선과 R의 내분비가 모두 명시됨. | BENEFICIAL(기존 SVG) — f(a)=2a−1, g(b)=2b+5, h(a)=4a+3; 1+3+3=7. |
| 15 | EXEMPT — 두 점과 수직 조건을 식으로 풀이 가능. | BENEFICIAL(기존 SVG) — 기울기 (a−2)/5·(−3/a)=−1, a=−3; a=0의 수직선 경우도 탈락. |
| 16 | EXEMPT — 복소수 성질에 관한 ㄱ~ㄷ 진위. | EXEMPT — √12/√(−3)=−2i, 네 항 합=2+2i, z·z̄=0이면 z=0; ㄴ만 참. |
| 17 | EXEMPT — 나머지 (x−2)² 관계만 사용. | EXEMPT — 이중근 조건에서 x²−ax+b=(x−2)(x−1), a+b=5. |
| 18 | EXEMPT — A, f(x), 접선 기울기와 외분비가 명시됨. | BENEFICIAL(기존 SVG) — Q=(t/2,0), R=(−t,3), t=2√3, 삼각형 넓이 6√3. |
| 19 | EXEMPT — 다항식 인수분해 서술형. | EXEMPT — (x²−4)(x²+2)=(x−2)(x+2)(x²+2). |
| 20 | EXEMPT — 학생이 (3)에 위치 관계의 그림을 직접 그리라는 문제여서 풀이 배열을 문제 그림으로 선공개하지 않음. | BENEFICIAL(기존 SVG) — A=0, P=2, B=3, Q=6 대표 배치; B는 PQ를 1:3으로 내분. |
| 21 | EXEMPT — 세 직선식과 m>0만으로 조건이 완전함. | BENEFICIAL(기존 SVG) — 직각 교점 O, OA=4√10/|3−m|, OB=4√10/|1+3m|, 양수 m=1/2. |
| 22 | EXEMPT — 함수 다항식 나눗셈 몫·나머지 직접 제시. | EXEMPT — 차수 2, f(x)=x²+2x+3, f(2)=11; 전개·계수비교로 완결. |

## 신규 q08 해설 제작 plan과 보존 조건

- 신규 공식 JSON: production/plans/22_복성고_1학기_중간_고1_기출/q08-solution.plan.json. capability는 number-line-figure-v1, 서로 같은 A=0·B=4를 쓰는 POINTS 2행; 첫 행은 내분 점을 엔진의 divides(3:1)로 계산하고 둘째 행에는 외분 반례 Q=6을 표시한다.
- 현행 JS solution의 정확한 연속 인용 24자: **ㄴ. $3:1$ 내분점은 선분 위에 있으므로**. 이 capability는 최상위 sourceQuote를 지원하지 않으므로 JSON에 가짜 필드를 추가하지 않고 감사서에 기록한다.
- 독립 정적 패리티: AP=3, PB=1이고 BQ=2, QA=6이므로 AP:PB=3:1, BQ:QA=1:3. 두 점 P=3과 Q=6은 다름. c1~c3의 sourceConditions와 mappedTo는 모두 실제 표시 필드에 연결한다. 예시 수치 0·4는 문제의 주어진 좌표가 아님.
- 이 수직선은 문제축이 아니라 해설축이다. 직접 정답을 알려 주는 문제 그림은 만들지 않는다. 렌더 후 눈금·점 이름 간섭과 문장 조판은 별도 라인에서 실제 검증해야 한다.
- 공식 shallow/full lint 실행 결과, sourceConditions·mappedTo 존재, 정적 DRAWN_FEATURE_PARITY의 실제 판정과 Git main 반영은 운영 감사에 별도 기록한다. lint PASS를 학생 화면 PASS로 대신하지 않는다.
