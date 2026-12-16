# Git 저장 범위·Drive 증거

> 2026-10-30 루트 `AGENTS.md`에서 옮긴 원문이다. 문구는 그대로 두고, 링크 경로만 이 폴더 기준으로 고쳤다. 본문 속 백틱 경로는 저장소 루트 기준이다.
> 이 영역 작업을 시작할 때 읽는다. 공통 규칙과 작업별 안내는 루트 [AGENTS.md](../../AGENTS.md)에 있다. 새 지시는 루트 `AGENTS.md`가 아니라 이 문서에 추가한다.

## CURRENT HARD — Git production-only / Drive cold evidence (2026-10-16 user direction)
- Git contains production sources/assets/runtime, build and test tools, current contracts, and only the index-declared offline hot evidence authorities. `archive/data/evidence-authority/v1/index.json` is the versioned source of exact aliases and per-entry source Git blob, SHA-256, byte length, role, and consumer bindings; consult it and the ROOT receipt for current counts and total bytes. Do not treat this lane as a quality verdict.
- After the authorized history rewrite, continue from a fresh clone and new rewritten history. Keep old dirty checkouts untouched for recovery; recover only reviewed changes by narrow cherry-picks onto the fresh clone, and never merge or cherry-pick an entire pre-rewrite graph. The active `tools/git-history-rewrite-policy.v1.json` and `docs/operations/Git_Footprint_and_Evidence_Retention_v1.md` define the ancestry guard and recovery path. Historical ROOT receipts' `historyRewrite: false` records their earlier preservation event only.
- The only permitted cold roots are the explicit prefixes `archive/analysis/`, `archive/_generated/`, `output/`, `reports/`, `render_review/`, `artifacts/`, `archive-work/`, `evidence/`, `archive/evidence/`, and `스캔_인테이크_산출물/`; each pack sidecar and ROOT receipt must carry the same allowlist subset. Raw histories, captures, catalog/conflict snapshots, backups, intermediate logs, and render outputs belong in the verified Drive vault and ignored local cache. Current/reusable source code stays in Git; historical scripts under a reviewed cold root may be archived when current-code consumer audit finds no active read/import. The prior blanket-ignore prohibition is superseded by this explicit user direction after the Drive pack and readback are verified. Until then, preserve source originals.
- Before removing any original Git paths, verify each Drive pack's exact ID, parent, name, MIME type, size, SHA-256, metadata readback, and full downloaded bytes against the sidecar path index and baseline Git blob/SHA-256. Git keeps only the compact verified ROOT pointer/receipt and the index-declared offline authority lane; the full path index and raw packs stay outside Git.
- Cold evidence is hydrated on demand into `.codex/archive-analysis-drive-cache/`. Verify the ZIP, internal manifest, member bytes, reconstructed full object SHA-256, size, and Git blob SHA-1 before returning bytes. Missing or corrupt evidence remains unavailable and cannot be converted to PASS.
- ROOT consumes compact verified completion receipts and fetches raw proof only when needed. Workers still inspect the actual source/evidence and perform the assigned independent quality review. Validators, review scope, and quality gates remain unchanged; Drive access must not become a GitHub CI prerequisite.

## 루트 폴더는 main 전용 (2026-11-11 사용자 지시)

모든 라인(Claude·Codex·GPT·Gemini) 공통이다. 이유: 2026-11-11에 저장소 루트 폴더가 `main`이 아닌 `work/4slot-gpt-pilot-20261103`에 있었고 `main`보다 1,679커밋 뒤처져 있었다. 한 라인이 워크트리 없이 루트에서 직접 작업하며 로컬 `main`에 커밋 5개(원격 미반영), 다른 브랜치에 47개를 쌓았고, 미추적 파일 807개와 삭제 표시 44개가 남아 다른 세션이 이 상태를 병합해야 하는지 판단할 수 없었다. 사용자는 루트를 항상 main 기준으로 두기를 원한다.

- 저장소 루트 폴더(워크트리가 아닌 본 체크아웃)는 `main` 브랜치에 두고 `origin/main`을 받기만 한다. 루트에서 커밋, 브랜치 전환·생성, 파일 생성·수정을 하지 않는다.
- 기존에 작업자가 소유한 **안전하게 재사용 가능한 작업용 체크아웃/워크트리**를 우선 사용한다. 작업마다 새 폴더를 만들 필요는 없다. 기존 작업공간이 다른 라인과 충돌하거나 필요한 격리를 보장하지 못할 때만 새 워크트리를 만든다(`git worktree add <경로> -b <브랜치> origin/main`). `main` 반영은 PR로만 한다.
- 로컬 `main`에 직접 커밋하지 않는다. 로컬 `main`이 `origin/main`보다 앞서 있으면 그 커밋을 브랜치로 옮겨 원격에 올리고 로컬 `main`을 `origin/main`에 맞춘다.
- 스크립트·중간 산출물을 루트에 미추적 파일로 쌓지 않는다. 자기 워크트리의 `.tmp/`에 두고, 남길 것은 PR로 올리거나 Drive에 둔다.
- 루트가 `main`이 아니거나 미커밋 변경이 있으면 남의 작업일 수 있으니 지우거나 병합하지 않는다. **현재 작업과 무관한 루트 상태는 작업 시작 때마다 반복 보고하거나 별도 폴더 생성의 자동 이유로 삼지 않는다.** 직접 충돌하거나 루트 정리가 요청된 경우에만 경로·상태를 보고한다. 사용자가 정리를 지시하면 미추적 파일과 미커밋 변경을 먼저 백업하고(사본이 원본과 같은지 확인), 원격에 없는 커밋은 브랜치로 올린 뒤 루트를 `main`으로 맞춘다.
- 2026-11-11 정리 때 남긴 것: 루트의 미추적 작업 파일(`.archive-meta-register`, `tools/`의 교과서 스크립트, `.codex`, `META_PIPELINE`, `SVG_AUDIT_PIPELINE` 등)은 쓰는 라인이 있을 수 있어 지우지 않았다. 그 라인이 자기 워크트리로 옮기거나 지운다. 백업은 `D:\AI_WORKSPACES\APMS\root-untracked-backup-20261111`, 로컬 `main`에만 있던 교과서 커밋 5개는 `origin/backup/local-main-textbooks-20261111`에 있다.

