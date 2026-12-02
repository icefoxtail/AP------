# Peer E 재렌더 확정 실패·보류 인계 (운영 반영 완료)

총 46건 중 렌더 실패 27, 학생 검수 HOLD/기존 그림 유지 9, EXEMPT 2, 독립 검수 PASS 후 main 반영 8.

- source pin f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin d02f250777994b0264984ee398032ad914662de1
- PR #4223·#4224는 각각 merge ba2c5267·e6b0b87e로 main 반영 및 readback 확인, CI·학생 배포 NOT_RUN.

## 렌더 실패 27건
- 23_풍덕중_2학기_중간_중3_유사-q14-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["l400"],"suppressed":[]}}
- 23_풍덕중_2학기_중간_중3_유사-q14-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["l400"],"suppressed":[]}}
- 21_금당고_1학기_기말_고2_수학I_유사-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairBName"],"suppressed":[]}}
- 21_금당중_2학기_중간_중3_수학-q7-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairCName"],"suppressed":[]}}
- 21_매산여고_1학기_중간_고1_유사-q13-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["required-point-2-coordinate-panel"],"suppressed":[]}}
- 21_순천고_1학기_중간_고2_수학I_유사-q4-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x--1-label","tick-x-1-label"],"suppressed":[]}}
- 21_신흥중_2학기_중간_중3_수학-q6-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["B-name","repairAName"],"suppressed":[]}}
- 21_신흥중_2학기_중간_중3_수학-q6-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["length1-label","length3-label","B-name","repairAName"],"suppressed":[]}}
- 21_연향중_2학기_중간_중3_수학-q2-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["B-name","repairAName"],"suppressed":[]}}
- 21_연향중_2학기_중간_중3_수학-q2-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["length1-label","B-name","repairAName"],"suppressed":[]}}
- 21_연향중_2학기_중간_중3_수학-q6-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["B-name","repairAName"],"suppressed":[]}}
- 21_연향중_2학기_중간_중3_수학-q6-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["length1-label","length3-label","B-name","repairAName"],"suppressed":[]}}
- 21_팔마중_2학기_중간_중2_수학-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairOName"],"suppressed":[]}}
- 21_팔마중_2학기_중간_중2_수학-q22-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["ratioAIB-label","repairIName"],"suppressed":[]}}
- 21_팔마중_2학기_중간_중2_수학-q24-solution — capture / TARGET_HORIZONTAL_OVERFLOW: {"status":"ARCHIVE_PHONE_DISPLAY_FAIL:TARGET_HORIZONTAL_OVERFLOW","detail":{"status":"FAIL","viewport":{"width":390,"height":844},"imageRect":{"x":42.28125,"y":7102.859375,"width":305.421875,"height":233.3125},"displayScale":0.4241970486111111,"outsideScreenPx":0,"reasons":["TARGET_HORIZONTAL_OVERFLOW"],"errors":["TARGET_HORIZONTAL_OVERFLOW:va-28613825208723e63b33cd2510818b5f53f965aa4cc14bc2472608abc3642497"]}}
- 21_팔마중_2학기_중간_중3_수학-q6-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["angle0-label","length2-label","B-name","D-name"],"suppressed":[]}}
- 21_팔마중_2학기_중간_중3_수학-q6-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["angle0-label","length2-label","B-name","D-name"],"suppressed":[]}}
- 21_풍덕중_2학기_중간_중2_수학-q15-solution — compose / TEXT_LABEL_TOO_FAR: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["TEXT_LABEL_TOO_FAR:repairAName","DIMENSION_CROSSES_STROKE:AC:AD-line","DIMENSION_CROSSES_STROKE:AC:AD-arrow-from","DIMENSION_CROSSES_STROKE:AC:AD-arrow-to","DIMENSION_CROSSES_STROKE:AD:AC-line","DIMENSION_CROSSES_STROKE:AD:AC-arrow-from"]}}
- 21_풍덕중_2학기_중간_중2_수학-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairGpName"],"suppressed":[]}}
- 21_풍덕중_2학기_중간_중2_수학-q24-solution — compose / TEXT_LABEL_TOO_FAR: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["TEXT_LABEL_TOO_FAR:repairAName"]}}
- 21_풍덕중_2학기_중간_중3_수학-q11-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["lbl1-label","repairBName"],"suppressed":[]}}
- 21_향림중_2학기_중간_중2_수학-q18-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairBName"],"suppressed":[]}}
- 21_향림중_2학기_중간_중3_수학-q3-solution — compose / OVERLAY_NAME_LABEL_AMBIGUOUS_OWNER: {"status":"STATIC_GRAPH_AUDIT_FAIL","detail":{"errors":["OVERLAY_NAME_LABEL_AMBIGUOUS_OWNER:overlay-name-length"]}}
- 21_향림중_2학기_중간_중3_수학-q14-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["a0-label","a1-label"],"suppressed":[]}}
- 21_풍덕중_1학기_중간_중2_유사-q13-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairDName"],"suppressed":[]}}
- 21_풍덕중_1학기_중간_중2_유사-q20-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["repairDName","repairEName","repairFName"],"suppressed":[]}}
- 21_풍덕중_1학기_중간_중2_유사-q24-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["ic-label","repairOName"],"suppressed":[]}}

