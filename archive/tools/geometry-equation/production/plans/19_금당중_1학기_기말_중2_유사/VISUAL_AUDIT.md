# 19_금당중_1학기_기말_중2_유사 — P/S 시각 감사 (PLAN_ONLY)

- 기준 main: `46510f10dd1887cdb6268ae3617c3b9b65f73749`
- 원본 JS blob: `a2bd9443e6c060747eecdb52438835ec6cd8cbb1`
- 25문항, 50축. REQUIRED 0 / BENEFICIAL 23 / EXEMPT 27 / BLOCKED 0.
- 기존 문제 SVG 5개와 대응 legacy plan 5개 원격 구조 대조, 기존 파일 보존. 실제 화면/렌더 NOT_RUN. 신규 문제 plan은 발문 조건만 제공.
- #956 기존 EVIDENCE_DEBT 보존, 그 외 열린 PR 182건 변경 경로와 직접 충돌 0.
- 수학 검산 및 신규 JSON·sourceQuote·mappedTo·작도 좌표/표식(수치 정적 평가)·그래프 표시창 정적 검사. 공식 shallow/full lint·엔진·DRAWN_FEATURE_PARITY·렌더·학생 화면·JS 연결·로컬 정규 git diff NOT_RUN.

| qid | P | S | 검산 |
|---|---|---|---|
| 01 | EXEMPT — 자연수 조건은 발문으로 충분 | BENEFICIAL — 자연수 좌표만 고르면 직선 위의 다섯 점이 남는다. · `q01-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | (1,17)…(5,1) 5개 |
| 02 | EXEMPT — 연립식 발문 완결 | BENEFICIAL — 두 직선의 교점에서 x=4, y=7을 동시에 읽는다. · `q02-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | (4,7), 합11 |
| 03 | EXEMPT — 가감법 계수 조정 | EXEMPT — 가감법 계수 조정 | 4×7=28, 7×(−4)=−28; ① |
| 04 | EXEMPT — 세 식 발문 완결 | BENEFICIAL — 두 주어진 식이 (5,−2)에서 만나고 a=−4일 때 세 번째 직선도 이 점을 지난다. · `q04-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | (5,−2), a=−4 |
| 05 | EXEMPT — 두 연립식 발문 완결 | BENEFICIAL — 먼저 고정된 두 직선의 교점 (3,1)을 얻고, 그 좌표를 나머지 두 식에 대입해 a,b를 정한다. · `q05-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | (3,1), a=4,b=−1, ab=−4; ③ |
| 06 | EXEMPT — 연립식 발문 완결 | BENEFICIAL — 분모를 없앤 두 식의 공통해는 (−4,−9)이며 두 좌표의 곱은 36이다. · `q06-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | (−4,−9), 곱36 |
| 07 | EXEMPT — 거리·시간 단위에 맞춘 식 선택이 목적이고 그래프는 불필요 | EXEMPT — 거리·시간 단위에 맞춘 식 선택이 목적이고 그래프는 불필요 | x+y=8000, x/250+y/125=50; ② |
| 08 | EXEMPT — 매개변수 식 발문 완결 | BENEFICIAL — a=−4일 때 두 직선의 기울기는 같고 절편은 달라 교점이 없다. · `q08-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | a=−4, 평행 및 상수항 불일치 |
| 09 | EXEMPT — 정의·반례가 텍스트로 주어져 문제 그림은 답 노출 우려 | BENEFICIAL — 절댓값이 3인 수는 3과 −3 두 개이므로 같은 입력에 두 출력이 생긴다. · `q09-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | x=3 → y=±3; ④ |
| 10 | EXEMPT — 보기의 관계식 판정이 목적 | BENEFICIAL — 넓이가 30으로 일정한 직사각형에서는 가로와 세로의 관계가 반비례이므로 일차함수의 직선과 다르다. · `q10-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | y=30/x만 일차함수 아님; ⑤ |
| 11 | EXEMPT — 이동 조건은 텍스트로 충분 | BENEFICIAL — 두 직선은 기울기가 같고 y절편이 0에서 −5로 변한다. · `q11-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | y=−2x/3−5 |
| 12 | EXEMPT — 함수값 계산 조건 명확 | BENEFICIAL — x=2와 x=5에서 함수값 2와 11을 읽고 더한다. · `q12-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 2+11=13 |
| 13 | EXEMPT — 일차함수 식과 보기 명확 | BENEFICIAL — x가 3 증가하면 y가 6 감소하고, 두 직선은 y절편 (0,6)에서 만난다. · `q13-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | Δy=−6; ① |
| 14 | EXEMPT — 기존 두 절편 그래프 보존 (기존 자산 유지) | BENEFICIAL — x절편에서 y절편까지 가로 4, 세로 3만큼 이동하므로 기울기는 3/4이다. · `q14-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 3/4, y=3x/4+3 |
| 15 | EXEMPT — 함수식 명확 | BENEFICIAL — x절편 4와 y절편 12를 읽고, x가 4 늘 때 y가 12 줄어드는 직선의 기울기를 구한다. · `q15-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 4,12,−3 |
| 16 | EXEMPT — 평행·통과점 조건 명확 | BENEFICIAL — 평행한 두 직선의 기울기는 2이고 새 직선은 (3,5)와 (0,−1)을 지난다. · `q16-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | y=2x−1 |
| 17 | EXEMPT — 수심·압력 변화율이 텍스트로 명확 | BENEFICIAL — 가로축은 수심(m), 세로축은 압력(기압)이다. 수심 845m에서 85.5기압이며 두 축은 단위가 달라 세로 눈금을 확대한다. · `q17-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 1+845/10=85.5 |
| 18 | EXEMPT — 수평선 조건 명확 | BENEFICIAL — x축에 평행한 직선에서는 x가 변해도 y좌표가 7로 일정하다. · `q18-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | y=7 |
| 19 | EXEMPT — 기존 통과점 그래프 보존 (기존 자산 유지) | BENEFICIAL — 두 점의 세로 변화량 4와 가로 변화량 8에서 기울기 1/2을 읽는다. · `q19-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 기울기1/2, a=2,b=12,a−b=−10 |
| 20 | EXEMPT — 세 식 발문 완결 | BENEFICIAL — 첫째 직선과 a=2일 때의 셋째 직선은 일치하고 둘째 직선과 (3,2)에서 만난다. · `q20-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | (3,2), a=2 |
| 21 | EXEMPT — 기존 0~4분 위치 그래프 보존 (기존 자산 유지) | BENEFICIAL — 두 물체의 위치가 같아지는 지점은 (8,16)이며 8분 후에 만난다. · `q21-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 12+x/2=2+7x/4 → x=8, y=16 |
| 22 | EXEMPT — 부호 조건·보기 명확 | BENEFICIAL — a=−1,b=−2,c=2의 대표 예에서 ③만 제2사분면을 지나며, 일반적인 부호 조건도 동일한 기울기·절편 부호를 준다. · `q22-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | ③만 제2사분면; ③ |
| 23 | EXEMPT — 총 시간·주어진 관계가 발문에 명확 | BENEFICIAL — 두 시간 조건의 공통해는 (50,30)이며 가로축과 세로축은 각각 두 활동의 시간(분)이다. · `q23-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 3y=90 → (50,30) |
| 24 | EXEMPT — 기존 세 직선 그래프 보존 (기존 자산 유지) | BENEFICIAL — 기울기 2인 두 직선은 서로 평행하고, 기울기 −1인 직선은 각각 다른 점에서 만난다. · `q24-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | ㄱ∥ㄷ, ㄱ·ㄴ과 ㄴ·ㄷ 교차 |
| 25 | EXEMPT — 기존 직사각형 그래프 보존 (기존 자산 유지) | BENEFICIAL — 직사각형의 중심 (4,4)을 지나는 직선은 넓이를 이등분한다. 주어진 다섯 직선은 모두 그 점을 지난다. · `q25-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 중심(4,4), 다섯 식 모두 통과 |

신규 P 0개 / S 23개. sourceQuote/mappedTo 각각 74/74. 기존 JS/SVG/PNG/메타/4-slot/엔진은 변경하지 않는다.
