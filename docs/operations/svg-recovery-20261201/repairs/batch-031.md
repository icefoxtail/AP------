# SVG 31배치 플랜 수리 기록

## 기준 및 검사

- 기준 main: 59d0f51099ad53ce749cae4ef905ecd7003c5884 (배치 시작과 기록 전 origin/main fetch에서 동일 확인)
- 수리 브랜치 시작점: 78e35f7209ac8f3f2e26ad92ecd9146aaddc5c1a (수리 브랜치 시작점)
- 근거: batch-031.md, 각 현행 시험지 JS와 plan, 현 main의 archive/tools/geometry-equation/production/AUTHOR_GUIDE.md, docs/agents/visual-svg.md.
- 수정: 렌더 실패 21건과 게시 보류 5건의 plan 26개.
- 최신 main에서 이미 해결된 25건은 건너뛰었다. 기존 batch-031.md는 수정하지 않았다.
- 공식 검사: main 59d0f51099ad53ce749cae4ef905ecd7003c5884의 archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs.
  - 최종 shallow: 26개 중 OK 26, FAIL 0, SKIP 0.
  - 최종 full(기본 실행): 26개 중 OK 26, FAIL 0, SKIP 0.
  - 첫 shallow 시도에서 INLINE 치수의 필수 side 필드가 빠진 1건을 발견해 원래 screen-side 값을 복구한 뒤, 변경 대상 26개만 다시 검사했다.
- Chromium 렌더, PNG 확인, 시험지 JS 연결 및 main 병합: NOT_RUN (렌더 담당 범위).

## 수정한 plan

