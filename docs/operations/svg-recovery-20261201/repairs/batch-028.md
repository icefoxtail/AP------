# SVG 28배치 플랜 수리 기록

## 기준 및 lint

- 기준 `origin/main`: `6d9f42f5f540903a05ebb94fbabd9f822a4cd0e4` (2026-12-02). 이 main의 실제 `AUTHOR_GUIDE.md`, 공식 plan-lint, 현재 대상 JS와 production plan을 대조했다. 원 렌더 기준 뒤 대상 production plan이 main에서 먼저 해결된 경우는 없었다.
- 원 렌더 기준: `652a0279256cff2a2283e2f76a7a12413f704e06`.
- 공식 main 스크립트: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (위 main SHA).
- 수정 파일 39개: canonical production plan 32개와 현행 JS `problemPlanRef` 사본 7개.
- **shallow:** 39/39 OK, FAIL 0, SKIP 0, 종료 코드 0.
- **full:** 39/39 OK, FAIL 0, SKIP 0, 종료 코드 0.
- 첫 shallow 검사에서 동산중 q23 problem의 조각 포물선 꼭짓점 기록 누락을 찾았다. 화면에 표식과 좌표를 그리지 않는 `marker:"NONE"` 필수점으로 기록하고, 좌표 눈금과 metadata의 계산 좌표를 제거했다. 첫 full 검사에서 매산중 q24 solution의 짧은 BF 치수 `d4`가 40px 미만으로 실패해, 같은 선분에 소속되는 길이 라벨로 바꿨다. 두 수정 뒤 39개 전체를 shallow/full로 최종 재검해 모두 통과했다.
- Chromium 렌더·PNG/학생 화면·시험지 JS 연결·main 병합: `NOT_RUN` (렌더 담당 범위). 따라서 lint 통과가 실제 화면에서의 가독성 또는 배치 hold 해제를 뜻하지 않는다.
- 원 `batch-028.md`와 다른 작업자의 변경은 수정하지 않았다.

## 수정한 문항과 canonical plan

