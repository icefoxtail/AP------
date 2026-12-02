# 20_팔마중_1학기_기말_중2_유사 — P/S 시각 감사 (PLAN_ONLY)

- 기준 main: `53cad3e92b5df501865c5a74770014d2af0f823f`
- 원본 JS blob: `0318b8f0d40628e9fca7d2757693132093c4f44c`
- 범위: 24문항 × P/S = 48축. R0/B8/E40/BLOCKED0 (기존 정상 문제 그림 재사용으로 신규 제작은 EXEMPT).
- 기존 문제 SVG q14 및 시험지 옆 legacy plan 보존. SVG 원격 구조 확인; 실물 렌더·학생 화면 NOT_RUN.
- 아래 수학 결과는 원시 조건과 기존 해설을 직접 검산한 기록. 신규 plan은 JSON·실제 sourceQuote·mappedTo 경로·그래프 점/표시 구간 정적 확인. 공식 shallow/full lint, 엔진 실행, DRAWN_FEATURE_PARITY, 렌더, JS 연결, 브라우저, 네이티브 git diff: NOT_RUN. 후속 Codex 담당.
- 기존 #956 변경 경로 조회 HTTP 422 EVIDENCE_DEBT 보존. 다른 열린 PR 183건과 직접 경로 충돌 없음.