| 문항 키 | plan 경로 | 수정 요약 |
|---|---|---|
| 19_동산중_2학기_중간_중2_수학-q15-problem | archive/tools/geometry-equation/production/plans/19_동산중_2학기_중간_중2_수학/q15-problem.plan.json | 내부 대각선 AC·BD 치수를 INLINE으로 바꾸고 유효한 screen-side를 유지해 선 교차를 줄였다. |
| 19_동산중_2학기_중간_중2_수학-q25-problem | archive/tools/geometry-equation/production/plans/19_동산중_2학기_중간_중2_수학/q25-problem.plan.json | BD=6 치수를 도형 아래쪽으로 이동했다. |
| 19_동산중_2학기_중간_중2_수학-q23-solution | archive/tools/geometry-equation/production/plans/19_동산중_2학기_중간_중2_수학/q23-solution.plan.json | 17.5° 각 라벨에 LEADER 배치를 지정하고 캔버스를 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q5-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q05-problem.plan.json | 외심 O와 변의 중점 N이 겹쳐 보이지 않도록, 길이 조건이 없는 삼각형의 대표 좌표를 외심·중점·수선 관계를 유지하며 조정하고 캔버스를 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q10-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q10-problem.plan.json | D/F 접점 이름을 위한 캔버스 여백을 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q10-solution | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q10-solution.plan.json | D/F 접점 이름을 위한 캔버스 여백을 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q20-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q20-problem.plan.json | 교점 E와 선분 라벨의 가독성을 위해 캔버스를 넓혔다. |
| 19_신흥중_2학기_중간_중2_수학-q23-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q23-problem.plan.json | 캔버스를 넓히고 DC 위의 길이 6 라벨을 D에서 떨어진 위치로 옮겼다. |
| 19_연향중_2학기_중간_중2_수학-q19-problem | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q19-problem.plan.json | 네 평행선 이름 n을 선분에서 벗어난 위치로 옮기고 캔버스를 넓혔다. |
| 19_연향중_2학기_중간_중2_수학-q19-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q19-solution.plan.json | 네 평행선 이름 n을 선분에서 벗어난 위치로 옮기고 캔버스를 넓혔다. |
| 19_연향중_2학기_중간_중2_수학-q6-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q06-solution.plan.json | 내심 I의 이름과 중심각 라벨을 위한 캔버스 여백을 넓혔다. |
| 19_연향중_2학기_중간_중2_수학-q7-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q07-solution.plan.json | 15° 각 라벨에 LEADER 배치를 지정하고 캔버스를 넓혔다. |
| 19_강남여고_1학기_중간_고2_수학I_유사-q7-solution | archive/tools/geometry-equation/production/plans/19_강남여고_1학기_중간_고2_수학I_유사/q07-solution.plan.json | 그래프와 겹치는 y=4 눈금만 제거하고 y=-3은 유지했다. |
| 19_금당고_1학기_중간_고2_수학I_유사-q11-solution | archive/tools/geometry-equation/production/plans/19_금당고_1학기_중간_고2_수학I_유사/q11-solution.plan.json | 점 P/Q 및 수평선과 겹치는 y=4 눈금만 제거하고 x=-2는 유지했다. |
| 19_매산고_1학기_중간_고2_수학I_유사-q3-solution | archive/tools/geometry-equation/production/plans/19_매산고_1학기_중간_고2_수학I_유사/q03-solution.plan.json | 곡선과 겹치는 x=1 눈금만 제거하고 점근선 y=-4는 유지했다. |
| 19_매산고_1학기_중간_고2_수학I_유사-q19-solution | archive/tools/geometry-equation/production/plans/19_매산고_1학기_중간_고2_수학I_유사/q19-solution.plan.json | 곡선과 겹치는 x=-2, y=-3 눈금만 제거하고 나머지 유효 눈금은 유지했다. |
| 19_매산여고_1학기_중간_고2_수학I_유사-q6-solution | archive/tools/geometry-equation/production/plans/19_매산여고_1학기_중간_고2_수학I_유사/q06-solution.plan.json | 공통점 (0,1)과 겹치는 y=1 눈금을 제거했다. |
| 19_매산여고_1학기_중간_고2_수학I_유사-q18-solution | archive/tools/geometry-equation/production/plans/19_매산여고_1학기_중간_고2_수학I_유사/q18-solution.plan.json | 공통점 (0,1)과 겹치는 y=1 눈금을 제거했다. |
| 19_순천여고_1학기_중간_고2_수학I_유사-q19-solution | archive/tools/geometry-equation/production/plans/19_순천여고_1학기_중간_고2_수학I_유사/q19-solution.plan.json | 풀이에 필요한 P 및 5·12·13 치수는 유지하고 충돌하는 기본 축 눈금 라벨을 비웠다. |
| 19_신흥중_2학기_기말_중2_유사-q6-solution | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_기말_중2_유사/q06-solution.plan.json | 내분 자동 라벨 대신 M=3, G=4의 숨긴 정규화 위치와 MG=1, GD=2 구간 표식을 써 점값이 보이지 않게 했다. |
| 19_연향중_2학기_기말_중2_유사-q21-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중2_유사/q21-solution.plan.json | A/G/D와 G′를 두 점 줄에 나눠 같은 눈금에서 보여 D와 G′ 이름이 겹치지 않게 했다. |
| 19_강남여고_1학기_중간_고2_수학I_유사-q26-problem | archive/tools/geometry-equation/production/plans/19_강남여고_1학기_중간_고2_수학I_유사/q26-problem.plan.json | 반원 위쪽에 학생이 볼 수 있는 “예: n=4 (8등분)”을 추가했다. 최소 n이나 정답은 표시하지 않았다. |
| 19_동산중_1학기_기말_중3_유사-q19-solution | archive/tools/geometry-equation/production/plans/19_동산중_1학기_기말_중3_유사/q19-solution.plan.json | 꼭짓점 높이 차이와 계수 비교로 폭이 넓은 이유를 학생용 문장으로 분명히 했다. |
| 19_동산중_1학기_기말_중3_유사-q21-problem | archive/tools/geometry-equation/production/plans/19_동산중_1학기_기말_중3_유사/q21-problem.plan.json | 부호 조건에 맞는 일반 포물선으로 바꾸고 정확한 계수/꼭짓점 좌표와 점표시를 제거했다. |
| 19_가산중_1학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/19_가산중_1학기_기말_중3_유사/q14-solution.plan.json | 넓은 포물선의 구간을 -3≤x≤3으로 늘려 비교 범위에 맞췄다. |
| 19_연향중_2학기_중간_중2_유사-q18-problem | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_유사/q18-problem.plan.json | CD=3 라벨을 CD 위에서 D 쪽으로 옮겨 CE와 혼동되지 않게 했다. |

