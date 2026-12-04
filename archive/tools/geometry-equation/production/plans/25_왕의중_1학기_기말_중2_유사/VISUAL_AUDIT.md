# 25_왕의중_1학기_기말_중2_유사 — 독립 P/S 전수 감사 (PLAN_ONLY)

- main 기준 687e03f2ea069dbd260e0212cb69f94b748d603e; JS blob b7def3c2fe60610a67b38152c54159d1f95d3b4a, 24문항/48축, standardCourse 중2, 2015 교육과정. 기존 production plan 디렉터리 없음 확인. JS 인접 레거시 plan과 별도.
- 현행 AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 §2·3-8·3-14·3-40 관련 필드 및 현행 예제를 참조. 기존 7개 SVG 원격 본문과 title/desc, 연결 경로 확인. 렌더 및 실제 픽셀/가독성·정답노출 검사는 NOT_RUN.
- REQUIRED는 문제 시각 관계의 실제 부족, BENEFICIAL은 풀이를 돕는 새 관계, EXEMPT는 텍스트/기존 그림 충족, CONTENT_OPEN은 범위 밖 내용 결함. plan은 신규 제작 후보이며 아직 렌더/연결되지 않음.

| 문항 | P 독립 판정 | S 독립 검산·판정 |
|---|---|---|
| 01 | EXEMPT — 텍스트 대입 | EXEMPT — 2×2+8=12 → ② |
| 02 | EXEMPT — 연립식 대입 | EXEMPT — (2,1)이 두 식을 만족하는 것은 ③ |
| 03 | EXEMPT — 대입 | EXEMPT — y=-3, x=-7, 합 -10 |
| 04 | EXEMPT — 공통해 | EXEMPT — 2x+y=16, x+2y=14 → (6,4), b-a=10 |
| 05 | EXEMPT — 계수비 | EXEMPT — a=6,b=-1 → 5 |
| 06 | EXEMPT — 가격 연립식 | EXEMPT — x+y=4500, 5x+4y=20500 → y=2000 |
| 07 | EXEMPT — 나이 연립식 | EXEMPT — x+y=45,y=2x+18 → y=36 |
| 08 | EXEMPT — 기존 벽돌 SVG 재사용 | EXEMPT — 3y=6x, 7x+y=45 → x=5,y=10, 넓이50. 기존 타일 배치로 충분 |
| 09 | EXEMPT — 함수 정의 | EXEMPT — 둘레 고정 직사각형의 넓이는 유일하지 않음 ④ |
| 10 | EXEMPT — 함수 대입 | EXEMPT — k=-2,f(2)=10 |
| 11 | EXEMPT — 평행이동 식 | EXEMPT — 0=-3×2/3+a → a=2 |
| 12 | EXEMPT — 증가량 비 | EXEMPT — -8/4=-2 |
| 13 | EXEMPT — 텍스트 절편 조건 | BENEFICIAL q13-solution.plan.json — a=2b, b-a=3 → a=-6,b=-3, 합 -9 |
| 14 | EXEMPT — 사분면 부호 | EXEMPT — 절편(-3,-2), 2·3·4사분면 → ② |
| 15 | EXEMPT — 기존 두 점 직선 SVG | EXEMPT — y=-2x-6; x=2이면 -10 ≠ -8 → ⑤ |
| 16 | EXEMPT — 평행 기울기 | EXEMPT — y=-3x+6, 제3사분면 제외 |
| 17 | REQUIRED q17-problem.plan.json — 기존 P가 y좌표 수직선으로만 표시; 실제 좌표평면 선분 필요 | BENEFICIAL q17-solution.plan.json — 경계 a=(9-1)/2=4, (5-1)/4=1; 정수 4개 |
| 18 | REQUIRED q18-problem.plan.json — 기존 P가 이동 도형 대신 넓이 그래프; 도형 자체 필요 | BENEFICIAL q18-solution.plan.json — S=10x+90=140 → x=5, BP=10 |
| 19 | EXEMPT — 기울기·절편 부호 | EXEMPT — ab<0,bc>0,ac<0 → ④ |
| 20 | EXEMPT — 텍스트 세 경계 | BENEFICIAL q20-solution.plan.json — 교점(2,2), 절편 4,-2; 6×2/2=6 |
| 21 | EXEMPT — 텍스트 음의 절편 | BENEFICIAL q21-solution.plan.json — -18/a=18 → a=-1 |
| 22 | EXEMPT — 물 양 식 | EXEMPT — 초기900, y=900-30x, 120일 때26분 |
| 23 | EXEMPT — 부호 경계 | EXEMPT — a≥-1,a≤7 → 9개; 양 끝도 포함 |
| 24 | EXEMPT — 기존 네 직선 SVG | BENEFICIAL q24-solution.plan.json — x=-5/2,3, y=-2,2 → 가로11/2,세로4, 넓이22 |

