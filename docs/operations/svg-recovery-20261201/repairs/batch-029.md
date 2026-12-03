# SVG 29배치 플랜 수리 기록

## 기준 및 lint

- 기준 `origin/main`: `8a8012e177006bffcaafa78167486cbd7c53d856` (2026-12-03). 이 main의 실제 `AUTHOR_GUIDE.md`, 공식 plan-lint, 현재 대상 JS와 production plan을 대조했다. 원 렌더 기준 뒤 대상 production plan에 main 선행 수정은 없었다.
- 원 렌더 기준: `652a0279256cff2a2283e2f76a7a12413f704e06`.
- 작업 중 main이 `6d9f42f5f540903a05ebb94fbabd9f822a4cd0e4`에서 `8a8012e177006bffcaafa78167486cbd7c53d856`로 이동했다. 변경은 archive snapshot 등록 두 건이고 batch29 대상 plan·JS, AUTHOR_GUIDE, plan-lint는 바뀌지 않았다. 최신 main으로 체크아웃을 옮기고 검사를 다시 실행했다.
- 수정 파일 22개: canonical production plan 19개와 현행 JS `problemPlanRef` 사본 3개.

### Shallow plan-lint

- 22/22 OK, FAIL 0, SKIP 0, 종료 코드 0 (`origin/main` `8a8012e177006bffcaafa78167486cbd7c53d856`).

### Full plan-lint

- 22/22 OK, FAIL 0, SKIP 0, 종료 코드 0 (같은 main SHA).
- 중간 full 검사에서 q20 problem의 보조 기준선을 숨기자 엔진이 자동 `y` 라벨을 만들어 y축과 중복되어 `DUPLICATE_SEMANTIC_LABEL`을 반환했다. 기준선 이름을 복구한 상태에서 최종 full 검사를 통과시켰다. 그 이름은 문제에 없는 `h(x)`로 보이는 잔여 화면 문제라 엔진 후속 항목에 기록한다.
- Chromium 렌더·PNG/학생 화면·시험지 JS 연결·main 병합: `NOT_RUN` (렌더 담당 범위). lint 통과는 화면 확인이나 게시 hold 해제를 뜻하지 않는다.
- 시험지 JS와 원 `batch-029.md`, 다른 작업자의 파일은 수정하지 않았다.

## 수정한 문항과 canonical plan

