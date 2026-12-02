# 25_왕운중_1학기_기말_중2_유사 — P/S 독립 전수 감사 (PLAN_ONLY)

- 기준 main 261c203ae710647316be652c8093b28b5e3ef88b; JS blob df36bdaac1d8e1282e080f5cd64a4b049990a3d6; 24문항/48축, 중2 2015 교육과정. 현행 AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 §2·3-14·3-40, AGENTS 및 visual-svg 최신 동일 판본 확인. 기존 공식 production plan 디렉터리 없음(직전 main 조회 후 현재 대상 경로 변경 없음).
- P축은 원문만으로 해결 가능하거나 기존 SVG 재사용. S축은 순수 계산/기존 자산 충족이면 EXEMPT, 시각적 결정 관계가 새롭게 드러나면 BENEFICIAL. 신규 제작 필수 0; 신규 plan은 해설 조판 후보이며 렌더 및 연결 전 상태.

| qid | P 판정 | S 판정 및 독립 검산 |
|---|---|---|
| 01 | EXEMPT — 식 분류 | EXEMPT — ㄱㄷ만 두 미지수 일차식 ② |
| 02 | EXEMPT — 자연수 해 | EXEMPT — x=1..4, y=10,7,4,1 → 4개 |
| 03 | EXEMPT — 대입 과정 | EXEMPT — 4y=8,y=2,x=6 → 합16 |
| 04 | EXEMPT — 계수 연립식 | EXEMPT — a+2b=10,a-2b=2 → a=6,b=2, 합8 |
| 05 | EXEMPT — 거리와 시간 | EXEMPT — x-y=2,x+2y=14 → x=6,y=4, 합10 |
| 06 | EXEMPT — 해 대입 | EXEMPT — x=-1,y=4 → a=11 |
| 07 | EXEMPT — 분모 제거 | EXEMPT — 4x+3y=36,3x-4y=2 → (6,4), 2a-b=8 |
| 08 | EXEMPT — 공통해 | EXEMPT — (2,1), a=1,b=3 → 4 |
| 09 | EXEMPT — 함수 정의 | EXEMPT — ⑤ 하나의 x에 큰 자연수 여러 개 |
| 10 | EXEMPT — 함수값 | EXEMPT — 180×5=900 |
| 11 | EXEMPT — 일차함수 정의 | EXEMPT — ㄱㄴ ① |
| 12 | EXEMPT — 함수값 대입 | EXEMPT — p=-1,q=-4 → 합 -5 |
| 13 | EXEMPT — 기존 평행 직선 P SVG, 원래 식 y=2x 및 이동 직선 g 중립 라벨 | BENEFICIAL q13-solution.plan.json — y=2x-5; 정확한 두 식과 이동량 |
| 14 | EXEMPT — 평행이동 차 | EXEMPT — 5-(-2)=7 |
| 15 | EXEMPT — 절편 계산 | EXEMPT — x=y=-5인 각 절편, ① |
| 16 | EXEMPT — 기존 두 점 P SVG, UNEQUAL_UNIT_DECLARED; 좌표로 풀이 가능 | BENEFICIAL q16-solution.plan.json — (-6)/2=-3; 해설에서는 같은 배율로 변화량 표시 |
| 17 | EXEMPT — 기울기 부호 | EXEMPT — ㄱㄹㅁ 음의 기울기 ③ |
| 18 | EXEMPT — 사분면 부호 | BENEFICIAL q18-solution.plan.json — a<0,b>0; -a>0,-b<0 → 제2사분면 제외 |
| 19 | EXEMPT — 성질 대입 | EXEMPT — x=2 → y=-1≠1, ④ |
| 20 | EXEMPT — 두 점 기울기 | EXEMPT — a=-3,b=2 → 곱 -6 |
| 21 | EXEMPT — 가감법 | EXEMPT — 5x=20 → (4,7) |
| 22 | EXEMPT — 개체 수 연립식 | EXEMPT — x+y=25,2x+y=37 → 소12,오리13; 38 |
| 23 | EXEMPT — 평행·절편 문장 | BENEFICIAL q23-solution.plan.json — 기울기 -3,x절편3 → y=-3x+9 |
| 24 | EXEMPT — 양초 길이 문장 | BENEFICIAL q24-solution.plan.json — m=-3/4,b=23, x=24 → 5 |

## 증거 및 보존
- P EXEMPT 24; S BENEFICIAL 5, EXEMPT 19. 기존 P SVG blobs q13:dece86ae8554b513bc8303b761285d7378868212, q16:52fb87acfdce98d2d74cf669574106ac21fc6381: 원격 본문·title/desc·연결 경로 및 수식 라벨 글리프 정적 확인; 실제 가독성·픽셀·학생 화면 NOT_RUN. 연향 q08 f/g 중립 표기, 왕운 q13 이동 직선 g 중립 표기, 왕운 q16 좌표만 표시. q16 기존 축 배율은 UNEQUAL_UNIT_DECLARED; 신규 S는 기본 동일 단위 배율로 기울기 삼각형을 설계한다.
- 기존 JS/SVG/PNG/메타/4slot/엔진 불변. 새로운 CONTENT_OPEN/ENGINE_CAPABILITY_PENDING 확인 0(기존 다른 시험지 OPEN 보존). 새 P plan 없음, 기존 P 실물의 정답 노출 검사는 NOT_RUN. 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 diff, 실제 DRAWN_FEATURE_PARITY 및 렌더/연결 NOT_RUN; 후속 Codex 담당.
- 열린 PR 188건 제목·본문 및 변경 경로 187/188 조회 성공, 두 stem 직접 충돌 0. #956 GitHub 422 EVIDENCE_DEBT, 재시도·우회하지 않음. 신규 plan sourceQuote 원문 연속 12~40자 및 mappedTo 실재 경로 확인.

- 최종 원격 HEAD a4a61cffbe5dcb4546d4f2ee33460a92d3ca4e54의 신규 plan 10개 재독: JSON 10/10, sourceQuote 24/24(12~40자 연속 원문), mappedTo 51/51 실제 경로, 독립 기울기·절편·교점·넓이·시간 좌표 산술 58/58 PASS. GraphPlan 축 배율 필드와 viewport/domain 범위를 대조하였다. GitHub compare 신규 12파일만 확인, main 261c203ae710647316be652c8093b28b5e3ef88b 변동 없음. 공식 lint·비렌더·정규 로컬 diff·실물 검수는 NOT_RUN. 해당 결과는 plan 보존 병합 근거이며 학생 출고 승인 아님.
