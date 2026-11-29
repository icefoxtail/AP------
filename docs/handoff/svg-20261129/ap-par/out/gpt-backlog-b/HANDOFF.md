# gpt-backlog-b 인계 (D431 = SVG_REPAIR_D_LAYOUT_431)

## 목록·결과 위치
- 원본 목록: d431.txt (origin/work/svg-repair-b107-d432-20261128 의 archive/tools/geometry-equation/ops/claude-batch/SVG_REPAIR_D_LAYOUT_431_20261128.txt). GPT 작업 폴더(D:/AI_WORKSPACES/.../svg-followup)는 이미 지워져 없음.
- main 대조: status.json (232 ALREADY_LINKED, 199 TODO; 13건은 JS가 없는 SVG를 가리키는 깨진 연결 — 백발백중 공통수학2 해설).
- 결과표: result.tsv (키, plan, 결과, 실패 코드, unresolved 상세, PR). 실패 코드는 eng-label 분류용.
- 렌더 산출: runs/full1/<배치>/out/ (*-result.json, *-solution.svg, *-besteffort.svg), runs/full1/collected.json. 눈금 수리 재렌더: runs/fix1/.
- 엔진 공백: 실패 151행을 D:/AP-par/out/engine-gaps.tsv에 추가(LAYOUT_INVENTORY_INCOMPLETE 대부분: 점 이름·눈금·식 라벨 자리 없음, COMPOSITE_PANEL_NOT_COMPOSED 5, WORKER_TIMEOUT 2).

## 게시
- #3628(병합) 14장, #3645 1장, #3650 1장.
- 보류: 기하_091 q2, 기하_100 q1·q6, 기하_118 q11 문제 그림은 렌더 통과했지만 JS가 texfix 선점이라 미연결(svg는 runs/smoke/000, runs/full1 해당 배치).
- 제외: 22 신흥중 중3 2중간 q20 문제 그림(정답 값 0.8192 등이 그림에 찍힘, 기존 PNG 있음). 원본 기출 15 신흥중 q17·19 연향중 q2·q12·21 동산중 q24 문제 그림은 본문에 원본 PNG(img)가 이미 있어 연결 안 함(교체 여부는 사람이 판단).

## 이어 가는 명령 (D:/AP-par/out/gpt-backlog-b 에서)
- 렌더: node tools/render.mjs status.json <run> --keys <키목록> --slots 1   (키 = <stem>-q<id>-<problem|solution>, 완료 배치는 건너뜀)
- 모으기: node tools/collect.cjs <run>  → runs/<run>/collected.json
- 게시: BOUND 행을 json으로 → node tools/publish.cjs <rows.json> (dry, pathlist 생성) → claim.sh → refresh-own.sh(절대경로) → publish.cjs --apply → commit-own.sh → gh pr create → merge-queue.tsv
- 눈금 수리: tools/tickfix.cjs (graphPlan.axisTickValues에서 겹친 눈금 값 제거).

## 마감(21:50) 상태
- PR: #3628(병합) 14장, #3645 1장, #3650 1장, #3672 16장(plan 눈금 수리 포함). 대기열 등록함.
- 남은 실패 키: remaining-keys.txt (result.tsv에서 FAILED). 대부분 점 이름·식·좌표 띠 라벨 자리 없음 → 엔진(eng-label) 개선 뒤 같은 키로 재렌더: node tools/render.mjs status.json <새run> --keys remaining-keys.txt --slots 1
- 렌더 통과했지만 미게시: 24 여수고 q2 해설(render-farm 선점, handoff-render-farm.tsv), 기하_091 q2·기하_100 q1/q6·기하_118 q11 문제(texfix 선점 해제 뒤 publish.cjs), 제외 판정 5장(22 신흥중 q20 정답 노출, 비상 정적분 q2·도함수 q7/q13 해설 축척 혼란, 비상 대수 q11 문제 본문 img 중복), 원본 기출 문제 그림 4장(본문 PNG 있음, 교체는 사람 판단).
- 눈금 수리한 plan 중 미게시분(제외 판정·여수고)도 data-wt에 수정본이 남아 있음(내 선점). 다음 사람은 refresh-own으로 받기 전에 tick-keys.txt와 tools/tickfix.cjs로 다시 만들 수 있다.