| 문항 키 | plan 경로 | 수정 요약 |
| --- | --- | --- |
| `20_풍덕중_2학기_중간_중2_수학-q16-solution` | `archive/tools/geometry-equation/production/plans/20_풍덕중_2학기_중간_중2_수학/q16-solution.plan.json` | 겹치던 세로 치수 두 개를 CURVE로 바꾸고 반대쪽에 배치했다. |
| `20_금당고_1학기_중간_고1_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/20_금당고_1학기_중간_고1_유사/q19-solution.plan.json` | 포물선 꼭짓점 가까이 있던 y=30000 눈금을 제거하고 등간격 y축 눈금 10000·20000만 남겼다. |
| `20_매산여고_1학기_중간_고1_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/20_매산여고_1학기_중간_고1_유사/q15-solution.plan.json` | 29/8 끝점 수식 라벨이 수직선 행 높이를 넘겨, 해설 캡션의 상한은 보존하고 가능한 자연수 1·2·3을 점으로 표시하도록 수직선 구조를 단순화했다. |
| `20_매산여고_1학기_중간_고2_수학I_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/20_매산여고_1학기_중간_고2_수학I_유사/q20-solution.plan.json` | A, B 좌표 라벨과 겹치던 x=4·8, y=4 눈금을 비웠다. |
| `20_제일고_1학기_중간_고2_수학I_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q16-solution.plan.json` | 설명에 필요하지 않고 점선과 겹친 자동 축 눈금을 비웠다. |
| `20_신흥중_2학기_기말_중2_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/20_신흥중_2학기_기말_중2_유사/q06-solution.plan.json` | 좌표를 패널로 고정하는 설정을 제거해 교점 P의 좌표 라벨을 점 가까이 배치할 수 있게 했다. |
| `20_연향중_2학기_기말_중2_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중2_유사/q16-solution.plan.json` | 중선 AD의 끝점 이름을 숨기고 G, G′ 이름을 남겨 가까운 수직선 라벨이 겹치지 않게 했다. 행 이름은 중선 AD로 보존했다. |
| `20_왕의중_2학기_중간_중2_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/20_왕의중_2학기_중간_중2_유사/q11-solution.plan.json` | 외심 O와 중심각 라벨 공간을 늘리도록 캔버스를 720×600으로 확장했다. |
| `20_연향중_1학기_기말_중3_유사-q13-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_1학기_기말_중3_유사/q13-solution.plan.json` | 겹치던 긴 포물선 식 라벨을 f(x), g(x)로 줄였다. |
| `20_연향중_2학기_기말_중3_유사-q1-problem` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q01-problem.plan.json` | 각 패널 높이를 늘리고 미지 각을 x₁, x₂로 조판해 바깥 지시선으로 배치했다. 문제 그림의 두 구하는 각을 결론으로 표시했다. |
| `20_연향중_2학기_기말_중3_유사-q1-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q01-solution.plan.json` | 각 패널 높이를 늘리고 x₁=34° 라벨을 지시선으로 옮겼다. |
| `20_연향중_2학기_기말_중3_유사-q5-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q05-solution.plan.json` | 원 안쪽 공간을 먼저 찾도록 ∠Q=20° 라벨을 강제 LEADER에서 AUTO로 바꿨다. |
| `20_이수중_2학기_기말_중3_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/20_이수중_2학기_기말_중3_유사/q12-solution.plan.json` | 캔버스를 키우고 O의 인접한 중심각 120°·100°·140° 라벨을 각 바깥 지시선으로 분리했다. |
| `20_이수중_2학기_기말_중3_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/20_이수중_2학기_기말_중3_유사/q14-solution.plan.json` | 캔버스를 키우고 혼잡한 105°·30° 라벨을 지시선으로 배치했다. |
| `20_신흥중_2학기_중간_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/20_신흥중_2학기_중간_중3_유사/q23-solution.plan.json` | 폭을 넘긴 포물선 식 라벨을 f(x), g(x)로 줄였다. |
| `20_연향중_1학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/20_연향중_1학기_기말_중3_유사/q20-problem.plan.json` | 꼭짓점 좌표가 보이지 않도록 내부 필수점을 marker NONE으로 바꾸고, 발문에서 이름 붙인 P·Q만 좌표 없이 표시했다. 문제에 없는 기준선 이름 h(x)는 현재 엔진의 자동 reference-curve 라벨이라 남아 있다. |
| `20_순천고_1학기_중간_고1_유사-q2-problem` | `archive/tools/geometry-equation/production/plans/20_순천고_1학기_중간_고1_유사/q02-problem.plan.json` | 모형의 축척과 숨긴 변 길이를 설명하던 기술 문장을 학생용 도형 설명으로 바꿨다. |
| `20_왕의중_2학기_중간_중2_유사-q4-solution` | `archive/tools/geometry-equation/production/plans/20_왕의중_2학기_중간_중2_유사/q04-solution.plan.json` | 부호 조건과 기울기 관계의 문장을 간결하게 고쳤다. |
| `20_신흥중_2학기_중간_중3_유사-q2-solution` | `archive/tools/geometry-equation/production/plans/20_신흥중_2학기_중간_중3_유사/q02-solution.plan.json` | 두 경계 포물선 사이에 놓이는 y=ax²의 계수 범위를 학생이 읽기 쉬운 문장으로 설명했다. |

## 현행 JS 참조 plan 사본 동기화

아래 활성 `problemPlanRef` 사본 3개를 해당 canonical 수정본과 동일하게 맞췄다. JS 파일과 solutionPlanRef는 변경하지 않았다.

- `archive/exams/similar/middle/m3/2final/20_연향중_2학기_기말_중3_유사_plans/q01-problem.plan.json`
- `archive/exams/similar/middle/m3/1final/20_연향중_1학기_기말_중3_유사_plans/q20-problem.plan.json`
- `archive/exams/similar/high/h1/1mid/20_순천고_1학기_중간_고1_유사_plans/q02-problem.plan.json`

## 남은 사유와 후속 담당

### 원격에 다른 수리본이 있어 건너뛴 6건

| 문항 키 | plan 경로 | 처리 |
| --- | --- | --- |
| `20_제일고_1학기_중간_고2_수학I_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q18-problem.plan.json` | 원격 수리 브랜치의 commit `44d2f9e4aa` source-binding 수정이 이미 있다. 사용자 지시에 따라 건너뛰고 그대로 보존했다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q5-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q05-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q09-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q12-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q18-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |
| `20_제일고_1학기_중간_고2_수학I_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/20_제일고_1학기_중간_고2_수학I_유사/q22-solution.plan.json` | 같은 source-binding 수리본이 원격에 있어 건너뛰었다. lint 미실행. |

### 엔진·렌더 담당 확인이 남은 2건

| 문항 키 | plan 경로 | 남은 이유 / 필요한 후속 |
| --- | --- | --- |
| `20_연향중_1학기_기말_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/20_연향중_1학기_기말_중3_유사/q20-problem.plan.json` | 좌표 공개는 marker NONE과 이름 P·Q overlay로 고쳤다. 다만 shaded region의 하단 기준 referenceCurve는 식 라벨이 자동 생성된다. 이름 h를 빼면 엔진이 y 라벨을 만들고 plan-lint가 y축과 중복으로 거절한다. AUTHOR_GUIDE 3-6에는 helper reference curve의 식 라벨을 숨기는 필드가 없다. 엔진 담당에 referenceCurve 식 라벨을 숨겨도 영역 경계를 유지하는 기능(예: 검증되는 `hideLabel`)을 요청한다. 수정 plan lint PASS, 실제 화면은 렌더 미실행이다. |
| `20_연향중_2학기_기말_중3_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q03-solution.plan.json` | `TARGET_HORIZONTAL_OVERFLOW`는 페이지 target 오류다. 기록상 390px 화면 안 `imageRect`는 x=42.28, 폭=305.42, `outsideScreenPx=0`인데 page target 검사가 실패했다. plan은 수정하지 않았고 lint `NOT_RUN`; 렌더 담당이 JS/page target을 확인해야 한다. |

### 수정본 렌더 확인

수정한 19개 canonical plan과 활성 사본 3개는 plan-lint를 통과했다. 실제 재렌더와 학생 화면 확인은 수행하지 않았으므로 라벨 자리·P/Q 표시·배치 hold 해제 여부는 렌더 담당이 확인한다.

## 2026-12-03 Peer G 최신 판정 후속

- 최신 판정 원본: `repairs/peer-g-b029-rerender-final-20261203.md` (source pin `f9eea9817291d94ca1b94c0b359cea820380e0ad`, repair pin `d02f250777994b0264984ee398032ad914662de1`). main 반영 4건은 이미 해결되어 제외했다. 최신 7개 렌더 실패와 그중 plan으로 고칠 수 있는 HOLD 4건을 다시 수정했다.
- 최신 문항 텍스트 확인 기준은 `origin/main` `3ecab8242eaa363f5a6dd8af00e30cfef086df73`. 대상 JS에서 관찰한 차이는 기존 그림 참조/표시 메타데이터이며 발문·보기·정답·해설 문장은 바뀌지 않았다.
- 공식 검사기는 최신 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`를 사용했다. 같은 11개 플랜 shallow 11/11 OK, FAIL 0, SKIP 0, exit 0; full 11/11 OK, FAIL 0, SKIP 0, exit 0.
- 수정 11건은 모두 `재렌더 대기`. 렌더·PNG 확인·JS 연결·엔진 변경·main 병합은 `NOT_RUN`.

