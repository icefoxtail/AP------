# Peer H 배치 031 수리본 재렌더 결과

대상 26건: 렌더 성공 14·실패 12, 성공 중 main 반영 8·HOLD/기존 그림 유지 6. 이전 원장과 별도 후속 시도다.

- 최초 입력 정규화 누락으로 발생한 INPUT_ROW_MISSING은 수정 후 언어 게이트를 다시 실행했으며 실제 언어 HOLD로 집계하지 않는다.
- PR #4229: https://github.com/icefoxtail/AP------/pull/4229 · head c6c88bd1a733b53ffc7778d5edecb3031a060048 · merge 3160fbedec592207a4f80b20acd1e4002ba88ef4
- source pin: f9eea9817291d94ca1b94c0b359cea820380e0ad
- repair pin: d02f250777994b0264984ee398032ad914662de1
- main 반영 건은 1440·390 독립 검수, 문제 gate PASS_CONDITIONAL 및 main readback 확인. 기존 legacy·반대 역할 보존. CI·학생 배포 NOT_RUN.

## main 반영 8건
- 19_금당고_1학기_중간_고2_수학I_유사-q11-solution
- 19_매산고_1학기_중간_고2_수학I_유사-q3-solution
- 19_매산여고_1학기_중간_고2_수학I_유사-q18-solution
- 19_순천여고_1학기_중간_고2_수학I_유사-q19-solution
- 19_신흥중_2학기_기말_중2_유사-q6-solution
- 19_강남여고_1학기_중간_고2_수학I_유사-q26-problem
- 19_가산중_1학기_기말_중3_유사-q14-solution
- 19_연향중_2학기_중간_중2_유사-q18-problem

## 렌더 실패 12건
- 19_동산중_2학기_중간_중2_수학-q15-problem — compose / DIMENSION_LABEL_AMBIGUOUS_OWNER: {"status":"PLANE_MARKS_AUDIT_FAIL","detail":{"errors":["DIMENSION_LABEL_AMBIGUOUS_OWNER:dim1:dim0"]}}
- 19_동산중_2학기_중간_중2_수학-q23-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["ang0_1-label"],"suppressed":[]}}
- 19_신흥중_2학기_중간_중2_수학-q10-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["D-name"],"suppressed":[]}}
- 19_신흥중_2학기_중간_중2_수학-q10-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["D-name"],"suppressed":[]}}
- 19_신흥중_2학기_중간_중2_수학-q20-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["E-name"],"suppressed":[]}}
- 19_신흥중_2학기_중간_중2_수학-q23-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["D-name","l0"],"suppressed":[]}}
- 19_연향중_2학기_중간_중2_수학-q19-problem — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["parallel-name-2"],"suppressed":[]}}
- 19_연향중_2학기_중간_중2_수학-q19-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["parallel-name-2"],"suppressed":[]}}
- 19_연향중_2학기_중간_중2_수학-q6-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["I-name"],"suppressed":[]}}
- 19_연향중_2학기_중간_중2_수학-q7-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["a3-label"],"suppressed":[]}}
- 19_매산고_1학기_중간_고2_수학I_유사-q19-solution — compose / LAYOUT_INVENTORY_INCOMPLETE: {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x-2-label"],"suppressed":[]}}
- 19_연향중_2학기_기말_중2_유사-q21-solution — compose / NL_POINT_VALUE_SHOWN: {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"NUMBER_LINE_STATIC_AUDIT_FAIL","detail":{"errors":["NL_POINT_VALUE_SHOWN:G"]}}}

## HOLD/기존 그림 유지 6건
- 19_동산중_2학기_중간_중2_수학-q25-problem — 현행 원본 question HTML에 s04.png가 삽입되어 있으나 런타임에 원본이 없어 기존 그림의 교체 필요성·정보 동등성을 확인할 수 없다.
- 19_신흥중_2학기_중간_중2_수학-q5-problem — 현행 원본 question HTML과 image 필드가 기존 q05.png를 가리킨다. 직접 확인한 기존 외심 그림이 읽혀 새 그림으로 교체해야 할 결함이 없다.
- 19_강남여고_1학기_중간_고2_수학I_유사-q7-solution — g가 거의 수평인 짧은 선으로만 표시되고 y=4 점근선도 표시되지 않아 두 지수함수의 평행이동 관계를 읽기 어렵다.
- 19_매산여고_1학기_중간_고2_수학I_유사-q6-solution — 다섯 점과 곡선을 A–E, f–k로만 표시하고 원문 다섯 보기의 좌표·번호와 대응을 보여 주지 않아 비교 목적을 확인하기 어렵다.
- 19_동산중_1학기_기말_중3_유사-q19-solution — 두 폭에서 기존 해설의 보기별 풀이가 여러 칸으로 심하게 깨져 읽기 어려워 학생 해설 전체를 보류한다.
- 19_동산중_1학기_기말_중3_유사-q21-problem — alt와 현행 정답은 제2사분면 꼭짓점의 아래로 열린 포물선인데 실제 그림은 y=(x−1)²−2로 제4사분면 꼭짓점의 위로 열린 포물선을 보여 답과 정반대이다.
