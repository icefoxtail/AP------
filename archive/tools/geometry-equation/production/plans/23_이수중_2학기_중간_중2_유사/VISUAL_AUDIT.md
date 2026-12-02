# 2023 이수중 중2 2학기 중간 유사 — 전 24문항 P/S 독립 감사 (PLAN_ONLY / 원격 제한)

- 현행 출처: `archive/exams/similar/middle/m2/2mid/23_이수중_2학기_중간_중2_유사.js`, blob `5a936401f736cfc735e9d45fb5cc812cf2a08e09`, 최신 확인 `main fe0c011b062dd4cbcf98342b8ae0886a180f73a1`.
- `window.questionBank` 실제 24문항(q01–q24), 중2·2015 교육과정 24/24, 정답·해설 공란 0. 전 문항 발문과 해설을 각각 확인해 48축을 따로 판정.
- 문제 SVG 23개: JS 참조 및 `archive/assets/images/23_이수중_2학기_중간_중2_유사/` 원격 실물 23/23 일치. 읽은 기존 SVG의 `role=img`, title/desc, `aria-labelledby` 참조, 요소 `id` 유일성, 닫는 태그 23/23 문자열 기반 정적 검사 PASS. **XML 파서·실제 DRAWN_FEATURE_PARITY·픽셀은 NOT_RUN**.
- 해설 SVG 0개. `production/plans/23_이수중_2학기_중간_중2_유사/` 공식 디렉터리는 현행 main에서 404. JS 인접 `_plans`는 레거시로 간주하며 이 공식 생산 plan 집계에 넣지 않음.
- 분류: `KEEP` 기존 P 자산 유지, `EXEMPT` 텍스트로 핵심 관계 전달 충분, `PLAN_REVIEW` 그림의 새로운 교육적 정보를 검토할 생산 후보(제작 완료 아님), `BLOCKED_CONTENT` 기존 내용 모순/미결정으로 plan을 만들지 않음. 미작성 `PLAN_REVIEW`를 PASS로 간주하지 않음.

| qid | P축 | S축·독립 수학 대조 |
| --- | --- | --- |
| 01 | KEEP | EXEMPT — 밑각 56°·56°, 꼭짓각 68°; ③ |
| 02 | KEEP | EXEMPT — B=C=52°이므로 AB=AC=8cm; ① |
| 03 | KEEP | EXEMPT — RHS ①·④, RHA ②·③, ⑤만 홀로 남음 |
| 04 | KEEP | PLAN_WRITTEN — 공식 검사 NOT_RUN; — 서로 반대쪽에 붙인 두 직각삼각형의 평각→밑각→RHA 증명 도판; ② |
| 05 | KEEP | EXEMPT — ∠BIC=119°=90°+A/2 ⇒ A=58°; ④ |
| 06 | KEEP | EXEMPT — 외심 반지름 등거리, ∠OCA=17°; ② |
| 07 | KEEP | EXEMPT — 접선 길이 BD=BE=x, (11−x)+(14−x)=9 ⇒ x=8 |
| 08 | KEEP | EXEMPT — CD=7, OC=5, OD=8 ⇒ 둘레 20cm; ③ |
| 09 | KEEP | EXEMPT — 평행사변형 이웃각 보각 x=58, 맞은변 y=9; ⑤ |
| 10 | KEEP | EXEMPT — ④ 등변사다리꼴 조건만으로는 평행사변형 아님 |
| 11 | KEEP | EXEMPT — 마름모 대각선 수직이등분 x=11, y=26 ⇒ 합 37 |
| 12 | KEEP | EXEMPT — 직사각형 OB=OC, ∠BDC=52°; ② |
| 13 | KEEP | EXEMPT — 등변사다리꼴 BD=AC=14, y=5, x=42 ⇒ 47 |
| 14 | KEEP | EXEMPT — 평행선 절편비 x:(12−x)=4:5 ⇒ x=16/3; ⑤ |
| 15 | KEEP | EXEMPT — 닮음비3:4는 각도비에 적용 불가, 틀린 ④ |
| 16 | EXEMPT | EXEMPT — 사각기둥 겉넓이 20×(5/2)²=125cm²; ② |
| 17 | KEEP | EXEMPT — 삼각기둥 밑넓이4×9=36, 부피36×8=288cm³; ① |
| 18 | KEEP | EXEMPT — AD:AC=AE:AB=1:2, DE:CB=1:2 ⇒ BC=10cm; ③ |
| 19 | KEEP | EXEMPT — AD:AB=8:12=2:3, DE:BC=10:15; ④ |
| 20 | KEEP | EXEMPT — 중선 여섯 등넓이 삼각형, 꼭짓점 등거리는 외심; ⑤ |
| 21 | KEEP | PLAN_WRITTEN — 공식 검사 NOT_RUN; — ∠BOC=2∠A=148°, ∠BIC=90°+A/2=127°; 외심·내심 S 비교 후보 |
| 22 | KEEP | PLAN_WRITTEN — `q22-solution.plan.json` (공식 lint/출력 NOT_RUN), △ADE≡△CDE(SAS), ∠DCE=24°, 외각 ∠BEC=69° |
| 23 | KEEP | PLAN_WRITTEN — 공식 검사 NOT_RUN; — 12h=84 ⇒ h=7, ED=BF=4, EBFD 평행사변형 넓이28; 면적 S 후보 |
| 24 | KEEP | EXEMPT — AB²=BD·BC, 144=9BC ⇒ BC=16, CD=7 |

