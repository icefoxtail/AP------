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


## Round 2 재수리 결과 (2026-12-03, latest main def20c5957a003b1f41329a88895b20924a281e7)

검토 기준은 최신 origin/main 발문·보기·정답·해설과 현재 AUTHOR_GUIDE 및 docs/agents/visual-svg.md이다. 대상 역할 28개 실패 플랜과, 같은 문항의 문제 플랜에서 확인한 source mismatch 1개를 포함해 플랜 29개를 수정했다. 공식 production plan lint는 최신 main의 archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs를 사용했다. 수정 플랜 전체가 shallow 29/29 PASS, full 29/29 PASS다. 문제/해설 SVG 재렌더는 이 단계에서 실행하지 않았다.

| 문항·역할 | 원래 실패·보류 사유 | 수정 또는 필요한 후속 | shallow / full | 판정 | 수정 플랜 경로 · SHA-256 |
| --- | --- | --- | --- | --- | --- |
| 15_신흥중 q11 해설 | LAYOUT_INVENTORY_INCOMPLETE | 겹치던 두 선분 라벨을 서로 다른 끝점·측면으로 옮김 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_유사/q11-solution.plan.json · b45d9ea21c2e716c772279a36e8d32d3474721f47b6d6d0aff8de69f4e9341d7 |
| 15_신흥중 q15 해설 | LAYOUT_INVENTORY_INCOMPLETE | 선분·원주각 라벨을 각각 다른 위치로 분리 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_유사/q15-solution.plan.json · 02a78158ef14c679ed9864f3c0b8b03cc026ed0d5c748de00cec89eb9383a4f9 |
| 15_신흥중 q16 해설 | LAYOUT_INVENTORY_INCOMPLETE | 유도된 각 42°를 지원되는 LEADER 배치로 전환 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/15_신흥중_2학기_기말_중3_유사/q16-solution.plan.json · 94f36606cf16f034666f57196fba1f90775b04843e4402acd5e0591eb8ea10a7 |
| 15_왕의중 q03 문제 | LAYOUT_INVENTORY_INCOMPLETE | 겹치는 길이 라벨 위치를 분리하고 단위·삼각비 조건 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q03-problem.plan.json · e81cdd460b349e540608032bf22a4fdda0f00464537ad898bc0b4de79244eece |
| 15_왕의중 q03 해설 | LAYOUT_INVENTORY_INCOMPLETE | 겹치는 길이·cos x 라벨 위치를 분리하고 조건 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q03-solution.plan.json · a758888810dbca4cebb62eb9a06bba7c48ee8a653ed6412e0db1c31d780ae760 |
| 15_왕의중 q21 해설 | LAYOUT_INVENTORY_INCOMPLETE | 유도된 선분 길이 라벨을 별도 끝·측면으로 배치 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q21-solution.plan.json · aa79d8fc0a3bc3529bef2daf385e8f15c502cfa03a5355e40c9ba3cf20ac053b |
| 15_왕의중 q25 문제 | LAYOUT_INVENTORY_INCOMPLETE | 주어진 길이와 미지수 라벨을 다른 선분 끝으로 분리 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q25-problem.plan.json · 5a628f7db1582d65bcd95a1adf2093443b8ceaefccd8d9770cd1a474efaeef04 |
| 15_왕의중 q25 해설 | LAYOUT_INVENTORY_INCOMPLETE | 유도된 BP 길이와 주어진 길이·미지수 라벨 분리 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/15_왕의중_2학기_기말_중3_유사/q25-solution.plan.json · b8990e0e120ffafe7b32ecd4661ef223e1a633dd0cec45ed9356f31f8113d641 |
| AP 모의고사 1회 q24 해설 | COORDINATE_PANEL_TOO_TALL | 미지원 coordinateLeader 제거, 캔버스 높이 540 복원 및 지원 labelDirections 적용; 최신 JS 해설 불일치와 D 이름 배치 기능은 별도 보류 | PASS / PASS | 본문·엔진 보류 | archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_모의고사_1회/q24-solution.plan.json · 78660d8848deae66132dcee0197075ab6b63d006672851aaf8b201a56c268b11 |
| AP 모의고사 4회 q15 문제 | LAYOUT_INVENTORY_INCOMPLETE | 동생 callout 방향을 NW에서 N으로 옮김 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_모의고사_4회/q15-problem.plan.json · 9997886a242dcd6e6694748fcd12729a6b81014f305cba245e48c98237f23686 |
| AP 모의고사 4회 q15 해설 | LAYOUT_INVENTORY_INCOMPLETE | 동생 callout 방향을 N으로 변경; 최신 JS 해설 본문이 그래프 상황과 불일치해 보류 | PASS / PASS | 본문 수정 보류 | archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_모의고사_4회/q15-solution.plan.json · 24743972b3a2725b4292f675b434469e0d4cbe9ead857f6366ad8a3b9771f6df |
| AP 모의고사 5회 q15 문제 | LAYOUT_INVENTORY_INCOMPLETE | x 표시 범위를 9~17.5로 넓히고 10~16 눈금 전부 보존; 단위는 축 제목 대신 캡션에 둠 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_모의고사_5회/q15-problem.plan.json · fb71b44ea087836d971d8b7c3506c3cb26d72fe511fa3b9de6e7a7239e704b47 |
| 동아 공통수학1 이차방정식 q01 해설 | COMPOSITE_CAPTION_TOO_LARGE | 각 패널 캡션을 번호만 남겨 수식과의 폭 초과 제거; 상단 전체 설명은 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/동아_공통수학1_이차방정식과이차함수_중단원연습_고1/q01-solution.plan.json · 7daa912d79bc339284587db4e167a103c6a054faf48f9f2cb6f51462e3f57e1f |
| 미래엔 공통수학1 복소수 q04 해설 | COMPOSITE_CAPTION_TOO_LARGE | 패널별 긴 캡션을 번호로 축약하고 상단 전체 설명 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/미래엔_공통수학1_복소수와이차방정식_중단원마무리_고1/q04-solution.plan.json · b525fe442db66bea6af9c64304a7de7e0709458b6d21c067493d161577ef1a19 |
| 미래엔 공통수학1 이차방정식 q01 해설 | COMPOSITE_CAPTION_TOO_LARGE | 패널별 긴 설명을 번호만으로 축약하고 전체 캡션 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1/q01-solution.plan.json · 185fbe4e418b63ce415bfbb311733c721dc8eec29e095c4c233986f78eeb97cc |
| 미래엔 공통수학1 이차방정식 q03 해설 | COMPOSITE_CAPTION_TOO_LARGE | 패널별 긴 설명을 번호만으로 축약하고 전체 캡션 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1/q03-solution.plan.json · 03a7aef9d65a815a44a50f22eba676142e8a10fdafef3a87764feac133b0ae2b |
| 미래엔 대수 지수로그 중단원 q01 해설 | LAYOUT_INVENTORY_INCOMPLETE | 점 P와 겹치던 y=−1 눈금 라벨 충돌을 없애고 P의 좌표를 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/미래엔_대수_지수함수와로그함수_중단원마무리_고2/q01-solution.plan.json · 5c7d4e9246a1b2f1b1a3334a98767b3eba8b7da28c3409f901eaa3e9092bb9cf |
| 백발백중 도형의이동 q01 해설 | LAYOUT_INVENTORY_INCOMPLETE | 자동 눈금 대신 출처가 있는 x=3,6 및 y=−6,2 눈금만 명시 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50/q01-solution.plan.json · 6a00699f14ec2ea262bc1487465b5e6539dd343ff4479349e0612119d890608f |
| 백발백중 도형의이동 q03 문제 | LAYOUT_INVENTORY_INCOMPLETE 및 최신 발문 대조 중 구도 불일치 확인 | 두 낡은 원 대신 최신 문제의 원 C 중심 O(3,4), 반지름 1, B(6,0)만 표시; A와 최솟값은 문제 그림에서 제외 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50/q03-problem.plan.json · 31cfb163631d411786553e02f87d43248a50fceb28f10b8a8a5c2aac36494171 |
| 백발백중 도형의이동 q03 해설 | LAYOUT_INVENTORY_INCOMPLETE 및 구 plan의 다른 문항 반사원 불일치 | 최신 원·외부점에서 분할점 A를 구성하고 원 위·OB 길이 관계를 표시 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/백발백중_공통수학2_도형의이동_집합_P102-105_20261023_유사50/q03-solution.plan.json · a5a4c69a0bcb5c94322dca0a2e64a14903aff6ce339c5e057363af70af04ab8b |
| 백발백중 집합과명제 q42 문제 | LAYOUT_INVENTORY_INCOMPLETE | 캔버스 높이 600으로 넓히고 source에 있는 x=4,6,8 눈금만 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/백발백중_공통수학2_집합과명제_P142-145_20261023_유사50/q42-problem.plan.json · 7d2ac12abe2a22c7a9b0104a55cd303abb43f329b24fdc6d770ad28aed7f083f |
| 비상 공통수학1 방정식 q07 해설 | NUMBER_LINE_LABEL_TOO_LARGE | 중복 안내 문장을 숨기고 짧은 설명으로 바꾸되 전체 범위·답은 캡션/대체 설명에 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/비상_공통수학1_여러가지방정식과부등식_중단원학습점검_고1/q07-solution.plan.json · af0bae080c23f2eac76938d4777f0b3b0e283a6bb0394447476005dd727d7a63 |
| 비상 공통수학1 이차방정식 q03 해설 | COMPOSITE_CAPTION_TOO_LARGE | 패널 캡션만 번호로 축약하고 상단 전체 설명 유지 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1/q03-solution.plan.json · 984c0c35ec82f49b4c4f6856d2b1901e73cae50dee739d91ae705e7995cc0a31 |
| 비상 공통수학2 도형의이동 q08 문제 | COORDINATE_PANEL_TOO_TALL | 지원되지 않는 coordinateLeader를 뺀 뒤 축·원·±2 눈금 유지하고 labelDirections를 씀 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/비상_공통수학2_도형의이동_중단원학습점검_고1/q08-problem.plan.json · 852ec0bc999330ac0039ce2144fb502bc16c2a429a1f705502c479074ad60803 |
| 비상 미적분1 도함수 활용 q03 해설 | OVERLAY_COORDINATES_LABEL_AMBIGUOUS_OWNER | T를 requiredPoints로 선언해 좌표 라벨 소유자를 고정 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q03-solution.plan.json · 675b0590d62e6bf38053b6f386bc88f053fb657775378579b298f4777df3c70e |
| 비상 미적분1 도함수 활용 q05 해설 | OVERLAY_COORDINATES_LABEL_AMBIGUOUS_OWNER | C를 requiredPoints로 승격해 좌표 라벨 소유자를 고정 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q05-solution.plan.json · 0409ef47a64798316a79638728a1ffd452e125155809dfd815b79bb0d2f8f133 |
| 비상 미적분1 도함수 활용 q07 해설 | 시각 HOLD: 극소점 P(0,3)이 x축에 2~3px로 붙음 | 화면 영역을 좁혀 x축 간격을 키우고 중복 x=2 눈금 제거, Q 좌표는 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q07-solution.plan.json · b99614bf3d9a8dada9e77e597002bd059e33fca134a93de4261921933b31e33b |
| 비상 미적분1 도함수 활용 q09 해설 | LAYOUT_INVENTORY_INCOMPLETE | 경계선 y=0과 y=−4 라벨을 START/END로 나눠 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/비상_미적분1_도함수의활용_중단원학습점검_고2/q09-solution.plan.json · 6897bf727935bb01681a7d22d31914382bc59bdacb880949f68a1dc580b6455e |
| 비상 미적분1 미분 q12 해설 | 시각 HOLD: y=0,10,27 경계가 겹쳐 판독 어려움 | 표시 범위를 넓히고 중복 tick·축선을 줄여 꼭짓점과 y=27,10 조건선을 보존 | PASS / PASS | 재렌더 대기 | archive/tools/geometry-equation/production/plans/비상_미적분1_미분_대단원학습평가_고2/q12-solution.plan.json · 5f5ad92458cae5f5ac4ad38c6ab39ec2f513a7c99b7b00ab5fd827470dcf28f5 |

