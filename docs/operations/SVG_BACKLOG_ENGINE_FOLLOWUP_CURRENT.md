# SVG 엔진 보류 후속 작업

2026-11-29 작업 기준은 `f5211f1d160e4bb435596295df2a121df7bbc27e`이다. 등록 재실행 [46222417040](https://github.com/icefoxtail/AP------/actions/runs/46222417040)은 성공했다.

## 공통 엔진 수리

눈금 지시선의 출발점을 지나는 SVG 선이 `exponential-asymptote` 역할을 갖는 경우, 배치기는 소유 선으로 처리했지만 최종 검증기는 장애물로 분류했다. 실제 DOM의 요소 종류를 보존해 선을 판정한다. 출발점 이후의 교차, 다른 눈금·축·지시선, 간격·좌표 검사는 유지한다.

관련 테스트 43개가 통과했다. 공식 골든 게이트는 51개 표본 중 동일 성공 48개, 양쪽 동일 실패 3개이며 회귀·잘림·미실행은 각각 0개다. 학생 화면·PNG·A4 육안 검수는 사용자 지시에 따라 수행하지 않았다.

| 대상 | Plan | 결과 | 게시·연결 상태 | 다음 조치 |
| --- | --- | --- | --- | --- |
| D 기타 d044 / 문항 4 | `archive/tools/geometry-equation/production/plans/미적분II_273_두도형의넓이가서로같은경우_고2_유형은행1/q04-problem.plan.json` | 수정 전 `TICK_LABEL_OWNER_LEADER_CLEARANCE_FAIL`, 수정 후 공식 `render-plan.mjs --accept-scored 1`의 `ARCHIVE_BOUND` | 신규 SVG 게시·연결 미완료 | 원문·문제/해설 슬롯을 대조해 공식 게시 경로로 연결한다. |

## 이어서 처리할 목록

B·C·D 기타·E 기존 보류 334건과 별도 D 목록 431건의 총 765건을 현재 기준에서 대조했다. Plan·문항 매핑 변경은 없었다. 이 수치는 새 전수 렌더의 성공·실패 집계가 아니다. 눈금 지시선 간격 오류 27건과 라벨 미배치의 서로 다른 capability 대표 3건을 먼저 실행 중이다. 구형 Plan 15건 중 13건의 스키마 이관은 검증 중이며 2건은 원문 조건 충돌을 확인했다. 후속 실행이 끝난 항목부터 이 장부를 갱신한다.

기존 전체 항목과 당시 판정은 [B라인](SVG_REPAIR_B107_HANDOFF_CURRENT.md), [C라인](SVG_REPAIR_C_CINDY_HANDOFF_CURRENT.md), [D 기타](SVG_REPAIR_D_OTHER_HANDOFF_CURRENT.md), [E라인](SVG_REPAIR_E_OTHER_HANDOFF_CURRENT.md) 장부를 따른다. 별도 D 목록의 과거 렌더 성공 48건 중 게시 보류 47건은 전체 431건 재실행에서 식별·대조한다.

## 최신 공통 수리와 인계

[PR #3583](https://github.com/icefoxtail/AP------/pull/3583)의 병합 SHA는 `30be1c94d2b128cb9394ccaaf3b2213eb172b40a`이다. 배치 단계에서 표시 배율에 따른 0.25 CSS px 여유와 원의 내부 경계 간격을 지킨다. 다른 눈금 지시선을 점 라벨의 소유 선으로 삼지 않고, 길이 48px 제한을 후보 단계에서도 검사한다. 최종 충돌 검증은 유지했다. 공식 골든 51개는 SAME 48, BOTH_FAIL_SAME 3이며 회귀·잘림·미실행 0개다. 관련 레이아웃 검사 46개와 추가 원 경계 회귀 1개, 눈금 글리프 간격 검사 7개가 통과했다. 기존 malformed fixture 실패 1개는 main에서도 같은 오류를 확인했다.

현재 엔진에서 765건 중 18건을 검사해 ARCHIVE_BOUND 15건, 실패 3건이며 747건은 NOT_RUN이다. 15건은 대표 3건과 아래 구형 Plan 배치의 성공 12건이다. 성공한 Plan 12개와 공식 엔진 SVG 12개를 운영 반영하며 JS 연결은 다음 단계에서 원문·슬롯을 대조해 수행한다. 기존 자산은 덮어쓰지 않았다.

| ID | Plan | 최종 결과 | 자산 상태 |
| --- | --- | --- | --- |
| b035 | `archive/exams/similar/middle/m3/2mid/22_동산중_2학기_중간_중3_유사_plans/q14-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_동산중_2학기_중간_중3_유사/q14-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b036 | `archive/exams/similar/middle/m3/2mid/22_매산중_2학기_중간_중3_유사_plans/q14-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_매산중_2학기_중간_중3_유사/q14-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b037 | `archive/exams/similar/middle/m3/2mid/22_신흥중_2학기_중간_중3_유사_plans/q11-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_신흥중_2학기_중간_중3_유사/q11-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b038 | `archive/exams/similar/middle/m3/2mid/22_신흥중_2학기_중간_중3_유사_plans/q13-problem.plan.json` | `FAILED` / `UNSUPPORTED_GRAPH_SCHEMA` | 게시 없음 |
| b039 | `archive/exams/similar/middle/m3/2mid/22_신흥중_2학기_중간_중3_유사_plans/q15-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_신흥중_2학기_중간_중3_유사/q15-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b040 | `archive/exams/similar/middle/m3/2mid/22_신흥중_2학기_중간_중3_유사_plans/q20-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_신흥중_2학기_중간_중3_유사/q20-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b041 | `archive/exams/similar/middle/m3/2mid/22_연향중_2학기_중간_중3_유사_plans/q05-problem.plan.json` | `FAILED` / `LAYOUT_INVENTORY_INCOMPLETE` | 게시 없음 |
| b042 | `archive/exams/similar/middle/m3/2mid/22_연향중_2학기_중간_중3_유사_plans/q16-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_연향중_2학기_중간_중3_유사/q16-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b043 | `archive/exams/similar/middle/m3/2mid/22_연향중_2학기_중간_중3_유사_plans/q19-problem.plan.json` | `FAILED` / `UNSUPPORTED_GRAPH_SCHEMA` | 게시 없음 |
| b044 | `archive/exams/similar/middle/m3/2mid/22_이수중_2학기_중간_중3_유사_plans/q08-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_이수중_2학기_중간_중3_유사/q08-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b045 | `archive/exams/similar/middle/m3/2mid/22_이수중_2학기_중간_중3_유사_plans/q09-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_이수중_2학기_중간_중3_유사/q09-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b046 | `archive/exams/similar/middle/m3/2mid/22_이수중_2학기_중간_중3_유사_plans/q11-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_이수중_2학기_중간_중3_유사/q11-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b047 | `archive/exams/similar/middle/m3/2mid/22_이수중_2학기_중간_중3_유사_plans/q21-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_이수중_2학기_중간_중3_유사/q21-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b048 | `archive/exams/similar/middle/m3/2mid/22_이수중_2학기_중간_중3_유사_plans/q22-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_이수중_2학기_중간_중3_유사/q22-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |
| b049 | `archive/exams/similar/middle/m3/2mid/22_이수중_2학기_중간_중3_유사_plans/q23-problem.plan.json` | `ARCHIVE_BOUND` | `archive/assets/images/22_이수중_2학기_중간_중3_유사/q23-problem-engine-repair-20261129.svg` / 자산만 반영, JS 연결 대기 |

원문 충돌 b038은 두 삼각형 조건이 AC²=156과 AC²=84를 요구한다. b043은 같은 각을 90°와 45°로 함께 적으며 원본 그림이 없다. 두 원본 Plan은 보존한다. b041은 C-name 배치 미해결이며 이관안은 작업 커밋 `aeabcea825`에 보존하고 main의 기존 Plan을 유지한다. 다음 작업은 b041의 라벨 공간 확보, 별도 D 431건부터 잔여 747건 재실행, 성공 SVG 연결이다.

실행 입력과 결과는 `D:/AI_WORKSPACES/APMS/svg-backlog-resume-20261129/.tmp/svg-followup`에 인계 보존한다. `final-results/progress.json`은 완료 배치와 다음 배치를 기록하며 STOP 파일을 둬 새 배치를 막았다. 재개 시 실제 한도 초기화를 확인하고 완료한 schema-current 배치와 대표 3건을 재사용한다. 현재 전수 재실행은 미완료다.

등록 복구 뒤 공식 메타 요약은 기준 f5211f1d16에서 pending 32,820 QID이며 과거 요청 73개·소스 72개다. 과거 요청의 후속 조치는 지문 재결속 37개, 검수 근거 누락 6개, 기타 현재 pending 30개다. 메타 값 수정은 NOT_RUN이다.

