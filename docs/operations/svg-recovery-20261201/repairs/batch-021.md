# SVG batch 21 plan repairs

## 기준과 범위

- lint 기준 `origin/main`: `3bd8641eddb07faec5ec7f278679faf6762418c1`.
- 작업 시작 시 handoff head: `1d0ac07aa79367282300fa32f3d3433005fde50d`.
- 현재 JS·plan·렌더 기록을 대조하고 좌표축, 다항·다중 곡선, 산점도 capability의 실제 계약을 최신 `AUTHOR_GUIDE.md`에서 확인했다.
- plan 수정 7건: 렌더 실패 중 실제 plan 배치 오류 6건과 게시 보류 1건. JS 연결·공식 렌더·실물 검수는 `NOT_RUN`이다.

## 수정 및 공식 plan-lint

기준 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs`를 사용했다. 아래 7개 plan은 shallow와 full에서 각각 `OK 7/7`, `FAIL 0`, `SKIP 0`, 종료 코드 0이다.

| 문항 키 | plan 경로 | 수정 요약 | shallow | full |
| --- | --- | --- | --- | --- |
| `23_풍덕중_2학기_중간_중3_유사-q14-problem` | `archive/tools/geometry-equation/production/plans/23_풍덕중_2학기_중간_중3_유사/q14-problem.plan.json` | `400 m` 라벨을 두 관측점 사이의 지면 선분으로 옮겼다. 너무 짧은 눈높이 선분의 중복 라벨은 제거하고, 대체 설명에 눈높이 1.8 m를 남겼다. | OK | OK |
| `23_풍덕중_2학기_중간_중3_유사-q14-solution` | `archive/tools/geometry-equation/production/plans/23_풍덕중_2학기_중간_중3_유사/q14-solution.plan.json` | 문제 그림과 같은 수평거리·눈높이 표식 수리를 적용했다. 풀이에서 얻는 높이는 그림에 추가하지 않았다. | OK | OK |
| `22_효천고_1학기_기말_고1_기출-q7-solution` | `archive/tools/geometry-equation/production/plans/22_효천고_1학기_기말_고1_기출/q07-solution.plan.json` | 좌표 그림에 표시점 A, B, C, M을 명시해 `SOURCE_COORDINATE_AXES_v1`의 정규화 원점·단위축 참조가 자동 보완되도록 했다. | OK | OK |
| `22_금당고_1학기_중간_고1_기출-q17-solution` | `archive/tools/geometry-equation/production/plans/22_금당고_1학기_중간_고1_기출/q17-solution.plan.json` | 다중 곡선 그래프의 가로 배율을 세로의 4배로 정해 x=1, 2 눈금 라벨 사이를 넓혔다. | OK | OK |
| `22_매산고_1학기_중간_고1_기출-q15-solution` | `archive/tools/geometry-equation/production/plans/22_매산고_1학기_중간_고1_기출/q15-solution.plan.json` | 그래프 안의 `sampleNote`를 제거하고 캡션·대체 설명에서 a=3, b=28이 풀이의 한 예임을 밝혀 빽빽한 주석을 없앴다. | OK | OK |
| `22_풍덕중_2학기_기말_중3_기출-q25-problem` | `archive/tools/geometry-equation/production/plans/22_풍덕중_2학기_기말_중3_기출/q25-problem.plan.json` | `labelEvery: 2`를 적용해 10점 간격 격자선은 유지하고 숫자 눈금만 한 칸씩 건너 표시한다. 가까웠던 90·100 숫자 라벨을 분리했다. | OK | OK |
| `23_왕운중_2학기_중간_중3_유사-q6-solution` | `archive/tools/geometry-equation/production/plans/23_왕운중_2학기_중간_중3_유사/q06-solution.plan.json` | 주어진 y절편 (0, −5)을 그래프 위 좌표 점으로 표시해 기존 꼭짓점 (3,4)과 함께 보이도록 했다. | OK | OK |

## 수정하지 않은 측정 실패와 renderer 후속

- `22_향림중_2학기_기말_중3_기출-q3/q4/q5/q6/q7/q8/q9/q11/q12/q14/q19-problem` 11건은 당시 `measure · ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL`이며 세부 원인은 `ARCHIVE_PAGE_RENDER_ERROR:MATH_TYPESET_INCOMPLETE`다. plan을 평가하기 전 조판 단계에서 중단된 기록이므로 plan-lint는 `NOT_RUN`이고 PASS로 계산하지 않았다. MathJax/화면 측정 재시도는 렌더 담당 후속이다.
- `23_풍덕중_2학기_중간_중3_유사-q14-solution`, `22_효천고_1학기_기말_고1_기출-q7-solution`, `22_금당고_1학기_중간_고1_기출-q17-solution`, `22_매산고_1학기_중간_고1_기출-q15-solution`, `22_풍덕중_2학기_기말_중3_기출-q25-problem`, `23_왕운중_2학기_중간_중3_유사-q6-solution`의 현행 JS는 해당 plan 연결을 확인하지 못했다. 특히 q25 문제 JS는 현재 PNG를 쓰며 problem plan 연결이 없다. 계획·lint는 정리했으나 학생 화면 적용과 공식 재렌더는 `NOT_RUN`이다. q14 문제 plan은 현행 `problemPlanRef`가 있으나 화면 재렌더는 여전히 필요하다.
- q6의 y절편 표시와 q25의 숫자 눈금 간격을 포함해 모든 plan 변경은 실제 렌더와 학생 화면 확인 전까지 기존 hold 상태를 유지한다.
