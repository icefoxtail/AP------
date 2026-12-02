# SVG 33배치 플랜 수리 기록

## 기준 및 검사

- 기준 main: `3f781e95fcf472e5d2336e501e79e27fb6eb9aae` (원격 `origin/main`을 수리 직전 fetch해 확인).
- 수리 브랜치 시작점: `2a76a3f770b425629339890bc566007d3075785b`.
- 근거: `batch-033.md`, 현행 시험지 JS 7종과 해당 plan, 기준 main의 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`, `docs/agents/visual-svg.md`.
- 수리: 렌더 실패 중 plan 수리 8건, 게시 보류 중 plan 수리 14건, 총 22개 plan.
- main 확인 17건은 건너뛰었다. 원래 `batch-033.md`는 수정하지 않았다.
- 공식 검사: 기준 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`.
  - 최종 shallow: 22개 중 OK 22, FAIL 0, SKIP 0.
  - 최종 full(기본 깊은 검사): 22개 중 OK 22, FAIL 0, SKIP 0.
  - lint는 모델·스키마·수식 라벨을 확인한다. 화면 픽셀 배치, 캡처 출처 일치, 모바일 표시와 학생용 언어 결과는 렌더 검수 범위이며 이 작업에서 확인하지 않았다.
- Chromium 렌더, PNG 확인, 학생 화면·JS 연결 및 main 병합: NOT_RUN (렌더 담당 범위).

## 수정한 plan

| 문항 키 | plan 경로 | 수정 요약 |
|---|---|---|
| 19_연향중_2학기_기말_중3_유사-q23-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q23-solution.plan.json | 해설에서 구한 ∠APB=68° 라벨을 각 바깥 지시선으로 배치하도록 했다. |
| 19_이수중_2학기_기말_중3_유사-q15-problem | archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q15-problem.plan.json | 첫 패널의 주어진 55° 라벨을 지시선으로 배치하도록 했다. |
| 19_이수중_2학기_기말_중3_유사-q15-solution | archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q15-solution.plan.json | 첫 패널의 주어진 55° 라벨을 지시선으로 배치하도록 했다. |
| 19_신흥중_2학기_중간_중3_유사-q17-solution | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중3_유사/q17-solution.plan.json | `SOURCE_COORDINATE_AXES_v1`의 실현 단위를 계약값 `source-coordinate`로 바로잡았다. |
| 19_이수중_2학기_중간_중3_유사-q18-solution | archive/tools/geometry-equation/production/plans/19_이수중_2학기_중간_중3_유사/q18-solution.plan.json | 공간대각선 AG의 길이 라벨 자리를 모서리 왼쪽으로 지정했다. |
| 18_연향중_2학기_기말_중2_수학-q19-problem | archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q19-problem.plan.json | D 점 이름 자리를 위해 좌표 캔버스를 600×480으로 넓혔다. |
| 18_연향중_2학기_기말_중2_수학-q20-problem | archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q20-problem.plan.json | A 점 이름 자리를 위해 좌표 캔버스를 600×480으로 넓혔다. |
| 18_연향중_2학기_기말_중2_수학-q21-problem | archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q21-problem.plan.json | A/E 이름 자리를 위해 캔버스를 600×480으로 넓히고, AB=17의 중복 callout을 제거했다. |
| 19_왕운중_2학기_기말_중3_유사-q16-problem | archive/tools/geometry-equation/production/plans/19_왕운중_2학기_기말_중3_유사/q16-problem.plan.json | 문제에서 미지수인 x를 부분 PD가 아니라 양 끝 P·B에 연결된 전체 PB 길이 표식으로 바꿨다. |
| 19_이수중_2학기_기말_중3_유사-q10-problem | archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q10-problem.plan.json | x를 현 AB 전체 길이에 연결하고, 없는 접선 언급을 없애 중심 O·현 AB·수선의 발 M·OM=5·반지름 13을 설명하도록 caption/접근성 설명을 고쳤다. |
| 19_신흥중_2학기_중간_중3_유사-q15-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중3_유사/q15-problem.plan.json | 접혀 옮겨진 변 DE를 추가하고, 16을 AF가 아닌 전체 AD에 연결된 바깥 길이 표식으로 바꿨다. |
| 19_신흥중_2학기_중간_중3_유사-q16-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중3_유사/q16-problem.plan.json | 삼각형·점 P·두 수선발을 학생이 읽을 수 있는 한국어 caption/접근성 설명으로 정리했다. |
| 19_연향중_2학기_중간_중3_유사-q14-problem | archive/tools/geometry-equation/production/plans/19_연향중_2학기_중간_중3_유사/q14-problem.plan.json | 시험지 식별 문구를 없애고 원에 내접한 정육각형과 주어진 넓이를 설명하도록 caption/접근성 설명을 고쳤다. |
| 18_연향중_2학기_기말_중2_수학-q12-problem | archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q12-problem.plan.json | 평행사변형, P의 위치, AP:PE와 삼각형 PBC의 주어진 넓이를 학생용 문장으로 적었다. |
| 18_연향중_2학기_기말_중2_수학-q17-problem | archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q17-problem.plan.json | D/E 수선발 관계와 AD=3, AC=12, EC=8을 학생용 문장으로 적었다. |
| 19_연향중_2학기_기말_중3_유사-q12-solution | archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q12-solution.plan.json | 18은 전체 AD, 12는 DT, 15는 전체 DE에 각각 양 끝이 드러나는 곡선 치수 표식으로 옮겼다. |
| 19_왕운중_2학기_기말_중3_유사-q16-solution | archive/tools/geometry-equation/production/plans/19_왕운중_2학기_기말_중3_유사/q16-solution.plan.json | 11을 중간점 D 부근의 PB 라벨에서 전체 PB 치수 표식으로 옮겼다. |
| 19_왕운중_2학기_기말_중3_유사-q18-solution | archive/tools/geometry-equation/production/plans/19_왕운중_2학기_기말_중3_유사/q18-solution.plan.json | 12는 전체 AB, 13은 전체 DC에 연결된 치수 표식으로 바꿨다. |
| 19_왕운중_2학기_기말_중3_유사-q21-solution | archive/tools/geometry-equation/production/plans/19_왕운중_2학기_기말_중3_유사/q21-solution.plan.json | 정사각뿔 밑변 AB=6의 라벨을 중점 M 아래의 AM 위치 대신 AB 모서리 위쪽으로 배치하도록 했다. |
| 19_이수중_2학기_기말_중3_유사-q6-solution | archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q06-solution.plan.json | 원문처럼 A를 바닥에 닿은 나무 꼭대기, B를 밑동, C를 부러진 지점으로 맞추고 각·길이 표식을 재연결했다. 문제 그림에는 주어지지 않은 풀이 결론값을 넣지 않았다. |
| 19_이수중_2학기_기말_중3_유사-q10-solution | archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q10-solution.plan.json | 24를 전체 AB 치수 표식으로 옮겨 절반 AM=12와 구분했다. |
| 19_이수중_2학기_기말_중3_유사-q11-solution | archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q11-solution.plan.json | 2AM, 2CN을 각 부분 현이 아니라 전체 AB, CD를 잇는 치수 표식으로 바꿨다. |

