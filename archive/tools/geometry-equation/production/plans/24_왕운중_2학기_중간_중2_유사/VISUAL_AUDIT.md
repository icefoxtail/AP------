# 2024 왕운중 중2 2학기 중간 유사 — 발문 P / 해설 S 전축 감사 (2026-12-01, PLAN_ONLY 원격 DRAFT)

## 2026-12-01 후속 — REVIEW 14/14 공식 plan 작성, 정적 검사 및 원격 보존

- 기존 #4029 Draft 브랜치에서 **왕운중 REVIEW P 5축(q09,q10,q15,q17,q19) + S 9축(q09,q14,q17,q18,q19,q20,q21,q22,q24) = 14/14 실행형 plan JSON 신규 작성**. 연향중 기존 19/19 plan 불변. 전체 REVIEW 33/33 plan 파일 존재.
- 독립 정적 계산: 14개 계획의 점·선 모델, 각, 등변, 평행, 직각, 치수, P 정답 비노출, 조건 도형을 직접 검산하여 **240개 정적 항목 중 불일치 0**. 원문 `sourceQuote`·조건 인용 **65/65 연속 일치**, `sourceConditions[].mappedTo` **165/165 실제 JSON 경로**, `newVisualInformation` **14/14**, 관계 표식 **82건** 존재 확인. 이는 공식 lint/출력 관측기/DRAWN_FEATURE_PARITY PASS가 아님.
- **원격 readback 14/14 exact** (아래 blob SHA). 변경 범위는 현재 이 시험지의 14 plan 및 본 감사서뿐이다. 이전 감사 판정 `CONTENT_WORDING_OPEN q13`과 다른 Draft·OPEN·WIP는 그대로 보존.
- **ENV_BLOCKED / NOT_RUN:** 사용 가능한 현행 Git checkout·실행 도구·의존성이 없어 공식 shallow/full plan-lint, 관련 비렌더 Node 테스트, 실제 SVG feature observer, DRAWN_FEATURE_PARITY, 로컬 `git diff --check` 및 `git diff --cached --check` 미실행. 이전 거절·취소된 checkout 복원 재시도·우회 없음. 엔진 수정·렌더·SVG/PNG 생성·JS 연결·화면·인쇄·배포는 모두 범위 밖 NOT_RUN.
- **Draft 유지 / 병합 NOT_RUN:** 공식 검증과 CI·충돌 조건 충족 전 Ready·merge 금지. #4035 삼산중 q12-P ENGINE_CAPABILITY_PENDING, #956 EVIDENCE_DEBT, #4032 A–P–Q–C 보존.

### 신규 plan 원격 blob SHA

- `q09-problem.plan.json` — `6883de640a6af8d37934509be4ace889fc5971bc`
- `q09-solution.plan.json` — `690c6f261a664be5c97e5f784b649951bbe7e36a`
- `q10-problem.plan.json` — `6bfa188766c6586c06d25c7605f90e74c0b660f2`
- `q14-solution.plan.json` — `646bb91b3a730cd9ab87f5dbf266e88a9843ec86`
- `q15-problem.plan.json` — `a5066510570c81017f88ceafc8e6f65203610500`
- `q17-problem.plan.json` — `adfcfed9a35b7bb391605fcc06edb294972b22de`
- `q17-solution.plan.json` — `a38d59e68a66ce6069c932f452defedfda793351`
- `q18-solution.plan.json` — `49777e12c39ef0bfe79585ef6cfa084c82091649`
- `q19-problem.plan.json` — `9ae96964814bf57963eef096a237d47f25febba4`
- `q19-solution.plan.json` — `a0405784087d533db3e636b3a96d1e61e407cfe0`
- `q20-solution.plan.json` — `3e0ede86b86fd20fb299438e0b7eedf92a4c2dda`
- `q21-solution.plan.json` — `3253a74750038a9366e0b62a4180c1495d562c4e`
- `q22-solution.plan.json` — `ed23e47c732e225520ecb443585b85d9b05a9380`
- `q24-solution.plan.json` — `fcb193514197fb3eb88a144fd36071f05bb81444`

---


