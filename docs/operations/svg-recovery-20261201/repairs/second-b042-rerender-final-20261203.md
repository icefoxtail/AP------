# 2차 배치 042 수리본 재렌더 결과

대상 20건: 렌더 성공 18·실패 2, 성공 중 main 반영 14·HOLD 4. 첫 17묶음과 구분되는 새로운 수리 revision이다.

- PR #4238: https://github.com/icefoxtail/AP------/pull/4238 · head 09d19fcd37768fde0b2644f5e48c8c2e9da51771 · merge a0249d65a0a390b62ea928879ef2e2dd6d8da569
- source pin: 04e0e45ba32d927f50f23114456357dc18b61903
- repair pin: d85b6d22efb01a99360a3cbf0b3ac4faffef14ea
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 다른 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 14건
- 25_왕운중_2학기_중간_중2_유사-q8-solution
- 24_팔마고_1학기_기말_고2_수학I_유사-q12-solution
- 24_금당중_1학기_기말_중2_유사-q13-solution
- 24_금당중_1학기_기말_중2_유사-q16-solution
- 24_금당중_1학기_기말_중2_유사-q17-solution
- 24_금당중_1학기_기말_중2_유사-q21-solution
- 24_삼산중_1학기_기말_중2_유사-q19-solution
- 25_연향중_2학기_중간_중2_유사-q21-solution
- 25_연향중_2학기_중간_중2_유사-q6-problem
- 24_연향중_1학기_기말_중2_유사-q22-solution
- 24_승평중_1학기_기말_중2_유사-q20-solution
- 25_연향중_2학기_중간_중2_유사-q12-solution
- 25_연향중_2학기_중간_중2_유사-q14-solution
- 25_왕운중_2학기_중간_중2_유사-q16-solution

## 렌더 실패 2건
- 25_삼산중_2학기_중간_중2_유사-q22-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["dAO-label"],"suppressed":[]}}}
- 25_연향중_2학기_중간_중2_유사-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["O-name"],"suppressed":[]}}

## HOLD 4건
- 25_왕운중_2학기_중간_중2_유사-q21-solution — 정사각형 대각선의 교점은 발문에서 O′인데 그림과 패널 설명은 O로 표기한다. 두 개의 별도 도형에 같은 O를 부여하므로 EO′=7과의 대응을 정확히 고쳐야 한다.
- 25_왕운중_2학기_중간_중2_유사-q24-solution — LANG_OR_ALT_FAIL
- 24_연향중_1학기_기말_중2_유사-q23-solution — LANG_OR_ALT_FAIL
- 24_승평중_1학기_기말_중2_유사-q22-solution — 실물 그림의 교점 A와 오른쪽 x절편 C에 이름이 없는데 발문과 캡션 및 대체 텍스트는 삼각형 ABC로 지칭하므로 각 점의 대응이 분명하지 않다. 두 화면에서 필요한 라벨을 표시해야 한다.