## 수량 및 후속

- P: REQUIRED 2, CONTENT_OPEN 0, EXEMPT 22. S: BENEFICIAL 6, EXEMPT 18. 신규 JSON 8개. 기존 P SVG blobs: 08:a91d9dededea97c514c08c6bf45c0bd1e89dd30d, 15:2f1f09a82f9028846ff1a8b6fa14623dd426048f, 17:3196c4785bf279bb76832f3dfc52110fe89f556d, 18:971148b1366d8afcafda8ae40983c08d7c3fad59, 24:fe8ccc88777d1128d0d4c3444ae1e7b3696c2655. SVG/PNG·JS·메타·4-slot·엔진 변경 없음.
- sourceConditions의 각 quote는 현행 발문/풀이 연속 부분 문자열 12~40자; mappedTo는 작성된 JSON 경로를 실제 탐색하여 확인. 좌표와 계수는 독립 산술 검토. 공식 shallow/full lint, 공식 비렌더 테스트, 정상 로컬 Git diff, 렌더, DRAWN_FEATURE_PARITY 실물, 화면 검수 모두 NOT_RUN. 새로운 SVG나 JS 연결 없음.
- 왕의중 17-P·18-P는 기존 문제 자산의 의미적 불충족을 보완하는 계획만 작성한다. q18-P의 P=(6,0)은 일반 예시로 답인 BP=10과 구분하며 길이 수치를 표기하지 않는다. 승평중 04는 선택지 복원 필요; 현행 정답 ④의 수학 계산은 확인하되 깨진 보기 전체를 승인하지 않는다. 본 PLAN_ONLY에서 내용 수정하지 않는다.
- 기존 OPEN·ENGINE_CAPABILITY_PENDING·#956 및 타 WIP 유지. 열린 PR 189건 제목/본문 및 파일 경로 전수 조회 시도, 188/189 성공, 두 시험지 stem 관련 충돌 0. 1건 GitHub 대형 diff 422(EVIDENCE_DEBT; 기존 #956 사례와 같은 오류, 거절 우회 없음). 이후 열린 PR 188건, main b23d7ba828600482629f72c8e9d2f6223426d2da로 갱신; 직전 main 대비 고2 유사 plan/감사 파일 10개만 추가, 두 대상 및 가이드 변경 없음. 정상 PR 병합 가능 상태와 최신 main을 확인하여 plan 보존 병합한다.

- 두 시험지 신규 plan 12개를 실제 원격 HEAD 0b135251f5f7474cec63a6dbb17430d4e85a7f32에서 다시 읽어 JSON 12/12, sourceQuote 32/32(12~40자, 원문/해설 연속), mappedTo 70/70 실제 경로, 독립 좌표·직선 대입·넓이·길이 및 P 예시 위치 산술 63/63을 확인했다. 이는 공식 엔진 실행이나 렌더 판정이 아니다. GitHub compare에서 변경 14개 전부 신규 plan 12 및 감사서 2로 확인. 공식 lint/비렌더/정규 로컬 diff NOT_RUN.
