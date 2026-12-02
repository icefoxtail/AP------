# 37배치 해설 좌표 및 눈금 수리

- 기준 main `3bd8641eddb07faec5ec7f278679faf6762418c1`, 수정 전 원격 `9a66b9c83b6301573a9efc10501b496219aa29fd`. 계획 4개는 main과 수리 전 원격 blob이 동일함을 확인했다. 최신 main 현행 문제·해설도 확인했다. 기하 JS는 기본 체크아웃과 main blob이 달라 main blob `b39a27e8c9fbec4f5f39b9411a101683e765c385`을 직접 읽었다.
- 비상 미적분1 도함수의 활용 q05 해설 (`C-coordinates`): C(1,3)의 좌표 표시를 유지하며 중복 축 1·3을 제거하고 C 라벨 방향을 지정. A(-1,-1), B(2,11), 접선·할선 보존.
- 같은 단원 q09 해설 (`overlay-line-lower-equation`, `overlay-line-upper-equation`, `tick-y--4-label`): L(-1,-4) 좌표로 중복되는 y 눈금 -4만 제거하고 두 식을 유지. 당시 두 직선 식 미배치는 변경으로 해결됐는지 확인되지 않았으며 재렌더 후 추가 배치·엔진 판단이 필요하다.
- 비상 미적분1 미분 q12 해설 (`tick-y--5-label`, `overlay-line-zero-equation`): L(-1,-5) 좌표와 중복되는 y 눈금 -5만 제거, y=0 식과 최대값 27 보존. 당시 y=0 식 배치도 여전히 재렌더 후 확인 필요.
- 비상 기하 도형의 방정식 q4 해설 (`tick-x--1-label`, `tick-y--0.6666666667-label`): 절편 P(-1,0), Q(0,-2/3)를 점의 좌표로 직접 표시하고 중복 축 눈금만 제거. 삼각형과 직선 유지.
- 공식 `plan-lint.cjs --shallow --json <각 plan>` 4 OK, `plan-lint.cjs --json <각 plan>` 4 OK. 정식 렌더·식과 좌표의 실제 배치·390/1440 화면·독립 실물 검수는 NOT_RUN/HOLD. 일부 눈금만 조정한 두 행을 포함하여 실제 해결·게시 승인으로 집계하지 않는다.
