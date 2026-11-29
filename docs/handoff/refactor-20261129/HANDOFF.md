# 리팩토링 창 인계: 2026-11-29 밤 작업 (22:30 KST 종료)

다음 창은 다른 컴퓨터에서도 이 브랜치 하나만 받으면 이어 갈 수 있다: `git fetch origin docs/refactor-handoff-20261129`. 이 브랜치에는 인계 문서와, 22:30까지 구현했지만 main에 병합하지 못한 코드가 함께 들어 있다(4절). main에 병합하지 않는 운반 브랜치다. 장기 계획은 같은 폴더의 `refactor-longterm-plan.md`에 있다.

## 0. 한눈에

**지금까지 한 것**
- main에 병합 18건(3절). 병합과 배포를 막던 것 위주다: main 빨강 14개 수리, 런타임 검사의 시간 한도 제거, 배포 관문의 캠페인 증인 검사를 권고로, SVG "축척" 안내를 권고로, 평가 팩을 원본 시험지에 맞춤, 교사·학생 화면 결함 수정과 죽은 사본 정리.
- 장기 계획서(`refactor-longterm-plan.md`)와 조사 세 가지: SVG 막는 장치 44개(`svg-blockers.md`), 배포 관문 검사 13개(`release-gate.md`), 4칸 자료 OPEN 353건(`item-4slot-open-items.md`).
- 원장이 11-29 밤에 승인한 네 가지 결정과 계획 항목의 구현을 브랜치 8개로 만들었다(4절). **전부 main에 병합하지 않았다.** 브랜치마다 검수 결과를 4절 표에 적었다.

**앞으로 할 것 (순서)**
1. 배포 확인 세 가지(3절 표): #3646 뒤의 첫 Pages 실행, #3652의 Worker 배포, main 전체 테스트 판정.
2. 4절의 브랜치를 검수 결과대로 PR → 병합한다. 순서 제안: `test-pins-batch-2` → `delete-failing-notrun-tests` → `drop-legacy-assign-switch` → `assessment-regrade-tool` → `ci-open-list` → `release-gate-site-only`. 뒤의 둘은 워크플로를 바꾸므로 첫 실행을 끝까지 볼 수 있을 때 병합한다.
3. 진단평가 다시 채점: 미리 보기 숫자를 원장에게 보여 주고 적용 범위를 정한다(6절). 운영 DB는 아직 건드리지 않았다.
4. 장기 계획 2절 순서대로 간다(5절).

## 1. 방향 (원장 결정, 11-29)

- 리팩토링의 목적은 **병합이 쉽고, 아카이브 작업이 쉽고, 막는 것이 없게** 하는 것이다. 원장 말: "병합 쉽게, 아카이브에서 쉽게, 막는 거 없게 그런 게 리팩토링에서 필요한 부분이야."
- **"항상 경고나 오픈을 해놓고 병합은 성공하게."** 검사가 어긋남을 찾으면 막지 말고 경고와 OPEN 항목으로 남긴다.
- **"런타임 검사의 180초 제한 이런 걸 없애야지."** 내용이 아니라 걸린 시간으로 막는 제한은 없앤다.
- **"SVG도 축척이 없다고 막고, 뭐한다고 막고 막 그러던데 그런 부분들도 다 살펴봐줘."** SVG 흐름의 막는 장치도 범위다. 공장 폴더는 SVG 라인이 고치고, 저장소 쪽은 이 창이 고칠 수 있다.
- **보안·개인정보·백업은 리팩토링 범위에서 뺀다.** 교사 비밀번호는 그대로 둔다. 다시 꺼내지 않는다. 조사 기록은 공개 저장소에 올리지 않았다.
- 인계 방식(원장 11-29 밤): "인계 브랜치를 만들어서 커밋 푸시 해놔야 다른 컴에서도 작업가능함", "계획 구현 좀 하다가 브랜치에 넣어도 되잖아", "22시 20분까지 하고 브랜치에 일괄 커밋 푸시해버려 그게 깔끔할 듯 이어받기", "22시 30분까지 병렬 더 돌릴거 있으면 해봐. 최대한 많이 일해야지", "지금까지 한 건 뭐고 앞으로 할 거 뭔지 마지막에 핸드오프 문서 줘야돼".
- 작업자·검수자는 전부 Opus(`model: "opus"`, effort high)로 부른다. 동시 8명까지.
- 인계 라인(엔진 배치 통일 창)과의 약속: 병합·배포를 막는 것(Pages 관문, main 빨강, 시간·고정 검사)은 이 창이 맡는다. 그쪽은 막히는 것을 보면 run 번호와 한 줄만 보낸다. 그쪽 범위(엔진 배치 통합, 오답 엔진, 클리닉, 도움말, 단원별 기출 넓히기)는 이 창이 건드리지 않는다.

