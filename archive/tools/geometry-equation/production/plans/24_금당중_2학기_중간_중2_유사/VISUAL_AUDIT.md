# 2024 금당중 중2 2학기 중간 유사 — P/S 전 문항 독립 감사 (원격 PLAN_ONLY, 2026-12-01)

- 원문: `archive/exams/similar/middle/m2/2mid/24_금당중_2학기_중간_중2_유사.js`, blob `a1d84dfa10274fa57bdc6a226c2fccdaca9f380f`, 조회 기준 `main 2dfe80142abcb8970371c5a46e1e4d0131f37641`.
- `window.questionBank` q01–q25: 총 25문항·50축, 전 문항 `standardCourse=중2`, `curriculum=2015`, 정답/해설 비어 있는 문항 없음(원격 JS JSON 읽기).
- 기존 문제 SVG 10개: JS 참조·원격 자산 목록 10/10 일치. 각 원문에서 SVG 루트 `role=img`, `title`, `desc`, `aria-labelledby` 참조 대상, 고유 SVG `id`, 닫는 태그의 **문자열 기반 정적 검사 10/10 PASS**. XML parser·좌표/표식의 실제 `DRAWN_FEATURE_PARITY`는 NOT_RUN.
- 해설 SVG 참조 0. 현행 main의 정확 stem 공식 `production/plans/24_금당중_2학기_중간_중2_유사/`는 404(없음). JS 옆 `_plans` 10개는 레거시이며 공식 plan 수에 포함하지 않음.
- 판정: `KEEP` 기존 문제 자산 보존, `EXEMPT` 실제 설명 관계가 수식·텍스트로 충분, `PLAN_REVIEW` 시각적으로 새 정보를 제공할 production plan 후보(아직 미제작). 현재 미지원 확정 증거가 없어 `ENGINE_CAPABILITY_PENDING`은 0건이며, 임의로 미지원 PASS 또는 NONE이라고 결론짓지 않음.

| qid | 문제 P축·근거 | 해설 S축·독립 수학 검산 및 필요성 |
| --- | --- | --- |
| q01 | KEEP — 대응 삼각형 표식 보존 | EXEMPT — 닮음 2:1로 EF=9, DF=8, DE=7 ⇒ 둘레24 → ③ |
| q02 | EXEMPT — 대표 도형을 그리면 반례 선택에 편향 | EXEMPT — 꼭짓각/밑각을 구별하지 않은 이등변삼각형은 같은 한 각만으로 닮음 미확정 → ② |
| q03 | PLAN_REVIEW — 중점 M·MN∥BC·N 위치를 조건만으로 보여 줄 삼각형 필요 | EXEMPT — AM=9/2, MN=13/2 ⇒ 합11 → ① |
| q04 | KEEP — 두 삼각기둥 대응 모서리 표식 보존 | EXEMPT — 대응 모서리 3:6, 부피비 1:8 ⇒ 15×8=120 → ④ |
| q05 | PLAN_REVIEW — B·C 바깥 연장 D·E와 BC∥DE를 정확히 보여 줄 도식 필요 | EXEMPT — AB=10, 비 2:3 ⇒ BC=8, AC/(AC+4)=2/3 ⇒ AC=8; 둘레26 → ⑤ |
| q06 | KEEP — A,F,E,C 순서와 두 평행선 보존 | PLAN_REVIEW — DF∥BE로 AD:DB=AF:FE=2:1, DE∥BC로 AE:EC=2:1 ⇒ EC=6 → ② |
| q07 | KEEP — 세 중선과 무게중심 보존 | PLAN_REVIEW — 중선 비 AG:GD=2:1, CG:GF=2:1; ①·⑤ 거짓. AFGE·GBC 넓이는 각 ABC의 1/3 → ①·⑤ |
| q08 | KEEP — 중선 AD·DC 중점 E·EF∥DA 보존 | PLAN_REVIEW — AG=16 ⇒ AD=24, △ADC에서 EF가 중점연결선 ⇒ EF=12 → ④ |
| q09 | KEEP — 중점 D·E와 무게중심 G 보존 | PLAN_REVIEW — DE∥BC, A와 G의 DE까지 높이 h/2:h/6=3:1 ⇒ 36/3=12 → ① |
| q10 | KEEP — 접는 선 BE와 C→C′ 위치 보존 | PLAN_REVIEW — 접기로 BC′=BC=15, AC′=√(15²−12²)=9, DC′=15−9=6 → ③ |
| q11 | KEEP — 연결된 직각삼각형 ABC·BCD 보존 | EXEMPT — BC=√(17²−8²)=15, CD=√(25²−15²)=20, 합35 → ⑤ |
| q12 | EXEMPT — 연립방정식의 형식 판별 | EXEMPT — 2x+5y=9만 두 미지수 일차방정식 → ② |
| q13 | EXEMPT — 자연수 해의 대수 열거 | EXEMPT — 5x+2y=29의 양의 정수해 (1,12),(3,7),(5,2) 3개 → ③ |
| q14 | EXEMPT — 두 순서쌍 대입 | EXEMPT — (1,3) 대입 a=3, (p,−p/3) 대입 2p=12 ⇒ a+p=9 → ④ |
| q15 | EXEMPT — 각 연립식의 대입 확인 | EXEMPT — (2,−1) 대입 시 ① 두 식 4와 5 모두 성립 |
| q16 | EXEMPT — 대수적인 연립 계산 | EXEMPT — 정리 x+y=3, 2x+3y=7 ⇒ (2,1) → ⑤ |
| q17 | EXEMPT — 직선식 공통해 대입 | EXEMPT — y=2x, x+3y=7 ⇒ (1,2), 4−2a=10 ⇒ a=−3 → ② |
| q18 | EXEMPT — 소수·분수 계수 소거 | EXEMPT — 3x+y=12, 2x−y=3 ⇒ (3,3), 합6 → ③ |
| q19 | EXEMPT — 가위바위보 횟수 연립식 | EXEMPT — 민호 승 w·패 l: 2w−l=7, 2l−w=−2 ⇒ (4,1), 총5 → ① |
| q20 | EXEMPT — a,b 교환한 연립식 역산 | EXEMPT — 계수 교환 후 (1,−2)로 a=3,b=−1; 원식 3x+y=5, −x+3y=5 ⇒ (1,2) → ④ |
| q21 | EXEMPT — 네 함수 대입 비교 | EXEMPT — f(2)=5는 ㄴ, ㄷ, ㄹ 세 함수 → ⑤ |
| q22 | KEEP — BD 중점 O·EO⊥BD·DE와 BC 보존 | PLAN_REVIEW — 직각·평행으로 △DOE∼△BCD, DO:BC=10:16=5:8, EO=12×5/8=15/2 |
| q23 | KEEP — 사다리꼴·두 대각선·평행 EF 및 P,Q 보존 | PLAN_REVIEW — EP=9×1/3=3, EQ=18×2/3=12, PQ=9 |
| q24 | EXEMPT — 두 물품 가격 연립식 | EXEMPT — 15x+5y=33000, 12x+8y=31200 ⇒ 3x+y=6600, 3x+2y=7800 ⇒ (1800,1200) |
| q25 | EXEMPT — 네 일차방정식의 공통해 | EXEMPT — 2x−3y=17 및 −3x+2y=−18 ⇒ (4,−3); a=3,b=4 ⇒ ab=12 |
## 후속 PLAN_REVIEW 설계 (제작·검증 미완료)