### 수정하지 않은 현재 배치37 항목

| 문항·역할 | 최신 사유 | 필요한 후속 및 근거 | shallow / full | plan 경로 |
| --- | --- | --- | --- | --- |
| AP수학학원 1학기 기말 중1 모의고사 1회 q19 문제 | LAYOUT_INVENTORY_INCOMPLETE: tick-y-20-label | 주어진 y=20 값을 지우거나 바꾸면 안 된다. tick/label placement가 분리되는 엔진 배치 지원 후 같은 조건으로 재렌더해야 한다. | NOT_RUN / NOT_RUN | archive/tools/geometry-equation/production/plans/AP수학학원_1학기_기말_중1_기말고사/q19-problem.plan.json |
| 동아 공통수학1 나머지정리 q12 문제 | LAYOUT_INVENTORY_INCOMPLETE: topA, topX, bottomP | 원문 직사각형 안의 점 이름과 다항식을 모두 보존할 라벨 배치가 필요하다. 현 계약에 자리 지정으로 해결됐다는 근거가 없어 엔진/진단 후속으로 보류한다. | NOT_RUN / NOT_RUN | archive/tools/geometry-equation/production/plans/동아_공통수학1_나머지정리와인수분해_중단원연습_고1/q12-problem.plan.json |
| 동아 공통수학1 이차방정식 q02 해설 | 실물 HOLD: 3개 그래프가 1440·390 화면 모두에서 작아 식·좌표·교점 관계 판독 불가 | composite renderer의 그래프 단일열/세로 배치 지원이 필요하다. 현재 2열 강제 레이아웃에서 캔버스 조정만으로 해결됐다는 근거가 없어 보류한다. | NOT_RUN / NOT_RUN | archive/tools/geometry-equation/production/plans/동아_공통수학1_이차방정식과이차함수_중단원연습_고1/q02-solution.plan.json |

