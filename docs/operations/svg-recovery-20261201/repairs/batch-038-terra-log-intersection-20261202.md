# 38배치 두 로그곡선의 문제 그림

- 기준 main `5c26cd8dc5cc3e28aacb2f5ec7b4b83b216c3937`, 수리 전 원격 `9d2da378c78a044bff0f79615334a79ee5ba8c60`; 대상 `비상_대수_지수함수와로그함수_중단원학습점검_고2-q12-problem`. 현행 문항의 두 함수, x=k, AB=4/3을 대조했다.
- 당시 `LAYOUT_INVENTORY_INCOMPLETE:tick-x-1-label`. 계산으로 얻는 두 로그곡선 교점 x=1의 숫자 눈금과 학생 제목·대체 설명의 (1,0)을 제거한다. 두 곡선, x=k, A·B와 주어진 길이 4/3은 보존하고 내부 제작 문구는 학생 설명에서 제거했다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 엔진·linter는 최신 main 동일 코드.
- x=k와 AB 라벨의 귀속·가독성, 정식 재렌더·문제 그림 게이트·독립 실물 검수 NOT_RUN/HOLD.