| 문항·역할 | 원래 최신 실패/HOLD 사유 | 수정 | shallow / full | 플랜 경로 | SHA-256 | 상태 |
|---|---|---|---|---|---|---|
| 20_풍덕중_2학기_중간_중2_수학 q16 해설 | `LAYOUT_INVENTORY_INCOMPLETE: a5` | 9 cm 라벨을 해당 횡단선 조각에 맞게 위·오른쪽으로 유도. 평행선·4, x, 2·6, 9, 3·15 cm와 x+y 풀이 정보는 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_풍덕중_2학기_중간_중2_수학/q16-solution.plan.json` | `FB240E28ED4A45F5BE66B1F9B21D577BA09A8E0143EB0344DCC60C7CE934FE9E` | 재렌더 대기 |
| 20_연향중_2학기_기말_중2_유사 q16 해설 | `NUMBER_LINE_LABELS_TOO_CLOSE: r1-pt-H-name, r1-ratio-G-second` | 자동 2:1 분할 라벨을 값 점으로 바꿔 A=0, G=24, G′=32, D=36을 숫자와 이름으로 표시. 캡션은 두 번의 2:1 내분과 GG′=8 cm를 보존. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중2_유사/q16-solution.plan.json` | `8BCFAB9C240775FD226D6E87FD126E1B81071CA2C0B00D89DEA463E6CE4221A4` | 재렌더 대기 |
| 20_왕의중_2학기_중간_중2_유사 q11 해설 | `LAYOUT_INVENTORY_INCOMPLETE: O-name` | 외심 O 이름을 중심각 라벨에서 떨어진 위·왼쪽으로 유도. 90°, 120°, 150° 및 원주각 45°는 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_왕의중_2학기_중간_중2_유사/q11-solution.plan.json` | `96E93EF494DBA3B5AF8A4ED17DF235888EA2B6E814C353695553DCD28BCD72F2` | 재렌더 대기 |
| 20_연향중_2학기_기말_중3_유사 q1 문제 | `LABEL_DEGREE_SIGN_MISMATCH: x1-label` | 문제 그림의 미지각 x₁, x₂에 들어 있던 도출값 34°, 130°를 제거하고 `x₁°`, `x₂°` 표기로 되돌림. 주어진 34°, 115°와 현 길이 8은 보존. 그림 캡션·대체 설명은 학생용 문장으로 교체. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q01-problem.plan.json` | `CF6DB4109B24EB1D6E31346C146C4AE57A1EA89B94242064D8478364C0561A11` | 재렌더 대기 |
| 20_연향중_2학기_기말_중3_유사 q5 해설 | `LAYOUT_INVENTORY_INCOMPLETE: aQ-label` | ∠CQD=20° 라벨을 각의 안쪽 빈자리로 유도하고 아래·오른쪽 배치 힌트를 추가. 40°, 20° 및 호 CD=DE=4 cm는 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q05-solution.plan.json` | `22A8BB5DED57D3825DD86C8BB9549AEB94505E5B9BDDA09A4C8C99C8045ED41A` | 재렌더 대기 |
| 20_이수중_2학기_기말_중3_유사 q12 해설 | `LAYOUT_INVENTORY_INCOMPLETE: aDOE-label, aDOF-label, aEOF-label, O-name` | 세 중심각을 각 안에 배치하도록 AUTO로 전환하고 120°, 100°, 140° 라벨을 서로 다른 쪽으로 유도. O 이름도 중심각 라벨에서 분리. 주어진 60°, 50°와 결론 70°는 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_이수중_2학기_기말_중3_유사/q12-solution.plan.json` | `7297D20765950F5160EFB149F7D5826C9E2B71118E204ECD2E7D5ABD2DF1B939` | 재렌더 대기 |
| 20_이수중_2학기_기말_중3_유사 q14 해설 | `LAYOUT_INVENTORY_INCOMPLETE: aCAD-label, aABD-label` | 105°와 30° 라벨을 각 내부 AUTO 배치로 바꾸고 105°는 왼쪽, 30°는 아래쪽을 먼저 시도. 45°, 도출 30°와 원주각 대응은 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_이수중_2학기_기말_중3_유사/q14-solution.plan.json` | `E1C812B6BC81E47364877B1FFEC6BAF74631E5CFAB1685027268E3345F0D78D1` | 재렌더 대기 |
| 20_매산여고_1학기_중간_고1_유사 q15 해설 | HOLD: 자연수 1, 2, 3과 원점 눈금이 보이지 않아 점을 자연수와 연결하기 어려움 | 1, 2, 3 값 라벨을 표시하고 별도 원점 행에 0을 추가. 자연수 해와 기준점은 서로 다른 행으로 구분. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_매산여고_1학기_중간_고1_유사/q15-solution.plan.json` | `4B527E846AC29FF789C28B4FFA62426D6C07B2A868372343171107C92923D2B4` | 재렌더 대기 |
| 20_매산여고_1학기_중간_고2_수학I_유사 q20 해설 | HOLD: A의 직각 표식이 없고 대체 텍스트가 엔진에서 표식을 못 그렸다고 안내 | 점 A에 90 라벨 callout을 연결해 ∠OAB=90°를 표시하고, caption/alt에서 미지원 내부 설명을 제거. y=4 sin(πx/8), A=(4,4), B=(8,0), 넓이 16은 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_매산여고_1학기_중간_고2_수학I_유사/q20-solution.plan.json` | `D627665A38CFFFAD295731C55646D94EFEC8A2F83F650E82A32BD2422690B28C` | 재렌더 대기 |
| 20_연향중_2학기_기말_중3_유사 q1 해설 | HOLD: 대체 텍스트가 구체적 도형 설명 없이 엔진 그림이라 하고, caption이 서로 다른 같은 길이의 현을 같은 현으로 오해시킴 | caption/alt를 두 원, 길이 8인 현, 34°·115° 원주각, 작은 중심각 130°, 합 164°에 맞게 다시 씀. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중3_유사/q01-solution.plan.json` | `16F39BB207BB20A5A77880C64432FF19EEBBC2B33D9E3B98A31AA483D7C2EC1C` | 재렌더 대기 |
| 20_신흥중_2학기_중간_중3_유사 q23 해설 | HOLD: 최솟값 −3과 최댓값 7을 가리키는 점/좌표가 그림에 없음 | f의 최솟점 M(1,−3), g의 최댓점 N(2,7)을 좌표와 함께 표시하고 A−B=−10을 캡션/대체 설명에 연결. | PASS / PASS | `archive/tools/geometry-equation/production/plans/20_신흥중_2학기_중간_중3_유사/q23-solution.plan.json` | `7F787C5415F6E16A54F1218DB2461CA7DB95D913351F3A4141349A09304402D3` | 재렌더 대기 |

