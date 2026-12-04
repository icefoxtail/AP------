# 24_향림중_1학기_기말_중2_유사 — P/S 독립 전수 감사 (PLAN_ONLY)

- 기준 main 42f61ca284e574754058ea9e2a961a381066bc84, JS blob 9573356c1ae13a9469bd2636a62a63bacd1577cc, 24문항/48축. 현행 AGENTS·archive AGENTS·visual-svg·common·outcome-method-review·git-evidence·typebank-figure-plan-execution·AUTHOR_GUIDE (blob 20ffcaf22119e78134ba6cd307d3a0351afd8637) 원격 본문 조회, 적용 §2·3-8·3-9·3-14·3-40·수직선·합성패널. 기존 production plan 0(직전 main 디렉터리 404, 대상 경로 변화 없음).

| qid | P 판정 | S 판정 및 검산 |
|---|---|---|
| 01 | EXEMPT — 문장 부등호 | EXEMPT — ② 3x-5<7 |
| 02 | EXEMPT — 대입 | EXEMPT — ④ 2>2는 거짓 |
| 03 | EXEMPT — 부등호 방향 | EXEMPT — 양수로 나누면 방향 유지; ① |
| 04 | EXEMPT — 범위 계산 | EXEMPT — x≥-2 → 2x+5≥1 |
| 05 | EXEMPT — 계수 | EXEMPT — (5-a)x≤8, a≠5 |
| 06 | EXEMPT — 해 경계 | EXEMPT — (4-a)x≤12, 12/(4-a)=2 → a=-2 |
| 07 | REQUIRED q07-problem.plan.json — 기존 SVG T=n,T=8,T=2는 겹침 관계 미표현 및 답 8 노출 | BENEFICIAL q07-solution.plan.json — 가로 8+6(n-1), 높이8, 넓이 48n+16≥400 → n≥8 |
| 08 | EXEMPT — 부등호 방향 | EXEMPT — (a-3b)x>2(a-3b), 음수로 나눠 x<2 |
| 09 | EXEMPT — 원둘레 문장 | BENEFICIAL q09-solution.plan.json — 8πkm, 상대 속력12km/h, 40π분; 두 호의 중심각120,240 |
| 10 | EXEMPT — 대입 | EXEMPT — ⑤ 좌변11≠12 |
| 11 | EXEMPT — 대입 | EXEMPT — ② 양쪽 성립 |
| 12 | EXEMPT — 대입법 | EXEMPT — 3x-(x-1)=11 → (5,4) |
| 13 | EXEMPT — 가감법 | EXEMPT — x=y-8, 5y=35 → (-1,7), 합6 |
| 14 | EXEMPT — 분모 제거 | EXEMPT — 2x+y=5,2x+3y=7 → (2,1) |
| 15 | EXEMPT — 계단 수 계산 | EXEMPT — 승4,패2,무6 → 상대 6-4+6=8 |
| 16 | EXEMPT — 대입 | EXEMPT — 2a+3b=-2,a+b=2 → a=8,b=-6 |
| 17 | EXEMPT — 연립식 | EXEMPT — 2x+y=7,x-2y=1 → (3,1), 합4 |
| 18 | EXEMPT — 평행이동 공식 | EXEMPT — ④ y=3x-2, 제시 식 오답 |
| 19 | EXEMPT — 함수 정의 | EXEMPT — ③ 나머지 하나 |
| 20 | EXEMPT — 함숫값 | EXEMPT — a=3, -8+2×10=12 |
| 21 | EXEMPT — 부등식 문장 | BENEFICIAL q21-solution.plan.json — -4x≤16 → x≥-4, 최소 정수 -4 |
| 22 | EXEMPT — 공통 해 | EXEMPT — (2,-3), b=2,a=7 |
| 23 | EXEMPT — 연립식 | EXEMPT — x+y=18,2x+3y=43 → (11,7) |
| 24 | EXEMPT — 평행이동 조건 | BENEFICIAL q24-solution.plan.json — b=3a+6,a=b+2 → a=-4,b=-6, 두 점 (-4,-6),(-6,-12) |

## 증거·보존
- P REQUIRED 1, EXEMPT 23; S BENEFICIAL 4, CONTENT_OPEN 0, EXEMPT 20. 원격 SVG title/desc 및 라벨 글리프 정적 검토: 07:f53f3cda88cfb85b3d71b0e8df06d881fe058c82. 기존 P SVG 그대로 보존; REQUIRED는 교체 필요 plan이며 현행 연결은 아직 결함을 포함함. 실제 렌더·픽셀·학생 화면 검수 NOT_RUN. 향림 q07-P는 정사각형 두 장의 겹침 예시(8cm 길이, 2cm 겹침만), 최소 장수 미표시. 매산 q14-P는 중립 f 라벨, 수치 눈금·좌표 없음. 원본 JS 변경 금지.
- 매산 q23 수준별 3-② 해 없음 CONTENT_OPEN, 기존 JS·정답·해설 미수정. q22 S는 2-②의 공유 정육각형, 2-①은 순수 계산. q24 S는 4-①과 4-②의 구분 합성, 두 삼각형은 m=3,-1의 예이며 m=0,2도 성립, m=1 퇴화 제외. 다른 CONTENT_OPEN·ENGINE_CAPABILITY_PENDING·WIP 보존.
- 열린 PR 188건 제목/본문, 187건 변경 경로 직접 확인, 두 대상 직접 충돌 0. #956 기존 GitHub 422 기록 유지(재시도 없음).
- plan 원격 HEAD 6ca08268aba202a7c1657fd9a38792e4569ed69d 재독: JSON 13/13, sourceQuote 26/26(연속 12~40자), mappedTo 49/49 실재 경로, 독립 길이·겹침·호·기울기·교점·넓이·경계 산술 108/108 PASS. compare 신규 JSON 13개, 감사서 2개 추가. 최신 main 05a8813f57b4d1ae8e9630e7c451b1da853408fb, 착수 이후 11커밋, 대상 변경 0.
- 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 git diff, 실제 DRAWN_FEATURE_PARITY·렌더·학생 화면·JS 연결 NOT_RUN. 후속 Codex 담당. 기존 JS/PNG/SVG/메타/4-slot/엔진 불변. 운영병합은 plan 보존이며 학생 출고 승인 아님.