## 남은 조치

### 렌더/계획 밖 원인

| 문항 키 | plan 경로 | 관측 오류 | 다음 조치 / 필요한 기능 |
|---|---|---|---|
| 19_신흥중_2학기_중간_중2_수학-q14-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q14-problem.plan.json | TARGET_HORIZONTAL_OVERFLOW, viewport 390, outsideScreenPx=0 | 그림 바깥 잘림이 아니라 Archive phone/page target overflow 판정 문제로 보인다. 렌더 담당이 target template/status 계산을 확인한다. |
| 19_연향중_2학기_중간_중2_수학-q14-problem | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q14-problem.plan.json | POLICY_PROVENANCE_MISMATCH: POLICY_NOT_DERIVED_FROM_EVIDENCE | capture/provenance가 근거 증거에서 도출되도록 렌더 담당이 evidence 결속을 고친다. |
| 19_연향중_2학기_중간_중2_수학-q14-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q14-solution.plan.json | POLICY_PROVENANCE_MISMATCH: POLICY_NOT_DERIVED_FROM_EVIDENCE | 위 문항과 같은 capture/provenance 원인. plan 변경 대상이 아니다. |
| 19_이수중_2학기_중간_중2_유사-q23-problem | archive/tools/geometry-equation/production/plans/19_이수중_2학기_중간_중2_유사/q23-problem.plan.json | POLICY_PROVENANCE_MISMATCH: COMPOSITE_PANEL_SVG_MISMATCH | composite SVG와 capture fingerprint/provenance를 렌더 담당이 재확인한다. |
| 19_이수중_2학기_중간_중2_유사-q24-problem | archive/tools/geometry-equation/production/plans/19_이수중_2학기_중간_중2_유사/q24-problem.plan.json | TARGET_HORIZONTAL_OVERFLOW, viewport 390, outsideScreenPx=0 | Archive phone/page target overflow 판정을 렌더 담당이 확인한다. |

### 게시 보류 중 계획 수정 불가/기존 그림 매핑

| 문항 키 | plan 경로 | 남은 사유 / 필요 조치 |
|---|---|---|
| 19_금당고_1학기_중간_고2_수학I_유사-q9-problem | archive/tools/geometry-equation/production/plans/19_금당고_1학기_중간_고2_수학I_유사/q09-problem.plan.json | 원뿔 전개도 부채꼴 채움은 plan의 highlights 없이 엔진이 기본 채움을 그리며, CONE net에는 fill 제거 plan 옵션이 없다. 엔진에 원뿔 전개도의 면/부채꼴 채움을 끄는 선택 기능이 필요하다. plan은 복사/수정하지 않았다. |
| 19_동산중_1학기_기말_중3_유사-q20-problem | archive/tools/geometry-equation/production/plans/19_동산중_1학기_기말_중3_유사/q20-problem.plan.json | 현 plan은 교차 x=0을 경계로 [-2,0], [0,2] 두 영역으로 나눠 두 곡선 사이를 지정하며 AUTHOR_GUIDE 계약에 맞다. 출력 띠가 원점 부근으로 축소되는 문제는 엔진 영역 경계/채움 처리 후속이다. |
| 19_풍덕중_2학기_기말_중2_기출-q21-problem | archive/tools/geometry-equation/production/plans/19_풍덕중_2학기_기말_중2_기출/q21-problem.plan.json | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING. 기존 이미지/복수 그림 연결 확인이 필요하다. plan 수정 및 lint 대상 아님. |
| 19_풍덕중_2학기_기말_중2_기출-q23-problem | archive/tools/geometry-equation/production/plans/19_풍덕중_2학기_기말_중2_기출/q23-problem.plan.json | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING. 기존 이미지/복수 그림 연결 확인이 필요하다. plan 수정 및 lint 대상 아님. |

### 발견된 원문 값 모순

