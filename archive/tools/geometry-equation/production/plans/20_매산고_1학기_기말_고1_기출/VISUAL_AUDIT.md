# 2020 매산고 고1 1학기 기말 — P/S 독립 SVG production 감사 (PLAN_ONLY)

- 정본: `archive/exams/original/high/h1/1final/20_매산고_1학기_기말_고1_기출.js`, **20문항 / 40축**, `standardCourse=수학(상)`.
- 현행 P: q14·q16·q18·q19의 `image` PNG 4개와 q15 본문 인라인 `<img>` PNG 2개(문제축 **5개 문항 / PNG 6개**). 현행 S: q03–20의 SVG **18개**. 참조 **24/24 존재**.
- `REQUIRED·기존`과 `BENEFICIAL·기존`은 해당 축에 현행 자산이 있다는 뜻이다. 실제 새 렌더·학생 화면 품질을 PASS로 확대하지 않는다. 두 축을 독립 판정했다.

| qid | 문제(P) 판정·독립 사유 | 해설(S) 판정·독립 사유 | 원문/정답 독립 검산 핵심 |
|---|---|---|---|
| 01 | EXEMPT — 항등식에 x=1을 넣는 계산형 | EXEMPT — 인수분해하여 P(x)=x−3; 도형이 수학관계를 추가하지 않음 | a=−4, P(4)=1(①) |
| 02 | EXEMPT — 근과 계수의 관계로 직접 계산 | EXEMPT — 역수 합을 (α+β)/(αβ)로 전개하면 충분 | (−3)/(−1)=3(⑤) |
| 03 | EXEMPT — 두 함수의 식과 접점 조건이 주어져 있음 | BENEFICIAL·기존 `q3-solution-v2.svg` — 포물선과 직선의 한 점 접촉 설명 | (2−a)²=16, 양수 a=6(④) |
| 04 | EXEMPT — 두 부등식과 열린 경계가 완전 명시됨 | BENEFICIAL·기존 `q4-solution-v2.svg` — 첫 해구간과 둘째 한 점 해를 구분 | a=1,b=−2 → (x−1)²≤0, 정수합 1(②) |
| 05 | EXEMPT — 두 좌표와 거리 √5는 수식으로 유일 | BENEFICIAL·기존 `q5-solution-v2.svg` — 좌표 차와 빗변 관계 | a=2(③), a=−1은 조건으로 배제 |
| 06 | EXEMPT — x축에 수직인 선이라는 언어만으로 x=상수 | BENEFICIAL·기존 `q6-solution-v2.svg` — 좌표 (3,4)를 지나는 세로 직선 | x=3(③) |
| 07 | EXEMPT — 평행이동과 수직이 대수식으로 완전 규정 | BENEFICIAL·기존 `q7-solution-v2.svg` — 이동 전후 직선과 직각 관계 | a=2,b=−5, 합 −3(①) |
| 08 | EXEMPT — 원의 한 점·접선 기울기만 요구 | BENEFICIAL·기존 `q8-solution-v2.svg` — 접선 두 개와 반지름 5 | y=−x±5√2(①) |
| 09 | EXEMPT — 원의 지름 양 끝과 직선 식이 주어져 있음 | BENEFICIAL·기존 `q9-solution-v2.svg` — 원과 평행 이동한 직선의 교차 경계 | 3−2√2&lt;k&lt;3+2√2, 정수 1..5(⑤) |
| 10 | EXEMPT — 내분·외분의 기준점과 축 조건이 명시됨 | BENEFICIAL·기존 `q10-solution-v2.svg` — 내분점 P와 외분점 Q가 각각 축에 놓임 | a=b=1, 합 2(③) |
| 11 | EXEMPT — 원의 식과 현을 만드는 직선의 식이 주어짐 | BENEFICIAL·기존 `q11-solution-v2.svg` — 중심에서 현에 내린 수선·반현 | C(−2,3), r=3, 거리 √2 → 2√7(③) |
| 12 | EXEMPT — 원의 중심과 원점 대칭은 좌표 관계로 주어짐 | BENEFICIAL·기존 `q12-solution-v2.svg` — 중심 C,C′의 대칭 배치 | a²=4, 넓이 3π(①) |
| 13 | EXEMPT — 원을 이등분하는 직선의 조건은 식으로 명시됨 | BENEFICIAL·기존 `q13-solution-v2.svg` — y=x 대칭 직선과 원의 중심 통과 | a=2, a²=4(②) |
| 14 | REQUIRED·기존 `q14.png` — 포물선과 네 원 및 사각형 A–B–C–D의 **원본 점 순서**가 필수 | BENEFICIAL·기존 `q14-solution-v2.svg` — 네 중심의 y=±x 교차 및 둘레 비교 | (3,3), (−√3,√3), (−1,−1), (√3,−√3), 둘레 4(√6+√2)(④) |
| 15 | REQUIRED·기존 인라인 `q15.png`·`q15-coordinate.png` — 중점과 세 직선의 동시 지나는 위치·좌표축을 단계별로 제시 | BENEFICIAL·기존 `q15-solution-v2.svg` — AH·EG·FI 및 공점 관계 | a=−3√3, d=√3, e=−√3/5 → ad/e=15√3(⑤) |
| 16 | REQUIRED·기존 `q16.png` — 삼각형 PQR과 모서리 중점 이동 위치 시각화 | BENEFICIAL·기존 `q16-solution-v2.svg` — 변별 세 귀퉁이 삼각형 분할 | S=9(t−1/2)²+3/4, Sα=3/8 |
| 17 | EXEMPT — A,B와 y축 점의 조건이 모두 좌표로 주어짐 | BENEFICIAL·기존 `q17-solution-v2.svg` — 삼각부등식 등호의 직선 연장 위치 | AB 직선 x=0 절편 −17/2 |
| 18 | REQUIRED·기존 `q18.png` — 두 원과 변수기울기 직선의 상대 배치가 발문의 그림에 의존 | BENEFICIAL·기존 `q18-solution-v2.svg` — n=1,2,3별 접선 경계 비교 | 3√5/2&lt;k≤3√2, αβ=9√10/2 |
| 19 | REQUIRED·기존 `q19.png` — 접기 전·후 양쪽 스케치가 선분 XC′의 위치를 규정 | BENEFICIAL·기존 `q19-solution-v2.svg` — 접는 선 EF, C의 대칭점 C′와 P | C′=(−2,4), BP=56/17 |
| 20 | EXEMPT — ab=2, 정사각형의 제1사분면 방향, 대각선의 교점 M까지 문장으로 지정; 해설 축과 중복 회피 | BENEFICIAL·기존 `q20-solution-v2.svg` — M의 움직임과 끝점 포함 반직선 | a+b≥2√2; M=(s,s), s≥√2, 끝점 포함 |