- 정확한 원문: `archive/exams/similar/middle/m2/2mid/24_왕운중_2학기_중간_중2_유사.js`; Git blob `8fb2bcaf8b23a83daf537799b96c014c5c1cc7a6`; 기준 원격 `main ed008d546c1c10d391c8a5dfb8fe1da4035f7fab`.
- `window.questionBank` **24문항 / 48축**, qid 연속, 전 문항 `standardCourse=중2`, `curriculum=2015`, 정답·해설 누락 0; 원문·정답·JS·자산을 수정하지 않음.
- JS의 P SVG `17`개 원격 파일 **17/17 존재**, 루트 `<svg>`, `role="img"`, `aria-labelledby`, `<title>`, `<desc>`, 고유 ID 및 닫는 태그의 **원격 원문 문자열 검사 PASS**. 독립 XML parse, 개별 선·점·마크 실재, `DRAWN_FEATURE_PARITY`와 DOM 유사 렌더는 **NOT_RUN**. S SVG 참조 **0**.
- JS 인접 `*_plans`의 P plan 17건은 **레거시**; 정확한 stem의 공식 `archive/tools/geometry-equation/production/plans/24_왕운중_2학기_중간_중2_유사/`는 main에서 404, 공식 JSON 0건. 실제 정본 `AUTHOR_GUIDE.md` SHA `0eadbdb…`의 3-8 `PLANE_FIGURE_v1`, `planeMarks`, 3-9 영역, 3-16 복합 패널 계약을 확인함.
- 축별 합계: **KEEP 17 / EXEMPT 17 / PLAN_REVIEW 14**, 총 48축; 여기의 KEEP는 기존 정적 P SVG를 유지하겠다는 문서 판정으로 **도형 표식/시각적 패리티 PASS의 뜻이 아님**. 계획/검증 완료를 뜻하지도 않음.
- 현재 2024 왕운중 q13 문장 '평행사변형이 되지 않는 것은'은 ①이 **충분조건 아님**만 뜻하고 실제 평행사변형이 될 가능성을 배제하지 못하는 양화 문제. **CONTENT_WORDING_OPEN**으로 남기고 JS는 수정하지 않음. #4017의 기존 왕운중 q15 P/S OPEN과 **서로 다른 기록**임.

## 전 문항 P/S 개별 감사와 수학적 검산

