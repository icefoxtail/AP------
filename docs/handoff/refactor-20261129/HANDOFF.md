# 리팩토링 창 인계: 2026-11-29 밤 작업 (22:20 KST 종료)

다음 창은 이 문서만 읽고 이어 갈 수 있다. 장기 계획은 같은 폴더의 `refactor-longterm-plan-20261129.md`에 있다.

## 1. 방향 (원장 결정, 11-29)

- 리팩토링의 목적은 **병합이 쉽고, 아카이브 작업이 쉽고, 막는 것이 없게** 하는 것이다. 원장 말: "병합 쉽게, 아카이브에서 쉽게, 막는 거 없게 그런 게 리팩토링에서 필요한 부분이야."
- **"항상 경고나 오픈을 해놓고 병합은 성공하게."** 검사가 어긋남을 찾으면 막지 말고 경고와 OPEN 항목으로 남긴다.
- **"런타임 검사의 180초 제한 이런 걸 없애야지."** 내용이 아니라 걸린 시간으로 막는 제한은 없앤다.
- **보안·개인정보·백업은 리팩토링 범위에서 뺀다.** 교사 비밀번호는 그대로 둔다. 다시 꺼내지 않는다. 조사 기록은 공개 저장소에 올리지 않았다.
- 작업자·검수자는 전부 Opus(`model: "opus"`, effort high)로 부른다. 동시 8명까지.
- 인계 라인(엔진 통합 창)과의 약속: 병합·배포를 막는 것(Pages 관문, main 빨강, 시간·고정 검사)은 이 창이 맡는다. 그쪽은 막히는 것을 보면 run 번호와 한 줄만 보낸다. 그쪽 범위(엔진 배치 통합, 오답 엔진, 클리닉, 도움말, 단원별 기출 넓히기, unit-tree 공간좌표)는 이 창이 건드리지 않는다.

판정 질문: "시험지·그림·해설·난이도·유형이 정상 절차로 바뀌었을 때 이 장치가 실패하는가?" 실패하면 없애거나 성질 검사로 바꾼다. 실제 결함(깨진 참조, 중복, 없는 파일, 학생이 보는 오류)을 잡는 검사는 남긴다.

## 2. 일하는 방법 (이 창에서 확인한 것)