- #4247·#4248 병합 대기 28건은 이 작업에서 제외했다. 유지 판정된 기존 그림도 재작업하지 않았다.
- 장부의 앞 절에 있는 기존 보류 17건은 과거 사유와 근거를 유지한다. 이번 배치37 수정 대상이 아니며 이 실행의 lint는 NOT_RUN이다.
- 판정 PASS는 두 공식 plan lint만 뜻하며, 재렌더·학생 화면 검수·JS 연결은 아직이다.

## 추가 플랜 재수리 (2026-12-03)

- `15_신흥중_2학기_기말_중3_유사-q11-solution`: plan SHA-256 `22efc281727e66f15a15a3540fe6ce32700e08782742e48cff26cf095850331b`; 5b9 shallow/full lint PASS, 렌더 및 학생 화면 확인 대기.
- `15_신흥중_2학기_기말_중3_유사-q15-solution`: plan SHA-256 `ad20c97af48ab40783e76490c3afe137cee2edc4fd1277b9dc8237bad44464f7`; 5b9 shallow/full lint PASS, 렌더 및 학생 화면 확인 대기.
- `15_신흥중_2학기_기말_중3_유사-q16-solution`: plan SHA-256 `fe70e620c28b9dc4d65fa9bd94defe6cb80f86d77e44781b8e4cad0b465c2cd5`; 5b9 shallow/full lint PASS, 렌더 및 학생 화면 확인 대기.
- `15_왕의중_2학기_기말_중3_유사-q03-problem`: plan SHA-256 `37dc51b230a81c5c38201f923a0bca406c570ab4d704fc0fd943641bd92c7ae7`; 5b9 shallow/full lint PASS, 렌더 및 학생 화면 확인 대기.
- `15_왕의중_2학기_기말_중3_유사-q03-solution`: plan SHA-256 `8019248810a9bc771b807396bbe8ce541647056e14f571cfdab14fc4df85c8b8`; 5b9 shallow/full lint PASS, 렌더 및 학생 화면 확인 대기.
- `15_왕의중_2학기_기말_중3_유사-q21-solution`: plan SHA-256 `91c0940719c94799ec9d616c21e5309ee6d17beae001c98ba4a947743e70b8f8`; 5b9 shallow/full lint PASS, 렌더 및 학생 화면 확인 대기.
- `15_왕의중_2학기_기말_중3_유사-q25-problem`: plan SHA-256 `b6c301c6f48179db8260352631556f16310bdc84174e05b2d4defeda097dba1b`; 5b9 shallow/full lint PASS, 렌더 및 학생 화면 확인 대기.
- `15_왕의중_2학기_기말_중3_유사-q25-solution`: plan SHA-256 `e7021605466681ae19e3185c4b4b0e37a8ad2e8882fed4d65e3b2a60c40a1e34`; 5b9 shallow/full lint PASS, 렌더 및 학생 화면 확인 대기.