### 최신 판정상 plan-only 범위 밖 보류 4건

| 문항·역할 | 최신 사유 | 필요한 변경 / 근거 |
|---|---|---|
| 20_금당고_1학기_중간_고1_유사 q19 해설 | 두 화면 폭에서 총이익 전개식과 계산 과정이 심하게 깨져 읽기 어렵다. | 해설 HTML/JS 본문에 줄바꿈 또는 표시 폭 조정이 필요하다. 최신 peer report의 실제 화면 판정이며, 이 작업은 본문을 바꾸지 않는다. |
| 20_연향중_1학기_기말_중3_유사 q20 문제 | 포물선 폭이 좁고 h(x)가 표시되며 P·Q/영역 경계가 읽기 어렵다. | 문제에 없는 helper referenceCurve의 자동 식 라벨을 숨기는 검증된 engine plan 필드가 없다. 보조 곡선 경계를 보존하면서 식 라벨을 숨기는 엔진 기능이 필요하다. 기존 장부의 엔진 근거도 유지한다. |
| 20_순천고_1학기_중간_고1_유사 q2 문제 | 최신 판정 `LANG_OR_ALT_FAIL`. | 현재 plan의 한글 caption/대체 설명은 직육면체와 AG를 구체적으로 설명하지만, 보고서에 실패한 문구나 필드 식별이 없다. 렌더 담당이 실제 SVG title/desc와 학생 화면 alt를 비교해 정확한 필드를 밝혀야 한다. 문항 JS alt 수정이 필요하면 이 작업 범위 밖이다. |
| 20_신흥중_2학기_중간_중3_유사 q2 해설 | 두 폭 캡처가 대체 텍스트 불일치로 실패해 학생 PNG가 없고, 실제 화면 검수는 NOT_RUN. | 현재 plan의 풀이 설명만으로 불일치 대상을 특정할 수 없다. JS `solutionImageAlt`·plan accessibility description·렌더 SVG 설명을 함께 대조해 수정해야 하며, source metadata 변경과 재캡처는 이 plan-only 범위 밖이다. |
| 20_연향중_2학기_기말_중3_유사 q3 해설 | 이전 batch-029 장부의 `TARGET_HORIZONTAL_OVERFLOW`; 390 px 화면의 imageRect는 x=42.28, 폭=305.42, outsideScreenPx=0인데 page target 판정은 실패. 최신 Peer G 19건에는 재시도 행이 없다. | plan 변경 근거가 없고 최신 target 판정이 필요하다. 렌더 담당이 JS/page target 계산과 최신 source 연결을 확인해야 한다. |

