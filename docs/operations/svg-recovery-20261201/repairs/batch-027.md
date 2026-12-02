# SVG 27배치 플랜 수리 기록

## 기준 및 lint

- 기준 `origin/main`: `13399e2dc931a9bab98919e6389dbc2163d0654c` (2026-12-02). 현재 `AUTHOR_GUIDE.md`, 공식 plan-lint, 대상 JS와 production plan을 대조했다.
- 원 렌더 기준: `652a0279256cff2a2283e2f76a7a12413f704e06`. 최신 main에서도 이 배치 대상 production plan은 렌더 기준 이후 바뀌지 않았다.
- 공식 main 스크립트: `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (위 main SHA).
- 검사 중 main은 `744b7f70c2c17ea442a778e10c72b08595fb6796`에서 위 SHA로 이동했다. AUTHOR_GUIDE와 plan-lint는 바뀌지 않았고 배치 27 대상 plan 변경도 없어, shallow/full 최종 재검을 최신 SHA에서 완료했다.
- 수정 파일 37개: canonical production plan 26개와 현행 JS `problemPlanRef` 사본 동기화 11개.
- **shallow:** 37/37 OK, FAIL 0, SKIP 0, 종료 코드 0.
- **full:** 37/37 OK, FAIL 0, SKIP 0, 종료 코드 0.
- 첫 shallow 실행에서 canonical q23 problem/solution 2개가 패널 plan 내부의 금지 `caption` 필드로 실패했다. 이를 제거한 뒤 q23 active `problemPlanRef` 사본까지 포함한 37개 재실행에서 canonical 2개와 사본 1개가 바깥 패널 caption 24자 초과로 실패했다. outer caption을 24자 안으로 줄여 사본도 다시 동기화한 뒤 shallow/full 최종 재실행 37/37이 통과했다.
- Chromium 렌더·학생 화면·시험지 JS 연결·main 병합: `NOT_RUN` (렌더 담당 범위).
- 원 `batch-027.md`와 다른 작업자 파일은 수정하지 않았다.

## 수정한 문항과 canonical plan

| 문항 키 | plan 경로 | 수정 요약 |
| --- | --- | --- |
| `21_풍덕중_1학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_기말_중3_유사/q24-solution.plan.json` | A(8,0)의 좌표와 겹치는 x=8 눈금을 제거했다. |
| `21_동산중_2학기_기말_중3_유사-q24-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q24-problem.plan.json` | 혼잡한 각 라벨을 LEADER로 배치하고 작도 캔버스를 넓혔다. |
| `21_동산중_2학기_기말_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q24-solution.plan.json` | 각·호 라벨을 LEADER로 배치하고 작도 캔버스를 넓혔다. |
| `21_동산중_2학기_기말_중3_유사-q2-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q02-problem.plan.json` | 대체 설명에 O, A·B·C, M·N, 주어진 길이와 OM=ON을 적고 중점이라는 풀이 결과는 제거했다. |
| `21_동산중_2학기_기말_중3_유사-q2-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q02-solution.plan.json` | M·N의 직각 라벨을 바깥 지시선으로 옮기고 점 이름 공간을 넓혔다. |
| `21_동산중_2학기_기말_중3_유사-q3-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q03-problem.plan.json` | 대체 설명에 중심 O, 반지름 OC, 현 AB, 교점 H, 주어진 길이를 구체적으로 적었다. |
| `21_동산중_2학기_기말_중3_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q03-solution.plan.json` | 직각 라벨을 LEADER로 배치하고 OH 치수 곡선을 OA와 반대편으로 옮겼다. |
| `21_동산중_2학기_기말_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q09-solution.plan.json` | AB 전체와 AH 절반 길이를 양 끝이 분명한 자동 단 치수 곡선으로 분리했다. |
| `21_동산중_2학기_기말_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q10-problem.plan.json` | 교점 P, 주어진 호 비와 각, 구할 각의 위치가 드러나도록 대체 설명을 고쳤다. |
| `21_동산중_2학기_기말_중3_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q12-problem.plan.json` | 지름 AB, 할선 교점 P, 주어진 중심각과 구할 각을 대체 설명에 적었다. |
| `21_동산중_2학기_기말_중3_유사-q12-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q12-solution.plan.json` | CD 호의 값 라벨에 자기 호에서 시작하는 LEADER를 적용했다. |
| `21_동산중_2학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/21_동산중_2학기_기말_중3_유사/q15-solution.plan.json` | 혼잡한 AC·DE 길이를 AUTO 쪽 치수 곡선으로 명시했다. |
| `21_신흥중_2학기_기말_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/21_신흥중_2학기_기말_중3_유사/q18-solution.plan.json` | 산점도 축 제목을 ‘주행거리’, ‘남은 연료’로 줄였다. |
| `21_연향중_2학기_기말_중3_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_유사/q03-solution.plan.json` | 긴 높이 ET 값을 양 끝을 지정한 m 단위 치수 곡선으로 옮겼다. |
| `21_연향중_2학기_기말_중3_유사-q7-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_유사/q07-solution.plan.json` | 수선 CE의 길이를 끝점 C·E가 분명한 치수 곡선으로 바꿨다. |
| `21_연향중_2학기_기말_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/21_연향중_2학기_기말_중3_유사/q20-solution.plan.json` | 인접한 중심각에서 10° 각 라벨을 LEADER로 분리했다. |
| `21_왕운중_2학기_기말_중3_유사-q5-solution` | `archive/tools/geometry-equation/production/plans/21_왕운중_2학기_기말_중3_유사/q05-solution.plan.json` | y축 제목을 ‘2학기’로 줄여 프레임을 벗어나지 않게 했다. |
| `21_팔마중_2학기_기말_중3_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/21_팔마중_2학기_기말_중3_유사/q06-solution.plan.json` | 같은 결론 각을 두 번 그리던 중복 표식을 없애고 각각 74°, 32°를 표시했다. |
| `21_풍덕중_2학기_기말_중3_유사-q17-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_2학기_기말_중3_유사/q17-solution.plan.json` | 산점도 축 제목을 ‘물 섭취량’, ‘소변 배출’로 줄였다. |
| `21_금당중_2학기_중간_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q23-problem.plan.json` | 전체 현 AB와 부분 AH=x를 서로 다른 쪽의 끝점 치수 곡선으로 표시했다. 패널 안의 금지 caption을 제거하고 24자 이내 바깥 caption으로 옮겼으며, 문제 캡션은 H가 중점임을 미리 말하지 않게 고쳤다. |
| `21_금당중_2학기_중간_중3_유사-q23-solution` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q23-solution.plan.json` | AB와 AH=9를 서로 다른 쪽의 끝점 치수 곡선으로 표시했다. 패널 내부 caption을 제거하고 24자 이내 바깥 caption을 썼다. |
| `21_금당중_2학기_중간_중3_유사-q7-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q07-problem.plan.json` | 길이 1 표시를 부분 BD가 아닌 전체 반지름 OD의 끝점 치수 곡선으로 바꿨다. |
| `21_금당중_2학기_중간_중3_유사-q10-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q10-problem.plan.json` | 접근성 설명·캡션에서 풀이로 구해야 하는 A(-3,0) 좌표를 제거하고 점·각의 위치만 설명했다. |
| `21_금당중_2학기_중간_중3_유사-q19-problem` | `archive/tools/geometry-equation/production/plans/21_금당중_2학기_중간_중3_유사/q19-problem.plan.json` | AB=7cm, CD=8cm를 각 전체 변의 끝점에 연결한 치수 곡선으로 바꿨다. |
| `21_매산중_2학기_기말_중3_유사-q21-problem` | `archive/tools/geometry-equation/production/plans/21_매산중_2학기_기말_중3_유사/q21-problem.plan.json` | 발문에 정의되지 않고 해설에서 처음 쓰는 m,n 표시를 문제 그림에서 제거했다. |
| `21_왕의중_2학기_기말_중3_유사-q2-problem` | `archive/tools/geometry-equation/production/plans/21_왕의중_2학기_기말_중3_유사/q02-problem.plan.json` | x를 부분선분이 아닌 A부터 B까지 현 전체의 끝점 치수 곡선으로 바꿨다. |

