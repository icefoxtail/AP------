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
