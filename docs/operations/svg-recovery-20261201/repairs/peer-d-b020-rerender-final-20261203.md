# Peer D 배치 020 수리본 재렌더 결과

대상 8건: 렌더 성공 8·실패 0, 성공 중 main 반영 4·HOLD/기존 그림 유지 4. 이전 원장과 별도 후속 시도다.

- PR #4221: https://github.com/icefoxtail/AP------/pull/4221 · head 758e81ac51cd91a034cb9c13d2a75325e26f278c · merge 1d0922e7acd8ce5cd16b5d31707d9193c7201762
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 4건
- 23_연향중_2학기_중간_중3_유사-q21-solution
- 23_동산중_2학기_중간_중3_유사-q13-problem
- 23_연향중_2학기_중간_중3_유사-q9-solution
- 23_동산중_2학기_중간_중3_유사-q21-solution

## 렌더 실패 0건

## HOLD/기존 그림 유지 4건
- 23_연향중_2학기_중간_중3_유사-q14-solution — 학생 그림에 제곱근 수치가 3sqrt(2), 3sqrt(6) 문자 그대로 보이고 각 60에 도 기호가 빠져 수학 표기가 부정확하다.
- 23_동산중_2학기_중간_중3_유사-q5-problem — LANG_OR_ALT_FAIL
- 23_연향중_2학기_중간_중3_유사-q10-problem — 일차함수 그래프가 A에서 B까지만 있는 유한 선분으로 끊겨 양쪽으로 뻗는 직선이라는 필수 정보가 학생 화면에 없다.
- 23_연향중_2학기_중간_중3_유사-q9-problem — 길이 10이 BC 전체를 나타내지만 두 화면에서 D 바로 오른쪽에 놓여 부분 선분 DC의 길이처럼 읽힐 수 있다.