| qid | 문제 P — 표시 조건·판정 | 해설 S — 독립 수학 대조·판정 |
| --- | --- | --- |
| q01 | KEEP — 등변 ABC와 꼭짓각 56° | EXEMPT — 밑각=(180−56)/2=62°(②) |
| q02 | KEEP — 예각 ABC의 외심 O와 ∠OBC·∠OCA | EXEMPT — ∠OCB=22, ∠OAC=44, 2x+132=180 ⇒ x=24°(④) |
| q03 | KEEP — 내심 I와 B,C 반각 | EXEMPT — ∠IBC=∠ABI=29°(①) |
| q04 | KEEP — 평행사변형 대각선 O와 표시된 길이 | EXEMPT — OC=AC/2=7, OD=BO=9, 합16(③) |
| q05 | EXEMPT — 항상 닮음인 도형 종류 비교 | EXEMPT — 두 정사면체만 언제나 닮음(⑤) |
| q06 | KEEP — 평행사변형 A각 이등분선 AE | EXEMPT — ∠DAE=∠AEB=61, ∠A=∠C=122°(②) |
| q07 | KEEP — 직각삼각형의 빗변·예각 비교 | EXEMPT — 다른 예각 55°, 빗변8·예각55°인 ③과 RHA |
| q08 | KEEP — 두 닮은 원뿔의 반지름 비 | EXEMPT — 부피비 3³:5³=27:125(④) |
| q09 | PLAN_REVIEW — 정십각형 AC·BJ 교점 P와 CPJ 위치가 주어져야 함 | PLAN_REVIEW — 정십각형 내각144°, △ABP 양 끝각18°씩 ⇒ ∠CPJ=144°(①); 맞꼭지각 |
| q10 | PLAN_REVIEW — 직사각형 두 대각선과 ∠ACB 위치를 P로 보여야 함 | EXEMPT — △ABC≡△DCB, ∠DBC=34°, ∠BDC=56°(⑤) |
| q11 | EXEMPT — 두 대각선 길이만의 마름모 면적식 | EXEMPT — 10×14/2=70cm²(③) |
| q12 | KEEP — 외심 O·AB,BC 수선발 F,D와 표시 길이 | EXEMPT — AB=2AF=8, BC=2DC=12, AC=11, 둘레31cm(②) |
| q13 | KEEP — 사각형 판별용 대각선 교점 O | EXEMPT — ② 합동·③ 대각선 이등분·④ 두 쌍 대각 동등·⑤ 한 쌍 대변 평행길이 동등. ① 조건은 평행사변형 미보장 → ①; 표현 OPEN |
| q14 | KEEP — 평행사변형 BC 중점 M·AM과 DC 교점 E | PLAN_REVIEW — △ABM≡△ECM, C는 DE 중점, △DME24 ⇒ 원래 넓이48, △MCD12, ABMD36cm²(⑤) |
| q15 | PLAN_REVIEW — 동심원·점 P,Q·환형 (가)/(나)를 표시해야 함 | EXEMPT — OP=r,PQ=3r,OQ=4r, 넓이비 (16−1):1=15:1(④) |
| q16 | KEEP — 12-16-20 직각삼각형과 외접/내접원 | EXEMPT — 외접 반지름10, 내접 r=96/24=4, 차6(①) |
| q17 | PLAN_REVIEW — 정사각형 외부 점 P, DP가 DA와 DB 사이인 순서 관계 필수 | PLAN_REVIEW — ∠PDA=45−21=24, ∠PAD=132, ∠PAB=42, ∠PBA=69°(②); 각 위치 |
| q18 | KEEP — 등변 ABC의 외심 O·내심 I와 ∠OAC | PLAN_REVIEW — ∠OCA=22, ∠A=44, ∠C=68, ∠ACI=34, ∠OCI=12°(④); 두 중심 차 |
| q19 | PLAN_REVIEW — AB 중점 M·CM 수선발 P와 ∠CDP를 도형으로 | PLAN_REVIEW — ∠DCP=90−16=74, ∠BCD=24+74=98, ∠ABC=82°(⑤); 수선 방향 |
| q20 | KEEP — AB=AC=CD=CE, DE=FE, B-A-D-F·B-C-E 점 순서 | PLAN_REVIEW — x=∠ABC, ∠CAD=∠CDA=2x, ∠DCE=3x, ∠CDE=90−3x/2, 2x+(90−3x/2)+71=180 ⇒ x=38°(③); 점 순서/등변 |
| q21 | KEEP — A를 지나는 BC 비교차선 l·B,C 수선발 D,E | PLAN_REVIEW — ∠ADB=∠CEA=90, AB=AC, ∠ABD=∠CAE ⇒ △ABD≡△CAE(RHA) |
| q22 | KEEP — 내심 I를 지나는 DE∥BC | PLAN_REVIEW — DB=DI, EC=EI, ADE 둘레=AB+AC=22; BC=31−22=9cm; 평행/등변 |
| q23 | KEEP — 내심 I와 ∠BIC124° | EXEMPT — 124=90+x/2 ⇒ x=68° |
| q24 | KEEP — 직각 ABC 이등분선 AD·수선발 E 보조 가능 | PLAN_REVIEW — BC=8, △ACD≡△AED(RHA), AE=6, BE=4, BD=8−t, DE=DC=t, (8−t)²=4²+t² ⇒ t=3 |

## 공식 production plan 미작성 축의 출처·필드·표식 요구 명세

아래의 `sourceQuote`는 **각 문항의 현재 `content`(P) 또는 `solution`(S)에 포함된 정확한 12–40자 문자열**이다. `mappedTo` 칸은 실제 production plan의 **제안 대상 필드**이며 JSON 속성으로 작성되어 lint된 사실이 아니다. `newVisualInformation`은 P에 원문 외 새로운 사실을 허용하지 않고 S에 원문 해설의 도출 사실만 허용하는 **제작 규칙 초안**이다. 나열된 선분·점·각·평행·등변·직각·색칠·캡션·hiddenPointNames는 실제 plan 작성 후 존재/값/순서 및 `DRAWN_FEATURE_PARITY`를 검사해야 하며 **현재 전부 NOT_RUN**. 겹침 넓이만 필요시 `regions`를 쓰고 면 색을 기본으로 깔지 않는다.

