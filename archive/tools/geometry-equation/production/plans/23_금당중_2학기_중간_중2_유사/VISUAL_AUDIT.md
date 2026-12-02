# 2023 금당중 중2 2학기 중간 유사 — 독립 P/S SVG 감사 (PLAN_ONLY)

- 기준 JS: `archive/exams/similar/middle/m2/2mid/23_금당중_2학기_중간_중2_유사.js`; 실제 `questionBank` 25문항(q01~q25), P/S 50축. 전 문항 `standardCourse=중2`, `curriculum=2015`.
- 사전 정확한 stem의 공식 production plan 없음. JS 인접 `_plans`는 레거시로 보존. 문제 SVG 12개(`q10,12,13,14,15,16,17,19,21,22,24,25`)는 원래 JS 경로·실물·XML/접근성 참조를 정적으로 확인하고 보존. 기존 해설 SVG 0개.
- P/S는 독립 판정한다. `KEEP`=문제 원본 그림 유지, `EXEMPT`=해당 축에서 그림보다 문장/계산이 충분, `PLAN`=추가 도판의 교육적 결정 관계가 뚜렷하여 공식 plan 작성.

| qid | 문제 P축 — 독립 시각 판정 | 해설 S축 — 독립 검산·판정 |
| --- | --- | --- |
| 01 | EXEMPT — 두 미지수 일차식 여부의 보기 비교 | EXEMPT — xy=36은 2차 항; ② |
| 02 | EXEMPT — 자연수 순서쌍의 정수 산술 | EXEMPT — (12,2),(9,4),(6,6),(3,8): 4개; ④ |
| 03 | EXEMPT — 순서쌍 대입 계산 | EXEMPT — a=6, 3p-p=12 → p=6, 합12; ① |
| 04 | EXEMPT — 가감법 식 변형만 요구 | EXEMPT — ㉠×2+㉡에서 y 소거, ㉠×3-㉡×2에서 x 소거; ①·③ |
| 05 | EXEMPT — 연립방정식 산술 | EXEMPT — 2x-y=5, 3x+4y=2 → (2,-1); ⑤ |
| 06 | EXEMPT — 연립식의 조건 대입 | EXEMPT — x+3y=3, x=3y-9 → (-3,2), k=2; ② |
| 07 | EXEMPT — 대입 후 계수 비교 | EXEMPT — 3x+2(2x-3)=-1 → 7x=5, a=7; ③ |
| 08 | EXEMPT — 분모와 소수 제거 후 연립 | EXEMPT — -x+4y=18, 2x+y=9 → (2,5), 곱10; ① |
| 09 | EXEMPT — 비례식의 계수 비교 | EXEMPT — 첫째 식 ×(-1/2), b=4, a=-2 → ab=-8; ④ |
| 10 | KEEP — 가격 문제의 원 그림 유지 | EXEMPT — x+y=22/7, x-y=2 → x=18/7,y=4/7; 7(x+2y)=26; ③ |
| 11 | EXEMPT — 함수값 산술 | EXEMPT — a=-4,b=8, 합4; ⑤ |
| 12 | KEEP — D∈AC, E∈BC와 닮음각 | EXEMPT — AC=12, BC=16, EC=6 → BE=10; ② |
| 13 | KEEP — 직각삼각형과 수선의 발 H | EXEMPT — BC=10, AH=(6×8)/10=24/5; ① |
| 14 | KEEP — DE∥BC와 AE=8,EC=4 | EXEMPT — AD/15=8/12 → AD=10; ④ |
| 15 | KEEP — 삼각형 세 중점 D,E,F | EXEMPT — DEF 변길이 6,5,7 → 둘레18; ③ |
| 16 | KEEP — M,N 중점·CN과 ME∥CD 배치 | EXEMPT — CD=2EM=12, ND=EM/2=3 → CN=9; ⑤ |
| 17 | KEEP — 사다리꼴 평행변과 대각선 E/F | EXEMPT — BE:BD=1:3, EF=24/3=8; ② |
| 18 | EXEMPT — 삼각형/중점·무게중심의 문장 정의 | **PLAN** `q18-solution.plan.json` — 작은 G'BD=5에서 G'BC=10, GBC=30, ABC=90으로 넓이 3단계 |
| 19 | KEEP — 기존 G,G'·중선 도형 보존 | **PLAN** `q19-solution.plan.json` — GG'=6, G'D=3, GD=9, AG=18 → AD=27 |
| 20 | EXEMPT — 다섯 변 길이의 피타고라스 확인 | EXEMPT — 8²+15²=17², 9²+12²=15² → ②·⑤ |
| 21 | KEEP — 세 반원·두 초승달 색칠은 문제 의미에 필수 | EXEMPT — AC=8, 두 작은 반원-큰 반원 관계 → 색칠 넓이=직각삼각형 24; ③ |
| 22 | KEEP — 직사각형 타일 배치 그림 보존 | EXEMPT — 3x-2y=13, x+3y=19 → x=7,y=4, 면적28 |
| 23 | EXEMPT — 속력·시간·휴식은 문장식으로 확정 | EXEMPT — 주행64분, x+y=12000, x/250+y/150=64 → x=6000m |
| 24 | KEEP — 평행한 DE,DF와 AC 위 F,E 순서 | EXEMPT — AE=10, AD:AB=3:5, AC=50/3 → EC=20/3 |
| 25 | KEEP — 중점 L,M,N, 중선 AL과 G/P 원 그림 보존 | **PLAN** `q25-solution.plan.json` — AP:PG:GL=3:1:2, 면적 AMN:MGN:GBC=3:1:4 |

## 신규 공식 plan의 독립 정합성

- q18: 대표 정확 좌표 A(0,10), B(-9,0), C(9,0)에서 D=(0,0), G=(0,10/3), G'=(0,10/9). 삼각형 넓이 `G'BD=5, G'BC=10, GBC=30, ABC=90`을 독립 SymPy 면적식으로 확인. 좌표는 원문에 없는 **설명용 예**이고 새 조건으로 쓰지 않는다. 처음 주어진 5cm²만 영역 색칠/라벨로 표시한다.
- q19: 대표 A(0,27), B(-9,0), C(9,0)에서 D(0,0), G(0,9), G'(0,3). `GG'=6,G'D=3,AG=18,AD=27`을 독립 좌표 계산. 원문 그림·답과 대응.
- q25: 대표 A(0,12), B(-12,0), C(12,0)에서 L=(0,0), M=(6,6), N=(-6,6), P=(0,6), G=(0,4). `AP:PG:GL=6:2:4=3:1:2`, `area(AMN):area(MGN):area(GBC)=36:12:48=3:1:4`. P는 `MIDPOINT(A,L)`로 생성하여 MN과 AL의 교점임을 설명하고, G는 `CENTROID(A,B,C)`로 생성한다.
- P축 25 = `KEEP 12 + EXEMPT 13`; S축 25 = `PLAN 3 + EXEMPT 22`. 새 `CONTENT_BLOCKED` 0, 새 `ENGINE_CAPABILITY_PENDING` 확정 0. 소스에서 구할 수 없는 시각 조건을 임의로 강요하지 않는다.
- 기존 SVG의 정적 `role=img`·`title`·`desc`·`aria-labelledby`·XML 구조와 JS image 경로는 확인. **실제 신규 SVG DRAWN_FEATURE_PARITY, 렌더·픽셀·학생 UI 시각 검증은 NOT_RUN**. JS/원본 그림/메타/4-slot/레거시 plan 불변.