## 남은 조치

### 렌더·캡처 단계에서 확인할 실패

| 문항 키 | plan 경로 | 오류 | 다음 조치 |
|---|---|---|---|
| 19_왕운중_2학기_기말_중3_유사-q21-problem | archive/tools/geometry-equation/production/plans/19_왕운중_2학기_기말_중3_유사/q21-problem.plan.json | POLICY_PROVENANCE_MISMATCH: COMPOSITE_PANEL_SVG_MISMATCH | plan이 아니라 composite SVG 캡처·provenance 결속 문제다. 렌더 담당이 당시 캡처와 SVG 지문을 다시 대조한다. |
| 19_신흥중_2학기_중간_중3_유사-q23-problem | archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중3_유사/q23-problem.plan.json | POLICY_PROVENANCE_MISMATCH: COMPOSITE_PANEL_SVG_MISMATCH | plan이 아니라 composite SVG 캡처·provenance 결속 문제다. 렌더 담당이 당시 캡처와 SVG 지문을 다시 대조한다. |
| 18_연향중_2학기_기말_중2_수학-q14-problem | archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q14-problem.plan.json | POLICY_PROVENANCE_MISMATCH: COMPOSITE_PANEL_SVG_MISMATCH | plan이 아니라 composite SVG 캡처·provenance 결속 문제다. 렌더 담당이 당시 캡처와 SVG 지문을 다시 대조한다. |
| 19_이수중_2학기_기말_중3_유사-q21-solution | archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q21-solution.plan.json | TARGET_HORIZONTAL_OVERFLOW (mobile) | 문제는 plan 형식이 아니라 학생 화면의 세로형 페이지 overflow다. 렌더 담당이 실제 해설 레이아웃을 확인한다. |

### 게시 보류 중 JS·자산 연결 후속

| 문항 키 | plan 경로 | 남은 사유 / 다음 조치 |
|---|---|---|
| 19_이수중_2학기_기말_중3_유사-q14-solution | archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q14-solution.plan.json | 모바일 JS에 `overgroupAB` 명령이 그대로 표시된다. 기존 JS의 `overgroup` 입력에 역슬래시가 중복된 문제로, 시험지 JS 담당이 입력을 고친 뒤 학생 화면에서 확인한다. 이 작업에서는 JS를 고치지 않았다. |

### 기존 원본 그림 연결 상태

다음 16개는 `EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING` 보류다. 이 작업은 기존 PNG/그림 자산과 JS 이미지 매핑을 바꾸지 않는다. 렌더 담당이 원본 자산과 각 qid 연결을 대조한다.

- `18_연향중_2학기_기말_중2_수학-q1-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q1-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q3-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q3-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q4-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q4-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q5-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q5-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q6-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q6-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q7-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q7-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q9-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q9-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q10-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q10-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q11-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q11-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q13-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q13-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q15-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q15-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q16-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q16-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q18-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q18-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q22-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q22-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q23-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q23-problem.plan.json`
- `18_연향중_2학기_기말_중2_수학-q24-problem`: `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q24-problem.plan.json`

## 인계 상태

- 문제용 그림은 주어진 정보만 표시하도록 유지했다. 답·풀이에서 얻은 길이는 해설 plan에만 표시했다.
- 4개 렌더 실패는 캡처/provenance 또는 모바일 표시 단계의 원인으로 남겼다.
- 1개 JS 입력 보류와 16개 기존 이미지 매핑 보류는 각각 JS·자산 담당 확인이 필요하다.
- main merge, Chromium/PNG 렌더 검수: NOT_RUN.
