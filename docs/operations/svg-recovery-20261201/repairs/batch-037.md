# SVG 37배치 플랜 수리·lint 기록

## 기준 및 검사

- 기준 main SHA: `8647ddce0e8ba4726ece34c8e2027639cde51de7`.
- 수리 확인 시 원격 codex/svg-recovery-handoff: `7ffc55372da309ac7e15f797c94fe05ff83a3e32`. 기존 42개 plan 수정은 앞선 작업자가 올린 것이며, 이 실행은 경쟁 수정본을 덮지 않았다.
- 렌더 기준: `652a0279256cff2a2283e2f76a7a12413f704e06`. 원문 목록은 실패 52건과 보류 7건, 총 59개 행이다. 원문 서두의 성공 8건·main 반영 1건에는 별도 문항 키가 없어 이 표의 계획 대상에서 제외했다.
- 현행 JS와 현재 plan, 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 관련 계약을 기존 배치별 기록과 대조했다. 공식 검사기는 최신 main의 `archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs` (`8647ddce0e8ba4726ece34c8e2027639cde51de7`)다.
- 수정 플랜 42개 shallow: 42/42 `OK`, FAIL 0, SKIP 0, 종료코드 0. Full: 42/42 `OK`, FAIL 0, SKIP 0, 종료코드 0. 엔진은 최신 main으로 고정했다. 현재 main과 같은 10개 플랜은 main 트리에서, 원격 수리본만 있는 32개는 handoff 트리의 실제 plan 파일에서 읽어 검사했다.
- 준비 중 main이 57bc84d→f3e9aef→333380f→8647ddc로 전진해 lint worktree를 매번 fast-forward 갱신했다. 세 후속 변경 묶음의 경로는 batch37 대상 plan/문항과 AUTHOR_GUIDE 바깥이었다. 앞선 SHA의 결과는 폐기하고 최종 main 8647ddc에서 shallow/full을 다시 실행했다.
- 렌더 후속 `batch-037-rerender-final-20261203.md`: 10건 main 반영, 28건 재렌더 실패, 3건 렌더 후 실물 HOLD. 수정 플랜 중 `비상_공통수학2_함수와그래프_대단원학습평가_고1-q05-solution-composition`은 해당 결과표에 없어 재렌더 결과를 확인하지 못했다. 이 lint는 렌더·화면 PASS가 아니다.
- 28개 재렌더 실패의 새 보고서에는 코드만 있고 `LAYOUT_INVENTORY_INCOMPLETE`의 unresolved id 등 상세 진단은 없다. 현 증거만으로 새 엔진 기능을 특정하지 않고, 상세 render diagnostic/기존 수리 담당의 후속 검토를 보류 사유로 남긴다.
- Chromium/PNG/문제 게이트, 시험지 JS 연결, main 병합: NOT_RUN (렌더 담당 범위).

## 이미 올라온 42개 플랜

