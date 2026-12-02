# 2024 매산중 중2 2학기 중간 유사 — P/S 2축 감사 (2026-12-01, 원격 PLAN_ONLY DRAFT)

- 현재 원문: `archive/exams/similar/middle/m2/2mid/24_매산중_2학기_중간_중2_유사.js`; 확인된 Git blob `66ce46a55d5e0756a73b1f44ea72a8fc866c8290`; 기준 `main 652a0279256cff2a2283e2f76a7a12413f704e06`.
- `window.questionBank` q01–q24: **24문항 / 48축**, qid 연속, 전 문항 `standardCourse=중2`, `curriculum=2015`, 정답·해설 누락 0.
- 기존 P SVG **19/19**: JS 경로와 GitHub 자산 일치, 루트 `<svg>`·`role="img"`·`aria-labelledby`·`<title>`·`<desc>`·ID의 **문자열 검사 통과**. XML 파서·실제 선/점/표식·DRAWN_FEATURE_PARITY는 `NOT_RUN`.
- 해설 SVG 참조 0, 공식 `archive/tools/geometry-equation/production/plans/24_매산중_2학기_중간_중2_유사/`는 현재 main에서 404(신규 공식 plan 0). JS 옆 `24_매산중_2학기_중간_중2_유사_plans/`의 19개 P plan은 **레거시**이며 공식 production plan으로 집계하지 않음.
- P/S 판정 합계: **KEEP 19 / EXEMPT 15 / PLAN_REVIEW 14 / BLOCKED_CONTENT 0** (다만 별도 내용 표현 OPEN이 있으면 아래 명시). `PLAN_REVIEW`는 제작·검증 완료가 아니다.

## 전 문항 P/S 개별 판정과 수학 대조

| qid | 문제 P축·근거 | 해설 S축·독립 계산 / 도형 관계 |
| --- | --- | --- |
| q01 | KEEP — 등변 ABC의 꼭짓각 이등분선·BC·D 원본 도형 | EXEMPT — BD=24/2=12, ∠ADC=90°, 합 102 → ③ |
| q02 | KEEP — BC 연장선 D와 외각 112° | EXEMPT — 밑각 180−112=68°, 꼭짓각 44° → ④ |
| q03 | KEEP — AB 중점 M·직선 l·수선발 C,D | PLAN_REVIEW — RHA 대칭으로 AD=BC=14, ∠BMC=180−90−58=32°, 합 46 → ①; 대응 수선·맞꼭지각 강조 |
| q04 | KEEP — 외심 O와 중심각 AOB=116° | EXEMPT — 원주각/외심 관계로 ∠ACB=116/2=58° → ② |
| q05 | KEEP — 외심 및 세 변의 수선발 | EXEMPT — OD와 OE는 일반적으로 같지 않음; ⑤만 항상 참이 아님 |
| q06 | KEEP — 내심 I와 ∠ACI·∠BIC | EXEMPT — ∠ICB=28°, ∠IBC=180−118−28=34° → ① |
| q07 | KEEP — 내심 I·두 수선발과 거리 | EXEMPT — IE=ID=7, ∠BIC=180−36−29=115°, 합 122 → ③ |
| q08 | PLAN_REVIEW — I와 O의 위치·동일한 대칭축을 발문만으로 제시할 P 도형 필요 | PLAN_REVIEW — 밑각 48°, ∠IBC=24°, ∠ABO=42°, ∠OBC=6°, ∠IBO=18° → ④; I/O 관계 |
| q09 | KEEP — 평행사변형 대변·인접각 | EXEMPT — AD=BC=9, ∠D=180−65=115° → ② |
| q10 | KEEP — 평행사변형 판별 조건 다섯 경우 | EXEMPT — ①~④는 충분조건, ⑤의 인접각 보각은 한 쌍의 대변 평행만 보장 → ⑤. 다만 '평행사변형이 아닌 것'은 ⑤도 평행사변형일 수 있어 문구 OPEN |
| q11 | KEEP — 마름모의 대각선과 ∠OBC | EXEMPT — 2x+5=13 ⇒ x=4, ∠B=64°, ∠A=116°, y=58°, 합 62 → ② |
| q12 | KEEP — 직사각형 판별에 쓰는 대각선 O | EXEMPT — 대각선의 수직은 마름모 충분조건, 직사각형 충분조건 아님 → ④ |
| q13 | KEEP — 정사각형 E,F 및 AC·BE·DF 교점 | PLAN_REVIEW — ∠CHD=107°, ∠HCD=45° ⇒ ∠CDH=28°; 합동으로 ∠ABE=28° → ①; 교점 대응 강조 |
| q14 | KEEP — 등변사다리꼴·연장선 E·평행선 AE | PLAN_REVIEW — ADBE 평행사변형, AE=DB=AC ⇒ ∠AEB=∠ACE=39° → ③; 등변 관계 강조 |
| q15 | EXEMPT — 도형 종류만 묻는 명칭 목록 | EXEMPT — 항상 닮음인 두 도형은 정사각형·구·정육각형 → ⑤ |
| q16 | KEEP — 두 정사각뿔의 밑면 대응 변 | EXEMPT — 6:15=2:5 → ④ |
| q17 | KEEP — 닮은 사각형의 대응 변·각 | EXEMPT — EF=20×18/24=15cm, ∠H=360−75−95−80=110° → ② |
| q18 | KEEP — 평행사변형·교점 F·점 E | PLAN_REVIEW — AF:CF=2:3 ⇒ AE=30×2/3=20, ED=30−20=10cm → ⑤; 닮음 대응선 강조 |
| q19 | KEEP — 직사각형 안의 E,F 및 연장선 교점 H | PLAN_REVIEW — BE=12, CE=9, BF=6, AF=12, AH=12×12/6=24cm → ①; 두 닮음 삼각형 분리 |
| q20 | KEEP — 정삼각형 내부의 D,E 및 ∠ADE | PLAN_REVIEW — BD:DC=3:1, AB=4단위, EB=3/4, AE=13/4 ⇒ 13:3 → ③; AA 대응 강조 |
| q21 | PLAN_REVIEW — 서답형 ① BA 연장선 D·E, ② DE 접기와 점의 겹침을 구분한 P 패널 필요 | PLAN_REVIEW — ① ∠CAD=52°, ∠DCE=26+52=78°; ② x+21=(180−x)/2 ⇒ x=46°; 두 수준 별개 패널 |
| q22 | PLAN_REVIEW — 서답형 ② 원호 AC·현 AC·중심 O의 원활꼴 관계를 제시할 도형 필요 | PLAN_REVIEW — ① x=(180−56−68)/2=28; ② ∠AOC=360−128−142=90°, 원활꼴 넓이 9π−18cm² |
| q23 | PLAN_REVIEW — 서답형 두 마름모의 대각선·P 분할 관계 필요 | PLAN_REVIEW — ① 24×14/2=168cm²; ② 마름모 140cm², △DBC 70, 3/5분할로 △DBP=42cm² |
| q24 | KEEP — 직각삼각형의 수선발 H와 20·16 길이 | EXEMPT — BC=AB²/BH=400/16=25, CH=25−16=9cm |