## 실화면 교점 누락 보류 (2026-12-03)

- `미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q3-solution` 원 plan SHA `03a7aef9d65a815a44a50f22eba676142e8a10fdafef3a87764feac133b0ae2b`: 패널 ⑴ 실제 프레임에서 두 교점 중 왼쪽 교점이 잘려 화면 HOLD.
- `비상_공통수학1_이차방정식과이차함수_중단원학습점검_고1-q3-solution` 원 plan SHA `984c0c35ec82f49b4c4f6856d2b1901e73cae50dee739d91ae705e7995cc0a31`: 패널 ⑵ 실제 프레임에서 두 교점 중 왼쪽 교점이 잘려 화면 HOLD.
- 두 원 plan은 이미 넓은 domain을 명시하지만 composite polynomial 자동 프레이밍이 곡선 표시 구간을 줄인다. 정확 무리수 교점을 requiredPoints로 지정한 초안은 공식 shallow lint `INVALID_REQUIRED_GRAPH_POINT`, 수치 좌표+exactCoordinates 초안은 `EQUAL_UNIT_PARABOLA_TOO_NARROW`로 실패했다. 두 초안 모두 채택하지 않음. 엔진 프레이밍 및 공식 지원 범위 확인 후 재수리·실화면 검수 필요.

## 교과서 추가 플랜 재수리 (2026-12-03)