| 문항 | P 판정·사유 | S 판정·사유·plan | 수학 검산 |
|---|---|---|---|
| 01 | EXEMPT — 유리수의 정의와 반례만으로 충분 | EXEMPT — 유리수의 정의와 반례만으로 충분 | ③만 참; ③ |
| 02 | EXEMPT — 기약분모 소인수 비교 | EXEMPT — 기약분모 소인수 비교 | 2/25만 유한; ① |
| 03 | EXEMPT — 순환마디 점 표기 자체가 시각적 표기 | EXEMPT — 순환마디 점 표기 자체가 시각적 표기 | 64 반복, ④ 오류 |
| 04 | EXEMPT — 이미 정렬된 자릿수 이동 설명으로 충분 | EXEMPT — 이미 정렬된 자릿수 이동 설명으로 충분 | 1000x−10x; ② |
| 05 | EXEMPT — 13과 7의 배수 조건 | EXEMPT — 13과 7의 배수 조건 | a=91,b=10,a+b=101; ⑤ |
| 06 | EXEMPT — 지수법칙 대수식 비교 | EXEMPT — 지수법칙 대수식 비교 | (a³)^4=a^12; ③ |
| 07 | EXEMPT — 지수 비교와 자연수 조건 | EXEMPT — 지수 비교와 자연수 조건 | a=5,b=2,c=12, a-b+c=15; ① |
| 08 | EXEMPT — 단항식 나눗셈 | EXEMPT — 단항식 나눗셈 | A=3x³,B=6xy³,A/B=x²/(2y³); ④ |
| 09 | EXEMPT — 동류항과 분배법칙 | EXEMPT — 동류항과 분배법칙 | 2b²+4b+7; ② |
| 10 | EXEMPT — 분배법칙과 단항식 나눗셈 | EXEMPT — 분배법칙과 단항식 나눗셈 | 8x²−10xy, a+b=-2; ⑤ |
| 11 | EXEMPT — 괄호 전개와 대입 | EXEMPT — 괄호 전개와 대입 | 2A−B−4C=−4x−5y+10; ③ |
| 12 | EXEMPT — 음수 곱셈 때 부등호 반전은 식으로 충분 | EXEMPT — 음수 곱셈 때 부등호 반전은 식으로 충분 | ④만 <; ④ |
| 13 | EXEMPT — 일차부등식 정의와 차수 판별 | EXEMPT — 일차부등식 정의와 차수 판별 | ② −4x+12≤0; ② |
| 14 | EXEMPT — 기존 닫힌 오른쪽 수직선 SVG와 legacy plan을 보존; 해설에서도 같은 그림으로 충분 (기존 자산 충족) | EXEMPT — 기존 닫힌 오른쪽 수직선 SVG와 legacy plan을 보존; 해설에서도 같은 그림으로 충분 (기존 자산 충족) | x≥(5−3a)/2, 경계 −2 → a=3; ① |
| 15 | EXEMPT — 비용 자료가 발문에 모두 명시 | BENEFICIAL — 40개월에는 구입과 대여 비용이 같고, 41개월부터 구입이 더 저렴하다. 열린 경계 40과 최초의 정수 41을 구별한다. · `q15-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 480000<12000x, x>40, 최소 41; ⑤ |
| 16 | EXEMPT — 분모 2 기약분수 조건이 명확 | BENEFICIAL — t=(a−5)/2라 두면 네 번째 기약분수 7/2는 포함하고 다섯 번째 9/2는 제외해야 한다. 따라서 7/2≤t<9/2, 즉 12≤a<14이다. · `q16-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 7/2≤(a−5)/2<9/2 → 12≤a<14; ③ |
| 17 | EXEMPT — 주어진 x 및 두 방정식은 텍스트로 명확 | BENEFICIAL — a=5로 결정되면 두 직선은 주어진 x=2에서 만나고 b=2이다. · `q17-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | b=2,a=5,a−b=3; ① |
| 18 | EXEMPT — 각 보기 두 식에 순서쌍 대입하는 것으로 충분 | EXEMPT — 각 보기 두 식에 순서쌍 대입하는 것으로 충분 | ④의 두 식 3,1 만족; ④ |
| 19 | EXEMPT — 계수 교환 조건은 발문에 명확; 공통해 대칭은 해설에서 | BENEFICIAL — 파란 두 실선은 처음 식, 주황 두 점선은 계수를 바꾼 식이다. 교점 (−1,2)와 (2,−1)은 대각선 y=x를 기준으로 대칭이다. · `q19-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | a=5,b=3, 원래 해 (-1,2); ⑤ |
| 20 | EXEMPT — 식과 매개변수가 발문에 모두 명시 | BENEFICIAL — a=2일 때 두 식이 일치한다. 그림의 세 점뿐 아니라 직선 위의 모든 점이 공통해이다. · `q20-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | x+2y=6, a=2; ② |
| 21 | EXEMPT — 지수 비교 조건이 발문에 명확 | BENEFICIAL — 밑을 통일한 첫 식과 x=2y의 공통점은 (2,1)이다. 이 점을 둘째 지수식에 대입해 3a=−3을 얻는다. · `q21-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 3x+2y=8, x=2y → (2,1), 3a=-3; ⑤ |
| 22 | EXEMPT — 과학적 표기와 자릿수 계산은 식으로 완결 | EXEMPT — 과학적 표기와 자릿수 계산은 식으로 완결 | 15×10^9=1.5×10^10, 11자리 |
| 23 | EXEMPT — 세 부등식과 네 번째 연립식이 텍스트에 충분 | BENEFICIAL — 세 줄은 서로 독립인 부등식이다. 첫째는 최대 정수 4, 둘째는 최소 자연수 4, 셋째는 최소 자연수 2를 읽는다. 넷째 자리는 연립식에서 따로 계산한 4이다. · `q23-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | 4,4,2; 연립 (3,1) → 4424 |
| 24 | EXEMPT — 이동 거리와 속력·시간 조건을 텍스트로 제공 | BENEFICIAL — 가로축은 분속 200 m 구간의 거리, 세로축은 분속 100 m 구간의 거리이며 단위는 m이다. 두 조건의 교점에서 x=3000 m를 읽는다. · `q24-solution.plan.json` · SVG_TO_CREATE / NOT_RUN | x+y=6000, x+2y=9000 → x=y=3000 m |

신규 해설 plan 8개; sourceQuote 및 mappedTo 각각 27/27. 문제 신규 제작 0개. 기존 JS·SVG·PNG·메타·4-slot·엔진 불변.
