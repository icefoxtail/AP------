# SVG 40배치 plan 수리·보류 기록

- 원본: docs/operations/svg-recovery-20261201/batch-040.md (수정하지 않음).
- 작업 시작 시 원격 codex/svg-recovery-handoff: 9948064116ff741813528d32163ceb82b125d163. 다른 작업자의 receipt 3건을 fast-forward로 먼저 반영했다.
- plan 수리 commit SHA: 2a635aad8f975ce2dd05ad9d64717445ffdceeaf.
- 최신 main 기준 SHA: 4dddd00de7af758ced7950b02033f5dc9b1cba93. 원본 렌더 기준 SHA: 652a0279256cff2a2283e2f76a7a12413f704e06.
- 푸시 전 원격 main이 4dddd00de7af758ced7950b02033f5dc9b1cba93으로 전진했음을 확인했다. 전진분은 이번 대상 plan, AUTHOR_GUIDE, plan-lint를 바꾸지 않았고 이 최신 main에서 22개 shallow/full을 다시 통과시켰다.
- 원격 handoff도 c395b933ea (peer F 27·28 재렌더 receipt)까지 전진해 merge로 보존했다.
- 실제 AUTHOR_GUIDE.md를 기준 main에서 확인했다 (SHA-256 1d23daf14d7333dc43c5a48b0d405d4f320499eb21c5fa3ddcef52307b794a57). solid view, WEDGE, graph overlays/callouts/curveX, axis tick, graph viewport, construction canvas, graph regions capability 계약을 대조했다.
- 총 46건: 이번 plan 수정 20건(이 가운데 6건은 엔진 기능 의존이 남음), 기존 handoff 수리 6건 보존, 최신 main 해결 1건, 입력 무효 14건, plan을 바꾸지 않은 보류 5건.
- 공식 검사기: archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs. 기준 engine root는 최신 main checkout (4dddd00de7af758ced7950b02033f5dc9b1cba93), jobs=1. 최종 목록은 수정 plan 20개와 변경하지 않은 로그 보류 plan 2개를 포함한 22개다. shallow 22/22 OK, FAIL 0, SKIP 0, exit 0. full/default deep 22/22 OK, FAIL 0, SKIP 0, exit 0.
- q082 q2, q117 q2에 로그 curveX 점을 넣어 본 시도는 shallow lint에서 PIECEWISE_POLY_IRRATIONAL_FORM_UNSUPPORTED로 실패했다. 실패본은 보존하지 않고 두 plan을 최신 main과 동일한 내용으로 복원했다. 두 현행 plan은 최종 shallow/full에 포함해 모두 OK였다. 원 렌더에서 같은 OVERLAY_LINE_MISMATCH:v가 반복되어 엔진 담당 검토가 필요하다.
- 화면 렌더, Chromium 확인, 시험지 JS 연결, main 병합은 요청 범위 밖이므로 NOT_RUN. 수정한 plan의 화면 효과는 렌더 담당 후속 확인이다.

## 이번 실행 수정 및 lint 통과

