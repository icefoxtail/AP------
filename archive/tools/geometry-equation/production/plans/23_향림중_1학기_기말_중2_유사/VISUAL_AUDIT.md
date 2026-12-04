# 23_향림중_1학기_기말_중2_유사 — P/S 독립 감사 (PLAN_ONLY)

기준 main ffb1ca3a2e29c1e1ff7445bb4783ad4186d34b2a, JS blob 180d3e6658cd5bb09d42d716ff43b53ea82a9e50, 24문항/48축. 현행 AGENTS, archive AGENTS, visual-svg, typebank-figure-plan-execution, common, outcome-method-review, git-evidence 및 실제 AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 원격 조회; 적용 §2, 3-14, 3-40, number-line-figure-v1. 대상 plan 디렉터리 원격 404. B=BENEFICIAL 신규 해설 plan, P EXEMPT=기존 자산 충족 또는 문장/식만으로 조건 충분.

| qid | 문제축 P | 해설축 S 및 독립 검산 |
|---|---|---|
| 01 | EXEMPT — 일차부등식 정의와 선지 | EXEMPT — ㄱ,ㄹ,ㅁ만 일차부등식, ② |
| 02 | EXEMPT — 식만 제공, 해집합 선공개 금지 | B — q02-S, -2x>-8 → x<4; 자연수1,2,3 |
| 03 | EXEMPT — 기존 q03-problem.svg 중립 빈 수직선, 정답 표시 없음(정적 title/desc) | B — q03-S, -4x≤-16 → x≥4; 닫힌 끝점 |
| 04 | EXEMPT — 두 부등식 제공, 경계 선공개 금지 | B — q04-S, x>3과 x>(3+2a)/3, 경계 일치 a=3 |
| 05 | EXEMPT — 왕복 이동 시간 문장, 식이 질문 | EXEMPT — x/4+1/4+x/4≤1; 순수 식 세우기 |
| 06 | EXEMPT — 미지수 a의 부호 조건 | EXEMPT — 3ax>9,a<0 → x<3/a; 기호 경계 계산, 특정 a값 그림 불필요 |
| 07 | EXEMPT — 가감법 계수 | EXEMPT — ㉠×3-㉡×4로 x 소거 |
| 08 | EXEMPT — 대입법 | EXEMPT — x=y+2,x+y=6 → (4,2) |
| 09 | EXEMPT — 해 대입 | EXEMPT — b=1,a=-5 → 차6 |
| 10 | EXEMPT — 분모·소수 제거 | EXEMPT — 3x+2y=6,x-2y=10 → (4,-3), 합1 |
| 11 | EXEMPT — 인원 증감률 | EXEMPT — x+y=100,-x+2y=20 → x=60,y=40, 올해54 |
| 12 | EXEMPT — 연쇄 등식 정리 | EXEMPT — x-y=-2,x+2y=7 → (1,3), a=-1 |
| 13 | EXEMPT — 잘못 읽은 계수 | EXEMPT — y=-5에서 x=-1, -k-10=-8 → k=-2 |
| 14 | EXEMPT — 함수 정의 | EXEMPT — x보다 큰 홀수는 여러 개, ④ |
| 15 | EXEMPT — 함숫값 | EXEMPT — f(2)=2,f(-1)=-7 → 차9 |
| 16 | EXEMPT — 선지 판별, 개형 선공개 금지 | B — q16-S, x절편2,y절편6, (1,3), 제1·2·4사분면 |
| 17 | EXEMPT — 기존 q17-problem.svg 두 점 | B — q17-S, Δx=4,Δy=5 → 기울기5/4 |
| 18 | EXEMPT — 일차식 제공 | B — q18-S, a=-1/3,b=6,c=2 → 곱 -4 |
| 19 | EXEMPT — 두 직선과 축 조건 제공 | B — q19-S, (0,-4),(0,8),(6,2), 밑변12,높이6,넓이36 |
| 20 | EXEMPT — 증가·감소 조건 문장 | B — q20-S, m=-3/4,a=-3,b=-1 → ab=3 |
| 21 | EXEMPT — 연립식 및 비례 | EXEMPT — y=3x,2x-3y=7 → x=-1,y=-3,a=7 |
| 22 | EXEMPT — 해 대입 | EXEMPT — a-2b=-1,2a+b=-7 → b=-1,a=-3,곱3 |
| 23 | EXEMPT — 비용 비교 문장, 경계 선공개 금지 | B — q23-S, 만원 단위 60+1.5x<3x → x>40, 최소41 |
| 24 | EXEMPT — 평행이동 조건 문장 | B — q24-S, y=-2x+a+4, 5=a+2 → a=3,b=3,합6 |

## 범위·검증
- P EXEMPT 24, S BENEFICIAL 10, S EXEMPT 14; 신규 production plan 10개. 신규 CONTENT_OPEN / ENGINE_CAPABILITY_PENDING 없음.
- 기존 문제 SVG 2개 원격 본문/title/desc 검사: q03 0946997943d5e26267f2257219a3251bd056b9c3, q17 4a0f56c9a3342a8493dc00dcda6f91b77c4f6da6. 실제 픽셀/학생 가독성 미실행. 원본과 연결 보존.
- 열린 PR 186건 제목/본문 조사; 185건 파일경로 조사, 직접 충돌 0; #956 변경 파일 422(diff not_available), EVIDENCE_DEBT 보존. 다른 WIP 보존.
- 신규 plan JSON 10개, 원문 연속 sourceQuote 23/23, 실재 mappedTo 39/39, overlay 점 viewport 20/20, 선분 참조 검토 및 독립 핵심 산술 18개 확인. 공식 shallow/full lint, 비렌더 테스트, 로컬 정규 diff, 실제 DRAWN_FEATURE_PARITY, 렌더·학생 화면·JS 연결 NOT_RUN(후속 Codex). 운영병합은 plan 보존이며 학생 출고가 아님.
