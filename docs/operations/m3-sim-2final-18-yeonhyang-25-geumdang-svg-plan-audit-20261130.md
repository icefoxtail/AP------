# 중3 2학기 기말 유사 SVG PLAN_ONLY — 2018 연향중·2025 금당중 독립 감사 (2026-11-30)

## 범위·기준·보존

- 최초 조사 기준: `icefoxtail/AP------`의 `main` `6e071ed3fc3beeaafe751675ca807ca715a5bae3` (#3940 병합 직후). PR 제출 직전 갱신된 `main`은 **`23708e9172ca4c5d82a5a7e8334cdadbcb58eeed`**. 두 커밋 사이의 변경 파일 13개는 워크플로·테스트·고1 별도 시험 계획/감사이며, 여기서 추가한 5개 경로 및 두 중3 시험지 JS/자산과 교차하지 않는다. 새 PR은 최신 SHA를 기준으로 한다. #3940의 2017 신흥중·팔마중 파일은 재작업하지 않았다.
- 원문 대조 기준: `archive/exams/similar/middle/m3/2final/{18_연향중,25_금당중}_2학기_기말_중3_유사.js`의 `content/choices/answer/solution`, 현재 `archive/assets/images/<시험지>/qNN-problem.svg`. 별도 원시 스캔/PDF의 소재는 확인되지 않아 `SOURCE_ORIGINAL_SCAN=UNAVAILABLE`; JS에 없는 원본 그림의 위치·방향·치수는 추정하여 확정하지 않았다.
- 필독: 루트 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `docs/agents/common.md`, `docs/agents/outcome-method-review.md`, `docs/agents/git-evidence.md`, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`. geometry production plan은 `archive/tools/geometry-equation/production/plans/<시험지>/`에만 생성했다. JS의 `problemPlanRef`가 가리키는 `archive/exams/.../<시험지>_plans/`는 **레거시 링크/초안**이며 공식 production plan으로 세거나 변경하지 않았다.
- 변경 범위: 아래 공식 JSON 4개와 이 감사서만. **기존 JS·SVG·자산·레거시 `_plans`·Windows 큐·publication follow-up·다른 작업을 수정하지 않는다.** 이 사이클은 `PLAN_ONLY`, `SVG_TO_CREATE`이며 JS 연결/게시 승인을 뜻하지 않는다.

## 최신 main / 열린 PR 대조

- 열린 PR 192개 조회, 변경 경로가 확인된 191개의 파일 목록(총 4,002 경로 기재, 유일 경로 3,815)을 대조했다. **#956은 GitHub PR 파일 API가 HTTP 422 `diff_not_available`**를 반환하여 변경 경로가 확인되지 않았다. 이를 성공 또는 충돌 없음으로 간주하지 않고 `PR_FILE_LIST_EXCEPTION/EVIDENCE_DEBT`로 남긴다. 다른 PR 번호가 파일명에 422를 포함하는 것은 HTTP 예외가 아니다.
- **#3454**: 2018 연향중의 레거시 `_plans/q03,q16,q23`만 포함한다. 이번 공식 production plan `q03-problem.plan.json`과 경로가 다르다. 레거시 완료를 공식 완료로 대체하지 않았다.
- **#1865**: 2025 금당중 JS·meta를 수정하는 오래된 Draft PR이다. 기준 main의 JS와 다를 수 있으므로 **의미 충돌 위험은 있음**. 이번 변경은 JS·meta와 분리된 공식 JSON/감사서만 다룬다. 추후 JS 정합성 확인 없이는 자동 연결하지 않는다.
- 기준 main에서 이 두 시험지의 공식 `production/plans/<시험지>/` 파일은 0개였고 동일 공식 대상 경로에 대한 확인 가능한 다른 열린 PR 변경은 없었다. #956의 목록 미확인에 대한 예외를 유지한다.

## 판정 규칙과 총계

- `EXISTING`: 현재 문제 SVG가 있고 정적 구조·본문 조건을 검토함. 새 SVG를 만들지 않음.
- `PLAN`: 새 공식 production JSON을 작성함. **렌더·게시 완료 아님**.
- `EXEMPT`: 문제/풀이가 독립 도판을 요구하지 않아 계획을 만들지 않음.
- `BLOCKED`: 원시 도판 없이는 조건을 정할 수 없거나 현재 JS가 수학적으로 모순되어 계획의 배포 승인을 막음.
- `P/S`는 각각 **문제 그림 / 해설 그림**의 독립 축. 원래 해설 SVG가 있는 문항은 0개다.
- 2018 연향중: **23문항/46축** — P: EXISTING 20, PLAN 1, EXEMPT 1, BLOCKED 1; S: PLAN 1, EXEMPT 22.
- 2025 금당중: **24문항/48축** — P: EXISTING 10, PLAN 2, EXEMPT 10, BLOCKED 2; S: EXEMPT 23, BLOCKED 1.
- **합계 47문항/94축** — EXISTING 30 + PLAN 4 + EXEMPT 56 + BLOCKED 4 = 94. 2025 금당중 q20 P의 PLAN은 **원문 수정 전 배포 보류**이다.

## 2018 연향중 전 문항 — P/S 독립 판정·수학 검산

| 번호 | P | S | JS 정답과 독립 검산 / 판정 근거 |
|---|---|---|---|
| 01 | EXISTING | EXEMPT | 직각 C, AB=4, AC=1 → BC=√15, tan A=√15; ①. |
| 02 | EXEMPT | EXEMPT | 부호·삼각비 수치의 대소 비교에서 최솟값 -1; ②. 원문 도판 필요 없음. |
| 03 | **PLAN** | EXEMPT | B 중심 반지름 1, BQ=cos35°, QC=1−cos35°, PR=(1−cos35°)/cos35° → 비 cos35°=sin55°, ③. JS의 도판 부재를 문장 조건만으로 작도. |
| 04 | EXISTING | EXEMPT | AD:DB=9:16 → CD=12t, CB=20t, cos∠DCB=3/5; ④. |
| 05 | EXISTING | EXEMPT | 60m와 45°·30° 높이 차 → 60−20√3 m; ⑤. |
| 06 | EXISTING | EXEMPT | 45°·60° 두 직각삼각형의 교점 관계 → △EBC=27(√3−1); ①. |
| 07 | EXISTING | **PLAN** | OA=OB=16, 수직 성분 OH=16cos30°=8√3, AH=16−8√3 cm; ②. 별도의 해설 보조선 H를 공식 S plan으로 표시. |
| 08 | EXISTING | EXEMPT | 같은 중심거리 5와 반지름 13 → 현의 반길이 12, AB+CD=48; ③. |
| 09 | EXISTING | EXEMPT | 접은 현의 중심거리 R/2 → 중심각 120°, 해당 원주각 120°; ④. |
| 10 | EXISTING | EXEMPT | 원둘레 18π, 관련 호 합 6π → 중심각 합 120°, 교각 60°; ⑤. |
| 11 | EXISTING | EXEMPT | 호 AM=MB=t, 교각 104°로 t+v=208°, 나머지 t+u=152° → ∠MQP=76°; ①. |
| 12 | EXISTING | EXEMPT | 외접 사각형 양 대변 합: 5+(3x+4)=(x+8)+7 → x=3; ②. |
| 13 | EXISTING | EXEMPT | 호 AC:BD=1:4와 외각 45° → t=15°, ∠BQD=5t=75°; ③. |
| 14 | EXISTING | EXEMPT | 원 내접 조건인 대각 합 180°/외각 조건에 해당하는 ④만 성립. |
| 15 | EXISTING | EXEMPT | 접현각·평행선과 원주각 ∠ABC=42° → ∠CAD=42°; ⑤. |
| 16 | **BLOCKED** | EXEMPT | 풀이 텍스트 자체는 접선 2개에서 x=60°, 중심각 AOB=120°, 호 DA=44°에서 y=82°, 합 142°; ①. 다만 원본 도판 없이 X-A-Y, X-D-B, D-C-B-A의 실제 위치·호를 독립 확정할 수 없어 P 신규 작도 보류. |
| 17 | EXISTING | EXEMPT | CA=CB=16, AB=8의 반원 직각·닮음으로 AE=2; ②. |
| 18 | EXISTING | EXEMPT | 접점 방정식 PA·PB=PC·PD: 4·15=6·10, CD=4, 수선 OE가 CD 이등분 → DE=2cm; ③. |
| 19 | EXISTING | EXEMPT | 지름 AD=15, AB=12, AC=10을 이용한 직각삼각형 투영 → AH=8cm; ④. |
| 20 | EXISTING | EXEMPT | 접선–현·닮음 관계 및 PT=6, AB=5, BT=9 → AT=6cm; ⑤. |
| 21 | EXISTING | EXEMPT | △ABD, △BCD의 60°/30° 높이 분해로 사각형 넓이 45√3/2 cm². |
| 22 | EXISTING | EXEMPT | PO=6√3, 접는 선 AB는 PO의 **수직이등분선**, PM=3√3, PQ=3√3/2, AM=9 → △PAQ=27√3/4 cm². 기존 SVG의 `desc`는 “P와 O를 지나는 현 AB”라고 잘못 표현하나 실제 도형 좌표는 AB ⟂ PO, 중점 M 관계다. **기존 SVG 변경 없이 접근성 문구 결함만 기록**. |
| 23 | EXISTING | EXEMPT | 접선과 지름·평행현에 의한 각의 합 → ∠APD=60°. |

## 2025 금당중 전 문항 — P/S 독립 판정·수학 검산

| 번호 | P | S | JS 정답과 독립 검산 / 판정 근거 |
|---|---|---|---|
| 01 | EXISTING | EXEMPT | 작은 호 AB 중심각 146°, P가 작은 호 위이므로 ∠APB=(360−146)/2=107°; ①. |
| 02 | EXISTING | EXEMPT | 원주각 AQC=75°, 중심각 BOC=80°를 분해 → ∠APB=35°; ②. |
| 03 | EXISTING | EXEMPT | 호 AB:BC:CA=2:3:4, 전체 9단위 → 호 AB=80°, ∠C=40°; ③. |
| 04 | EXISTING | EXEMPT | 호 AB=60°, CD=90°, 교차 현 ∠APB=(60+90)/2=75°; ④. |
| 05 | EXISTING | EXEMPT | 지름 AB=180°, 중심각 DE=40° → 외부 할선각 (180−40)/2=70°; ⑤. |
| 06 | EXISTING | EXEMPT | 원주각 A=70° → 호 BCDE=140°; D=135° → 호 EDC=90°; 호 BC=50°; ①. |
| 07 | EXISTING | EXEMPT | 접선–현·이등변 성질로 밑각 70°, 원 내접 사각형 ∠ADC=110°; ②. |
| 08 | **PLAN** | EXEMPT | 호 BC=130°, AB=110°, 교각 BEC=95° → 호 AD=60°, 남은 호 CD=60°. x=y=30°, 2x−y=30°; ③. 출처 문장에 있는 네 점·두 현만으로 재구성했고 중심 O는 엔진 작도 보조점임을 plan에 구별. |
| 09 | **BLOCKED** | EXEMPT | 현재 JS 해설의 ∠EAD=30°(④)는 접선–현각 및 두 원의 접점 배치에 의존한다. 원본 이중원 도판과 A/E/D 상대 위치 미제공, P 기하 plan을 추정하지 않음. |
| 10 | EXEMPT | EXEMPT | 8개 합 72 → x=13; 정렬 시 중앙 8,9의 평균 8.5; ⑤. |
| 11 | EXEMPT | EXEMPT | 16개 줄기·잎 값의 8·9번째 모두 25, 최빈 35 → b−a=10; ①. |
| 12 | EXEMPT | EXEMPT | ② 자료는 극단값 42로 평균 7.75가 중앙값 3보다 치우침; ②. |
| 13 | EXEMPT | EXEMPT | 중앙 두 수 13과 a의 평균 14 → a=15(정렬 유지); ③. |
| 14 | EXEMPT | EXEMPT | 8개 합 56 → 평균 7, 값 4의 편차 4−7=−3; ④. |
| 15 | EXEMPT | EXEMPT | 산포가 커지면 분산·표준편차도 커짐, 작아진다는 ⑤ 거짓. |
| 16 | EXISTING | EXEMPT | 성능 점수 (8,9,3,6,4), 평균 6, 편차제곱 합 26, 분산 26/5=5.2. 분산 4라는 ① 거짓. |
| 17 | EXEMPT | EXEMPT | 도수표 평균 3, 편차제곱 가중합 14, 10명 분산 1.4; ②. |
| 18 | EXEMPT | EXEMPT | 평균 6 → x+y=11, 분산 7 → x²+y²=73 → xy=(121−73)/2=24; ③. |
| 19 | **BLOCKED** | EXEMPT | JS는 좌하→우상 경향과 A/B/C/D 점의 대략 영역만 기술하므로 음의 상관이라고 하는 ④가 거짓임은 판정 가능. 하지만 점 좌표·개수·위치가 없고 원본 산점도도 없어 P plan 원자료를 발명할 수 없음. |
| 20 | **PLAN (배포 보류)** | **BLOCKED** | **원문/해설 수학적 충돌.** 주어진 10점 중 x>y는 **(50,40),(70,60),(80,70),(90,80)의 4명**인데 선택지 ③은 3명이라고 했고 JS 해설도 마지막 (90,80)을 누락한다. 동시에 x≥70은 6명, 그 중 y≥80은 4명 → 4/6=2/3이므로 선택지 ⑤의 1/3도 거짓이다. “옳지 않은 것은?”의 정답이 **③과 ⑤ 두 개**라 JS의 단일 정답 ⑤는 확정 불가. 원자료 10점만 표현하는 P 산점도 plan을 작성하되 S plan·JS 수정·연결·게시를 보류한다. JS 문항 metadata의 단원 분류가 ‘근호를 포함한 식의 계산’인 점도 실제 산점도와 불일치하나 이번 범위에서 수정하지 않음. |
| 21 | EXISTING | EXEMPT | 접선 AT ∥ 현 BC에서 AB=AC 이등변, 정삼각형의 ∠BAT=60°; 서술형 (1)(2) 일치. |
| 22 | EXISTING | EXEMPT | 지름 24cm, 접선–현각 BCP=30°와 직각 △ACB → 넓이 72√3 cm². |
| 23 | EXEMPT | EXEMPT | 10개 합 120 → 평균 12회, 오름차순 중앙 7·8 → 7.5회. |
| 24 | EXEMPT | EXEMPT | 처음 3개 합 24·편차제곱 합 18, 추가 5·9·10으로 6개 평균 8, 분산 (18+9+1+4)/6=16/3. |

## 공식 plan의 출처 추적·필드 대조

| 공식 파일 | P/S | `sourceQuote` / `mappedTo` / `newVisualInformation` |
|---|---|---|
| `18_연향중_2학기_기말_중3_유사/q03-problem.plan.json` | P | 실제 `sourceQuote`는 JS 발문 일부 “점 $B$를 중심으로 반지름이 $1$인 사분원의 호”. 정사각형·호·35°·수선발을 `mathPlan.nodes`, `planeMarks`, `rightAngles`로 추적하며 계산값은 표시하지 않음. |
| `18_연향중_2학기_기말_중3_유사/q07-solution.plan.json` | S | 16cm 실·30°를 원문 `sourceQuote`와 `sourceConditions[].mappedTo`에 연결. `H`와 높이 차는 원문에 없는 **해설 전용 파생 정보**임을 `newVisualInformation`으로 구분. |
| `25_금당중_2학기_기말_중3_유사/q08-problem.plan.json` | P | JS의 “두 현 $AC$와 $BD$의 교점을 $E$라 하자”를 `sourceQuote`로 사용하고 `mathPlan.nodes`·`planeMarks.angles`에 65°/55°/95°·x/y를 매핑. 중심 O는 수학적 작도 보조점으로 표시되지만 원문 조건 아님을 명시. |
| `25_금당중_2학기_기말_중3_유사/q20-problem.plan.json` | P | 공식 `stat-chart-figure-v1` 계약은 최상위 `sourceQuote` 키를 **허용하지 않으므로** 계획에 억지 추가하지 않았다. 대신 본 감사에서 JS의 정확한 출처 문구 **“$10$개의 순서쌍 (국어점수, 영어점수)가 다음과 같을 때”**를 기록한다. `sourceConditions[].mappedTo`가 원문 점 10개와 두 축에 연결되고 `newVisualInformation`은 “숫자 목록→산점도”임을 밝힘. ③/⑤ 오류를 가리는 정답 강조는 없음. |

레거시 `_plans`는 출처가 아니라 참고용 초안/JS 참조 문자열이며, 이번 4개 정식 plan은 **JS 참조의 파일 경로를 변경하지 않으므로 페이지에서 자동 노출되지 않는다.** Node 독립 필드 순회로 **4개 JSON의 `sourceConditions[].mappedTo` 30/30 실재**, `sourceQuote`를 허용하는 geometry 3개는 JS 문제 `content` 내 실제 부분 문자열 **3/3 일치**를 확인했다. stat-chart의 별도 출처 문구는 위 표에 적어 두었다. 계획값의 수학 검산은 위 47개 문항 표와 별도이다.

## 검증 결과·미실행 작업

- 기존 30개 문제 SVG: **30/30 XML 파싱**, 루트 `svg`/접근성 `role=img`/`title`·`desc` 존재, 단일 파일 내 중복 id 없음; 문제 문장·도판 역할 정적 대조. **새 plan과 기존 SVG 이름 충돌 0, 기존 파일 수정 0.** 단, 연향중 q22 `desc`의 기하 설명 오류는 접근성 미해결로 남김. 여기서의 패리티는 **정적 사실·메타데이터 검사**이지 시각 렌더 승인 아님.
- 공식 `plan-lint.cjs`에서 JSON 4개를 **개별 파일 경로로 명시**해 `--shallow`: **4 OK / 0 FAIL / 0 SKIP**. 폴더만 입력하면 이 엔진의 `collectPlanFiles`가 `qNN-*.plan.json` 파일명을 자동 열거하지 않아 **0개가 통과한 듯 보일 수 있으므로** 디렉터리 0/0 결과를 합격으로 취급하지 않았다.
- 같은 공식 도구의 **full**: 최초 1회는 실행 작업공간에 `.tmp/apmath-visual-engine/dependencies/NotoSansKR.ttf`가 없어 geometry 3개가 `ENOENT`(stat-chart 1개는 OK)였다. 그 뒤 **별도 작업공간의 이미 설치된 읽기 전용 공식 의존성**에서 해당 글꼴 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`가 현재 `dependency-lock.json`의 잠금값과 일치함을 확인했다. `GEOMETRY_KOREAN_FONT`, `GEOMETRY_NODE_MODULES`, `PYTHONPATH`를 그 기존 자원으로 지정해 **재실행: 4 OK / 0 FAIL / 0 SKIP**. 엔진 코드·잠금값 변경, 글꼴 임의 대체, 의존성 설치·복구 작업은 하지 않았다.
- 실제 SVG/PNG 렌더, 렌더 실패 복구, 학생 화면(390px 포함), 모바일, A4, 인쇄, publication follow-up, JS 연결, 원시 자료 새 확보: **모두 NOT_RUN**. full lint의 내부 계산은 별도의 렌더 작업 실행/수동 시각 승인이 아니다.
- 병합 후 검증은 **원격 main의 파일별 Git blob SHA 1:1 조회**로만 완료 판정한다. 병합 PR 및 결과 SHA는 머지 후 이 섹션 또는 인계문에 별도 기록한다.

## 열린 위험·후속 담당

1. **금당중 q20 SOURCE_MATH_CONFLICT**: 선택지 ③과 ⑤가 동시에 거짓. 원문/출제 검증 담당자가 JS `choices/solution/answer`를 한 번에 재검토하기 전에는 S plan 추가 및 연결·게시 불가. 이 사이클은 JS를 건드리지 않음.
2. **연향중 q16·금당중 q09/q19 SOURCE_FIGURE_MISSING**: 원시 도판 없이 점 배치/상대 위치/산점도 숫자를 발명하지 않음. 별도 원본 확보가 선행되어야 함.
3. **연향중 q22 SVG_ACCESSIBILITY_DESCRIPTION_MISMATCH**: AB는 PO를 지나는 현이 아니라 PO의 수직이등분선이라는 정확한 안내가 필요하지만 기존 파일은 요청대로 보존.
4. **FULL_LINT_ENV_RESOLVED**: 최초 글꼴 누락은 별도 저장된 동일 잠금 의존성의 읽기 전용 재사용으로 해소했고 공식 full 4/4 OK. 이는 실제 SVG 생성·화면 검수 승인과 별개다.
5. **PR #956 PR_FILE_LIST_EXCEPTION** 및 Draft #1865와의 의미 충돌 가능성: 이 증거 부채는 후속 감사에서 재확인. 현재 새 공식 대상 경로에는 확인 가능한 직접 중복이 없음.