| 문항 키 | plan 경로 | 기존 수정 요약 | shallow/full | 남은 상태 또는 사유 |
| --- | --- | --- | --- | --- |
| `15_신흥중_2학기_기말_중3_유사-q11-solution` | `archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_유사/q11-solution.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `15_신흥중_2학기_기말_중3_유사-q15-solution` | `archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_유사/q15-solution.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `15_신흥중_2학기_기말_중3_유사-q16-solution` | `archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_유사/q16-solution.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `15_왕의중_2학기_기말_중3_유사-q3-problem` | `archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q03-problem.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `15_왕의중_2학기_기말_중3_유사-q25-problem` | `archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q25-problem.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `15_왕의중_2학기_기말_중3_유사-q3-solution` | `archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q03-solution.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `15_왕의중_2학기_기말_중3_유사-q21-solution` | `archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q21-solution.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `15_왕의중_2학기_기말_중3_유사-q25-solution` | `archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q25-solution.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `AP수학학원_1학기_기말_중1_기말고사-q19-problem` | `archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_기말고사/q19-problem.plan.json` | 문구 노출만 조정; 눈금·축 오류 미수정, 원본 대조 및 재렌더 필요 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `AP수학학원_1학기_기말_중1_기말고사-q23-solution` | `archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_기말고사/q23-solution.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |
| `AP수학학원_1학기_기말_중1_모의고사_1회-q24-solution` | `archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_모의고사_1회/q24-solution.plan.json` | 캔버스 변경, 재렌더 대기; 현행 JS 해설 별도 수리 필요 (현 plan: handoff) | OK / OK | 재렌더 실패: spec / COORDINATE_PANEL_TOO_TALL. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `AP수학학원_1학기_기말_중1_모의고사_4회-q15-problem` | `archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_모의고사_4회/q15-problem.plan.json` | 지시선 방향 변경, 재렌더 대기; 현행 JS 해설 별도 수리 필요 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `AP수학학원_1학기_기말_중1_모의고사_4회-q15-solution` | `archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_모의고사_4회/q15-solution.plan.json` | 지시선 방향 변경, 재렌더 대기; 현행 JS 해설 별도 수리 필요 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `AP수학학원_1학기_기말_중1_모의고사_5회-q15-problem` | `archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_모의고사_5회/q15-problem.plan.json` | 문구 노출만 조정; 눈금·축 오류 미수정, 원본 대조 및 재렌더 필요; 현행 JS 해설 별도 수리 필요 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `1학기_중간평가_중1_단원평가유사1-q5-solution` | `archive/tools/geometry-equation/production/plans/1학기_중간평가_중1_단원평가유사1/q05-solution.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |
| `1학기_중간평가_중1_단원평가유사2-q14-solution` | `archive/tools/geometry-equation/production/plans/1학기_중간평가_중1_단원평가유사2/q14-solution.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |
| `동아_공통수학1_나머지정리와인수분해_중단원연습_고1-q12-problem` | `archive/tools/geometry-equation/production/plans/동아_공통수학1_나머지정리와인수분해_중단원연습_고1/q12-problem.plan.json` | 캔버스 변경, 필수 칸·다항식 유지, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q1-solution` | `archive/tools/geometry-equation/production/plans/동아_공통수학1_이차방정식과이차함수_중단원연습_고1/q01-solution.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / COMPOSITE_CAPTION_TOO_LARGE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q2-solution` | `archive/tools/geometry-equation/production/plans/동아_공통수학1_이차방정식과이차함수_중단원연습_고1/q02-solution.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: handoff) | OK / OK | 렌더 후 실물 HOLD: 세 그래프가 해설 폭에 비해 너무 작아 1440과 390 화면 모두 각 식과 좌표 및 교점 관계를 읽기 어렵다. |
| `미래엔_공통수학1_복소수와이차방정식_중단원마무리_고1-q4-solution` | `archive/tools/geometry-equation/production/plans/미래엔_공통수학1_복소수와이차방정식_중단원마무리_고1/q04-solution.plan.json` | 자동 눈금 조정, 3패널 512×1032 및 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / COMPOSITE_CAPTION_TOO_LARGE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q1-solution` | `archive/tools/geometry-equation/production/plans/미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1/q01-solution.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / COMPOSITE_CAPTION_TOO_LARGE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q3-solution` | `archive/tools/geometry-equation/production/plans/미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1/q03-solution.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / COMPOSITE_CAPTION_TOO_LARGE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `미래엔_공통수학2_도형의방정식_대단원마무리_고1-q5-solution` | `archive/tools/geometry-equation/production/plans/미래엔_공통수학2_도형의방정식_대단원마무리_고1/q05-solution.plan.json` | 중복 눈금 조정; 식 라벨도 재렌더 필요 (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |
| `미래엔_대수_지수함수와로그함수_중단원마무리_고2-q1-solution` | `archive/tools/geometry-equation/production/plans/미래엔_대수_지수함수와로그함수_중단원마무리_고2/q01-solution.plan.json` | 중복 눈금 조정, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `미래엔_대수_지수함수와로그함수_중단원마무리_고2-q5-solution` | `archive/tools/geometry-equation/production/plans/미래엔_대수_지수함수와로그함수_중단원마무리_고2/q05-solution.plan.json` | 중복 눈금 조정, 재렌더 대기 (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |
| `백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50-q03-solution` | `archive/tools/geometry-equation/production/plans/백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50/q03-solution.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50-q01-solution` | `archive/tools/geometry-equation/production/plans/백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50/q01-solution.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `백발백중_공통수학2_집합과명제_P142-145_20261023_유사50-q42-problem` | `archive/tools/geometry-equation/production/plans/백발백중_공통수학2_집합과명제_P142-145_20261023_유사50/q42-problem.plan.json` | 캔버스 변경, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q03-solution` | `archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q03-solution.plan.json` | 좌표와 중복 눈금 조정, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / OVERLAY_COORDINATES_LABEL_AMBIGUOUS_OWNER. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q05-solution` | `archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q05-solution.plan.json` | 좌표와 중복 눈금 조정, 재렌더 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / OVERLAY_COORDINATES_LABEL_AMBIGUOUS_OWNER. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q07-solution` | `archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q07-solution.plan.json` | 좌표와 중복 눈금 조정, 재렌더 대기 (현 plan: handoff) | OK / OK | 렌더 후 실물 HOLD: 극소점 P(0,3)와 x축이 본 SVG상 약 5.96 단위, 학생 화면에서는 2~3픽셀만 떨어져 축 위의 점처럼 읽혀 높이 3과 개형을 분간하기 어렵다. |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q09-solution` | `archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q09-solution.plan.json` | 눈금 일부 조정, 식 라벨도 재렌더 확인 필요 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / LAYOUT_INVENTORY_INCOMPLETE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q13-solution` | `archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q13-solution.plan.json` | 좌표와 중복 눈금 조정, 재렌더 대기 (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |
| `비상_미적분1_미분_대단원학습평가_고2-q04-solution` | `archive/tools/geometry-equation/production/plans/비상_미적분1_미분_대단원학습평가_고2/q04-solution.plan.json` | 좌표와 중복 눈금 조정, 재렌더 대기 (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |
| `비상_미적분1_미분_대단원학습평가_고2-q12-solution` | `archive/tools/geometry-equation/production/plans/비상_미적분1_미분_대단원학습평가_고2/q12-solution.plan.json` | 눈금 일부 조정, 식 라벨도 재렌더 확인 필요 (현 plan: handoff) | OK / OK | 렌더 후 실물 HOLD: 삼차곡선의 높이 0, 10, 27이 두 화면에서 매우 근접하고 직선·곡선·라벨이 겹쳐 교점 개수와 경계를 분간하기 어렵다. |
| `비상_공통수학1_여러가지방정식과부등식_중단원학습점검_고1-q7-solution` | `archive/tools/geometry-equation/production/plans/비상_공통수학1_여러가지방정식과부등식_중단원학습점검_고1/q07-solution.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / NUMBER_LINE_LABEL_TOO_LARGE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q3-solution` | `archive/tools/geometry-equation/production/plans/비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1/q03-solution.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: compose / COMPOSITE_CAPTION_TOO_LARGE. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q8-solution` | `archive/tools/geometry-equation/production/plans/비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1/q08-solution.plan.json` | 좌표와 중복 눈금 조정, 재렌더 대기 (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |
| `비상_공통수학2_도형의이동_중단원학습점검_고1-q8-problem` | `archive/tools/geometry-equation/production/plans/비상_공통수학2_도형의이동_중단원학습점검_고1/q08-problem.plan.json` | 원본 ±2 눈금 명시·캔버스 변경, 문제 게이트 대기 (현 plan: handoff) | OK / OK | 재렌더 실패: spec / COORDINATE_PANEL_TOO_TALL. 다른 작업자의 플랜 수리본이 원격에 있어 이 실행에서 덮어쓰지 않음. |
| `비상_공통수학2_함수와그래프_대단원학습평가_고1-q05-solution-composition` | `archive/tools/geometry-equation/production/plans/비상_공통수학2_함수와그래프_대단원학습평가_고1/q05-solution-composition.plan.json` | plan 수정·shallow/full OK; 재렌더 및 실물 검수 대기 (현 plan: handoff) | OK / OK | 재렌더 후속 기록에 결과가 없음; 기존 오류/학생 화면 결과는 미확정. |
| `비상_기하_도형의방정식_중단원학습점검_고2-q4-solution` | `archive/tools/geometry-equation/production/plans/비상_기하_도형의방정식_중단원학습점검_고2/q04-solution.plan.json` | 좌표와 중복 눈금 조정, 재렌더 대기 (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |
| `15_신흥중_2학기_기말_중3_유사-q21-problem` | `archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_유사/q21-problem.plan.json` | 기존 원격 plan 수리; 세부 변경은 기존 batch-037-terra 작업 기록 참조. (현 plan: latest main) | OK / OK | 재렌더 성공, main 반영(PR #4191; 최신 main에서 플랜 확인). |

## 플랜을 고치지 않은 17건

아래는 plan 변경이 없고, 현재 기록상 플랜만으로 해결할 근거가 없거나 별도 자산·JS·렌더 작업이 필요한 항목이다.

| 문항 키 | plan 경로 | 당시 오류/상태 | 미수정 사유 및 필요한 후속 |
| --- | --- | --- | --- |
| `AP수학학원_1학기_기말_중1_모의고사_5회-q15-solution` | `archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_모의고사_5회/q15-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x-13-label","tick-x-16-label","axis-x"],"suppressed":[]}} | 현행 JS 해설과 원본/문항 조건이 맞지 않아 JS 자료 수정이 선행돼야 한다. 원본의 13·16 시각과 x축은 보존. |
| `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q4-solution` | `archive/tools/geometry-equation/production/plans/동아_공통수학1_이차방정식과이차함수_중단원연습_고1/q04-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["overlay-line-g-equation"],"suppressed":[]}} | 해설에서 두 접선을 식별하는 y=−8x+2 라벨을 유지해야 한다. 플랜 변경으로 식을 숨기지 않으며 엔진의 식 라벨 배치 후 재렌더 필요. |
| `미래엔_공통수학2_유리함수와무리함수_중단원마무리_고1-q5-solution` | `archive/tools/geometry-equation/production/plans/미래엔_공통수학2_유리함수와무리함수_중단원마무리_고1/q05-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-shifted-asymptote-x"],"suppressed":[]}} | 이동 후 점근선 x=−2와 F(−2,−3)은 풀이 정보이므로 보존. 필수 라벨 배치와 재렌더가 필요하다. |
| `미래엔_대수_지수함수와로그함수_대단원마무리_고2-q13-solution` | `archive/tools/geometry-equation/production/plans/미래엔_대수_지수함수와로그함수_대단원마무리_고2/q13-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x-1-label","tick-x-8-label"],"suppressed":[]}}} | x=1, 8의 교점, 두 패널과 네 변환 식을 유지해야 한다. 정보 삭제로 해결하지 않고 엔진 배치 후 재렌더. |
| `미래엔_대수_지수함수와로그함수_대단원마무리_고2-q18-solution` | `archive/tools/geometry-equation/production/plans/미래엔_대수_지수함수와로그함수_대단원마무리_고2/q18-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-y-2-label"],"suppressed":[]}} | 이동된 지수함수의 점근선 y=2와 축 눈금을 유지해야 한다. 필수 눈금을 지우지 않고 엔진 배치 필요. |
| `비상_미적분1_도함수의활용_중단원학습점검_고2-q04-solution` | `archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q04-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["required-point-1-coordinate-panel","required-point-3-coordinate-panel"],"suppressed":[]}} | 필수 E, F, V 좌표띠가 공통접선 곡선과 겹친다. 좌표 보존하며 엔진의 좌표띠 배치 후 재렌더. |
| `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q11-problem` | `archive/tools/geometry-equation/production/plans/비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1/q11-problem.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-x--2-label","tick-x-2-label","tick-y--4-label","tick-y-2-label"],"suppressed":[]}} | 원본 PNG의 네 직각 표식과 ±2, 2, −4 눈금이 주어진 정보. 네 번째 직각 표식에 대한 엔진 지원·배치 후 확인 필요. |
| `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q11-solution` | `archive/tools/geometry-equation/production/plans/비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1/q11-solution.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["curve-upper-equation","tick-x--2-label","tick-x-2-label","tick-y--4-label","tick-y-2-label","overlay-segment-AB-length","overlay-segment-DA-length"],"suppressed":[]}} | 네 직각 표식, 원본 눈금, 최적점 및 두 길이와 식을 보존해야 한다. 네 번째 직각 표식 엔진 지원·배치 필요. |
| `비상_공통수학2_선분의내분과직선_중단원학습점검_고1-q12-solution` | `archive/tools/geometry-equation/production/plans/비상_공통수학2_선분의내분과직선_중단원학습점검_고1/q12-solution.plan.json` | measure · ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL · {"status":"ARCHIVE_PREFLIGHT_FAIL","detail":{"message":"ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL:{\"scope\":\"TARGET\",\"archive\":\"FAIL\",\"row\":\"FAIL\",\"observation\":\"PASS\",\"errors\":[\"ARCHIVE_QR_RENDERER_NOT_LOADED\"]}"}} | 기록된 실패는 plan 오류가 아니라 QR 렌더러 미로드가 포함된 archive preflight 실패. 로컬 자산 응답과 브라우저 오류를 재현하기 전 plan 변경 근거 없음. |
| `비상_공통수학2_유리함수와무리함수_중단원학습점검_고1-q08-problem` | `archive/tools/geometry-equation/production/plans/비상_공통수학2_유리함수와무리함수_중단원학습점검_고1/q08-problem.plan.json` | compose · LAYOUT_INVENTORY_INCOMPLETE · {"status":"LAYOUT_INVENTORY_INCOMPLETE","detail":{"unresolved":["tick-y-2-label"],"suppressed":[]}} | 원본 PNG에 주어진 y절편 2를 유지해야 한다. 해당 값/축 눈금을 삭제하지 않고 눈금 배치와 문제 게이트 후속. |
| `비상_기하_도형의방정식_중단원학습점검_고2-q8-solution` | `archive/tools/geometry-equation/production/plans/비상_기하_도형의방정식_중단원학습점검_고2/q08-solution.plan.json` | compose · SOLID_LABELS_NO_ROOM · {"status":"COMPOSITE_PANEL_NOT_COMPOSED","detail":{"panel":0,"status":"SOLID_LABELS_NO_ROOM","detail":{"labels":["name-H"]}}} | H는 수선의 발로 해설에 필수다. SOLID_LABELS_NO_ROOM:name-H를 숨기지 않고 입체 라벨 배치 기능이 필요. |
| `비상_공통수학1_방정식과부등식_익힘책_고1-q6-problem` | `archive/tools/geometry-equation/production/plans/비상_공통수학1_방정식과부등식_익힘책_고1/q06-problem.plan.json` | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 기존 연결 그림/다중 이미지 매핑 대상. 새 plan 그림으로 대체하면 연결을 깨므로 현행 자산 확인을 유지. |
| `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option01-problem` | `archive/tools/geometry-equation/production/plans/비상_공통수학2_함수와그래프_대단원학습평가_고1/q02-option01-problem.plan.json` | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 기존 보기 그림 자산의 다중 이미지 매핑 대상. 별도 자산 연결/화면 확인 전 plan 대체하지 않음. |
| `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option02-problem` | `archive/tools/geometry-equation/production/plans/비상_공통수학2_함수와그래프_대단원학습평가_고1/q02-option02-problem.plan.json` | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 기존 보기 그림 자산의 다중 이미지 매핑 대상. 별도 자산 연결/화면 확인 전 plan 대체하지 않음. |
| `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option03-problem` | `archive/tools/geometry-equation/production/plans/비상_공통수학2_함수와그래프_대단원학습평가_고1/q02-option03-problem.plan.json` | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 기존 보기 그림 자산의 다중 이미지 매핑 대상. 별도 자산 연결/화면 확인 전 plan 대체하지 않음. |
| `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option04-problem` | `archive/tools/geometry-equation/production/plans/비상_공통수학2_함수와그래프_대단원학습평가_고1/q02-option04-problem.plan.json` | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 기존 보기 그림 자산의 다중 이미지 매핑 대상. 별도 자산 연결/화면 확인 전 plan 대체하지 않음. |
| `비상_공통수학2_함수와그래프_대단원학습평가_고1-q02-option05-problem` | `archive/tools/geometry-equation/production/plans/비상_공통수학2_함수와그래프_대단원학습평가_고1/q02-option05-problem.plan.json` | EXISTING_VISUAL_OR_MULTIIMAGE_MAPPING | 기존 보기 그림 자산의 다중 이미지 매핑 대상. 별도 자산 연결/화면 확인 전 plan 대체하지 않음. |

## 렌더 실패 분류와 후속 전달

재렌더 보고서의 실패 28건은 아래 코드별로 분류했다. 문항 키와 plan 경로는 앞의 42개 표에 있으며, 해당 보고서가 새 실패의 상세 객체/미배치 ID를 제공하지 않아 재수정하거나 특정 엔진 기능의 결함으로 단정하지 않았다.

| 오류 | 건수 | 다음 담당 및 필요한 확인 |
| --- | ---: | --- |
| `LAYOUT_INVENTORY_INCOMPLETE` | 18 | 렌더 담당이 새 plan에 대한 `unresolved[]`와 각 요소의 가용 위치를 기록해야 한다. 이 정보로 plan 위치 조정이 가능한지, 공통 엔진 배치 지원이 필요한지 정한다. 현재 보고만으로 기능을 지정할 근거는 부족하다. |
| `COMPOSITE_CAPTION_TOO_LARGE` | 5 | 기존 수리본에서 필수 내용을 잃지 않고 캡션을 더 간결하게 할 수 있는지 기존 plan owner가 검토한다. 이번 실행은 올라온 다른 수리본을 바꾸지 않았다. |
| `COORDINATE_PANEL_TOO_TALL` | 2 | 기존 plan owner가 캔버스·패널 높이 배치 가능성을 다시 검토한다. 현재 실패 코드만으로 엔진 기능 부족이라고 확정하지 않는다. |
| `NUMBER_LINE_LABEL_TOO_LARGE` | 1 | 기존 plan owner가 라벨 길이·표현과 필수 수학 정보 보존을 검토한다. |
| `OVERLAY_COORDINATES_LABEL_AMBIGUOUS_OWNER` | 2 | renderer/engine 담당이 어떤 overlay 좌표 라벨과 대상의 연결이 모호한지 상세 진단을 제공해야 한다. 대상 쌍을 알기 전 필요한 엔진 기능을 임의 지정하지 않는다. |

플랜을 수정하지 않은 항목 중 엔진·렌더 후속이 필요한 exact key, plan, 당시 오류, 보존해야 할 정보와 필요한 배치는 아래 표에 기록했다. 특히 q11의 네 번째 직각표식, 입체 q8의 H 라벨, 필수 좌표띠·식/점근선 라벨은 해당 의미를 지우지 않고 배치 기능을 보강해야 한다.
## 남은 처리

- 수리/검사 완료: 기존 원격 수리본 42개는 최신 main 공식 lint shallow/full을 모두 통과했다. 단, 새 렌더 결과로 해결됐다고 단정할 수 있는 건 10개 main 반영뿐이다.
- 후속 보류: 렌더 실패 28건은 결과 코드와 대상 키·plan을 위 표에 보존했다. 반복된 code만으로 엔진 부족을 단정하지 않았고, renderer 측 unresolved id/배치 진단과 기존 plan owner의 검토가 필요하다. 실물 HOLD 3건은 기존 렌더 기록의 시각 판독 문제를 유지한다.
- `q05-solution-composition`은 이전 `MISSING_KOREAN_GLYPH` 이후 lint는 통과했으나 새 렌더 결과가 없어 HOLD/EVIDENCE_DEBT다.
- 보류·자산 연결·자료 수정 항목은 수정하지 않았다. 해결 근거와 실제 학생 화면 확인이 남아 있다.

## 참조

- 원본: `docs/operations/svg-recovery-20261201/batch-037.md`.
- 전체 문항 상태·기존 수정: `repairs/batch-037-terra-all-rows-20261202.md` 및 해당 `batch-037-terra-*.md` 기록.
- 재렌더 결과: `repairs/batch-037-rerender-final-20261203.md` (PR #4191, merge `ecedad59f4d4c787abe573d3275c1d439f2d4376`).
- 원격 수리 계획 원본·lint 근거의 provenance: handoff ref `codex/svg-recovery-handoff`; 최신 main lint worktree.
