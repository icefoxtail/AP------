# SVG 배치 15 플랜 수리 기록

- 작업일: 2026-12-02
- 수리 시작 기준 main SHA: b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5
- 시작 handoff SHA: df564db7615989b32bb74cc2153223b57e2c98c0
- 렌더 기준 SHA: 652a0279256cff2a2283e2f76a7a12413f704e06
- lint 기준 최신 main SHA: c9d47186a2d46bf7f81b5fd3dd143e547216767d
- 공식 검사: archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs (최신 main c9d47186a2d46bf7f81b5fd3dd143e547216767d)
- 최신 main 기존 플랜 22개: shallow 22/22 OK, full 22/22 OK, FAIL 0, SKIP 0
- 수정 플랜 최종(최신 main 검사기): shallow 7/7 OK, full 7/7 OK, FAIL 0, SKIP 0
- main b20775f→c9d4718 변경 확인: 배치 15의 JS·plan·엔진·AUTHOR_GUIDE 및 공식 linter 변경 없음.
- 렌더·PNG·학생 화면·JS 연결: NOT_RUN (렌더 담당 범위)

## 플랜 수정 7건

| 문항 키 | Plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| 24_연향중_2학기_중간_중3_유사-q13-problem | archive/tools/geometry-equation/production/plans/24_연향중_2학기_중간_중3_유사/q13-problem.plan.json | 문제용 캡션·대체 설명에서 좌표로 계산해야 하는 AB⊥AC를 제거하고, 발문에 있는 점 좌표와 삼각형만 설명. | OK | OK |
| 24_연향중_2학기_중간_중3_유사-q16-problem | archive/tools/geometry-equation/production/plans/24_연향중_2학기_중간_중3_유사/q16-problem.plan.json | 일반 문구였던 캡션·대체 설명을 원 O, 접점 A·B, 접선 PA·PB, 주어진 50°와 OA=6cm, 색칠한 큰 부채꼴 OAB를 설명하도록 수정. 플랜의 OA·OB는 접점에서 끝나는 반지름 선분이고 P는 숨긴 작도점이다. | OK | OK |
| 24_연향중_2학기_중간_중3_유사-q21-problem | archive/tools/geometry-equation/production/plans/24_연향중_2학기_중간_중3_유사/q21-problem.plan.json | 주어진 변 길이 6에 없던 cm 단위를 제거. 캡션·대체 설명에 BH, 수선의 발 N, DN·DH와 ∠NDH=x를 명시. marks.angles의 refs는 이미 [N,D,H]로 올바르게 선언됨. | OK | OK |
| 24_왕운중_2학기_중간_중3_유사-q5-problem | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_중간_중3_유사/q05-problem.plan.json | 문제 그림의 원문에 없는 f/g 및 a=-1 표기를 제거. 더 좁은 곡선은 주어진 y=-4/3x², 더 넓은 곡선은 y=ax²로 설명하고 눈금·수치 a 없이 질적 모식도로 표시. 내부 예시 계수는 학생용 텍스트에 나타나지 않음. | OK | OK |
| 24_왕운중_2학기_중간_중3_유사-q22-problem | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_중간_중3_유사/q22-problem.plan.json | 좌표를 공개하던 requiredPoints A/B를 이름만 표시하는 overlay points로 바꾸고, O를 추가해 삼각형 AOB의 윤곽을 그림. 꼭짓점 좌표·변형된 식·넓이 답은 표시하지 않음. | OK | OK |
| 23_복성고_1학기_기말_고1_기출-q21-problem | archive/tools/geometry-equation/production/plans/23_복성고_1학기_기말_고1_기출/q21-problem.plan.json | 대각선 AC의 13cm 표기를 곡선 지시선에서 선분과 나란한 BAR 치수선으로 바꾸고 BELOW 쪽에 배치. alt도 13cm가 대각선에 속한다고 명시. 최신 main의 동일 plan에서 가져와 복구·수정. | OK | OK |
| 24_왕운중_2학기_중간_중3_유사-q5-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_중간_중3_유사/q05-solution.plan.json | 해설 그림의 f는 주어진 y=-4/3x², g는 a=-1인 y=ax²의 대표 예라고 캡션·대체 설명에 대응시킴. 예시 그래프와 일반 범위 -4/3<a<0를 구분. | OK | OK |

