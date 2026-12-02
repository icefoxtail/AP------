# 20_풍덕중_1학기_기말_중2_유사 — P/S 시각 감사 (PLAN_ONLY)

- 기준 main: `46510f10dd1887cdb6268ae3617c3b9b65f73749`
- 원본 JS blob: `ee09249a5a3ec3b9198ecc109fd1f4899c40e655`
- 25문항, 50축. REQUIRED 0 / BENEFICIAL 15 / EXEMPT 35 / BLOCKED 0.
- 기존 문제 SVG 11개와 대응 legacy plan 11개 원격 구조 대조, 기존 파일 보존. 실제 화면/렌더 NOT_RUN. 신규 문제 plan은 발문 조건만 제공.
- #956 기존 EVIDENCE_DEBT 보존, 그 외 열린 PR 182건 변경 경로와 직접 충돌 0.
- 수학 검산 및 신규 JSON·sourceQuote·mappedTo·작도 좌표/표식(수치 정적 평가)·그래프 표시창 정적 검사. 공식 shallow/full lint·엔진·DRAWN_FEATURE_PARITY·렌더·학생 화면·JS 연결·로컬 정규 git diff NOT_RUN.

| qid | P | S | 검산 |
|---|---|---|---|
| 01 | EXEMPT — 이차항 소거·차수 판별 | EXEMPT — 이차항 소거·차수 판별 | ②,④ |
| 02 | EXEMPT — 동류항 정리 | EXEMPT — 동류항 정리 | 7x²−11x+3; ③ |
| 03 | EXEMPT — 네 식 비교는 발문과 기존 그림으로 충분 (기존 자산 유지) | EXEMPT — 네 식 비교는 발문과 기존 그림으로 충분 (기존 그림 재사용 가능) | 지호=민준=−3x²+2x; ② |
| 04 | EXEMPT — 역연산 | EXEMPT — 역연산 | A=x²+2x+4, 3x²−x+9; ⑤ |
| 05 | EXEMPT — 문장과 부등호 번역 | EXEMPT — 문장과 부등호 번역 | 9−2x≥x+3; ① |
| 06 | EXEMPT — 수직선 결과는 해설에서만 | BENEFICIAL — 2/3을 포함하지 않는 오른쪽 해집합에서 보기 1과 2를 읽는다. · `q06-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | x>2/3, 후보 1,2; ④⑤ |
| 07 | EXEMPT — 부등호 방향의 성질 | EXEMPT — 부등호 방향의 성질 | ④만 >; ④ |
| 08 | EXEMPT — 차수 및 부등식 정의 | EXEMPT — 차수 및 부등식 정의 | ② −6x+6≤0; ② |
| 09 | EXEMPT — 틀린 보기와 실제 해의 방향 비교는 해설에서 | BENEFICIAL — 음수 −3으로 나누면 방향이 뒤집혀 −3보다 작은 수가 해이다. · `q09-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | ③ x<−3; ③ |
| 10 | EXEMPT — 기존 닫힌 왼쪽 수직선은 해설에도 충분 (기존 자산 유지) | EXEMPT — 기존 닫힌 왼쪽 수직선은 해설에도 충분 (기존 그림 재사용 가능) | (a+7)/4=3 → a=5; ① |
| 11 | EXEMPT — 텍스트로 수량 조건 명확 | BENEFICIAL — 양의 자연수 중 8 미만이 가능하며 8은 포함되지 않아 최대는 7이다. · `q11-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 40−x>2(8+x) → x<8, 최대7; ⑤ |
| 12 | EXEMPT — 기존 등변사다리꼴 그림 보존 (기존 자산 유지) | BENEFICIAL — 평행한 AD와 BC 사이의 동측내각 124°와 56°의 합은 180°이다. · `q12-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 180−124=56; ③ |
| 13 | EXEMPT — 기존 대각선 그림 보존 (기존 자산 유지) | BENEFICIAL — 대변의 길이는 같고 대각선은 이등분되므로 삼각형 OCD의 세 변은 7, 5, 6 cm이다. · `q13-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 5+6+7=18; ② |
| 14 | EXEMPT — 기존 그림은 일반 사각형의 참고도(실제로 평행사변형 모양); 보기의 조건을 대신하지 않음 (기존 자산 유지) | BENEFICIAL — ①에서는 AB와 DC만 평행해도 조건을 만족하고, ⑤에서는 AD와 BC만 평행해도 조건을 만족한다. · `q14-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | ① 반례·⑤ 반례; ①⑤ |
| 15 | EXEMPT — 기존 4:5 비율 그림 보존; 비율 표시는 길이 실측값 아님 (기존 자산 유지) | BENEFICIAL — 둘레 54 cm에서 이웃한 두 변의 합은 27 cm이며 4:5로 나누면 12 cm와 15 cm이다. · `q15-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 27×4/9=12; ④ |
| 16 | BENEFICIAL — 평행사변형 ABCD의 내부 점 P와 삼각형 PAD를 나타낸다. · `q16-problem.plan.json` · SVG_TO_CREATE / NOT_RUN | BENEFICIAL — 두 삼각형의 밑변 길이는 같고 두 높이의 합은 평행사변형의 높이이므로 넓이 합은 32이다. · `q16-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 15+17=64/2; ③ |
| 17 | EXEMPT — 기존 평행사변형 그림 보존 (기존 자산 유지) | BENEFICIAL — 직사각형에서는 대각선의 길이가 같을 수 있으나 서로 수직일 필요는 없으며 마름모는 대각선이 수직이고 이웃한 변의 길이가 같다. · `q17-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | ①③은 직사각형 조건; ①③ |
| 18 | EXEMPT — 기존 직사각형 그림 보존 (기존 자산 유지) | BENEFICIAL — OBC와 OAB가 이등변삼각형이므로 각 BOC는 110°, 각 OAB는 55°이다. · `q18-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 110+55=165; ① |
| 19 | EXEMPT — 기존 AC 그림 보존 (기존 자산 유지) | BENEFICIAL — 두 대각선 AC와 BD는 각각 10 cm이고 서로 수직이므로 넓이는 두 대각선의 곱의 절반이다. · `q19-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | AC=BD=10, 10×10/2=50; ⑤ |
| 20 | EXEMPT — 기존 평행선 및 넓이 그림 보존 (기존 자산 유지) | BENEFICIAL — AC와 DE가 평행하므로 ACD와 ACE의 넓이가 같다. 전체 넓이 45를 밑변비 4:5로 나누면 ABC의 넓이는 20이다. · `q20-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 45×4/9=20; ② |
| 21 | EXEMPT — 판단할 네 명제는 텍스트로 충분 | BENEFICIAL — 등변사다리꼴은 평행한 한 쌍의 대변만 있어도 동측내각의 합이 180°이고 대각선은 서로 이등분하지 않지만, 직사각형은 대각선이 같고 마름모는 대각선이 수직이다. · `q21-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 거짓·참·거짓·참; ④ |
| 22 | EXEMPT — 단항식 나눗셈과 대입 | EXEMPT — 단항식 나눗셈과 대입 | −2xy−4x=10 |
| 23 | EXEMPT — 같은 수를 빼고 음수로 나누는 대수 과정 | EXEMPT — 같은 수를 빼고 음수로 나누는 대수 과정 | a>b |
| 24 | EXEMPT — 발문에 사각형 조건 추가 흐름이 화살표로 제공됨 | EXEMPT — 발문에 사각형 조건 추가 흐름이 화살표로 제공됨 | ① 한 쌍 평행, ② 다른 쌍 평행, ③ 직각, ④ 이웃변 같음, ⑤ 이웃변 같음 |
| 25 | EXEMPT — 기존 사다리꼴과 교점 보존 (기존 자산 유지) | BENEFICIAL — 같은 밑변 SR과 높이를 가진 PSR, QSR에서 공통 OSR을 빼면 남는 POS와 QOR의 넓이가 같다. · `q25-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | PSR=QSR, 공통 OSR 제거 → POS=QOR |

신규 P 1개 / S 14개. sourceQuote/mappedTo 각각 51/51. 기존 JS/SVG/PNG/메타/4-slot/엔진은 변경하지 않는다.
