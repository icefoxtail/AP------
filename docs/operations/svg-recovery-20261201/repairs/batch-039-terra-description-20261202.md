# 39배치 학생용 대체 설명

기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`; 수정 전 원격 `6e5ca29e72f2d93a0b0661991f2471b2cdce6d53`. main 발문은 수식 구분자를 제외하고 기존 발문과 같고 plan blob은 기존 및 원격과 일치함을 확인. 공식 `plan-lint.cjs --shallow --json <5개 plan>` 5 OK, FAIL 0, SKIP 0 (2.9초); `plan-lint.cjs --json <5개 plan>` 5 OK, FAIL 0, SKIP 0 (6.1초), jobs 1. 실행 엔진·linter 코드는 main과 blob 동일. 재렌더·문제 게이트·독립 실물 검수 NOT_RUN, 기존 HOLD 유지.

대상: 기하_100 문제 q1·q6, 기하_118 문제 q11. 학생 설명에 섞인 내부 검수 문구를 삭제하고 내분비·수선 관계를 보존했다.