## 학생 검수 HOLD/기존 그림 유지 9건
- 22_풍덕중_2학기_기말_중3_기출-q25-problem — 기존 q25.png에는 산점도뿐 아니라 (1) 과학이 수학보다 높은 비율과 (2) 상관관계를 묻는 두 문항이 포함된다. 새 산점도로 교체하면 두 하위 발문이 사라진다.
- 21_매산고_1학기_중간_고1_유사-q20-solution-k11 — A와 C의 교점 이름이 실제 그래프에 없어 현행 발문과 연결하기 어렵고 기존 해설 SVG 교체 필요성도 확인되지 않았다.
- 21_신흥중_2학기_기말_중3_기출-q19-problem — 현행 q19.png 산점도는 문제에 필요한 기존 자료이며 새 그림으로 교체해야 할 결함이 확인되지 않았다.
- 21_신흥중_2학기_기말_중3_기출-q20-problem — 현행 q19.png를 19번과 공유하는 기존 산점도로 사용하며 새 그림으로 교체해야 할 결함이 확인되지 않았다.
- 21_신흥중_2학기_중간_중3_수학-q9-solution — 해설 도형은 고도각 관계와 일치하나 두 학생 캡처에서 기존 문제 이미지가 로드 실패하여 전체 화면 검수 보류한다. 임시 runtime에서 해당 PNG 미존재를 확인했으며 운영 원본 누락으로 단정하지 않는다.
- 21_제일고_1학기_중간_고2_수학I_유사-q20-problem — 발문에서 각 교점을 A B C로 정의하고 보기에서 좌표를 사용하지만 새 그림은 세 교점의 이름이나 위치를 전혀 표시하지 않는다.
- 21_제일고_1학기_중간_고2_수학I_유사-q20-solution — 교점 A, B, C를 풀이와 캡션에서 비교하지만 그래프에는 해당 교점 이름과 점 표식이 없어 연결하기 어렵다.
- 21_향림중_2학기_중간_중3_수학-q3-problem — 현행 question HTML이 기존 q03.png를 삽입하며 그 자산은 이 런타임에서 확인되지 않아 교체 필요성이나 정보 동등성을 입증하지 못했다.
- 21_향림중_2학기_중간_중3_수학-q14-problem — 현행 question HTML이 기존 q14.png를 삽입하며 그 자산은 이 런타임에서 확인되지 않아 교체 필요성이나 정보 동등성을 입증하지 못했다.

## EXEMPT 2건
- 21_팔마고_1학기_중간_고1_유사-q11-problem
- 21_효천고_1학기_중간_고1_유사-q14-problem