## 집계·후속 plan 설계

- P 24축: KEEP 23 / EXEMPT 1. S 24축: EXEMPT 20 / PLAN_REVIEW 4.
- `q04-S`: 붙인 두 직각삼각형의 평각(180°), 이등변의 밑각, RHA 조건을 연결. 기존 P 도판 유지, 해설 한 단계씩 이해를 돕는 별도 `PLANE_FIGURE_v1` 후보.
- `q21-S`: 외심과 내심의 관계 `∠BOC=148°`·`∠BIC=127°`. 풀이에 사용한 위치/각도에 맞는 분리 또는 합성 도판 검토(외심이 항상 삼각형 안에 있다고 가정하지 말 것).
- `q22-S`: △ADE≡△CDE(SAS)에서 ∠DCE=24°, 외각 ∠BEC=69°로 가는 두 단계. 정사각형·대각선·각 표식의 해설 전용 도판 후보.
- `q23-S`: 이등변삼각형 ABE·DCF, ED=BF=4, 높이7, 평행사변형 EBFD 넓이28을 나타내는 해설 도판 후보. 주어진 길이와 풀이로 얻은 길이를 P·S에 혼용하지 말 것.
- q21-S의 현재 텍스트 증명은 외심 O가 ∠B와 ∠C 내부를 가르는 형태를 전제하므로, 특정 모양에 한정하지 않는 중심각 정리로 검산한 뒤 도판을 정한다. 수치 답 148°/127°는 별도로 타당함.

## 검증·보존

- `PLAN_REVIEW`는 공식 plan을 아직 작성·출고하지 않은 상태이며, 현행 `AUTHOR_GUIDE.md` 3-8의 `PLANE_FIGURE_v1`, `planeMarks`, `POLAR_POINT` 등의 지원 범위를 문서 수준에서 확인했을 뿐 각 qid 실증은 NOT_RUN. 확정 `ENGINE_CAPABILITY_PENDING` 0건. 실제 미지원이 발견되면 필요한 연산과 실제 거절 코드·qid·축을 명시하되 엔진은 수정하지 말 것.
- 신규 `plan.json` 0개: 로컬 저장소가 없고 앞서 정책상 거부된 부분 체크아웃을 재시도/우회하지 않으므로 공식 shallow/full lint·비렌더 Node 테스트를 실증할 수 없다. 불확실한 plan을 검증된 것처럼 생산 파일로 올리지 않는다.
- `sourceQuote` 12~40자, `sourceConditions.mappedTo`의 실제 JSON 경로, `newVisualInformation`은 **후속 제작 시 검사 필요 / 현재 N/A**. 공식 shallow/full lint·수학 자동검사·XML 파서/신규 정적 패리티·git diff 및 cached diff 모두 **NOT_RUN**.
- 기존 JS·SVG·PNG·메타·4-slot·레거시 `_plans`, Draft #4014·#3964, #956 EVIDENCE_DEBT 및 타 작업 보존. 엔진 변경, 렌더·복구, PNG/SVG 생성, JS 이미지 연결, 학생 화면·모바일·A4·인쇄·배포 검증 전부 **NOT_RUN**.

