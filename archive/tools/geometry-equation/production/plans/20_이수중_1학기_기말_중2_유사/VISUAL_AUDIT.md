# 20_이수중_1학기_기말_중2_유사 — P/S 시각 감사 (PLAN_ONLY)

- 기준 main: `53cad3e92b5df501865c5a74770014d2af0f823f`
- 원본 JS blob: `f23dfc38c5d3ae9a713ae5c59e6fa5f7138af66f`
- 범위: 24문항 × P/S = 48축. R0/B10/E38/BLOCKED0 (기존 정상 문제 그림 재사용으로 신규 제작은 EXEMPT).
- 기존 문제 SVG q08 및 시험지 옆 legacy plan 보존. SVG 원격 구조 확인; 실물 렌더·학생 화면 NOT_RUN.
- 아래 수학 결과는 원시 조건과 기존 해설을 직접 검산한 기록. 신규 plan은 JSON·실제 sourceQuote·mappedTo 경로·그래프 점/표시 구간 정적 확인. 공식 shallow/full lint, 엔진 실행, DRAWN_FEATURE_PARITY, 렌더, JS 연결, 브라우저, 네이티브 git diff: NOT_RUN. 후속 Codex 담당.
- 기존 #956 변경 경로 조회 HTTP 422 EVIDENCE_DEBT 보존. 다른 열린 PR 183건과 직접 경로 충돌 없음.

| 문항 | P 판정·사유 | S 판정·사유·plan | 수학 검산 |
|---|---|---|---|
| 01 | EXEMPT — 순환마디 비교는 자릿수 표기로 충분 | EXEMPT — 순환마디 비교는 자릿수 표기로 충분 | 468; ① |
| 02 | EXEMPT — 기약분모 소인수 비교는 식으로 충분 | EXEMPT — 기약분모 소인수 비교는 식으로 충분 | -2/5만 유한; ③ |
| 03 | EXEMPT — 순환 길이와 나머지의 관계는 짧은 식으로 완결 | EXEMPT — 순환 길이와 나머지의 관계는 짧은 식으로 완결 | 100=6×16+4, 7; ② |
| 04 | EXEMPT — 유리수의 정의와 반례 비교 | EXEMPT — 유리수의 정의와 반례 비교 | ㄱ·ㄹ; ⑤ |
| 05 | EXEMPT — 지수법칙 식별, 나눗셈의 정의역은 원래 식을 따름 | EXEMPT — 지수법칙 식별, 나눗셈의 정의역은 원래 식을 따름 | ④는 a^-3; ④ |
| 06 | EXEMPT — 계수와 지수 비교 | EXEMPT — 계수와 지수 비교 | b=3, a=4, c=3; ② |
| 07 | EXEMPT — 동류항 정리 | EXEMPT — 동류항 정리 | 3x+4y-7; ③ |
| 08 | EXEMPT — 직육면체 기존 문제 SVG와 legacy plan 보존 (기존 자산 충족) | BENEFICIAL — 밑면 넓이 12a²b²에 높이 6b를 곱하면 주어진 부피 72a²b³이다. 문자 길이의 개념도이며 높이 비율은 고정하지 않는다. · `q08-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 4ab×3ab=12a²b², h=6b; ① |
| 09 | EXEMPT — 거듭제곱·역수 계산 | EXEMPT — 거듭제곱·역수 계산 | -25x³/(2y²); ⑤ |
| 10 | EXEMPT — 둘레 공식이 텍스트로 충분하며 문제 그림이 정답 보기를 강조하지 않도록 함 | EXEMPT — 둘레 공식이 텍스트로 충분하며 문제 그림이 정답 보기를 강조하지 않도록 함 | 2(x+8)<26; ② |
| 11 | EXEMPT — 부등식 보기의 경계는 해설에서만 시각화 | BENEFICIAL — 5는 열린 끝점이므로 포함되지 않고 1부터 4는 포함된다. · `q11-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | x<5; ⑤ |
| 12 | EXEMPT — 양수·음수 곱셈의 부호 변환은 식으로 충분 | EXEMPT — 양수·음수 곱셈의 부호 변환은 식으로 충분 | ①의 부등호는 >; ① |
| 13 | EXEMPT — 자연수 개수 조건은 풀이에서 경계값 시각화 | BENEFICIAL — 6≤a−3<7에서 9≤a<10이다. 9는 허용되지만 10에서는 자연수 해가 7개가 된다. · `q13-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 6≤a-3<7, 9≤a<10; ④ |
| 14 | EXEMPT — 속력·시간·거리 자료가 발문에 명확 | BENEFICIAL — 거리 x는 음이 아니고 최대 9/4 km이다. 왕복 이동시간과 체류시간의 합이 1시간을 넘지 않는 경계다. · `q14-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | x/12+1/4+x/4≤1, x≤9/4; ③ |
| 15 | EXEMPT — 일차방정식 정의와 차수 판별 | EXEMPT — 일차방정식 정의와 차수 판별 | y=3x-7; ② |
| 16 | EXEMPT — 순서쌍의 대입 결과만 비교하면 충분 | EXEMPT — 순서쌍의 대입 결과만 비교하면 충분 | ④의 좌변 7≠5; ④ |
| 17 | EXEMPT — 세 방정식은 발문에서 명확, 교점은 해설에서만 | BENEFICIAL — 세 식은 (1,2)에서 만난다. 마지막 식은 a=2를 대입한 뒤의 직선이다. · `q17-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | (1,2), a=2; ① |
| 18 | EXEMPT — 연립방정식 계수 정리는 발문에 충분 | BENEFICIAL — 분모를 없앤 두 직선의 유일한 공통점은 (2,−4)이다. 기울기가 가까워도 두 직선은 일치하지 않는다. · `q18-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 3x-2y=14, 4x-3y=20 → (2,-4); ③ |
| 19 | EXEMPT — 다섯 보기의 계수비 비교는 식으로 충분 | BENEFICIAL — 두 식은 동일한 직선을 나타낸다. 표시한 세 점은 예시이며 직선 위의 모든 점이 공통해이다. · `q19-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | ④의 식은 -2배, 다른 네 보기는 상수항 불일치; ④ |
| 20 | EXEMPT — 가격 자료는 텍스트로 충분 | BENEFICIAL — 가로축은 과자 가격(원), 세로축은 음료수 가격(원)이다. 두 가격 조건의 공통점은 (700,1000)이다. · `q20-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 5x+4y=7500, y=x+300 → (700,1000); ⑤ |
| 21 | EXEMPT — 이미 자릿수 이동과 뺄셈 과정이 정렬되어 있음 | EXEMPT — 이미 자릿수 이동과 뺄셈 과정이 정렬되어 있음 | 1000x−10x=315, 315/990=7/22 |
| 22 | EXEMPT — 다항식의 역연산은 식으로 완결 | EXEMPT — 다항식의 역연산은 식으로 완결 | A=-2x+3y+3, 5x−7y−1 |
| 23 | EXEMPT — 해를 그려 주면 정답 노출, 문제는 식으로 충분 | BENEFICIAL — −2에 닫힌 점을 찍고 왼쪽으로 뻗는다. −2 자체도 해에 포함된다. · `q23-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 2(x−2)≥3x−2 → x≤−2 |
| 24 | EXEMPT — 연립식은 발문에 모두 제공 | BENEFICIAL — 두 방정식의 공통해는 (1,−2)이다. · `q24-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | y=-2x, 7x=7 → (1,-2) |

신규 해설 plan 10개; sourceQuote 및 mappedTo 각각 30/30. 문제 신규 제작 0개. 기존 JS·SVG·PNG·메타·4-slot·엔진 불변.