| 문항 키 | plan 경로 | 조치 요약 | shallow / full | 남은 사유 |
| --- | --- | --- | --- | --- |
| 기하_163_정사영의넓이1_고2_유형은행1-q1-problem | archive/tools/geometry-equation/production/plans/기하_163_정사영의넓이1_고2_유형은행1/q01-problem.plan.json | A와 A′의 대표 좌표 간격을 넓혀 이름표 공간을 확보했다. θ는 계속 기호로 남는다. | OK / OK | 렌더 담당의 실제 배치 확인 |
| 기하_163_정사영의넓이1_고2_유형은행1-q6-problem | archive/tools/geometry-equation/production/plans/기하_163_정사영의넓이1_고2_유형은행1/q06-problem.plan.json | 입체 각 표식에 공식 labelPlacement WEDGE를 적용했다. | OK / OK | 렌더 담당의 실제 표식 방향 확인 |
| 기하_164_두평면의교선이주어질때-두평면의이면각을_고2_유형은행1-q2-problem | archive/tools/geometry-equation/production/plans/기하_164_두평면의교선이주어질때-두평면의이면각을_고2_유형은행1/q02-problem.plan.json | 다면체 투영 방위를 40°로 바꾸어 M 라벨과 보조점 충돌을 피하도록 했다. | OK / OK | 렌더 담당의 M 라벨 위치 확인 |
| 기하_164_두평면의교선이주어질때-두평면의이면각을_고2_유형은행1-q8-problem | archive/tools/geometry-equation/production/plans/기하_164_두평면의교선이주어질때-두평면의이면각을_고2_유형은행1/q08-problem.plan.json | 자리가 없던 CH 치수표시를 빼고 AC=2√3, CH=√5를 캡션·접근성 설명에 보존했다. | OK / OK | 렌더 담당 확인 |
| 기하_168_정육면체에서정사영을이용하여이면각의크기_고2_유형은행1-q2-problem | archive/tools/geometry-equation/production/plans/기하_168_정육면체에서정사영을이용하여이면각의크기_고2_유형은행1/q02-problem.plan.json | 자리가 없던 모서리 길이 치수표시를 제거하고 모서리 2를 캡션에 보존했다. | OK / OK | EHG 삼각형 내접원은 미지원; SOLID_FACE_INCIRCLE 기능 필요 |
| 기하_168_정육면체에서정사영을이용하여이면각의크기_고2_유형은행1-q6-problem | archive/tools/geometry-equation/production/plans/기하_168_정육면체에서정사영을이용하여이면각의크기_고2_유형은행1/q06-problem.plan.json | P,Q,R 주변의 세 치수표시를 제거하고 DP=BQ=GR=1을 캡션·접근성 설명에 보존했다. | OK / OK | 렌더 담당 확인 |
| 기하_177_정사각뿔의활용_고2_유형은행1-q3-problem | archive/tools/geometry-equation/production/plans/기하_177_정사각뿔의활용_고2_유형은행1/q03-problem.plan.json | H를 가리던 대각선과 중복 치수선을 빼고 H가 두 대각선의 교점임을 캡션에 보존했다. | OK / OK | 렌더 담당 확인 |
| 미적분II_030_함수의그래프에서등비수열의극한의활용_고2_유형은행1-q1-problem | archive/tools/geometry-equation/production/plans/미적분II_030_함수의그래프에서등비수열의극한의활용_고2_유형은행1/q01-problem.plan.json | x=1,2의 전체 보조 수직선을 빼고 PₙQₙ·Pₙ₊₁Qₙ₊₁ 선분으로 같은 세로 위치를 나타냈다. | OK / OK | 렌더 담당 확인 |
| 미적분II_061_등비급수의합의활용_고2_유형은행1-q5-problem | archive/tools/geometry-equation/production/plans/미적분II_061_등비급수의합의활용_고2_유형은행1/q05-problem.plan.json | A=(2,0)과 중복되던 x=2 축 눈금을 제거했다. | OK / OK | 렌더 담당 확인 |
| 미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1-q1-problem | archive/tools/geometry-equation/production/plans/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q01-problem.plan.json | P 자동 이름을 숨기고 NW 지시선 callout으로 옮겼다. | OK / OK | 렌더 담당의 callout 위치 확인 |
| 미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1-q4-problem | archive/tools/geometry-equation/production/plans/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q04-problem.plan.json | 원점 O를 SW callout으로 옮기고 축 눈금을 비웠다. | OK / OK | Q,R,T 로그 교점·수선은 초월값 계산 기능 필요 |
| 미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1-q5-problem | archive/tools/geometry-equation/production/plans/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q05-problem.plan.json | 로그 자연 경계 라벨이 가장자리에서 벗어나도록 viewport 왼쪽을 −0.5에서 −1.2로 넓혔다. | OK / OK | Q의 초월지수 좌표를 나타내는 기능 필요 |
| 미적분II_166_접점이주어진경우의접선의방정식_고2_유형은행1-q7-problem | archive/tools/geometry-equation/production/plans/미적분II_166_접점이주어진경우의접선의방정식_고2_유형은행1/q07-problem.plan.json | viewport 오른쪽을 7.4로 넓히고 구간 끝 x=6과 중복되는 축 눈금을 제거했다. | OK / OK | 렌더 담당 확인 |
| 미적분II_202_최대최소의활용넓이_고2_유형은행1-q11-problem | archive/tools/geometry-equation/production/plans/미적분II_202_최대최소의활용넓이_고2_유형은행1/q11-problem.plan.json | 캔버스 높이를 560에서 600으로 늘리고 x, 32/x, x+4, 32/x+2를 캡션·접근성 설명과 조건 매핑에 보존했다. 최적 x=8은 쓰지 않았다. | OK / OK | 렌더 담당 확인 |
| 미적분II_258_구분구적법_고2_유형은행1-q1-problem | archive/tools/geometry-equation/production/plans/미적분II_258_구분구적법_고2_유형은행1/q01-problem.plan.json | 자리 없는 곡선 이름과 직사각형 경계에 중복되는 x눈금을 제거하고 y=3x²를 캡션에 보존했다. | OK / OK | 임의 n개 직사각형과 기호 눈금은 SYMBOLIC_N_RECTANGLES, SYMBOLIC_N_TICKS 기능 대기 |
| 미적분II_258_구분구적법_고2_유형은행1-q2-problem | archive/tools/geometry-equation/production/plans/미적분II_258_구분구적법_고2_유형은행1/q02-problem.plan.json | 자리 없는 곡선 이름과 내부 x=3/2 눈금을 제거하고 f(x)=x²를 캡션에 보존했다. | OK / OK | 임의 n개 직사각형과 기호 눈금은 SYMBOLIC_N_RECTANGLES, SYMBOLIC_N_TICKS 기능 대기 |
| 미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1-q3-problem | archive/tools/geometry-equation/production/plans/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q03-problem.plan.json | y=2 직선과 중복되는 축 눈금을 제거하고 k=2 대표 그림은 두 넓이의 같음을 표현하지 않는다고 명시했다. | OK / OK | 해답 k=5를 노출하지 않고 기호 경계의 같은 넓이를 그리는 기능 필요 |
| 미적분II_277_역함수를직접구하지않고넓이구하기_고2_유형은행1-q1-problem | archive/tools/geometry-equation/production/plans/미적분II_277_역함수를직접구하지않고넓이구하기_고2_유형은행1/q01-problem.plan.json | 수평선 y=1/2와 겹치는 축 눈금을 제거했다. | OK / OK | 렌더 담당 확인 |
| 미적분II_082_지수함수로그함수의극한의활용1_고2_유형은행1-q3-problem | archive/tools/geometry-equation/production/plans/미적분II_082_지수함수로그함수의극한의활용1_고2_유형은행1/q03-problem.plan.json | x=1 선이 t=1로 고정된 값이 아니라 대표 위치임을 캡션·접근성 설명에 명시하고 t→0⁺ 조건을 보존했다. | OK / OK | 렌더 담당 확인 |
| 미적분II_090_미분가능을이용한미정계수결정_고2_유형은행1-q10-problem | archive/tools/geometry-equation/production/plans/미적분II_090_미분가능을이용한미정계수결정_고2_유형은행1/q10-problem.plan.json | x=1 선이 a=1의 대표 위치임을 캡션·접근성 설명에 명시하고 a→0⁺ 조건을 보존했다. | OK / OK | 렌더 담당 확인 |

