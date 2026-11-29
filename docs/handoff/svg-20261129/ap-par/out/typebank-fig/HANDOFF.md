# typebank-fig 인계 (2026-11-29 22:00 KST 마감) — PR #3665 대기열, 031 q5·033 q8은 handoff-hold-21.tsv

## 범위 (메인 지시)
- 유형은행(archive/exams/types/high/h2/*_유형은행1.js)에서 `[그림: …]`이 있는데 image가 없는 문항은 195키다(기하 104, 미적분II 91). 다시 세려면 `node scan.cjs`를 돌린다. 결과는 todo.json에 쓰인다.
  - plan이 있고 렌더할 수 있는 125키는 render-farm 몫이다.
  - plan이 status UNSUPPORTED인 44키는 이 라인에서 다시 쓴다. 아직 손대지 않았다. 다시 쓸 때 D:/AP-par/out/eng-unsupported/plan-only.tsv를 참고한다.
  - plan이 아예 없던 26키(모두 기하 문제 그림)가 이 라인 몫이다.

## 26키 상태
- 렌더 통과·PNG 확인·JS 연결 7키: 031 q5, 033 q8, 048 q4, 053 q4, 057 q1·q2·q3. plan은 plans/, 생성기는 gen-conic.cjs, 렌더 결과는 runs/conic1·conic2·c033이다.
- 엔진 공백 4키는 engine-gaps.tsv에 적었다. 031 q2, 051 q3, 054 q1, 054 q2이고 모두 곡선이 3개 이상이다(conics는 최대 2개).
- 손대지 못한 15키(입체·공간): 090 q2(정육각형 두 개, construction), 153 q4·q5·q6, 156 q3, 157 q9, 160 q3, 161 q1, 163 q5·q9, 164 q1·q4, 165 q1·q2, 166 q3.
  - `solid-figure-v1`의 `space`(점·평면·선분)로 쓸 수 있어 보이는 것: 153 q4·q5, 156 q3, 163 q5·q9. 형식은 기존 163 q01 plan을 따른다.
  - 원기둥과 점이 함께 필요한 것: 153 q6, 157 q9, 160 q3, 161 q1. 원기둥에는 보조점을 쓸 수 없다. space 점과 같은 좌표계에 놓이는지 먼저 렌더로 확인한다.
  - 면 위의 원이나 구의 단면 원이 필요한 것: 164 q1·q4, 165 q1·q2, 166 q3. 엔진 공백일 가능성이 높다.
- 문제 plan에는 색(fill WARM 등)을 쓰지 않는다. 문제 그림은 오늘부터 검정이 기본 규칙이다.

## 도구 (이 폴더)
- `render.cjs <run> <plan...>`: 렌더용 사본(sanitize.cjs, TeX 결함 시험지 대응)으로 render-plan을 실행한다. 옵션은 exam-batch 4, accept-scored 1이고 동시 렌더는 1개다. 결과는 result.tsv에 덧붙는다.
- `sheet.cjs <png> <svg...>`: 눈 검수용 PNG 묶음을 만든다.
- `link.cjs <rows.json> <pathlist>`: data-wt에 svg와 plan을 복사하고 JS에 image 네 필드를 넣는다. 나머지 필드가 그대로인지 확인한다.
- 큰 좌표(km 단위)는 ELLIPSE_FIGURE_TOO_LARGE로 거절된다. 이때는 1/10로 줄여 그리고 길이 라벨을 뺀다. 라벨 값은 실제 길이와 대조되기 때문이다.

## 원문 오류 (source-errors.tsv에 기록)
- TeX가 $ 밖에 있는 시험지 42개: texbad-all.tsv. texfix 라인이 고친 시험지는 D:/AP-par/out/texfix/done.tsv에 나온다.
- 048 q4: AB=10이 초점 조건과 모순된다. 031 q5: P가 y축 위에 있는데 원문은 제2사분면이라고 적었다.