| 문항 키 | plan 경로 | 수정 요약 |
| --- | --- | --- |
| `20_금당중_2학기_중간_중2_수학-q10-problem` | `archive/tools/geometry-equation/production/plans/20_금당중_2학기_중간_중2_수학/q10-problem.plan.json` | 혼잡한 점 I 주변에 여유를 주도록 캔버스를 넓혔다. |
| `20_연향중_2학기_기말_중2_수학-q16-problem` | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중2_수학/q16-problem.plan.json` | AD=27 라벨을 양 끝이 정해진 자동 배치 치수 곡선으로 옮기고 학생용 설명을 간결하게 고쳤다. |
| `20_팔마중_2학기_기말_중2_기출-q8-problem` | `archive/tools/geometry-equation/production/plans/20_팔마중_2학기_기말_중2_기출/q8-problem.plan.json` | AD=9 치수 곡선을 겹치는 원호·선에서 비켜 배치했다. |
| `20_풍덕중_2학기_기말_중2_기출-q8-problem` | `archive/tools/geometry-equation/production/plans/20_풍덕중_2학기_기말_중2_기출/q8-problem.plan.json` | 두 번째 패널의 ξ 라벨을 교차하는 선에서 옮겼다. |
| `20_풍덕중_2학기_중간_중2_수학-q16-problem` | `archive/tools/geometry-equation/production/plans/20_풍덕중_2학기_중간_중2_수학/q16-problem.plan.json` | 같은 직선 위의 겹치는 두 치수를 곡선 치수로 바꾸고 서로 반대쪽에 배치했다. |
| `21_동산중_2학기_중간_중3_유사-q14-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_중간_중3_유사/q14-problem.plan.json` | 직각 위치, 삼등분점 D와 x각의 관계를 설명에 반영했다. |
| `21_동산중_2학기_중간_중3_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_중간_중3_유사/q18-problem.plan.json` | 발문과 일치하도록 C의 직각과 주어진 관계를 대체 설명에 추가했다. |
| `21_동산중_2학기_중간_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_중간_중3_유사/q20-problem.plan.json` | 주어진 값만 설명하고 풀이 중간값인 30° 라벨을 지웠으며 C의 직각 위치를 보완했다. |
| `21_동산중_2학기_중간_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_중간_중3_유사/q23-problem.plan.json` | 설명에서 계산 좌표를 제거하고 O,A,B,C 명칭을 그림에 맞췄다. 꼭짓점은 `marker:"NONE"` 필수점으로만 유지하고 숫자 눈금을 숨겨 문제 그림의 좌표 노출을 줄였다. |
| `21_매산중_2학기_중간_중3_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q12-problem.plan.json` | PR 직선 표시에 양끝 화살표를 넣었다. |
| `21_매산중_2학기_중간_중3_유사-q13-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q13-problem.plan.json` | 캡션·대체 설명을 학생이 바로 이해할 수 있는 짧은 문장으로 고쳤다. |
| `21_매산중_2학기_중간_중3_유사-q15-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q15-problem.plan.json` | 캡션·대체 설명을 간결한 학생용 문장으로 고쳤다. |
| `21_매산중_2학기_중간_중3_유사-q16-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q16-problem.plan.json` | 캡션·대체 설명을 간결한 학생용 문장으로 고쳤다. |
| `21_매산중_2학기_중간_중3_유사-q17-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q17-problem.plan.json` | AB 전체의 12cm를 A와 B 양 끝에 연결한 자동 배치 치수 곡선으로 옮겼다. |
| `21_매산중_2학기_중간_중3_유사-q18-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q18-problem.plan.json` | AB, BC, CA 전체 길이를 각 변 양 끝에 연결한 자동 배치 치수 곡선으로 표시했다. |
| `21_매산중_2학기_중간_중3_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q21-solution.plan.json` | 합성 그림에서 패널 자식 plan에 허용되지 않는 설명·출처 metadata를 제거했다. |
| `21_매산중_2학기_중간_중3_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q22-solution.plan.json` | 패널 자식 metadata를 정리하고 72°·36°·36° 라벨의 호 ring을 3·1·2로 나눴다. |
| `21_매산중_2학기_중간_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q23-problem.plan.json` | 패널 자식 metadata를 정리하고 AC=5 라벨을 A–C 양 끝 치수 곡선으로 옮겼다. |
| `21_매산중_2학기_중간_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q23-solution.plan.json` | 패널 자식 metadata를 정리하고 AC 길이 라벨을 A–C 치수 곡선으로 옮겼다. |
| `21_매산중_2학기_중간_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q24-problem.plan.json` | 7-24-25 및 AC=24 등 풀이로 얻는 정보를 설명에서 제거하고 하단 도형 캔버스를 넓혔다. |
| `21_매산중_2학기_중간_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q24-solution.plan.json` | 캔버스를 넓히고 BF, CF, CD, DE의 끝점을 잇는 곡선 치수를 추가했다. BF는 40px 미만 치수 제약에 걸려 같은 선분의 길이 라벨로 표현했다. |
| `21_신흥중_2학기_중간_중3_유사-q04-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_중간_중3_유사/q04-solution.plan.json` | 정다면체 각 라벨을 실제 각의 쐐기 안에 두도록 `WEDGE`로 지정했다. |
| `21_왕운중_2학기_중간_중3_유사-q06-problem` | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_중간_중3_유사/q06-problem.plan.json` | 대체 설명을 간결하게 하고 풀이로 얻는 절편값을 제거했다. |
| `21_왕운중_2학기_중간_중3_유사-q20-problem` | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_중간_중3_유사/q20-problem.plan.json` | 대체 설명을 간결하게 하고 풀이로 얻는 높이값을 제거했다. |
| `21_팔마중_2학기_중간_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_중간_중3_유사/q23-solution.plan.json` | 복합 plan의 긴 캡션·대체 설명을 짧은 한국어 문장으로 고쳤다. |
| `21_풍덕중_2학기_중간_중3_유사-q06-problem` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_중간_중3_유사/q06-problem.plan.json` | 대체 설명을 간결하게 고치고 정답 수치를 빼 두었다. |
| `21_풍덕중_2학기_중간_중3_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_중간_중3_유사/q21-solution.plan.json` | AB=12 표현식 라벨을 A–B 양끝이 지정된 곡선 치수로 바꿨다. |
| `21_풍덕중_2학기_중간_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_중간_중3_유사/q23-problem.plan.json` | 대체 설명을 간결한 학생용 문장으로 고치고 답을 유추하는 값을 제거했다. |
| `21_향림중_2학기_중간_중3_유사-q04-solution` | `archive/tools/geometry-equation/production/plans/21_향림중_2학기_중간_중3_유사/q04-solution.plan.json` | 길고 수식이 많은 캡션·대체 설명을 짧게 줄였다. |
| `21_향림중_2학기_중간_중3_유사-q14-problem` | `archive/tools/geometry-equation/production/plans/21_향림중_2학기_중간_중3_유사/q14-problem.plan.json` | 캡션·대체 설명을 주어진 조건 중심의 짧은 학생용 문장으로 고쳤다. |
| `21_향림중_2학기_중간_중3_유사-q15-problem` | `archive/tools/geometry-equation/production/plans/21_향림중_2학기_중간_중3_유사/q15-problem.plan.json` | 캡션·대체 설명을 주어진 조건 중심의 짧은 학생용 문장으로 고쳤다. |
| `21_향림중_2학기_중간_중3_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/21_향림중_2학기_중간_중3_유사/q21-solution.plan.json` | 수식이 긴 캡션·대체 설명을 간결한 한국어로 줄였다. |