## 현행 JS 참조 plan 사본 동기화

아래 `problemPlanRef` 사본 11개는 위 canonical 수정본과 같게 맞췄다. JS 파일과 solutionPlanRef는 바꾸지 않았다.

- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q02-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q03-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q10-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q12-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_동산중_2학기_기말_중3_유사_plans/q24-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_매산중_2학기_기말_중3_유사_plans/q21-problem.plan.json`
- `archive/exams/similar/middle/m3/2final/21_왕의중_2학기_기말_중3_유사_plans/q02-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_금당중_2학기_중간_중3_유사_plans/q07-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_금당중_2학기_중간_중3_유사_plans/q10-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_금당중_2학기_중간_중3_유사_plans/q19-problem.plan.json`
- `archive/exams/similar/middle/m3/2mid/21_금당중_2학기_중간_중3_유사_plans/q23-problem.plan.json`

## 남은 사유와 후속 담당

### 렌더 담당 확인이 남은 수정본

위 수정본의 실제 PNG·학생 화면 확인은 수행하지 않았다. plan-lint 통과는 화면에서의 라벨 가독성 확정을 뜻하지 않으며, 렌더 담당이 재렌더한 뒤 확인해야 한다. 그림별 수학 값은 현행 발문·해설에서 가져왔고, 문제 그림은 구하는 값·풀이 결과가 대체 설명이나 라벨에 드러나지 않게 했다.

### 계획 수정 없이 남긴 1건

| 문항 키 | plan 경로 | 남은 이유 / lint |
| --- | --- | --- |
| `21_풍덕중_1학기_기말_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/21_풍덕중_1학기_기말_중3_유사/q19-solution.plan.json` | 현재 canonical plan에는 O,A,B,C 점과 대각선 OB가 이미 선언돼 있다. 현행 JS에 solutionPlanRef가 없어서 이 plan만 고쳐도 실제 해설 그림에 적용되지 않는다. JS 연결은 렌더 담당 범위이므로 plan은 수정하지 않았고, 이 미수정 plan의 lint는 `NOT_RUN`. |