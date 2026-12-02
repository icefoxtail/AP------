# 37배치 중3 해설 그림 라벨 공간

- 기준 main `3bd8641eddb07faec5ec7f278679faf6762418c1`, 수리 전 원격 `1d0ac07aa79367282300fa32f3d3433005fde50d`. 현행 문항·해설과 각 계획 blob을 대조했다.
- 당시 `LAYOUT_INVENTORY_INCOMPLETE`: 신흥중 유사 q11 해설 lBL·sBC14, q15 해설 ce8·lAB·lBC·lCA, q16 해설 derived16-label, 왕의중 유사 q21 해설 derived_sAD·derived_sCA·derived_sCD. 각 도형·조건·주어진 값과 해설 유도값을 그대로 두고 420~460px 좌표 캔버스를 AUTHOR_GUIDE의 허용 범위 720×560으로 늘려 배치 공간을 확보한다.
- 공식 `plan-lint.cjs --shallow --json <네 plan>` 4 OK, FAIL 0, SKIP 0; `plan-lint.cjs --json <각 plan>` 개별 4 OK, FAIL 0, SKIP 0. 정식 재렌더, 값별 선분·각 귀속과 390·1440px 독립 실물 검수는 NOT_RUN/HOLD. 캔버스 확장만으로 실제 오류가 해결됐다고 확정하지 않는다.