### 2026-12-02 후속 — q22-S PLAN_WRITTEN (Draft)

- 실제 production JSON 1개 추가: `q22-solution.plan.json`, commit `9cc50539557f1acb7a85a91cc29773f86e35d4d5`, Git blob `d3a27f01d23ea27ea0eab747dfa3216a16f6c16b`, 원격 내용 exact. 현행 JS main/초안 blob `5a936401f736cfc735e9d45fb5cc812cf2a08e09` 일치. 현행 AUTHOR_GUIDE `20ffcaf22119e78134ba6cd307d3a0351afd8637` §3-8 기반.
- 대표 정사각형 A(0,10), B(0,0), C(10,0), D(10,10); POLAR_POINT/LINE_THROUGH/LINE_INTERSECTION으로 E를 계산하도록 선언. 독립 계산 E=(6.919320175...,6.919320175...), AD=CD=10, B-E-D 순서, ∠DAE=∠DCE=24°, ∠ADE=∠CDE=45°, ∠BEC=69°. 각 5/5 수치 일치, sourceQuote 6/6 연속 인용 12~40자, mappedTo 17/17 실재. 공식 엔진의 해당 연산 실행이나 출력 패리티 PASS를 주장하지 않는다.
- 이수중 기존 PLAN_REVIEW 4축 중 1개 작성, 미작성 q04-S/q21-S/q23-S 3축. 왕운중 4축은 그대로, q15 P/S CONTENT_CONFLICT_SOURCE OPEN 유지. #4017 기존 mergeable=false, main 253커밋 전진 비교 응답 300파일 한도 때문에 충돌 전수 판정 미완료. 정상 PR 전환/병합 금지.
- 허용된 완전 Git 체크아웃 없음, 과거 거절·취소 복원 재시도·우회 없음. 공식 shallow/full lint, 비렌더 테스트, 정규 Git diff, DRAWN_FEATURE_PARITY, 렌더·SVG/PNG 생성·JS 연결·화면·인쇄·배포 NOT_RUN. 기존 자산과 JS 및 타 Draft 보존.


### 2026-12-02 후속 PLAN_ONLY
- q04-S: 실제 JSON blob f24b18b94f11dd1b2e22d8bb142fc3707aae5d62; 원격 exact true; sourceQuote 4/4, mappedTo 9/9, 독립 수학 수치 5/5.
- q23-S: 실제 JSON blob 65dfce4408bdef3fbbcca35f88d439c2d28517ce; 원격 exact true; sourceQuote 5/5, mappedTo 11/11, 독립 수학 수치 13/13.
- 실제 현행 AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 §3-8. 공식 shallow/full lint·비렌더 테스트·정규 Git diff·출력 패리티 NOT_RUN. 기존 JS/자산·타 PR 보존.


### 2026-12-02 q21-S 후속
- q21-solution.plan.json blob 634ffa882697ab7cca44b319439e0fc271e9ed8e; 원격 exact true, sourceQuote 4/4, mappedTo 10/10, 독립 수치 12/12. AUTHOR_GUIDE §3-16의 columns:1 및 §3-8, 동일 대표 삼각형 두 패널로 외심/내심을 분리했다. 공식 lint·비렌더 테스트·정규 Git diff·출력 패리티 NOT_RUN.
