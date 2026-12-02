# 37배치 지시선 및 반사 도형 라벨

- 기준 main `3bd8641eddb07faec5ec7f278679faf6762418c1`. 문제·해설의 실제 JS 및 계획을 대조하고 plan 네 개의 main·수리 브랜치 수정 전 blob이 같은지 확인했다. 공식 재렌더·학생 화면 검수는 하지 않았다.
- AP수학학원 중1 4회 q15 문제/해설: 당시 `overlay-callout-nameD` 미배치. 기존 `동생` 지시선 방향을 NE에서 NW로만 바꿨다. 두 직선의 수치·구간, 형/동생 이름과 원본 눈금은 유지했다. 실제 PNG `archive/assets/images/AP수학학원_1학기_기말_중1_모의고사_4회/q15.png` main blob `d01668762e37ef3965107c3055369c0fa01160ad` 직접 확인. 방향 변경이 실제 그림에서 적합한지는 공식 재렌더와 독립 화면 검수로 판정한다.
- 별도 자료 결함: `archive/exams/similar/middle/m1/1final/AP수학학원_1학기_기말_중1_모의고사_4회.js`의 q15 발문은 형·동생의 거리–시간 그래프이나 `solution`은 절댓값 부등식 풀이로 되어 있다. plan만으로 본문 불일치를 고칠 수 없고 JS는 변경하지 않았다. 문제/해설 모두 게시 HOLD 및 자료 담당 후속이다.
- 백발백중 도형의 이동 유사50 q01/q03 해설: `tick-x-1-label`, `U1-name`,`O1-name`,`O2-name` 라벨 공간을 위해 수학 조건과 좌표띠를 유지하며 캔버스를 720×540으로 지정했다. q01의 중심 (6,2),(3,-6), 간격 9와 q03의 중심 (6,4),(5,-6), 간격 11은 각각 현행 JS와 맞다. 초기 720×560은 좌표띠 60px을 합쳐 620px이어서 공식 shallow/full 모두 `COORDINATE_PANEL_TOO_TALL` FAIL; 720×540으로 고친 뒤 각 shallow/full OK. 라벨과 눈금 배치는 재렌더 필요.
- 최종 네 plan 공식 `plan-lint.cjs --shallow --json <각 plan>` 4 OK, `plan-lint.cjs --json <각 plan>` 4 OK. q15 실제 지시선의 충돌 여부, 두 반사 그림의 라벨 및 390/1440 화면, 접근성과 독립 검수는 NOT_RUN/HOLD이며 해결·게시 승인이 아니다.
