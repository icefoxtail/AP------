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