## lint 통과, main plan 그대로 보류

| 문항 키 | plan 경로 | 조치 요약 | shallow / full | 남은 사유 |
| --- | --- | --- | --- | --- |
| 미적분II_082_지수함수로그함수의극한의활용1_고2_유형은행1-q2-problem | archive/tools/geometry-equation/production/plans/미적분II_082_지수함수로그함수의극한의활용1_고2_유형은행1/q02-problem.plan.json | curveX=1/8로 로그곡선 위 P를 추가하는 시도는 최신 lint에서 PIECEWISE_POLY_IRRATIONAL_FORM_UNSUPPORTED로 거절되어 main plan으로 복원했다. | OK / OK (현재 main plan) | 초월 로그값 점·수선과 반복된 OVERLAY_LINE_MISMATCH:v를 엔진 담당에 인계 |
| 미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1-q2-problem | archive/tools/geometry-equation/production/plans/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q02-problem.plan.json | curveX=1/6로 로그곡선 위 P를 추가하는 시도는 최신 lint에서 PIECEWISE_POLY_IRRATIONAL_FORM_UNSUPPORTED로 거절되어 main plan으로 복원했다. | OK / OK (현재 main plan) | 초월 로그값 점·수선과 반복된 OVERLAY_LINE_MISMATCH:v를 엔진 담당에 인계 |