| 축 | sourceQuote (현 원문 그대로) | mappedTo 후보(실제 작성 전) | newVisualInformation 허용 범위 | 도형 표식·수학 증거 |
| --- | --- | --- | --- | --- |
| q09-P | `정십각형 $ABCDEFGHIJ$에서 두 대각선 $AC$와 $BJ$의` | `mathPlan.displaySegments; planeMarks.angles` | 없음 — 발문 공개 조건만 | 정십각형 AC·BJ 교점 P와 CPJ 위치가 주어져야 함 |
| q09-S | `정십각형의 한 내각의 크기는 $\dfrac{180^\circ\times(` | `planeMarks.angles; planeMarks.equalLengths` | 정십각형 내각144°, △ABP 양 끝각18°씩 ⇒ ∠CPJ=144°(①); 맞꼭지각 (해설에서만) | 정십각형 내각144°, △ABP 양 끝각18°씩 ⇒ ∠CPJ=144°(①); 맞꼭지각 |
| q10-P | `직사각형 $ABCD$에서 $\angle ACB=34^\circ$일 때,` | `mathPlan.displaySegments; planeMarks.rightAngles; planeMarks.angles` | 없음 — 발문 공개 조건만 | 직사각형 두 대각선과 ∠ACB 위치를 P로 보여야 함 |
| q14-S | `$\overline{AB}\parallel\overline{CE}$이므로` | `planeMarks.parallels; planeMarks.equalLengths; planeMarks.expressionLabels` | △ABM≡△ECM, C는 DE 중점, △DME24 ⇒ 원래 넓이48, △MCD12, ABMD36cm²(⑤) (해설에서만) | △ABM≡△ECM, C는 DE 중점, △DME24 ⇒ 원래 넓이48, △MCD12, ABMD36cm²(⑤) |
| q15-P | `점 $O$를 중심으로 하는 두 동심원에서 작은 원 위의 점 $P$와 큰` | `mathPlan.displaySegments; planeMarks.regions; planeMarks.expressionLabels` | 없음 — 발문 공개 조건만 | 동심원·점 P,Q·환형 (가)/(나)를 표시해야 함 |
| q17-P | `정사각형 $ABCD$의 외부에 $\overline{AB}=\overlin` | `mathPlan.displaySegments; planeMarks.equalLengths; planeMarks.angles` | 없음 — 발문 공개 조건만 | 정사각형 외부 점 P, DP가 DA와 DB 사이인 순서 관계 필수 |
| q17-S | `정사각형에서 $\angle ADB=45^\circ$이므로 $\angle` | `planeMarks.equalLengths; planeMarks.angles` | ∠PDA=45−21=24, ∠PAD=132, ∠PAB=42, ∠PBA=69°(②); 각 위치 (해설에서만) | ∠PDA=45−21=24, ∠PAD=132, ∠PAB=42, ∠PBA=69°(②); 각 위치 |
| q18-S | `$\overline{OA}=\overline{OC}$이므로` | `planeMarks.equalLengths; planeMarks.angles` | ∠OCA=22, ∠A=44, ∠C=68, ∠ACI=34, ∠OCI=12°(④); 두 중심 차 (해설에서만) | ∠OCA=22, ∠A=44, ∠C=68, ∠ACI=34, ∠OCI=12°(④); 두 중심 차 |
| q19-P | `평행사변형 $ABCD$에서 변 $AB$의 중점을 $M$이라 하고,` | `mathPlan.displaySegments; planeMarks.rightAngles; planeMarks.angles` | 없음 — 발문 공개 조건만 | AB 중점 M·CM 수선발 P와 ∠CDP를 도형으로 |
| q19-S | `$\triangle DCP$에서 $\angle DPC=90^\circ$이` | `planeMarks.rightAngles; planeMarks.angles` | ∠DCP=90−16=74, ∠BCD=24+74=98, ∠ABC=82°(⑤); 수선 방향 (해설에서만) | ∠DCP=90−16=74, ∠BCD=24+74=98, ∠ABC=82°(⑤); 수선 방향 |
| q20-S | `$\angle ABC=x$라 하면 $\overline{AB}=\overl` | `planeMarks.equalLengths; planeMarks.angles` | x=∠ABC, ∠CAD=∠CDA=2x, ∠DCE=3x, ∠CDE=90−3x/2, 2x+(90−3x/2)+71=180 ⇒ x=38°(③); 점 순서/등변 (해설에서만) | x=∠ABC, ∠CAD=∠CDA=2x, ∠DCE=3x, ∠CDE=90−3x/2, 2x+(90−3x/2)+71=180 ⇒ x=38°(③); 점 순서/등변 |
| q21-S | `$\triangle ABD$와 $\triangle CAE$에서` | `planeMarks.rightAngles; planeMarks.angles` | ∠ADB=∠CEA=90, AB=AC, ∠ABD=∠CAE ⇒ △ABD≡△CAE(RHA) (해설에서만) | ∠ADB=∠CEA=90, AB=AC, ∠ABD=∠CAE ⇒ △ABD≡△CAE(RHA) |
| q22-S | `$I$가 내심이므로 $\angle DBI=\angle IBC$,` | `planeMarks.parallels; planeMarks.equalLengths` | DB=DI, EC=EI, ADE 둘레=AB+AC=22; BC=31−22=9cm; 평행/등변 (해설에서만) | DB=DI, EC=EI, ADE 둘레=AB+AC=22; BC=31−22=9cm; 평행/등변 |
| q24-S | `$\triangle ABC$의 넓이에서 $\dfrac{1}{2}\time` | `planeMarks.rightAngles; planeMarks.equalLengths; planeMarks.expressionLabels` | BC=8, △ACD≡△AED(RHA), AE=6, BE=4, BD=8−t, DE=DC=t, (8−t)²=4²+t² ⇒ t=3 (해설에서만) | BC=8, △ACD≡△AED(RHA), AE=6, BE=4, BD=8−t, DE=DC=t, (8−t)²=4²+t² ⇒ t=3 |

