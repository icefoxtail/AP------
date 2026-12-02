# SVG batch 23 plan repairs

## 기준·범위

- 배치 원문 `docs/operations/svg-recovery-20261201/batch-023.md`: 렌더 실패 14건, 게시 보류 7건, main 확인 39건. 렌더 기준 SHA `652a0279256cff2a2283e2f76a7a12413f704e06`.
- 수리 기준 main: `7b811a185a870e019b6f39d5b5cb7cbab635927b`. 이전 검사 기준 `f2ff1b83ae8f4eae69e0f986987c3666d7466c7c` 이후 batch 23 대상 plan·JS와 실제 `AUTHOR_GUIDE.md`에는 변경이 없었다. 가이드에서 확인한 계약은 산점도 제목, `piecewise-polynomial` 극점과 `coordinateBand.hide`, overlay 점 좌표·`labelDirection`, construction `dimensions`와 `CURVE` 표식이다.
- main이 `8c7f4561f4321721e61e9d3d701abfc622832b72`에서 `7b811a185a870e019b6f39d5b5cb7cbab635927b`로 전진했으나 batch 23 대상 plan·JS·가이드 변경은 없었다. 최신 7b811a18에서 shallow/full lint를 재실행해 20/20을 확인했다.
- 작업 시작 handoff head: `24689c855d3b03f665da81667f84a644701fb086`.
- 작업 중 원격 handoff가 `409ba5cef133b88f5b9b22953f7f37357b873d32`로 전진해 fast-forward로 반영했다. 새 batch-043 원문과 README 변경은 보존했다.
- push 직전 원격이 `d9d972633c5b9bbcc9214a8c407bdcbe93ea7ec5`로 전진하며 batch-044와 README 행이 추가됐다. 미공개 batch-023 커밋을 이 최신 head 위로 재배치했고 batch-044 원문을 보존했다.
- 원격이 `7f52ba258944fd5aa21acf3b766d0aeeb56ef38f`로 다시 전진해 batch-045가 추가됐다. 미공개 batch-023 커밋을 최신 head 위로 재배치했고 batch-045 원문과 README 변경을 보존했다.
- handoff 브랜치에 없던 main plan 2개(`연향중 q15-solution`, `풍덕중 q11-problem`)를 기준 main에서 가져와 수정했고, 기존 plan 18개를 갱신했다. 원본 batch-023 문서는 수정하지 않았다.
- 최신 main의 공식 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`와 engine root `7b811a185a870e019b6f39d5b5cb7cbab635927b`로 수정 plan 20개를 실행: shallow `OK 20/20`, `FAIL 0`, `SKIP 0`, exit 0; full `OK 20/20`, `FAIL 0`, `SKIP 0`, exit 0. `git diff --check`도 exit 0.
- lint 개발 중 중간 실패는 숨기지 않는다. 최초 점검에서는 null 치수 배열과 다항식 필수 극점 누락으로 실패했고, 후속 full 점검에서는 문제 그림의 표시값 부족으로 q23이 실패했다. null 항목 제거, 필수점 복구와 좌표 글자 숨김, 원문에 이미 주어진 함수식 표기를 반영한 뒤 위 최종 결과를 얻었다. 잘못된 엔진 경로를 지정했던 중간 시도는 폰트 파일 `ENOENT`와 `DIMENSION_SIDE_INVALID`가 나와 결과로 채택하지 않았으며, 최종 검사는 main 체크아웃의 공식 스크립트와 engine을 함께 지정해 다시 실행했다.

## 수정 plan

아래 20개 plan은 shallow/full에서 각각 `OK`다. 남은 화면 확인은 렌더 담당 후속이므로 아직 기존 hold를 해제하지 않는다.

| 문항 키 | plan 경로 | 수정 요약 | shallow/full | 남은 사유 |
| --- | --- | --- | --- | --- |
| `22_연향중_2학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/22_연향중_2학기_기말_중3_유사/q15-solution.plan.json` | y축 제목을 짧은 `y`로 줄이고 대체 설명에서 x=청결도, y=편의성 대응을 설명했다. | OK / OK | 시험지 JS의 solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_동산중_2학기_중간_중3_유사-q9-solution` | `archive/tools/geometry-equation/production/plans/22_동산중_2학기_중간_중3_유사/q09-solution.plan.json` | viewport를 y=−4…26으로 넓혀 그래프 전체와 x축을 함께 담고 축 접힘 오류를 피한다. | OK / OK | JS solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_매산중_2학기_중간_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/22_매산중_2학기_중간_중3_유사/q15-solution.plan.json` | CB=2를 선분 치수로 옮기고 점 A 이름에 여유를 주도록 캔버스를 720×520으로 넓혔다. | OK / OK | A-name 잔여 배치 오류 재검 필요; JS 연결·렌더 `NOT_RUN` |
| `22_매산중_2학기_중간_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/22_매산중_2학기_중간_중3_유사/q24-solution.plan.json` | composite 첫 패널의 BD=4, CD=5를 선분 치수로 옮겨 라벨 귀속을 분명히 했다. | OK / OK | JS 연결·렌더 `NOT_RUN` |
| `22_신흥중_2학기_중간_중3_유사-q4-solution` | `archive/tools/geometry-equation/production/plans/22_신흥중_2학기_중간_중3_유사/q04-solution.plan.json` | 긴 곡선 식 라벨은 `f(x)`로 줄이고 풀이 그래프 캡션에 전체 식을 적었다. | OK / OK | JS solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_신흥중_2학기_중간_중3_유사-q20-solution` | `archive/tools/geometry-equation/production/plans/22_신흥중_2학기_중간_중3_유사/q20-solution.plan.json` | OB=0.6428을 선분 치수로 옮기고 A 이름 공간을 위해 캔버스를 720×520으로 넓혔다. | OK / OK | A-name 잔여 배치 오류 재검 필요; JS 연결·렌더 `NOT_RUN` |
| `22_연향중_2학기_중간_중3_유사-q5-solution` | `archive/tools/geometry-equation/production/plans/22_연향중_2학기_중간_중3_유사/q05-solution.plan.json` | 점 C 이름 공간을 위해 캔버스를 720×520으로 넓혔다. | OK / OK | C-name 잔여 배치 오류 재검 필요; JS 연결·렌더 `NOT_RUN` |
| `22_이수중_2학기_중간_중3_유사-q5-solution` | `archive/tools/geometry-equation/production/plans/22_이수중_2학기_중간_중3_유사/q05-solution.plan.json` | cos 40°의 0.7660 표기를 OB 선분 치수로 옮겼다. | OK / OK | JS solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_이수중_2학기_중간_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/22_이수중_2학기_중간_중3_유사/q15-solution.plan.json` | 반지름 OA=10 표기를 선분 치수로 옮겨 OA의 소유 구간을 명시했다. | OK / OK | JS solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_이수중_2학기_중간_중3_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/22_이수중_2학기_중간_중3_유사/q16-solution.plan.json` | AM=8 표기를 선분 치수로 바꿨다. | OK / OK | JS solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_이수중_2학기_중간_중3_유사-q18-solution` | `archive/tools/geometry-equation/production/plans/22_이수중_2학기_중간_중3_유사/q18-solution.plan.json` | AC, AD, DB, BC, BE, EC, CF, FA의 길이 표기를 선분 치수로 바꾸고 겹치는 구간의 치수 단을 자동 정리했다. | OK / OK | JS solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_이수중_2학기_중간_중3_유사-q19-solution` | `archive/tools/geometry-equation/production/plans/22_이수중_2학기_중간_중3_유사/q19-solution.plan.json` | ON=3√2 표기를 선분 치수로 옮겼다. | OK / OK | JS solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_이수중_2학기_중간_중3_유사-q22-solution` | `archive/tools/geometry-equation/production/plans/22_이수중_2학기_중간_중3_유사/q22-solution.plan.json` | 풀이에서 구한 HC=4√3을 선분 치수로 분리했다. | OK / OK | JS solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_이수중_2학기_중간_중3_유사-q24-solution` | `archive/tools/geometry-equation/production/plans/22_이수중_2학기_중간_중3_유사/q24-solution.plan.json` | BE=12, CE=12를 선분 치수로 옮기고 같은 쪽의 치수 간격을 자동 조정했다. | OK / OK | JS solutionPlanRef가 null; 링크·렌더 `NOT_RUN` |
| `22_풍덕중_2학기_기말_중3_유사-q11-problem` | `archive/tools/geometry-equation/production/plans/22_풍덕중_2학기_기말_중3_유사/q11-problem.plan.json` | 원주각 ABC의 BA 변이 보이도록 기존 점 A·B를 잇는 현 AB를 추가했다. | OK / OK | JS problemPlanRef는 시험지별 `_plans` 파일; production plan 링크·렌더 `NOT_RUN` |
| `22_동산중_2학기_중간_중3_유사-q8-problem` | `archive/tools/geometry-equation/production/plans/22_동산중_2학기_중간_중3_유사/q08-problem.plan.json` | 주어지지 않은 꼭짓점 높이 4의 좌표 라벨은 `coordinateBand.hide`로 숨기고, 극점 필수점·축·주어진 근은 유지했다. 숫자 눈금은 숨겼다. | OK / OK | JS problemPlanRef는 시험지별 `_plans`; 실제 SVG에서 좌표 숨김 확인 `NOT_RUN` |
| `22_동산중_2학기_중간_중3_유사-q23-problem` | `archive/tools/geometry-equation/production/plans/22_동산중_2학기_중간_중3_유사/q23-problem.plan.json` | A·B·C 필수점은 유지하고 정확 좌표 라벨을 좌표 띠에서 숨겼다. 숫자 눈금은 없애고 발문에 이미 있는 함수식만 그래프 식으로 표시해 필수 글자 검사를 통과시켰다. | OK / OK | JS problemPlanRef는 시험지별 `_plans`; 좌표 미노출·이름 보임 여부 렌더 확인 `NOT_RUN` |
| `22_매산중_2학기_중간_중3_유사-q12-problem` | `archive/tools/geometry-equation/production/plans/22_매산중_2학기_중간_중3_유사/q12-problem.plan.json` | 원이 없는 직각삼각형 그림 설명을 C의 직각, A=30°, BC=8cm로 수정했다. | OK / OK | JS의 problemPlanRef와 solutionPlanRef가 모두 null; 연결·대체 설명 적용 `NOT_RUN` |
| `22_매산중_2학기_중간_중3_유사-q13-problem` | `archive/tools/geometry-equation/production/plans/22_매산중_2학기_중간_중3_유사/q13-problem.plan.json` | 원이 없는 두 직각삼각형 그림 설명을 공통 BC=12, ∠ACB=45°, ∠DBC=30°로 수정했다. | OK / OK | JS의 plan ref가 null; 연결·대체 설명 적용 `NOT_RUN` |
| `22_신흥중_2학기_중간_중3_유사-q4-problem` | `archive/tools/geometry-equation/production/plans/22_신흥중_2학기_중간_중3_유사/q04-problem.plan.json` | 그래프에서 주어진 꼭짓점 V와 y절편 Y에 좌표 라벨을 실제로 표시하고 겹침을 줄이도록 NW/NE 방향을 지정했다. | OK / OK | JS problemPlanRef는 시험지별 `_plans`; 좌표 라벨 렌더 확인 `NOT_RUN` |

