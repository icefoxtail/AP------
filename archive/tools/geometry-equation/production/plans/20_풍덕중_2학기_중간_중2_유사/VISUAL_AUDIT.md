# 2020 풍덕중 중2 2학기 중간 유사 — 독립 P/S 감사 (PLAN_ONLY)

- 기준 JS: `archive/exams/similar/middle/m2/2mid/20_풍덕중_2학기_중간_중2_유사.js`; 실제 24문항, 2015 교육과정 중2. 정확한 `_유사` stem의 공식 production plan은 작업 전 0개였다. 같은 학교의 `_수학` stem 계획은 이 유사본의 계획이 아니다.
- 판정: `KEEP`=문제축 기존 SVG 보존; `EXEMPT`=해당 축에 별도 시각 자료 없이 수학적으로 설명 가능; `PLAN`=이번 신규 해설 plan; `BLOCKED_CONTENT`=수학 내용이 도형 추가로 해결되지 않음. 기존 `_plans`는 레거시이며 공식 production 계획이 아니다.
- 각 행에서 P와 S를 **별개로** 판정하였다. P 이미지 수 12, 기존 P XML·접근성 구조 12/12 적합. 시각 픽셀 패리티·렌더링·학생 화면은 `NOT_RUN`.

| qid | P축 독립 판정·근거 | S축 독립 판정·수학 검산 |
| --- | --- | --- |
| 01 | EXEMPT — 식의 차수는 텍스트 비교 | EXEMPT — ③은 `x²−2x=0`으로 2차, ⑤는 x−2y=0으로 1차; 해설의 `a≠0,b≠0`은 일반 정의로 과도해 별도 표현 검토 필요 |
| 02 | KEEP — 네 학생의 식이 기존 SVG에 제시됨 | EXEMPT — (2,−1) 대입값 5,−1,−5,4 → 현우·수아 |
| 03 | EXEMPT — 연립식 텍스트 | EXEMPT — 소거하면 y=2, x=5 |
| 04 | EXEMPT — 계수 정하기 | EXEMPT — 2+3a=11, 2b−3=5 → a+b=7 |
| 05 | EXEMPT — 두 대입법 식 | EXEMPT — x=y+7, y=−x−1은 ②·⑤ |
| 06 | EXEMPT — y항 소거 | EXEMPT — 6+3a=0 → a=−2 |
| 07 | EXEMPT — 소수·분수 계수 | EXEMPT — 3x+2y=18, 3x−2y=6 → x−y=1 |
| 08 | EXEMPT — 두 일차식의 교점 | EXEMPT — x=2,y=3을 3x−y=a에 대입 → a=3 |
| 09 | EXEMPT — 거리와 시간 식 | EXEMPT — x+y=4, 2x+y=5 → 달린 거리 3 km |
| 10 | EXEMPT — 함수 여부 선택 | EXEMPT — 약수·제곱근은 한 x에서 여러 y: ①·④ |
| 11 | KEEP — 원래 두 닮은 삼각형과 길이 | EXEMPT — 닮음비 6:12=1:2, C=35°, EF=18 |
| 12 | KEEP — 사각기둥 두 개 | EXEMPT — 선분비 1:3, 넓이비 1:9, 부피비 1:27, 부피 810 |
| 13 | BLOCKED_CONTENT — 기존 SVG 점·선은 보존하되 발문·풀이의 닮음 대응 불일치 | BLOCKED_CONTENT — 실제 도판의 내각 D≈53.13°, E≈36.87°, F=90°로 `DEF∼BCA`; `DE:BC=6:15`이면 `DF:BA=6:15`, DF=18/5 cm로 선택지 없음. 기존 해설의 `DEF∼ABC` 및 8 cm는 성립하지 않음 |
| 14 | KEEP — 빗변 위 수선의 발과 길이 | PLAN `q14-solution` — AD²=BD×CD, 8²=4×16; BC=20, 넓이 80 |
| 15 | KEEP — 평행선과 대응변 | EXEMPT — 6:3=8:x → x=4, 6:9=y:12 → y=8 |
| 16 | KEEP — 네 평행선·두 횡단선 | EXEMPT — 3:5=x:15=6:y → x=9,y=10 |
| 17 | KEEP — 각이등분선과 변의 분할 | EXEMPT — 10:6=BD:3 → BD=5 |
| 18 | KEEP — 사다리꼴과 EF, 교점 G | EXEMPT — EG=14×2/5=28/5, GF=6×3/5=18/5 → 46/5 |
| 19 | KEEP — 중선과 무게중심 두 곳 | PLAN `q19-solution` — AG:GD=2:1, GD=9; GG′:G′D=2:1, G′D=3 |
| 20 | EXEMPT — 발문에서 모든 점의 관계 지정 | PLAN `q20-solution` — GDC 넓이는 전체의 1/6=12, EDC는 절반=6 |
| 21 | EXEMPT — 연산 흐름을 문장으로 제공 | EXEMPT — (가)=4x, 4x−3y=5, x+y=3 → (x,y)=(2,1), xy=2 |
| 22 | EXEMPT — 일차함수 함수값 | EXEMPT — a=−3, f(−4)+f(1)=12−3=9 |
| 23 | KEEP — SAS 닮음을 판단할 삼각형 | EXEMPT — BC=9, AB:BD=BC:BA=3:2 → AC:AD=3:2, AD=8 |
| 24 | KEEP — EF와 중선 AD의 교점 | PLAN `q24-solution` — AP/AD=1/2, AG/AD=2/3, PG/AD=1/6; AP:PG:GD=3:1:2, GD=6이면 AP=9 |

## 내용 OPEN 및 보존

- **q13 양축 BLOCKED_CONTENT:** 원문, 정답, 해설, 기존 SVG 모두 이번 변경 대상이 아니다. 원문 조건을 임의로 재구성하거나 실제 도판과 모순되는 해설 plan을 만들지 않았다. 별도 JS 수리 담당이 도형·조건·선택지를 함께 재설계하고 재검산해야 한다.
- **q01 표현 검토:** 두 미지수의 일차방정식 일반형에서 a와 b가 동시에 0이 아니면 되며 양쪽 모두 0이 아니어야 한다는 해설 문구는 지나치게 강하다. 답 ③을 바꾸지는 않으나 후속 문장 QA가 필요하다.
- PLAN_ONLY 범위에서 신규 plan 4개(q14/q19/q20/q24)는 **해설 축만** 그린다. 문제 그림에 정답을 표시하는 plan은 없다. 기존 SVG, JS, 이미지 참조, 원본 및 별도 OPEN 항목은 유지한다.