- 문제 P축: q03-P, q05-P. 원문에서 제공된 점·길이·평행·수선만 그림에 표현하고 미지수/해답/풀이 파생점은 보이지 않도록 설계한다.
- 해설 S축: q06-S, q07-S, q08-S, q09-S, q10-S, q22-S, q23-S. 각 행의 해설에서 새로 얻는 중점·같은 높이·평행·닮음·면적 대응을 단계별로 그림에 드러내되, 단순 caption·sourceConditions 기재만으로 그린 것으로 세지 않는다.
- 검토 capability: `construction-spike-v1`의 `PLANE_FIGURE_v1`·`planeMarks`·`POLAR_POINT`·`MIDPOINT`·수선의 발 및 지원되는 좌표/표식; 접기 q10-S는 실제 반사·중첩 표식의 지원 범위를 AUTHOR_GUIDE와 공식 lint로 판정한다.
- 후속 plan 제작 시 `sourceQuote`는 정확한 현행 JS 원문 12~40자, `sourceConditions[].mappedTo`는 **실제로 그려지는** JSON 경로, `newVisualInformation`은 P에서 정답 선공개 없는 새 시각 정보/S에서 풀이 결정 관계를 따로 적고 검사해야 한다. 현 단계에는 신규 plan JSON 0건이므로 해당 필드 검사는 N/A(검증 PASS 아님).

## 검사 상태·보존

- 서술된 문항별 계산은 해설을 재대입·공식으로 독립 대조한 **문서 수학 검산**이며, 공식 수학 자동 테스트는 NOT_RUN. 각 qid의 수학·그림 필요성은 별개 판정이다.
- 공식 `plan-lint` shallow/full, 비렌더 Node 관련 테스트, 실제 XML 파싱·DRAWN_FEATURE_PARITY, `git diff --check`·cached diff, 렌더/픽셀/배포 검증 = **NOT_RUN**. 허용된 작업환경에 Git 저장소가 없으며 거절된 부분 체크아웃 복원을 재시도하거나 우회하지 않았다. 이 결과는 병합 승인 근거가 아니다.
- 기존 JS/PNG/SVG/메타/4-slot/레거시 `_plans`, Draft #3964·#4014·#4017와 타 OPEN, #956 조회 예외는 모두 보존. 엔진 수정·렌더·복구·SVG/PNG 생성·JS 이미지 연결·학생 화면·인쇄·배포 = NOT_RUN.

## 2026-12-01 후속 — q03-P 공식 plan 1개 원격 작성 (검증 대기)

