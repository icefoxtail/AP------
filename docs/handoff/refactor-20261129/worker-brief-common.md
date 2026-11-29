# main 빨강 수리 — 공통 지시 (2026-11-29 밤, 22:20 KST 종료)

## 배경
저장소 icefoxtail/AP------ (수학 학원 운영 시스템 APMS + 문제은행 "아카이브")의 main CI가 지금 PASS 657 / FAIL 14 다(run 46241658398, 커밋 260e654d58). 빨강이 늘 켜져 있어 새 고장을 아무도 알아보지 못한다. 오늘 밤 원인별로 고쳐 main을 초록에 가깝게 만든다. 너는 그중 한 묶음을 맡는다.
실패 로그 전체: `D:\AI_WS\tmp\longterm-refactor\main-ci\run-46241658398-failed.log` (9만 줄 — 통째로 읽지 말고 테스트 이름으로 grep해서 필요한 구간만).

## 판단 기준 (가장 중요)
빨간 테스트를 "통과하게 만드는 것"이 목표가 아니다. **원인을 가려 맞는 쪽을 고친다.**
1. 코드·자료에 **실제 결함**이 있다(학생·선생님 화면에서 문항이 안 보이거나 틀리게 보인다, 자료가 서로 어긋난다) → 결함을 고친다. 테스트는 그대로 둔다.
2. 테스트가 **바뀌어도 되는 것을 고정**하고 있다(특정 시험지의 문구·해시·바이트, 운영 데이터의 정확한 개수·값, 소스 코드 문자열, `?v=` 값) → 그 고정을 없애고 "지금 온전한가"를 보는 성질 검사로 바꾼다. 원장 방침: "문항·그림·해설은 바뀔 수 있고, 바뀌는 것을 막는 고정은 두지 않는다. 테스트는 내용 고정이 아니라 온전성만 본다."
3. 값만 맞춰 넣어 통과시키지 않는다(다음 수정 때 또 깨진다). 실제 결함을 잡는 검사를 약하게 만들지 않는다(생략·격리·기준 완화 금지). 둘 중 어느 쪽인지 애매하면 근거를 적고 더 보수적인 쪽(검사 유지)을 택한다.
4. 재발 방지 장치는 한 겹만. 새 검사를 여러 겹 쌓지 않는다.

## 지킬 것 (절대)
- 네 작업 폴더(격리된 git worktree)에서만 작업한다. 시작할 때 `git fetch origin main` 뒤 `git switch -c <지정한 브랜치 이름> origin/main` 으로 최신 main에서 가지를 딴다. 다른 폴더(특히 저장소 루트 `C:\Users\USER\Desktop\AP------` 와 `...\.claude\worktrees\refactor-main-20261124`)의 파일을 고치지 않는다. 셸의 현재 폴더가 바뀐 것 같으면 `pwd` 로 확인하고 네 worktree 절대 경로로 돌아온다.
- 운영 API·운영 D1에 요청하지 않는다. wrangler·서버·브라우저를 띄우지 않는다.
- 전체 테스트(`tools/run-tests.js`)와 `tools/check-archive2-runtime.cjs` 를 돌리지 않는다. **관련 테스트만** `node --test <파일>` 로 돌린다. 이 PC는 메모리가 빠듯하다(여유 6GB): 무거운 명령은 한 번에 하나만, `git grep <트리>` 금지, 9만 개 파일 저장소 전체 grep 금지(폴더를 좁힌다).
- 고치지 않는 것: 봉인 문서(`docs/rules/MANIFEST.md` 등재), 크로스워크 봉인, 4칸 사전, **기존** 등록 영수증·승인/rejected/재결속 기록·`alive/` 영수증(추가만 가능, 기존 항목 수정 금지), `.github/workflows/r2-archive-assets-copy.yml`, `tools/ci/r2-changed-images.sh`, `tools/ci/archive-pages-image-r2-gate.mjs`, 그림 파일(커밋 금지), `.claude/settings.local.json`.
- 손으로 고치지 않는 것(빌더·등록기가 만드는 파일): `archive/data/archive2-catalog.json`, `question_metadata.json`, identity map, 4slot 색인 등. 이런 파일이 낡았다면 공식 빌더를 찾아 그 방법을 보고에 적는다(직접 재생성·커밋은 지시서가 허용한 경우만).
- Worker 번들에 들어가는 파일은 읽기만: `archive/archive2-canonical.js`, `archive2-core.js`, `archive2-history.js`, `archive2-output-contract.js`, `archive2-output.js`, `mixer-selector.js`, `apmath/worker-backup/**`. 이 파일을 고쳐야만 풀린다면 고치지 말고 그 사실을 보고한다.
- 다른 라인이 지금 고치는 중이라 건드리지 않는 것: 시험지 배치 엔진(`archive/engine.html`, `mixed_engine.html`, `exam-render-executor.js`, `equal-slot-engine.*`, `layout-authority.js`, `layout-materializer.js`, `layout-planner.js`, `solution-render-executor.js`), 오답 엔진·클리닉·오답 화면, "?" 도움말, `apmath/playground/`, SVG 엔진 `archive/tools/geometry-equation/**`, 단원 묶음표의 공간좌표(H22-GE-04) 건.
- 다른 라인의 PR이 같이 고치는 공용 파일: `tests/test-inventory.json`, `tools/archive-pages-release-manifest.json`, `tools/ci/archive-ci-scope.mjs`. 꼭 필요할 때만 최소로 고친다. 새 테스트 파일이 필요하면 `tests/<이름>.test.js` 로 둔다(자동 실행, 목록을 손대지 않아도 됨).
- git: 강제 push·rebase·amend 금지, pre-commit 훅 건너뛰기 금지, LF 유지. `python -` 금지(스크립트는 파일로). 임시 파일은 저장소 밖 `D:\AI_WS\tmp\main-green\<묶음 이름>\` 에.
- 시험지 문항 내용을 외부 서비스로 보내지 않는다.

## 끝낼 때
1. 관련 테스트가 통과하는지 직접 돌려 확인한다(통과하지 않으면 왜인지 적는다).
2. 커밋한다. 메시지 끝에 `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.
3. 브랜치를 `git push -u origin <브랜치>` 로 올린다. **PR을 만들지 않고 병합하지 않는다**(검수 뒤 오케스트레이터가 한다).
4. 보고(한국어, 25줄 이내): ① 원인(사실, `file:line`) — 실제 결함인지 고정 테스트인지 ② 바꾼 파일과 줄 수 ③ 돌린 테스트와 결과 ④ 돌리지 못했거나 확인하지 못한 것(NOT_RUN) ⑤ 위험·남은 일 ⑥ 브랜치 이름과 전체 head sha ⑦ PR 본문에 쓸 3~6줄 요약.
막혔으면 억지로 고치지 말고, 알아낸 사실과 선택지를 보고한다. 시간은 60분 안팎을 목표로 한다.
