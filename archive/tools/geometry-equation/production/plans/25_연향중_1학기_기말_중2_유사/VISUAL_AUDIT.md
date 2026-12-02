# 25_연향중_1학기_기말_중2_유사 — P/S 독립 전수 감사 (PLAN_ONLY)

- 기준 main 261c203ae710647316be652c8093b28b5e3ef88b; JS blob a8572cbc81d1be65e87917b0b6c12aa48caa4c7c; 23문항/46축, 중2 2015 교육과정. 현행 AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 §2·3-14·3-40, AGENTS 및 visual-svg 최신 동일 판본 확인. 기존 공식 production plan 디렉터리 없음(직전 main 조회 후 현재 대상 경로 변경 없음).
- P축은 원문만으로 해결 가능하거나 기존 SVG 재사용. S축은 순수 계산/기존 자산 충족이면 EXEMPT, 시각적 결정 관계가 새롭게 드러나면 BENEFICIAL. 신규 제작 필수 0; 신규 plan은 해설 조판 후보이며 렌더 및 연결 전 상태.

| qid | P 판정 | S 판정 및 독립 검산 |
|---|---|---|
| 01 | EXEMPT — 식 분류 | EXEMPT — 등호·차수·미지수 비교 ①⑤ |
| 02 | EXEMPT — 정수해 문장 | EXEMPT — 3x+4y=24 → (8,0),(4,3),(0,6), 3개 |
| 03 | EXEMPT — 대입법 | EXEMPT — 7y=21 → (1,3) |
| 04 | EXEMPT — 가감법 | EXEMPT — 4y/3=-8 → (1,-6), 차7 |
| 05 | EXEMPT — 순서쌍 대입 | EXEMPT — 2a+3b=4,-3a-7b=4 → a=8,b=-4, 곱 -32 |
| 06 | EXEMPT — 증감 연립식 | EXEMPT — x+y=400,3x-y=240 → x=160, 올해184 |
| 07 | EXEMPT — 공통해 대입 | EXEMPT — (5,4), 5+4a=1 → -1 |
| 08 | EXEMPT — 기존 소금물 그래프 P SVG: f,g 중립 라벨, 절편 눈금, 교점은 숫자 라벨 없음 | EXEMPT — x+y=600,4x+10y=3600 → (400,200), ㉢은 6/100이므로 ③; 기존 그림과 계산으로 충분 |
| 09 | EXEMPT — 함수 정의 | EXEMPT — 공배수는 여러 값, ③ |
| 10 | EXEMPT — 함수값 대입 | EXEMPT — 5a+3=-12 → -3 |
| 11 | EXEMPT — 일차함수 분류 | EXEMPT — y=4x+7, ③ |
| 12 | EXEMPT — 평행이동 대입 | EXEMPT — 4=-3+k-5 → k=12 |
| 13 | EXEMPT — 문장으로 절편 조건 충분 | BENEFICIAL q13-solution.plan.json — 첫 x절편 -4, 둘째 y절편 2k=-4 → -2 |
| 14 | EXEMPT — 선택지 부호·절편 | EXEMPT — 기울기 -4/3, x절편6 → ④ |
| 15 | EXEMPT — 두 점 기울기 | EXEMPT — y=3x+3, q=p+1 → -1 |
| 16 | EXEMPT — 평행 기울기 대입 | EXEMPT — a=5,13=5k+3 → k=2, 차3 |
| 17 | EXEMPT — 부호 비교 | BENEFICIAL q17-solution.plan.json — ab<0,a>b → a>0,b<0; 1·3·4사분면 |
| 18 | EXEMPT — 문장으로 세 경계 충분 | BENEFICIAL q18-solution.plan.json — 교점(9,1), y절편 -8,4, 밑변12 높이9 → 54 |
| 19 | EXEMPT — 기울기·절편 계산 | EXEMPT — a=2,c=8,b=-4 → 6 |
| 20 | EXEMPT — 온도 감소 문장 | BENEFICIAL q20-solution.plan.json — (100-55)/15=3, y=100-3x, y=25 → x=25 |
| 21 | EXEMPT — 가격 교환 연립식 | EXEMPT — x+y=12,x-y=2 → x=7,y=5 |
| 22 | EXEMPT — 두 이동 식 | BENEFICIAL q22-solution.plan.json — 2a=-4,2+p=-6 → a=-2,p=-8, 차6 |
| 23 | EXEMPT — 순차 함수 대입 | EXEMPT — f(6)=8,f(8)=32/3=16/b → b=3/2 |

## 증거 및 보존
- P EXEMPT 23; S BENEFICIAL 5, EXEMPT 18. 기존 P SVG blobs q08:421071a97830d189037b756b5344d7c9d1f2ca0a: 원격 본문·title/desc·연결 경로 및 수식 라벨 글리프 정적 확인; 실제 가독성·픽셀·학생 화면 NOT_RUN. 연향 q08 f/g 중립 표기, 왕운 q13 이동 직선 g 중립 표기, 왕운 q16 좌표만 표시. q16 기존 축 배율은 UNEQUAL_UNIT_DECLARED; 신규 S는 기본 동일 단위 배율로 기울기 삼각형을 설계한다.
- 기존 JS/SVG/PNG/메타/4slot/엔진 불변. 새로운 CONTENT_OPEN/ENGINE_CAPABILITY_PENDING 확인 0(기존 다른 시험지 OPEN 보존). 새 P plan 없음, 기존 P 실물의 정답 노출 검사는 NOT_RUN. 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 diff, 실제 DRAWN_FEATURE_PARITY 및 렌더/연결 NOT_RUN; 후속 Codex 담당.
- 열린 PR 188건 제목·본문 및 변경 경로 187/188 조회 성공, 두 stem 직접 충돌 0. #956 GitHub 422 EVIDENCE_DEBT, 재시도·우회하지 않음. 신규 plan sourceQuote 원문 연속 12~40자 및 mappedTo 실재 경로 확인.

- 최종 원격 HEAD a4a61cffbe5dcb4546d4f2ee33460a92d3ca4e54의 신규 plan 10개 재독: JSON 10/10, sourceQuote 24/24(12~40자 연속 원문), mappedTo 51/51 실제 경로, 독립 기울기·절편·교점·넓이·시간 좌표 산술 58/58 PASS. GraphPlan 축 배율 필드와 viewport/domain 범위를 대조하였다. GitHub compare 신규 12파일만 확인, main 261c203ae710647316be652c8093b28b5e3ef88b 변동 없음. 공식 lint·비렌더·정규 로컬 diff·실물 검수는 NOT_RUN. 해당 결과는 plan 보존 병합 근거이며 학생 출고 승인 아님.
