# 2023 왕운중 중2 2학기 중간 유사 — 전 24문항 P/S 독립 감사 (PLAN_ONLY / 원격 제한)

- 현행 출처: `archive/exams/similar/middle/m2/2mid/23_왕운중_2학기_중간_중2_유사.js`, blob `4cae057b504e264bf93e5138c91f3993b773b726`, 최신 확인 `main fe0c011b062dd4cbcf98342b8ae0886a180f73a1`.
- `window.questionBank` 실제 24문항(q01–q24), 중2·2015 교육과정 24/24, 정답·해설 공란 0. 전 문항 발문과 해설을 각각 확인해 48축을 따로 판정.
- 문제 SVG 19개: JS 참조 및 `archive/assets/images/23_왕운중_2학기_중간_중2_유사/` 원격 실물 19/19 일치. 읽은 기존 SVG의 `role=img`, title/desc, `aria-labelledby` 참조, 요소 `id` 유일성, 닫는 태그 19/19 문자열 기반 정적 검사 PASS. **XML 파서·실제 DRAWN_FEATURE_PARITY·픽셀은 NOT_RUN**.
- 해설 SVG 0개. `production/plans/23_왕운중_2학기_중간_중2_유사/` 공식 디렉터리는 현행 main에서 404. JS 인접 `_plans`는 레거시로 간주하며 이 공식 생산 plan 집계에 넣지 않음.
- 분류: `KEEP` 기존 P 자산 유지, `EXEMPT` 텍스트로 핵심 관계 전달 충분, `PLAN_REVIEW` 그림의 새로운 교육적 정보를 검토할 생산 후보(제작 완료 아님), `BLOCKED_CONTENT` 기존 내용 모순/미결정으로 plan을 만들지 않음. 미작성 `PLAN_REVIEW`를 PASS로 간주하지 않음.

| qid | P축 | S축·독립 수학 대조 |
| --- | --- | --- |
| 01 | KEEP | EXEMPT — 원기둥의 겉넓이비 4²:7²=16:49; ② |
| 02 | EXEMPT | EXEMPT — 밑각 이등분선의 대변 수직이등분 성립하지 않음; ④ |
| 03 | KEEP | EXEMPT — ①의 세 각 65°·45°·70°; 나머지는 두 각 같음 |
| 04 | EXEMPT | EXEMPT — 정오각형은 항상 닮음; ⑤ |
| 05 | KEEP | EXEMPT — 평행사변형의 두 대각선이 길이 같고 수직 ⇒ 정사각형; ③ |
| 06 | EXEMPT | EXEMPT — 외심은 세 꼭짓점 등거리, 내심은 세 변 등거리; ② |
| 07 | KEEP | PLAN_WRITTEN — 공식 검사 NOT_RUN; — ∠BOD=θ, ∠COE=3θ ⇒ 호 CE=24π; 원호 관계 S 도판 후보 |
| 08 | KEEP | EXEMPT — ∠BCD=66°, x=38°; ④ |
| 09 | KEEP | EXEMPT — 내심 수선의 발 및 RHS 합동; △AID·△BID는 일반적으로 합동 아님; ③ |
| 10 | KEEP | EXEMPT — 직각삼각형 RHA, OP는 빗변이라 OP>OB; ⑤ |
| 11 | KEEP | EXEMPT — AB=CD=9, ABEF 마름모의 둘레 36cm; ① |
| 12 | KEEP | EXEMPT — 149=90+∠BIC/2, ∠A=56°; ② |
| 13 | KEEP | EXEMPT — 닮음비 2:1, 대응각 비교의 틀린 보기 ④ |
| 14 | KEEP | PLAN_WRITTEN — 공식 검사 NOT_RUN; — EF∥BD, DF/DC=BE/BC ⇒ △ABE=△AFD=△DBF; ②·⑤, 면적 대응 S 후보 |
| 15 | BLOCKED_CONTENT | BLOCKED_CONTENT — 조건 부족·해설 각 추론 불성립. 자세한 반례는 아래 OPEN 참조 |
| 16 | KEEP | EXEMPT — ∠A=84°, ∠IAC=42°, ∠HAC=28° ⇒ ∠IAH=14°; ① |
| 17 | EXEMPT | EXEMPT — 사각형 판정: 민준·도윤 참; ⑤ |
| 18 | KEEP | EXEMPT — BD의 수직이등분선과 직사각형 대각선으로 EBFD 마름모; ③ |
| 19 | KEEP | EXEMPT — ④ 한 쌍의 평행변 외의 두 변만 같은 등변사다리꼴 반례 |
| 20 | KEEP | EXEMPT — 외심의 반지름·수선, ∠BOC=94°, ∠BOD=47°; ② |
| 21 | KEEP | EXEMPT — 2x−1=x+6 ⇒ x=7; 3y−2=14−y ⇒ y=4 |
| 22 | KEEP | BLOCKED_CONTENT — AB=AC=9이면 최대 넓이 40.5cm²; 63cm² 불가능. 기존 JS·P 유지, S plan 미작성. |
| 23 | KEEP | PLAN_WRITTEN — 공식 검사 NOT_RUN; — ∠DAC=60°, 이등분 30°, AD∥BE ⇒ ∠E=30°; 각 대응 S 후보 |
| 24 | KEEP | EXEMPT — 외접 R=10, 내접 r=4, 차의 넓이 84πcm² |

