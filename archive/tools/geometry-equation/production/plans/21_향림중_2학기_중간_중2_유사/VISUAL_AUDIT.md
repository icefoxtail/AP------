# 2021 향림중 중2 2학기 중간 유사 — 독립 P/S SVG 감사 (PLAN_ONLY)

- 기준 JS: `archive/exams/similar/middle/m2/2mid/21_향림중_2학기_중간_중2_유사.js`; 실제 `questionBank` 26문항(q01~q26), P/S 52축. 전 문항 `standardCourse=중2`, `curriculum=2015`.
- 사전 정확한 stem의 공식 `production/plans/` 없음. JS 옆 `_plans`는 레거시로 따로 보존. 기존 문제 SVG 12개(`q05,07,14,15,16,17,18,19,20,22,25,26`)는 실물 존재·XML parse·접근성 참조 정적 점검 후 그대로 유지. 기존 해설 SVG 0개.
- `KEEP`=기존 문제 SVG 보존, `EXEMPT`=현행 발문/풀이식과 기존 정보로 해당 축이 명료, `PLAN`=그림이 별도로 보여 줄 결정적 관계가 있어 신규 제작용 공식 JSON 작성. P/S는 각각 판단하며 `EXEMPT`는 미실행을 뜻하지 않음.

| qid | 문제 P축 — 독립 시각 판정 | 해설 S축 — 직접 검산·판정 |
| --- | --- | --- |
| 01 | EXEMPT — 함수 정의/보기의 문장 판단 | EXEMPT — 나머지는 하나로 결정(ㄴ), 거리=3x(ㄹ); ③ |
| 02 | EXEMPT — 함수값 산술 | EXEMPT — f(-1)=7, f(3)=-1, 합5; ① |
| 03 | EXEMPT — 일차함수 유형 분류 | EXEMPT — 기울기 -3인 ④만 일차식; ④ |
| 04 | EXEMPT — x절편만으로 식이 결정됨 | EXEMPT — 0=-3·(4/3)+b → b=4; ② |
| 05 | KEEP — 두 점 (-3,0),(0,6) 선/기울기 | EXEMPT — 기울기 6/3=2 → a=2; ⑤ |
| 06 | EXEMPT — x/y절편 두 점이 명시됨 | EXEMPT — (6,0),(0,4) → y=-(2/3)x+4; ① |
| 07 | KEEP — 감소·양의 y절편 개형 | EXEMPT — a<0, -b>0 → b<0; ③ |
| 08 | EXEMPT — 두 점의 좌표만으로 직선 계산 | EXEMPT — 기울기 -9/3=-3, 절편 -1; ④ |
| 09 | EXEMPT — 50곡 기준과 추가요금은 문장으로 확정 | EXEMPT — (14000-8000)/400=15, 총65곡; ② |
| 10 | EXEMPT — 두 직선과 x=0 조건으로 문제 자체는 완결 | **PLAN** `q10-solution.plan.json` — 교점 (2,0), 축 절편 4/-1; 밑변5·높이2 → 넓이5. 영역·경계 시각화 |
| 11 | EXEMPT — 계수비로 판정하는 방정식 보기 | EXEMPT — ㄷ은 1:2, ㅂ은 3:1의 배수 관계; ③ |
| 12 | EXEMPT — 두 식과 x=5 조건만 있음 | EXEMPT — y=3, 5+3a=11 → a=2; ① |
| 13 | EXEMPT — 두 직선의 교점 풀이 | EXEMPT — 교점 (2,1), 수평선 y=1; ④ |
| 14 | KEEP — 이등변삼각형/각이등분선/BC 길이 | EXEMPT — BD=6, BAD=24°, 합30; ② |
| 15 | KEEP — 밑각·외각 이등분선 배치 | EXEMPT — B=C=48°, BCD=114°, BDC=42°; ⑤ |
| 16 | KEEP — 합동의 변·끼인각 관계를 원 그림이 표시 | EXEMPT — 7,9와 끼인각 50°는 SAS ①만 만족 |
| 17 | KEEP — C 직각, AD 각이등분선, DM 수선, AM=BM | EXEMPT — ACD≡AMD, BDM≡ADM; B=30°여서 ③ 거짓 |
| 18 | KEEP — 직각이등변삼각형과 AD=6, CE=10, 두 수선 | EXEMPT — ABD≡BCE, BD=10, BE=6, DE=16, 사다리꼴 넓이128; ② |
| 19 | KEEP — 외심 O, OBC=32°와 삼각형 배치 | EXEMPT — OBC=OCB=32°, BOC=116°, BAC=58°; ④ |
| 20 | KEEP — 내심 I와 세 수선의 발 | EXEMPT — 내접 거리 같으나 AD와 BD는 달라 IDA≡IDB 불보장; ⑤ |
| 21 | EXEMPT — 삼각형 중심 성질의 문장 참거짓 | EXEMPT — 둔각삼각형의 내심도 내부, ① 거짓 |
| 22 | KEEP — 직각삼각형 외접원/내접원 | EXEMPT — BC=13, r=2, b+c=17, bc=60, 넓이30; ② |
| 23 | EXEMPT — 평행이동한 일차식 | EXEMPT — 5=3a-4 → a=3 |
| 24 | EXEMPT — 선분 끝점과 기울기가 좌표로 주어짐 | **PLAN** `q24-solution.plan.json` — A에서 b=4, B에서 b=-5, 교차 가능한 평행선 경계를 비교하여 -5≤b≤4 |
| 25 | KEEP — 수조·수위의 원래 문제 그림 보존 | **PLAN** `q25-solution.plan.json` — 두 수위 측정점의 기울기3, 절편6, 목표 (24,78)을 그래프에 연결 |
| 26 | KEEP — 외심·각44°/31°·반지름12 | EXEMPT — A=75°, BOC=150°, 호 길이 24π·150/360=10π |

## 이번 신규 plan 검산과 보존

- q10: `-2x+4=x/2-1`의 정확한 교점 x=2, y=0. x=0에 두 절편은 4,-1. `multi-curve-figure-v1`의 `regions`는 곡선 두 개 사이의 넓이이고 x∈[0,2]만 회색으로 표시한다(문제 그림은 미제작).
- q24: 고정 기울기 2인 평행선 두 개 `y=2x+4`, `y=2x-5`가 각각 A와 B에 접하는 경계. 가운데 선분 자체는 `y=-x+7`, 1≤x≤4. 두 경계가 답 구간을 나타내는 것은 해설용 그림에서만 보인다.
- q25: 측정 기울기 (42-18)/(12-4)=3, 초기값 b=6, `3x+6=78`의 해 x=24. 원래 수조 문제 SVG는 보존하고 새 그래프는 해설 축에만 추가한다.
- P축 26 = `KEEP 12 + EXEMPT 14`; S축 26 = `PLAN 3 + EXEMPT 23`. `CONTENT_BLOCKED`나 새 `ENGINE_CAPABILITY_PENDING`은 이 시험지에서 확정된 것 없음. 다른 사이클의 OPEN은 본 감사로 해소한 것이 아니다.
- 원래 SVG의 `title`·`desc`·`role=img`·`aria-labelledby` ID는 정적으로 검증. **실제 새 SVG의 `DRAWN_FEATURE_PARITY`, Chromium/PNG·학생 화면의 시각 패리티는 NOT_RUN**이다. 기존 JS·SVG·PNG·4-slot·메타·레거시 `_plans`는 변경하지 않았다.
