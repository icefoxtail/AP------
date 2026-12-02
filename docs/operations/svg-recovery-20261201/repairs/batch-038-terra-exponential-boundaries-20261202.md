# 38배치 두 수평 경계의 중복 눈금

- 기준 main `5c26cd8dc5cc3e28aacb2f5ec7b4b83b216c3937`, 수리 전 원격 `01fa7d2a209d4d7a84aedf4e4cd1e6652b155799`; 대상 `비상_대수_지수함수와로그함수_대단원학습평가_고2-q08` 문제와 해설. 현행 문항과 해설에서 y=1, y=4 두 경계 및 해설의 수평 거리 2를 확인했다.
- 당시 두 역할 모두 `LAYOUT_INVENTORY_INCOMPLETE:tick-y-1-label,tick-y-4-label`. 중복 축 눈금을 제거하되 두 수평선의 기존 y=1·y=4 식 라벨은 유지하고 문제 대체 설명의 내부 제작 문구를 수학적 설명으로 바꿨다. 두 곡선 및 해설의 길이·값은 유지한다.
- 공식 `plan-lint.cjs --shallow --json <두 plan>` 2 OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <두 plan>` 2 OK, FAIL 0, SKIP 0. 엔진·linter는 최신 main 동일 코드.
- 두 곡선과 수평선이 둘러싼 곡선 영역 채움은 기존 `HORIZONTAL_CLIPPED_EXPONENTIAL_REGION_FILL` 엔진 후속이다. 정식 재렌더·경계 라벨·영역의 학생 판독·문제 게이트·독립 실물 검수 NOT_RUN/HOLD.
