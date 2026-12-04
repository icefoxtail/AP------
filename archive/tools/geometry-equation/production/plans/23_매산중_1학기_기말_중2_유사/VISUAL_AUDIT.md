# 23_매산중_1학기_기말_중2_유사 — P/S 독립 전수 감사 (PLAN_ONLY)

- 기준 main 42f61ca284e574754058ea9e2a961a381066bc84, JS blob a9d9bd75629211d0a94fb003cf6ab9d050f3b7c7, 24문항/48축. 현행 AGENTS·archive AGENTS·visual-svg·common·outcome-method-review·git-evidence·typebank-figure-plan-execution·AUTHOR_GUIDE (blob 20ffcaf22119e78134ba6cd307d3a0351afd8637) 원격 본문 조회, 적용 §2·3-8·3-9·3-14·3-40·수직선·합성패널. 기존 production plan 0(직전 main 디렉터리 404, 대상 경로 변화 없음).

| qid | P 판정 | S 판정 및 검산 |
|---|---|---|
| 01 | EXEMPT — 자연수 해 | EXEMPT — ④ 8+2×2=12 |
| 02 | EXEMPT — 대입 | EXEMPT — ① (-2,4) |
| 03 | EXEMPT — 대입법 | EXEMPT — 4x=12 → (3,-1) |
| 04 | EXEMPT — 가감법 | EXEMPT — 5x+5y=0 → (2,-2) |
| 05 | EXEMPT — 계수비 | EXEMPT — ② 두 기울기 다름, 유일해 |
| 06 | EXEMPT — 연립식 | EXEMPT — 3a+6b=1,4a+4b=1 → a=1/6, 6분 |
| 07 | EXEMPT — 함수 정의 | EXEMPT — ⑤ 공약수 여러 개 |
| 08 | EXEMPT — 함숫값 | EXEMPT — ③ f(2)=5 |
| 09 | EXEMPT — 평행이동 공식 | EXEMPT — -7+m=0 →7 |
| 10 | EXEMPT — 절편 대입 | EXEMPT — 0=6+a →-6 |
| 11 | EXEMPT — 변화율 | EXEMPT — -4k=-12 →3 |
| 12 | EXEMPT — 절편·부호 계산 | EXEMPT — x절편15,y절편-3, 증가 →⑤ |
| 13 | EXEMPT — 기존 두 점 SVG | BENEFICIAL q13-solution.plan.json — 기울기 -2, y절편3, y=-2x와 평행 |
| 14 | REQUIRED q14-problem.plan.json — 기존 SVG 절편 좌표 (0,-4),(3,0) 노출 | BENEFICIAL q14-solution.plan.json — y=4x/3-4, x절편3,y절편-4, 기울기4/3 |
| 15 | EXEMPT — 부호 | BENEFICIAL q15-solution.plan.json — a<0,b>0 → y=ax-b는 2,3,4사분면 |
| 16 | EXEMPT — 세로선 조건 | EXEMPT — x=-3 |
| 17 | EXEMPT — 교점 조건 | BENEFICIAL q17-solution.plan.json — -x-3=-x/2-1 → (-4,1) |
| 18 | EXEMPT — 평행 조건 | EXEMPT — a=-2, y절편5,-7 |
| 19 | EXEMPT — 일치 조건 | EXEMPT — a=1/4,b=4 → ab=1 |
| 20 | EXEMPT — 기존 두 이동 직선 SVG | BENEFICIAL q20-solution.plan.json — 동생 5m/s, 형 8m/s, 교점 (100,800) |
| 21 | EXEMPT — 수준별 두 문항 문장 | EXEMPT — 1-① (1,3), 1-② 3x-y=14,-x+3y=6 → x=6; 계산 충분 |
| 22 | EXEMPT — 수준별 두 문항 문장 | BENEFICIAL q22-solution.plan.json — 2-① f(12)=7200; 2-② 공유 변 한 번씩 세어 6+5×19=101 |
| 23 | EXEMPT — 수준별 두 문항 문장 | CONTENT_OPEN — CONTENT_OPEN: 3-① y=3x+5 성립. 3-② 기울기 -1, a=1, y=-x+1+b; 임의 b에 대하여 x<min(0,1+b)를 택하면 y>0, 반드시 제2사분면을 지남. 해 없음. 기존 b≤-1 부정확 |
| 24 | EXEMPT — 수준별 두 문항 문장 | BENEFICIAL q24-solution.plan.json — 4-① 5×3=15, 4-② S=(m-1)²/2<4, m≠1, m=-1,0,2,3, 합4 |

## 증거·보존
- P REQUIRED 1, EXEMPT 23; S BENEFICIAL 7, CONTENT_OPEN 1, EXEMPT 16. 원격 SVG title/desc 및 라벨 글리프 정적 검토: 13:174d7d7584c4ec966f794715506762111c153518, 14:f60a0b1f09cb0f3b437efbc98f9f56572e37ed69, 20:7558f53832b3d02545cea5c3c2810867c1f82484. 기존 P SVG 그대로 보존; REQUIRED는 교체 필요 plan이며 현행 연결은 아직 결함을 포함함. 실제 렌더·픽셀·학생 화면 검수 NOT_RUN. 향림 q07-P는 정사각형 두 장의 겹침 예시(8cm 길이, 2cm 겹침만), 최소 장수 미표시. 매산 q14-P는 중립 f 라벨, 수치 눈금·좌표 없음. 원본 JS 변경 금지.
- 매산 q23 수준별 3-② 해 없음 CONTENT_OPEN, 기존 JS·정답·해설 미수정. q22 S는 2-②의 공유 정육각형, 2-①은 순수 계산. q24 S는 4-①과 4-②의 구분 합성, 두 삼각형은 m=3,-1의 예이며 m=0,2도 성립, m=1 퇴화 제외. 다른 CONTENT_OPEN·ENGINE_CAPABILITY_PENDING·WIP 보존.
- 열린 PR 188건 제목/본문, 187건 변경 경로 직접 확인, 두 대상 직접 충돌 0. #956 기존 GitHub 422 기록 유지(재시도 없음).
- plan 원격 HEAD 6ca08268aba202a7c1657fd9a38792e4569ed69d 재독: JSON 13/13, sourceQuote 26/26(연속 12~40자), mappedTo 49/49 실재 경로, 독립 길이·겹침·호·기울기·교점·넓이·경계 산술 108/108 PASS. compare 신규 JSON 13개, 감사서 2개 추가. 최신 main 05a8813f57b4d1ae8e9630e7c451b1da853408fb, 착수 이후 11커밋, 대상 변경 0.
- 공식 shallow/full lint, 관련 비렌더 테스트, 정규 로컬 git diff, 실제 DRAWN_FEATURE_PARITY·렌더·학생 화면·JS 연결 NOT_RUN. 후속 Codex 담당. 기존 JS/PNG/SVG/메타/4-slot/엔진 불변. 운영병합은 plan 보존이며 학생 출고 승인 아님.
