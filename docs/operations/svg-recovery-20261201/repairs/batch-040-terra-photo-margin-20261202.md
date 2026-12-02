# 40배치 사진 여백 문제 그림

- 기준 main `c9d47186a2d46bf7f81b5fd3dd143e547216767d`, 수리 전 원격 `7b19512c10e8a771c8b1c9866af0105ab6c3b617`; 대상 `미적분II_202_최대최소의활용넓이_고2_유형은행1-q11-problem`. 현행 발문은 인쇄 면적 32cm²와 좌우 각 2cm, 위아래 각 1cm만 준다.
- 당시 `LAYOUT_INVENTORY_INCOMPLETE:l2,l5,l6,l7,l8`. 풀이를 유도하는 x, 32/x, x+4, 32/x+2 라벨을 문제 그림에서 제거한다. 발문에 주어진 네 여백의 치수 라벨은 유지하고 허용된 720×560 캔버스를 사용한다. 주어진 면적은 제목·대체 설명에 보존하고 내부 출처 매핑을 갱신한다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 엔진·linter와 문항 JS는 이전 검사 기준 main과 동일.
- 네 여백 치수 귀속·학생 화면 가독성, 공식 재렌더·문제 그림 게이트·독립 실물 검수 NOT_RUN/HOLD.