## 내용 관련 주의

q10: ⑤의 인접각 62°·118°는 평행사변형의 **충분조건이 아니지만**, 실제 평행사변형도 해당 조건을 만족할 수 있다. 발문 ‘평행사변형이 아닌 것은’은 ‘평행사변형임을 보장하지 않는 것은’으로 읽어야 정답이 유일하므로 **CONTENT_WORDING_OPEN**으로 별도 기록(원문 수정하지 않음).

## 공식 production plan 제작 대상 (현 사이클 미작성)

- P축: q08-P, q21-P, q22-P, q23-P.
- S축: q03-S, q08-S, q13-S, q14-S, q18-S, q19-S, q20-S, q21-S, q22-S, q23-S.
- 각 `PLAN_REVIEW` 행의 계산과 관계를 실제 렌더 필드(점·선·같은 길이·직각·각도·닮음 대응)에 매핑한 **공식 실행형** `qNN-problem.plan.json` / `qNN-solution.plan.json`이 필요하다. 문제 그림은 답·풀이 파생점을 숨기고, 두 수준이 섞인 문항은 별도 패널로 분리한다.
- 최신 `AUTHOR_GUIDE.md`의 `construction-spike-v1` / `PLANE_FIGURE_v1` / `planeMarks` / `POLAR_POINT` / 필요시 `composite-panels-v1`을 우선 검토한다. 특정 필드·라벨·관계가 실제 지원되지 않음을 공식 엔진 오류/계약으로 확인한 경우에만 qid별 `ENGINE_CAPABILITY_PENDING`과 필요 기능·오류 코드를 기록한다. **이번에는 엔진 실행이 없으므로 지원/미지원 판정을 확정하지 않는다.**

## 검증 및 경계

