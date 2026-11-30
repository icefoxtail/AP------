# 중3 2학기 기말 유사 — 2017 신흥중·팔마중 SVG PLAN_ONLY 전수 감사

- 감사일: 2026-11-30(Asia/Seoul). 작업 시작 원격 `main`: `70c6aa92b66fc6c5b900ac497a2a409677e95380`; 병합 준비 직전 재조회 `main`: `41d6cfde22fa4c39ca13f7705926e4331b041cc6`. 이 사이 5개 경로 변경은 별도 고1 2022 매산/매산여 중간고사 plan·감사서로, 대상 JS·공식 plan·감사 대상 경로와 교집합 **0**. 직전 2020 이수중·2019 왕운중 PR #3934의 병합·원격 blob 11/11은 **재작업하지 않음**.
- 대상: `archive/exams/similar/middle/m3/2final/17_신흥중_2학기_기말_중3_유사.js`(23문항, Git blob `acc98984be0b8cdec245b752e5374d65152d3bce`), `17_팔마중_2학기_기말_중3_유사.js`(24문항, Git blob `d35a01902376329c0a35992ed283629ef33ca3d7`). **합계 47문항·P/S 독립 94축**; `standardCourse` 모두 `중3`.
- 정본 열람: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`와 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 `PLANE_FIGURE_v1`·평면 표식·`sourceQuote`·정적/렌더 경계·계약 전문. 수학 판정은 현행 JS의 발문/해설과 기존 SVG를 따로 대조하고 원본 기출은 참고로만 사용.
- 분류: **EXISTING**=문제 JS가 현재 연결한 기존 SVG를 보존하면서 정적 확인, **PLAN**=해당 축의 신규 공식 production JSON, **EXEMPT**=추가 독립 도판의 교육적 이득이 없어 문제의 기존 그림/식으로 충분, **BLOCKED**=현행 조건 불충분 또는 서로 모순되어 근거 없는 도형을 그릴 수 없음. P와 S는 서로 독립 판정; 빈/더미 plan은 만들지 않음.

## 최신 원격·열린 PR·레거시 구분

1. 원격 `main`에서 두 유사 JS 및 기존 문제 SVG 19+20개 확인. 현재 유사 시험지의 공식 `archive/tools/geometry-equation/production/plans/<유사 stem>/`은 **각 0개**. `17_신흥중_..._수학`(23개), `17_팔마중_..._수학`(27개)의 **공식 원본 기출** plan은 별도 시험지 것이므로 유사 계획의 존재로 세지 않음.
2. 두 유사 시험지의 `archive/exams/similar/middle/m3/2final/<stem>_plans/`에는 기존 **레거시** problem plan(신흥 20, 팔마 22)이 있다. `problemPlanRef`도 이 경로를 가리킬 수 있고, q23·q17·q20 일부는 geometry 없이 caption만 있는 초안이므로 공식 production plan PASS가 아니다. 레거시 파일·현재 JS·SVG는 수정하지 않음.
3. 최신 열린 PR **187개**의 제목·본문 및 파일 조회: **186개 실제 파일 목록 정상 조회**, 변경 경로 **3,989개**(고유 **3,805개**). 대상 연관: #3453은 신흥 레거시 `q04-problem.plan.json`, #3452는 팔마 레거시 `q17-problem.plan.json`; #1405·#2224의 4-slot 원본 메타는 공식 plan과 다름. 이번 신규 공식 경로와 직접 충돌 **0**.
4. **#956 API 예외:** `list_pr_changed_filenames`가 HTTP **422** `diff not_available`을 반환. 186개 기준 충돌 없음과 187개 모두 충돌 없음은 다르며, #956 파일 목록 미확인은 **EVIDENCE_DEBT**로 보존. #956의 PR 본문에는 `.github/workflows/ci.yml` 1개라고 기재돼 있으나 실제 파일 목록 검증을 대신하지 않음.
5. 대상의 이전 운영 감사 완료/병합 이력은 발견되지 않았고, 신규 경로에 열린 PR 변경도 없어 두 후보를 유지함. 별도의 Windows 로컬 큐는 조회하거나 변경하지 않음.

## 2017 신흥중 — P/S 23문항·46축 독립 감사

| qid | 문제 P 판정·근거 | 해설 S 판정·근거 | 별도 수학 검산 |
| --- | --- | --- | --- |
| 01 | EXISTING — 직각 C·AC=√5·BC=2 기존 SVG | EXEMPT — 빗변/삼각비의 산술 비교로 충분 | AB=√(5+4)=3; sin A=2/3, ① |
| 02 | EXEMPT — 특수각 계산 발문, 공간 정보 없음 | EXEMPT — 네 삼각비 대입식이 완결 | 3/4+1−1/2=5/4, ② |
| 03 | EXISTING — A의 수선 H·30°·두 변 기존 SVG | EXEMPT — 이미 H가 표시되고 두 직각삼각형 계산으로 완결 | AH=4√3, HC=4√6, tan x=√2, ③ |
| 04 | EXISTING — 사분원·AB/CD 수선 기존 SVG; #3453 레거시와 분리 | EXEMPT — 주어진 반지름 1의 sin/cos/tan 비교 | sin x=AB이나 CD=tan x; ④ |
| 05 | EXEMPT — tan=8/15 비만 필요 | EXEMPT — 8-15-17 계산 | cos A−sin A=7/17, ⑤ |
| 06 | EXEMPT — 발문에 이미 삼각비 표 존재 | EXEMPT — 62° 행과 cos 열 직접 조회 | cos62°=0.4695, ① |
| 07 | EXISTING — 평행사변형·중점 M 기존 SVG | EXEMPT — 높이 AH는 식으로 구하고 면적 1회 적용 | MC=6, 높이 3√3 ⇒ AMC=9√3, ② |
| 08 | EXISTING — 주어진 40·50·60°만 표시, 답 길이 없음 | **PLAN q08-solution** — 기존 P에 없는 수선 H, BH20·HC30·AH20√3와 최종 AC | BH=20, AH=20√3, HC=30 ⇒ AC=10√21, ③ |
| 09 | EXISTING — BC 연장 수선 H·45°·2배 조건 기존 SVG | EXEMPT — 도형에 이미 H가 있고 면적/직각 식으로 D를 구함 | BC=t, AH=2t, BH=3t, CD=2t/√13, AD=10t/√13 ⇒ tanx=1/5, ④ |
| 10 | EXISTING — 같은 중심 거리의 두 현·M/N 기존 SVG | EXEMPT — 중심 수선의 현 이등분 직접 계산 | AB=2×7.5=15=CD, ⑤ |
| 11 | EXISTING — 내접삼각형과 수선 M/N 기존 SVG | EXEMPT — 같은 현/이등변/사각형 각합으로 완료 | A=56°, MON=360−56−90−90=124°, ① |
| 12 | EXISTING — 세 접선 AC·BC·PQ와 접점 기존 SVG | EXEMPT — 접선 길이 같음과 피타고라스가 풀어서 쓰임 | CA=√(13²−5²)=12 ⇒ PQC 둘레=24, ② |
| 13 | EXISTING — 외접원·직각사다리꼴 기존 SVG | EXEMPT — 높이 지름8, 마주 보는 변의 합18 식 | 넓이=(18×8)/2=72, ③ |
| 14 | EXISTING — 18×12 직사각형과 두 접원 기존 SVG | **PLAN q14-solution** — H/G 접점·접선 분할, BF9·AF15, 작은 내접원 r3의 풀이 관계 | 큰 R=6, AE=12, BF=x, AF=24−x; x²+144=(24−x)² ⇒ x=9, r=(12+9−15)/2=3, ④ |
| 15 | EXISTING — AQ 지름, APB=52°, x/y 위치 기존 SVG | EXEMPT — 같은 호 원주각/중심각 두 배 계산 | x=52°, y=104° ⇒ 156°, ⑤ |
| 16 | EXISTING — 교차현 E·외부 P·두 각 기존 SVG | EXEMPT — △BED와 원주각 동등으로 선형식 | BDE=42°−x=x ⇒ x=21°, ① |
| 17 | EXISTING — 내접사각형 B82°·C68° 기존 SVG | EXEMPT — 마주 보는 내각 보각 두 번 | y=112°, x=98° ⇒ y−x=14°, ② |
| 18 | EXISTING — 접선 PT·교차현 Q·주어진 네 길이 기존 SVG | EXEMPT — 현의 곱과 접선-할선 식으로 완결 | QA×6=3×6 ⇒ QA3, AB9; PA(PA+9)=36 ⇒ PA3, ③ |
| 19 | EXISTING — 네 내접원/공유 접점 사슬 기존 SVG | EXEMPT — 공통 접선길이 t의 연쇄식이 해설에 명시 | AD=14−6+10=18, AF=18−12+9=15, ④ |
| 20 | EXISTING — 내접원과 D/E/F 접점 기존 SVG | EXEMPT — 꼭짓점별 접선 길이 연립식 | BF=(9+8−5)/2=6, ⑤ |
| 21 | EXISTING — 직각 ABC와 미지 각 x 기존 SVG | EXEMPT — 수선과 AC의 여각을 B로 식별하고 삼각비 계산 | AC=12, x=B ⇒ sin=12/13, cos=5/13, tan=12/5 |
| 22 | EXISTING — 반지름 8, 정팔각형 기존 SVG | EXEMPT — 중심 분할과 삼각형 1개의 면적 계산 | 8×(1/2)×8²×sin45°=128√2 cm² |
| 23 | **BLOCKED** — 그림 참조 없음; DE9+EB3=12와 계산 반지름6이면 DB는 지름 | **BLOCKED** — 두 '교차현' CF·DB는 실제로 같은 지름이 되어 유일한 교점 E가 없음 | r²=(4/3)×27=36은 형식상 나오나 DB=2r=12 ⇒ DB가 O를 지나며 E∈OC이므로 DB=CF; 서로 다른 A,B,C,D와 비퇴화 교차현 배치 불가능 |

## 2017 팔마중 — P/S 24문항·48축 독립 감사

| qid | 문제 P 판정·근거 | 해설 S 판정·근거 | 별도 수학 검산 |
| --- | --- | --- | --- |
| 01 | EXISTING — B 직각삼각형 기존 SVG | EXEMPT — 두 예각 여각 관계만 사용 | A+C=90°, sin A=cos C, ① |
| 02 | EXEMPT — 삼각비 대수식뿐 | EXEMPT — tan A·cos A 약분 | tan A cos A=sin A=√5/5, ③ |
| 03 | EXEMPT — 다섯 삼각비 식의 참/거짓 판정 | EXEMPT — 값 대입만 필요 | ④의 실제 값 √3×√3/2=3/2, 제시 1/2와 다름, ④ |
| 04 | EXISTING — B60°·C직각·내심 I 기존 SVG | EXEMPT — 30-60-90 변/내접원 공식 | AB10, AC5√3, r=(5√3−5)/2, ② |
| 05 | EXISTING — 비탈길 28°/높이12 기존 SVG | EXEMPT — 속력·거리 비례식으로 완결 | AC=12/0.48=25m, 시간=25/2.5=10초, ⑤ |
| 06 | EXISTING — AB=AC10·밑각75° 기존 SVG | EXEMPT — 꼭지각과 삼각형 넓이 계산 | A=30°, 넓이=10×10×sin30°/2=25, ① |
| 07 | EXISTING — 평행사변형/두 변/150° 기존 SVG | EXEMPT — 사인 넓이 공식 | B=30°, 넓이=6×2√3×1/2=6√3, ③ |
| 08 | EXISTING — 두 대각선과 35°/85° 기존 SVG | EXEMPT — 교점 삼각형의 남은 각·넓이 계산 | X=60°, 넓이=10×8×sin60°/2=20√3, ④ |
| 09 | EXISTING — 두 현과 OM/ON 수선 기존 SVG | EXEMPT — 같은 현 길이의 필연/비필연 구분 | AB=CD·OM=ON·△OAB≅△OCD 참; ON=CN·호 AC=BD·AOC=BOD는 미보장, ② |
| 10 | EXISTING — 현 AB의 중점 H와 P, HP4 기존 SVG | EXEMPT — 같은 직선 O-H-P와 피타고라스 | OH=10−4=6, AH=8, AB=16, 넓이32, ⑤ |
| 11 | EXISTING — 내접원과 접선 DE 기존 SVG | EXEMPT — 접선 길이의 합 계산 | 2t=9+12−8=13, △BDE 둘레13, ① |
| 12 | EXISTING — 접선 PA/PB·중심각120° 기존 SVG | EXEMPT — 합동으로 각 이등분, tan60° 적용 | AOP60°, PA=7√3, ③ |
| 13 | EXISTING — 반원·P·C/D 위치와 각 기존 SVG | EXEMPT — 중심각/원주각/삼각형 각합 | DOB40°, 3x=180° ⇒ x60°, AOC80°, ACO50°, ② |
| 14 | EXISTING — 두 호 AB/CD 원주각 기존 SVG | EXEMPT — 중심각 합 비례로 호 길이 | (100°+50°)/360°×6π=5π/2, ④ |
| 15 | EXISTING — E26°·D31° 원주각 기존 SVG | EXEMPT — 대응 중심각을 더하면 충분 | x=52°+62°=114°, ⑤ |
| 16 | EXISTING — 내접사각형/교차대각선 P 기존 SVG | EXEMPT — 호 각합으로 x/y 산출 | 호 AD70°, AB50°, DC60°, BC180°; x120°, y55° ⇒175°, ① |
| 17 | **BLOCKED** — 다섯 보기 모두 각 크기만 제시, A/D의 현에 대한 반평면·순서 정보와 그림 없음; #3452 레거시 초안은 근거 아님 | **BLOCKED** — 같은 호 원주각 판별의 필요조건(점들의 상대 위치)을 생략한 채 ①·⑤를 단정 | ∠BAC=∠BDC=52°만으로 A,D가 BC의 같은 쪽인지 정하지 못함. 반대쪽에서는 일반적으로 두 각의 합이 180°여야 원에 내접함. ⑤도 P,A,D와 P,B,C의 순서 미명시 |
| 18 | EXISTING — 지름 AB/현 CD와 4·3·R5 기존 SVG | EXEMPT — 현의 교차 곱과 대칭곱 | (5+x)(5−x)=4×3 ⇒ OP=√13, ③ |
| 19 | EXISTING — 두 할선·지름 CD 기존 SVG | EXEMPT — 두 할선 곱·원넓이 | PA×PB=4×9=36=3(3+CD) ⇒ CD9, 넓이81π/4, ④ |
| 20 | **BLOCKED** — 그림 참조 없음; P,A,B의 일직선/순서가 발문에 명시되지 않음 | **BLOCKED** — 해설의 순서 P-A-B를 가정해도 비퇴화 △APT 불가능 | 해설상 AP=AT=3, PB=3+9=12, PT²=AP·PB=36 ⇒ PT=6=AP+AT. 삼각형 부등식 등호로 세 점 공선, 접선/삼각형 조건 붕괴 |
| 21 | EXISTING — A75°·B45°·AC10·수선 H 기존 SVG | EXEMPT — H가 이미 표시되고 두 직각삼각형의 각/길이 계산 | BAH45°, CAH30°, AH=5√3, AB=5√6 |
| 22 | EXISTING — 네 변 접원, B직각, 접점 E 기존 SVG | **PLAN q22-solution** — 새로운 접점 F·수선 OE/OF·정사각형 BEOF를 분리해 표시 | BC=8+12−9=11, BE=11−5=6; OE=BE=6 ⇒ 넓이36π |
| 23 | EXISTING — 원 내접 사각형과 두 대각선 기존 SVG | EXEMPT — 대각합·원주각의 등호를 해설에서 추적 가능 | BAD80°, x45°, ADC=55°+35°=90°, 외각 y90° ⇒135° |
| 24 | EXISTING — PT 접선·P-O-B 공선·T-C 연장 기존 SVG | EXEMPT — 직각/이등변 삼각형 각합 계산 | POT54°, BOT126°, OTB27°, BTC=90−27=63° |

**정확한 분모:** P = EXISTING **39** + EXEMPT **5** + BLOCKED **3** = **47**. S = PLAN **3** + EXEMPT **41** + BLOCKED **3** = **47**. 전체 = EXISTING 39 + PLAN 3 + EXEMPT 46 + BLOCKED 6 = **94축**. 새 plan은 해설축만 3개이며 문제축의 정답을 미리 보여 주는 신규 plan은 **0개**.

## 원시 조건·차단 및 제작 범위

1. **신흥 q23 P/S BLOCKED.** 현행 수치가 강제하는 DB=지름 12, OE=r/2=3에 따라 DB는 O와 E를 함께 지나므로 OC의 연장 지름 CF와 중복됨. 이름이 서로 다른 현 두 개가 E에서 한 번 교차하는 해설 그림은 만들 수 없다. 유사 q23 원본 그림 파일은 없으며, 레거시의 caption에 적힌 '반지름6'은 형식 계산이지 비퇴화 도형의 증거가 아니다.
2. **팔마 q20 P/S BLOCKED.** 원래 JS의 그림 참조 없음. 해설이 요구하는 P-A-B 순서도 현행 발문으로 확인되지 않으며, 그 순서를 받아들여도 AP=AT=3·PT=6으로 삼각형이 퇴화한다. 답 ②는 비퇴화 접선도형의 정답으로 확인할 수 없음. 원본 기출의 그림·공식 plan을 현재 유사 조건의 원시 자료라고 간주하지 않음.
3. **팔마 q17 P/S BLOCKED.** 상대 위치 없이 적힌 각 크기 비교만으로 네 점의 원주 여부는 결정되지 않음. 구체적 그림이 없고 #3452 레거시 q17은 캡션형 초안이므로 임의로 '같은 쪽'을 채워 넣지 않음.
4. 이 세 문항의 **JS 내용 수정은 PLAN_ONLY 범위 밖**이므로 요청대로 파일을 보존. 원문이 없다는 이유로 다른 qid/그림을 추정해 채우거나 거짓 PASS 처리하지 않음. 후속은 문항 수정 프로토콜의 별도 범위에서 조건·정답·해설을 함께 수리해야 한다.
5. 신규 production plan: `17_신흥중_..._유사/q08-solution.plan.json`, `q14-solution.plan.json`, `17_팔마중_..._유사/q22-solution.plan.json`. 기존 원본용 official 50개, 유사 레거시 42개, 현재 JS·SVG·PNG·엔진·Windows 큐·publication follow-up은 **무수정**. 평면도형은 실제 수학 관계에 맞는 좌표를 `PLANE_FIGURE_v1` 모델로 작성; 영문 K는 큰 원 O′로 표기하고 면 채움은 사용하지 않음.

## 정적 계약·공식 lint·미실행 경계

- **정적 SVG/참조 확인:** 기존 문제 SVG **39/39** 현행 JS 경로에 파일 존재, XML 파싱 **39/39**, 루트 `role=img`와 비어 있지 않은 `title`·`desc` **39/39**, 중복 id 0. 제목·설명에 기록된 도형·각·길이와 JS 발문을 qid별로 읽어 대조. 기존 SVG 및 JS 참조 **0개 변경**, Git blob 불변. 픽셀을 그려 보거나 학생 화면 가독성을 확인했다는 의미는 아님.
- **신규 plan 정적 검사:** `sourceQuote` 해당 JS 발문/해설 부분 문자열·12~40자 **3/3**, `sourceConditions.condition` 원문 일치 **13/13**, `mappedTo` 실존 필드 경로 **25/25**, `newVisualInformation` 비어 있지 않음 **3/3**, caption·접근성 설명 **3/3**. S의 수학식과 작도 좌표는 별도로 검산: q08 높이 제곱 1200·AC²=2100, q14 원-직선 거리 3·6과 AF²=225, AE²=144, q22 반지름 6·넓이 36π. 정확한 유리수 기하 검증 스크립트 `STATIC_MATH_OK`.
- **공식 shallow/full lint:** `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs <각 plan 경로> --shallow`에서 신흥 q08 **OK**, 신흥 q14 **OK**, 팔마 q22 **OK** ⇒ **3/3 PASS, FAIL 0, SKIP 0**. 같은 명령에서 `--shallow`를 제거한 **full lint도 각각 OK ⇒ 3/3 PASS, FAIL 0, SKIP 0**. 최초 sparse 작업 공간에 `visual_engine` 모듈이 없어 full lint가 `ModuleNotFoundError`로 중단되었으나, 정본 모듈을 읽기 전용 sparse checkout에 포함하여 동일 공식 lint를 재실행해 모두 OK로 회복했다. 이 모듈 추가는 Git 변경이 아님. 렌더 작업은 수행하지 않음.
- **git 증거:** 변경 범위는 위 신규 plan 3개와 이 운영 감사서 1개만. `git diff --check`, `git diff --cached --check`·main 병합/원격 새 파일별 blob SHA는 **실제로 실행된 결과만** 최종 보고.

| 단계 | 상태 |
| --- | --- |
| P/S 47×2 전수 독립 판정 및 수학 계산/원시 모순 분리 | DONE (차단 6축 보존) |
| 기존 SVG 39개 정적 파싱·메타·문제조건 구조 대조 | PASS (정적 범위만) |
| 공식 신규 plan shallow/full lint | **PASS 3/3 + PASS 3/3** (FAIL 0, SKIP 0) |
| 실제 render-plan/렌더 실패 복구·재시도 | **NOT_RUN** (사용자 지정) |
| PNG·화소·실제 그려진 특징 패리티 | **NOT_RUN** |
| PC 학생 문제/해설 화면·모바일/390px | **NOT_RUN** |
| A4·PDF/인쇄·학생 가독성 최종 판정 | **NOT_RUN** |
| publication follow-up·Windows 큐·운영 배포 | **UNCHANGED / NOT_RUN** |

**PLAN_ONLY 병합은 SVG 렌더 성공·게시·학생 화면 완료를 뜻하지 않는다.** #956의 조회 예외와 3개 BLOCKED 문항을 후속 인계에 유지하며, 다른 PR이나 자산을 정리·재생성하지 않는다.
