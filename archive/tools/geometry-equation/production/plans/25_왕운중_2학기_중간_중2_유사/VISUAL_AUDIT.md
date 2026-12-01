# 2025 왕운중 중2 2학기 중간 유사 — 발문 P / 해설 S 전수 SVG PLAN_ONLY 감사 (2026-12-01, 원격 Draft)

## 2026-12-01 후속 — q04 P/S production plan 작성 (공식 검사 대기)

- 기존 Draft #4032에 `q04-problem.plan.json` 및 `q04-solution.plan.json` **2개 신규 추가**. 제작 커밋 `58d687dc07045dcce603f105b986881b6a7ac5db` / `c8388175f2fcb3ad94e6827a098bb7d05153a52e`. 원격 blob SHA P `da9f93ec5a909535361d36bd181769f8d6ad0485`, S `4f91b7927fbedac856a101a0efc13f1af2849153`; 신규 두 파일의 재조회 **2/2 exact**.
- 전체 PLAN_REVIEW 31축 중 **2축 plan 작성**, **29축 남음**(연향 14·왕운 15). q22-S의 A–P–Q–C 순서 계약과 기존 원본 SVG·JS는 손대지 않음. 아래 "신규 공식 JSON 0"·"미작성 17축"은 최초 감사 당시의 기록이다.
- 현행 AUTHOR_GUIDE §3-40의 `multi-curve-figure-v1`: 두 직선 `y=x+8`·`y=-3x-4`, 세 번째 경계 `x=0`, 구간 `[-3,0]`의 면적 영역. S에서만 (0,8), (0,-4), (-3,5)와 `S=18` 표기. P에는 정답/파생 좌표를 쓰지 않음.
- 원문 연속 `sourceQuote` **11/11**(P 4, S 7, 각 12~40자), 실제 `mappedTo` **12/12**(P 4, S 8), `newVisualInformation` **2개씩**, 표시 좌표의 두 직선 소속·밑변 12·높이 3·넓이 18 독립 정적 검산 **PASS**. 이는 현행 엔진/화면의 PASS가 아님.
- 현행 공식 shallow/full lint·관련 비렌더 Node 테스트·실제 DRAWN_FEATURE_PARITY·정규 `git diff --check` / `git diff --cached --check`: **ENV_BLOCKED / NOT_RUN**. 발견한 읽기 전용 로컬 Git 체크아웃은 원격 최신 main 객체와 현행 엔진 파일이 없고, 여유 공간이 약 17GB이다. 이전에 거절·취소된 체크아웃 복원은 재시도·우회하지 않음. **Draft 유지/병합 금지**. #956 EVIDENCE_DEBT, #4035 q12-P ENGINE_CAPABILITY_PENDING, 타 Draft/OPEN/WIP 보호.