- `미래엔_대수_지수함수와로그함수_중단원마무리_고2-q1-solution`: plan `b6706fefbc`, SHA-256 `624e43a0e710680f4a59fa1331bb773b660b0241098f2786c32e2a048d1eb13a`; 5b9 shallow/full PASS, 점 지시선·눈금 재렌더 대기.
- `비상_공통수학1_여러가지방정식과부등식_중단원학습점검_고1-q7-solution`: plan `a691967822`, SHA-256 `e7ec748bfb564a4f473b4e57ba935a401662a367ced8528ba85c2efdb472046a`; 5b9 shallow/full PASS, a=11 예시 가독성 재렌더 대기.
- `비상_공통수학2_도형의이동_중단원학습점검_고1-q8-problem`: plan `a691967822`, SHA-256 `5deec8810f106d216b427239b2251020356ab56158e21ee1e1ac2d3f79c03616`; 5b9 shallow/full PASS, 좌표 PANEL과 답 누출 방지 실화면 확인 대기.

## 미적분 교과서 재수리 (2026-12-03)

모두 5b9 shallow/full lint PASS, 실제 화면 확인 대기.

- `비상_미적분1_도함수의활용_중단원학습점검_고2-q03-solution`: plan `f10279ba00`, SHA `24d89585accb6d312d1078082a2db6b20d62264bb765e2c1b2402251664e52a8`; T 좌표 PANEL, 곡선 밖 절편 B는 지시선.
- 같은 시험 `q05-solution`: plan `36804998ec`, SHA `a9b2f6c350aeca53c60481ef122840dcabbcf666b1e1383d963e1eb10b507c32`; 세 곡선 위 점 좌표 PANEL.
- 같은 시험 `q09-solution`: plan `8b55aff343`, SHA `2d46e42c6135b4ad9aa5247ebc8b4c2828bc1ab46144994cb65ced6cdcbc0eb8`; 두 직선 식 소유 배치 수정.
- `비상_미적분1_미분_대단원학습평가_고2-q12-solution`: plan `8b55aff343`, SHA `41fc187777fd7c371ef2c93392bc6a55d2e6a2566c622e00ca426d50aa0e4167`; 예시 직선 식 소유 배치 수정.