- **병합**: PR을 만든 뒤 `D:/AP-svg-factory/factory/merge/merge-queue.tsv`에 `<PR번호> <전체 head sha>` 한 줄을 추가한다. SVG 라인의 `merge-now.sh`가 2분 주기로 병합한다. 기록은 같은 폴더 `merge-queue.log`. 검수가 끝난 PR은 CI를 기다리지 않는다.
- **작은 수정은 메인이 직접** 한다. 부분 체크아웃 작업 폴더를 쓴다: `git worktree add --no-checkout -b <브랜치> <경로> origin/main` → `printf '%s\n' '/*' '!/*/' '/tests/' '/tools/' '/.github/' '/docs/' | git -C <경로> sparse-checkout set --no-cone --stdin` → `git -C <경로> checkout`.
- **Bash에서 작업 디렉터리 밖으로 `cd` 하면 cwd가 루트 체크아웃으로 돌아간다.** 루트에서 커밋하는 사고를 막으려면 `git -C <경로>`와 절대 경로만 쓴다.
- **저장소는 파일 9만 개다.** 저장소 전체 grep·find·`git grep <tree>`는 하지 않는다(120초 초과, 메모리 7GB).
- **사전 커밋 훅**(`.git/hooks/pre-commit`, 이 PC 전용): `archive/exams/`가 스테이징되면 `tools/sync-diagnostic-content.js`를 돌리고 실패하면 커밋을 막는다. main을 받는 병합 커밋이 부분 체크아웃에서 여기에 막혔다. #3625가 병합된 뒤의 main을 받은 브랜치에서는 도구가 실패하지 않는다. 그 전 판의 브랜치에서 막히면, 병합 커밋 대신 최신 main에서 새 브랜치를 만들어 변경만 다시 얹는다(오늘 #3616 → #3621이 그 경우).
- 작업자 공통 지시서: `D:\AI_WS\tmp\longterm-refactor\FIX-BRIEF.md`. 조사 보고서 8개와 메모: `D:\AI_WS\tmp\longterm-refactor\`. 수리별 임시 파일: `D:\AI_WS\tmp\main-green\<묶음>\`.

## 3. 병합된 것

| PR | 무엇을 | 막던 것 |
|---|---|---|
| #3597 | AGENTS.md 글자 수 예산 맞춤, 테스트 인벤토리 누락 1건, finalqa 단언 한 줄 | main 빨강 3개 |
| #3599 | check-init 응답에서 학생 PIN 제거, check-pin이 없는 학생에게 401 (범위 결정 전에 병합, Worker 배포 성공) | — |
| #3601 | main의 전체 테스트가 새 병합에 취소되지 않고 끝까지 돌게 (`ci.yml`의 cancel-in-progress를 PR 이벤트에만) | main에 판정이 남지 않았다 |
| #3621 | 런타임 검사(`tools/check-archive2-runtime.cjs`)의 벽시계 한도 제거. 인계 라인의 #3615가 먼저 3분→6분으로 넣었고, 이 PR이 한도를 없앴다. #3616은 같은 내용의 옛 PR이라 닫았다 | 학생 사이트 배포가 세 번 연속 막혔다 |
| #3624 | `archive2-registered-rpm-path`, `archive2-assign-original` 테스트를 성질 검사로 | main 빨강 2개 |
| #3625 | 평가 팩을 원본 시험지에 맞춤(정답 133, 발문 229, 해설 834, 깨진 그림 25→0). `tools/sync-diagnostic-content.js`는 기본 모드에서 실패하지 않고 경고만 | main 빨강 1개, 옛 정답 채점, 사전 커밋 훅이 커밋을 막던 것 |
| #3631 | `archive2-textbook-manifest` 테스트의 바이트·개수 고정 제거 | main 빨강 1개, 인계 라인 PR의 "snapshot recovery in Chrome"이 여기서 멈추던 것 |
| #3632 | `archive2-catalog-shards-loader`, `archive2-middle-parent-assignments` 테스트의 낡은 가정 수정 | main 빨강 2개 |

확인한 결과: 20:16 KST에 학생 사이트 배포(run 46255510497, main a957c5118)가 통과했다. 런타임 검사 단계는 194초가 걸렸다(예전 180초 한도였다면 또 막혔을 시간).

<!-- MERGED-MORE -->

## 4. 병합하지 못한 것

기준 시각 20:30 KST. 브랜치는 모두 origin에 push돼 있고 PR은 메인이 만든다. 올리는 법은 2절과 같다(PR 생성 → 대기열에 한 줄).

<!-- UNMERGED-BEGIN -->
| 묶음 | 브랜치 @ head | 상태 | 남은 일 |
|---|---|---|---|
| 중학 도형 runtime 테스트 (main 빨강 1) | `claude/main-green-geometry-runtime` @ `fbf2b51bde` | 테스트 파일 1개. 정상 수정에 걸리는 단언을 뺀 판을 검수 중 | 검수 PASS면 PR. 확인: `node archive/tools/meta-foundation/question-metadata-format.mjs assemble --root .` 뒤 `node tests/meta-foundation-middle-geometry-runtime.test.js`(3분 넘게 걸림) |
| 4칸 자료 테스트 (main 빨강 1) | `claude/main-green-item-4slot-data` @ `acf84ba73e` | 초안 등급 57건은 경고로 바꿈. 남은 353건(등록 전 유사 초안 21개 파일의 형식 흠)을 OPEN 항목으로 내보내도록 재수정 중 | 재수정본 확인 뒤 PR. OPEN 목록은 `D:\AI_WS\tmp\main-green\item-4slot\open-items.md`. 자료 파일 수리는 유사 라인과 정할 일 |
| 학생 포털: 끊겨도 로그아웃 안 됨 | `claude/student-portal-resilience` @ `b7b25adf2b` | 검수 PASS(실제 브라우저, PC·휴대폰 폭). 마무리 커밋(영어 코드 12곳, 주소 없음 404)의 브라우저 재확인 중 | PASS면 PR. 배포 뒤 휴대폰 비행기 모드로 포털을 열어 "연결이 불안정합니다"와 [다시 시도]가 뜨는지 확인. "?" 도움말 라인과 `index.html`이 겹치면 병합 커밋으로 |
| 교사 화면: 0점 빈칸, 리포트 날짜, 죽은 코드 | `claude/apms-teacher-fixes` @ `10cd5702df` | 18파일 +61/−735. 검수 중 | PASS면 PR. 배포 뒤 문항 목록의 0점, 오답 0회, 오전 9시 전 리포트 작성일 확인 |
| 서버 `index.js` 죽은 사본, 라우트 verifyAuth 사본 | `claude/worker-dead-code` | 작업 중 | **병합 즉시 Worker 자동 배포.** PR 본문 첫 줄에 적는다. 병합 뒤 `gh run list --workflow apms-worker-deploy.yml`로 배포 성공 확인. `check-omr.js`는 #3599와 겹칠 수 있다 |
| 배포 관문: 캠페인 증인 2개를 권고로 | `claude/release-gate-advisory` | 작업 중. 관문 13개의 표는 `D:\AI_WS\tmp\longterm-refactor\release-gate.md` | 워크플로 변경이다. 병합 뒤 첫 Pages 실행을 끝까지 지켜볼 수 있을 때만 병합한다. 원장 확인 항목(6절) |
| SVG 흐름의 막는 장치 조사 (읽기 전용) | 없음 | 조사 중. 산출물 `D:\AI_WS\tmp\longterm-refactor\svg-blockers.md` | 표를 보고 SVG 라인(`고2 SVG 작업 인계`)과 누가 무엇을 고칠지 나눈다. 그쪽에 질문을 보내 둠(가장 자주 막히는 검사 3~5개) |
<!-- UNMERGED-END -->

## 5. 다음에 바로 할 것

1. 4절의 미병합분을 마무리한다.
2. main의 다음 전체 테스트 판정에서 남은 빨강을 확인한다. `gh run list --workflow ci.yml --branch main`에서 취소되지 않은 최신 실행을 보면 된다(#3601 뒤로 main 실행은 끝까지 돈다. 다만 러너가 밀리면 한 번에 80분쯤 걸린다). 11-29 밤 기준 예상: `assessment-scoped-mock-packs`(카탈로그 재검토 대기 14건 + 범위 결정 1건)와 SVG 라인의 `svg-point-decimal-labels`.
3. 장기 계획 2절 순서대로 간다. 그중 먼저 할 것:
   - 2-0 실패를 "경고 + OPEN 항목"으로 내보내는 한 벌
   - 2-2의 1번: 평가 팩을 병합 뒤 자동으로 다시 만들기(등록기 레인, 등록 구조 개편 라인과 함께). 이것이 없으면 원본 시험지가 바뀔 때마다 2학기 모의 팩 테스트가 다시 빨개진다
   - 2-6 SVG 막는 장치 조사 결과의 후속
4. 작업 폴더 정리: `git worktree list`에서 `claude/main-green-*`, `claude/apms-teacher-fixes`, `claude/student-portal-resilience`, `claude/worker-dead-code`, `claude/release-gate-advisory` 브랜치의 폴더(`.claude\worktrees\agent-…`)는 그 브랜치가 병합된 뒤 `git worktree remove`로 지운다. 지우기 전에 `git status --porcelain`을 본다. `Remove-Item -Recurse`는 쓰지 않는다. 이 창의 직접 수정용 폴더는 `D:\AP-worktrees\refactor-small-20261129`이다.

## 6. 원장 결정 대기

장기 계획 5절과 같다. 요약:
- 학생 사이트 배포 관문을 "사이트가 실제로 만들어지고 열리는가"만 남기고 나머지는 경고로 내릴지
- 배포 관문의 캠페인 증인 2개(`chrome_geumdang`, `chrome_qid9_student`)를 권고로 내릴지
- "지금 실패" 테스트 68개와 참조 0 도구의 일괄 삭제
- 이 PC `.git/info/exclude` 16·21·23줄 삭제
- scoped 모의 팩의 범위 밖 1문항(왕의중 S1_02 23번) 교체
- 진단평가 정답이 바뀐 133문항: 이미 본 결과를 다시 채점할지 (목록 `D:\AI_WS\tmp\main-green\assessment-packs\answer-changes.tsv`)

## 7. 다른 라인과 주고받은 것

- 인계 라인(엔진 통합 창)에 보냄: 클리닉 테스트 3개의 `?v=` 글자 고정(assertLoads로 교체 제안), 오답 클리닉 인쇄에 스풀 대책 없음, 사전 커밋 훅 안내.
- 인계 라인에서 받음: `tests/archive2-output-cache-browser.cjs`의 pending-exam-image-cancellation이 OUTPUT_PERFORMANCE_FAILED로 실패(그쪽 #3594에서 생긴 것, 그쪽이 다음 창에서 본다). textbook-manifest가 풀리면 "snapshot recovery in Chrome" 작업에서 드러난다.
- SVG 라인: `tests/svg-point-decimal-labels.test.js` 빨강(비상 공통수학2 도형의방정식 대단원학습평가 q14 해설 그림의 좌표 라벨)은 그쪽에 알렸다.
