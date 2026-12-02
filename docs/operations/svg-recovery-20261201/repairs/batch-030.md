# SVG 30배치 플랜 수리 기록

## 기준 및 lint

- 기준 `origin/main`: `59d0f51099ad53ce749cae4ef905ecd7003c5884` (2026-12-03). 해당 main의 실제 `AUTHOR_GUIDE.md`, 공식 plan-lint, 현재 대상 JS와 production plan을 대조했다.
- 공식 plan-lint 파일 blob: `7789808233e5b0cd9aed9348cc0a53fb6984b2b9` (`archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`).
- 최초 lint 후 main이 `8a8012e177006bffcaafa78167486cbd7c53d856`에서 `59d0f51099ad53ce749cae4ef905ecd7003c5884`로 이동했다. 차이는 `problem-mono.mjs`와 해당 테스트뿐이며, 대상 plan·문항 JS·AUTHOR_GUIDE·plan-lint는 변경되지 않아 최신 main으로 이동해 shallow/full을 다시 실행했다.
- 원 렌더 기준: `652a0279256cff2a2283e2f76a7a12413f704e06`.

### Shallow plan-lint

- 12/12 OK, FAIL 0, SKIP 0, 종료 코드 0 (기준 main `59d0f51099ad53ce749cae4ef905ecd7003c5884`).

### Full plan-lint

- 12/12 OK, FAIL 0, SKIP 0, 종료 코드 0 (같은 기준 main SHA).
- Chromium 재렌더, PNG·학생 화면 확인, 시험지 JS 연결, main 병합: `NOT_RUN` (렌더 담당 범위). lint 통과는 화면 오류가 해소됐거나 게시 보류가 풀렸음을 뜻하지 않는다.

## 수정한 문항과 canonical plan

| 문항 키 | plan 경로 | 수정 요약 |
| --- | --- | --- |
| `19_동산중_2학기_기말_중2_기출-q4-problem` | `archive/tools/geometry-equation/production/plans/19_동산중_2학기_기말_중2_기출/q4-problem.plan.json` | 합성 입체 그림에 빠진 필수 캡션을 추가했다. |
| `19_동산중_2학기_기말_중2_기출-q5-problem` | `archive/tools/geometry-equation/production/plans/19_동산중_2학기_기말_중2_기출/q5-problem.plan.json` | 합성 입체 그림에 빠진 필수 캡션을 추가했다. |
| `19_동산중_2학기_기말_중2_기출-q7-problem` | `archive/tools/geometry-equation/production/plans/19_동산중_2학기_기말_중2_기출/q7-problem.plan.json` | 합성 그림에 문제 조건만 설명하는 루트 캡션을 추가했다. 캡션은 캡처 ALT에도 쓰인다. |
| `19_동산중_2학기_기말_중2_기출-q11-problem` | `archive/tools/geometry-equation/production/plans/19_동산중_2학기_기말_중2_기출/q11-problem.plan.json` | 기존 도형·값은 그대로 두고 좌표 캔버스를 420×340에서 560×440으로 넓혔다. |
| `19_동산중_2학기_기말_중2_기출-q15-problem` | `archive/tools/geometry-equation/production/plans/19_동산중_2학기_기말_중2_기출/q15-problem.plan.json` | 발문에 주어진 35 cm²·20 cm² 라벨을 평문 TEXT로 지정했다. |
| `19_동산중_2학기_기말_중2_기출-q16-problem` | `archive/tools/geometry-equation/production/plans/19_동산중_2학기_기말_중2_기출/q16-problem.plan.json` | 문제에 주어진 원뿔 조건을 설명하는 캡션을 추가했다. |
| `19_동산중_2학기_기말_중2_기출-q22-problem` | `archive/tools/geometry-equation/production/plans/19_동산중_2학기_기말_중2_기출/q22-problem.plan.json` | 절단된 원뿔과 원뿔대 그림의 캡션을 추가했다. |
| `19_신흥중_2학기_기말_중2_기출-q8-problem` | `archive/tools/geometry-equation/production/plans/19_신흥중_2학기_기말_중2_기출/q8-problem.plan.json` | 문제 조건·값은 그대로 두고 좌표 캔버스를 560×520에서 680×560으로 넓혔다. |
| `19_신흥중_2학기_기말_중2_기출-q11-problem` | `archive/tools/geometry-equation/production/plans/19_신흥중_2학기_기말_중2_기출/q11-problem.plan.json` | 합성 그림의 루트 캡션을 추가하고, 두 패널 모두 `lAB`를 선분 시작점에서 0.2 지점에 배치해 인접한 변 라벨과 소유자를 구분하도록 옮겼다. |
| `19_신흥중_2학기_기말_중2_기출-q12-problem` | `archive/tools/geometry-equation/production/plans/19_신흥중_2학기_기말_중2_기출/q12-problem.plan.json` | 원기둥과 실의 경로를 설명하는 캡션을 추가했다. 높이·반지름과 치수 표기는 현행 발문의 10π cm·12 cm를 유지했다. |
| `19_연향중_2학기_기말_중2_기출-q4-problem` | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중2_기출/q4-problem.plan.json` | 발문에 주어진 100 cm²·64 cm² 라벨을 평문 TEXT로 지정했다. |
| `19_풍덕중_2학기_기말_중2_기출-q9-problem` | `archive/tools/geometry-equation/production/plans/19_풍덕중_2학기_기말_중2_기출/q9-problem.plan.json` | x=-2 표기를 수직선 획과 겹치지 않도록 동쪽 정렬로 배치했다. |

## 남은 사유와 후속 담당

- 렌더 실패 12건은 모두 plan-solvable 수정본을 만들고 shallow/full lint를 통과시켰다. 실제 캡처의 ALT, 잘림, 라벨 소유자·학생 가독성은 렌더 담당이 재렌더와 PNG에서 확인해야 한다.
- main에서 이미 확인된 8건은 건너뛰었다. 게시 보류 40건은 모두 `EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING`으로 기존 그림·복수 이미지 매핑 항목이므로 플랜을 변경하거나 lint하지 않았다.
- 배치 원문 `batch-030.md`와 시험지 JS는 수정하지 않았다. 대상 중 활성 plan 참조가 없는 점도 확인했다.
