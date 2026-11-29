# 배치 통일·클리닉 세션 결과·인계 (2026-11-29, 22:20 KST 마감)

이 문서는 인계 브랜치 `docs/layout-unify-handoff-20261129`의 `docs/operations/layout-unify-handoff-20261129/README.md`입니다(main에 병합하지 않음, PR 없음). 이 PC의 원본은 루트 `.tmp\handoff\fable-sunday-layout-unify-result.md`입니다.

## 0. 다음 창이 읽을 순서

1. 이 문서 §1(상태 표) → §2(작업 목록) → §3(지키는 것). 여기까지 읽으면 바로 이어 갈 수 있습니다.
2. 원장 결정 원문: `clinic-archive-design-20261129.md` §6·§7 (이 문서 §4에 요약).
3. 클리닉 출제 설계: `clinic-archive-issue-design-20261129.md` (§3 중복 정리, §6 PR 나누기).
4. 원 지시서: `fable-sunday-layout-unify-brief.md` (+ `-addendum.md`).
5. 도구: 같은 폴더 `tools/` (§9).

## 1. 상태 표

### 미병합 (이어받을 것)

22:16까지 올린 PR은 전부 병합됐습니다. 아래 6개는 **21:58에 시작해 22:20에 커밋·푸시로 끊은 작업**입니다(작업자 Opus, **별도 검수 없음** — 다음 창이 검수 뒤 PR·병합). 모두 main(db2605be27 부근) 기준 브랜치이고 PR은 없습니다. 같은 때 시작한 일곱 번째(반 공통 모수)는 검수 PASS로 병합됐습니다(#3676). 작업자별 자세한 보고는 §10.

| 일 | 브랜치 | 상태 (마감 기준) | 다음 할 일 |
|---|---|---|---|
| 도움말: 아카이브 클리닉 란(보기·출제) + 문제지 만들기 생성 이후 단계 | `claude/help-archive-clinic-20261129` | 커밋 9f404c5c33 푸시. **클리닉 란(보기 4장·출제 5장) 끝, 문제지 만들기 이후 단계는 미착수.** 검수 없음. help 테스트 12/12 | 검수(화면에서 "?" 겹침·내용 대조) → PR → 병합 |
| 도움말: APMS 서랍 메뉴 + 출제 흐름 | `claude/help-apms-drawer-20261129` | 커밋 eb4a62583a 푸시. 기본 화면(선생님·원장)·클리닉 출력 센터 카드. **메뉴 4개 설명은 짐작(아래 보고).** 검수 없음. help 테스트 12/12 | 같음 |
| 도움말: 학생 포털 들어가기·홈 | `claude/help-student-home-20261129` | 커밋 ec9e20cbee 푸시. 로그인 3장·홈 5장. 포털 버전 2026.11.29.3 → .4. 검수 없음. 관련 테스트 통과 | 같음(서비스 워커·버전 표기 확인) |
| 오답 엔진 휴대폰 화면(≤640px) 그림 크기 규칙 | `claude/wrong-print-phone-figure-20261129` | 커밋 c71fcf0d1a 푸시(`apmath/wrong_print_engine.html` +18줄). 검수 없음. 관련 테스트 14개 통과 | 검수(폭 390 전/후 그림) → PR → 병합 |
| 단원별 기출 작은 결함 2건(보충 샤드 실패 반복 요청, 소단원 줄 숫자) | `claude/unit-past-small-fixes-20261129` | 커밋 a71106c102 푸시. **1번(실패 기억 + 안내·다시 시도)만, 화면 확인 못 함. 2번은 미착수(원인 짐작만).** 검수 없음. 관련 테스트 129/129 | 검수 → PR → 병합 |
| 클리닉 출제에 유사 문제 포함 — 첫 단계(추천 계산을 공용 모듈로 + 테스트) | `claude/clinic-issue-similar-20261129` | 커밋 68fc8a3fbc 푸시. **계산 + 테스트까지 끝, 화면은 미착수.** 검수 없음. clinic 테스트 114/114 | 화면(학생별 "유사 n개 더하기 / 목표 n문항까지") 붙이기 → 로컬 Worker로 실제 출제 확인 → 검수 → 병합 |

### 오늘 운영 병합한 것

| 묶음 | PR | 병합 |
|---|---|---|
| 클리닉 학생상세 출제일·1달 숨김 | #3592 | 병합 |
| 문제 모드 배치 통합(원본 열기·문제지 만들기, 쪽당 1·2·4·6·8) | #3594 | 18:54 e94083f123 |
| 아카이브 "클리닉" 란(보기) | #3595 | 18:43 79ed5c2dc4 |
| 오답 엔진 문제 배치 통합 + 그림 한 장 실패가 묶음 전체를 막지 않게 | #3602 | 19:07 4fda20c7cc |
| 해설 배치 통합 1단계(문제지 만들기 → 원본 열기와 같은 길) | #3605 | 19:13 52c3a725eb |
| "?" 도움말 공용 모듈 첫 묶음 | #3598 | 19:30 39a10464b7 |
| Pages 배포 관문 시간 초과 수리(3분→6분, 이후 리팩토링 창 #3621이 한도 제거) | #3615 | 19:41 b63717e0e9 |
| 클리닉 출제 로직 공용 모듈(`shared/clinic/clinic-issue-core.js`) | #3611 | 20:01 1439c8ba2d |
| 단원별 기출 넓히기(기하·미적분Ⅱ, 기출→유사→유형→문제집→교과서) | #3600 | 20:10 c18155a3f5 |
| "단원별 기출" 이름 하나로(오류 안내 2곳·파일 이름표 1곳) | #3647 | 20:58 6e16225f01 |
| 아카이브 클리닉 란에서 출제(학생별·반 공통) + 기간 규칙(1달 기본·더 보기 45일·그 이전 숨김) | #3637 | 21:03 3fbefacdd9 |
| 오답 클리닉 문제지에 `<p>`가 글자로 찍히던 것 수정 | #3659 | 21:17 7c6a1f3adf |
| 아카이브 출제 화면에 학년 공통 오답 | #3653 | 21:32 f5969ebb52 |
| 학생에게 안 가는 클리닉 출력 두 길 삭제(APMS 바구니 `클리닉지 출력`, 저장 실패 시 임시 출력) | #3660 | 21:37 20f86cd37f |
| 반·학년 공통 오답을 문항 UID로 집계(같은 문항 한 번만) | #3669 | 21:46 b12bfd54e9 |
| 출제 성공 때 뜨던 거짓 "팝업 차단" 안내 제거 + 유형 클리닉도 UID 집계 | #3673 | 21:49 ac79929b94 |
| 학생 클리닉 입구 테스트의 `?v=` 글자 고정 → "한 주소로 부른다" 검사 | #3675 | 22:08 b947a91180 |
| 반 공통 오답의 모수를 "그 문항을 본 학생" 합집합으로 + 공통 목록 테스트 보강(검수 PASS) | #3676 | 22:16 497d92d033 |

배포: Pages 배포 성공 확인은 a957c511(run 46255510497, 20:15경: #3602·#3605·#3598·#3611 포함)까지. **#3600 이후 병합분(#3600·#3647·#3637·#3659 …)을 담은 Pages 배포는 확인하지 못함**(등록 스냅샷 커밋이 생기면 시작됨) — §2 B. Worker 배포는 #3595·#3594 성공 확인(그 뒤 PR은 Worker 파일 변경 없음).

## 2. 작업 목록 (이어서 할 것, 순서대로)

### A. 클리닉 (원장 최우선: "APMS 클리닉 기능이 그대로 아카이브로 오면서 정리")

- [ ] **§1 미병합 6건 마무리** — 표의 "다음 할 일"대로. 순서 권고: 휴대폰 그림 크기(학생이 바로 겪음) → 도움말 3건 → 단원별 기출 → 유사 포함(화면 붙이기).
- [x] UID 집계(원장 21:17 "옛방식은 가고 지금 방식으로 가야지 uid집계로") — #3669·#3673·#3676 병합. 남은 작은 것: 유형 클리닉 반 범위의 모수(§10 "병합된 것의 후속").
- [ ] **PR3 — 유사 문제 포함**(설계 §6 PR3): 학생별 "유사 n개 더하기 / 목표 n문항까지 채우기". 첫 단계(추천 계산을 공용 모듈로)는 `claude/clinic-issue-similar-20261129` — §1 표와 맨 아래 갱신 기록의 작업자 보고("다음 단계")부터 읽고 화면을 붙임. 완료 기준은 설계 문서.
- [ ] **PR4 — APMS 입구를 아카이브로**(설계 §6 PR4): 서랍·반 화면 단추·월간 오답 줄·시험 결과 화면·학생 상세의 클리닉 입구가 `workspace.html?view=clinic&issue=1&clinic_class=…`을 열게. 그 전에 원장 확인이 남은 것: 유형 출제(최다빈출·최다오답·단원별), 선택 문항 시험 배정, 추천클리닉 반복 운영을 **쓰는지**(학생에게 가는 길이라 오늘은 지우지 않았음) / 학생 스스로 공부 기록(오답 다시 풀기·유사 풀어보기)을 선생님 클리닉 화면에 묶을지.
- [ ] 작은 것
  - (닫힘 #3673) 성공해도 뜨던 "팝업 차단을 해제하세요": `noopener`는 두고 거짓 안내만 없앰. 실제로 팝업이 막히면 따로 알려 주지 않음(출제는 저장됐고 낸 클리닉은 목록의 문제·해설 단추로 다시 열 수 있음). 차단을 정확히 알려 주고 싶으면 `noopener` 없이 열고 `win.opener = null`로 바꾸는 길이 있으나 인쇄 창이 APMS와 같은 프로세스를 써 느려질 수 있음.
  - `apmath/css/ws-clinic.css:174,182,238–242,284`에 남은 안 쓰는 바구니 CSS(`.ws-clinic-basket*`), `apmath/wrong_print_engine.html:246`의 이제 쓰는 곳 없는 `AP_CLINIC_PRINT_PAYLOAD` 읽기(인쇄 레이아웃 테스트 시작 파일이 쓰는지 확인 뒤).
  - `tests/three-engine-fast-parity.cjs`는 이름에 `.test.`가 없어 `tests/test-inventory.json` 어느 칸에도 없음(리팩토링 창에 알릴 것).
  - 로컬 하네스 한정: `schema.sql`에 마이그레이션 열(`teacher_name`, `history.assignment_id`)이 없어 `student-portal/home`이 500 → 학생 포털 목록 화면을 로컬에서 끝까지 못 봄. 하네스가 마이그레이션도 적용하게 하면 풀림.
  - 자료: `19_신흥중_2학기_중간_중2_수학.js` 문항 글 맨 앞에 원본 번호("3. 다음…")가 남아 있음.
  - 보기 화면의 기간: 출제 화면만 1달·45일 규칙을 적용했고, 보기 화면의 "출제 후 1달이 지난 클리닉 · 보기(전부)"는 그대로 둠(오래된 미제출을 찾아볼 수 있게 — 메인 판단). 원장이 보기도 45일에서 자르길 원하면 `archive/archive2-clinic-model.js`의 보기 쪽 `isOld` 규칙.

### B. 배포 확인 (작음)

- [ ] `gh run list --workflow "Archive Pages Release" --limit 5` — c18155a3f5(#3600) 이후를 담은 실행이 success인지만 확인. **병합·배포를 막는 것은 아카이브리팩토링 창 담당**이라 실패하면 고치지 말고 run 번호와 한 줄만 넘김(그 창 인계: 브랜치 `docs/refactor-handoff-20261129`). 성공하면 학생 사이트에서 단원별 기출(고2 기하 공간좌표)과 클리닉 란을 한 번 열어 봄(로그인·저장·출제 단추는 누르지 않기).

### C. 단원별 기출 후속 (#3600 병합됨)

- [ ] 작은 것: 보충 샤드 받기 실패 시 클릭마다 다시 요청함(화면은 안 깨짐), 기하 공간좌표 소단원을 펼치면 유형은행 문항이 줄에 안 보임(단원 칸으로 고르면 됨), 유형 값이 없는 기출은 초안 힌트를 유형으로 쓰지 않음.
- 원장 결정으로 닫힘: 이름은 "단원별 기출" 하나(#3647), "유사 더 만들기 요청" 단추는 만들지 않음.

### D. 해설·정답 배치 통합 나머지

- [ ] 2단계: 옛 사본 삭제 약 −800줄 — `engine.html renderSolLegacy`(약 265줄)·`renderAnsLegacy`, `mixed_engine.html` 옛 `renderSol`/`renderAns` 본문(그중 71줄은 도달 불가), 실행기의 observed 길(약 270줄), `layout-authority.js`의 `planLegacySolutionLayout`·`observeLegacySolutionDomLayout`. 고정 테스트 10여 개(archive-render-authority-adapter, archive-legacy-browser, archive-layout-browser, archive-question-image-map-regression:263, layout-authority.test 등)를 성질 검사로. 원본 열기의 `renderer=legacy`·`screenRuntime=legacy` 대체 경로를 어떻게 할지 먼저 정함.
- [ ] 3단계: 오답 엔진 해설(`renderComposed` 207줄) → 같은 진입점(`deps.makeSolutionBox`, 학생·구역별 쪽 묶음, 양면 빈 쪽 홀짝, 24문항 체크포인트 주의). 같이 볼 것: 오답 클리닉 인쇄에는 시험지 인쇄의 스풀 대책(safePrint의 대기·이미지 불투명 치환)과 대기 제한이 없음(리팩토링 창 조사).
- [ ] 두 HTML의 해설 CSS와 `makeSolutionHtmlChunks`를 공용으로(두 화면 문항 자리 일치 599/697을 올리는 길).
- [ ] 정답 모드: 세 화면이 이미 `APAnswerRenderExecutor.render` 하나. `fitAnswerPages`가 원본 열기·문제지 만들기에 같은 내용으로 따로 있음 → 공용으로.

### E. 출력 캐시 브라우저 테스트 1건 (내 #3594에서 생김, 원인 미확정)

- [ ] `tests/archive2-output-cache-browser.cjs`의 `pending-exam-image-cancellation`(문제지 만들기 쪽당 1, 정답 → 문제 모드가 그림 받는 중 → 정답으로 복귀)이 `OUTPUT_PERFORMANCE_FAILED`. 일반 경로 재현(`tools/session/cachedbg.cjs <repo> <exam>`)에서는 캐시가 쓰임(HIT) → 테스트 하네스의 봉투·그림 고정물 조건에서만 나는 것으로 추정. 학생 피해 없음(같은 화면을 한 번 더 그림). 재현: `NODE_PATH=<playwright-core가 있는 node_modules> CHROME_BIN=<chrome> node tests/archive2-output-cache-browser.cjs`.

### F. 그 밖

- [ ] 사용설명서 다음 묶음: APMS 서랍 메뉴·출제 흐름, 학생 포털 홈·로그인, 문제지 만들기의 생성 이후 단계(교체·저장·출력), 아카이브 클리닉 란(출제 화면 포함).
- [ ] 자료 수정: 17 서울가산중 1학기 중간 중3 22번 표를 HTML 표(AP Table Engine)로.
- [ ] 정본 후속(원 지시서의 마지막 항목) — 손대지 않음.

## 3. 지키는 것 (이 라인의 고정 조건)

- 운영 API·운영 D1에 요청하지 않는다. 로그인·저장·출제 단추를 운영에 누르지 않는다. 실제 계정 로그인 금지.
- 화면 확인은 로컬 정적 서버 + 헤드리스 Chrome. 지시서(작업자·검수자·재개 메시지 모두)에 글자로 적는다: `serviceWorkers: 'block'`, `context.route`를 page가 아니라 **context**에 걸어 로컬 밖 요청은 전부 가짜 응답 또는 abort, "새는 요청 0건"을 먼저 확인하고 숫자를 보고에. (오늘 한 번 이 문구가 빠진 재개 지시로 운영 Worker에 읽기 GET 3건이 샜음 — 가짜 토큰, 404.)
- 로컬 한정 허용: `wrangler dev`/Miniflare(로컬 D1·R2 에뮬레이션)와 로컬에 심은 시험 계정 로그인. 금지: `--remote`, `wrangler deploy`, 운영 마이그레이션, 실제 계정, 저장소에 로그인 우회 코드. 시험 계정 값은 저장소 밖에만 두고 보고·커밋에 적지 않는다. Cloudflare 인증을 요구하면 멈추고 보고.
- 루트 체크아웃은 main 전용(편집·커밋·브랜치 전환 금지). 작업은 자기 워크트리에서. 강제 push·rebase·amend 금지, pre-commit 훅 건너뛰기 금지, LF 유지.
- 시험지 원본 JS·봉인 문서·영수증·승인 기록·그림 파일을 고치지/커밋하지 않는다. `.github/workflows/r2-archive-assets-copy.yml`·`tools/ci/r2-changed-images.sh`·`tools/ci/archive-pages-image-r2-gate.mjs` 건드리지 않는다. `safePrint`의 대기와 이미지 불투명 치환을 줄이지 않는다.
- **CI·배포 관문·워크플로 파일(`tools/check-archive2-runtime.cjs`, `tests/archive2-runtime-preparation.test.cjs` 포함)은 아카이브리팩토링 라인 것** — 막히는 것을 보면 고치지 말고 run 번호와 한 줄만 넘긴다(오늘 #3615로 겹친 적 있음).
- Worker 번들(`apmath/worker-backup/**`)을 고치면 PR 본문 첫 줄 "병합 즉시 Worker 자동 배포".
- "고정 없음": 값(바이트·해시·`?v=`·개수) 고정 검사가 막으면 성질 검사로 바꾼다. 검사를 건너뛰게 만들지 않는다.
- 전체 테스트(`tools/run-tests.js`)·`tools/check-archive2-runtime.cjs`는 이 라인 PC에서 돌리지 않고 관련 테스트만. 검수 끝난 코드 PR은 CI를 기다리지 않고 각 라인이 직접 병합. 병합된 내 워크트리는 untracked 확인 뒤 바로 삭제.
- 수정은 작업자(오늘은 Opus), 검수는 다른 인스턴스. 위치를 아는 20줄 안팎 수정은 메인이 직접. 보고는 한국어로 짧게.

## 4. 원장 결정 모음 (오늘, 원문)

- 18:35 클리닉: "클리닉에서 학생별로 반별로 출제할 수 있는 거지. 그러니까 APMS에 있는 클리닉 기능이 그대로 오면서 좀 더 세련되게 UI UX가 다듬어져야 되고 정리가 되는 거야." / "그래야지 학생들이 자기가 틀렸던 문제를 한 번 더 풀 수 있고 그에 대한 유사 문제도 풀 수 있잖아. … 그걸 모아가지고 한꺼번에 선생님이 출제도 할 수 있게."
- 20:43 "1. 학년 전체나 반 전체 오답은 쓸 일 있음. 학생에게 안가는건 없애버려 / 2. 1달이면 될 듯. 최대 1.5달 그 이전은 숨겨도 됨, / 3. 단원별 기출로 통일, 단추는 누가 누르는건데"
- 21:17 "옛방식은 가고 지금 방식으로 가야지 uid집계로"
- 21:20 "22시 20분까지 하고 브랜치에 일괄 커밋 푸시해버려 그게 깔끔할 듯 이어받기에 / 문서랑 작업 목록들까지 다 올려버려서 바로 이어가게"
- (리팩토링 창을 통해 20:45) "인계 브랜치를 만들어서 커밋 푸시 해놔야 다른 컴에서도 작업가능함."

## 5. 한 것 (확인 근거)

### 5-1. 문제 모드 배치 계획기 한 벌 (#3594)
- 길: `renderExam` → `APExamRenderExecutor.render` → `APEqualSlotEngine.render`, 칸 배정은 새 `archive/layout-planner.js`. 쪽당 4의 출력은 그대로(쪽 DOM 동일 10/10). 옛 사본 약 1,440줄 삭제.
- 전후 비교 245건(30개 × 쪽당 4·2·6·8 × 두 화면 + 문제지 만들기 쪽당 1 × 5): 전부 열림, 번호순, 빠짐 0, 잘림 0.
- 인쇄 경로(dry-run): 원본 열기 쪽당 8(5쪽)·문제지 만들기 쪽당 6(6쪽) 오류 없이 변환(그림 자체는 눈으로 못 봄).
- 서버 PDF: 쪽당 4가 아닌 PDF만 다시 만들어지게 판본 문자열 추가(`exam-pdf.js`).

### 5-2. 오답 엔진 (#3602)
- `renderMeasuredExamPages`가 늘 `APExamRenderExecutor.renderComposed` → 같은 칸 엔진(학생·구역별 자동 승격). 옛 사본 약 160줄 삭제.
- 운영에서 열리지 않던 묶음(17 서울가산중 22번이 든 학생 묶음)이 열림. 그림 크기 규칙을 오답 엔진도 씀. 그림 한 장이 안 받아져도 묶음 전체가 실패하지 않음.

### 5-3. 해설 배치 통합 1단계 (#3605)
- 문제지 만들기의 해설이 원본 열기와 같은 길(먼저 재고 → 순수 계획 → 그리기). `mixed_engine.html` 11줄.
- 전후 비교 35건: 나빠진 것 0. 25 왕운중 2기말 중2 20번이 "담지 못했습니다" → 전부 보임.
- 달라지는 것: 문제지 만들기 쪽당 1의 해설이 한 단 → 두 단(원본 열기와 같음).

### 5-4. 클리닉
- #3592: 선생님 오답클리닉-학생상세에 출제일, 출제 후 1달 지난 것 숨김.
- #3595: 아카이브 사이드바 "클리닉" → 반 → 학생 → 출제 목록, 출제별 보기. 주소 `?view=clinic&clinic_class=<반>`.
- #3611: 출제 로직을 공용 모듈로(옮기기 전과 payload 동일 11개 비교).
- #3637: 아카이브 클리닉 란 "새 클리닉 출제"(`&issue=1`): 받을 학생 → 시험 → 학생별/반 공통 → 제목·요약 → 미리보기 → 출제. **검수(Opus) PASS**: 로컬 Miniflare(Worker 전체 + 로컬 D1·R2)에서 시험 계정으로 실제 출제 → D1 행 확인 → 학생 포털 API에 보임 → 문제지 열림. 실패(500·연결 끊김) 때 "학생에게 가지 않았습니다" 안내·선택 유지·행 수 그대로, 두 번 눌러도 1건. 아카이브 본문 = 공용 모듈 결과. 새는 요청 0건. NOT_RUN: APMS 출력 센터 화면에서의 직접 출제(본문 비교로 대신), 학생 포털 목록 화면(§2 A 작은 것).
- #3653: 출제 화면 1단계에 학생별·반 공통·**학년 공통**. 학년 공통은 `GET exam-sessions/by-grade`(APMS와 같은 주소·기간 창)로 학년 자료를 받아 공용 모듈 `buildPayload(mode:'grade')`로 본문. 받을 학생을 반별로 묶고 "학년 전원 / 이 반만", 요약에 "몇 반 · 몇 명에게 갑니다". **검수(Opus) PASS**: 로컬 Worker로 실제 출제 → set의 mode·scope가 grade, 두 반 학생 5명 모두 같은 문항의 packet, 다른 학년 학생 섞임 없음, 둘째 반 학생 포털에 보임, `by-grade` 500·끊김 때 안내 + 출제 잠김 + 다시 시도로 복구, 더 보기 경합에서 늦은 응답이 덮어쓰지 않음, 학생별·반 공통 회귀 없음. 새는 요청 0건. 그림 `D:\AI_WS\tmp\clinic-grade-review\shots\`.
- #3660: 학생 포털로 가지 않던 두 길 삭제(원장 "학생에게 안가는건 없애버려"). ① 유사문항 바구니의 `클리닉지 출력` — 출구가 그것 하나뿐이라 담기 단추·바구니 칸·관련 함수 36개도 함께(`apmath/js/core.js` −436줄, `ws-clinic-similar.js` −113줄). 유사문항 보기는 [오답 문항 | 유사문항 추천] 보기 화면으로 남음. ② 출제 저장 실패 때 자동으로 넘어가던 임시 출력 — 이제 인쇄 창을 열지 않고 "출제 저장에 실패해 학생에게 가지 않았습니다. 다시 눌러 주세요." 안내만, 선택 유지. **검수(Opus) PASS**: 지운 함수의 남은 호출 0건, 가짜 성공 응답에서 일반·유형 출제 모두 `?set=` 인쇄 창, 500·끊김에서 새 창 0개 + 안내 + 동기화 대기열 비어 있음(나중 중복 출제 없음), 관련 테스트 59/59, 새는 요청 0건. 그림 `D:\AI_WS\tmp\clinic-drop-review\`. NOT_RUN: `three-engine-fast-parity.cjs` 남은 약 8건(5분 제한, 바뀐 clinic-mixed 6건은 PASS), 휴대폰 폭.
- #3669: 공용 모듈 `getWrongItemSourceKey(item, ctx)`의 키 순서를 `uid:` → 출처 확정 원본 파일+순번/번호 → `file:<시험 파일>|no:n` → `exam:<이름>|<날짜>|no:n`으로. 응시·배정마다 달라지던 `origin:` 키 삭제, 메타 해시가 달라도 같은 UID면 한 줄. 결과 기록에 UID가 없으면 `exam_blueprints`의 (시험 파일, 번호) → `source_question_uid`로 집계용 UID를 찾음(집계 키에만 쓰고 문항의 출처 기록에는 올리지 않음 — `apms-clinic-uid-refresh`·`clinic-archive2-identity` 계약). **검수(Opus) PASS**: 로컬 Worker 같은 자료로 학년 공통 10개(실제 7) → 7개, 반 공통 7 → 6, 학생별 4/1/2 그대로, 화면 요약 = D1 packet_items = 서로 다른 문항 수, 오답 수·모수 맞게 더해짐, 잘못 합쳐지는 길 없음(blueprint UID는 Worker가 파일+순번으로 만듦), 빠지는 문항 없음, blueprint UID 길도 화면으로 확인. 달라지는 것: 같은 학생이 같은 시험을 두 번 응시했으면 같은 문항이 한 번만.
- #3673: 거짓 팝업 안내 제거(위 작은 것 참고) + 유형 클리닉 감싸개 두 곳(`clinicPrintDedupeWrongItemsBySource`, `clinicPrintBuildClassWrongItems`)에 ctx를 넘겨 유형 클리닉도 같은 UID 기준. 메인이 직접(4줄 + 단언 1줄), clinic 테스트 110/110, 화면 확인 NOT_RUN.
- #3659: 오답 엔진 `wrapLatex`가 살려 둘 태그에 `<p>`가 없어 문항 글의 `<p>`가 글자로 찍히던 것(원본 시험지 111개 해당). 같은 클리닉 전/후: `<p>` 글자 문제지 18→0, 해설지 78→0, 수식·보기 수 그대로. 보여 주는 쪽 수정이라 이미 저장된 클리닉도 바르게 보임.

### 5-5. 도움말 (#3598)
- `shared/help/`(공용 모듈 + 화면 키별 내용 파일). 붙인 화면: 아카이브 홈·학교별 기출·문제지 만들기 / APMS 원내평가·OMR / 학생 포털 시험지 목록·틀린 번호 체크·제출 결과·유사·오답 풀기. "?" 자리는 다른 단추와 겹치지 않는 자리를 스스로 고름.

### 5-6. 단원별 기출 (#3600, #3647)
- 기출 → 유사 → 유형 → 문제집 → 교과서 순으로 모자란 만큼 채움, 칸에 "기출 수 +그 밖 수"·"기출 부족" 표시, 유형 다양화·연도 돌림, 원본–유사 짝 중복 방지. 보충 샤드는 기출이 모자랄 때만 받음(첫 화면 요청 수 main과 동일).
- 확인: 고2 기하 공간좌표 20문항(기출 3 + 유형 17), 미적분Ⅱ 여러 가지 적분법 20문항(기출 1 + 유형 19).

### 5-7. 배포 관문 수리 (#3615) — 리팩토링 창과 겹침
- 묶음 전체 3분 한도에서 반응 시간 검사 3파일이 106~119초를 써 `spawnSync ETIMEDOUT`. 한도만 6분으로. 같은 때 리팩토링 창이 #3616/#3621(한도 제거)을 올리던 중이었음 → 이후 이 파일들은 이 라인이 건드리지 않음.

## 6. 알려 둘 것 (결함·바뀐 시험지)

- 17 서울가산중 1학기 중간 중3 22번(한 단보다 넓은 11칸 제곱근표): 문제 모드에서 가로에 맞춰 줄고(글자 8.3px) LAYOUT_OVERFLOW 알림. 해설 모드는 6.07px. 근본 수리는 자료 수정(§2 F).
- 23 매산여고 2기말 고2 확통 5·6번 해설: 문제지 만들기에서만 글자 7.97px(원본 열기 11.3px). 표준정규분포표 자연 폭이 문제지 만들기에서 348px(원본 열기 331px) — 17px 차이의 원인 미확정.
- 오답 엔진 휴대폰 화면(≤640px)은 그림 크기 규칙이 아직 옛것(`figure-size.css`의 미디어 조건).
- 도움말: 폰에서 오른쪽 끝이 단추로 찬 화면은 "?"가 화면 중간 높이에 놓여 설명 글 끝을 조금 가릴 수 있음.
- 엔진 PR 셋(#3594·#3602·#3605)은 메인이 직접 만들고 측정 도구로 확인했으며 별도 검수 에이전트의 PASS는 받지 않았음.
- main에서 물려받은 테스트 빨강은 아카이브리팩토링 창이 가져감.

## 7. 되돌리는 법

- 각 PR 하나를 되돌리면 됩니다(자료 변경 없음). #3594를 되돌리면 서버 PDF 판본 문자열도 돌아가 예전 PDF를 다시 씁니다.
- 해설 통합만 끄기: `mixed_engine.html`의 `layoutPlannerMode`를 `'observed'`로(한 줄), 또는 주소에 `&layoutPlanner=observed`.

## 8. 작업 폴더·브랜치

- 이 PC의 작업 폴더(`D:/AP-worktrees`): §1 표 6개 브랜치의 폴더가 그대로 있음 — `help-archive-20261129`, `help-apms-20261129`, `help-student-20261129`, `wrong-phone-fig-20261129`, `unit-small-20261129`(git 무시 파일 `archive/data/question_metadata.json`을 루트에서 복사해 둠 — 커밋 대상 아님), `clinic-similar-20261129`. 이 PC에서 이어 가면 그대로 쓰고, 병합되면 지움. 그 밖의 내 폴더는 병합 뒤 전부 삭제했음(인계 브랜치용 `handoff-20261129`는 마감 때 삭제).
- origin에 있는 내 미병합 브랜치: §1 표의 6개 + 이 인계 브랜치. 다른 PC에서는 `git fetch origin <브랜치>` 뒤 `git worktree add <폴더> origin/<브랜치>`로 이어 갑니다.
- 남의 것(건드리지 않음): `refactor-*` 워크트리, 루트 `.claude/worktrees/refactor-main-20261124`.
- 새 워크트리에는 git 무시 생성 파일 `archive/data/question_metadata.json`(105MB)이 없어 그것을 읽는 테스트 몇 개가 ENOENT로 실패합니다(수정과 무관) — 루트 체크아웃의 파일을 복사하거나 CI에 맡깁니다.

## 9. 도구 (`tools/`, 경로는 이 PC 기준이라 다른 PC에서는 스크립트 위쪽 경로를 고쳐 씀)

- `tools/clinic-issue-verify/`: 로컬에서 Worker 전체를 띄워 실제 출제를 끝까지 보는 하네스. `server.cjs`(Worker를 esbuild로 묶어 Miniflare + 로컬 D1·R2, schema.sql 적용, 자료 심기), `drive.cjs`(APMS 로그인 → 아카이브 클리닉 란 출제), `compare.cjs`(아카이브 본문 vs 공용 모듈 결과), `student.cjs`(학생 포털), `regress.cjs`(보기 흐름 회귀), `pshots.cjs`(`<p>` 전/후). **`creds.json`은 올리지 않았습니다**: `{ "login_id": …, "password": …, "student_pin": … }`을 저장소 밖에 직접 만들어 씁니다(로컬 시험 계정, 아무 값). Worker 묶음에는 `apmath/worker-backup/worker`에서 `npm ci`가 필요합니다.
- `tools/clinic-shoot/`: 가짜 응답으로 아카이브 클리닉 출제 화면을 찍는 스크립트(`shoot-issue.cjs` 학생별·반 공통, `shoot-grade.cjs` 학년 공통).
- `tools/layout-unify/`: 배치 전후 비교 — `measure.cjs base|work`, `diff.cjs`(문제 모드), `measure-sol.cjs base|work [--engine E|M]`, `diff-sol.cjs`(해설 모드). 대상 폴더는 환경변수 `WT`.
- `tools/session/`: `cachedbg.cjs`(캐시 HIT/MISS 재현), `resolve-union.cjs`(충돌을 합집합으로 풀기).
- 헤드리스 Chrome은 `playwright-core` + `channel:'chrome'`(이 PC: `D:/AI_WS/tmp/engine-robust/node_modules/playwright-core`).
- 화면 그림·측정 결과(증거)는 git에 올리지 않았습니다: 이 PC `D:\AI_WS\tmp\{clinic-issue-verify,clinic-issue-ui,clinic-grade,clinic-grade-review,clinic-drop-review,layout-unify,unit-pool-build,help-module}\`.

## 10. 갱신 기록

- 18:25 초안 → 19:45 엔진 PR 셋·도움말 병합 반영 → 20:30 #3611·#3600 병합, 작업 폴더 정리.
- 20:50 원장 결정 3건 → 작업자 둘 시작. 20:58 #3647, 21:03 #3637, 21:17 #3659 병합.
- 21:20 인계 브랜치 방식으로 전면 다시 씀(읽을 순서·상태 표·작업 목록·지키는 것·도구).
- 21:32 #3653, 21:37 #3660, 21:46 #3669, 21:49 #3673 병합 → 21:50 기준 내 PR 전부 병합.
- 21:58 원장 "30분동안 더 할 수 있는 거 없나? 병렬로 돌려도 이것밖에 못한거야?" / "22시 30분까지만 커밋 푸시하면 돼 최대한 많이" → Opus 작업자 7명을 한꺼번에 시작(§1 표), 22:20에 커밋·푸시로 끊음. 작업자별 보고는 아래.

### 작업자 보고 — 유사 포함 첫 단계 (`claude/clinic-issue-similar-20261129`, 68fc8a3fbc)
- 한 것: APMS의 유사 추천 붙이기 계산을 공용 모듈 `ClinicIssueCore`로 옮김 — `planBatchTargets`(학생별 목표: 틀린 문항 없으면 skip, 목표 이상이면 full, 아니면 need, 최대 400), `batchSummaryText`, `findSimilarBase`(`similarOf` 꼬리표), `buildRecommendationPrintItem(ctx, candidate, baseItems, verification)`(원본 확인이 VERIFIED가 아니면 null), `appendRecommendationItems(ctx, payload, getSelectedItems, getVerification)`(틀린 문항 뒤에 붙임, 같은 UID 제외, `{addedCount, addedByStudent}`), `verifyPerStudent(groups, verifyGroup, hooks)`(한 학생 실패해도 나머지 진행). APMS 쪽 `clinicPrint*` 함수는 얇은 감싸개. 새 테스트 `tests/clinic-issue-similar.test.js` 4개(목표 계산, 중복 제외, 한 학생 실패, 옮기기 직전 main의 clinic-print.js와 같은 표본으로 `deepEqual`). 5개 파일 +356/−113. NOT_RUN: 화면, 로컬 Worker 출제.
- 다음 단계(이어받는 순서):
  1. `apmath/js/clinic-print.js`의 `clinicPrintVerifyBatchRecommendations`(약 5859줄)는 아직 안 옮김. 그 반복문을 `Core.verifyPerStudent`로 감쌈. 주의: 지금 코드는 원본 복원을 마친 뒤 상태를 고치기 전에 `clinicPrintRecommendationState !== state`를 봄 → 감싸개의 `verifyGroup` 안에서 상태를 고치기 직전에 그 검사를 하고, 바뀌었으면 고치지 않고 돌아가며 `shouldStop`이 null을 돌려주게. 실패 학생 문항의 `validationErrors.set`은 `hooks.onError`로.
  2. `apmath/js/clinic-recommendations.js`는 전역 상태를 안 쓰는 UMD라 아카이브에서 바로 불러도 됨. 기대는 쪽은 clinic-print.js의 호출부(3548·3636·3687줄 `window.ClinicRecommendations.build`)와 입력을 만드는 `clinicPrintBuildPerStudentRecommendations`(약 3450줄대)·`clinicPrintLoadRecommendations`. 아카이브에서는 카탈로그와 유형 사다리를 `archive2-derive.js` 것으로 넘김(설계 §6 PR3).
  3. 아카이브 화면(`archive/archive2-clinic.js`, `archive2-clinic-model.js`) 학생별 모드에 "유사 n개 더하기 / 목표 n문항까지" 칸: `Core.planBatchTargets` → 학생마다 `ClinicRecommendations.build` → 원본 확인(clinic-print.js의 `clinicPrintRestoreRecommendationSources`·`clinicPrintFindRecommendationRecord`에 해당하는 아카이브 쪽 복원)을 `Core.verifyPerStudent`로 → `Core.appendRecommendationItems` → `buildWrongClinicRequest`. 요약 줄 `틀린 a + 유사 b`는 plan의 wrongCount와 `addedByStudent`로. payload 모양·Worker는 그대로(모자란 서버 필드는 이번 범위에서 발견 못 함).
  4. clinic-print.js나 공용 모듈을 다시 고치면 두 html의 `?v=`를 새 값으로. `clinic-common-cohort` 브랜치(또는 PR #3676 병합분)와 `clinic-issue-core.js`·`?v=` 줄에서 충돌이 나므로 main을 먼저 병합.

### 작업자 보고 — 도움말: 아카이브 클리닉 란 (`claude/help-archive-clinic-20261129`, 9f404c5c33)
- 한 것: `shared/help/content/archive.js` +106 — 화면 키 `clinic`(view=clinic)·`clinicIssue`(반이 골라졌고 issue=1). 보기 카드 4장(반·학생 고르기, 문제·정답·해설·삭제, 출제별 보기, 새 클리닉 출제), 출제 카드 5장(①무엇을 ②받을 학생 ③어느 시험 — 1달 기본·더 보기 1달 반 ④제목과 요약 ⑤미리보기 → 출제, 실패하면 "학생에게 가지 않았습니다"). `archive/workspace.html` 내용 파일 `?v=` 1줄, `tests/help-module.test.js` 선택자 찾는 목록에 `archive2-clinic*.js` 추가. 화면 4장(PC·폰 × 보기·출제) "?" 겹침 0, 가로 넘침 0, 새는 요청 0건. 그림 `D:/AI_WS/tmp/help-archive2/shots/`.
- NOT_RUN: 가짜 클리닉 목록이 비어 문제·정답·해설·삭제 단추 짚기와 출제 실패 문구 장면은 화면으로 못 봄.
- 남은 것: **문제지 만들기의 생성 이후 단계**. 지금 `compose` 도움말에 "문제지 만들고 문제 바꾸기"·"문제지 저장하고 출력하기" 카드가 이미 있으니, 생성 뒤 툴바를 그리는 파일(`archive2-workspace.js`가 아님)을 찾아 실제 단추 이름과 맞는지 보고 빠진 단계를 더함.

### 작업자 보고 — 도움말: 학생 포털 (`claude/help-student-home-20261129`, ec9e20cbee)
- 한 것: `shared/help/content/student.js` +93 — 화면 키 `login`(카드 3장: 이름과 PIN으로 로그인, 안 될 때, 휴대폰 홈 화면에 추가)·`home`(카드 5장: 내 시험지, 최근 시험지 이어 하기, 틀린 문제 스스로 다시 풀기, 선생님이 낸 오답 클리닉, 학습 플래너·실험실). 포털 버전은 `tools/bump-student-portal-version.mjs --write`로 .3 → .4(`apmath/student/index.html`·`sw.js`·`manifest.json`·`student-version.json`). 화면(390·1366 × 로그인·홈) "?" 겹침 없음, 새는 요청 0건. 그림 `D:\AI_WS\tmp\help-student2\`.
- 화면과 맞춘 점: 로그인은 "번호"가 아니라 **이름 + 개인 PIN**. 오답 클리닉은 홈에 바로 있지 않고 "학습 기록 · 오답 복습" → "오답 클리닉". 로그인·홈은 처음 들어오면 따라 하기가 저절로 한 번 뜸(시험 입력 화면은 안 뜸).
- 병합 때 주의: main에서 다른 PR이 포털 버전을 먼저 올렸으면 버전 파일에서 충돌 — main을 병합한 뒤 `bump-student-portal-version.mjs --write`를 다시.

### 작업자 보고 — 오답 엔진 휴대폰 그림 크기 (`claude/wrong-print-phone-figure-20261129`, c71fcf0d1a)
- 원인: 오답 엔진은 휴대폰(`fit=screen`)에서도 A4 쪽을 만든 뒤 화면 폭에 맞춰 줄여 보이는데, `archive/figure-size.css:24`의 `@media not screen and (max-width: 640px)`이 휴대폰 폭에서 규칙 전체를 꺼서 쪽 안 그림이 옛 등급 규칙(`wrong_print_engine.html:112-165`)을 따름 → 같은 쪽인데 그림이 PC보다 커져 칸이 넘치고 2번 그림 아래가 잘림.
- 수정: `apmath/wrong_print_engine.html` +18줄 — 이 화면에서만 `figure-size.css`의 휴대폰 제외 조건을 실행 중에 `all`로 넓히는 작은 스크립트. `figure-size.js/.css` 값·파일은 그대로.
- 전/후(19 신흥중 1~3번, 폭 390): 쪽 안 문제 그림 285×218 → 237×182px(PC와 같음), 화면 표시 약 134×103 → 112×86px. 2번 그림 잘림 없어짐(메인이 후 그림 확인). PC 1366 문제 모드는 전/후 PNG가 바이트 단위로 같음. 그림 `D:\AI_WS\tmp\wrong-phone-fig\`. 새는 요청 0건.
- 검수 때 볼 것: 스타일시트 규칙을 실행 중에 바꾸는 방식이 괜찮은지(대안: `figure-size.css`에 오답 엔진용 조건을 한 줄 더 두기), 화면 표시가 16%쯤 작아진 것이 휴대폰에서 읽기에 괜찮은지, 해설 모드 PC 전/후, 실제 인쇄. `file://`로 열면 적용되지 않음(운영 http는 됨).

### 병합된 것의 후속 — 반 공통 모수 (#3676)
- 유형 클리닉의 **반 범위**(`apmath/js/clinic-print.js:4612` 부근 `clinicPrintGetScopeWrongItems`)는 아직 옛 모수("시험 모수 중 최댓값")를 씀. 같게 하려면 공용 모듈이 `buildClassSourceCohorts`를 밖으로 내놓고 거기서 넘겨야 함(작음).
- 공통 목록 정렬은 정답률 **높은** 순(옮기기 전과 같음). 출력 화면은 `clinic-print.js` 4666행 부근에서 고른 정렬로 다시 줄 세움.
- 한 시험 묶음 안에서 일부 응시만 `question_count`가 0인 옛 자료면, 맞힌 학생이 모수에서 빠질 수 있음(틀린 학생은 항상 들어감).

### 작업자 보고 — 단원별 기출 작은 결함 (`claude/unit-past-small-fixes-20261129`, a71106c102)
- 1번(한 것): `archive/unit-past-exams.js` +20/−3 — 보충 샤드 받기에 실패한 학년을 `supplementFailed`에 기억해 칸을 눌러도 다시 요청하지 않음. 출처 칸에 "기출 밖 문항을 더 받아 오지 못했습니다. 지금은 받아 둔 문항만 씁니다." + [다시 시도](`gridSupplementRetry()`). `unit-past-exams.html` `?v=`. 테스트 129/129.
- 1번 NOT_RUN: 실패 안내 화면, 클릭마다 요청이 늘지 않는지, 다시 시도 복구. 이유: 로컬(워크트리·루트 모두)에 `archive/data/archive2-catalog-shards-v1/`가 없어 화면이 전체 묶음 경로로 뜨고 보충 샤드 경로가 돌지 않음. 확인하려면 로컬에 샤드를 먼저 생성한 뒤 `D:/AI_WS/tmp/unit-small/shot.mjs`의 2단계(보충 샤드 abort, 칸 4번 클릭, 다시 시도).
- 2번(미착수, 코드만 읽은 판단): 소단원 줄 칸은 단원 칸과 같은 `gridCellHtml`이라 표시 문제가 아님. 소단원 숫자는 `unit-past-exams-core.js` `countGrid`(2055행 부근)가 `tree.childKeyOf(unit.key, record)`가 키를 돌려준 문항만 셈 → 유형은행·유사 문항에서는 `childKeyOf`가 빈 값을 돌려주는 것으로 보임. 고칠 곳은 중단원 tree 모듈(`treeApi().createTree`)의 `childKeyOf`가 보충 문항의 소단원 정보를 읽게 하는 것. tree 모듈과 보충 문항 필드는 아직 안 열어 봄.

### 작업자 보고 — 도움말: APMS (`claude/help-apms-drawer-20261129`, eb4a62583a)
- 한 것: `shared/help/content/apms.js` +약 165줄, `apmath/index.html` 내용 파일 `?v=` 1줄. "?"가 서랍이 있는 기본 화면과 클리닉 출력 센터에서도 보임(화면 고르는 순서: 출력 센터 → 원내평가·OMR → 기본 화면, 서랍의 `data-role="admin"`으로 원장 화면 구분). 기본 화면(선생님): 출제 흐름 카드(시험 배정 → OMR 응시 → 결과 → 클리닉에서 출제하기 → 학생 포털 클리닉) + 서랍 구역별 메뉴 한 줄 설명. 원장: 원장 서랍 구역 설명. 출력 센터: 출제 기준 → 시험 → 학생 → 미리보기 → 출제하기 5장(실패 안내 포함). 세 화면 모두 처음 들어올 때 저절로 뜨지 않음. 화면 4장(PC·폰 × 기본·출력 센터), 새는 요청 0건. 그림 `D:\AI_WS\tmp\help-apms2\`.
- **EVIDENCE_DEBT**: 메뉴 설명 중 **관리 · 시스템 동기화 · 수업자료 · 리포트 센터**는 함수 이름으로 짐작해 씀(실제 화면 미확인). 검수 때 실제 화면과 맞출 것. 원장 화면은 찍지 않음. 그림 4장 중 2장만 작업자가 직접 봄.
- 모듈 쪽 관찰(고치지 않음): 패널이 열려 있을 때 패널이 "?" 단추를 덮어 "?"를 다시 눌러 닫을 수 없음(닫기 단추·Esc로는 닫힘) — `shared/help/ap-help.js`.

- 22:20 작업자 7명 모두 커밋·푸시 완료. #3676(반 공통 모수)은 검수 PASS로 22:16 병합. 나머지 6개 브랜치는 검수 없이 origin에 있음(§1 표). 인계 브랜치 최종 푸시.

## 11. 회고 — 다음 창이 다르게 할 것

원장 평가(21:50): "생각보다 얼마 못했네 작업 목록 보니까". 지시서 목록에서 끝까지 닫은 것은 문제 모드 배치 통일과 단원별 기출 둘이고, 해설 통일·도움말·클리닉은 중간, 정본은 손대지 못했습니다. 시간이 든 곳과 고칠 점:

- **독립된 일을 처음부터 넓게 돌리지 않았다.** 저녁까지 작업자를 한 번에 2~3명만 돌렸고, 도움말 나머지·작은 결함·모듈 보강처럼 파일이 겹치지 않는 일을 마지막 30분에야 7개로 펼쳤다. 다음 창은 시작할 때 §2 목록에서 파일이 겹치지 않는 것을 한꺼번에 띄우고(상한 8), 메인은 검수 결과 확인과 병합만 한다.
- **검수 FAIL → 수정 → 재검수 왕복**이 #3598·#3600에서 각각 한 번씩 있었다(도움말 "?" 겹침, 첫 화면 받는 양). 지시서에 "실제 화면에서 겹침·첫 화면 요청 수"를 완료 기준으로 처음부터 적었으면 한 번에 갔다.
- **배포 관문을 직접 고치다 리팩토링 창과 겹쳤다**(#3615). 그 파일들은 그 창 것이다.
- **로컬에서 실제 출제를 끝까지 보는 하네스**(`tools/clinic-issue-verify/`)는 오늘 처음 만들었다. 이제 있으니 클리닉 PR은 검수가 20분 안에 끝난다.
- 엔진 PR 셋(#3594·#3602·#3605)은 메인이 직접 만들었다(245건 전후 비교 포함). 큰 수정은 작업자에게 맡기라는 규칙과 어긋났고, 그 시간에 다른 일이 멈췄다.
