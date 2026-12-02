# 2021 순천고 고1 1학기 기말 기출 — P/S 독립 감사 (PLAN_ONLY)

- 현행 JS: `archive/exams/original/high/h1/1final/21_순천고_1학기_기말_고1_기출.js`
- `main` 출발점: `104bf0ce3699281aaedcfb1baab522fefc106b08`; JS blob: `6a62867f3ac76bb1e92e0749bc8bd42c3037a511`
- 교육과정 `수학(상)`; 22문항, 문제 22축·해설 22축(총 44축).
- 기존 현행 연결: 문제 원본 PNG 2개(q13, q14), 해설 SVG 17개. 연결 SVG의 경로·XML·루트 `role="img"`·title/desc를 정적으로 확인했다. 이전 버전 SVG 12개는 미연결이며 덮어쓰지 않았다.
- `BENEFICIAL_PLAN`은 신규 공식 JSON의 계획 단계이며 실제 렌더·게시 완료가 아니다. `EXEMPT`는 해당 축에서 식·표·서술을 반복하는 장식 그림을 생략한 것이다.

## 22문항 × P/S 판정 및 독립 수학 대조

| 문항 | 문제 그림(P) 판정·독립 사유 | 해설 그림(S) 판정·독립 사유 | 수학 검산의 결정적 값 |
|---|---|---|---|
| q01 | EXEMPT — 절댓값 비교 식과 정수 합 조건이 명확 | BENEFICIAL_PLAN `q01-solution.plan.json` — 해 구간의 닫힌 양 끝과 정수 네 개를 수직선으로 통합 | −1/2≤x≤13/4, 정수 0,1,2,3; 합 6(①) |
| q02 | EXEMPT — 두 이차식과 첫 해 구간이 문자로 충분 | EXEMPT — 판별식의 부호만 보면 해 없음이 결정 | a=1,b=6, D=−23, 해 없음(⑤) |
| q03 | EXEMPT — 세 좌표로 무게중심이 유일 | EXISTING_SVG — 세 중선과 G의 관계 | G=(4,−1), ab=−4(②) |
| q04 | EXEMPT — A, B의 좌표로 직선 위치가 유일 | EXISTING_SVG — 중점 M과 수직이등분선 | M=(1,3), y=2x+1(⑤) |
| q05 | EXEMPT — ㄱ~ㄹ 네 후보의 직선식이 명시됨 | EXISTING_SVG — 점 P에서 후보 직선까지의 수선 거리 비교 | ㄴ 거리1, ㄷ 거리1, 나머지 ≠1(④) |
| q06 | EXEMPT — 원 방정식이 곧 조건 | EXEMPT — 완전제곱 후 r²>0만 검사, 추가 위치 그림 불필요 | 중심(−1,3), r²=10−k>0 → k<10(②) |
| q07 | EXEMPT — 두 축에 접함과 점 (2,1) 제공 | EXISTING_SVG — 두 접원·중심 간 거리를 표시 | 반지름 r=1,5; 중심 (1,1),(5,5); 4√2(②) |
| q08 | EXEMPT — 문자 계수의 두 그래프 위치를 문제 그림에 고정하면 오해 | EXISTING_SVG — k=3의 양의 차함수 사례를 기존 그래프로 설명 | (k−1)(k−17)<0, 정수 2~16 총15(①) |
| q09 | EXEMPT — 순서를 묻는 보기의 해답을 문제 그림에 미리 보이지 않음 | BENEFICIAL_PLAN `q09-solution.plan.json` — ㄱ의 수치 예시 A1·P3·B5·C7로 내분과 외분의 서로 다른 위치를 드러냄 | p=(a+b)/2, ㄱ의 c=7; ㄴ·ㄷ 거짓(①) |
| q10 | EXEMPT — A, B와 직선식으로 P가 유일 | EXISTING_SVG — 수직이등분선과 주어진 직선의 교점 | P=(13/2,−9/2), a−b=11(①) |
| q11 | EXEMPT — P는 선분 연장선의 미지 점 | EXISTING_SVG — 공통 높이에서 밑변 4:1 비교 | P=(−14/3,4/3), b−a=6(④) |
| q12 | EXEMPT — A, B, C 좌표와 면적 이등분 조건 | EXISTING_SVG — D가 BC의 중점이라는 관계 | D=(1,3), AD:y=2x+1(③) |
| q13 | EXISTING_PNG — AP⊥BP 및 두 점의 위치를 원본 그림에 제시 | EXISTING_SVG — P에서 직각인 ABP와 외심인 AB 중점 | n=5, 외심(5/2,2), ab=5(③) |
| q14 | EXISTING_PNG — 직선·OAP의 상대 위치를 원본 그림에 제시 | EXISTING_SVG — 평행선과 수선 높이의 관계 | OA=5, 높이16/5, 넓이8(④) |
| q15 | EXEMPT — 주어진 원·접선 각만으로 조건 확정 | EXISTING_SVG — 두 접선·두 접점의 직각·각 이등분 | OP=2√3, 자취 둘레4√3π(③) |
| q16 | EXEMPT — A, B 및 y=x−2가 주어져 현을 유일하게 결정 | EXISTING_SVG — 지름 AB인 원의 현 PQ와 중심에서 내린 수선 | 중심(0,1), r²=15, d²=9/2, PQ²=42(⑤) |
| q17 | EXEMPT — 원과 A, B 좌표가 명시됨 | EXISTING_SVG — 원에서 중점 M까지 최단·최장 위치 | M=(−1,3), CM=5, PM=3·7, 합136(①) |
| q18 | EXEMPT — a가 가변이므로 특정 교점 모양을 문제에 제공하지 않음 | EXISTING_SVG — a=0의 두 교점·꼭짓점 예시 | m−n=−2/3(a−1)²−1/3, |k+1|=2/3(②) |
| q19 | EXEMPT — AP−BP의 최댓값과 좌표를 구하는 문제로 정답 선노출 방지 | EXISTING_SVG — A,B,P 공선 및 x축 교점 | AB=13, P=(25/4,0), 합38(⑤) |
| q20 | EXEMPT — 두 원 방정식과 접점 (4,3) 명시 | EXISTING_SVG — 첫 원의 접선과 둘째 중심에서의 수선 | 4x+3y−25=0, 중심거리2, k=4 |
| q21 | EXEMPT — 정수 p,q의 가능 범위와 연립식이 문자로 충분 | EXEMPT — 14쌍을 빠짐없이 나열한 해설에 단일 모양의 그림은 새 분류 정보를 주지 않음 | x∈{−7,…,1}, (p,q) 정확히14쌍 |
| q22 | EXEMPT — 세 직선식이 삼각형을 유일하게 정함 | EXISTING_SVG — 세 교점과 직선 y=x에 대한 높이 | A=(−1,−1),B=(6,6),C=(2,−2), 넓이14 |