- 원문과 정답·해설을 바탕으로 위 표의 각 qid 핵심 수학 계산·성질을 문서 수준에서 대조했다. 공식 수학 자동 검산, 공식 `plan-lint` shallow/full, 관련 비렌더 Node 테스트, XML·정적 `DRAWN_FEATURE_PARITY`, `git diff --check` 및 `git diff --cached --check`는 **환경상 NOT_RUN**.
- 신규 실행형 plan JSON이 없어 `sourceQuote`(capability 허용 시 현행 JS 연속 12–40자), `sourceConditions[].mappedTo`(실제 경로), `newVisualInformation`의 신규 plan 유효성은 **N/A — PASS 아님**. 후속 계획의 모든 주어진 조건과 그려진 표식의 일치 검사를 누락하지 말 것.
- 공식 plan 미완료·필수 검사 미실행으로 **Draft 유지 / 정상 PR 전환·main 병합 금지**. 현재 작업환경에는 Git 체크아웃이 없고 거절된 부분 체크아웃 복원은 재시도하거나 우회하지 않았다.
- 기존 JS·SVG·PNG·메타·4-slot·레거시, Draft #3964·#4014·#4017·#4020, #4014 q03-S 축 배율, #4017 왕운 q15 P/S 내용 OPEN, #956 EVIDENCE_DEBT, 기타 OPEN과 타 작업은 불변.
- 엔진 개발/수정, SVG/PNG 생성·렌더·복구, JS 이미지 연결, 학생 화면·모바일·인쇄/A4·출고·배포 검증: **NOT_RUN(사용자 지시상 제외)**.

## 2026-12-01 후속 실행형 plan 4축 (Draft 유지)

- 최초 감사의 `공식 plan 0 / PLAN_REVIEW 14`는 당시 시점의 기록이다. 현행 추가: `q18-solution.plan.json` 및 `q19-solution.plan.json`, `q23-problem.plan.json`, `q23-solution.plan.json` **4개 실행형 초안**. 매산중 잔여 PLAN_REVIEW **10축**, 신흥중 잔여 5축, 두 시험지 전체 잔여 **15/20축** (신흥 q15-S 기존 1개 포함).
- q18-S: 예시 실현 A(0,0), B(-14,-12), C(16,-12), D(30,0), E(20,0), F(32/5,-24/5); AF=8, CF=12, BC=30, AD=30, AE=20, ED=10. AD∥BC, 두 삼각형의 닮음과 2:3 길이비를 선분·각 호·평행·치수 필드에 연결.
- q19-S: 직사각형 A(0,0), B(18,0), C(18,21), D(0,21), E(18,12), F(12,0)와 두 연장선의 교점 H(0,-24). DE⊥EF, BE:CE=12:9=4:3, BF=6, AF=12, AH=24를 두 단계 AA 닮음으로 대조.\n- q23-P/S: 소문항 ① AO=12, BO=7 → AC=24, BD=14, 넓이 168cm². 소문항 ② AC=14, BD=20, BP:PC=3:2 → 마름모 넓이 140cm², △DBC 70cm², △DBP 42cm². P는 주어진 조건만 보이고, S는 파생 대각선 길이 및 같은 높이 삼각형의 넓이 분할 영역을 보인다. 2개 평면 패널은 `composite-panels-v1` 공식 구조를 따른다.
- 3개 JSON 정적 파싱 및 현행 JS `content`/`solution` 연속 `sourceQuote` **28/28** (각 12~40자), 실제 객체 경로 `mappedTo` **54/54**, `newVisualInformation` 4/4 존재. 좌표 거리·내분비·각도와 넓이 독립 산술 대조 불일치 0. 원격 파일 readback은 별도 보고.
- 읽기 전용 재사용 worktree의 **과거 판본 공식 엔진**을 명시적으로 선택한 `plan-lint.cjs --shallow --engine` 검사는 신규 4/4 OK. 이 결과는 최신 HEAD의 현행 엔진 전체 검증 PASS가 아니다. 동일 과거 판본의 full lint는 `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf` 누락으로 **ENV_BLOCKED/NOT_RUN**. 관련 비렌더 계약 테스트(과거 판본의 plane-panels/composite-expand-optional-fields/construction-node-fields)는 18/18 PASS지만 본 4개 JSON의 현행 비렌더 테스트를 대체하지 않는다.
- 실제 SVG 렌더·독립 observer·최종 DRAWN_FEATURE_PARITY 및 원격 PR base..HEAD의 공식 로컬 `git diff --check`·`git diff --cached --check`는 **NOT_RUN**. 신규 파일의 독립 정적 기하 검사만 수행했고 픽셀/라벨 배치 PASS를 주장하지 않는다. 기존 거절·취소된 체크아웃 복원은 재시도·우회하지 않았다.
- **Draft·병합 보류**: 현행 엔진/공식 글꼴 의존성으로 shallow/full lint 및 관련 비렌더 테스트를 마치고, PR diff와 충돌·정적 패리티를 검토한 후 정상 Ready/merge를 판단할 것. `#956` EVIDENCE_DEBT, 매산 q10 CONTENT_WORDING_OPEN, `#4032` 왕운중 q22 A–P–Q–C, 다른 Draft·WIP·OPEN 불변. 엔진 코드·렌더·이미지·JS·학생 화면·인쇄·배포 작업 없음.