19_동산중_2학기_중간_중2_수학 q15 발문은 평행사변형에서 AC=8, BD=12, BC=10을 동시에 준다. 대각선 반쪽 길이 4와 6의 합이 BC=10과 같아 삼각형 BOC가 퇴화하므로 비퇴화 평행사변형과 양립하지 않는다. plan의 치수 배치 오류는 고쳤지만 원문 문항/해설 정합성은 이 작업의 plan 범위 밖이라 source 담당 확인이 필요하다. 학생 그림 렌더 완료로 보지 않는다.

## 2026-12-03 최신 재렌더 판정과 round 2

- 최신 기준 `origin/main`: `3ecab8242eaa363f5a6dd8af00e30cfef086df73`. 이 기준의 추가 커밋은 팔마고·복성고 기출과 자산을 추가했으며, 아래 문항 JS, plan, AUTHOR_GUIDE, SVG 운영 지침 또는 plan-lint에는 변경이 없었다. 최신 문항 내용은 기존 main plan/source 대조 결과를 유지한다.
- 최신 판정 원본: `peer-h-b031-rerender-final-20261203.md`. 26건 중 렌더 실패 12건을 다시 처리했다. 기존 그림 유지 2건(q25 동산중, q5 신흥중)은 요청에 따라 제외했다.
- 공식 검사기: 최신 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`; 후보 플랜은 이 작업 브랜치 파일을 대상으로 `--engine`을 최신 main 체크아웃에 지정했다.
  - shallow: 12개 중 OK 12, FAIL 0, SKIP 0 (exit 0).
  - full(기본 실행): 12개 중 OK 12, FAIL 0, SKIP 0 (exit 0).
- 아래 12개는 린트 통과 상태 `재렌더 대기`. Chromium 재렌더·PNG 확인·JS 연결·main 병합은 이 작업 범위에서 실행하지 않음 (`NOT_RUN`).

| 문항·역할 | 원래 최신 실패 사유 | 수정 내용 | shallow / full | 플랜 경로 | SHA-256 |
|---|---|---|---|---|---|
| 19_신흥중_2학기_중간_중2_수학 q10 문제 | `LAYOUT_INVENTORY_INCOMPLETE: D-name` | 캔버스를 720×560으로 넓히고 D 이름표를 위·왼쪽으로 유도. 직각 조건과 반지름 3 cm·1 cm, 접점 D/E/F는 유지하고 문제 그림에 넓이 답은 넣지 않음. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q10-problem.plan.json` | `ADAE86947F2AD4F7CBEA8E858E8CBE49D8F18C37B9A74B927A1A78C8B424227F` |
| 19_신흥중_2학기_중간_중2_수학 q10 해설 | `LAYOUT_INVENTORY_INCOMPLETE: D-name` | 캔버스와 D 이름표 위치를 조정. 접점·반지름 조건과 해설의 넓이 7 cm²는 캡션/설명에 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q10-solution.plan.json` | `1727B990B252DF714EC3F907F00929F71A042F3F496B28AA6613EAD64B0A8B10` |
| 19_신흥중_2학기_중간_중2_수학 q20 문제 | `LAYOUT_INVENTORY_INCOMPLETE: E-name` | 캔버스를 720×560으로 넓히고 E 이름표를 아래·오른쪽으로 유도. 원문 길이와 평행 관계는 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q20-problem.plan.json` | `90E7ED8E2D3A23B26923EF63FC367B9F24B663CE1077A24817857F612BA432EB` |
| 19_신흥중_2학기_중간_중2_수학 q23 문제 | `LAYOUT_INVENTORY_INCOMPLETE: D-name, l0` | 캔버스를 넓히고 D 이름표 위치를 조정. 필요 없는 l0 식 라벨은 빼되 AD=2, DC=6, EC=4와 ∠A=∠DEC 조건은 보존. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중2_수학/q23-problem.plan.json` | `F9B734A9F9A4980D3F72D7FA83425D3BA8824112E509CED657B2393012F21D2F` |
| 19_연향중_2학기_중간_중2_수학 q19 문제 | `LAYOUT_INVENTORY_INCOMPLETE: parallel-name-2` | 평행선 이름을 교점·연장선과 떨어진 좌표로 옮기고 캔버스를 넓힘. 네 평행선과 x, 3, 6 및 6, y, 4 구간 표시는 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q19-problem.plan.json` | `20557740B0B0A7CF659A7534077B09EEE22651974A5CD83F8F9759013B7F34C9` |
| 19_연향중_2학기_중간_중2_수학 q19 해설 | `LAYOUT_INVENTORY_INCOMPLETE: parallel-name-2` | 평행선 이름을 겹침 없는 위치로 옮기고 캔버스를 넓힘. 비 2:3, x=9, y=2, x+y=11은 해설 그림 설명에 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q19-solution.plan.json` | `53EDEF4070121EFAC03BD8F1CBA198B5552D2BDE50B8DB1D32FC35082E4BCC6D` |
| 19_연향중_2학기_중간_중2_수학 q6 해설 | `LAYOUT_INVENTORY_INCOMPLETE: I-name` | 캔버스를 넓히고 내심 I 이름표를 아래·오른쪽으로 유도. 110°, 120°, 130° 중심각과 ∠ABC=80°를 설명에 보존. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q06-solution.plan.json` | `AEB35B5A0696ABCAD8B14B4C79FD04B30CC5EC0032E43A9617183B930CD2E724` |
| 19_연향중_2학기_중간_중2_수학 q7 해설 | `LAYOUT_INVENTORY_INCOMPLETE: a3-label` | 캔버스를 넓히고 세 번째 각 라벨을 위·오른쪽으로 유도. 20°, 35°, 15° 및 합 70°를 유지. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중2_수학/q07-solution.plan.json` | `042713AC3442516C6AD1FCA85165766C105C922CE4CFE0F3B7168D8D6280C280` |
| 19_매산고_1학기_중간_고2_수학I_유사 q19 해설 | `LAYOUT_INVENTORY_INCOMPLETE: tick-x-2-label` | x=2 경계 눈금은 유지하고 그 숫자 라벨만 오른쪽 아래로 유도해 곡선과 겹치지 않게 함. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_매산고_1학기_중간_고2_수학I_유사/q19-solution.plan.json` | `4F94B966E7EFCB8AB99ED820D43AD1AB24EDC1FBDBEB601D3F192D91599E657C` |
| 19_연향중_2학기_기말_중2_유사 q21 해설 | `NL_POINT_VALUE_SHOWN:G` | 같은 수직선의 G·H 값 중복 라벨만 숨김. A=0, D=27, G=18, H=24인 내분 관계와 설명은 보존. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중2_유사/q21-solution.plan.json` | `3ADCC8A0BA9A971F260E7A8B5405DDDB3A7CCE70DECB7687F532F1572ED29D23` |
| 19_강남여고_1학기_중간_고2_수학I_유사 q7 해설 | HOLD: y=4 점근선 누락, g가 거의 수평으로만 보여 평행이동 관계가 안 읽힘 | 두 함수의 수평점근선 y=−3, y=4를 점선으로 추가하고 sourceConditions에 대응시킴. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_강남여고_1학기_중간_고2_수학I_유사/q07-solution.plan.json` | `AD21278A1D9DE221EBF4F65925CDFFABD35F130900F46D452915AE28BBE1D1FF` |
| 19_매산여고_1학기_중간_고2_수학I_유사 q6 해설 | HOLD: 다섯 점 A–E와 곡선 f–k 사이에 보기의 좌표가 없어 비교가 불분명 | A(1,4), B(1,2), C(2,9), D(−1,3), E(1,1/5) 좌표를 각 점에 표시하고 라벨 위치를 나눔. 이는 해설용 그림이며 문제 정답을 새로 노출하지 않음. | PASS / PASS | `archive/tools/geometry-equation/production/plans/19_매산여고_1학기_중간_고2_수학I_유사/q06-solution.plan.json` | `C5C8FDA750689D8FED77D6B5C9A7F12BD73A71F267F80D5B7AD2AFD421646123` |

