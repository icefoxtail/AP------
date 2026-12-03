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

## 2026-12-03 최신 재렌더 판정 후속 수리 (origin/main 26d6fdc5)

- 근거: `peer-i-b033-rerender-final-20261203.md`의 2026-12-03 재렌더 결과와 `origin/main` `26d6fdc5855e74212d04c413b7ab8d8c82a7bbe2`의 문항 발문·보기·정답·해설 및 현행 plan을 다시 대조했다. 같은 역할 최신 실패 9건과 기존 HOLD 중 plan으로 고칠 수 있는 5건, 총 14개 plan을 수정했다.
- 적용 계약: 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 construction-spike, composite-panels, solid-figure, labelHints, dimensions/equalLengths 계약 및 `docs/agents/visual-svg.md`의 검사·렌더 범위.
- 공식 lint: 최신 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`로 shallow 14/14 OK, FAIL 0, SKIP 0; full 14/14 OK, FAIL 0, SKIP 0. 아래 각 행에 같은 결과를 기록한다.
- 상태: lint 통과한 14건 모두 `재렌더 대기`. 재렌더·PNG·학생 화면·JS 자산 연결·게시·main 병합은 NOT_RUN이며 이 작업 범위에 포함하지 않았다.

| 문항·역할 | 원래 최신 실패·보류 사유 | 수정 내용 | shallow / full | 수정 plan 경로 · SHA-256 | 상태 |
|---|---|---|---|---|---|
| 19_연향중_2학기_기말_중3_유사 q23 solution | LAYOUT_INVENTORY_INCOMPLETE: `sol_APB-label` | 최신 main 계획이 이미 강제 LEADER를 제거한 판본임을 확인하고 자동 배치를 유지했다. 계산으로 얻는 ∠CPD x를 결론으로 분류하고 캡션·대체 텍스트를 발문·해설 관계에 맞게 정리 | OK / OK | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q23-solution.plan.json` · `cb49b6afc354dfc7d62213de60d639b0d67dde9f2b6083fc529e7c10d773bbea` | 재렌더 대기 |
| 19_이수중_2학기_기말_중3_유사 q15 problem | composite panel 0 LAYOUT_INVENTORY_INCOMPLETE: `given55-label` | 두 상황을 세로 패널로 바꾸고 각 패널 캔버스를 600×360으로 확대, 55°의 강제 지시선을 제거. 문제 대체 텍스트에는 주어진 55°·20°만 기록 | OK / OK | `archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q15-problem.plan.json` · `a5f530fe1492c0dda25ff9a79ca6aca2d4bc2bbd8609b7420a26f596a1302424` | 재렌더 대기 |
| 19_이수중_2학기_기말_중3_유사 q15 solution | composite panel 0 LAYOUT_INVENTORY_INCOMPLETE: `given55-label` | 문제 플랜과 같은 세로 배치·캔버스 조정 및 강제 지시선 제거. 해설 대체 텍스트는 x=110°, y=70°, 합 180°를 설명 | OK / OK | `archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q15-solution.plan.json` · `390f51d9b4e65566b70449a008cac759956efa555f59661fad9279bc22ed3e06` | 재렌더 대기 |
| 18_연향중_2학기_기말_중2_수학 q19 problem | LAYOUT_INVENTORY_INCOMPLETE: `D-name` | 캔버스를 720×520으로 넓히고 D 이름 힌트를 추가. 직사각형, 대각선 AC, 수선의 발 E·F와 주어진 8·6·10을 대체 텍스트에 반영 | OK / OK | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q19-problem.plan.json` · `bf85a5db4921bc6f6d7f85586800870ebe322be4cb063c579d88e73d91881b2d` | 재렌더 대기 |
| 18_연향중_2학기_기말_중2_수학 q20 problem | LAYOUT_INVENTORY_INCOMPLETE: `A-name` | 캔버스를 720×520으로 넓히고 A 이름 힌트를 추가. 직각삼각형, 수선의 발 D, BD=DE, FE∥AC 및 발문에 주어진 3·4·5만 설명 | OK / OK | `archive/tools/geometry-equation/production/plans/18_연향중_2학기_기말_중2_수학/q20-problem.plan.json` · `e87079a1a5c1806ae306a4ebcc1573df0005253d5fe6da639629cc53855b8522` | 재렌더 대기 |
| 19_왕운중_2학기_기말_중3_유사 q16 problem | LAYOUT_INVENTORY_INCOMPLETE: `E-name`, `cd7`, `pc6`, `pd9` | PC=6, PD=9, CD=7을 전체 양 끝점에 연결한 치수선으로 바꾸고 E 라벨 힌트를 추가. 원문 조건 매핑을 `planeMarks.dimensions`로 수정 | OK / OK | `archive/tools/geometry-equation/production/plans/19_왕운중_2학기_기말_중3_유사/q16-problem.plan.json` · `4d60ee94237bb8b406d8f4410b39b0c6829aed8c7618b98e714cea34aded8692` | 재렌더 대기 |
| 19_연향중_2학기_기말_중3_유사 q12 solution | LAYOUT_INVENTORY_INCOMPLETE: `tangentEP` | 최신 main의 5개 길이 라벨 및 정확한 sourceConditions 매핑을 유지하고 짧은 접선 EP의 3 라벨을 START로 지정, 캔버스를 680×520으로 확대. 대체 텍스트를 접선 관계와 실제 풀이 길이에 맞게 정리 | OK / OK | `archive/tools/geometry-equation/production/plans/19_연향중_2학기_기말_중3_유사/q12-solution.plan.json` · `d3338fd2029c37367c12e8176d023aa65b67d01549abfe127d54e8cbd33029bd` | 재렌더 대기 |
| 19_왕운중_2학기_기말_중3_유사 q16 solution | LAYOUT_INVENTORY_INCOMPLETE: `E-name`, `ce5`, `ed2`, `pc6`, `pd9` | 최신 main의 PC·PD·CE·ED·PB 길이 라벨을 유지하고 앞 네 라벨을 선분 위 서로 다른 안전 위치로 이동, E 이름 힌트를 추가. PB=11의 sourceConditions 매핑을 추가 | OK / OK | `archive/tools/geometry-equation/production/plans/19_왕운중_2학기_기말_중3_유사/q16-solution.plan.json` · `5c6d0d9b9b43f04b5d6df469e73d87c858fab3074d8219a49fdfd6fb89423040` | 재렌더 대기 |
| 19_이수중_2학기_기말_중3_유사 q11 solution | DIMENSION_CROSSES_STROKE: 두 현의 전체 길이 치수선이 다른 선분을 가로지름 | 교차하는 길이 치수선을 제거하고 OM=ON에 한 눈금, 결론 AB=CD에 두 눈금으로 길이 관계를 표시. 캡션·대체 텍스트·sourceConditions 갱신 | OK / OK | `archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q11-solution.plan.json` · `8ff0bd4b240a6468fda1d4c3df4ddd092bd0f69384d7826a467d4599d7d8ac8e` | 재렌더 대기 |
| 19_이수중_2학기_중간_중3_유사 q18 solution | HOLD: 공간대각선 6√6 라벨이 AG가 아닌 A 왼쪽에 표시됨 | 공간대각선의 치수를 edge+side 방식에서 실제 끝점 A→G 방식으로 바꿔 점·선분에 직접 연결. 대체 텍스트에 6,6,12 및 AG 관계 명시 | OK / OK | `archive/tools/geometry-equation/production/plans/19_이수중_2학기_중간_중3_유사/q18-solution.plan.json` · `34ff61bd04b9ecf2c5056b0e7c23488fde2945cf450feb9544eec831b1ac5814` | 재렌더 대기 |
| 19_신흥중_2학기_중간_중3_유사 q16 problem | HOLD: AB·AC 전체 길이 5가 DB·EC 부근, BC 전체 길이 2√5가 BP 부근에 붙음 | 세 길이를 전체 끝점 치수선으로 변경. 임의의 P를 BC 중점으로 오해하지 않도록 P와 수선의 발 D·E를 BC 위 비중점 위치로 함께 정확히 재작도. 대체 텍스트에는 답을 넣지 않음 | OK / OK | `archive/tools/geometry-equation/production/plans/19_신흥중_2학기_중간_중3_유사/q16-problem.plan.json` · `46c940ac9aab328b40f496ae29690b0906c471e020c31556cba547462a1abec2` | 재렌더 대기 |
| 19_왕운중_2학기_기말_중3_유사 q18 solution | HOLD: 풀이 보조점 H 및 CH·DH가 없어 직각삼각형 DHC 계산을 그림에서 연결할 수 없음 | C에서 DA에 내린 수선의 발 H, CH, 직각 표식을 추가하고 DH=5, CH=12 치수선을 표시. 기존 DC=13과 함께 5-12-13 관계를 설명 | OK / OK | `archive/tools/geometry-equation/production/plans/19_왕운중_2학기_기말_중3_유사/q18-solution.plan.json` · `f5ee8a71c1656d6f0d55ddceb51982ac603d6eec2408faec860d6d0207f36d27` | 재렌더 대기 |
| 19_왕운중_2학기_기말_중3_유사 q21 solution | HOLD: 모서리 AB=6 표기가 중점 M까지의 AM=6으로 오인될 수 있음 | 길이 6 표식을 AB 대신 중점이 없는 전체 밑면 모서리 BC로 옮기고, 모든 모서리가 6이라는 발문 조건과 BC 대표 표기를 캡션·대체 텍스트에 명시 | OK / OK | `archive/tools/geometry-equation/production/plans/19_왕운중_2학기_기말_중3_유사/q21-solution.plan.json` · `fa9c3394fe74978d9cfdc08c5ca3a19d03a779547dd4dfa62481c69b7aa3a89d` | 재렌더 대기 |
| 19_이수중_2학기_기말_중3_유사 q10 solution | HOLD: 대체 텍스트가 원·현·수선·13·5·12·24 관계를 설명하지 않음 | 중심 O, 반지름 13, 현 AB, 수선의 발 M, OM=5, AM=12 및 AB=24 관계로 대체 텍스트를 구체화 | OK / OK | `archive/tools/geometry-equation/production/plans/19_이수중_2학기_기말_중3_유사/q10-solution.plan.json` · `38aaf8a62255bafdfd62072ee7ba3795c493468027b569ce0e27459e604e38b2` | 재렌더 대기 |

### 유지·본문 보류

- `19_연향중_2학기_기말_중3_유사 q14 problem` — 원래 `LANG_OR_ALT_FAIL`. 현재 플랜의 캡션·대체 텍스트는 원에 내접한 육각형과 넓이 24√3 조건을 한국어로 이미 정확히 설명하고 답을 노출하지 않는다. 최신 main 문항 본문에 이 problem 그림의 `image` 연결이 없어, 실물 캡처·언어 결과를 확인할 수 있는 렌더/연결 근거가 부족하다. 본문 연결 및 실제 화면 검수 필요로 보류하며 이번 작업에서는 무수정.
- `18_연향중_2학기_기말_중2_수학 q12, q17, q21 problem` — 최신 판정은 각각 기존 `asset_q12.png`, `asset_q17.png`, `asset_q21.png` 유지. 런타임에서 원본 PNG를 열 수 없어 대체 적합성을 판단할 수 없다는 이유로 기존 그림 유지 판정이므로 사용자 지시에 따라 수리 대상에서 제외했다.
- 재렌더와 `image`/`solutionImage` 연결은 이 후속 작업 범위 밖이다. 수정한 플랜 모두 재렌더 대기 상태로 둔다.

### 최신 main 플랜 판본 재대조

- 최종 수정 전 각 대상 plan을 `origin/main` `26d6fdc5855e74212d04c413b7ab8d8c82a7bbe2` 판본과 다시 대조하고, 최신 구조 위에 수리 사항을 적용했다.
- 재대조 뒤 최종 plan 14개를 공식 shallow/full lint로 각각 14/14 OK, FAIL 0, SKIP 0 재확인했다. 표의 SHA-256은 이 최종 파일 기준이다.

## 후속 재렌더 보정 후보 (2026-12-03)

- 18 연향 q20 문제·19 신흥 q16 문제: A·E 이름 미배치에 캔버스 확대와 강제 힌트 제거, 주어진 치수·관계만 보존. 각각 SHA-256 `4c893ee3e5f04747d3e40b28e83552693c21af16ee49448de53076e9c136b96c`, `337a918c77e379ad9f17a00b6c2d2c5564af269b79c56b83388bc8ee25b2d238`.
- 19 연향 q12 해설: 접선 길이 12·3의 라벨 미배치에 같은 점을 쓰는 두 선분 callout으로 분리, DE=15 및 원래 접선 보존. SHA-256 `998f0e4e388d99b9315d613cc8c4226c04bf82fed62530439a43ea71fff2b32f`.
- 같은 시험 q23 해설: 동일한 두 반직선 각 CPD와 APB의 중복 표기를 x=68° 한 표기로 합침. SHA-256 `fc47ded688f1876aecf4a5f03dc865600b14606001a54d3a3f0acbdf4355385a`.
- 5b9d259f 공식 shallow/full 각 항목 OK(앞 3건 3/3, 마지막 1/1). 재렌더·문제 슬롯·학생 화면 확인 NOT_RUN.
- 19 왕운중 q18 해설: T 이름과 AB=12, DC=13 라벨 미배치에 A-O-B 및 D-T-C 별도 선분의 치수로 보존하고 주어진 길이·접선·색칠 영역을 유지했다. SHA-256 `a37fd2140d9bc88bdda8b160a49962913af494e63910172dc3d00151a3e5c1a3`, 5b9d259f 공식 shallow/full 각 1/1 OK. 재렌더 및 화면 검수 NOT_RUN.
- 19 이수중 2기말 q15 문제: 55° 라벨 미배치에 지시선과 첫 패널 확대 적용. 기존 대체 설명이 둘째 그림의 ∠OBA=20°를 접선과 이루는 각으로 잘못 서술해 발문 그대로 바로잡았다. x·y와 주어진 각을 유지하고 해답은 미표기. SHA-256 `1e12a7c435755c30a3131d330848d3c4ec31bf78c372c892b841b7922744ed63`, 5b9d259f 공식 shallow/full 각 1/1 OK. 복합 패널 렌더·문제 화면 축소 가독성 확인 NOT_RUN.
- 19 이수중 2중간 q18 해설: 입체 공간대각선 치수 라벨 자리 부족에 같은 길이인 평행 모서리 EF·AE에 각각 6·12를 옮겨 공간을 확보했다. 직육면체 비례 및 AG=6√6 보존. SHA-256 `ce819188737892cd9e0342685f9b1449af5b3327d1379249f8f0c8da0846fb98`, 5b9d259f 공식 shallow/full 각 1/1 OK. 입체 실제 렌더·학생 화면 확인 NOT_RUN.
- 19 이수중 2기말 q10 해설: 독립 실물 검수에서 전체 현 AB=24 표기가 부분 MB의 길이로 오독될 위험이 확인됐다. AM=12는 본 그림에 유지하고 A-M-B 전체 선분을 별도로 표시해 AB=24 치수를 양끝에 연결했다. SHA-256 `7498b98e1177667b5eeb5949d97faa9193c2ded156be42d143ec607d6e802f88`; 5b9d259f 공식 shallow/full 각 1/1 OK. 재렌더 및 두 크기 화면에서 전체/부분 길이 구별 확인 NOT_RUN.

### 재시도 후 추가 보정 후보 (2026-12-03)

- `18_연향중_2학기_기말_중2_수학-q20-problem`: 주어진 AB=3·AC=4를 각각 전장 치수 그림으로 분리. plan SHA-256 `8a929f83ce50a9be67b2246f79bbfd9c083c5d0d2875bd51b023a651d68a0600`.
- `19_신흥중_2학기_중간_중3_유사-q16-problem`: AC=5를 A-E-C 전장 치수 그림으로 분리. plan SHA-256 `0f8dc4498708f1a133c56c9afc823ebb3e1d98d03526d2d0fd442a7386933cd3`.
- `19_왕운중_2학기_기말_중3_유사-q18-solution`: 접점 T 이름을 바깥 위쪽으로 유도. plan SHA-256 `320abd925fb19d807cecaeca81a6cc298efd6742ca8a82e4717dd2118fc46e66`.
- `19_이수중_2학기_기말_중3_유사-q10-solution`: A-M-B의 12와 24를 별도 전장 그림의 단계 치수로 보존. plan SHA-256 `6c51721bbb3e3afe764d833e999deb562788b9875d8ba1c5c26aaefba00c2360`.
- `19_이수중_2학기_중간_중3_유사-q18-solution`: 동일 직육면체 두 패널로 모서리와 대각선 치수 분산. plan SHA-256 `159b7f4979f0e6fa3b47ef828f88534c9f0de9f8f9a8564244ed8a20965d4053`.
- 현행 5b9d259f 공식 lint shallow/full 각 18/18 OK. 위 후보의 실제 재렌더·학생 화면·문제 슬롯 또는 기존 시각 HOLD 해소 확인은 NOT_RUN.

### #4294 운영 반영 확인 (2026-12-03)

- PR #4294 merge `5f873d98075811186659e4eadc966267008a6afe`. 아래는 출고 영수증의 승인 행·plan 및 SVG SHA-256이다. 공식 렌더·독립 학생 화면 검수 및 출고 판정은 해당 영수증 기준이며 CI·배포는 별도 확인.
- `19_왕운중_2학기_기말_중3_유사-q16-solution`: plan `5c6d0d9b9b43f04b5d6df469e73d87c858fab3074d8219a49fdfd6fb89423040`; SVG `2ccad426e7a49a56502b2076910165c8cb599a4719784ee541d07b753b4fae9f`.
- `19_왕운중_2학기_기말_중3_유사-q21-solution`: plan `fa9c3394fe74978d9cfdc08c5ca3a19d03a779547dd4dfa62481c69b7aa3a89d`; SVG `adb72e13384a8e5cd777bb9d68a3891ea9ec65bed2bc3f9d9fc751e87539fbae`.
- `19_연향중_2학기_기말_중3_유사-q12-solution`: plan `998f0e4e388d99b9315d613cc8c4226c04bf82fed62530439a43ea71fff2b32f`; SVG `beb03ed15755bede950c20b07b83051cd163eb6de79c59477f68e4692dfb8a4d`.
- `19_연향중_2학기_기말_중3_유사-q23-solution`: plan `fc47ded688f1876aecf4a5f03dc865600b14606001a54d3a3f0acbdf4355385a`; SVG `7e78f753f862b29bb459ec8ae0eba88fa68bd53331ddfe90338f6bd37dd90070`.

## 운영 병합 #4304

- `19_왕운중_2학기_기말_중3_유사-q16-problem`: 공식 문제 preflight PASS_CONDITIONAL, merge `cd08de16cb687b9ae8e42d680a2299beadb7e9ec`, plan SHA-256 `4d60ee94237bb8b406d8f4410b39b0c6829aed8c7618b98e714cea34aded8692`, SVG SHA-256 `b590f9eb78c6c3c3eeaac3e9d81e3cf96c2ae1b048f531ac9983b53f11a4e8ce`. 배포 결과 별도 확인.

## 운영 병합 #4314

문제 역할 preflight 및 독립 화면 검수 확인, merge `e8c6c97419a1e7abbce9fa41aa19c5b3f327fe72`. 배포 결과 별도 확인.

- `19_이수중_2학기_기말_중3_유사-q15-problem`: plan SHA-256 `1e12a7c435755c30a3131d330848d3c4ec31bf78c372c892b841b7922744ed63`; SVG SHA-256 `22ec8defabccd6c57759f543509d41a328f90cc61dabbc5f491bac43032042c5`.