## 이전 렌더 실패 8건의 현재 plan-lint 재확인

배치 원장의 오류는 render 기준 SHA 652a027에서 기록됐다. 아래 현재 main plan들은 수정하지 않았으며, current main full plan-lint에서 모두 OK였다. 최신 엔진으로 재렌더·PNG·시험지 JS 연결을 확인해야 완료 여부를 정할 수 있다.

| 문항 키 | Plan 경로 | 렌더 당시 오류 | current main full | 남은 조치 |
| --- | --- | --- | --- | --- |
| 24_연향중_2학기_중간_중3_유사-q11-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_중간_중3_유사/q11-solution.plan.json | LAYOUT_INVENTORY_INCOMPLETE | OK | renderer rerun/JS link |
| 24_연향중_2학기_중간_중3_유사-q21-solution | archive/tools/geometry-equation/production/plans/24_연향중_2학기_중간_중3_유사/q21-solution.plan.json | SOLID_LABELS_NO_ROOM | OK | renderer rerun/JS link |
| 24_왕운중_2학기_중간_중3_유사-q19-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_중간_중3_유사/q19-solution.plan.json | SOLID_LABELS_NO_ROOM | OK | renderer rerun/JS link |
| 23_금당고_1학기_중간_고1_기출-q12-solution | archive/tools/geometry-equation/production/plans/23_금당고_1학기_중간_고1_기출/q12-solution.plan.json | LAYOUT_INVENTORY_INCOMPLETE | OK | renderer rerun/JS link |
| 23_금당중_2학기_중간_중1_기출-q21-problem | archive/tools/geometry-equation/production/plans/23_금당중_2학기_중간_중1_기출/q21-problem.plan.json | LAYOUT_INVENTORY_INCOMPLETE | OK | renderer rerun/JS link |
| 23_신흥중_2학기_중간_중2_수학-q9-solution | archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_수학/q09-solution.plan.json | LAYOUT_INVENTORY_INCOMPLETE | OK | renderer rerun/JS link |
| 23_신흥중_2학기_중간_중2_수학-q13-solution | archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_수학/q13-solution.plan.json | LAYOUT_INVENTORY_INCOMPLETE | OK | renderer rerun/JS link |
| 23_신흥중_2학기_중간_중2_수학-q14-solution | archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_수학/q14-solution.plan.json | LAYOUT_INVENTORY_INCOMPLETE | OK | renderer rerun/JS link |

## 엔진·렌더 담당 보류

- 24_왕운중_2학기_중간_중3_유사-q15-problem / archive/tools/geometry-equation/production/plans/24_왕운중_2학기_중간_중3_유사/q15-problem.plan.json: 현재 construction plan은 꼭짓점 P, Q와 직사각형만 그리며 두 포물선을 나타내지 못한다. source의 조건은 Q가 P의 오른쪽, 같은 꼭짓점 y좌표, 직사각형 넓이 30이고, 이를 정확한 numeric graph로 그리면 계산된 a=-8과 좌표가 문제 그림에 드러난다. 현재 graph 계수는 정확한 수만 받으며 그래프·평면 합성도 허용하지 않는다. 필요한 기능은 숫자 a를 고정하지 않고 두 그래프와 동일 높이 꼭짓점 P/Q, 오른쪽 순서, 직사각형을 나타내는 schematic/symbolic quadratic pair capability다. current main plan-lint full은 OK지만 문제의 핵심 시각정보가 부족해 engine capability hold로 남긴다.
- 24_연향중_2학기_중간_중3_유사-q21-problem: 수정 plan은 단위 누락을 바로잡았고 angle refs [N,D,H]로 ∠NDH를 정확히 지정한다. render 기준의 화면 보고는 x 표식이 DN과 DH 사이가 아니라 DA 쪽에 놓였다고 한다. current solid-figure marks.angles 계약에는 ray refs·arcs·label은 있지만 3D 투영에서 sector 방향을 정하는 필드가 없다. 렌더 담당이 최신 plan으로 화면을 재확인하고, 같은 오류면 이름 붙인 두 반직선 사이로 각 표시를 제한하는 engine capability가 필요하다.

