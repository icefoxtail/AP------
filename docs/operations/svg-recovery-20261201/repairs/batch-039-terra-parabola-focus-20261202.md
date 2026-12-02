# 39배치 타원과 포물선 초점 이름

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 원격 `67dceb3706218f7133b2e5e802a27fff0667c20c`; 대상 `기하_061_포물선의접선의방정식의활용-접점이미지수_고2_유형은행1-q4-problem`. 현행 발문에 직접 주어진 F의 좌표와 PF=5는 보존했다.
- 당시 `ELLIPSE_LABEL_NO_ROOM:point-F′`. 풀이에서 계산해야 하는 초점 F′와 교점 P의 숫자 좌표는 문제 그림에서 제거하고 점 이름은 보존한다. AUTHOR_GUIDE의 conic `pointNameLeader`로 초점 F′의 이름을 연결한다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 최신 main과 동일 엔진·linter 코드.
- 정식 재렌더, 지시선·이름 배치, 문제 그림 게이트 및 독립 실물 검수 NOT_RUN. 해결 여부는 재렌더 후 판정, HOLD 유지.