**요약:** 수정 11건, shallow/full 각각 11건 통과(재렌더 대기 11건), plan-only 보류 5건. 최신 판정에서 성공/main 반영된 4건은 제외했다.

## 후속 재렌더 보정 후보 (2026-12-03)

- 20 연향중 q1 문제: `LABEL_DEGREE_SIGN_MISMATCH:x1-label` 실패에 원래 x₁·x₂ 각 변수에서 중복된 도 기호 입력을 제거했다. 각 이름·주어진 값과 원 도형은 유지하며 답은 표기하지 않는다. SHA-256 `a0fba99c7a546d91433fbcc6af8913b91efe7baec3a72aab1fa690c275075fe9`.
- 같은 시험지 q5 해설: `ANGLE_LABEL_TOO_FAR:aQ` 실패에 20° 각을 지시선 방식으로 지정하고 강제 위치 힌트를 제거했다. 내부 제작 문구였던 설명은 실제 원주각·호 정보로 교체했다. SHA-256 `1491af602f44efc5f96ce84432240cc4327d167c918f828aedf6148d4395a1a1`.
- 현행 5b9d259f 공식 shallow/full 각 2/2 OK. 실제 재렌더·학생 화면 검수 NOT_RUN.
- 20 왕의중 q11 해설: O 이름 미배치에 세 중심각 90°·120°·150°를 O 반직선 callout에 분리. SHA-256 `05617e626b16567ab5ad2a451ca2ba05a7f663fbc532ee480fb73a1cd3378268`.
- 20 이수중 q12 해설: 세 중심각과 O 이름 미배치에 각 120°·100°·140°를 같은 O 반직선 callout에 분리. SHA-256 `8dff8107b28806870b21d6631ba1838d0052424386474a6f70b6ab244db3ae34`.
- 20 이수중 q14 해설: aABD·aCAD 미배치에 각 지시선을 적용했다. SHA-256 `3664af23b1ac46ec65d0435225ea85fefb34e4e8c5ceb9ebf69c9ac71e333ff8`.
- 위 3건은 5b9d259f 현행 공식 lint shallow/full 각 3/3 OK. 실제 재렌더·화면 확인 NOT_RUN.
- 20 풍덕중 q16 해설: a5 라벨 미배치 대응으로 캔버스를 확장하고 기존 강제 힌트를 제거했다. 기존 두 횡단선 구간의 실제 좌표비가 표기된 4:6:2와 6:9:3을 따르지 않아 평행선 간격을 2:3:1로 바로잡고 각 횡단선이 일직선이 되도록 조정했다. SHA-256 `2044d09685553dc5c8f3e787ca98b30f3f47cdc00dd5d0eae44024f32a4bbda6`, 5b9d259f shallow/full 1/1 OK. 재렌더·화면 확인 NOT_RUN.
- 20 연향 q1 문제 `a0fba99...` 재렌더에서 변수 x₁의 도 기호 감사 오류가 지속되어, 발문의 미지각 x₁·x₂를 엔진의 수학 기호 라벨로 지정했다(숫자 답 미표시). SHA-256 `d4b322cc2f3327f957bacd8878adbdbbc620d0e1ecd95f6848a32b4467a551f5`.
- 같은 시험 q5 해설 `1491af6...`의 aQ 20°가 지시선 방식에서도 미배치되어 Q의 동일 반직선 C·D를 별도 각 그림으로 옮겼다. SHA-256 `ce0685166272cdc11b1ee8d3a42c1b58c576fdeb4431c2a2bfe776da1aa60997`.
- 위 2건 공식 5b9d259f shallow/full 각 2/2 OK. 재렌더·학생 화면(특히 문제 변수 표기 및 두 각 도형의 대응) NOT_RUN.
- 풍덕 q16 재렌더에서도 a5 길이 라벨 미배치가 지속되어 9의 소유 선분 시작점 쪽 위치를 요청했다. 수치·표시·교정한 구간비는 유지. SHA-256 `2cbad9f49f5a7a0e0b681ec6a7456bc7797a3d0d25571ca5e4dd2aef77325a8c`, 위 6건 lint 각 6/6 OK, 재렌더·화면 확인 NOT_RUN.