## 남은 이미지 연결·언어 검수 6건

아래 계획은 current main 공식 full lint 통과. 실제 학생용 SVG와 JS 연결이 없거나 기존 원본 이미지의 매핑 문제이므로 plan-only로 처리하지 않았다.

| 문항 키 | Plan 경로 | 원장 사유 | 현재 판단 |
| --- | --- | --- | --- |
| 24_왕운중_2학기_중간_중3_유사-q4-solution | archive/tools/geometry-equation/production/plans/24_왕운중_2학기_중간_중3_유사/q04-solution.plan.json | STUDENT_LANGUAGE_FAILED | current main JS에 q4 solution image/solutionPlanRef가 없어 실제 SVG 문구 검사를 재실행하고 연결해야 함. 이전 언어 실패를 해결로 간주하지 않음. |
| 23_금당중_2학기_기말_중2_기출-q5-problem | archive/tools/geometry-equation/production/plans/23_금당중_2학기_기말_중2_기출/q05-problem.plan.json | STUDENT_LANGUAGE_FAILED | current main JS는 q5.png를 사용하고 problemPlanRef가 없다. plan 수정은 표시 중인 원본 이미지를 바꾸지 않으므로 renderer가 대상 이미지·SVG 연결과 언어 검사를 확인. |
| 23_금당고_1학기_기말_고1_기출-q8-problem | archive/tools/geometry-equation/production/plans/23_금당고_1학기_기말_고1_기출/q08-problem.plan.json | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 현행 원본 이미지 매핑과 실제 자산을 renderer가 확인. 보이는 기존 그림을 plan-only로 교체하지 않음. full lint OK, 화면 확인 NOT_RUN. |
| 23_금당중_2학기_중간_중1_기출-q1-problem | archive/tools/geometry-equation/production/plans/23_금당중_2학기_중간_중1_기출/q01-problem.plan.json | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 현행 원본 이미지 매핑과 실제 자산을 renderer가 확인. 보이는 기존 그림을 plan-only로 교체하지 않음. full lint OK, 화면 확인 NOT_RUN. |
| 23_금당중_2학기_기말_중2_기출-q4-problem | archive/tools/geometry-equation/production/plans/23_금당중_2학기_기말_중2_기출/q04-problem.plan.json | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 현행 원본 이미지 매핑과 실제 자산을 renderer가 확인. 보이는 기존 그림을 plan-only로 교체하지 않음. full lint OK, 화면 확인 NOT_RUN. |
| 23_금당중_2학기_기말_중2_기출-q16-problem | archive/tools/geometry-equation/production/plans/23_금당중_2학기_기말_중2_기출/q16-problem.plan.json | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 현행 원본 이미지 매핑과 실제 자산을 renderer가 확인. 보이는 기존 그림을 plan-only로 교체하지 않음. full lint OK, 화면 확인 NOT_RUN. |

## 남은 화면 확인

- 위 7개 수정 plan의 실제 SVG·PNG 표시와 학생 화면 가독성은 NOT_RUN.
- 게시 보류 14건 중 7건은 plan 수정 완료, 1건은 symbolic graph feature 대기, 1건은 3D angle-sector 화면 재확인, 2건은 실제 language/render 확인, 4건은 existing visual/multi-image mapping으로 렌더 담당에 남겼다.