- 대상 **14축**, `qNN-problem.plan.json`/`qNN-solution.plan.json` 파일은 **0개 작성**. `caption`, `accessibilityDescription`, `sourceConditions[].condition/mappedTo`, `sourceQuote`, `newVisualInformation`을 실 JSON으로 확정하고, P에는 해답 파생점/값 노출 금지. 임의 좌표로 관계를 맞추거나 표식을 보충하지 않음.
- `ENGINE_CAPABILITY_PENDING` **확정 0건**. 엔진을 돌린 적 없어 기능 지원 여부는 **NOT_DETERMINED**. 향후 실제 계약상 미지원 또는 공식 오류가 확인되면 qid/축, 필수 도형 기능, 재현 조건, **실제 오류 코드**를 그대로 기록하며, 추측한 오류 코드를 만들지 않음.
- 수학 검산은 문서의 항등식·닮음·각도·면적·합동을 문항별 별도 대조했으며 총 47문항 중 38개 주요 산술 등식은 별도 JS 식 평가에서 38/38 참. 이는 공식 Node 테스트 또는 독립 렌더 관측기가 아님.

## 검증 및 보존 경계

- PR 공개 경로 조사: 열린 PR 195개, #956 제외 194개의 변경 파일 경로 총 4,055개를 확인; 이 정확한 stem과 직접 경로 충돌 0. **#956 = 422 `diff_not_available` → `EVIDENCE_DEBT`**; 모든 열린 PR 무충돌이라고 단정하지 않음.
- `AUTHOR_GUIDE.md`를 참조했으나 checkout 없음: 공식 shallow/full lint, 비렌더 Node 테스트, 공식 math/geometry observer, 독립 XML parse, `DRAWN_FEATURE_PARITY`, 정적 feature parity, `git diff --check`/cached diff --check = **ENV_BLOCKED / NOT_RUN**. 원격 Git Blob 일치 검사는 별도로 수행.
- **PLAN_ONLY:** 엔진 수정, 렌더·복구, SVG/PNG 생성, JS 이미지 연결, 학생 화면/인쇄/배포 검증 전부 **NOT_RUN**. 기존 Draft #3964, #4014(q03-S 축 배율), #4017(왕운중 q15 P/S 내용 OPEN), #4020, #4023(매산중 q10 CONTENT_WORDING_OPEN), 타 작업 보존. 거절된 부분 checkout 복원은 재시도/우회하지 않음.
- 이 문서는 **감사 및 재개 지점이지 병합 적격성 증거가 아님**; 공식 plan·표식 검증·lint·비렌더·diff를 충족할 때까지 Draft와 main을 분리 유지.