## 현행 JS 참조 plan 사본 동기화

아래 `problemPlanRef` 사본 7개를 해당 canonical 수정본과 동일하게 맞췄다. 시험지 JS 및 `solutionPlanRef`는 변경하지 않았다.

- `archive/exams/similar/middle/m3/2mid/21_매산중_2학기_중간_중3_유사_plans/q12-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_왕운중_2학기_중간_중3_유사_plans/q06-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_왕운중_2학기_중간_중3_유사_plans/q20-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_풍덕중_2학기_중간_중3_유사_plans/q06-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_풍덕중_2학기_중간_중3_유사_plans/q23-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_향림중_2학기_중간_중3_유사_plans/q14-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_향림중_2학기_중간_중3_유사_plans/q15-problem.plan.json`

## 남은 사유와 후속 담당

### 계획 수정 없이 남긴 실패 1건

| 문항 키 | plan 경로 | 남은 이유 / lint |
| --- | --- | --- |
| `21_신흥중_2학기_중간_중3_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_중간_중3_유사/q06-solution.plan.json` | `TARGET_HORIZONTAL_OVERFLOW`는 plan 내부 그림이 아닌 archive 문항 페이지의 target overflow로 보고됐다. 기록상 imageRect는 390px 화면 안에 있고 `outsideScreenPx:0`인데 page target이 실패했다. plan 수정 근거가 없어 두지 않았으며 이 미수정 plan의 lint는 `NOT_RUN`; 렌더 담당이 현재 JS/page target을 확인해야 한다. |

### 수정한 실패·게시 보류의 화면 확인

나머지 실패 17건과 게시 보류 15건은 plan-level 수정을 마쳤고 canonical 및 활성 참조 사본 39개가 shallow/full lint를 통과했다. 실제 화면 재검은 렌더 담당 후속이다. 특히 q24 solution은 정점 이름과 짧은 치수의 위치, q24 problem은 하단 도형 가독성, Hyanglim q14/q15의 MathJax page preflight, Maesan q12/q17/q18의 선·치수 소속을 렌더 단계에서 확인해야 한다. 이 항목들은 화면 확인 전까지 게시 가능으로 표시하지 않는다.

## Round 2 후속 (2026-12-03, 최신 렌더 보고서와 재검)

- 최신 렌더 장부: `peer-f-b028-rerender-final-20261203.md` (source `f9eea9817291d94ca1b94c0b359cea820380e0ad`, repair `d02f250777994b0264984ee398032ad914662de1`). 앞선 39개 판정과 별도인 이번 대상은 렌더 실패 11건 및 hold 4건이다. main 반영 17건은 제외했다.
- 최종 린트 엔진 기준: 최신 fetch `origin/main` **`eba198e747136ec846c7ce4c46b80fe98488b89d`**. `c296f737bd6fa77e5b994eaf089205138e0d3c59` 뒤에 SVG 엔진 PR #4250 및 캡처 PR #4256이 병합된 것을 확인하고 lint checkout을 갱신했다. 최신 실제 AUTHOR_GUIDE의 `piecewise-discontinuous-spike-v1` 동일 축 `SHARED` 계약을 다시 읽었다. 이 변경은 이번 `construction-spike-v1` 계획에 영향을 주지 않지만 최종 린트는 최신 엔진에서 재실행했다. 공식 main `plan-lint.cjs` 결과는 **shallow 9/9 OK (FAIL 0, SKIP 0)**, **full 9/9 OK (FAIL 0, SKIP 0)**다. 화면 재렌더는 하지 않았다. 9개 모두 **재렌더 대기**다.

