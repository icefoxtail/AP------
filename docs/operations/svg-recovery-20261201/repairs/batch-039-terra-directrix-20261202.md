# 39배치 타원과 포물선의 점 이름

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 원격 `713c37202119a3880bafda3656edee867e753733`; 대상 `기하_034_타원과포물선_고2_유형은행1-q6-problem`. 현행 발문 조건을 대조했다.
- 당시 `ELLIPSE_LABEL_NO_ROOM:point-B`. B의 숫자좌표 대신 점 이름 B와 기존 직선 x=3의 라벨 및 x축 위 위치를 유지하고, conic `pointNameLeader`로 이름 귀속을 명시한다. 계산으로 얻는 다른 초점의 숫자좌표와 B의 초점 일치 설명을 학생 그림·설명에서 제거했다. x=3 및 B의 위치는 발문에서 직접 주어졌다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 최신 main과 동일 엔진·linter 코드.
- 정식 재렌더에서 x=3 라벨·B 지시선 가독성, 점의 귀속, 문제 그림 게이트 및 독립 실물 검수 NOT_RUN. 실제 해결 판정 전 HOLD 유지.
