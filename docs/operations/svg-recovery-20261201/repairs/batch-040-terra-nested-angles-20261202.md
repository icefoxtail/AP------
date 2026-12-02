# 40배치 두 중첩 각의 라벨

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 원격 `a3da265ec3f401f0e503d02f98fe28771f4bbe7d`; 대상 `미적분II_093_삼각함수의덧셈정리2_고2_유형은행1-q13-problem`.
- 당시 `ANGLE_LABEL_TOO_FAR:a,b`. 현행 발문에서 a=∠GBC가 b=∠DBC를 포함하는 관계를 확인해 바깥 각 a에 `over:["b"]`를 선언한다. a,b는 각 이름이므로 두 라벨은 `MATH`로 지정해 불필요한 도 단위를 막고 네 정사각형과 두 반직선을 유지한다.
- 공식 shallow/full plan-lint 각각 OK, FAIL 0, SKIP 0. 실제 각 호·라벨 소속과 휴대 화면, 문제 게이트 및 독립 실물 검수 NOT_RUN, HOLD 유지.

- 후속: 문제에서 유도되는 G의 수치 좌표와 너비를 학생 제목·대체 설명에서 삭제하고 주어진 높이·도형 관계를 보존했다. 최종 plan 기준 공식 shallow/full 각각 OK, FAIL 0, SKIP 0. 실제 렌더·독립 검수 NOT_RUN.
