# 2020 효천고 고1 1학기 기말 기출 — P/S 독립 SVG production 감사 (PLAN_ONLY)

- 원문: `archive/exams/original/high/h1/1final/20_효천고_1학기_기말_고1_기출.js` (Git blob `b65c1182dc877358e948b128af4b803d7529ba88`). `standardCourse=수학(상)`, 23문항·46개 독립 축, 번호 1–23 연속.
- P/S는 **각각 별도 판정**한다. 문제 이미지 6개(q15,17,18,20,21,23)는 기존 PNG로 유지한다. 해설 SVG 연결 16개(q04–10, q15–23), 모두 기존 자산으로 유지한다.
- `EXEMPT`는 문제/풀이만으로 조건과 결정적 관계가 명확해 추가 도형이 필요하지 않다는 판정이다. `기존`은 현행 파일의 정보 역할이지 새 렌더·학생 화면 합격이 아니다. q14 해설은 교육적으로 유용한 수직선 신규 plan이며 **미렌더·미연결**이다.

| qid | 문제(P) 독립 판정·이유 | 해설(S) 독립 판정·이유 | 독립 수학 검산 |
|---|---|---|---|
| 01 | EXEMPT — 일차식 나눗셈의 대수 조건만 존재 | EXEMPT — 대입 한 번으로 나머지 결정 | P(1)=0 → ① |
| 02 | EXEMPT — 절댓값 두 식과 부등호가 완결 | EXEMPT — x=−1,2로 세 구간을 나누는 식의 결합을 확인 | −4<x<5, 양끝 OPEN → ① |
| 03 | EXEMPT — 두 좌표만으로 거리 결정 | EXEMPT — x·y 차와 피타고라스 계산 충분 | √18=3√2 → ⑤ |
| 04 | EXEMPT — A/B 좌표·내분비 명시 | BENEFICIAL·기존 `q4-solution-v2.svg` — 선분의 2:3 방향과 P | P=(0,22/5) → ① |
| 05 | EXEMPT — 점·기울기 주어짐 | BENEFICIAL·기존 `q5-solution-v2.svg` — 오른쪽 1·아래 3 이동 | y=−3x−5 → ③ |
| 06 | EXEMPT — 평행 대상 직선·점 명시 | BENEFICIAL·기존 `q6-solution-v2.svg` — 기울기 같은 방향 | y=3x+10 → ③ |
| 07 | EXEMPT — 직선식과 점 좌표가 충분 | BENEFICIAL·기존 `q7-solution-v2.svg` — 수선의 발·직각 | 거리 24/5 → ② |
| 08 | EXEMPT — 중심·반지름만으로 원 확정 | BENEFICIAL·기존 `q8-solution-v2.svg` — 중심·반지름의 위치 | (x−3)²+(y−1)²=9 → ④ |
| 09 | EXEMPT — 원과 매개직선 조건 식으로 완결 | BENEFICIAL·기존 `q9-solution-v2.svg` — k=6인 비접촉 사례(전체 답 아님) | k<−5 또는 k>5, 경계 제외 → ④ |
| 10 | EXEMPT — 평행이동 벡터가 수치로 명시 | BENEFICIAL·기존 `q10-solution-v2.svg` — P(1,1)→P′(4,0) | x−3y−4=0 → ② |
| 11 | EXEMPT — 나머지의 순수 합동식 | EXEMPT — 홀수 거듭제곱의 부호만 확인 | 47¹³ ≡ −1 ≡ 47 (mod 48) → ④ |
| 12 | EXEMPT — 두 근의 세제곱합 대수식 | EXEMPT — 근·계수 관계 세 단계로 명확 | 합 2·곱 1/2 → 세제곱합 5 → ⑤ |
| 13 | EXEMPT — 연립다항식의 모든 조건이 식에 존재 | EXEMPT — 네 해를 나열해 최댓값 결정 | (1,−1),(−1,1),(1,0),(0,1); max=3 → ③ |
| 14 | EXEMPT — 두 부등식·정수 조건을 모두 명시 | **BENEFICIAL·신규 `q14-solution.plan.json`** — x<3, x≥a+1의 공통부분과 정수 0·1·2를 수직선에서 분리·결합; 미렌더·미연결 | a∈ℤ, −2<a≤−1 → 유일 a=−1 → ② |
| 15 | REQUIRED·기존 `q15.png` — E/P/R/Q의 선분 교차와 각의 이등분선 위치 | BENEFICIAL·기존 `q15-solution-v2.svg` — BC·AB의 중점, 이등분선, 같은 길이·각 표식 | A=(−1,√3) 대표 배치, S₂/S₁=8−2√7 → ① |
| 16 | EXEMPT — OP/OQ 좌표와 각의 이등분선이 명시 | BENEFICIAL·기존 `q16-solution-v2.svg` — 5:13 내분선의 시각적 방향 | R=(11/2,77/18) → ② |
| 17 | REQUIRED·기존 `q17.png` — 그림의 A/P/C/Q/B 배치와 CPQ | BENEFICIAL·기존 `q17-solution-v2.svg` — 수직이등분선·CM/CG·1:3 내분 | C=(11,9), 다른 후보 (7,−3) 제외 → ④ |
| 18 | REQUIRED·기존 `q18.png` — A/O/B의 일직선·삼각형 내부 위치 | BENEFICIAL·기존 `q18-solution-v2.svg` — AO:OB=2:3와 각 이등분선 | (x+6)²+(y−12)²=180, 퇴화점 2개 제외 → ③ |
| 19 | EXEMPT — 접선·지름 반대점·등변 조건을 글로 명시 | BENEFICIAL·기존 `q19-solution-v2.svg` — r=2 대표 원의 두 접선(실제 등변 해 아닌 사례) | r²=8/5, a+b=4/5 → ⑤ |
| 20 | REQUIRED·기존 `q20.png` — f/g의 실제 세 꼭짓점과 방향이 그림 자료 | BENEFICIAL·기존 `q20-solution-v2.svg` — 두 대응 삼각형의 반사·이동 | (a,b)=(−5,−1), 합 −6 |
| 21 | BENEFICIAL·기존 `q21.png` — t=1일 때 직각이등변 두 위치 | BENEFICIAL·기존 `q21-solution-v2.svg` — 중점과 위아래 후보 C를 비교 | t=2의 C+=(3,3), OC 최대 3√2 |
| 22 | EXEMPT — 좌표 이동·대칭의 두 연산을 식으로 설명 가능 | BENEFICIAL·기존 `q22-solution-v2.svg` — 일반 a가 아닌 a=1 비교 예시 | 공통 y축 점 (0,3) → a=−1 |
| 23 | BENEFICIAL·기존 `q23.png` — 원·접선·P/Q의 위치와 제3사분면 | BENEFICIAL·기존 `q23-solution-v2.svg` — 접선과 Q의 수선·직각 | 접선 y=3x/4, P=(−8,−6), QO=8 |

