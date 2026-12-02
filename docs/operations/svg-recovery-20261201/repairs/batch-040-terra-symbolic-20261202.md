# 40배치 변수 수직선

기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`; 수정 전 원격 `6e5ca29e72f2d93a0b0661991f2471b2cdce6d53`. main 발문은 수식 구분자를 제외하고 기존 발문과 같고 plan blob은 기존 및 원격과 일치함을 확인. 공식 `plan-lint.cjs --shallow --json <5개 plan>` 5 OK, FAIL 0, SKIP 0 (2.9초); `plan-lint.cjs --json <5개 plan>` 5 OK, FAIL 0, SKIP 0 (6.1초), jobs 1. 실행 엔진·linter 코드는 main과 blob 동일. 재렌더·문제 게이트·독립 실물 검수 NOT_RUN, 기존 HOLD 유지.

대상: 미적분II_082 문제 q3, 미적분II_090 문제 q10. 수직선은 `label`에 각각 x=t, x=a를 표시하고 계약상 labelValues로 예시 좌표를 검증한다. 거짓 고정값처럼 보이는 x=1 눈금과 대체 설명의 예시 수치를 제거했다. 실제 390·1440 화면의 표기와 점 귀속은 재렌더 후 독립 확인한다.

미적분II_273 문제 q4는 곡선과 직선 사이 A·B 영역 표시가 미구현이고 기존 대표 그래프가 A=B를 보장하지 않아 엔진 후속 HOLD; 임의 plan 변경 없음.
