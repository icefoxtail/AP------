# 37배치 두 음수 비교 수직선

- 기준 main `3bd8641eddb07faec5ec7f278679faf6762418c1`, 수리 전 원격 `7e1022ef82773c5c5f3861527c5fb955a64fb42b`. 현행 JS의 보기와 해설을 대조했다.
- 유사1 q5 해설은 -7과 -2, 유사2 q14 해설은 -8과 -3의 비교다. 당시 둘 다 `PUBLICATION_TEXT_NOT_READY`: 두 점 모두 이름과 숫자를 숨겨 그림에 읽을 값이 없었다. 두 끝점의 이름은 숨긴 채 showValue=true로 정확한 음수 값을 보이게 한다. 비교 대상·순서·계산은 그대로다.
- 공식 `plan-lint.cjs --shallow --json <두 plan>` 2 OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <두 plan>` 2 OK, FAIL 0, SKIP 0. 정식 재렌더 및 390·1440 학생 화면의 두 값·부호 독립 검수는 NOT_RUN/HOLD.
