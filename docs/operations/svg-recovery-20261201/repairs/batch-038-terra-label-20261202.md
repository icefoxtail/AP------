# 38배치 포물선 꼭짓점 라벨

- 기준 main `b20775f9797e32be4e0d4b9fe2cc7cf93228ebe5`, 수리 전 원격 `c1ece33d951345e5ab225ed67ba6750997af62ad`; 대상 `기하_013_두포물선이이루는선분의길이_고2_유형은행1-q5-problem`. 현행 문항의 A·B 위치 및 AB=3 조건과 plan 확인.
- 당시 `ELLIPSE_FIGURE_RENDERED_LAYOUT_FAIL/TEXT_CLIPPED:label-point-A`. AUTHOR_GUIDE의 conic `pointNameLeader` 계약에 따라 A의 이름과 꼭짓점을 연결하는 지시선을 지정해 잘림 회피를 시도한다. A와 다른 모든 조건·표시는 유지.
- 공식 `plan-lint.cjs --shallow --json <plan>` OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <plan>` OK, FAIL 0, SKIP 0. 엔진·linter는 main과 동일 코드.
- 공식 재렌더, 지시선 교차·잘림 확인, 문제 그림 게이트 및 독립 실물 검수 NOT_RUN. 실제 해결은 재렌더 후 판정하며 HOLD 유지.