## 최신 main에서 이미 해결

| 문항 키 | plan 경로 | 조치 요약 | shallow / full | 남은 사유 |
| --- | --- | --- | --- | --- |
| 미적분II_064_등비급수의활용-점의좌표_고2_유형은행1-q2-problem | archive/tools/geometry-equation/production/plans/미적분II_064_등비급수의활용-점의좌표_고2_유형은행1/q02-problem.plan.json | 현재 plan에서 len3 등 파생 표시는 이미 제거됨. | NOT_RUN | 렌더 담당 후속 확인 |

## 수리 브랜치의 기존 수정 보존

| 문항 키 | plan 경로 | 조치 요약 | shallow / full | 남은 사유 |
| --- | --- | --- | --- | --- |
| 기하_206_두구의위치관계_고2_유형은행1-q2-solution | archive/tools/geometry-equation/production/plans/기하_206_두구의위치관계_고2_유형은행1/q02-solution.plan.json | 기존 handoff plan 수정을 덮지 않고 보존했다. | NOT_RUN | 이 배치에서 재검수하지 않음 |
| 기하_206_두구의위치관계_고2_유형은행1-q3-solution | archive/tools/geometry-equation/production/plans/기하_206_두구의위치관계_고2_유형은행1/q03-solution.plan.json | 기존 handoff plan 수정을 덮지 않고 보존했다. | NOT_RUN | 이 배치에서 재검수하지 않음 |
| 미적분II_093_삼각함수의덧셈정리2_고2_유형은행1-q13-problem | archive/tools/geometry-equation/production/plans/미적분II_093_삼각함수의덧셈정리2_고2_유형은행1/q13-problem.plan.json | 기존 handoff plan 수정을 덮지 않고 보존했다. | NOT_RUN | 이 배치에서 재검수하지 않음 |
| 미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1-q5-problem | archive/tools/geometry-equation/production/plans/미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1/q05-problem.plan.json | 기존 handoff plan 수정을 덮지 않고 보존했다. | NOT_RUN | 이 배치에서 재검수하지 않음 |
| 미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1-q8-problem | archive/tools/geometry-equation/production/plans/미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1/q08-problem.plan.json | 기존 handoff plan 수정을 덮지 않고 보존했다. | NOT_RUN | 이 배치에서 재검수하지 않음 |
| 미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1-q10-problem | archive/tools/geometry-equation/production/plans/미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1/q10-problem.plan.json | 기존 handoff plan 수정을 덮지 않고 보존했다. | NOT_RUN | 이 배치에서 재검수하지 않음 |

## 기능/입력 보류

| 문항 키 | plan 경로 | 조치 요약 | shallow / full | 남은 사유 |
| --- | --- | --- | --- | --- |
| 기하_186_선분의길이와합의최솟값2_고2_유형은행1-q2-problem | archive/tools/geometry-equation/production/plans/기하_186_선분의길이와합의최솟값2_고2_유형은행1/q02-problem.plan.json | space 그림에는 yaw/3D축 화살표/점 좌표 라벨 조절이 없다. 축·좌표 기능을 넣은 뒤 Q 이름 배치를 재검토한다. | NOT_RUN | 3D_AXIS_AND_POINT_COORDINATE_LABELS 엔진 기능 대기 |
| 미적분II_203_최대최소의활용부피_고2_유형은행1-q7-problem | archive/tools/geometry-equation/production/plans/미적분II_203_최대최소의활용부피_고2_유형은행1/q07-problem.plan.json | 현재 main plan은 axisTickValues.x=[], viewport x=[−0.5,1.2]라 배치표의 x=−2 눈금이 없다. 기존 렌더 사유를 현재 plan에서 재현할 수 없어 수정하지 않았다. | NOT_RUN | 직선 y=3ex−1과 수선 발을 지원하지 않음: EXP_TANGENT_DISTANCE_E |
| 미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1-q4-problem | archive/tools/geometry-equation/production/plans/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q04-problem.plan.json | 미지수 a의 실제 교점을 두 영역 경계로 쓰되 a의 답을 노출하지 않고 A=B를 정확히 표시할 수 없어 수정하지 않았다. | NOT_RUN | EXP_LINE_SYMBOLIC_CROSSING_EQUAL_AREAS 엔진 기능 대기 |

