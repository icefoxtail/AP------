# D:/AP-par — 11-29 병렬 작업장
- data-wt/ : 공유 작업 폴더(detached, 메인이 만든 것). 자료 작업 에이전트들이 같이 쓴다.
  - 금지: 이 폴더에서 git checkout/switch/reset/stash/clean/commit/add, 브랜치 만들기. HEAD를 움직이지 않는다.
  - 내 파일 목록(pathlist, 한 줄에 경로 하나, 저장소 기준 상대경로)만 고친다. 다른 에이전트 파일은 읽기만.
  - 시작: bash D:/AP-par/tools/refresh-own.sh <내이름> <pathlist>  (최신 main 판으로 내 파일을 받고 기준 기록)
  - 커밋: bash D:/AP-par/tools/commit-own.sh <내이름> <브랜치> <메시지파일> <pathlist>  → COMMIT <sha>
    - DRIFT로 멈추면 refresh-own.sh 다시 → 수정 다시 적용 → 다시 커밋.
  - PR: gh pr create --base main --head <브랜치> ... → 병합 대기열에 "<번호> <head sha 전체>" 한 줄 추가:
    echo "<번호> <sha>" >> D:/AP-svg-factory/factory/merge/merge-queue.tsv   (메인의 병합 루프가 2분마다 사전검사 후 병합)
  - 렌더·임시 출력은 D:/AP-par/out/<내이름>/ 아래에만.
- 엔진 코드를 고치는 에이전트는 data-wt를 쓰지 않고 자기 작업 폴더를 만든다: git -C C:/Users/USER/Desktop/AP------ worktree add D:/AP-par/<이름>-wt origin/main -b <브랜치> (약 1분)
- 파일 선점(필수): 공유 폴더에서 파일을 고치기 전에 bash D:/AP-par/tools/claim.sh <내이름> <경로...>. TAKEN_BY면 고치지 않고 D:/AP-par/out/handoff-<주인>.tsv에 필요한 수정을 남긴다. 병합 뒤 release.sh로 푼다.
- 엔진 공백(엔진이 못 그림)은 D:/AP-par/out/engine-gaps.tsv에 한 줄: <키>\t<plan 절대경로>\t<실패 코드>\t<필요한 기능 한 줄>
- 원문 오류(문항 자체가 틀림)는 D:/AP-par/out/source-errors.tsv에 한 줄: <시험지 js>\t<qid>\t<무엇이 틀렸는지>\t<발견한 라인>
