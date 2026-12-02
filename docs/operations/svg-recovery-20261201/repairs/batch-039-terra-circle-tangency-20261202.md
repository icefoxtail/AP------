# 39배치 원 접점 선언 수리

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 원격 `ccec15797085b4ccddb17124fb8dfb2850eaac6e`. `기하_054_쌍곡선과원의활용_고2_유형은행1` 문제 q6·q7의 현행 발문과 plan 확인.
- 당시 `TANGENCY_POINT_NOT_DECLARED`: q6은 원 중심에서 두 숨은 접선에 내린 수선의 발을, q7은 F에서 원에 그은 접점 중 왼쪽 점을 이름 비노출로 선언. q7 대체 설명에는 문제에서 주어지지 않은 초점 좌표를 지우고 초점 이름만 남겼다. 수선발·접점이 해당 원과 직선에 있는지 정식 관측기로 재검해야 한다.
- 공식 `plan-lint.cjs --shallow --json <두 plan>` 2 OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <두 plan>` 2 OK, FAIL 0, SKIP 0. 최신 main과 동일한 엔진·linter 코드 사용.
- 정식 렌더, 접선 관측, 학생 문제 게이트 및 독립 실물 검수 NOT_RUN. 기존 HOLD 유지.