판정 질문: "시험지·그림·해설·난이도·유형이 정상 절차로 바뀌었을 때 이 장치가 실패하는가?" 실패하면 없애거나 성질 검사로 바꾼다. 실제 결함(깨진 참조, 중복, 없는 파일, 학생이 보는 오류)을 잡는 검사는 남긴다.

## 2. 일하는 방법 (이 창에서 확인한 것)

- **병합**: 코드·테스트·워크플로 PR은 검수가 끝나면 바로 직접 병합한다: `gh pr merge <번호> --merge --match-head-commit <전체 sha>`. 검수가 끝난 PR은 CI를 기다리지 않는다. 자료 PR(시험지 JS, 메타, 등록 인박스)은 등록기가 쉴 때 한 건씩이라 SVG 라인의 대기열을 쓴다: `D:/AP-svg-factory/factory/merge/merge-queue.tsv`에 `<PR번호> <전체 head sha>` 한 줄. 대기열은 head가 바뀐 PR과 사전검사에 막힌 PR을 완료 목록에 넣어 다시 집지 않으니, 그런 PR은 직접 병합한다.
- **검수**: 수정자와 다른 작업자가 완료 기준대로 직접 실행해 PASS/FAIL을 낸다. 테스트 파일 하나짜리 작은 diff는 메인이 직접 읽고 판단한다. 검수자가 반려하면 같은 수정자에게 돌려보낸다. 검수자는 새 작업 폴더를 만들지 않고, 수정자가 쓰던 폴더에서 읽기와 `node --test`만 해도 된다(11-29 밤에 5명을 이렇게 돌렸다).
- **작업자 다시 부르기**: 끝난 작업자에게 SendMessage로 새 일을 주면 그 작업 폴더와 맥락을 그대로 쓴다. 새 작업 폴더(약 7GB)를 만들지 않아도 된다. 작업 폴더를 동시에 여러 개 만들면 "git metadata could not be resolved"로 실패할 수 있고, git이 바쁠 때는 "worktree could not be verified"로 다시 부르기가 거절된다. 잠시 뒤 다시 보내면 된다.
- **작은 수정은 메인이 직접** 한다. 부분 체크아웃 작업 폴더를 쓴다: `git worktree add --no-checkout -b <브랜치> <경로> origin/main` → `printf '%s\n' '/*' '!/*/' '/tests/' '/tools/' '/.github/' '/docs/' | git -C <경로> sparse-checkout set --no-cone --stdin` → `git -C <경로> checkout`. 부분 체크아웃에서는 main을 받는 병합 커밋을 만들지 않는다(사전 커밋 훅에 막힌다). 병합 커밋은 전체 체크아웃 폴더에서 만든다. 부분 체크아웃에 없는 파일을 import하는 테스트(예: 배포 관문 테스트)는 전체 체크아웃에서 돌린다.
- **Bash에서 작업 디렉터리 밖으로 `cd` 하면 cwd가 루트 체크아웃으로 돌아간다.** 루트에서 커밋하는 사고를 막으려면 `git -C <경로>`와 절대 경로만 쓴다.
- **명령 문자열의 역슬래시 두 개는 하나로 줄어서 전달된다.** 정규식의 `\S`, `\.`을 heredoc이나 sed 치환으로 파일에 넣으면 역슬래시가 사라진다(11-29에 테스트 한 줄이 이렇게 깨졌다). 스크립트에서 `String.fromCharCode(92)`로 만들거나, 넣은 뒤 그 줄을 다시 읽어 확인한다.
- **저장소는 파일 9만 개다.** 저장소 전체 grep·find·`git grep <tree>`는 하지 않는다(120초 초과, 메모리 7GB).
- **사전 커밋 훅**(`.git/hooks/pre-commit`, 그 PC 전용): `archive/exams/`가 스테이징되면 `tools/sync-diagnostic-content.js`를 돌린다. #3625 뒤로 도구는 기본 모드에서 실패하지 않고 경고만 한다. 다른 PC에는 이 훅이 없다.
- **학생 포털 버전**: 포털 화면 동작이 바뀌면 `node tools/bump-student-portal-version.mjs --write`로 다섯 곳을 한 번에 올린다(기본은 dry-run). 두 라인이 같은 날 같은 번호를 쓰면 충돌한다. 11-29에 실제로 겹쳐 .2로 올렸다. 지금 main은 2026.11.29.3이다.
- 그 PC에서는 `df`와 PowerShell `Get-PSDrive`가 30초 넘게 걸린다. 디스크 확인은 백그라운드로 돌린다.

## 3. 병합된 것 (이 창, 18건)