### 최신 판정에 따른 제외·보류

| 문항·역할 | 판정 | 원래 사유와 처리 |
|---|---|---|
| 19_동산중_2학기_중간_중2_수학 q15 문제 | 보류 | `DIMENSION_LABEL_AMBIGUOUS_OWNER` 수정만으로 해결되지 않는다. AC=8, BD=12에서 대각선 반쪽이 4와 6이고 BC=10이므로 삼각형 BOC가 퇴화한다. 원문 수치/정답 근거를 바로잡아야 하며 plan만으로는 사실에 맞는 비퇴화 그림을 만들 수 없다. 문항 본문 수정 권한 밖. |
| 19_동산중_2학기_중간_중2_수학 q23 해설 | 최신 main 수정으로 이전 실패 대체 | 이전 `ang0_1-label` 배치 실패는 구 plan 판정. 최신 main plan에서 강제 LEADER 설정이 제거되어 같은 실패 대상이 아니다. 이번 플랜 수정·린트는 하지 않았으며 재렌더는 후속 확인. |
| 19_동산중_1학기_기말_중3_유사 q21 문제 | 최신 main 수정으로 이전 HOLD 대체 | 이전 plan은 위로 열린 제4사분면 꼭짓점 V(1,−2)를 그려 제시된 제2사분면 꼭짓점·아래로 열린 포물선과 모순됐다. 최신 main plan은 계수 −1, −4, −1(상수항 우선 표기)에 맞는 아래로 열린 포물선과 V(−2,3)을 사용한다. 이번 라운드에서 변경하지 않음. |
| 19_동산중_1학기_기말_중3_유사 q19 해설 | 보류 | 두 화면 폭에서 해설 본문이 여러 칸으로 겹쳐 읽기 어렵다는 HOLD. JS/문항 본문 줄바꿈·레이아웃 수정이 필요해 plan-only 범위에서 보류. |
| 19_신흥중_2학기_중간_중2_수학 q5 문제 | 제외·기존 그림 유지 | 기존 q05.png가 읽히고 교체 결함이 확인되지 않았다는 유지 판정. |
| 19_동산중_2학기_중간_중2_수학 q25 문제 | 제외·기존 그림 유지 | 현행 HTML의 s04.png 원본을 런타임에서 확인할 수 없어 교체 필요성·정보 동등성을 판단할 근거가 없음. |
| 19_신흥중_2학기_중간_중2_수학 q14 문제 | 보류 | `TARGET_HORIZONTAL_OVERFLOW`(390 px, outsideScreenPx=0). plan 밖 Archive phone/page target 판정이 원인으로 기록됨. 렌더 담당이 target template/status 계산을 확인해야 함. |
| 19_연향중_2학기_중간_중2_수학 q14 문제·해설 | 보류 2건 | `POLICY_PROVENANCE_MISMATCH: POLICY_NOT_DERIVED_FROM_EVIDENCE`. capture/provenance가 실제 evidence에서 도출되도록 렌더 증거 결속 수정이 필요. |
| 19_이수중_2학기_중간_중2_유사 q23 문제 | 보류 | `POLICY_PROVENANCE_MISMATCH: COMPOSITE_PANEL_SVG_MISMATCH`. composite SVG와 capture fingerprint/provenance 대조가 필요. |
| 19_이수중_2학기_중간_중2_유사 q24 문제 | 보류 | `TARGET_HORIZONTAL_OVERFLOW`(390 px, outsideScreenPx=0). Archive phone/page target 판정 확인이 필요. |
| 19_금당고_1학기_중간_고2_수학I_유사 q9 문제 | 보류 | cone net 기본 부채꼴 채움을 끌 plan 옵션이 없음. 원뿔 전개도 채움 제어 엔진 기능이 필요. |
| 19_동산중_1학기_기말_중3_유사 q20 문제 | 보류 | 현재 두 영역 plan은 AUTHOR_GUIDE 조건대로 교차 x=0에서 나눴다. 렌더에서 색 영역이 원점 부근으로 줄어드는 현상은 엔진 영역 경계/채움 처리 수정이 필요. |
| 19_풍덕중_2학기_기말_중2_기출 q21·q23 문제 | 보류 2건 | `EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING`. 기존 이미지·복수 그림 연결을 확인할 때까지 교체 plan을 연결하거나 수정하지 않는다. 유지 판정이 아직 없어 이번 장부에는 보류로 남김. |