## 집계·후속 plan 설계

- P 24축: KEEP 19 / EXEMPT 4 / BLOCKED_CONTENT 1. S 24축: EXEMPT 19 / PLAN_REVIEW 4 / BLOCKED_CONTENT 1.
- `q07-S`: 원에서 ∠BOD=θ, ∠COE=3θ 및 호 길이 8π→24π. `construction-spike-v1 / PLANE_FIGURE_v1`의 원·호·각 표식 기능 검토. 풀이에서 얻은 호 비례를 나타내되 문제 P의 기존 SVG를 대체하지 말 것.
- `q14-S`: EF∥BD와 세 삼각형 △ABE·△AFD·△DBF의 넓이 대응. `planeMarks`의 선분·평행 표식 및 필요할 때만 면적 의미 색 구분 검토.
- `q22-S`: △ABP·△ACP의 넓이 합으로 PM+PN=14를 구하는 관계. 수선의 발·두 삼각형을 보여 주는 평면도형 검토.
- `q23-S`: 평행선 엇각과 이등분 각(30°)을 한 단계씩 보이는 평면도형 검토.

### CONTENT_CONFLICT_SOURCE — q15 P/S OPEN

- 주어진 `∠ABH=48°`, `∠CBH=24°`, `∠AHB=90°`, `E=CD의 중점`, `∠BCE=108°`에서는 `B,H,E`가 일직선이라는 조건이 없다. 현행 해설의 `∠CBE=24°` 전제는 `∠CBH=24°`에서 따라오지 않는다.
- 직접 반례: A=(0,0), B=(1,0), D=L(cos108°, sin108°), C=B+D, H≈(0.552264,0.497261). L=1과 L=2 모두 H는 평행사변형 ABCD 내부에 있고 위 모든 주어진 각 조건을 만족한다. 그러나 `∠ADH≈44.216°`와 `21.796°`로 달라진다. 따라서 정답 48°는 현재 발문만으로 유일하지 않다.
- JS·정답·해설 수정은 본 PLAN_ONLY 범위 밖. 두 축 모두 BLOCKED_CONTENT로 두고 별도 내용 교정 작업에 인계. 누락 조건을 추정해 SVG plan에 추가하지 않는다.

## 검증·보존

- `PLAN_REVIEW`는 공식 plan을 아직 작성·출고하지 않은 상태이며, 현행 `AUTHOR_GUIDE.md` 3-8의 `PLANE_FIGURE_v1`, `planeMarks`, `POLAR_POINT` 등의 지원 범위를 문서 수준에서 확인했을 뿐 각 qid 실증은 NOT_RUN. 확정 `ENGINE_CAPABILITY_PENDING` 0건. 실제 미지원이 발견되면 필요한 연산과 실제 거절 코드·qid·축을 명시하되 엔진은 수정하지 말 것.
- 신규 `plan.json` 0개: 로컬 저장소가 없고 앞서 정책상 거부된 부분 체크아웃을 재시도/우회하지 않으므로 공식 shallow/full lint·비렌더 Node 테스트를 실증할 수 없다. 불확실한 plan을 검증된 것처럼 생산 파일로 올리지 않는다.
- `sourceQuote` 12~40자, `sourceConditions.mappedTo`의 실제 JSON 경로, `newVisualInformation`은 **후속 제작 시 검사 필요 / 현재 N/A**. 공식 shallow/full lint·수학 자동검사·XML 파서/신규 정적 패리티·git diff 및 cached diff 모두 **NOT_RUN**.
- 기존 JS·SVG·PNG·메타·4-slot·레거시 `_plans`, Draft #4014·#3964, #956 EVIDENCE_DEBT 및 타 작업 보존. 엔진 변경, 렌더·복구, PNG/SVG 생성, JS 이미지 연결, 학생 화면·모바일·A4·인쇄·배포 검증 전부 **NOT_RUN**.


### 2026-12-02 후속 PLAN_ONLY
- q14-S: 실제 JSON blob 224c3a53aa7e620c5cceaa77adf20e50cdf5031d; 원격 exact true; sourceQuote 4/4, mappedTo 8/8, 독립 수학 수치 3/3.
- q22-S CONTENT_CONFLICT_SOURCE: ∠B=∠C, AB=AC=9이므로 S=(81/2)sin A≤40.5cm²<63cm². 기존 계산 14cm를 실제 도형으로 작도할 수 없다. JS·기존 P 및 q15 P/S 충돌 보존.
- 실제 현행 AUTHOR_GUIDE blob 20ffcaf22119e78134ba6cd307d3a0351afd8637 §3-8. 공식 shallow/full lint·비렌더 테스트·정규 Git diff·출력 패리티 NOT_RUN. 기존 JS/자산·타 PR 보존.


### 2026-12-02 후속 — 원·평행사변형 해설 plan
- q07-S: blob bf3188f4c51651f7219f97ef5987e025a173c919, exact true; sourceQuote 5/5, mappedTo 11/11, 수학 수치 12/12.
- q23-S: blob 69c1ab790e770b3285a7aae6e170a1383554a689, exact true; sourceQuote 4/4, mappedTo 13/13, 수학 수치 8/8.
- 원문 JS/기존 자산 보존. 공식 lint·비렌더 테스트·정규 diff·출력 패리티 NOT_RUN. q15 및 q22 내용 충돌 보존.
