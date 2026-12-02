# 24_연향중_1학기_기말_중2_유사 — P/S 독립 전수 감사 (PLAN_ONLY)

- main 6d606fe130d9195b6a9f1d4fb8a3b257799ffc91, JS blob 5ad3a44f6ccca885b0bfb38ad10709aa85185b1b, 23문항/46축, 중2. 기존 production plan 디렉터리 없음(직전 조회 및 현재 대상 경로 확인). 현행 AGENTS·visual-svg·AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 §2·3-8·3-14·3-40 참조. P/S 각각 신규 필요성 판단. 기존 자산 보존, plan은 미렌더/미연결.

| qid | P 판정 | S 판정 및 독립 검산 |
|---|---|---|
| 01 | EXEMPT — 식 분류 | EXEMPT — ①만 두 미지수의 일차방정식 |
| 02 | EXEMPT — 해 대입 | EXEMPT — b=-5,a=-4,ab=20 |
| 03 | EXEMPT — 식 정리 | EXEMPT — 둘째 식 ×6 → x-2y=8 |
| 04 | EXEMPT — 계수비 | EXEMPT — a=7,b=-8,a-b=15 |
| 05 | EXEMPT — 대입 | EXEMPT — x=2y → y=-2,x=-4,a=6 |
| 06 | EXEMPT — 기존 타일 두 패널 SVG | EXEMPT — 2x-3y=8 또는 -8; x+2y=18. 음의 경우 x=38/7<y=44/7 제외. x=10,y=4, 넓이40 |
| 07 | EXEMPT — 거리·시간 | EXEMPT — x+y=80,120x+80y=8000 → x=40,4800m |
| 08 | EXEMPT — 함수 분류 | EXEMPT — ④ y=30/x |
| 09 | EXEMPT — 함수값 | EXEMPT — f(9)=2,f(-3)=10 →16 |
| 10 | EXEMPT — 평행이동 | EXEMPT — y=3x/4-3/2 → x절편2 |
| 11 | EXEMPT — 평행·교점 조건 | BENEFICIAL q11-solution.plan.json — a=2,교점(6,0),b=-12 → -10 |
| 12 | EXEMPT — 증가량 | EXEMPT — (-4)(-3)=12 |
| 13 | EXEMPT — 기울기 | EXEMPT — 6/2=3, (k+1)/5=3 →14 |
| 14 | EXEMPT — 해 대입 | EXEMPT — k=1,2x+y-4=0 → (2,0) |
| 15 | REQUIRED q15-problem.plan.json — 기존 넓이 그래프는 이동 도형 부족 | BENEFICIAL q15-solution.plan.json — PC=12-2x,S=96-8x=64 → x=4, BP=8,PC=4 |
| 16 | EXEMPT — 절편·부호 | EXEMPT — y=-4x/3+4, 절편3,4 → ① |
| 17 | EXEMPT — 수직선 x좌표 | EXEMPT — 2a-3=4a+5 → -4 |
| 18 | EXEMPT — 텍스트 두 직선과 축 | BENEFICIAL q18-solution.plan.json — 교점(2,2), 절편 -2,4, 넓이6 |
| 19 | EXEMPT — 기존 교점 기호 SVG | BENEFICIAL q19-solution.plan.json — b=3,a=-4,합 -1 |
| 20 | EXEMPT — 부호 | EXEMPT — a>0,b<0 → -a/b>0,ab<0, ③ |
| 21 | EXEMPT — 두 연립식 | EXEMPT — a=3,b=2, 원래 해(3/2,1/4) |
| 22 | EXEMPT — 누적량 문장 | BENEFICIAL q22-solution.plan.json — 160t/h, y=160x+600, x=5 → 오후7시 |
| 23 | EXEMPT — 기존 두 배수 직선 SVG | BENEFICIAL q23-solution.plan.json — A=48-8x,B=30-2x, 배수 중 x=3,y=24. 두 통이 비고 난 뒤에도 0으로 같음; 최초/배수 중 의미로 검산 |

## 보존·검증
- P REQUIRED 1, EXEMPT 22; S BENEFICIAL 6, CONTENT_OPEN 0, EXEMPT 17. 신규 JSON 7개. 기존 P SVG blob 06:bfd378efb22eb4635abff2a5e21cf51dd93e2113, 15:d5637c3b1c8dac45f0ce65e63327c13aa8b986a2, 19:088e58392cb2c7fdb6673ac74dea1e9ee8b26ab0, 23:2ebc50417955491a55fa682c9aa4dfbc881f1dd0. 원격 본문·title/desc·라벨 글리프 정적 확인; 기존 15-P는 넓이 그래프, 20-P는 범위 수직선으로 실제 문제 도형 부족. 기존 자산 변경 없이 계획만 보완. 실제 픽셀/화면 가독성·정답 노출 검사는 NOT_RUN.
- 연향 q15 P는 BP=4의 예시 위치(정답 BP=8 아님), 구하는 시간·BP·PC 수치 미표기. 왕운 q20 P는 네 주어진 직선과 경계만, 중심·경계 기울기·면적 답 미표기. 왕운 q17 S b=0 누락 기록, 기존 JS 수정 범위 밖. 연향 q23 배수 중 최초 교점 명시; 이후 두 통이 빈 상태도 동일하므로 최초 시점 전제 주의. 왕운 q18은 풀이의 일정 속력 전제를 따른다.
- 열린 PR 188건 제목·본문, 187건 변경경로 조회 성공, 두 대상 직접 충돌 0; #956은 직전 422 확인 기록으로 미조회(재시도 없음). 다른 WIP·OPEN·ENGINE_CAPABILITY_PENDING 보존.
- sourceQuote 12~40자 원문 연속 부분 및 mappedTo 실제 경로 작성 시 검사. 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 diff, 실제 DRAWN_FEATURE_PARITY, 렌더/실물/화면/JS 연결 NOT_RUN; 후속 Codex. JS/PNG/SVG/메타/4slot/엔진 불변.

- 최종 plan 원격 HEAD 52d87eb86093b7a86bf987bb713e882f8c3baf41 재독: JSON 12/12, sourceQuote 31/31(12~40자 연속 원문), mappedTo 67/67 실재 경로, 독립 산술 67/67 PASS. 원격 GitHub compare 변경 14개 모두 신규 plan 12개와 감사서 2개. 최신 main 6d606fe130d9195b6a9f1d4fb8a3b257799ffc91, 착수 이후 0커밋, 대상 직접 변경 0. 공식 lint·관련 비렌더 테스트·정규 로컬 diff·실물 검사 NOT_RUN. plan 보존 병합이며 출고 승인 아님.