### 재시도 후 추가 보정 후보 (2026-12-03)

- `20_왕의중_2학기_중간_중2_유사-q11-solution`: O 주변 세 중심각을 두 각 그림으로 분리. plan SHA-256 `f13892f4afa01fb2ea35b49102eb79eec52937449db8d9863b0099467c1752be`.
- `20_이수중_2학기_기말_중3_유사-q12-solution`: 세 중심각을 두 각 그림으로, 결론 70°를 별도 각 그림으로 분리. plan SHA-256 `0a12468cfde9829f9429c39b6c1e78b69c46e4afa809212c562947c3a7e2df4e`.
- `20_이수중_2학기_기말_중3_유사-q14-solution`: 105°와 30°를 각각 같은 반직선의 각 그림으로 분리. plan SHA-256 `859f10fe2cde5f73dc3b95a189ddf84a79b5ca537e3f4a62c8484c66cd0880a9`.
- 현행 5b9d259f 공식 lint shallow/full 각 18/18 OK. 위 후보의 실제 재렌더·학생 화면·문제 슬롯 또는 기존 시각 HOLD 해소 확인은 NOT_RUN.

### #4294 운영 반영 확인 (2026-12-03)

- PR #4294 merge `5f873d98075811186659e4eadc966267008a6afe`. 아래는 출고 영수증의 승인 행·plan 및 SVG SHA-256이다. 공식 렌더·독립 학생 화면 검수 및 출고 판정은 해당 영수증 기준이며 CI·배포는 별도 확인.
- `20_매산여고_1학기_중간_고1_유사-q15-solution`: plan `4b527e846ac29ff789c28b4ffa62426d6c07b2a868372343171107c92923d2b4`; SVG `71def123c9f037555a5a21e214f992c71310b54406ce93933f8dcda846c76087`.
- `20_매산여고_1학기_중간_고2_수학I_유사-q20-solution`: plan `d627665a38cfffad295731c55646d94efec8a2f83f650e82a32bd2422690b28c`; SVG `23a1c82446ca18bfd856a3f33e72b2a21ea7b0d0f6040a2dbf63eb3fc23e522a`.
- `20_신흥중_2학기_중간_중3_유사-q23-solution`: plan `7f787c5415f6e16a54f1218db2461ca7db95d913351f3a4141349a09304402d3`; SVG `a8622068f8f35514e0c432bbd95f6e658d3dc351b84dff9e6da4ef4bf79a7fe1`.
- `20_연향중_2학기_기말_중2_유사-q16-solution`: plan `8bcfab9c240775fd226d6e87fd126e1b81071ca2c0b00d89dea463e6ce4221a4`; SVG `a8c7380be2325465daaeac89a8a4937bb362bdbcb6918578f734d90d8075c79d`.
- `20_연향중_2학기_기말_중3_유사-q1-solution`: plan `16f39bb207bb20a5a77880c64432ff19eebbc2b33d9e3b98a31aa483d7c2ec1c`; SVG `935769602212b799d2fa7baef0e4be26acf61e77aaa45387e5af2d9b912ff16e`.

## 운영 병합 #4301

독립 화면 검수 APPROVE, merge `927d8b0f558bebac2319dc4e1f94c49fea8d56b6`. 배포 결과 별도 확인.

- `20_연향중_2학기_기말_중3_유사-q5-solution`: plan SHA-256 `ce0685166272cdc11b1ee8d3a42c1b58c576fdeb4431c2a2bfe776da1aa60997`; SVG SHA-256 `4c68cb003207a49bc844b7666659d195f560aa7d10845848e35ef5f865ab472c`.