## 남은 사유·렌더 담당 후속

- `22_매산중_2학기_중간_중3_유사-q6-problem`은 `NATIVE_PREVIEW_FAILED | [object Object] | [object Object]`로 plan 평가 전에 미리보기가 실패했다. plan은 수정하지 않았고 해당 항목의 lint는 `NOT_RUN`; preview 오류 환경을 renderer가 다시 확인한다.
- `22_매산중-q15-solution`의 A-name, `22_신흥중-q20-solution`의 A-name, `22_연향중-q5-solution`의 C-name은 canvas를 넓혔지만 해결을 입증하지 못했다. 현재 AUTHOR_GUIDE에는 construction 점 이름의 개별 방향/leader 지정이 없다. renderer가 다시 확인하고 남으면 엔진에 점 이름 배치 옵션을 요청한다.
- 새 좌표·치수·설명·개형 수정은 공식 lint만 통과했다. 시험지 JS 연결, 실제 SVG 렌더, 390/1440 화면 확인은 모두 `NOT_RUN`이므로 게시 hold 상태는 유지한다. 여러 현재 JS는 해당 production plan의 참조가 null이거나 시험지별 `_plans`를 가리킨다.
- batch-023 원문은 main 확인 39건을 건수로만 적어 문항 키 목록을 싣지 않았다. 명시된 39건은 건너뛰었으나 개별 키 대조는 `EVIDENCE_DEBT`다.