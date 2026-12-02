# 38배치 로그함수 점근선 중복 눈금

- 기준 main `5c26cd8dc5cc3e28aacb2f5ec7b4b83b216c3937`, 수리 전 원격 `a20ea4952ea3a06ab4d5c8edc7cdff7728da06f2`; `비상_대수_지수함수와로그함수_대단원학습평가_고2-q11-problem`. 현행 발문이 점근선 x=1을 직접 준다.
- 당시 `LAYOUT_INVENTORY_INCOMPLETE:tick-x-1-label`. 같은 자리의 축 눈금 1을 없애고 기존 점근선 x=1 식 라벨, 나머지 눈금 4·3 및 해당 점과 점선을 보존한다. sourceConditions의 기호 로그 식 라벨 미지원은 해결된 것으로 보지 않는다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 엔진·linter는 최신 main 동일 코드.
- 실제 x=1 선 라벨과 (4,3) 표기, 기호 함수 라벨의 대체 가능성, 공식 재렌더·문제 게이트·독립 실물 검수 NOT_RUN/HOLD.
