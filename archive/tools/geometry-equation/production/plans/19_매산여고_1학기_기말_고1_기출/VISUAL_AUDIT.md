# 2019 매산여고 고1 1학기 기말 — P/S 독립 SVG PLAN_ONLY 감사

- 원문: archive/exams/original/high/h1/1final/19_매산여고_1학기_기말_고1_기출.js
- 기준 main: 8d084988c804f1f7917947018d87adfb48aee8d8 (2026-11-30).
- 23문항·46축. P: REQUIRED 5 / BENEFICIAL 0 / EXEMPT 18. S: REQUIRED 0 / BENEFICIAL 17 / EXEMPT 6.
- 현행 P 다섯 건: q07·q11·q17·q22 PNG, q18 SVG. S 기존 열일곱 건: q03,05,06,08,09,11,12,13,14,15,17,18,19,20,21,22,23 SVG.
- 22개 현행 그림 참조의 파일 존재를 확인했고, 문제 PNG 네 장은 직접 열어 좌표·형상을 대조했다. 기존 SVG는 JS 설명 및 SVG 제목과 정적으로 비교했다.

| 문항 | 문제 P (독립 판정) | 해설 S (독립 판정) | 수학 독립 검산 |
| --- | --- | --- | --- |
| 01 | EXEMPT · 삼차식의 허근 조건이 완전 | EXEMPT · 인수분해·근의 합만 계산 | (x−3)(x²−2x+5) → 허근 합 2 |
| 02 | EXEMPT · 연립식과 알려진 근 모두 제시 | EXEMPT · 대입과 두 근만 계산 | a=−1, b=−7; 다른 해 (5,2) → 17 |
| 03 | EXEMPT · 부등식 텍스트로 완전 | BENEFICIAL · 경계와 포함 여부, 기존 SVG+q3 plan | x≥−2, x<5 → a−b=−7 |
| 04 | EXEMPT · 복소수 보기 텍스트 | EXEMPT · 허근의 대수적 성질 판정 | ω²=−conj(ω), ㄱ·ㄷ 참 |
| 05 | EXEMPT · 엽서 길이 조건 완전 | BENEFICIAL · 부등식 교집합, 기존 SVG+q5 plan | x>20/3, x<10, x≥6 → (20/3,10) |
| 06 | EXEMPT · 좌표·직선 조건 완전 | BENEFICIAL · 기존 직선 SVG에 없는 제곱합 최솟점, 신규 q06 plan | 4(t−2)²+14의 꼭짓점 (2,14) → P=(2,3) |
| 07 | REQUIRED · 중심·반지름 위치 원본 PNG | EXEMPT · 같은 문제 PNG를 보고 식 대입 | C=(−3,2), r=2 → 첫째 보기 |
| 08 | EXEMPT · 두 점과 보기 충분 | BENEFICIAL · 직선 기울기·서로 다른 두 선, 기존 SVG | y=4x−6, ㄱ만 참 |
| 09 | EXEMPT · 두 직선과 점 완전 | BENEFICIAL · 수직·점거리, 기존 SVG | a=1/4, x−8y+6=0, 거리 2/√65 |
| 10 | EXEMPT · 일반 계수 조건 | EXEMPT · 논리 반례를 특정 그림에 고정 불필요 | 수직 mm′+nn′=0, ㄱ만 참 |
| 11 | REQUIRED · 주어진 온도-부피 원본 PNG | BENEFICIAL · 직선 및 36도 예측, 기존 SVG+q11 plan | 기울기 1/6, y(36)=103/2 |
| 12 | EXEMPT · 세 좌표로 원 결정 | BENEFICIAL · 원 중심·반지름, 기존 SVG | 중심 (−2,3/2), r=5/2 → 5π |
| 13 | EXEMPT · 외부 점과 원의 식 | BENEFICIAL · 두 접선 구조, 기존 SVG | 3m²+8m−12=0, A+B+C=12 |
| 14 | EXEMPT · 내분점·수직 조건 | BENEFICIAL · 내분 및 직교, 기존 SVG | P=(−1,4), 3x+y−1=0 → 4 |
| 15 | EXEMPT · 원과 두 고정점 | BENEFICIAL · 무게중심 자취의 원, 기존 SVG | (x−2/3)²+(y+1/3)²=1/9 |
| 16 | EXEMPT · 켤레근 조건 | EXEMPT · 비에타 계산만 | 실근 −3, a=−1, b=15 → 11 |
| 17 | REQUIRED · P,C,D 배치 원본 PNG | BENEFICIAL · 넓이비·내분 관계, 기존 SVG | 무게비 O:A:B=1:3:2 → P=(3,5) → 2 |
| 18 | REQUIRED · 두 접선 문제 SVG | BENEFICIAL · 접점 현·직각 및 닮음, 기존 SVG | CP=5, CM=2, PM=3, AM=√6 → 3√6 |
| 19 | EXEMPT · 두 함수와 항상 위쪽 조건 | BENEFICIAL · 매개변수 경계, 기존 SVG+q19 plan | D(x)=(m+3)(x−1)²+4−m >0 → [−3,4) |
| 20 | EXEMPT · 벡터 등식과 좌표 | BENEFICIAL · 내분비를 기존 SVG로 시각화 | 3AB=2BC → (a,b)=(1,−1) → −2 |
| 21 | EXEMPT · 부등식·정수 조건 완전 | BENEFICIAL · 기존 a=1/2 사례에 두 정답 구간, 신규 q21 plan | 정수 후보 2~7 → 0<a≤1 또는 8≤a<9 |
| 22 | REQUIRED · H의 위치·직각이 있는 PNG | BENEFICIAL · 수선·삼각형 넓이, 기존 SVG | H=(−2,4), AH=√5, OH=2√5 → 5 |
| 23 | EXEMPT · 원·직선·교점 조건 완전 | BENEFICIAL · 기존 k=1 사례에 접선 경계, 신규 q23 plan | 중심 거리 < 반지름 → −2<k<2 |

## 공식 plan 및 계약

- 기존 q3/q5/q11/q19 plan 네 파일을 삭제하지 않고 보존했다. 원문이 아닌 가상 경로 PRESERVED_ARCHIVE_BANK를 제거하고 실제 수직선 끝점·그래프 계수·표시점 필드로 sourceConditions.mappedTo를 연결했다.
- 신규 q06 plan은 거리의 제곱합 그래프 F(t)=4t²−16t+30의 꼭짓점 M(2,14)을 추가한다. 신규 q21 plan은 0<a≤1, 8≤a<9 두 SET 조각, 신규 q23 plan은 −2<k<2 열린 SET을 표시한다. 원본 SVG는 그대로 유지.
- SOURCE_QUOTE: q06·q11은 실제 JS 발췌 12~40자를 사용. q3/q5/q19/q21/q23은 number-line-figure-v1 계약의 허용 최상위 키에 sourceQuote가 없어 계약 비지원(NOT_APPLICABLE), sourceConditions에 출처와 도형 대응을 남긴다.
- 문제 그림에 해답을 선공개하는 신규 plan은 없다. 신규·기존 plan 여덟 건의 각 capability 수학·구간·필드 대응은 정적 패리티 감사서에 기록한다.
- 새 SVG 렌더·PNG 산출·PC·390px·A4·픽셀 비교: 모두 NOT_RUN. 기존 파일의 정적 존재·수학 검사는 신규 이미지 배포나 시각 QA 완료를 의미하지 않는다.
