# 38배치 평행사변형 점 이름 공간

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 원격 `701eecb38de9d819cc05414969d090f0d6757596`; 대상 `비상_대수_삼각함수_익힘책_고2-q18-solution`. 현행 발문의 두 길이와 120도, 해설 넓이를 대조했다.
- 당시 `LAYOUT_INVENTORY_INCOMPLETE:B-name`. 기본 384×320 좌표 캔버스에서 B 이름·각·두 치수선이 모이는 계획이므로 AUTHOR_GUIDE 허용 크기 안의 720×560을 지정한다. 기하, 이름·치수·각·해설 값은 그대로다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 엔진·linter는 최신 main 동일 코드.
- B 이름 배치와 390px 가독성, 공식 렌더 및 독립 실물 검수 NOT_RUN. 실제 해결 여부 확인 전 HOLD 유지.
