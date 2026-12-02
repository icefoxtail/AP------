# 40배치 라디안 각의 표기

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 원격 `ca5cb0ae1d2331624a135a0460d737d12e6c5b64`; 대상 `미적분II_116_사인법칙과코사인법칙의도형에의활용_고2_유형은행1` 문제 q5·q8·q10. 발문은 θ→0의 극한으로 각 θ, 2θ를 사용한다.
- 세 plan의 θ 또는 2θ 각 라벨을 `labelKind:MATH`로 지정하여 도 기호가 덧붙지 않도록 한다. q8의 기존 3π/4 수식 라벨과 각·점·조건을 보존한다. 당시 라벨 공간 부족은 라벨 교정만으로 해결됐다고 확정하지 않는다.
- 공식 `plan-lint.cjs --shallow --json <세 plan>` 3 OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <세 plan>` 3 OK, FAIL 0, SKIP 0. 엔진·linter는 최신 main 동일 코드.
- 라벨 배치·가독성·점 귀속, 공식 렌더·문제 그림 게이트·독립 실물 검수 NOT_RUN/HOLD.
