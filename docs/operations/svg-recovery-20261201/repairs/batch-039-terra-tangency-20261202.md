# 39배치 접점 선언 수리

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 원격 `bcdf6f6e703d1de4628fe8c7336f4f2326c138cc`. 대상: `기하_072_타원의접선의방정식-기울기가주어진경우_고2_유형은행1` 문제 q5·q7. 최신 main 문제의 접선 조건과 plan이 원격과 같음을 확인했다.
- 당시 두 문항 모두 `TANGENCY_POINT_NOT_DECLARED`. AUTHOR_GUIDE의 접선 선언 계약에 따라 q5의 접점 하나, q7의 두 접점을 각 타원 위의 정확한 점으로 선언했다. 점 이름과 좌표는 표시하지 않으며, 주어진 접선·문항 조건은 그대로다.
- 공식 `plan-lint.cjs --shallow --json <두 plan>` 2 OK, FAIL 0, SKIP 0; 공식 `plan-lint.cjs --json <두 plan>` 2 OK, FAIL 0, SKIP 0. 최신 main과 동일한 엔진·linter 코드 사용.
- 정식 렌더, 문제 그림 게이트, 독립 실물 검수 NOT_RUN. 관측기가 실제 접점을 인식하는지 및 이름·좌표 비노출을 반드시 확인하고 HOLD를 유지한다.