## 운영 병합 #4301

독립 화면 검수 APPROVE, merge `927d8b0f558bebac2319dc4e1f94c49fea8d56b6`. 배포 결과 별도 확인.

- `동아_공통수학1_이차방정식과이차함수_중단원연습_고1-q1-solution`: plan SHA-256 `7daa912d79bc339284587db4e167a103c6a054faf48f9f2cb6f51462e3f57e1f`; SVG SHA-256 `fb466201b2fe3b0c0d276f4fdf52d442ac511ccc61bd2cafb5b8cff5c26502a9`.
- `미래엔_공통수학1_복소수와이차방정식_중단원마무리_고1-q4-solution`: plan SHA-256 `b525fe442db66bea6af9c64304a7de7e0709458b6d21c067493d161577ef1a19`; SVG SHA-256 `33ab80e5c9ff1ed2dd5089069884a9b64d44f6c6f60ffbd7b15f1bb4e0526613`.
- `미래엔_공통수학1_이차방정식과이차함수_중단원마무리_고1-q1-solution`: plan SHA-256 `185fbe4e418b63ce415bfbb311733c721dc8eec29e095c4c233986f78eeb97cc`; SVG SHA-256 `baa9541575a61306576e9553864349e189ffc21e5df3a20737ea1fcd61c1e80f`.

## 운영 병합 #4306

- `비상_미적분1_도함수의활용_중단원학습점검_고2-q07-solution` merge `0ce3aa5ca5382982eb9ca581643a450b712ef98e`, plan SHA-256 `b99614bf3d9a8dada9e77e597002bd059e33fca134a93de4261921933b31e33b`, SVG SHA-256 `357f1a6e1d7c5acac68285684a03a78cc7c79dbd48302b0bf696c91d3defa0b5`. CI/학생 배포 별도 확인.

## Fourth 마지막 실패 재수리 (2026-12-04)

967 공식 shallow/full PASS, 실제 재렌더·점 이름 소유 검수 대기.

- `비상_미적분1_도함수의활용_중단원학습점검_고2-q03-solution` plan SHA-256 `380e110a1210b1002ed27ea02738612e2c7658ce4167681c4fa37e134ea611da`.
- `비상_미적분1_도함수의활용_중단원학습점검_고2-q09-solution` plan SHA-256 `149ea94865e571a7dfb3b5e88ad2c66e425f203fc9709b586f65a9a88c37781c`.

## 운영 병합 #4310

독립 화면 검수 APPROVE, merge `ac12306105bc72a69a354666daa00d0d7f277b5a`. 배포 결과 별도 확인.

- `15_신흥중_2학기_기말_중3_유사-q16-solution`: plan SHA-256 `fe70e620c28b9dc4d65fa9bd94defe6cb80f86d77e44781b8e4cad0b465c2cd5`; SVG SHA-256 `4114001dcb4d01e4c24d7df24a834104b762155a471181e38072bfd40a954d4c`.
- `비상_미적분1_도함수의활용_중단원학습점검_고2-q05-solution`: plan SHA-256 `a9b2f6c350aeca53c60481ef122840dcabbcf666b1e1383d963e1eb10b507c32`; SVG SHA-256 `e6082c6642af3f254791c6a88d98f24fc1ae833f50720728f1382295818f7480`.
- `비상_미적분1_미분_대단원학습평가_고2-q12-solution`: plan SHA-256 `41fc187777fd7c371ef2c93392bc6a55d2e6a2566c622e00ca426d50aa0e4167`; SVG SHA-256 `9ce12318bd35c4d4408a706d4bbbe9f8004d32765d3563a0a65616a66584fa05`.

## 정식 300bc 추가 재수리 (2026-12-04)

300bc 공식 shallow/full 각 PASS, 렌더·독립 학생 화면 미확인.

- `15_신흥중_2학기_기말_중3_유사-q15-solution`: plan SHA-256 `dfd50b3ee34e24a2efc494c5d0d671352555790be531ba96ef3c449698461d32`.