| 문항·역할 | 기존 실패/보류 사유 | 수정 내용 | Shallow / Full | plan 경로 | SHA-256 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| `20_금당중_2학기_중간_중2_수학 q10 problem` | `LAYOUT_INVENTORY_INCOMPLETE`, unresolved `I-name` | I 이름의 위·왼쪽 배치 힌트를 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/20_금당중_2학기_중간_중2_수학/q10-problem.plan.json` | `83DF411389D24CA9443D86A359081808DC67F17989DE82A3C5D68A1D604E3493` | 재렌더 대기 |
| `20_연향중_2학기_기말_중2_유사 q16 problem` | 보류: 기존 캡처에서 AD=27cm 화살촉이 AB 쪽에 붙어 보임. 최신 main 발문은 AD=36cm이고 canonical problem plan이 없었음 | 현재 main의 AD=36cm, 중점 D, 무게중심 G·G′ 조건으로 새 엔진 plan 작성. 치수는 A→D에 직접 연결하고 답의 길이·분할비는 캡션/대체 설명에서 제외 | OK / OK | `archive/tools/geometry-equation/production/plans/20_연향중_2학기_기말_중2_유사/q16-problem.plan.json` | `1D3B8137E1F6DEE2BFEB05D16CB42C39791A6CC17FF300B5C94536FC618A98A7` | 재렌더 대기 |
| `20_풍덕중_2학기_중간_중2_수학 q16 problem` | `LAYOUT_INVENTORY_INCOMPLETE`, unresolved `a5` | a5 라벨을 위·오른쪽으로 옮기는 힌트를 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/20_풍덕중_2학기_중간_중2_수학/q16-problem.plan.json` | `207080E32863D007BFF7A5DB3DD1B626E6650E1400FB6F747177128CA9233BC4` | 재렌더 대기 |
| `21_매산중_2학기_중간_중3_유사 q23 problem` | 복합 패널 0에서 `AC5-label` unresolved | AC=5 치수 방향을 오른쪽으로 두고 패널을 560×440으로 넓혀 위·왼쪽 힌트를 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q23-problem.plan.json` | `740C87F71A1DE53D3DFE3F1C1CA7FE083EA25E7D5A6979F62F2275B3947AE6B8` | 재렌더 대기 |
| `21_매산중_2학기_중간_중3_유사 q23 solution` | 복합 패널 0에서 `AC5-label` unresolved | AC=5 치수 방향을 오른쪽으로 두고 패널을 560×440으로 넓혀 위·왼쪽 힌트를 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q23-solution.plan.json` | `63D9313F39550FB4076C94D584EC9E4C06094F7DFE190D75586CEB4A62665D56` | 재렌더 대기 |
| `21_매산중_2학기_중간_중3_유사 q24 solution` | `LAYOUT_INVENTORY_INCOMPLETE`, unresolved `d7-label`, `E-name`, `l3` | 세 라벨에 서로 분리되는 방향 힌트를 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q24-solution.plan.json` | `CD0D9AF51FBA4678892E98068EDF5923D12D99263FB87AEA4F46D07ADCDCBBCD` | 재렌더 대기 |
| `21_풍덕중_2학기_중간_중3_유사 q21 solution` | `ANGLE_SECTOR_NOT_BENEATH_STROKES:right_0` | 중복으로 그리던 합성 각 표시를 제거하고 기존 `rightAngles`의 M 직각 표시는 보존; 학생용 caption/alt를 실제 도형 관계에 맞게 수정 | OK / OK | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_중간_중3_유사/q21-solution.plan.json` | `BEFF2CE9A96485F92A1488BCD692A6C8380F56841CE8BD51BC55DE6E057240C0` | 재렌더 대기 |
| `20_팔마중_2학기_기말_중2_기출 q8 problem` | 보류: 발문에 없는 파생 길이 AD=9cm가 그림에 주어짐 | AD=9 치수 표시를 지우고 조건 그림 설명을 중립적으로 교체 | OK / OK | `archive/tools/geometry-equation/production/plans/20_팔마중_2학기_기말_중2_기출/q8-problem.plan.json` | `49749D182EE44591DA919761A361EB471141F2D429739DB2AF4D519BE55B0E38` | 재렌더 대기 |
| `21_매산중_2학기_중간_중3_유사 q22 solution` | 보류: B 부근에서 72°·36°·36°와 길이 8 표기가 밀집 | 기존 각 호 ring 분리를 유지하고 길이 `l1`을 아래·오른쪽으로 옮기는 힌트를 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_중간_중3_유사/q22-solution.plan.json` | `5DBC86A3C95D94D0B09F53484928C8C018E33C5D56750F747EACB8C4D763A807` | 재렌더 대기 |

### 후속 보류 7건

| 문항·역할 | 최신 근거와 필요한 후속 변경 |
| --- | --- |
| `21_팔마중_2학기_중간_중3_유사 q23 solution` | Archive page preflight가 `MATH_TYPESET_INCOMPLETE`로 종료. 최신 main의 같은 시험 JS에서 q1 및 q22의 `solutionImageAlt`/`solutionImageCaption` 문자열이 수식 중간에서 잘려 각각 홀수 개의 `$` 구분자(9개, 11개)를 갖는다. 이 문자열을 완결된 수식으로 복구한 뒤 페이지 preflight와 렌더를 재시도해야 한다. 문항 JS 필드 수정이 필요해 이번 범위에서는 보류. |
| `21_향림중_2학기_중간_중3_유사 q04 solution` | 같은 시험 페이지 preflight가 `MATH_TYPESET_INCOMPLETE`. 최신 main의 q11·q14·q15·q17 `solutionImageAlt`/`solutionImageCaption`에 수식 중간 절단 및 홀수 `$` 구분자가 있다(각 11·5·11·5개). 이 필드들을 완결한 뒤 시험 페이지 preflight 및 렌더 재시도. 문항 JS 필드 수정이 필요해 보류. |
| `21_향림중_2학기_중간_중3_유사 q14 problem` | 위와 같은 q11·q14·q15·q17 이미지 대체 텍스트/캡션의 불완전 수식 때문에 시험 페이지 preflight가 실패한다. 해당 JS 필드 복구 후 렌더 재시도. |
| `21_향림중_2학기_중간_중3_유사 q15 problem` | 위와 같은 시험 페이지 preflight 실패. q11·q14·q15·q17 이미지 대체 텍스트/캡션의 불완전 수식 복구가 선행되어야 한다. |
| `21_향림중_2학기_중간_중3_유사 q21 solution` | 위와 같은 시험 페이지 preflight 실패. q11·q14·q15·q17 이미지 대체 텍스트/캡션의 불완전 수식 복구가 선행되어야 한다. |
| `20_풍덕중_2학기_기말_중2_기출 q8 problem` | 보류: 390px 화면에서 보기 다섯 그래프의 축 숫자와 보기 번호가 너무 작다. 현재 plan에는 모바일 breakpoint별 합성 패널 배치를 지정할 수 없어 plan-only 수정으로 보장할 수 없다. 엔진/페이지 표시 계층에서 모바일 확대 또는 세로 재배치를 지원하되 보기 5개와 축 라벨을 보존하는 변경이 필요하다. 업그레이드 후보 목록에도 등록했다. |

이번 배치의 실제 Chromium 렌더·화면 검수는 하지 않았다. 위 9개는 린트 통과 후 **재렌더 대기**이며, 보류 6건은 선행 수식 데이터 복구 또는 모바일 레이아웃 지원 뒤 다시 확인한다.

## 추가 재수리와 독립 화면 지적 (2026-12-03)

공식 5b9d259f shallow/full lint PASS. 렌더·학생 화면은 대기 중이며 실제 결과로 갱신한다. plan commit `fc1f310ec0`.

- `20_금당중_2학기_중간_중2_수학-q10-problem`: blob `a9b4b9d5a253a7ca6d12f857dba884d362eabf03`, SHA-256 `48e0d544aef9be825eb963afa613beef8cfa67e9b8eb891bf81812e26fa427fb`. 재렌더 대기.
- `20_연향중_2학기_기말_중2_유사-q16-problem`: blob `dabacdb11b714dafe8ef86a98bd1803bd09a5df1`, SHA-256 `ced9ba8bdedefe2a4e31ed80acd48a2a1c513916fbb1d1335a1aca15156cfe8b`. 재렌더 대기.
- `20_풍덕중_2학기_중간_중2_수학-q16-problem`: blob `ed0b8c84ba4702c5e2374e9915c280c6d4bbd224`, SHA-256 `c8e0ffc4d356693243d943c0db847f90c40236c7704274127f5c994d5b89a4eb`. 재렌더 대기.
- `21_매산중_2학기_중간_중3_유사-q23-problem`: blob `c453fff9331b3be9915365a8257484cf9690cb0a`, SHA-256 `3144e915bcba22965a9c82d983c17b066adf4d5acd42591f29fbfb771008a0cb`. 재렌더 대기.
- `21_매산중_2학기_중간_중3_유사-q23-solution`: blob `98a5fa3684a7960baad7fe88a99c438c7d31288b`, SHA-256 `eb1ed9aa430cd21ada87b2635e80e889fe4c22faa3fb46085f6e209bf7353de0`. 재렌더 대기.

- `21_매산중_2학기_중간_중3_유사-q24-solution`: scratch 후보 full lint `DIMENSION_TOO_SHORT:kBF__l3` FAIL; 기존 plan 유지, 재수리 필요.

- `21_매산중_2학기_중간_중3_유사-q24-solution` v2 SHA-256 `344800c17e9db520b2742742719d71dcebfd07fed264f6867729eea6f6bf6b36`: callout scale 보정, 5b9 shallow/full lint PASS. 앞선 full lint FAIL 후보 대체, 실제 렌더 및 화면 확인 대기.

## 운영 병합 #4301

독립 화면 검수 APPROVE, merge `927d8b0f558bebac2319dc4e1f94c49fea8d56b6`. 배포 결과 별도 확인.

- `21_풍덕중_2학기_중간_중3_유사-q21-solution`: plan SHA-256 `beff2ce9a96485f92a1488bcd692a6c8380f56841ce8bd51bc55de6e057240c0`; SVG SHA-256 `92ee2714a8715b54e716b9d8fa7f037dfa05f7f8cb1c23989e1177fdf23ff8fc`.
- `21_매산중_2학기_중간_중3_유사-q22-solution`: plan SHA-256 `5dbc86a3c95d94d0b09f53484928c8c018e33c5d56750f747eacb8c4d763a807`; SVG SHA-256 `79d3368780adebe94471e85ce6fed865d1fb04ecdbeb75648f3f7473541222a8`.

## Fourth 967 실렌더 실패 후 재수리 (2026-12-04)

현 967139ee1d 공식 shallow/full lint 각 PASS, 폰트 SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`. 결과는 실제 compose·학생 화면 재검 대기이며 lint만으로 성공이 아니다.

