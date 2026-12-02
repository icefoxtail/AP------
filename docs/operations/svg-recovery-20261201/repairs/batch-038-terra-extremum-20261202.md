# 38배치 적분 함수의 극대점 좌표

- 기준 main `5c26cd8dc5cc3e28aacb2f5ec7b4b83b216c3937`, 수리 전 원격 `01d620fe1ea54f606655f667276a086b12178db9`; 대상 `비상_미적분1_적분_익힘책_고2-q06-solution`. 원문 적분함수와 f(1/2)=5/24, f(1)=1/6을 대조했다.
- 당시 `LAYOUT_INVENTORY_INCOMPLETE:H-coordinates`. 기존 곡선 위 극대점 H를 같은 위치의 requiredPoints로 옮기고 정확한 1/2, 5/24를 exactCoordinates로 보존한다. AUTHOR_GUIDE 계약의 coordinateLeader로 H 좌표를 점에 연결하며 극소점 L 및 그래프 조건은 유지한다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 엔진·linter는 최신 main 동일 코드.
- 공식 재렌더·정확 좌표 및 지시선 귀속·독립 실물 검수 NOT_RUN/HOLD.