- 본 문서의 앞쪽 `공식 plan 0`은 최초 감사 시점의 기록이다. 후속으로 `q03-problem.plan.json` **1개**를 기존 Draft #4020에 추가했다(원격 Git blob `b5c5359040c6df6de323972881e7bf3b258d7bab`, readback exact). 전체 PLAN_REVIEW **14축 중 1축 제작 / 13축 미제작**이며 q03-P 이외의 축은 그대로다.
- P축은 원문에 주어진 `M`의 중점, `N∈AC`, `MN∥BC`, `AB=9`, `BC=13`, `AM=x`, `MN=y`만 그리도록 설계했다. P caption·접근성 설명·길이 라벨에는 `x+y`의 수치 정답을 쓰지 않았다.
- 독립 정적 좌표 대조: `A(0,0), B(9,0), C(4,12), M(9/2,0), N(2,6)`. `|AB|=9`, `|BC|=13`, `AM=MB`, `N∈AC`, `MN∥BC`가 성립한다. 중점연결의 계산 결과는 이 감사 근거에만 보존하고 **문제용 도형에는 표시하지 않는다**.
- plan JSON 파싱 PASS, `sourceQuote` **6/6** 현행 q03 발문 연속·12~40자 PASS, `mappedTo` **12/12** 실제 필드 존재 PASS, `newVisualInformation` 2항 존재. 이는 수학·도형 관계의 **정적 검토**이고 공식 엔진·출력 observer PASS가 아니다.
- **ENV_BLOCKED / NOT_RUN:** 이 세션에는 본 Draft HEAD와 현행 공식 엔진 의존성이 함께 갖추어진 허용 체크아웃이 없다. 공식 `plan-lint` shallow/full, 관련 비렌더 Node 테스트, `DRAWN_FEATURE_PARITY`, 로컬 `git diff --check` 및 `git diff --cached --check`는 미실행. 렌더·SVG/PNG 생성·JS 연결·화면·인쇄·배포도 금지에 따라 미실행. Ready/merge 금지, 다른 Draft·OPEN·WIP와 #956·#4032 A–P–Q–C 보존.

## 2026-12-01 후속 — q03-P 보존 및 잔여 8축 작성 완료

- 기존 `q03-problem.plan.json`을 유지하고 `q05-problem`, `q06-solution`, `q07-solution`, `q08-solution`, `q09-solution`, `q10-solution`, `q22-solution`, `q23-solution` **8개**를 같은 Draft #4020에 추가했다. 금당중 PLAN_REVIEW **9/9 제작**, 미작성 0축. 신규 8파일 원격 **8/8 exact readback**.
- 8개 신규 plan의 `sourceQuote` **38/38** 현행 발문·해설 연속(12~40자), 실제 `mappedTo` **88/88** 필드 존재, `newVisualInformation` 각 2개, 선분·표식 참조 정적 확인. q03-P 이전 검사(6 quote/12 mapping)와 분리된 수치이다.
- q05-P는 A–B–D, A–C–E의 점 순서와 BC∥DE, 주어진 AD=15·BD=5·DE=12·CE=4만 표시하고 AB·AC·BC·둘레 26의 파생값을 공개하지 않는다. q06-S의 AF=8·FE=4·EC=6 및 두 평행 비례 관계, q07-S의 무게중심 중선비 2:1과 AFGE=GBC의 같은 면적, q08-S의 AD=24·EF=12, q09-S의 ADE=36·GDE=12를 독립 좌표/넓이로 검산했다.
- q10-S는 직사각형의 C를 접는 선 BE에 관하여 `LINE_REFLECTION`으로 C′에 대응시키고 AC′=9·DC′=6·BC=BC′=15를 확인했다. q22-S는 12-16-20 직사각형과 BD 중점 O에서 EO⊥BD인 작도에서 DO=10·EO=15/2를 확인했다. q23-S는 세 평행선과 대각선 교점 E–P–Q–F, EP=3·EQ=12·PQ=9를 독립 좌표로 확인했다.
- 공식 현행 shallow/full lint·관련 비렌더 Node 테스트·실제 출력 관측기·`DRAWN_FEATURE_PARITY`·정규 `git diff --check` 및 cached diff: **ENV_BLOCKED / NOT_RUN** (허용된 현행 Git 의존 체크아웃 없음; 취소·거절된 접근 재시도·우회 없음). 수학·경로 검증은 정적 검사이지 엔진·화면 PASS가 아니다. 렌더·SVG/PNG 제작·JS 연결·학생화면·인쇄·배포 **NOT_RUN / 금지 준수**.
- 기존 감사의 `공식 plan 0`은 최초 작성 시점의 역사 기록이다. 이번 후속 완료 기준 #4020 전체 PLAN_REVIEW는 향림 5/5 + 금당 9/9 = **14/14**이다. #4035 q12-P ENGINE_CAPABILITY_PENDING, #956, #4032 A–P–Q–C, 다른 Draft·OPEN·WIP 보존. 필수 검증 전 Draft 유지/병합 금지.
