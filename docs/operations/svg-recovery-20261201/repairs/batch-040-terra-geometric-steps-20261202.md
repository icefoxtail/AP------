# 40배치 등비 이동의 문제 그림

- 기준 main `5c26cd8dc5cc3e28aacb2f5ec7b4b83b216c3937`, 수리 전 원격 `20e3671f72dd918b268404bf881d2ebb162b5481`; `미적분II_064_등비급수의활용-점의좌표_고2_유형은행1-q2-problem`. 현행 발문은 시작점 (1,2), 첫 이동 3, 매번 이전 거리의 1/3과 방향 순서를 준다.
- 당시 `LAYOUT_INVENTORY_INCOMPLETE:len3`. 계산해야 하는 뒤 세 이동 길이 1·1/3·1/9의 그림 라벨과 caption 수치를 없애고 주어진 첫 이동 3과 경로를 보존한다. 제작 조건의 잘못된 1/2 또는 4/3 선택 문구와 라벨 매핑도 발문에 맞게 고쳤다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 엔진·linter는 최신 main 동일 코드.
- 문제 그림의 경로·첫 이동 귀속과 학생 화면, 공식 재렌더·문제 그림 게이트·독립 실물 검수 NOT_RUN/HOLD.
