# VISUAL_AUDIT — 20_신흥중_1학기_기말_중2_유사

기준 main: `49e92e80b8a1d8e7d0fbce04ffae5cf94c08b645`
JS blob: `93f070fe8fe755e083956625019f82b45976fe37`
24문항/P·S 48축. R0/B8/E39/BLOCKED1. 신규 해설 plan 8개. PLAN_ONLY.

| 문항 | P | S | 수학 검산 |
|---|---|---|---|
| 1 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 순환마디 표기 비교 | ② 순환마디 415 |
| 2 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 기약분모 소인수 | ④ 6/24=1/4 |
| 3 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 주기와 나머지 계산 | 100번째 1 |
| 4 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 지수법칙 비교 | ⑤ 1/a |
| 5 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 약분과 최소공배수 | 91+10=101 |
| 6 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 밑 통일 후 지수 계산 | a=3,b=2; 6 |
| 7 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 단항식 지수 계산 | 6x⁴y⁹; 1 |
| 8 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 단항식 나눗셈 | −x²+7x−7 |
| 9 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 다항식 뺄셈 | 2x+9y−4 |
| 10 | EXEMPT / 기존 직육면체·삼각뿔 SVG 유지 | EXEMPT / 기존 두 입체 도식과 부피식으로 충분 | V=12a²b³, S=6ab²; 높이6ab |
| 11 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 부등호 분류 | 등식 1개 제외; 4개 |
| 12 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 직접 대입 | ② 5≥5 |
| 13 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q13-solution.plan.json | (1,11),(2,8),(3,5),(4,2) |
| 14 | BLOCKED / CONTENT_OPEN; 기존 P 보존 | BENEFICIAL / q14-solution.plan.json | x≥3 |
| 15 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q15-solution.plan.json | x>−7; 최소−6 |
| 16 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q16-solution.plan.json | a=5 |
| 17 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q17-solution.plan.json | (3,−2) |
| 18 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q18-solution.plan.json | (1,2); a=−1,b=7; 차8 |
| 19 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q19-solution.plan.json | 빵12, 음료8 |
| 20 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 계수 대입 및 가감법 | a=−3,b=2 |
| 21 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 순환소수 분수 환산 | 19/15 |
| 22 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 식 정리 및 대입 | 3x+6y; 26 |
| 23 | EXEMPT / 발문·식·보기로 조건 충분 | BENEFICIAL / q23-solution.plan.json | a=5,b=−4; 곱−20 |
| 24 | EXEMPT / 발문·식·보기로 조건 충분 | EXEMPT / 자리 숫자 연립식 | 6,2,3,6 |

q10-P 기존 입체 도식의 높이 h를 보존. CONTENT_OPEN q14-P는 발문이 직접 해집합의 수직선 설명을 묻는데 기존 SVG title/desc가 채운 점 3과 오른쪽 반직선(정답 ⑤)을 제시함. P축 BLOCKED, 기존 JS·SVG 연결을 그대로 보존하며 후속 내용 수정에서 제거/교체 검토. q14-S는 정상 해설 plan으로 분리.

기존 P SVG blob:
- q10: 6e9834587fa00f33e24852b1be11c902e62dad2d
- q14: 69716ff7dfabf8add80786a85dfe9aa40c62bef8

기존 SVG XML 루트/title/desc 확인; 픽셀 및 학생 화면 NOT_RUN. sourceQuote·mappedTo·수학적 구간/교점 정적 검사, 공식 shallow/full lint·DRAWN_FEATURE_PARITY·엔진 실행·렌더·정규 로컬 git diff NOT_RUN. 최신 AGENTS 및 AUTHOR_GUIDE 해당 계약 확인. 열린 PR 188건 중 187건 변경 경로 확인, 직접 충돌 0; #956 기존 EVIDENCE_DEBT(100/133) 보존. 기존 JS·SVG·PNG·메타·4-slot·엔진·타 WIP 불변. CI 신규/상속 판정은 별도 조회.