**요약:** 12 플랜 수정, shallow/full 각각 12건 통과(12건 재렌더 대기), 최신 기준 보류 11건, 기존 그림 유지 제외 2건. 이전 실패 1건(q23 해설)과 HOLD 1건(q21 문제)은 최신 main plan 수정으로 대체되어 이번 수정 대상에서 제외.

## 후속 재렌더 보정 후보 (2026-12-03)

- 19 강남여고 q7 해설: y=4 눈금 미배치에 창을 조정하고 두 점근선 및 눈금 보존. SHA-256 `2e67fd161fefd65fcf81df84b5221d51a8165f7fee5fe28ebedf51b6b7d9bd3c`.
- 19 매산고 q19 해설: x=2, y=-3 눈금 미배치에 창 조정과 겹치는 점근선 식 라벨만 숨김. y=-3 눈금·수평선 보존. SHA-256 `178fcc98eab4a4b134c2e22024caa7d97a7ff493d402e25079619943a5d623e9`.
- 19 매산여고 q6 해설: 미등록 A-coordinate 힌트 등 강제 좌표 힌트를 제거하고 다섯 점·좌표는 보존. SHA-256 `848e27b46b0dc4dd5d8cb5d03d8ee7bf3e339f7081401ece413977b8124870c9`.
- 19 신흥중 q10 문제: D 이름 미배치에 캔버스 확대와 강제 힌트 제거. 원·점·직각 및 주어진 반지름을 보존하고 정답은 노출하지 않음. SHA-256 `40e9c1abd8b1bcf1bb458465bbcc060216fe1310083434f1357770b7e96d6059`.
- 5b9d259f 공식 shallow/full 네 건 각각 OK; 재렌더·실제 학생 화면 확인 NOT_RUN.
- 19 신흥중 q10 해설의 D 이름과 q20 문제의 E 이름 미배치에 각각 캔버스를 720×600으로 늘리고 강제 이름 힌트를 제거했다. 기존 점·치수·직각/평행 표시를 유지하며 문제 q20은 주어진 6·4·5 외 풀이 결과를 담지 않는다. q10 SHA-256 `b108840231484aacf00d15e991c572d8a14e930926e1861f7975e35fc62f6c86`, q20 SHA-256 `10dc0f2f4d4b2dcaf7d937f0a406880647bb41b822a271ca88ed4d5cf3060465`; 5b9 공식 shallow/full 각 2/2 OK. 렌더·실제 화면 검수 NOT_RUN.
- 19 신흥 q23 문제: D 이름 미배치에 캔버스를 확대하고 강제 힌트를 제거, 주어진 각과 2·6·4를 보존. SHA-256 `260b16cd414834847548a9832521f85e7677c57f79bb383f6a80e44d9a8841c2`.
- 19 연향 2학기 기말 유사 q21 해설: 한 수직선의 D와 G′ 이름이 가까워 같은 눈금의 둘째 줄에 D를 두고 첫 줄의 대응 위치와 일치함을 설명. 18·6·3과 내분 관계 보존. SHA-256 `c88c45bb98d81d69c7d547afb105295ba62a1c8e85def012ad0ac3fec902785a`. 두 줄이 실제로 정렬되고 관계를 명확히 보여 주는지 화면 확인 필요.
- 19 연향 2학기 중간 q19 문제: 평행선 n 이름의 앵커를 해당 직선 방향으로 조정하고 캔버스 확장. 주어진 길이와 변수만 유지. SHA-256 `5d249ced37e694451609c0c5ea649e53e641ffdc9e47024508a2cb66a986c3c1`.
- 5b9d259f 공식 lint shallow/full 각 3/3 OK. 재렌더·학생 화면 검수 NOT_RUN.
- 19 연향중 2중간 q6 해설: I 이름 미배치에 I에서의 110°·120°·130° 세 각을 같은 반직선의 별도 각 그림으로 옮기고 본 도형과 선분을 보존했다. SHA-256 `54020e040bd11d218dd3ea73684dea05daba5b670e16b6c05b969f3b42980570`, 5b9d259f 공식 shallow/full 각 1/1 OK. 재렌더 및 각-원래 도형 대응·학생 화면 확인 NOT_RUN.
- 19 연향중 2중간 q7 해설: a3 15° 라벨 미배치에 지시선과 캔버스 확대를 적용하고 기존 각·등변 표시 유지. SHA-256 `a72d00175b91e4268b6b4f90120bdc8d623f493dd3d2c5a4d589e1d832172929`.
- 강남여고 q7 재시도에서 y=4 눈금, 매산고 q19의 x=2·y=-3 눈금, 매산여고 q6의 y=1 눈금이 각각 다시 배치되지 않았다. 의미를 보존하도록 순서대로 점근선 y=4 라벨, 절편 (2,0) 및 점근선 y=-3 라벨, 다섯 곡선의 공통점 (0,1) 좌표로 표시 방식을 바꿨다. 각 SHA-256 `94c99cca08de7af2213d3f78b41e473fd130708a1d592b8fd451f6b1e592031a`, `2bd3c207962bb6fc3f7888eefc3c0d486a5922b0f2bddb8a2a5fa67cfd5c5829`, `f1797c24739cfde5f30fbd00fadcbd615cc5f608816f2f7faa723d2923085004`. 5b9 공식 shallow/full 각 3/3 OK. 재렌더·점근선/좌표의 실제 대응·휴대폰 검수 NOT_RUN.
- 후속 실제 재렌더에서 신흥 q10 문제·해설 D 이름, q20 문제 E 이름, q23 문제 D 이름, 연향 q21 해설의 G′ 이름·내분비 배치가 다시 실패했다. q10은 모든 점을 90° 강체 회전(8/8 좌표 대조), q20·q23은 주어진 길이를 각각 A-E-C·A-D-C 별도 선분에 보존, q21은 동일 눈금 세 줄에서 A/G, G′, D를 나누어 내분비를 보존했다. 각 SHA-256 순서대로 `bee14d5959dc40d513009e0c8e37077824263b4a93864455f13cf5857125eabb`, `d366a42d2769e5552d341e2f0a0eb660b3cc308da64b2e672df3b0beebaa5216`, `ff584c30eb925de8e6f5b7945d36edec08bb521d4e8e5f38035c5440b1c74c93`, `864d051fae1eef48f62555da62a711c348f35b84866ddd336245d6131d98f126`, `56fe4ec5630b881dc1bbaa50148c746e88144d65219fcf3458c79543aceaf4fd`.
- 위 다섯 건과 batch29 풍덕 q16은 5b9d259f 공식 shallow/full 각 6/6 OK, 재렌더·문제 슬롯·줄 정렬 및 화면 판정 NOT_RUN.

### 재시도 후 추가 보정 후보 (2026-12-03)

- `19_연향중_2학기_중간_중2_수학-q6-solution`: I 중심 세 각을 두 각 그림으로 분리. plan SHA-256 `7639e7f0bfd29416dc6f1562b69f2d54f82edbdaad3fce14d10493767604196e`.
- `19_연향중_2학기_중간_중2_수학-q7-solution`: B의 15°를 별도 각 그림으로 분리. plan SHA-256 `9614d4cb233d82f3f69ac0cc76330b9c701b049759c3c8368659cd8a30134d35`.
- `19_연향중_2학기_중간_중2_수학-q19-problem`: 평행선 n 이름을 실제 Q2 끝에 연결. plan SHA-256 `5b43483c0dc2317d1341bca77000a8573d7cedb67950f8ea484ad115715ad505`.
- 현행 5b9d259f 공식 lint shallow/full 각 18/18 OK. 위 후보의 실제 재렌더·학생 화면·문제 슬롯 또는 기존 시각 HOLD 해소 확인은 NOT_RUN.
