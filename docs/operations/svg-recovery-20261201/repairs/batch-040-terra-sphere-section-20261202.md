# 40배치 두 구의 단면 해설 라벨

- 기준 main `b5ada617b054e20db56538fd7bbf63183af2df7c`, 수리 전 원격 `4879385abb6dc3eede0e18e8087de98f301f2dfd`; `기하_206_두구의위치관계_고2_유형은행1-q2, q3` 해설. 현행 문항·해설의 단면 원 반지름 3·2와 중심 거리 5, 두 구 중심 거리 6 및 PA=5, PB=7을 대조했다.
- 당시 각각 `LAYOUT_INVENTORY_INCOMPLETE:A-name`, `H-name`. 기본 384×320 좌표 캔버스에서 q2의 원·중심·치수와 q3의 수선발·치수가 밀집하므로 각 720×560으로 넓힌다. 점·원·길이·조건은 보존한다.
- 공식 `plan-lint.cjs --shallow --json <두 plan>` 2 OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <두 plan>` 2 OK, FAIL 0, SKIP 0. 엔진·linter는 최신 main 동일 코드.
- A/H 이름과 치수 귀속, 390px 가독성, 정식 재렌더·독립 실물 검수 NOT_RUN/HOLD.