| PR | 무엇을 | 막던 것 |
|---|---|---|
| #3597 | AGENTS.md 글자 수 예산 맞춤, 테스트 인벤토리 누락 1건, finalqa 단언 한 줄 | main 빨강 3개 |
| #3599 | check-init 응답 정리, check-pin이 없는 학생에게 401 (범위 결정 전에 병합, Worker 배포 성공) | — |
| #3601 | main의 전체 테스트가 새 병합에 취소되지 않고 끝까지 돌게 (`ci.yml`의 cancel-in-progress를 PR 이벤트에만) | main에 판정이 남지 않았다 |
| #3621 | 런타임 검사(`tools/check-archive2-runtime.cjs`)의 벽시계 한도 제거. 인계 라인의 #3615가 먼저 3분→6분으로 넣었고, 이 PR이 한도를 없앴다 | 학생 사이트 배포가 세 번 연속 막혔다 |
| #3624 | `archive2-registered-rpm-path`, `archive2-assign-original` 테스트를 성질 검사로 | main 빨강 2개 |
| #3625 | 평가 팩을 원본 시험지에 맞춤(정답 133, 발문 229, 해설 834, 깨진 그림 25→0). `tools/sync-diagnostic-content.js`는 기본 모드에서 실패하지 않고 경고만 | main 빨강 1개, 옛 정답 채점, 사전 커밋 훅이 커밋을 막던 것 |
| #3631 | `archive2-textbook-manifest` 테스트의 바이트·개수 고정 제거 | main 빨강 1개 |
| #3632 | `archive2-catalog-shards-loader`, `archive2-middle-parent-assignments` 테스트의 낡은 가정 수정 | main 빨강 2개 |
| #3635 | 교사 화면: 0점이 빈칸으로 보이던 것, 리포트 작성일이 오전 9시 전에 하루 밀리던 것, 죽은 파일 3개와 함수 11개 삭제 | 같은 이름 함수 두 벌 |
| #3638 | 학생 포털: 통신이 끊기거나 서버가 잠깐 오류를 내도 로그아웃되지 않고 다시 시도 단추가 나옴, 서비스 워커가 `archive/data/*.json`을 옛 사본으로 주던 것, 포털 버전 올리기 스크립트. 포털 2026.11.29.2 | 학생이 PIN을 다시 치던 것, 손으로 맞추는 값 |
| #3643 | 4칸 자료 테스트: 등록 전 초안의 흠 353건은 OPEN 목록으로, 등록된 자료의 결함만 실패 | main 빨강 1개(410건) |
| #3646 | 학생 사이트 배포 관문의 캠페인 증인 검사 2개(`chrome_geumdang`, `chrome_qid9_student`)를 권고로. 실패하면 경고와 OPEN 줄, 배포는 진행 | 한 캠페인의 고정값이 학생 사이트 갱신을 멈출 수 있던 구조 |
| #3652 | 서버 `index.js`의 죽은 사본 66개(2,252줄)와 라우트 6곳의 인증 사본 삭제, 백업 안내서를 사실대로. **Worker 배포를 일으킨다** | 한쪽만 고치게 만드는 사본 |
| #3657 | 중학 도형 runtime 테스트: 등록기가 다시 등록한 행을 받아들이고, 난이도·유형처럼 메타에만 쓰는 등록의 어긋남은 NOTICE로 | main 빨강 1개 |
| #3658 | SVG 그림 글의 "축척" 안내를 엔진 그림에서도 막지 않고 목록으로, 소수 좌표 테스트의 내용 고정 단언 제거 | 그림 651장짜리 PR(#3604)이 멈춘 사유, main 빨강 1개 |
| #3663 | scoped 모의 팩 테스트: 카탈로그 단원 판정을 기다리는 문항은 OPEN 안내로 내리고, 판정이 있는 문항만 단언 | main 빨강 1개(마지막) |
| #3667 | 학생 포털 후속: 초기화 코드를 한 벌로, `selfStudyTypeExhausted` 처리. 포털 2026.11.29.3 | 같은 일을 하는 코드 두 벌 |
| #3668 | 원장 대시보드의 죽은 사본 삭제 | 한쪽만 고치게 만드는 사본 |

배포 확인:
확인 시각은 21:49 KST(12:49 UTC)다. 오늘 밤 병합분이 운영에 나갔는지는 **확인하지 못한 것이 많다.** 다음 창에서 아래 순서로 본다.