## 기존 자산과 신규 plan의 독립 대조

- q13 문제 원본 PNG의 A는 (0,2), B는 (n,2)에 있고 AP⊥BP 기호가 P에 표시되어 발문과 맞는다. q14 원본 PNG의 OA 방향과 `3x−4y+16=0` 방향은 평행이고 P가 그 직선 위에 있다. 두 PNG 모두 직접 열어 수치·라벨과 주어진 관계를 대조했으며 보존했다.
- 현행 해설 SVG 17/17이 JS와 동일한 경로에 존재하며 루트 역할·제목·설명을 가진다. 폴더 안 29개 SVG 전부 XML 파싱 PASS. 구버전 12개는 연결 안 됨. q13 원본 해설 제목은 도형이 비율 그대로가 아닌 개념도임을 밝히며, 문자 조건·직각 기호 대조를 벗어난 정량적 픽셀 패리티는 주장하지 않는다.
- q01 새 plan: 원문 31자 `부등식 $|x-7|\ge 3|x-2|$를 만족시키는 정수`가 정확한 q01의 연속 발췌. `mappedTo`는 SET의 닫힌 lo/hi와 정수점 세 필드; SymPy 독립 제곱부등식 계산과 정수 목록이 일치. DRAWN_FEATURE_PARITY 정적 PASS.
- q09 새 plan: 원문 28자 `선분 $BC$를 $m:n$으로 외분하는 점이 될 때`가 q09의 연속 발췌. `mappedTo`는 POINTS의 A·B·P·C 실제 value 네 필드; 별도 식으로 p=(a+b)/2 및 ㄱ에서 c=7,p=3을 확인했다. A=1, P=3, B=5, C=7이므로 AP/PC=BP/PC=1/2. **ㄱ의 사례 도해이며 ㄴ·ㄷ의 일반 부정 증명이라고 주장하지 않는다.** DRAWN_FEATURE_PARITY 정적 PASS.
- **엔진 계약 예외:** 공식 `number-line-figure-v1`은 최상위 `sourceQuote`를 허용하지 않는다(`NUMBER_LINE_FIGURE_PLAN_INVALID` 확인). 위 두 원문 인용은 감사서에서 12~40자 및 실제 발문 연속 일치로 검증하고, 실행형 plan에는 엔진 계약상 허용하는 필드만 저장했다. 엔진·lint를 수정하거나 검사를 완화하지 않았다.
- 공식 `plan-lint.cjs --shallow`: q01/q09 **2 OK, 0 FAIL, 0 SKIP**. full: **2 OK, 0 FAIL, 0 SKIP**. `mappedTo` 실제 경로 7/7, 정적 시각정보 대조 2/2, 문제 정답 선공개 plan 0.

## 상태 분리

| 분류 | 결과 |
|---|---|
| P/S 판정 | 22/22 + 22/22 완료. P=기존 PNG 2·EXEMPT 20, S=기존 SVG 17·BENEFICIAL_PLAN 2·EXEMPT 3 |
| 원문·보기/서답형 답·해설 독립 검산 | 22/22 일치; q09 기호식, q16 현 길이, q18 최댓값, q21 정수쌍 14개 별도 검산 |
| sourceQuote 원문 연속 확인(감사서)·mappedTo·정적 시각정보 대조 | 2/2·7/7·2/2 PASS; plan 최상위 `sourceQuote`는 capability 계약상 비지원 |
| 신규 엔진 SVG 렌더, PNG 생성, Chromium, PC·390px 학생 화면, A4, 픽셀·잘림 검수, JS 게시 | **NOT_RUN — PLAN_ONLY** |

기존 시험지 JS·PNG·SVG·레거시·엔진·다른 라인·Windows 로컬 큐에 쓰기 없음. 신규 JSON의 학생 가독성·클리핑·실제 SVG 도형 검수와 JS 연결은 렌더 담당 후속 작업이다.