## measure 단계 입력 보류

| 문항 키 | plan 경로 | 조치 요약 | shallow / full | 남은 사유 |
| --- | --- | --- | --- | --- |
| 미적분II_004_∞∞꼴의극한_고2_유형은행1-q6-problem | archive/tools/geometry-equation/production/plans/미적분II_004_∞∞꼴의극한_고2_유형은행1/q06-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_004_∞∞꼴의극한_고2_유형은행1-q6-solution | archive/tools/geometry-equation/production/plans/미적분II_004_∞∞꼴의극한_고2_유형은행1/q06-solution.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_007_∞-∞꼴의극한_고2_유형은행1-q6-solution | archive/tools/geometry-equation/production/plans/미적분II_007_∞-∞꼴의극한_고2_유형은행1/q06-solution.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1-q2-problem | archive/tools/geometry-equation/production/plans/미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1/q02-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1-q4-problem | archive/tools/geometry-equation/production/plans/미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1/q04-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1-q5-problem | archive/tools/geometry-equation/production/plans/미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1/q05-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1-q6-problem | archive/tools/geometry-equation/production/plans/미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1/q06-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1-q7-problem | archive/tools/geometry-equation/production/plans/미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1/q07-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1-q8-problem | archive/tools/geometry-equation/production/plans/미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1/q08-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1-q9-problem | archive/tools/geometry-equation/production/plans/미적분II_016_∞∞꼴의수열의극한의활용_고2_유형은행1/q09-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_017_∞-∞꼴의수열의극한의활용_고2_유형은행1-q1-problem | archive/tools/geometry-equation/production/plans/미적분II_017_∞-∞꼴의수열의극한의활용_고2_유형은행1/q01-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_017_∞-∞꼴의수열의극한의활용_고2_유형은행1-q3-problem | archive/tools/geometry-equation/production/plans/미적분II_017_∞-∞꼴의수열의극한의활용_고2_유형은행1/q03-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_173_함수y=eˣy=lnx의접선의방정식_고2_유형은행1-q5-problem | archive/tools/geometry-equation/production/plans/미적분II_173_함수y=eˣy=lnx의접선의방정식_고2_유형은행1/q05-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |
| 미적분II_193_함수fx=xe⁻ˣ의그래프개형_고2_유형은행1-q3-problem | archive/tools/geometry-equation/production/plans/미적분II_193_함수fx=xe⁻ˣ의그래프개형_고2_유형은행1/q03-problem.plan.json | EXAM_UID_NOT_PATH_SAFE로 measure 단계에서 plan 처리에 도달하지 못했다. | NOT_RUN | EXAM_UID_NOT_PATH_SAFE |


## Round 2 latest rerender repairs (2026-12-03)

