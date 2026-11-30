# 2020 금당중 중2 2학기 중간 유사 — P/S 독립 SVG 감사 (PLAN_ONLY)

- 기준: `main` `a7e99a647cc71b32d966eb78cfb7562ce573c79f` (#3994 병합). 현행 JS `archive/exams/similar/middle/m2/2mid/20_금당중_2학기_중간_중2_유사.js`, 24문항. 원본 JS·정답·해설·기존 레거시 `_plans`는 읽기 전용.
- `P KEEP`는 이미 연결된 문제 SVG를 유지한다. `P EXEMPT`는 문장과 조건만으로 충분하며 새 도판이 정답을 앞서 드러낼 수 있다. `S EXEMPT`는 기존 P 도판과 해설의 식·설명이 결정적 관계를 이미 전달하거나 단순 개념 판별이어서 해설 보조도판이 실질 정보를 더하지 않는다는 판단이다. `S PLAN`은 아래 공식 production JSON을 새로 제안한다. `BLOCKED_CONTENT`는 원본의 조건이 성립하지 않아 도판으로 정당화할 수 없는 별도 내용상 OPEN이다.
- 기존 P SVG 21개: JS 경로·파일 존재 및 XML 파싱, 루트 `role=img`, 비어 있지 않은 `<title>`·`<desc>`, `aria-labelledby`의 ID 참조를 각각 검사해 **21/21 구조 PASS**. q17의 문제 자체는 별도 CONTENT OPEN이므로 21/21 시각·수학적 완성으로 해석하지 않는다. 신규 SVG/PNG와 화면·픽셀 비교는 NOT_RUN.

| qid | 독립 수학 확인 | 문제 P축·개별 사유 | 해설 S축·개별 사유 |
| --- | --- | --- | --- |
| 01 | C=50°, A=B=65°, AC=BC=8. AB가 4라는 보기는 거짓 | KEEP — 외각·BC·각 B가 현행 SVG에 있음 | EXEMPT — 세 내각 합·이등변 결론을 원도판과 해설이 전달 |
| 02 | R=20°, 밑각의 연쇄 2x·3x·4x, STU=100° | KEEP — Q-S-U-R, P-T-R와 다섯 등변 표식 유지 | EXEMPT — 기존 P 도판에 모든 대응 선분·점 순서가 있고 해설은 각 연쇄를 명시 |
| 03 | 공통 PS, P 이등분각, S의 각 → ASA 합동 ③ | KEEP — 두 대응 삼각형과 이등분 관계가 보임 | EXEMPT — 조건·합동 기준이 텍스트와 P 도판에 동일 |
| 04 | DEF와 JKL의 빗변 9, 직각, F=L=55° → RHA ⑤ | KEEP — 네 직각삼각형·각·길이 표식 있음 | EXEMPT — 객관식 비교의 결정값이 발문·해설로 완결 |
| 05 | C=52°, ECD=26°, DEC=64° | KEEP — BC=DC, ED⊥AC, A=38° | EXEMPT — 원도판의 두 직각삼각형과 RHS 대응을 풀이에서 이미 지정 |
| 06 | O=(1,1), F=(1,0)인 검산 배치에서 OD⊥PQ·OE⊥QR·OF⊥PR, PF=FR=5 | KEEP — 외심·수직이등분선·F가 보임 | **PLAN `q06-solution.plan.json`** — 세 직각과 PR의 동등 분할을 별도 표시 |
| 07 | 24+38+28=90°, 세 외심 반지름 같음. 124°·132°·104° 중심각 배치로 재검산 | KEEP — OBC=24°, OCA=38°, 구할 각 x | **PLAN `q07-solution.plan.json`** — 같은 반지름과 ∠OAB=28°의 세 밑각 관계 |
| 08 | 90−23−34=33° | KEEP — 내심 I와 두 주어진 반각·구할 각 | EXEMPT — 세 반각의 합만으로 결론, P 도판에 세 선이 있음 |
| 09 | AOC=2×64=128° | KEEP — 외접원·O와 B의 64° | EXEMPT — 한 원주각·중심각 관계로 충분 |
| 10 | IBE=25°, BIC=90+70/2=125°, C=60°, 정답 ①·③ | KEEP — 세 수선발·CF=5·각 A,B | EXEMPT — P 도판이 모든 접점과 직각을 제시하고 해설이 선택지마다 판정 |
| 11 | A+B=116°, 외각 합 128+58=186° | KEEP — 내심·두 연장선과 C=64° | EXEMPT — 두 외각식이 기존 도판의 교차선과 풀이에서 각각 명시 |
| 12 | 둔각이등변삼각형의 외심은 외부. 예 A=(-3,0), B=(3,0), C=(0,2), O=(0,-5/4) | EXEMPT — 참·거짓 판단에 반례를 문제축에서 선공개하지 않음 | **PLAN `q12-solution.plan.json`** — 외부 외심의 정확한 반례 시각화 |
| 13 | 직각삼각형 5-12-13의 외접반지름=13/2=6.5 | KEEP — 세 변과 외접원 | EXEMPT — 빗변 중점 성질만 적용 |
| 14 | 5k+4k=180° → A=100°, D=B=80°, C=100° | KEEP — A=5k, D=4k | EXEMPT — 평행사변형 대각 성질과 비례배분 계산 충분 |
| 15 | B=D=75°, A=C=105°, AD=BC=8; AB=8은 필연 아님 | KEEP — 평행사변형과 B·BC | EXEMPT — 원도판과 선택지 판별이 충분 |
| 16 | OA=OC, 맞꼭지각, 엇각 → OAE≡OCF; AEO=FCO가 아니라 AEO=CFO | KEEP — O·E·F와 두 대각선 | EXEMPT — 기존 P 도판이 일치하는 대응각을 읽도록 지원 |
| 17 | **CONTENT OPEN:** APQC는 일반적인 중점 배치에서 단순 평행사변형이 아님. A=(0,0),B=(2,0),C=(2,2),D=(0,2),P=(0,1),Q=(2,1)이면 APQC의 PQ와 CA가 교차 | **BLOCKED_CONTENT** — SVG는 중점 배치를 나타내지만 발문 사각형의 주장과 불일치; 원본 보존 | **BLOCKED_CONTENT** — 답 ④와 해설의 ‘한 쌍 대변’ 적용을 그대로 시각 승인할 수 없음; 수정은 별도 범위 |
| 18 | 마름모 대각선 서로 수직이등분, 일반적으로 길이 같지 않음 ⑤ | KEEP — 마름모 두 대각선 | EXEMPT — 성질 비교에 새 요소 불필요 |
| 19 | EAF=52°, C=128°, B=52°, BAE=38° | KEEP — E·F의 두 직각과 52° | EXEMPT — 사각형 내각 합·직각삼각형의 계산이 명시됨 |
| 20 | BAE=45°, BEC=73° → EBA=EDA=28° | KEEP — AC 위 E와 BEC=73° | EXEMPT — ABE·ADE 합동과 외각은 기존 그림에서 따라갈 수 있음 |
| 21 | 8+15−17=6=2r → r=3, AF=AD=5, BE=BD=12 | KEEP — 8·15·17과 접점 D/E/F·내심 I | **PLAN `q21-solution.plan.json`** — 세 접선 길이 짝과 17=5+12 분할을 해설에 추가 |
| 22 | ㄴ: D=65°로 대각 2쌍 일치, ㄹ: 두 대각선 상호 이등분 | EXEMPT — 4개 선택지의 관계가 글과 수식으로 완결 | EXEMPT — 증명 요건을 설명으로 직접 서술 |
| 23 | PQ=SR, QR 공통, 직각 2개 → SAS → PR=SQ | KEEP — 직사각형과 두 대각선 | **PLAN `q23-solution.plan.json`** — SAS의 변·직각과 대응 대각선을 각각 표시 |
| 24 | 대각선 이등분→평행사변형; 길이까지 같음→직사각형; 수직→마름모; 둘 다→정사각형 | EXEMPT — 네 판별 정의를 이미 모두 제공 | EXEMPT — 종류 식별의 언어·수식 설명으로 완결 |

## 제작·검증 및 미해결

- 24개 P축 = KEEP 20 + EXEMPT 3 + BLOCKED_CONTENT 1. 24개 S축 = PLAN 5 + EXEMPT 18 + BLOCKED_CONTENT 1. 기존 SVG 자산·JS·레거시 계획 변경 0.
- 신규 5개는 `construction-spike-v1`의 `PLANE_FIGURE_v1`, `planeMarks` 표식이다. `sourceQuote`는 현행 JS의 연속 발췌 12~40자, 모든 `sourceConditions[*].mappedTo`는 실제 필드 경로, `newVisualInformation`은 캡션만이 아니라 점·선·직각·같은 길이·라벨에 해당한다. 단, 이는 렌더된 픽셀 검수 완료가 아니다.
- **q17 OPEN:** 발문·보기·정답·해설/JS 수정은 이번 권한 밖. 다음 내용 수리자는 사각형 꼭짓점 순서·단순성·판정 선택지를 한 세트로 독립 재검산할 것. 이를 엔진 미지원으로 돌리지 않는다.
- `ENGINE_CAPABILITY_PENDING`: 이번 신규 5개에서 확인된 건 0. 렌더·SVG/PNG 제작·이미지 연결·브라우저·모바일·A4·인쇄·배포 검증: **NOT_RUN**.
