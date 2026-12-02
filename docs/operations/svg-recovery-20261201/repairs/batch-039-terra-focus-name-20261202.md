# 39배치 타원 초점 이름 배치

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 원격 `d447f11b7a68b793e19f795d1f1c241e22c88237`; 대상 `기하_031_타원의정의를이용한거리의합의최대최소_고2_유형은행1-q3-problem`. 발문과 타원 방정식을 대조했다.
- 당시 `ELLIPSE_LABEL_NO_ROOM:point-F`. 문제 발문에서 계산해야 하는 두 초점의 숫자 좌표를 문제 그림과 대체 설명에서 지우고 이름·관계는 보존한다. AUTHOR_GUIDE의 conic `pointNameLeader`로 F 이름을 꼭짓점에 연결하여 배치한다. 내부 제작 검수 문구도 학생 설명에서 제거했다.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 최신 main과 동일 엔진·linter 코드.
- 정식 재렌더, 지시선·이름 배치, 문제 그림 게이트 및 독립 실물 검수 NOT_RUN. 해결 여부는 재렌더 후 판정, HOLD 유지.
