# 24_승평중_1학기_기말_중2_유사 — 독립 P/S 전수 감사 (PLAN_ONLY)

- main 기준 687e03f2ea069dbd260e0212cb69f94b748d603e; JS blob bdfbe2fed75efff43d44b79cf8eace86f96ae539, 24문항/48축, standardCourse 중2, 2015 교육과정. 기존 production plan 디렉터리 없음 확인. JS 인접 레거시 plan과 별도.
- 현행 AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 §2·3-8·3-14·3-40 관련 필드 및 현행 예제를 참조. 기존 7개 SVG 원격 본문과 title/desc, 연결 경로 확인. 렌더 및 실제 픽셀/가독성·정답노출 검사는 NOT_RUN.
- REQUIRED는 문제 시각 관계의 실제 부족, BENEFICIAL은 풀이를 돕는 새 관계, EXEMPT는 텍스트/기존 그림 충족, CONTENT_OPEN은 범위 밖 내용 결함. plan은 신규 제작 후보이며 아직 렌더/연결되지 않음.

| 문항 | P 독립 판정 | S 독립 검산·판정 |
|---|---|---|
| 01 | EXEMPT — 계수 조건 | EXEMPT — (a-7)x+5y-6=0; a=7 제외 |
| 02 | EXEMPT — 해 대입 | EXEMPT — a=3,b=1,c=8 |
| 03 | EXEMPT — 가감법 | EXEMPT — 5x-2y=11,2x+3y=12 → (3,2), 합5 |
| 04 | CONTENT_OPEN: 선택지 ①/② 수식·문장 경계 파손; JS 수정 범위 밖 | EXEMPT — x=5,y=1; 의도된 ④는 참. 실제 보기는 내용 복원 필요 |
| 05 | EXEMPT — 평행/일치 | EXEMPT — a/4=b/3≠1 → b=3 제외 |
| 06 | EXEMPT — 거리 합 | EXEMPT — t=40/(6+4)=4, 차8 |
| 07 | EXEMPT — 증감 연립식 | EXEMPT — 작년 각300, 올해 남270 |
| 08 | EXEMPT — 함수 정의 | EXEMPT — (가)(나)(다) 비함수, 3개 |
| 09 | EXEMPT — 함수 대입 | EXEMPT — a=24,b=5 →19 |
| 10 | EXEMPT — 기울기와 절편 | EXEMPT — (라)→(가) y방향 +6, ⑤ 틀림 |
| 11 | EXEMPT — 부호 비교 | EXEMPT — a<0,b<0 → b/a>0,-b>0; 4사분면 제외 |
| 12 | EXEMPT — 평행 기울기 | EXEMPT — a=1/2,b=-3 → -3/2 |
| 13 | EXEMPT — 평행이동 | EXEMPT — 4=-2+b+5 → b=1 |
| 14 | EXEMPT — 연료 감소 | EXEMPT — 초기60, 15×25=375 |
| 15 | EXEMPT — 직선의 함수성 | BENEFICIAL q15-solution.plan.json — 같은 x=3에 y=-2,4 → ③ |
| 16 | EXEMPT — 수평선 | EXEMPT — y=5 → 2y-10=0 |
| 17 | EXEMPT — 일치 계수비 | EXEMPT — b=-6,a=6 → -36 |
| 18 | EXEMPT — 기존 두 직선 SVG | EXEMPT — y=2x-6, y=-2x/5-1 → ⑤; 교점(25/12,-11/6) |
| 19 | EXEMPT — 세 직선 관계 | EXEMPT — 공통교점(-1,0); ③ 평행, ④⑤ 동시 교차, ①②만 삼각형 |
| 20 | EXEMPT — 텍스트 면적비 | BENEFICIAL q20-solution.plan.json — A(6,0),B(0,4), t=3y, P(4,4/3), a=1/3 |
| 21 | EXEMPT — 두 연립식 | EXEMPT — a=3,b=4, 원래 해(-1,-2) |
| 22 | EXEMPT — 기존 삼각형 개형 SVG | BENEFICIAL q22-solution.plan.json — b=4, 밑변20 → a=1/4, ab=1 |
| 23 | EXEMPT — 텍스트 세 직선 | BENEFICIAL q23-solution.plan.json — 교점(2,4),(-4,4),(-6,8); 밑변6 높이4 넓이12 |
| 24 | EXEMPT — 평행이동 | EXEMPT — 6=3a/2+2-a → a=8 |

## 수량 및 후속

- P: REQUIRED 0, CONTENT_OPEN 1, EXEMPT 23. S: BENEFICIAL 4, EXEMPT 20. 신규 JSON 4개. 기존 P SVG blobs: 18:49aa61d724f657ca22b625e0bc9044f0def6d262, 22:b9d55b4029a5bff329eb1e80decb7dfdb574b4f5. SVG/PNG·JS·메타·4-slot·엔진 변경 없음.
- sourceConditions의 각 quote는 현행 발문/풀이 연속 부분 문자열 12~40자; mappedTo는 작성된 JSON 경로를 실제 탐색하여 확인. 좌표와 계수는 독립 산술 검토. 공식 shallow/full lint, 공식 비렌더 테스트, 정상 로컬 Git diff, 렌더, DRAWN_FEATURE_PARITY 실물, 화면 검수 모두 NOT_RUN. 새로운 SVG나 JS 연결 없음.
- 왕의중 17-P·18-P는 기존 문제 자산의 의미적 불충족을 보완하는 계획만 작성한다. q18-P의 P=(6,0)은 일반 예시로 답인 BP=10과 구분하며 길이 수치를 표기하지 않는다. 승평중 04는 선택지 복원 필요; 현행 정답 ④의 수학 계산은 확인하되 깨진 보기 전체를 승인하지 않는다. 본 PLAN_ONLY에서 내용 수정하지 않는다.
- 기존 OPEN·ENGINE_CAPABILITY_PENDING·#956 및 타 WIP 유지. 열린 PR 189건 제목/본문 및 파일 경로 전수 조회 시도, 188/189 성공, 두 시험지 stem 관련 충돌 0. 1건 GitHub 대형 diff 422(EVIDENCE_DEBT; 기존 #956 사례와 같은 오류, 거절 우회 없음). 이후 열린 PR 188건, main b23d7ba828600482629f72c8e9d2f6223426d2da로 갱신; 직전 main 대비 고2 유사 plan/감사 파일 10개만 추가, 두 대상 및 가이드 변경 없음. 정상 PR 병합 가능 상태와 최신 main을 확인하여 plan 보존 병합한다.

- 두 시험지 신규 plan 12개를 실제 원격 HEAD 0b135251f5f7474cec63a6dbb17430d4e85a7f32에서 다시 읽어 JSON 12/12, sourceQuote 32/32(12~40자, 원문/해설 연속), mappedTo 70/70 실제 경로, 독립 좌표·직선 대입·넓이·길이 및 P 예시 위치 산술 63/63을 확인했다. 이는 공식 엔진 실행이나 렌더 판정이 아니다. GitHub compare에서 변경 14개 전부 신규 plan 12 및 감사서 2로 확인. 공식 lint/비렌더/정규 로컬 diff NOT_RUN.