## 기존 그림 실물·정적 검수

- 위 **문제 PNG 6/6 직접 열람**. q15는 원본의 R/P/E/Q가 선분에 모이는 관계, q17은 A·B 축과 C의 제1사분면, q18은 원점을 지나는 AO/OB, q20은 f와 g의 두 삼각형, q21은 예시 t=1의 두 직각 후보, q23은 제3사분면 P와 수선 Q를 원문·풀이와 대조했다. 일부 스캔 선이 흐리지만 이번 범위에서 원본 자산은 유지한다. PC/390px/A4 가독성은 미실행이다.
- 현행 연결 자산 **22/22 실재**(PNG 6, SVG 16). 연결 SVG **16/16 XML 파싱·role=img·title·desc**, 기존 구버전 포함 이 폴더의 **SVG 30/30 XML 정상**. SVG의 MathJax 경로 라벨은 일반 `<text>` 검사가 아니라 `data-label-kind` + `translate` + 내부 크기·viewBox 경계로 확인했고, 확인 범위에서 바깥 좌표는 없다. 실제 폰트·겹침·픽셀 품질 검증을 대신하지 않는다.
- 축 합계: P 23 = 기존 그림 6 + EXEMPT 17; S 23 = 기존 그림 16 + 신규 BENEFICIAL 1 + EXEMPT 6. **전체 46축 = 기존 22 + 신규 plan 1 + EXEMPT 23**. 기존 q14 S는 원래 이미지가 없는 항목이며 해당 계획을 렌더/연결하기 전까지 시각 결과는 OPEN이다.

## 신규 수직선 plan 계약·패리티

- `q14-solution.plan.json`은 현행 `AUTHOR_GUIDE.md`의 `number-line-figure-v1` 계약을 사용한다. 두 SET 행(첫째 x<3, 둘째 x≥a+1)과 엔진 계산 RESULT, `parameter:{name:a,value:-1}`, RESULT의 `integerPoints:true`가 실제 표시 필드다. `a=-1`은 풀이에서 도출한 **한 경우**이며 다른 a까지 그리는 것처럼 주장하지 않는다. 끝점 OPEN/CLOSED·교집합 `[0,3)`·정수점 `{0,1,2}`를 독립 계산했고 **정적 DRAWN_FEATURE_PARITY 1/1 PASS**다.
- 원문 연속 인용 **`만족시키는 정수 $x$가 3개일 때`(19자)**는 발문에 1/1 정확히 포함된다. 그러나 현행 수직선 capability는 최상위 `sourceQuote`를 **허용하지 않아** JSON에 넣지 않았다. 다른 capability에 적용하는 12–40자 JSON `sourceQuote` 계약을 이 수직선에 억지로 적용하지 않는다(`NUMBER_LINE_FIGURE_PLAN_INVALID`). 원문 증거는 이 감사서에 보존한다.
- plan의 `sourceConditions` **3/3**은 발문/풀이의 조건과 일치하고, 실제 그리기 필드의 `mappedTo` **6/6** 존재한다. `newVisualInformation` 2개는 색의 구분과 정수점 3개를 구체적으로 지정한다. 공식 shallow/full plan-lint **각 1 OK / 0 FAIL / 0 SKIP**. 렌더·PNG·PC·390px·A4·학생 연결·픽셀 패리티 **NOT_RUN (PLAN_ONLY)**.
