# 2025 연향중 중2 2학기 중간 유사 — 발문 P / 해설 S 전수 SVG PLAN_ONLY 감사 (2026-12-01, 원격 Draft)

- 원문 `archive/exams/similar/middle/m2/2mid/25_연향중_2학기_중간_중2_유사.js` Git blob `fce22a796f9fcf5d48cd22822062cad3d7576525`; 기준 `main 223171f72fed7217184844ea2d9db32b8683dc0e`; 실제 `AUTHOR_GUIDE.md` Git blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`.
- 문항 **q01–q23 23개·46 P/S축**, 연속 qid, 전 문항 `standardCourse=중2` / `curriculum=2015`, 정답·해설 누락 0, inline `<img>` 0. 원문 JS·기존 SVG·레거시 _plans 불변.
- 기존 P SVG **15/15** 원격 실재. 루트 `<svg>`, `role="img"`, `aria-labelledby`, `<title>`, `<desc>`, ID 및 닫는 `</svg>` **문자열 검사 통과**; XML 독립 파싱·실제 마크의 기하학적 진실·DRAWN_FEATURE_PARITY = **NOT_RUN**. 해설 S SVG 참조 0.
- JS 인접 `.../25_연향중_2학기_중간_중2_유사_plans/`의 **레거시 P plan 15건**은 정본이 아님. 정확한 공식 `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중2_유사/` 폴더는 최신 main에서 404. 이 Draft 신규 공식 JSON **0건**.
- **KEEP 15 / EXEMPT 17 / PLAN_REVIEW 14**. KEEP는 기존 정적 P SVG **보존 판정**이지 실제 feature parity 검증 완료가 아님. REVIEW는 명세 단계이며 production plan이나 PASS가 아님.

## 전 문항 P/S 판정·수학 독립 대조

| qid | 발문 P축 판단/표식 | 해설 S축 판단/검산 |
| --- | --- | --- |
| q01 | EXEMPT — 보기 ①~⑤가 직선의 위치를 문장으로 기술하며 별도 그림이 필요하지 않음 | EXEMPT — x=−3은 (−3,0)을 지나는 y축 평행선, 보기 ② |
| q02 | EXEMPT — 평행사변형 충분조건을 문장으로만 판별 | EXEMPT — 이웃각 보각 한 쌍은 대변 한 쌍 평행만 보장 → ④ |
| q03 | EXEMPT — 두 직선에 교점 대입하는 순수 연립 계산 | EXEMPT — b=−1, a=4 ⇒ a−b=5(①) |
| q04 | EXEMPT — 기울기·절편으로 무해 조건 판별 | EXEMPT — y=−ax−2 및 y=3x−5/2 ⇒ a=−3, 절편 다름(⑤) |
| q05 | EXEMPT — 사분면 부호를 기울기·절편의 대수식으로 판별 | EXEMPT — −1/a>0, b/a<0 ⇒ 제2사분면 미통과(③) |
| q06 | PLAN_REVIEW — x=0과 두 직선이 만드는 삼각형의 영역·세 교점이 발문의 핵심 | PLAN_REVIEW — (0,6),(0,−6),(4,2), 밑변12·높이4 ⇒ 넓이24(④); 세 점/축·영역 표시 |
| q07 | KEEP — 각의 이등분선 P와 수선발 A,B·RHA 증명 원본 P SVG | PLAN_REVIEW — ∠POA=∠POB, OP 공통, ∠OAP=∠OBP=90° ⇒ RHA이지 RHS 아님(②); 직각·대응각 표식 |
| q08 | KEEP — 외심 O와 BC·AC 수선발 D,E 원본 P SVG | EXEMPT — OA=OB=OC 및 O는 AB 수직이등분선 위 ⇒ ①,⑤ |
| q09 | KEEP — 예각 ABC의 외심 O·내심 I 원본 P SVG | PLAN_REVIEW — 125=90+x/2 ⇒ x=70; ∠BOC=2x=140 ⇒ 합210(③); 중심각/내심각 분리 |
| q10 | KEEP — 중심각 AOB·BOC·COA의 비를 가진 외심 도형 | EXEMPT — ∠AOB=360×3/12=90, ∠ACB=45(①) |
| q11 | KEEP — ABC의 내접원과 접점 D,E,F 원본 P SVG | PLAN_REVIEW — AF=AD=5, BE=BD=6, CE=CF=x ⇒ 2(11+x)=28 ⇒ FC=3(⑤); 쌍별 접선 동등 |
| q12 | PLAN_REVIEW — 직각 C·A 이등분선의 교점 D까지만 P로 표현; 풀이 수선발 H는 S 전용 | PLAN_REVIEW — △ACD≡△AHD(RHA), DH=CD=5, △ABD 넓이=20×5/2=50(③); H는 S만 |
| q13 | KEEP — 마름모 ABCD·대각선 교점 O 원본 P SVG | EXEMPT — 마름모 ∠A와 이웃 ∠D는 일반적으로 다르므로 BAC=BDC 아님(④) |
| q14 | KEEP — D각 이등분선 DE와 AE⊥DE를 가진 평행사변형 | PLAN_REVIEW — ∠D=180−116=64, ∠ADE=32, ∠DAE=180−90−32=58(③); 직각·호 표시 |
| q15 | KEEP — 평행사변형의 직사각형·마름모·정사각형 판별 도식 | EXEMPT — 마름모 대각선의 직교는 자동 조건, 정사각형을 보장하지 않음(⑤) |
| q16 | KEEP — 직사각형 접기 EF·C→A·D→G를 가진 P SVG | PLAN_REVIEW — ∠AEC=112, ∠AEF=56, ∠EFD=124, 접힘으로 ∠GFE=124(④); 접기 대응 각 |
| q17 | KEEP — 삼각형 ABC 및 P의 BC 위 2:3 분할 도형 | EXEMPT — 같은 높이 ⇒ △ABP=65×2/5=26(①) |
| q18 | KEEP — 직각이등변 ABC·직선 l·수선발 D,E 도형 | PLAN_REVIEW — △ADB≡△CEA(RHA), AD=EC=9, AE=DB=5 ⇒ DE=14, 사다리꼴 넓이98; ③ 일반적으로 거짓 |
| q19 | KEEP — 6–8–10 직각삼각형과 외·내심 O,I 도형 | EXEMPT — 외접 반지름5, 내접 반지름24/12=2 ⇒ 둘레 합 14π(②) |
| q20 | KEEP — 마름모 E∈AB,F∈BD,E-F-C 일직선 도형 | PLAN_REVIEW — BE=BF=11 ⇒ ∠BEF=∠EFB, 평행·맞꼭지각으로 DF=DC=15 ⇒ BD=26(⑤) |
| q21 | EXEMPT — 세 직선의 방정식만 제공, 발문 시각화 필수 아님 | PLAN_REVIEW — 삼각형 미형성은 평행 2가지 a=1,−2 및 한 점 교차 a=−4/3; 합 −7/3; 경우별 그래프 구분 |
| q22 | KEEP — 이등변 ABC·C 이등분선 CD 원본 도형 | PLAN_REVIEW — 밑각 B=C=(180−64)/2=58, BCD=29, BDC=180−58−29=93; 이등분 표시 |
| q23 | KEEP — 정사각형 대각선 O·E∈OA 원본 도형 | PLAN_REVIEW — OD=OC=8, BOE=90, EBO=180−90−62=28, ABO=45 ⇒ y=17; 대각선 등분·직각 |

## PLAN_REVIEW 14축: 계약 기반 sourceQuote·mappedTo·newVisualInformation 작업 명세 (미작성)

실제 `AUTHOR_GUIDE.md`의 **3-8 `PLANE_FIGURE_v1` / `planeMarks`, 좌표 작도 `SOURCE_COORDINATE_AXES_v1`, 필요시 3-16 `composite-panels-v1`** 및 상단의 P/S 별도 plan·색칠 제한 계약을 대조했다. 각 `sourceQuote`는 이 qid 발문(`content`, P) 또는 해설(`solution`, S)에 실제 들어 있는 **12~40자 연속 원문 인용**이다. 아래 `mappedTo`는 **실제 plan 속성이 아니라 후보 도착 필드**다. 실 JSON 작성 시 각 조건마다 실제 존재하는 렌더 필드로 `sourceConditions[].mappedTo`를 확정해야 한다. `newVisualInformation`도 본 표는 원문 증거에 기댄 *허용 범위*이지 검증된 plan 배열이 아니다.

| 축 | sourceQuote 정확 문자열 | mappedTo 후보 | newVisualInformation 허용 범위 | 실제 그려야 할 점·선·표식/검산 |
| --- | --- | --- | --- | --- |
| q06-P | `세 직선 $x = 0$, $x + y - 6 = 0$,` | `mathPlan.nodes` | 없음: 주어진 조건만 표시 | x=0과 두 직선이 만드는 삼각형의 영역·세 교점이 발문의 핵심 |
| q06-S | `$x = 0$을 두 직선에 대입하면 $y$절편은 각각 $(0, 6)$,` | `planeMarks.regions` | (0,6),(0,−6),(4,2), 밑변12·높이4 ⇒ 넓이24(④); 세 점/축·영역 표시 (해설에서만) | (0,6),(0,−6),(4,2), 밑변12·높이4 ⇒ 넓이24(④); 세 점/축·영역 표시 |
| q07-S | `$\angle POA = \angle POB$, 빗변` | `planeMarks.rightAngles` | ∠POA=∠POB, OP 공통, ∠OAP=∠OBP=90° ⇒ RHA이지 RHS 아님(②); 직각·대응각 표식 (해설에서만) | ∠POA=∠POB, OP 공통, ∠OAP=∠OBP=90° ⇒ RHA이지 RHS 아님(②); 직각·대응각 표식 |
| q09-S | `점 $I$는 내심이므로` | `planeMarks.angles` | 125=90+x/2 ⇒ x=70; ∠BOC=2x=140 ⇒ 합210(③); 중심각/내심각 분리 (해설에서만) | 125=90+x/2 ⇒ x=70; ∠BOC=2x=140 ⇒ 합210(③); 중심각/내심각 분리 |
| q11-S | `$\overline{FC} = x\text{ cm}$라 하면 원 밖의` | `planeMarks.equalLengths` | AF=AD=5, BE=BD=6, CE=CF=x ⇒ 2(11+x)=28 ⇒ FC=3(⑤); 쌍별 접선 동등 (해설에서만) | AF=AD=5, BE=BD=6, CE=CF=x ⇒ 2(11+x)=28 ⇒ FC=3(⑤); 쌍별 접선 동등 |
| q12-P | `$\angle C = 90^\circ$인 직각삼각형 $ABC$에서` | `displaySegments` | 없음: 주어진 조건만 표시 | 직각 C·A 이등분선의 교점 D까지만 P로 표현; 풀이 수선발 H는 S 전용 |
| q12-S | `점 $D$에서 변 $AB$에 내린 수선의 발을 $H$라 하자.` | `planeMarks.rightAngles` | △ACD≡△AHD(RHA), DH=CD=5, △ABD 넓이=20×5/2=50(③); H는 S만 (해설에서만) | △ACD≡△AHD(RHA), DH=CD=5, △ABD 넓이=20×5/2=50(③); H는 S만 |
| q14-S | `평행사변형에서 이웃한 두 각의 합은 $180^\circ$이므로` | `planeMarks.angles` | ∠D=180−116=64, ∠ADE=32, ∠DAE=180−90−32=58(③); 직각·호 표시 (해설에서만) | ∠D=180−116=64, ∠ADE=32, ∠DAE=180−90−32=58(③); 직각·호 표시 |
| q16-S | `$\overline{AF} \parallel \overline{` | `planeMarks.angles` | ∠AEC=112, ∠AEF=56, ∠EFD=124, 접힘으로 ∠GFE=124(④); 접기 대응 각 (해설에서만) | ∠AEC=112, ∠AEF=56, ∠EFD=124, 접힘으로 ∠GFE=124(④); 접기 대응 각 |
| q18-S | `$\angle ADB = \angle CEA = 90^\circ$,` | `planeMarks.rightAngles` | △ADB≡△CEA(RHA), AD=EC=9, AE=DB=5 ⇒ DE=14, 사다리꼴 넓이98; ③ 일반적으로 거짓 (해설에서만) | △ADB≡△CEA(RHA), AD=EC=9, AE=DB=5 ⇒ DE=14, 사다리꼴 넓이98; ③ 일반적으로 거짓 |
| q20-S | `$\overline{BE} = \overline{BF}$이므로` | `planeMarks.equalLengths` | BE=BF=11 ⇒ ∠BEF=∠EFB, 평행·맞꼭지각으로 DF=DC=15 ⇒ BD=26(⑤) (해설에서만) | BE=BF=11 ⇒ ∠BEF=∠EFB, 평행·맞꼭지각으로 DF=DC=15 ⇒ BD=26(⑤) |
| q21-S | `세 직선이 삼각형을 이루지 않는 경우는 두 직선이 평행하거나 세 직선이` | `panels` | 삼각형 미형성은 평행 2가지 a=1,−2 및 한 점 교차 a=−4/3; 합 −7/3; 경우별 그래프 구분 (해설에서만) | 삼각형 미형성은 평행 2가지 a=1,−2 및 한 점 교차 a=−4/3; 합 −7/3; 경우별 그래프 구분 |
| q22-S | `(1) 이등변삼각형의 두 밑각의 크기는 같으므로` | `planeMarks.angles` | 밑각 B=C=(180−64)/2=58, BCD=29, BDC=180−58−29=93; 이등분 표시 (해설에서만) | 밑각 B=C=(180−64)/2=58, BCD=29, BDC=180−58−29=93; 이등분 표시 |
| q23-S | `(1) 정사각형의 두 대각선은 길이가 같고, 서로 다른 것을` | `planeMarks.rightAngles` | OD=OC=8, BOE=90, EBO=180−90−62=28, ABO=45 ⇒ y=17; 대각선 등분·직각 (해설에서만) | OD=OC=8, BOE=90, EBO=180−90−62=28, ABO=45 ⇒ y=17; 대각선 등분·직각 |

- 필수 미작성 **14축**, `qNN-problem.plan.json` / `qNN-solution.plan.json` 실제 추가 **0**. 앞으로 `caption`, `accessibilityDescription`, `mathPlan.nodes`, `displaySegments`, `planeMarks.angles/equalLengths/rightAngles/parallels/regions`, 패널의 수·순서, `sourceConditions`, `sourceQuote`, `newVisualInformation`을 공식 정본 문법으로 작성하여 검증해야 한다.
- P축은 정답·풀이 파생점/좌표/각도를 노출하지 않고 원문에 주어진 조건만 시각화한다. S축에서만 수선발·닮음/합동 대응·추가 길이/각을 표시한다. 넓이 또는 겹침에서 실제로 필요한 경우만 면 색을 사용하고 무조건 색을 깔지 않는다.
- `ENGINE_CAPABILITY_PENDING` 확정 사례 **0**. 엔진 자체를 실행하지 않아 지원 여부는 `NOT_DETERMINED`; 추측한 오류 코드를 작성하지 않는다. 향후 미지원이 **실제 공식 lint/계약**으로 확인되면 축, 요구 기능, 재현 조건, 실제 오류 코드와 함께 명세한다.
- 전 23문항의 계산·도형 관계를 원문과 별도로 대조했고 전체 배치의 핵심 산술식 36개는 별도 JS 계산에서 **36/36 참**이다. 이는 공식 비렌더 테스트나 독립 geometry observer가 아님.

## 충돌·미실행·보존

- 조사 시점 열린 PR **196건**. 195개 PR 변경 경로 **4,067개**에서 두 정확 stem의 충돌 0. **#956 파일 목록 422 `diff_not_available` → `EVIDENCE_DEBT`**: Git compare의 133개 파일과 REST 앞 100개 파일에 후보 stem 없음, 그러나 뒤 페이지는 422이므로 변경경로 196/196 전수 확인으로 계산하지 않음.
- 작업환경 `git status` → `not a git repository`. 거절된 부분 체크아웃 복원 재시도·우회 없음. 공식 **shallow/full lint, Node 비렌더, 독립 XML parser/기하 observer, DRAWN_FEATURE_PARITY, 완전 정적 feature parity, `git diff --check` 및 `git diff --cached --check` = `ENV_BLOCKED / NOT_RUN`**. 원격 API blob/readback은 별도 검증.
- 엔진 수정, 렌더/복구, SVG/PNG 생성, JS 이미지 연결, 학생 화면·인쇄·배포 검증 = **NOT_RUN**. 기존 Draft #3964, #4014(q03-S 축 배율 OPEN), #4017(왕운 q15 P/S OPEN), #4020, #4023(매산 q10 CONTENT_WORDING_OPEN), #4029(왕운 q13 CONTENT_WORDING_OPEN), 타 작업 보존.
- 이 파일은 진입 가능한 계획 명세 및 감사 근거이며 **병합 적격성이나 원격 학생 출고 증명 아님**. 필수 plan·lint·parity·diff 검사 후에만 PR 정상화 및 병합 검토.

## 후속 실제 제작·정적 검토 (2026-12-01, 본 Draft에서 이어짐)

- q06-P 및 q06-S 공식 `multi-curve-figure-v1` JSON **2개 신규 작성**. 기존 q04 등 다른 파일은 그대로 보존. 이 시험지 PLAN_REVIEW 14축 중 작성 2, **잔여 12축**.
- 현행 JS `fce22a796f9fcf5d48cd22822062cad3d7576525`에서 발문·해설 원문 연속 인용 및 실제 필드 매핑을 개별 확인. 수학: y=6−x와 y=2x−6의 교점 (4,2), 두 y절편 6과 −6, 넓이 12×4/2=24 정적 재검산. P에는 교점 좌표·넓이 답을 직접 표시하지 않음.
- 공식 shallow/full lint·비렌더 테스트·출력 표식 패리티·로컬 `git diff --check` 및 cached diff는 허용된 현행 Git checkout·의존성 부재로 **ENV_BLOCKED / NOT_RUN**. 기존 거절·취소된 접근 재시도/우회 없음. 원격 JSON 필드·원문·수학 정적 검토를 공식 PASS로 바꾸어 기록하지 않음. Draft·미병합 유지.

### 후속 도형 1축 추가 (2026-12-01)

- q07-S `construction-spike-v1`/`PLANE_FIGURE_v1` plan 1개 추가. 축의 방향은 예시 좌표로 두되 수선발 A,B를 `PERPENDICULAR_THROUGH`·`LINE_INTERSECTION`으로 계산하게 했다. 독립 좌표 검산 OA=OB=4, PA=PB=3, OP=5, 직각 A/B 및 두 예각 동일 확인. S 축에서만 RHA·등거리 표현.
- 이 시험지 작성 **3/14축**, 잔여 **11축**. 공식 shallow/full lint·비렌더 테스트·렌더 결과 및 정규 Git diff `ENV_BLOCKED / NOT_RUN`. 기존 Draft 유지.

### 세 직선 경우 분리 해설 1축 추가 (2026-12-01)

- q21-S `composite-panels-v1` 2패널 작성. 첫째는 a=1, -2의 두 평행 경우를 서로 다른 1/2단 평행 표시로 구분한다. 둘째는 직선 y=-x+4, y=2x−5, y=4x/3−3의 동시점 P(3,1)을 두 직선의 `LINE_INTERSECTION`으로 계산한다. 실제 해설의 세 a값 합은 −7/3. 수학 독립 검산 PASS, 원문 연속 sourceQuote 및 실제 mappedTo 정적 대조 PASS.
- 연향중 작성 **4/14축**, 잔여 **10축**. 전체 #4032 작성 **10/31**, 잔여 **21축**. 현행 공식 lint/비렌더/정규 git diff/출력 패리티는 환경 부재로 계속 `NOT_RUN`. Draft/미병합 유지.

## 2026-12-01 후속 — 잔여 10축 공식 JSON 작성 (정적 검증, 공식 검사 대기)

- 이번 후속 제작: `q09-S`, `q11-S`, `q12-P/S`, `q14-S`, `q16-S`, `q18-S`, `q20-S`, `q22-S`, `q23-S` **10개**. 이전 작성 4개를 유지하여 연향중 PLAN_REVIEW **14/14축 JSON 작성, 잔여 0**.
- 현행 원문 `fce22a796f9fcf5d48cd22822062cad3d7576525` 및 실제 AUTHOR_GUIDE의 PLANE_FIGURE_v1·planeMarks·composite-panels 조건을 기반으로 원문 연속 `sourceQuote`(12~40자), 존재하는 mappedTo, 점/선·호·직각·등변/평행·면적의 수학 수치를 재검토했다. q12-P에는 풀이 수선발 H나 정답을 공개하지 않는다.
- 이번 신규 10개 JSON 파싱·정적 참조 검사 및 점 기하로 재계산한 각·직각·등변·평행·길이/영역 **오류 0**. 이는 실물 출력/공식 엔진 lint/비렌더 검증과 별개. 신규 출처 인용·매핑 검사는 이번 21축 묶음과 함께 실행했다.
- 공식 shallow/full plan-lint, 비렌더 테스트, Git diff --check/--cached --check, DRAWN_FEATURE_PARITY: **ENV_BLOCKED / NOT_RUN**. 허용된 현행 체크아웃과 공식 의존성이 없고, 이전 취소·거절된 clone/복원은 재시도하지 않았다. Draft 유지/병합 보류. 원본 SVG/JS·기존 다른 Draft 전부 보존.