- 대상: latest second-b040 결과에서 열린 11건. 성공/main 반영·이미 해결된 항목과 명시적으로 유지 판정된 q82-q3, q90-q10은 제외했다. 최신 원문 발문·보기·정답·해설은 origin/main `3cdb6c2d4663bc6763b27f8ee71c51eee338efa8`에서 확인했다.
- AUTHOR_GUIDE SHA-256: `1d23daf14d7333dc43c5a48b0d405d4f320499eb21c5fa3ddcef52307b794a57`; visual-svg SHA-256: `196f1cd9973eb4a9331be4eac4619993b5a7dc2da14171a8774a7288e1ee6900`.
- 공식 latest-main plan-lint SHA-256: `bd0d82ee2fba9d5b9a528cfc4344a5dadf01a71a4252a52b521237bf48d585d7`. Shallow 11/11 OK, FAIL 0, SKIP 0; full 11/11 OK, FAIL 0, SKIP 0. Full은 잠금 NotoSansKR SHA-256 `194018e6b2b293a7964f037b25c0249ce1418bc9ab3c971060a03aa57861e252`와 고정 Node/Python 의존성으로 실행했다.
- 6건은 `재렌더 대기`, 5건은 엔진 보류다. 보류 엔진 기능: 로그/지수식에서 정확한 초월좌표의 교점·수선, 정육면체 면의 내접원, 기호 k의 동등넓이 영역, 삼각함수 수평 경계의 영역 채움. 렌더·PNG/브라우저 확인, 문항 JS·엔진 변경, main 병합은 NOT_RUN. 원본 batch-040.md는 보존했다.