- `21_금당중_2학기_중간_중3_유사-q23-problem`: 최신 plan SHA-256 `e5deeee8c896837b4c166ab0f292765eff8fbee011aba03cd343725f067b7962`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_금당중_2학기_중간_중3_유사-q23-solution`: 최신 plan SHA-256 `61072f25910f3bcf543b3a42335baef9ed32325fd64c108810d73adc3706595b`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `20_풍덕중_2학기_중간_중2_수학-q16-problem`: 최신 plan SHA-256 `2667e6bb8ddffc3a29134f33d3d0cfc89ff93c9821f69dc09ce2aa805e1f46b7`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_매산중_2학기_중간_중3_유사-q23-problem`: 최신 plan SHA-256 `22ec6433ff48bcdc11818ca4c7bd6ce2ad9ca65a0d53939ba784f6add2c990d9`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_매산중_2학기_중간_중3_유사-q23-solution`: 최신 plan SHA-256 `a0b815259e77dc548ad704187ec1ce17b57f47b93164377dae1d329fb3360e7f`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.
- `21_매산중_2학기_중간_중3_유사-q24-solution`: 최신 plan SHA-256 `91a5b60c2dec43215f32200ac73a96bcfc302034db2276a93913278d623f7a5f`, 원 오류·source pin은 fourth-60-v6 실패 영수증 참조.

## 정식 300bc 재수리 (2026-12-04)

공식 300bc shallow/full 각 PASS. 실제 compose·독립 화면·문제 역할 누출 검수 전이며 이전 HOLD는 그때까지 유지한다.

- `20_팔마중_2학기_기말_중2_기출-q8-problem` plan SHA-256 `27f8434b9224499d125e72c404b703b40c94101325fe9e6a1002c22a3eb2f013`.

- 팔마 q8 문제의 원 PNG에서 누락되었던 AD=9cm를 전체 경로 표시와 설명으로 복원, GG′ 계산값은 넣지 않음. 이전 콘텐츠 HOLD 유지, 실제 수용·소속과 문제 역할 검수 대기.

## 금당중 q10 문제 콘텐츠 HOLD

- `21_금당중_2학기_중간_중3_유사-q10-problem`: 문제 그림 자체는 독립 화면 검수에서 정확하고 답 단서가 없으나, 원 JS의 정답 ②가 완결된 명제 없이 `sin a°`만 제시되어 옳은 보기를 판정할 수 없다. JS 선택지 교정과 독립 검수 전 게시 보류. plan-only 라인에서 JS는 변경하지 않음. 근거: `D:/svg-recovery-20261203/luna-problem-native-07-12-review-receipts.json` case 08.

## 운영 병합 #4314

문제 역할 preflight 및 독립 화면 검수 확인, merge `e8c6c97419a1e7abbce9fa41aa19c5b3f327fe72`. 배포 결과 별도 확인.

- `20_연향중_2학기_기말_중2_유사-q16-problem`: plan SHA-256 `ced9ba8bdedefe2a4e31ed80acd48a2a1c513916fbb1d1335a1aca15156cfe8b`; SVG SHA-256 `6c5371534c21192cdb6b5ebf5b9a016bfdc50c0a0e9624d7b61703bf469f2fdf`.

## 금당중 q10 문제 도형·정답 불일치 HOLD

- `20_금당중_2학기_중간_중2_수학-q10-problem`: 현 plan SHA-256 `48e0d544aef9be825eb963afa613beef8cfa67e9b8eb891bf81812e26fa427fb`은 ID=4cm로 표시한다. 내심에서 ID=IE이므로 이 표식이 맞다면 보기 ④도 참인데 현 JS 정답은 ①②이고 해설은 CE 또는 CF가 4cm라고 설명한다.
- 원 JS의 `q10.png` Git blob `7b3f76a4b520d63f5113619ec84c8d36bf81e893`, SHA-256 `2f4dc8640874ca90521233db261a23c90630f54ea39f66446c05072607173d38`를 직접 열었다. 원 PNG 자체의 하단이 잘려 C/E/F가 보이지 않고 4cm가 D–I 부근에 놓여 있어 ID에 가까워 보이나, 전체 원본 없이는 표식 소유를 확정할 수 없다. 발문 텍스트에는 4cm의 소유가 명시되지 않는다.
- plan 표식을 임의로 CE/CF로 옮기거나 JS/정답을 변경하지 않는다. 완전 원본 확보 또는 문제·정답 교정과 독립 검수 전 콘텐츠/증거 HOLD 유지.

- 금당 q10 검수 대상 source SHA-256 `3bc3b18a60bc957ae81bff6673d2bf09c0a149100f310f130f03fce61313696b`, 해당 SVG SHA-256 `ce6572af215689cd3f79e626ffb360ce77b2d1b54daeced1898a8899b03ddd55`. 해당 SVG는 출고 HOLD.

## 2026-12-04 운영 반영 #4317

- `archive/exams/similar/middle/m3/2mid/21_금당중_2학기_중간_중3_유사.js`, q23 `solution`: plan SHA-256 `61072f25910f3bcf543b3a42335baef9ed32325fd64c108810d73adc3706595b`; SVG SHA-256 `a7e1a26d57f089ed6b8768524d1919f80091de3b6765d30263b341a3dce21fe2`.
- PR #4317 merge `6890878426b37a3e35dc03c7c59fbb62637583f0`. CI·학생 배포 결과는 별도 확인 대상.