- 원문 `archive/exams/similar/middle/m2/2mid/25_왕운중_2학기_중간_중2_유사.js` Git blob `add26febab59952fe5fc644271eac1611ece5cfc`; 기준 `main 223171f72fed7217184844ea2d9db32b8683dc0e`; 실제 `AUTHOR_GUIDE.md` Git blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`.
- 문항 **q01–q25 25개·50 P/S축**, 연속 qid, 전 문항 `standardCourse=중2` / `curriculum=2015`, 정답·해설 누락 0, inline `<img>` 0. 원문 JS·기존 SVG·레거시 _plans 불변.
- 기존 P SVG **19/19** 원격 실재. 루트 `<svg>`, `role="img"`, `aria-labelledby`, `<title>`, `<desc>`, ID 및 닫는 `</svg>` **문자열 검사 통과**; XML 독립 파싱·실제 마크의 기하학적 진실·DRAWN_FEATURE_PARITY = **NOT_RUN**. 해설 S SVG 참조 0.
- JS 인접 `.../25_왕운중_2학기_중간_중2_유사_plans/`의 **레거시 P plan 19건**은 정본이 아님. 정확한 공식 `archive/tools/geometry-equation/production/plans/25_왕운중_2학기_중간_중2_유사/` 폴더는 최신 main에서 404. 이 Draft 신규 공식 JSON **0건**.
- **KEEP 19 / EXEMPT 14 / PLAN_REVIEW 17**. KEEP는 기존 정적 P SVG **보존 판정**이지 실제 feature parity 검증 완료가 아님. REVIEW는 명세 단계이며 production plan이나 PASS가 아님.
- **q22 도형-텍스트 결합 증거**: 실제 P SVG `q22-problem.svg`의 네 점 원시 속성은 동일 y=210에 `A.x=53.214285714 < P.x=185.803571429 < Q.x=274.196428571 < C.x=406.785714286`. 이 원본의 **A-P-Q-C 순서**에서 해설 58°가 성립한다. 별도 좌표 반례 `A=(-2,0),C=(2,0),B=(t,1),D=(-t,-1),P=(t,0),Q=(-t,0),t=tan(32°)/2`는 P/Q 역순에서 같은 ∠PBQ=32°인데 결과가 **122°**임을 보여 준다. 따라서 q22의 순서는 장식이 아니라 *필수 의미적 도형 조건*: S 공식 plan과 후속 패리티에서 강제해야 한다. 이것은 q22의 **한 가지 정적 점 순서 검사**이며 전체 `DRAWN_FEATURE_PARITY` PASS가 아니다.

## 전 문항 P/S 판정·수학 독립 대조

| qid | 발문 P축 판단/표식 | 해설 S축 판단/검산 |
| --- | --- | --- |
| q01 | KEEP — 두 점 (−3,0),(0,9)를 지나는 직선 원본 좌표 그래프 | EXEMPT — 기울기 9/3=3, y=3x+4와 평행(①) |
| q02 | EXEMPT — 기울기와 y절편의 부호를 텍스트만으로 판별 | EXEMPT — y=x/a+b/a, 기울기>0 ⇒ a>0, 음의 절편 ⇒ b<0(③) |
| q03 | EXEMPT — 한 점과 x축 평행 조건만의 일차식 | EXEMPT — 모든 점 y=−2, 보기 ② |
| q04 | PLAN_REVIEW — y축과 두 직선으로 둘러싸인 삼각형의 영역이 중심 | PLAN_REVIEW — (0,8),(0,−4),(−3,5), 밑변12·높이3 ⇒ 넓이18(⑤); 교점/면적 |
| q05 | KEEP — 연립방정식 두 직선의 교점 원본 그래프 | EXEMPT — 3x−y=7, x+y=5 ⇒ (3,2)(④) |
| q06 | EXEMPT — 두 기울기와 수직 이동량의 대수식 | PLAN_REVIEW — 기울기 같아 a=6, y절편 −2/5→2 ⇒ y방향 +12/5 이동(②); 평행/겹침 |
| q07 | KEEP — D∈AB와 각 DBC=BCD=30° 원본 도형 | PLAN_REVIEW — DB=DC=11, 외각 ADC=60°, △ADC 정삼각형 ⇒ AC=11(③); 등각·등변 |
| q08 | KEEP — 직각이등변 ABC·l·수선발 D,E 원본 | PLAN_REVIEW — △ABD≡△CAE(RHA), AD=CE=7, AE=BD=9 ⇒ DE=16(⑤); 두 직각·각 대응 |
| q09 | PLAN_REVIEW — RHA 증명의 두 직각삼각형 ABC/DEF를 뒤집어 한 변에 겹치는 중간 도식이 없음 | PLAN_REVIEW — C와 F 겹침, B-C-E 일직선, AB=AE ⇒ 두 예각 B,E 같음, RHA 합동(①); 합성 패널 필요 |
| q10 | KEEP — 외심 O와 ∠OBC=28°, ∠ACO=47° 원본 | PLAN_REVIEW — OC=OB=OA ⇒ ∠BCO=28, ∠OAC=47, ∠BAO=∠ABO=x, 2(x+75)=180 ⇒ x=15(④) |
| q11 | KEEP — 외심 O·AB=11·△OAB 둘레25 원본 | EXEMPT — 2R+11=25 ⇒ R=7, 외접원 넓이49π(⑤) |
| q12 | KEEP — 6–8–10 직각 ABC와 내심 I 원본 | PLAN_REVIEW — ABC 넓이24, 반둘레12 ⇒ 내접반지름2, △IAB 넓이10(③); 수선발/반지름 |
| q13 | KEEP — 두 각 접기와 내심 I·수선발 D 원본 | EXEMPT — I는 내심: BI가 B 이등분, ID=내접 반지름; ㄴ·ㄹ만 참(①) |
| q14 | KEEP — 평행사변형 대변 x·이웃각 y 원본 | EXEMPT — x=CD=12, y=180−118=62 ⇒ x+y=74(②) |
| q15 | KEEP — 평행사변형 대각선 O와 둘레33 원본 | EXEMPT — AB=12, AO+BO=33−12=21 ⇒ AC+BD=42(⑤) |
| q16 | KEEP — 평행사변형 AC 대각선과 ①~⑤ 대응항 원본 | PLAN_REVIEW — AB∥DC, AD∥BC, AC 공통 ⇒ △ABC≡△CDA(ASA); ④에 필요한 식은 BAC+CAD |
| q17 | KEEP — 넓이40 평행사변형·O·E,F 선분 원본 | PLAN_REVIEW — 네 작은 삼각형 각각10, △AOE≡△COF, FCDE=20; ③의 AOB=FOB는 일반적으로 거짓 |
| q18 | KEEP — A각 이등분선 AF 연장 E와 x=FC,y=DE 원본 | PLAN_REVIEW — BF=AB=10, DE=AD=BC=10+x, x+y=26 ⇒ x=8(⑤); 엇각/등변 |
| q19 | KEEP — 직사각형 대각선 O 및 ㄱ~ㅂ 판별 원본 | EXEMPT — AO=BO=CO=DO, AC=BD로 ㄴ·ㄷ·ㄹ만 참(④) |
| q20 | EXEMPT — 마름모 판별 조건의 텍스트 ①~⑤ | EXEMPT — 두 쌍 대각 동등+대각선 수직 또는 네 변 동등 ⇒ ①·② |
| q21 | KEEP — 마름모 ABCD와 정사각형 EFGH 2도형 원본 | PLAN_REVIEW — BOC=90, x=180−90−54=36; E O′=FH/2=7 ⇒ 합43(①); 2패널 표식 |
| q22 | KEEP — P,Q 수선발·각PBQ32°·A-P-Q-C 순서 원본 | PLAN_REVIEW — P SVG 실측 x좌표 A53.214<P185.804<Q274.196<C406.786 (같은 y210); 이 순서에서 BQP=58, BQC=122 ⇒ 합58(②). 역순이면122이므로 점 순서 유지 필수 |
| q23 | KEEP — 직선 l,m의 각 두 점·좌표평면 원본 | PLAN_REVIEW — l: y=x/2+2, m: y=3x−2 ⇒ 교점 (8/5,14/5); 두 기울기/교점 표시 |
| q24 | KEEP — BC 중점 M·AB,AC 수선발 D,E 원본 | PLAN_REVIEW — △BDM≡△CEM(RHS), BD=CE=4.7, AB=AD+BD=7.3+4.7=12; 두 직각·등변 |
| q25 | KEEP — AD∥BC·AD=BC 사각형 원본 | PLAN_REVIEW — 대각선 AC: ∠DAC=∠BCA, AD=BC, AC 공통 ⇒ △DAC≡△BCA(SAS), AB∥DC |

## PLAN_REVIEW 17축: 계약 기반 sourceQuote·mappedTo·newVisualInformation 작업 명세 (미작성)

실제 `AUTHOR_GUIDE.md`의 **3-8 `PLANE_FIGURE_v1` / `planeMarks`, 좌표 작도 `SOURCE_COORDINATE_AXES_v1`, 필요시 3-16 `composite-panels-v1`** 및 상단의 P/S 별도 plan·색칠 제한 계약을 대조했다. 각 `sourceQuote`는 이 qid 발문(`content`, P) 또는 해설(`solution`, S)에 실제 들어 있는 **12~40자 연속 원문 인용**이다. 아래 `mappedTo`는 **실제 plan 속성이 아니라 후보 도착 필드**다. 실 JSON 작성 시 각 조건마다 실제 존재하는 렌더 필드로 `sourceConditions[].mappedTo`를 확정해야 한다. `newVisualInformation`도 본 표는 원문 증거에 기댄 *허용 범위*이지 검증된 plan 배열이 아니다.

| 축 | sourceQuote 정확 문자열 | mappedTo 후보 | newVisualInformation 허용 범위 | 실제 그려야 할 점·선·표식/검산 |
| --- | --- | --- | --- | --- |
| q04-P | `두 일차방정식 $x - y + 8 = 0$,` | `mathPlan.nodes` | 없음: 주어진 조건만 표시 | y축과 두 직선으로 둘러싸인 삼각형의 영역이 중심 |
| q04-S | `두 일차방정식을 $y$에 대하여 정리하면 $y = x + 8$,` | `planeMarks.regions` | (0,8),(0,−4),(−3,5), 밑변12·높이3 ⇒ 넓이18(⑤); 교점/면적 (해설에서만) | (0,8),(0,−4),(−3,5), 밑변12·높이3 ⇒ 넓이18(⑤); 교점/면적 |
| q06-S | `두 식을 $y$에 대하여 정리하면` | `panels` | 기울기 같아 a=6, y절편 −2/5→2 ⇒ y방향 +12/5 이동(②); 평행/겹침 (해설에서만) | 기울기 같아 a=6, y절편 −2/5→2 ⇒ y방향 +12/5 이동(②); 평행/겹침 |
| q07-S | `$\triangle BDC$에서` | `planeMarks.angles` | DB=DC=11, 외각 ADC=60°, △ADC 정삼각형 ⇒ AC=11(③); 등각·등변 (해설에서만) | DB=DC=11, 외각 ADC=60°, △ADC 정삼각형 ⇒ AC=11(③); 등각·등변 |
| q08-S | `$\angle ADB = \angle CEA = 90^\circ$,` | `planeMarks.rightAngles` | △ABD≡△CAE(RHA), AD=CE=7, AE=BD=9 ⇒ DE=16(⑤); 두 직각·각 대응 (해설에서만) | △ABD≡△CAE(RHA), AD=CE=7, AE=BD=9 ⇒ DE=16(⑤); 두 직각·각 대응 |
| q09-P | `두 직각삼각형 $ABC$와` | `panels` | 없음: 주어진 조건만 표시 | RHA 증명의 두 직각삼각형 ABC/DEF를 뒤집어 한 변에 겹치는 중간 도식이 없음 |
| q09-S | `㉠ $\angle C = \angle F = 90^\circ$ (직각),` | `planeMarks.angles` | C와 F 겹침, B-C-E 일직선, AB=AE ⇒ 두 예각 B,E 같음, RHA 합동(①); 합성 패널 필요 (해설에서만) | C와 F 겹침, B-C-E 일직선, AB=AE ⇒ 두 예각 B,E 같음, RHA 합동(①); 합성 패널 필요 |
| q10-S | `점 $O$는 외심이므로` | `planeMarks.angles` | OC=OB=OA ⇒ ∠BCO=28, ∠OAC=47, ∠BAO=∠ABO=x, 2(x+75)=180 ⇒ x=15(④) (해설에서만) | OC=OB=OA ⇒ ∠BCO=28, ∠OAC=47, ∠BAO=∠ABO=x, 2(x+75)=180 ⇒ x=15(④) |
| q12-S | `내접원의 반지름의 길이를 $r\text{ cm}$라 하면` | `planeMarks.rightAngles` | ABC 넓이24, 반둘레12 ⇒ 내접반지름2, △IAB 넓이10(③); 수선발/반지름 (해설에서만) | ABC 넓이24, 반둘레12 ⇒ 내접반지름2, △IAB 넓이10(③); 수선발/반지름 |
| q16-S | `① $\overline{AB} \parallel \overlin` | `planeMarks.parallels` | AB∥DC, AD∥BC, AC 공통 ⇒ △ABC≡△CDA(ASA); ④에 필요한 식은 BAC+CAD (해설에서만) | AB∥DC, AD∥BC, AC 공통 ⇒ △ABC≡△CDA(ASA); ④에 필요한 식은 BAC+CAD |
| q17-S | `평행사변형의 두 대각선은 넓이를 $4$등분하므로` | `planeMarks.regions` | 네 작은 삼각형 각각10, △AOE≡△COF, FCDE=20; ③의 AOB=FOB는 일반적으로 거짓 (해설에서만) | 네 작은 삼각형 각각10, △AOE≡△COF, FCDE=20; ③의 AOB=FOB는 일반적으로 거짓 |
| q18-S | `$\overline{AD} \parallel \overline{` | `planeMarks.parallels` | BF=AB=10, DE=AD=BC=10+x, x+y=26 ⇒ x=8(⑤); 엇각/등변 (해설에서만) | BF=AB=10, DE=AD=BC=10+x, x+y=26 ⇒ x=8(⑤); 엇각/등변 |
| q21-S | `마름모의 두 대각선은 서로 수직이므로` | `panels` | BOC=90, x=180−90−54=36; E O′=FH/2=7 ⇒ 합43(①); 2패널 표식 (해설에서만) | BOC=90, x=180−90−54=36; E O′=FH/2=7 ⇒ 합43(①); 2패널 표식 |
| q22-S | `$\overline{BP} \perp \overline{AC}$이므로` | `planeMarks.angles` | P SVG 실측 x좌표 A53.214<P185.804<Q274.196<C406.786 (같은 y210); 이 순서에서 BQP=58, BQC=122 ⇒ 합58(②). 역순이면122이므로 점 순서 유지 필수 (해설에서만) | P SVG 실측 x좌표 A53.214<P185.804<Q274.196<C406.786 (같은 y210); 이 순서에서 BQP=58, BQC=122 ⇒ 합58(②). 역순이면122이므로 점 순서 유지 필수 |
| q23-S | `직선 $l$의 기울기는` | `mathPlan.nodes` | l: y=x/2+2, m: y=3x−2 ⇒ 교점 (8/5,14/5); 두 기울기/교점 표시 (해설에서만) | l: y=x/2+2, m: y=3x−2 ⇒ 교점 (8/5,14/5); 두 기울기/교점 표시 |
| q24-S | `직각삼각형 $BDM$과 직각삼각형 $CEM$에서` | `planeMarks.rightAngles` | △BDM≡△CEM(RHS), BD=CE=4.7, AB=AD+BD=7.3+4.7=12; 두 직각·등변 (해설에서만) | △BDM≡△CEM(RHS), BD=CE=4.7, AB=AD+BD=7.3+4.7=12; 두 직각·등변 |
| q25-S | `대각선 $AC$를 그으면 $\triangle DAC$와` | `planeMarks.parallels` | 대각선 AC: ∠DAC=∠BCA, AD=BC, AC 공통 ⇒ △DAC≡△BCA(SAS), AB∥DC (해설에서만) | 대각선 AC: ∠DAC=∠BCA, AD=BC, AC 공통 ⇒ △DAC≡△BCA(SAS), AB∥DC |

- 필수 미작성 **17축**, `qNN-problem.plan.json` / `qNN-solution.plan.json` 실제 추가 **0**. 앞으로 `caption`, `accessibilityDescription`, `mathPlan.nodes`, `displaySegments`, `planeMarks.angles/equalLengths/rightAngles/parallels/regions`, 패널의 수·순서, `sourceConditions`, `sourceQuote`, `newVisualInformation`을 공식 정본 문법으로 작성하여 검증해야 한다.
- P축은 정답·풀이 파생점/좌표/각도를 노출하지 않고 원문에 주어진 조건만 시각화한다. S축에서만 수선발·닮음/합동 대응·추가 길이/각을 표시한다. 넓이 또는 겹침에서 실제로 필요한 경우만 면 색을 사용하고 무조건 색을 깔지 않는다.
- `ENGINE_CAPABILITY_PENDING` 확정 사례 **0**. 엔진 자체를 실행하지 않아 지원 여부는 `NOT_DETERMINED`; 추측한 오류 코드를 작성하지 않는다. 향후 미지원이 **실제 공식 lint/계약**으로 확인되면 축, 요구 기능, 재현 조건, 실제 오류 코드와 함께 명세한다.
- 전 25문항의 계산·도형 관계를 원문과 별도로 대조했고 전체 배치의 핵심 산술식 36개는 별도 JS 계산에서 **36/36 참**이다. 이는 공식 비렌더 테스트나 독립 geometry observer가 아님.

## 충돌·미실행·보존

- 조사 시점 열린 PR **196건**. 195개 PR 변경 경로 **4,067개**에서 두 정확 stem의 충돌 0. **#956 파일 목록 422 `diff_not_available` → `EVIDENCE_DEBT`**: Git compare의 133개 파일과 REST 앞 100개 파일에 후보 stem 없음, 그러나 뒤 페이지는 422이므로 변경경로 196/196 전수 확인으로 계산하지 않음.
- 작업환경 `git status` → `not a git repository`. 거절된 부분 체크아웃 복원 재시도·우회 없음. 공식 **shallow/full lint, Node 비렌더, 독립 XML parser/기하 observer, DRAWN_FEATURE_PARITY, 완전 정적 feature parity, `git diff --check` 및 `git diff --cached --check` = `ENV_BLOCKED / NOT_RUN`**. 원격 API blob/readback은 별도 검증.
- 엔진 수정, 렌더/복구, SVG/PNG 생성, JS 이미지 연결, 학생 화면·인쇄·배포 검증 = **NOT_RUN**. 기존 Draft #3964, #4014(q03-S 축 배율 OPEN), #4017(왕운 q15 P/S OPEN), #4020, #4023(매산 q10 CONTENT_WORDING_OPEN), #4029(왕운 q13 CONTENT_WORDING_OPEN), 타 작업 보존.
- 이 파일은 진입 가능한 계획 명세 및 감사 근거이며 **병합 적격성이나 원격 학생 출고 증명 아님**. 필수 plan·lint·parity·diff 검사 후에만 PR 정상화 및 병합 검토.

## 후속 실제 제작·정적 검토 (2026-12-01, 본 Draft에서 이어짐)

- 기존 q04-P/S plan 2개 유지, 신규 q06-S(동일 기울기 6/5의 두 직선과 y절편 이동) 및 q23-S(직선 l,m의 교점) **2개 추가**. 이 시험지 PLAN_REVIEW 17축 중 작성 4, **잔여 13축**.
- 현행 JS `add26febab59952fe5fc644271eac1611ece5cfc` 원문 인용·필드 매핑 정적 확인. q06-S는 절편 -2/5→2의 이동량 12/5와 두 기울기 6/5 일치, q23-S는 l:y=x/2+2, m:y=3x−2의 교점 (8/5,14/5)를 별도 산술 검산.
- 기존 q22 A–P–Q–C 순서는 변함없이 보존. 공식 shallow/full lint·비렌더 테스트·출력 패리티·로컬 정규 Git diff는 **ENV_BLOCKED / NOT_RUN**(허용된 현행 Git checkout/의존성 없음). Draft·미병합 유지, 기존 거절·취소된 접근 재시도·우회 없음.

### 후속 도형 2축 추가 (2026-12-01)

- q07-S: `POLAR_POINT`로 ∠ADC=60°가 되게 삼각형 ADC를 만들고 BD=DC=AC=11, B·C각 30°를 독립 좌표 검산. q08-S: A(0,0), B(-7,9), C(9,7)의 직각이등변 삼각형에서 직선 l에 수선발 D(-7,0), E(9,0)를 작도하여 BD=9, CE=7, AD=7, AE=9, DE=16을 검산. 두 문항 모두 공식 `construction-spike-v1` production JSON 작성.
- 이 시험지 작성 **6/17축**, 잔여 **11축**. 기존 q22 A–P–Q–C 원본 점 순서 보존. 현행 lint·비렌더·출력 패리티·정규 Git diff는 `ENV_BLOCKED / NOT_RUN`. Draft 유지.

## 2026-12-01 후속 — 잔여 11축 공식 JSON 작성 (정적 검증, 공식 검사 대기)

- 이번 후속 제작: `q09-P/S`, `q10-S`, `q12-S`, `q16-S`, `q17-S`, `q18-S`, `q21-S`, `q22-S`, `q24-S`, `q25-S` **11개**. 이전 작성 6개를 유지하여 왕운중 PLAN_REVIEW **17/17축 JSON 작성, 잔여 0**.
- q09는 직각삼각형 원본 조건과 뒤집어 포갠 관계를 두 패널로 구분, q21은 마름모 각 36°와 정사각형 길이 7을 두 패널로 분리. q22는 기하 노드에서 P/Q 수선발을 계산하고 반드시 **A.x < P.x < Q.x < C.x**를 유지: ∠PBQ=32°, ∠BQP=58°, ∠BQC=122°를 별도 수학 검산. 이 제한된 정적 검사만 수행했고 전체 DRAWN_FEATURE_PARITY를 PASS로 바꾸지 않았다.
- 이번 신규 11개 JSON 파싱·정적 참조 검사 및 점 기하로 재계산한 각·직각·등변·평행·길이/영역 **오류 0**. 현행 원문 `add26febab59952fe5fc644271eac1611ece5cfc`, 실 AUTHOR_GUIDE·sourceQuote·mappedTo 대조는 이번 21축 묶음에서 실행했다.
- 공식 shallow/full plan-lint, 비렌더 테스트, Git diff --check/--cached --check, DRAWN_FEATURE_PARITY: **ENV_BLOCKED / NOT_RUN**. 현행 엔진·의존성 checkout 부재, 여유 17GB(<20GB 지침), 이전 거절·취소된 clone/복원 미재시도. #956 EVIDENCE_DEBT, #4035 q12-P ENGINE_CAPABILITY_PENDING 및 다른 Draft/OPEN/WIP 보존. Draft 유지/병합 보류.
