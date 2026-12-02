# 38배치 로그곡선 해설의 경계 라벨

- 기준 main `5c26cd8dc5cc3e28aacb2f5ec7b4b83b216c3937`, 수리 전 원격 `5105ea05cbe143627bf43d8055a1a5fecc30600e`; 대상 `비상_대수_지수함수와로그함수_익힘책_고2-q23-solution`. 현행 문항의 x=1, x=5 경계와 해설의 두 곡선 차 3을 대조했다.
- 당시 `LAYOUT_INVENTORY_INCOMPLETE:tick-x-1-label`. 같은 자리의 중복 x=1 눈금만 없애고 x=1 직선 식 라벨과 x=5 눈금·식, 두 곡선 및 주어진 경계, 해설 선분 길이는 보존한다. 학생 대체 설명의 내부 제작 표현을 수학적 관계로 바꾸었다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 엔진·linter는 최신 main 동일 코드.
- 곡선 경계 사이 영역 채움은 여전히 그려지지 않는다. 경계와 길이의 실물 판독, 정식 재렌더·독립 실물 검수 NOT_RUN/HOLD.
