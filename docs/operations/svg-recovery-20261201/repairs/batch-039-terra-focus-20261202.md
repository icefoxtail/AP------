# 39배치 초점 좌표 노출 플랜 수리

- 기준 main: `a34a3cecc4ff266da8fc5a7a2695599e8b365ff7`; 수리 전 브랜치: `fe9bbfb60fc2da080471ccde34af1eab11e3a8a9`.
- 대상: `기하_050_쌍곡선의정의의활용-직각삼각형사각형의넓_고2_유형은행1` 문제 q1~q7. 해당 main plan과 기존 브랜치 plan은 동일. 현행 main 발문은 수식 구분자만 기존과 다름을 각 7개 대조했다.
- q1, q3~q7: 접근성 설명의 풀이에서 얻는 초점 좌표를 초점 이름으로 교체하고 주어진 조건은 보존했다. q2: 초점 좌표와 OP, OF의 계산된 길이 6을 삭제하고 동등 관계를 설명에 보존했다.
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow --json <7개 plan>`: 7 OK, FAIL 0, SKIP 0. 공식 full `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --json <7개 plan>`: 7 OK, FAIL 0, SKIP 0. linter와 production 엔진 코드는 main과 같은 blob인 기본 루트에서 읽기만 하여 실행했다.
- 실제 렌더·문제 그림 게이트·독립 실물 검수: NOT_RUN. 기존 게시 HOLD 유지. 특히 q2의 두 선분의 같음을 화면에서 구별할 수 있는지 확인하고, q1·q3·q4의 각도 표시 및 q5·q6의 문자좌표 등 기존 capability 결손은 별도 확인한다. plan lint는 시각 합격을 뜻하지 않는다.