## Git 증가량 검사 한도 (2026-11-12 사용자 결정)
- `tools/check-git-growth.mjs`는 파일 하나당 한도(일반 64MB, 분석 2MB, 임시 8MB)와 변경 묶음 전체 한도(새로 들어오는 객체 합계, **512MB**, `FOOTPRINT_LIMITS.changesetBytes`)를 따로 본다. 묶음 한도를 64MB에서 512MB로 올렸다. 이유: 이 검사는 이미지 자산 때문에 만들었는데 이미지는 어차피 저장소 밖으로 나가고, 등록 요청 수백 개나 등록 봇의 스냅샷 같은 정상 데이터 PR도 커서 한도가 빡빡하면 거짓 차단만 난다. 파일당 한도와 분류 규칙은 그대로다.
- PR 검사는 `pull_request.base.sha`가 아니라 테스트 병합 커밋(HEAD)의 첫 부모를 기준으로 잰다. 이유: PR을 연 뒤 main이 앞서가면 base.sha가 낡아 남이 main에 올린 커밋까지 이 PR의 변경으로 세어졌다(2026-11-12 문서 2개짜리 PR이 130MB로 차단).

## 문항 UID 파일 크기 (2026-12-16)

등록기가 쓰는 단일 파일 `archive/data/question_identity_map.json`의 상한은 96 MiB다. 기존 출력이 71,742,957바이트로 늘어 등록 저장에 실패했다. 이 파일도 변경 묶음의 총량에 포함한다. 일반 파일의 64 MiB 상한과 시험별 메타 조각화는 유지한다. 추후 UID 파일도 분할 저장하게 되면 단일 파일 상한의 필요성을 재검토한다.

## 운영 메타 조각화 (정본 시험지 메타)
- git에는 `archive/data/question-metadata/v1/<sha256(sourceArchiveFile)>.json`(시험 하나의 레코드, questionUid 오름차순, 한 줄에 한 레코드)과 `_head.json`(records 외 최상위 키)만 있다. `archive/data/question_metadata.json`은 git이 무시하는 **조립본**으로, 모든 작업 폴더에 있어야 하고 읽는 쪽(화면·Worker 입력·catalog·검수 도구)은 그 한 파일을 그대로 읽는다. 새 클론·새 워크트리·`git checkout`/`restore`/rebase 뒤에는 `node archive/tools/meta-foundation/question-metadata-format.mjs assemble`로 만든다(`tools/run-tests.js`와 워크플로는 자동으로 한다). 조립본과 조각이 어긋났는지는 `check`로 본다.
- 쓰는 도구(등록기 등)는 쓰기 전에 조립본이 조각과 같은지 확인해 다르면 멈추고, 쓴 뒤 바뀐 시험의 조각만 고치고 사라진 시험의 조각은 지운다. 조립본이 없으면 "assemble을 먼저 실행하라"는 한 줄 오류가 난다. 조립본을 직접 고치지 않는다(옛 도구가 직접 쓰면 위 확인이 잡는다). 조립본을 git에 다시 넣으면 파일당 한도(64MB)에 걸린다.
- 이유: 80MB짜리 한 파일을 모든 등록 PR이 바꾸면 PR마다 파일 전체가 충돌 단위가 되어 병합 비용이 PR 수에 비례해 커졌다. 조각은 바뀐 시험만 충돌하고, 읽는 쪽 코드·화면·manifest sha는 그대로라 학생 화면은 달라지지 않는다.

## 워크트리 정리 (2026-11-10 사용자 지시)

모든 라인(Claude·Codex·GPT, 메인과 하위 에이전트를 띄운 세션) 공통이다. 이유: 2026-11-10에 C 드라이브(232GB) 여유가 767MB까지 떨어져 작업을 멈췄고, 병합이 끝난 에이전트 워크트리 2개를 지우니 약 15GB가 확보됐다(워크트리 하나가 약 7GB).

- 일회성으로 만든 작업 전용 워크트리는 해당 PR이 `main`에 병합되면 안전 확인 후 바로 지운다: `git worktree remove <경로>`. **다음 작업이 진행 중인 재사용 작업공간은 지우지 않는다.**
- 지우기 전에 두 가지를 확인한다. ① `git branch -r --contains <워크트리 HEAD>`에 `origin/main`이 있다. ② `git status --short`에 `.claude/settings.local.json` 같은 로컬 설정 외의 미커밋 변경이 없다. 둘 다 맞을 때만 `--force`를 쓴다.
- main에 없는 커밋이나 미커밋 작업이 있는 워크트리, 다른 세션이 만든 워크트리는 지우지 않는다. 경로와 상태를 사용자에게 보고한다.
- 새 워크트리를 여러 개 만들기 전에 `df -h`로 여유를 본다. 여유가 20GB 아래면 먼저 정리한다.
- 렌더·캡처 같은 임시 산출물은 워크트리 안 `.tmp/`에 두고, 게시·병합이 끝난 묶음은 지운다.