| 무엇 | 마지막으로 본 상태 | 다음 창에서 볼 것 |
|---|---|---|
| 학생 사이트(Pages) 배포 | 마지막 성공은 실행 `46259268057`(20:51 KST, 정시 실행, head `67a4471365`). **#3646(관문 변경, 20:57 KST 병합)보다 앞선 실행이다.** 그 뒤로 Pages 배포 실행이 하나도 없었다 | `gh run list --repo icefoxtail/AP------ --workflow archive-pages-release.yml --limit 5`. #3646 뒤 첫 실행에서 관문 단계가 초록인지, 캠페인 증인 2개가 `OPEN advisory` 줄로 나오는지 본다. 실패하면 #3646을 되돌린다 |
| 런타임 검사 시간 | 20:05 KST 수동 실행 `46255510497`·`46255566988` 성공. 런타임 단계 194초 | 시간 제한을 없앤 뒤에도 실패가 없는지 계속 본다 |
| Worker 배포(#3652, 서버 죽은 사본 삭제) | 실행 `46260744291`(APMS Worker Deploy, head `de3bfdf6a1`)이 21:08 KST에 만들어진 뒤 **41분째 대기열(queued)** 에 있다. 운영 Worker에는 아직 나가지 않았다 | `gh run view 46260744291 --repo icefoxtail/AP------`. 끝나면 교사 로그인과 출제 한 번이 되는지 본다. 삭제만 한 변경이고 검수는 PASS였다 |
| main 전체 테스트(CI) | 연속 병합 때문에 실행이 계속 취소되고 있다(21:48 KST에도 2건 취소). 최신 main `3c38c20c7f`의 CI는 대기 중이다. **오늘 수리한 14개가 러너에서 초록인지 확인한 실행은 없다** | `gh run list --repo icefoxtail/AP------ --workflow ci.yml --branch main --limit 5`에서 끝까지 돈 실행을 찾아 실패 목록을 본다. 새로 생긴 실패만 고친다 |
| 학생 포털 2026.11.29.3 (#3638, #3667) | 병합만 확인. 배포된 화면은 보지 않았다 | 학생 포털 첫 화면의 버전 표시와 자습 유형 선택 화면 |
| 교사 화면 (#3635, #3668) | 병합만 확인 | 교사 화면 진입과 원장 대시보드 |

main 빨강 14개(run 46241658398 기준)의 수리가 전부 병합됐다(인계 라인의 #3600 포함, 마지막이 #3663). 수리가 실제로 통했는지는 main의 전체 테스트 판정으로 확인해야 한다. 이 창에서는 그 판정을 보지 못했다. 연속 병합으로 main의 실행이 계속 취소됐다.

## 4. 병합하지 못하고 이 브랜치에 넣은 것

전부 main에 **병합하지 않았다.** 22:00~22:17에 수정자와 다른 검수자를 붙였고, 결과를 상태 칸에 적었다. PASS인 것도 병합하지 않은 이유는 마감 직전이라 병합 뒤 실행을 지켜볼 수 없어서다. 항목별 브랜치가 origin에 따로 있고, PR은 항목 브랜치로 만든다. 이 운반 브랜치에는 아래 항목이 병합돼 있다(예외는 표 아래).

| 항목 | 항목 브랜치 @ head | 상태 | 다음에 할 일 |
|---|---|---|---|
| **배포 관문 정책: "사이트가 실제로 만들어지고 열리는가"만 필수** (원장 결정 11-29) | `claude/release-gate-site-only` @ `4e00ea7e2e` | 메인이 직접 구현했다(작업자는 권한 장치에 막혔고 우회하지 않았다). 2파일 +22/−12. 워크플로 관문 단계의 `--required`를 8개(`registered, package_shards, identity, pages_build, staged_site_chrome, worker_order, image_order, snapshot_guard`)로, `--advisory`를 6개(`selection_tests, mock_qa, archive2_runtime`와 캠페인 증인 3개)로, 건너뛰기 목록은 빈 값으로. `tests/archive-pages-release-gate.test.mjs` 10/10, `archive-pages-image-r2-gate` 15/15(전체 체크아웃). **검수 PASS**(관문 블록을 가짜 단계 결과로 실행: 필수의 실패·건너뜀·누락은 exit 1, 권고의 실패·취소·건너뜀은 exit 0과 OPEN 줄. 권고 6개 단계가 모두 `continue-on-error: true`라 실패해도 뒤 단계가 돈다. `archive_needed` 조건이 붙은 단계는 전부 권고다. 테스트 25/25). 참고: 항상 빈 값이 된 `skip_ok` if 블록이 남아 있다(동작 영향 없음) | 검수 PASS면 PR → 병합 → **첫 Pages 실행을 끝까지 본다**(#3646의 첫 실행도 아직 못 봤다). 꼭 볼 것: 권고로 내린 단계가 실패해도 뒤 단계가 실행되는가(각 단계의 `continue-on-error`). `worker_order`와 `image_order`를 필수로 남긴 이유: 어긋나면 학생이 깨진 화면·깨진 그림을 본다 |
| 배포 관문 후속: OPEN 문구 정정, 반응 시간 테스트 권고(`--timing-advisory`) | `claude/release-gate-followup` @ `36c6dc1331` | **검수 FAIL.** 문구 정정은 정상이다. `--timing-advisory`는 파일 묶음 단위라 시간 단언 12개 말고 기능 계약 54개의 실패까지 경고로 넘긴다(`tools/check-archive2-runtime.cjs:95`, `:104-105`). 이 운반 브랜치에 병합돼 있다 | 위 정책이 병합되면 배포에서는 `archive2_runtime` 전체가 권고라 `--timing-advisory`가 필요 없다. 문구 정정 커밋만 새 브랜치로 옮겨 PR을 만든다 |
| main 실패를 "새로 생김 / 그대로 / 풀림" OPEN 목록으로 (장기 계획 2-0) | `claude/ci-open-list` @ `6c52ae83d0` | 새 도구 `tools/ci/test-open-list.mjs`(항상 종료 0)와 단위 테스트, `ci.yml` 집계 잡에 단계 3개(전부 `if: always()`, `continue-on-error`), 실행기 결과 JSON에 종료 방식 추가. 단위 테스트·가짜 입력·`bash -n` 통과. 실제 러너 실행은 NOT_RUN. "첫 실패 줄" 칸은 아직 비어 있다. **검수 PASS**(새 단계 3개가 모두 `if: always()`와 `continue-on-error: true`이고 도구는 예외가 나도 종료 0. 가짜 gh로 "403"과 "artifact 없음"을 돌려 종료 0 확인. test 잡에 `actions: read`가 추가돼 있다. 결과 JSON을 읽는 다른 도구는 깨지지 않는다. 테스트 20/20, `ci-signal-hygiene`은 실패 표시 0). 권고: artifact를 받는 단계에 `timeout-minutes: 3`을 넣는다(잡 시간 초과는 continue-on-error로 막히지 않는다) | 검수 PASS면 PR → 병합 → 첫 main 실행에서 "No previous main test open list" 줄, 그다음 실행에서 표 셋을 확인한다. `ci.yml`을 바꾸므로 병합 직후 첫 실행을 끝까지 본다 |
| 개수·내용 고정 단언 2차 (장기 계획 2-2의 3번) | `claude/test-pins-batch-2` @ `fc03be7e74` | 테스트 5개 파일을 파일마다 따로 커밋(고2 수학II 해설 검수 3개, 단원별 기출 2개). 문항 수·그림 파일 이름·특정 정답 고정을 "해설 있음, 번호 1..n, 참조 그림 존재, 색인과 1:1"로 바꿨다. **검수 PASS**(5파일 +57/−63. 남은 단언이 해설 누락, 번호 빠짐·중복, 없는 그림 참조, 색인 불일치를 잡는다. 실제 자료 고정은 남지 않았다. 테스트 26/26, 음성 확인 1건: 해설을 비운 사본에서 실패). 참고: 매산고 테스트에서 색인 `hasImage` 단언 하나가 빠졌다 | 검수 PASS면 PR → 병합(테스트만 바꾼다). 남은 후보는 `D:\AI_WS\tmp\main-green\test-pins-2\real-candidates.txt`(그 PC). 작업자 판단: 운영 자료 고정은 거의 남지 않았고 나머지는 승인 기록·가짜 자료다 |
| 진단평가 다시 채점: 미리 보기 도구 (원장 승인 11-29) | `claude/assessment-regrade-tool` @ `1e5c259795` | **정확한 재채점은 할 수 없다. 학생이 고른 답이 서버에 없다.** 제출 때 틀린 번호 목록만 가고(`apmath/student/index.html` 2530~2600행 근처, Worker `routes/exams.js` 3115행 근처), `assessment_result_items`의 `student_answer`는 저장 때 항상 NULL이다(`helpers/assessment-result-items.js` 435~438행). 확정할 수 있는 것은 "옛 기준 정답 → 새 기준 오답"뿐이고, 옛 기준 오답은 종이 확인이 필요하다. 만든 것: `tools/assessment-regrade-preview.cjs`(결과 행 JSON을 받아 분류, 세션별 옛 점수 → 새 점수, SQL 초안을 만든다. DB에 쓰지 않는다), 단위 테스트, 절차 문서 `docs/operations/Assessment_Regrade_Answer_Changes_Procedure.md`. **검수 PASS**(결론을 코드로 다시 확인했다. 도구는 DB·네트워크에 쓰지 않고, SQL 초안은 두 번 돌려도 결과가 같다. 정답 변경 목록의 번호와 결과의 순서 번호가 같은 위치 번호 체계다. 테스트 8/8). 적용 전에 볼 것: SQL 초안이 가정한 칼럼(`updated_at` 등)을 운영 스키마와 대조, 서버의 문항 수 상한 80을 도구는 적용하지 않음, `assessment_result_items`가 없는 옛 결과는 도구가 다루지 않음 | **운영 DB는 건드리지 않았다.** 순서: 읽기 전용 SELECT → 미리 보기 → 원장이 숫자 확인 → 백업 → 적용. 원장이 정할 것: 점수가 내려가는 쪽만 적용할지, 종이 확인 대상을 어떻게 할지, 학생·학부모 안내. 다시 생기지 않게 하려면 제출 때 고른 답을 저장해야 하는데 지금 OMR은 틀린 번호만 받는다(화면 변경과 Worker 배포가 필요해 따로 결정) |
| 옛 출제 창 되돌림 스위치(`?assign=legacy`) 폐지 (원장 승인 11-29) | `claude/drop-legacy-assign-switch` @ `6050867dca` | 16파일 +50/−71. 스위치를 읽거나 넘기던 곳을 지우고 테스트 8개를 새 동작 단언으로 바꿨다. 관련 테스트 172 + 8 통과. 패널 스크립트가 없을 때의 폴백(iframe, 옛 모달)과 `archive/index.html`의 옛 출제 창 코드는 남겼다. `?legacy=1`(옛 홈)은 손대지 않았다. **검수 PASS**(코드 참조 0건, 깨지는 호출 없음, 관련 테스트 9개 파일 142 통과, `?v=`를 올리지 않은 것은 규칙에 맞다. `archive/DESIGN.md:151`에 옛 설명 한 줄이 남아 문구만 고치면 된다). 화면 확인: 실제 Chrome에서 학교별 기출의 `출제`가 주소에 `assign=legacy`를 붙여도 새 패널(`반에 출제`)을 연다. 옛 iframe 없음, 콘솔 오류 0, 운영 요청 0(서비스 워커 차단, 외부 요청은 전부 가로챔). 단원별 기출 화면과 휴대폰 폭은 NOT_RUN | 검수와 화면 확인이 끝나면 PR → 병합. 그다음 폴백 길과 `archive/index.html`의 옛 출제 창 코드를 지울지 정한다("패널 스크립트가 없을 때"가 실제로 생기는지 먼저 확인) |
| "지금 실패"로 보관만 하는 테스트 삭제 (원장 승인 11-29, 대상 68개) | `claude/delete-failing-notrun-tests` @ `0f85e9adc4` | 검수 전(삭제만 한 커밋 하나). 1차로 26개를 지웠다(27파일 −3,855줄): 실제 코드·자료와 어긋나 실패하던 32개 가운데 다른 파일이 가리키지 않는 26개. `tests/test-inventory.json`의 notRun 87 → 61, 인벤토리 테스트 7/7. 2차(남은 것 삭제)는 작업자를 다시 부르지 못해 하지 못했다 | PR → 병합(돌지 않던 테스트만 지운다). 남은 42개: 고정값 검사 11, 환경 11, 입력 자료 없음 10, 시간 초과 3, python 1, 보류 6. 보류 6은 다른 파일이 가리키는 3개(`archive/tools/past-exam-pipeline/tests/calibration.test.mjs`와 `hardening.test.mjs`, `archive/tools/pipeline-core/tests/integration.test.mjs`: 가리키는 쪽도 함께 정리), 배치 엔진 쪽일 수 있는 layout 테스트 2개, playground 1개(다른 라인 것). 삭제 목록은 그 PC `D:\AI_WS\tmp\main-green\delete-failing-tests\deleted.md` |
| 테스트 실행기가 테스트 파일을 스스로 찾게 (장기 계획 2-3) | `claude/test-runner-autocollect` @ `8dfc074997` | 검수 전. `tools/run-tests.js`에 `collectAutoModuleCommands()`를 추가했다: `tests/` 바로 아래 `*.test.mjs`·`*.test.cjs`를 자동으로 돌린다(손 목록에 이미 있는 것과 인벤토리 notRun·elsewhere는 뺀다). 지금 main에서 실행 명령 679개가 변경 전후 완전히 같고 두 번 도는 파일은 0개다. 가짜 새 파일 2개로 자동 수집을 확인했다(커밋하지 않음). `test-inventory` 7/7, `ci-test-shards` 13/13, `agents-md-budget` 4/4. `archive-ci-scope`는 22/23(실패 1건은 그 PC에 symlink 권한이 없어서라고 작업자가 판단했다. main과의 대조는 NOT_RUN) | 검수 → PR → 병합. 첫 CI 실행에서 `Shard i/5: X of 679 test commands`의 전체 수와 집계 `PASS … (total 679)`를 확인한다. 병합 뒤 AGENTS.md의 "새 테스트 파일" 줄을 "`tests/` 바로 아래 `*.test.{js,mjs,cjs}`는 자동으로 돈다"로 고친다(글자 수 예산 테스트에 걸리지 않게) |

이 운반 브랜치에 병합돼 있는 항목 브랜치: `claude/release-gate-site-only`, `claude/release-gate-followup`, `claude/ci-open-list`, `claude/test-pins-batch-2`, `claude/assessment-regrade-tool`, `claude/drop-legacy-assign-switch`, `claude/delete-failing-notrun-tests`, `claude/test-runner-autocollect`. 빠진 것은 없다.

## 5. 다음에 바로 할 것

1. 3절 "배포 확인" 표의 실행을 본다. Pages 관문 단계 로그에 `RELEASE_GATE_PASS`와 `advisory warning(s)` 줄이 나오고 봉인 단계와 deploy 잡이 이어지면 #3646이 정상이다. 워크플로가 바뀐 직후 한 번은 "Pages workflow version differs"로 실패할 수 있고 다음 실행이 지나가면 정상이다.
2. main의 전체 테스트 판정을 본다: `gh run list --workflow ci.yml --branch main`에서 취소되지 않은 최신 실행. 14개가 풀렸는지, 새로 생긴 것이 있는지 확인한다. 러너가 밀리면 한 번에 80분쯤 걸린다.
3. 4절의 항목을 0절의 순서로 PR → 병합한다. FAIL이나 검수 결과가 없는 항목은 검수부터 한다.
4. 장기 계획 2절 순서대로 간다. 먼저 할 것:
   - 2-0 실패를 "경고 + OPEN 항목"으로 내보내는 한 벌(4절 `ci-open-list`가 시작분)
   - 2-2의 1번: 평가 팩을 병합 뒤 자동으로 다시 만들기(등록기 레인, 등록 구조 개편 라인과 함께). 이것이 없으면 원본 시험지가 바뀔 때마다 팩 테스트가 다시 빨개진다
   - 2-1의 남은 것: `mock_qa` 고정값, 배포 뒤 워크플로 8개의 "실제로 바뀌었나" 조건, 서버 배포가 Pages를 최대 14분 기다리는 게이트
   - "지금 실패" 보관 테스트의 남은 삭제(4절)와, 되돌림 스위치 폐지 뒤 남은 옛 출제 창 폴백 다섯 곳을 한 PR로 지울지(4절)
   - 2-6 SVG 후속: 공장 쪽 다섯 가지는 SVG 라인 몫이다(`svg-blockers.md` 4절). 저장소 쪽에 남은 것은 접근성 색인 빌더 감사 모드와 QID9 정규화 도구의 같은 "축척" 금지, 색인 행 분류로 등록이 멈추는 두 코드(표 E4·E5)
5. 작업 폴더 정리(그 PC): `git worktree list`에서 `.claude\worktrees\agent-…` 가운데 이 창이 만든 것들은 브랜치가 병합됐거나 origin에 올라가 있으므로 `git worktree remove`로 지운다. 지우기 전에 `git status --porcelain`으로 미커밋 파일을 확인하고, 잠긴 것은 `git worktree unlock` 뒤에 지운다. `Remove-Item -Recurse`는 쓰지 않는다. `agent-a2169dcf7f4115036`(palma-m1-2final)와 `agent-a88e99200c6030388`(similar-middle-integrate)는 다른 창의 것이라 건드리지 않는다. `D:\AP-worktrees\refactor-small-20261129`(부분 체크아웃)도 이 창 것이다.

## 6. 원장 결정

**11-29 밤에 결정된 것("그렇게 해")과 구현 상태**

| 결정 | 구현 | 남은 것 |
|---|---|---|
| 학생 사이트 배포 관문은 "사이트가 실제로 만들어지고 열리는가"만 막고 나머지는 전부 경고 | `claude/release-gate-site-only` | 검수 결과대로 병합, 첫 Pages 실행 확인 |
| "지금 실패"로 보관만 하는 테스트 68개 삭제 | `claude/delete-failing-notrun-tests` | 4절 표의 남은 수 |
| 진단평가 정답이 바뀐 133문항 다시 채점 | 미리 보기 도구만(`claude/assessment-regrade-tool`). **학생이 고른 답이 저장돼 있지 않아 정확한 재채점은 할 수 없다** | 아래 "아직 결정 대기" 첫 줄 |
| 옛 출제 창 되돌림 스위치(`assign=legacy`) 폐지 | `claude/drop-legacy-assign-switch` | 병합 |

**아직 결정 대기**
- 재채점을 어디까지 적용할지: 확정할 수 있는 것은 점수가 내려가는 쪽("옛 기준 정답 → 새 기준 오답")뿐이다. 이것만 적용할지, 옛 기준 오답이던 문항은 종이를 확인할지 그대로 둘지, 학생·학부모에게 어떻게 알릴지. 미리 보기 도구로 건수와 세션별 옛 점수 → 새 점수를 먼저 뽑아 보여 드린다
- 캠페인 증인 2개를 권고로 내린 것(#3646)은 "항상 경고나 오픈" 말씀에 따라 결정 전에 진행했다. 원치 않으면 그 PR을 되돌린다
- 그 PC `.git/info/exclude` 16·21·23줄 삭제(새 파일이 추적되지 않는 줄 모르고 지나가게 한다)
- scoped 모의 팩의 범위 밖 1문항(왕의중 S1_02 23번)을 다른 문항으로 바꿀지
- 참조가 0인 도구의 일괄 삭제
- (SVG 라인이 올린 것) 곡선 위 눈금 지시선을 최종 검증기가 `LEADER_NEAR_GEOMETRY`로 거부하는 것을 풀지. 검증기 변경이라 그쪽이 원장 결정을 기다린다

## 7. 다른 라인과 주고받은 것

- **인계 라인(엔진 배치 통일 창)**: 인계 브랜치 `docs/layout-unify-handoff-20261129`(문서 `docs/operations/layout-unify-handoff-20261129/README.md`)를 올렸다고 알려 왔다. 그쪽 병합 #3637·#3647, 미병합 브랜치 `claude/clinic-drop-nonstudent-20261129`, `claude/clinic-issue-grade-20261129`, `claude/wrong-print-p-tag-20261129`. `tests/archive2-output-cache-browser.cjs`의 pending-exam-image-cancellation 실패는 그쪽 #3594에서 생긴 것이라 그쪽이 본다.
- **SVG 라인**(`고2 SVG 작업 인계`): 22:00 KST에 답이 왔다. 인계 브랜치는 `docs/svg-handoff-20261129`, 문서는 `docs/handoff/svg-20261129/HANDOFF.md`다. 엔진 1차 통합 `svg-engine/wave1-20261129`의 골든 게이트는 마감 때 아직 돌고 있었다.
  - 저장소 쪽 두 건(축척 안내 권고화, 소수 좌표 테스트 고정 단언 제거)은 이 창의 #3658로 이미 병합됐다고 답했다. 그쪽이 `lcmod`를 새로 받고 #3604(교재 그림 651장 이동과 95칸 연결)를 대기열에 다시 넣으면 된다(`merge-done.txt`의 3604 줄을 지우고 새 head sha).
  - 그쪽이 알려 준 11-29의 막힘 순위(렌더 실패 기준). 전부 엔진·검증기·공장 쪽이라 SVG 라인 소관이다: ① `LAYOUT_INVENTORY_INCOMPLETE`(라벨 자리 없음)가 압도적으로 많다(gpt-backlog-a 158건 중 77건, farm 실패 148건의 대부분) ② `SOLID_LABELS_NO_ROOM` 18, `ELLIPSE_LABEL_NO_ROOM` 10, `ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL` 7 ③ 공장 autopub의 정답 노출 자동 검사가 발문에 주어진 함수와 같은 식인데도 막은 5건 ④ `MATH_TYPESET_INCOMPLETE`: 시험지 글 결함 하나로 그림 렌더 전체가 막힘 ⑤ `LEADER_NEAR_GEOMETRY`(6절 결정 대기)
  - 공장 폴더(`D:\AP-svg-factory`)의 `prlc.cjs`, `merge-now.sh`, `write-plans.mjs`, 렌더 엔진 위치는 그쪽 몫이고 이 창은 건드리지 않았다.
- 미적분1 교과서 SVG 렌더(11-27 batch-02·10·11)가 등록되지 않은 중복 폴더 `textbooks/비상_미적분1`에만 들어가 있다는 것을 SVG 라인에 알렸다.

## 8. 그 PC에만 있고 이 브랜치에 없는 것

- `D:\AI_WS\tmp\longterm-refactor\`: 조사 보고서 원문 8개, 집계 스크립트, 계획서 조립 재료(`PLAN-HEAD.md`, `PLAN-DRAFT.md`, `PLAN-TONIGHT.md`, `assemble-plan.cjs`, `fill-tonight.cjs`, `make-public.cjs`, `scrub-public.cjs`), 배포 관문 정책 치환 스크립트(`patch-gate-policy.cjs`, `fix-gate-test.cjs`)
- `D:\AI_WS\tmp\main-green\<묶음>\`: 수리별 임시 파일과 검수 스크립트(삭제한 테스트 목록 `delete-failing-tests\deleted.md`, 재채점 도구의 임시 입력 `assessment-regrade\`), `D:\AI_WS\tmp\review-*\`와 `D:\AI_WS\tmp\rv-*\`: 검수자의 재현 스크립트
- 루트 체크아웃의 `.tmp\handoff\`: 이 문서와 계획서의 원본(계획서 원본에는 범위에서 뺀 영역의 기록이 들어 있어 공개 저장소에 올리지 않았다)
