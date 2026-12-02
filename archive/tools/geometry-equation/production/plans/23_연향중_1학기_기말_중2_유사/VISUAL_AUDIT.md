# 23_연향중_1학기_기말_중2_유사 — P/S 독립 감사 (PLAN_ONLY)

기준 main ffb1ca3a2e29c1e1ff7445bb4783ad4186d34b2a, JS blob e3f6eef1a1fa5d3d4383160a615fcb744620e283, 23문항/46축. 현행 AGENTS, archive AGENTS, visual-svg, typebank-figure-plan-execution, common, outcome-method-review, git-evidence 및 실제 AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 원격 조회; 적용 §2, 3-14, 3-40. 대상 plan 디렉터리 원격 404. B=BENEFICIAL 신규 해설 plan, P EXEMPT=기존 자산 충족 또는 문장/식만으로 조건 충분.

| qid | 문제축 P | 해설축 S 및 독립 검산 |
|---|---|---|
| 01 | EXEMPT — 함수 대응 문장 | EXEMPT — 배수는 다가 대응, ③ |
| 02 | EXEMPT — 함숫값 대입 | EXEMPT — f(3/4)=0,f(2)=5 → -15 |
| 03 | EXEMPT — 주어진 일차식 | B — q03-S, a=4,b=5/4,c=-5 → 0 |
| 04 | EXEMPT — 기존 q04-problem.svg 두 점 | B — q04-S, Δx=4, Δy=6, a=3/2,b=-8, ab=-12 |
| 05 | EXEMPT — 선지에 대한 판단, 개형 선공개 금지 | B — q05-S, b>0이면 두 기울기 부호에서 모두 제2사분면 통과, ④ |
| 06 | EXEMPT — 일정 변화율 문장 | B — q06-S, km 단위 y=18-4x, y=6 → x=3; 원문 해설 ext 단위 오탈자 보존 |
| 07 | EXEMPT — 기존 q07-problem.svg 평행 두 직선 | B — q07-S, m=-3/2,a=2,b=-13 → -11 |
| 08 | EXEMPT — 이동 조건 명료 | B — q08-S, y=5x/2+2, k=7 |
| 09 | EXEMPT — 두 점의 x좌표 일치 조건 | EXEMPT — 4a+2=2a-6 → a=-4,x=-14; 대입 계산 |
| 10 | EXEMPT — 교점 없는 조건 문장 | B — q10-S, a/4=-3/2 → a=-6, 절편 5/2와 7/4 |
| 11 | EXEMPT — 기존 q11-problem.svg 원래 직선의 감소 및 양의 절편 | B — q11-S, a/b>0,c/b<0 → -a/c>0,a/b>0; 대표 계수 예 |
| 12 | EXEMPT — 네 직선 식 제공, 중심 선공개 금지 | B — q12-S, [0,6]×[0,8], 중심(3,4), a=-1/3; 두 사다리꼴 넓이 24 |
| 13 | EXEMPT — 수량과 가격 문장 | EXEMPT — x+y=14,2x+3y=37 → x=5 |
| 14 | EXEMPT — 나이 조건 문장 | EXEMPT — x+6+3x=22 → x=4, 민수10 |
| 15 | EXEMPT — 이동 거리 조건 명료 | EXEMPT — 2(1500+x)=3(900+x) → x=300; ext 단위 오탈자 보존 |
| 16 | EXEMPT — 남녀 증감률 문장 | EXEMPT — x+y=450,-3x+y=-350 → x=200,y=250, 올해255 |
| 17 | EXEMPT — 혼합 질량·농도 문장 | EXEMPT — 20+.05x=32 → x=240,600-x=360; ext 단위 오탈자 보존 |
| 18 | EXEMPT — 작업량·일수 조건 | EXEMPT — 2/6+6y=1 → y=1/9,9일 |
| 19 | EXEMPT — 모금 조건 문장 | B — q19-S, 2x+14=3x-21 (천원) → x=35,y=84, 한 벌2400원 |
| 20 | EXEMPT — 삼각형 불성립 조건, 경우 선공개 금지 | B — q20-S, 평행 a=-1 또는 1; 공점 (-2,-2)에서 a=-2, 합 -2. 그림은 공점 경우만, 나머지는 원문 풀이 유지 |
| 21 | EXEMPT — 세 직선 식 제공, 교점 선공개 금지 | B — q21-S, (-2,-1),(3,-1),(0,5), 넓이15 |
| 22 | EXEMPT — 기존 q22-problem.svg 공통 교점 | B — q22-S, a-6b=13,-a+3b=-1 → b=-4,a=-11,차7 |
| 23 | EXEMPT — 머리·다리 개수 문장 | EXEMPT — x+y=13,10x+8y=114 → y=8 |

## 범위·검증
- P EXEMPT 23, S BENEFICIAL 13, S EXEMPT 10; 신규 production plan 13개. 신규 CONTENT_OPEN / ENGINE_CAPABILITY_PENDING 없음. q20-S는 공점 경우에 한정한 시각 보조이며 두 평행 경우는 원문 해설에 남김.
- 기존 문제 SVG 4개 원격 본문/title/desc 검사: q04 5f3982c0eef9ccb4d0ffc009562b98c1bd09fc50, q07 4615c6da8e92a97af2a78821b78173c52069f1e2, q11 dc1a233e63df487ad3e2ea03231bcd986265388b, q22 ebf9a38bf7e9a2b3231e12e76bb7ee5825e42cf9. 실제 픽셀/학생 가독성 미실행. 원본과 연결 보존.
- 열린 PR 186건 제목/본문 조사; 185건 파일경로 조사, 직접 충돌 0; #956 변경 파일 422(diff not_available), EVIDENCE_DEBT 보존. 다른 WIP 보존.
- 신규 plan JSON 13개, 원문 연속 sourceQuote 31/31, 실재 mappedTo 61/61, overlay 점 viewport 30/30, 선분 참조 검토 및 독립 핵심 산술 16개 확인. 현행 공식 shallow/full lint, 비렌더 테스트, 로컬 정규 diff, 실제 DRAWN_FEATURE_PARITY, 렌더·학생 화면·JS 연결 NOT_RUN(후속 Codex). 운영병합은 plan 보존이며 학생 출고가 아님.
