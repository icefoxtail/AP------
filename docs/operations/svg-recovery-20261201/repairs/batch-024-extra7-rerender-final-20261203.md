# 배치 024 추가 7건 수리본 재렌더 결과

추가 대상 7건: main 반영 1건, 렌더 실패 6건. 앞선 19건과 합치면 26건 중 렌더 성공 10건·실패 16건이며, 성공 중 main 반영 6건이다. 기존 19건의 나머지 실물 HOLD 2·ref 영향 HOLD 1·기존 그림 유지 1은 앞선 장부를 따른다.

- PR #4195: https://github.com/icefoxtail/AP------/pull/4195
- head: 325a1696abc733c366be74119f31d23294c1e702
- merge: 8e4d5ed8467fbd23e4e214576ea9649c46551059
- source pin: 3f781e95fcf472e5d2336e501e79e27fb6eb9aae
- repair pin: ca81c4644667686977929a13c747ab7456a46f05
- 학생 1440·390 독립 검수와 3경로 main readback 확인. 기존 문제 s02.png 보존. CI·학생 배포 NOT_RUN.

## main 반영 1건
- 21_왕운중_2학기_중간_중2_수학-q22-solution

## 렌더 실패 6건
- 21_왕운중_2학기_중간_중2_수학-q15-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairCName","repairFName"],"suppressed":[]}}
- 21_왕운중_2학기_중간_중2_수학-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["CEdistance-label","ratioDFtoFC"],"suppressed":[]}}
- 21_왕운중_2학기_중간_중2_수학-q21-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairOName"],"suppressed":[]}}
- 21_왕운중_2학기_중간_중2_수학-q24-solution — compose / DIMENSION_CROSSES_STROKE: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_CROSSES_STROKE:derivedBC12:circumcircle","DIMENSION_CROSSES_STROKE:diameterAC13:circumcircle","DIMENSION_CROSSES_STROKE:diameterAC13:outerR13half-tick-from","DIMENSION_CROSSES_STROKE:innerR2:incircle","DIMENSION_CROSSES_STROKE:outerR13half:circumcircle"]}}
- 21_이수중_2학기_중간_중2_수학-q16-solution — compose / DIMENSION_CROSSES_STROKE: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_CROSSES_STROKE:AC8:sCD","DIMENSION_CROSSES_STROKE:AC8:sDA","DIMENSION_CROSSES_STROKE:AC8:sOD","DIMENSION_CROSSES_STROKE:AC8:BD12-line","DIMENSION_CROSSES_STROKE:BD12:sBC","DIMENSION_CROSSES_STROKE:BD12:sCD","DIMENSION_CROSSES_STROKE:BD12:sOC","DIMENSION_CROSSES_STROKE:BD12:AC8-line"]}}
- 21_이수중_2학기_중간_중2_수학-q19-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairOName"],"suppressed":[]}}