## 기존 자산 대조·기능 판단

- 문제 PNG **6/6 직접 열람**: q14 포물선 위 네 중심 A–D와 접축 원, q15 정삼각형 원형·좌표형 **두 그림**, q16 PQR 내부 분할, q18 두 원과 직선 `y=nx`, q19 접기 전·후 형상이 각각 현재 발문·풀이에서 사용하는 주인공과 일치. 그림에 쓰인 점 이름을 원문대로 따랐고, 기존 이미지는 제거·변경하지 않았다. 작은 모바일 폭에서의 명료성은 아직 **NOT_RUN/EVIDENCE_DEBT**다.
- 해설 연결 SVG **18/18 XML 유효·`role=img`·`title`·`desc` 존재**. 이 시험지의 자산 폴더 전체는 구버전 포함 SVG **36/36 XML 유효**, PNG **6/6** 파일 존재. 구버전 SVG의 메타 누락은 연결본의 PASS로 포함하지 않는다.
- 문제 20축: REQUIRED·기존 5, EXEMPT 15. 해설 20축: BENEFICIAL·기존 18, EXEMPT 2. 미충족 REQUIRED **0**, 신규 시각 계획 **0**: 이미 연결된 그림을 단순 재제작하지 않고, q01·q02는 대수식만으로 충분하다. 이 시험지에 기존 공식 plan 폴더가 없었으므로 `VISUAL_AUDIT.md`만 생성했다.
- 전 문항의 선택지·정답/서술형 답·풀이를 다시 산술 검산 **20/20 일치**. 중요한 엄격 경계: q04의 `≤0` 단일 정수점, q09의 **교점 둘**(<), q18의 **불교차**(>)에서 오른쪽 k경계 포함, q20의 최솟값 달성으로 반직선 시작점 **포함**.
- `number-line-figure-v1`은 실제 AUTHOR_GUIDE의 최상위 허용 필드에 `sourceQuote`가 없음. 이 capability를 쓰지 않은 이번 매산고 audit에서 그 키를 억지로 추가하거나 검증 PASS라고 주장하지 않는다.
- 신규 엔진 SVG·PNG 렌더, SVG 픽셀 패리티, PC·390px 학생 화면, A4 PDF·잘림, JS 그림 참조 변경·게시: **NOT_RUN (PLAN_ONLY)**. 원본 JS·PNG·SVG·엔진·다른 작업 불변.