| 문항·역할 | 원래 실패·보류 사유 | 수정 또는 보류 근거 | shallow / full | 플랜 경로 · SHA-256 | 상태 |
| --- | --- | --- | --- | --- | --- |
| `미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1-q4-problem` | LAYOUT_INVENTORY_INCOMPLETE: four x ticks and O callout | Moved the four tick labels below the axis and moved O to the upper-left; exact log intersection Q, projection R and T still need engine support. | OK / OK | `archive/tools/geometry-equation/production/plans/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q04-problem.plan.json` · `4465a1d3f44f9012722f1b557ca300d3291c13f92898eabcc5b4d1731b79e5b1` | 보류: 엔진 |
| `미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1-q5-problem` | LAYOUT_INVENTORY_INCOMPLETE: log-domain-boundary-label | Moved the natural-log boundary label above-left; exact exponential point Q and HQ length still need engine support. | OK / OK | `archive/tools/geometry-equation/production/plans/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q05-problem.plan.json` · `097858a745471862a136db3dcc0ee79efbf9206820b28c53c97b371e8f5c6dc1` | 보류: 엔진 |
| `기하_164_두평면의교선이주어질때-두평면의이면각을_고2_유형은행1-q2-problem` | Projected N and B overlap, obscuring distinct vertices and plane BCNM | Changed the cube yaw from 40° to 32° to separate the projected vertices. | OK / OK | `archive/tools/geometry-equation/production/plans/기하_164_두평면의교선이주어질때-두평면의이면각을_고2_유형은행1/q02-problem.plan.json` · `b56cfad1ab797991dde1bb3de270e2e92a15a35a208203707f0a41bd7557f734` | 재렌더 대기 |
| `기하_168_정육면체에서정사영을이용하여이면각의크기_고2_유형은행1-q2-problem` | The required incircle of face triangle EHG is absent | Held: the required solid-face incircle is unsupported; needs SOLID_FACE_INCIRCLE engine support. | OK / OK | `archive/tools/geometry-equation/production/plans/기하_168_정육면체에서정사영을이용하여이면각의크기_고2_유형은행1/q02-problem.plan.json` · `8fe4dae0099d50af8814710e2d4a8305b27fccba3d2cdce6bec788bed8175ecd` | 보류: 엔진 |
| `미적분II_030_함수의그래프에서등비수열의극한의활용_고2_유형은행1-q1-problem` | The next vertical segment endpoints Pn+1,Qn+1 lacked names | Added P₁/Q₁ and P₂/Q₂ labels on the n=1 representative, preserving the two curve values and segment endpoints. | OK / OK | `archive/tools/geometry-equation/production/plans/미적분II_030_함수의그래프에서등비수열의극한의활용_고2_유형은행1/q01-problem.plan.json` · `8ccd7c30a3a2cc1addace59d655e12913d0170b2017fba39dcfd0a6865b8a469` | 재렌더 대기 |
| `미적분II_061_등비급수의합의활용_고2_유형은행1-q5-problem` | Problem diagram exposed derived P₁ x-coordinate 1/2 | Removed the 1/2 axis tick and replaced alt text with only the named intersection and foot; P₁’s coordinate is not stated. | OK / OK | `archive/tools/geometry-equation/production/plans/미적분II_061_등비급수의합의활용_고2_유형은행1/q05-problem.plan.json` · `7cb79e74660bf2677c243a5ceaef4b4229d1a0a1f5a03e7a51f6d7bc8a9773ae` | 재렌더 대기 |
| `미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1-q1-problem` | Mobile graph was too small to read P, H, triangle OHP and axes | Zoomed the representative frame to 0≤x≤1/2 and a square viewport around OHP; actual mobile capture remains pending. | OK / OK | `archive/tools/geometry-equation/production/plans/미적분II_117_지수로그함수와삼각함수의극한의활용_고2_유형은행1/q01-problem.plan.json` · `f4ef63fc690a8dff6841318dd15a8ff77f8d78885a4de50f263112b3931d9f83` | 재렌더 대기 |
| `미적분II_258_구분구적법_고2_유형은행1-q1-problem` | Two-rectangle drawing did not say on screen that it represents n=2 | Added a visible n=2 callout; the text still supplies the general n-partition formulas. | OK / OK | `archive/tools/geometry-equation/production/plans/미적분II_258_구분구적법_고2_유형은행1/q01-problem.plan.json` · `8697b88e6209b162682a8bc2bf552d9411472085f231865c011221ce02ed6a00` | 재렌더 대기 |
| `미적분II_258_구분구적법_고2_유형은행1-q2-problem` | Two-rectangle drawing did not say on screen that it represents n=2 | Added a visible n=2 callout; the text still supplies the general n-partition formulas. | OK / OK | `archive/tools/geometry-equation/production/plans/미적분II_258_구분구적법_고2_유형은행1/q02-problem.plan.json` · `7930f954d0a2b8e99c5ff0f0b0a582e8d0bc9b8862c61e207bdb1ba3f00fbe62` | 재렌더 대기 |
| `미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1-q3-problem` | The x=2 tick suggested a false k; equal-area regions are absent | Removed the arbitrary x=2 tick and made the caption/alt use only variable x=k. Equal-area shading without revealing k=5 needs symbolic region engine support. | OK / OK | `archive/tools/geometry-equation/production/plans/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q03-problem.plan.json` · `09742bec3ca799110573d0d1706f381e1e9bc9c0741d1f8fa7688b4c28fab14c` | 보류: 엔진 |
| `미적분II_277_역함수를직접구하지않고넓이구하기_고2_유형은행1-q1-problem` | Horizontal labels were visually swapped, required area absent, alt exposed internal wording | Gave lower/upper line labels separate placement hints and rewrote caption/alt in natural Korean. The bounded trigonometric region fill still needs engine support. | OK / OK | `archive/tools/geometry-equation/production/plans/미적분II_277_역함수를직접구하지않고넓이구하기_고2_유형은행1/q01-problem.plan.json` · `15ca52e8484bfe93d8ed2f2e3ccb6aca99b479f39e8f5a639d0a266f8b5580c0` | 보류: 엔진 |

## 운영 병합 #4314

문제 역할 preflight 및 독립 화면 검수 확인, merge `e8c6c97419a1e7abbce9fa41aa19c5b3f327fe72`. 배포 결과 별도 확인.

- `미적분II_258_구분구적법_고2_유형은행1-q1-problem`: plan SHA-256 `8697b88e6209b162682a8bc2bf552d9411472085f231865c011221ce02ed6a00`; SVG SHA-256 `cf6ccc95949994e90e859da4bbd4f67d19199dd487f88b29ce4351879e76dade`.
- `미적분II_258_구분구적법_고2_유형은행1-q2-problem`: plan SHA-256 `7930f954d0a2b8e99c5ff0f0b0a582e8d0bc9b8862c61e207bdb1ba3f00fbe62`; SVG SHA-256 `e2586e3ae808b78e7ae29c27bfb9dc9d575999d9495d892eaa82ba98d763a867`.
