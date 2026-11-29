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

| 일 | 브랜치 / PR | 상태 (22:20 기준) | 다음 할 일 |
|---|---|---|---|
| 반·학년 공통 문항을 UID로 집계(공용 모듈) | `claude/clinic-uid-aggregate-20261129` / PR #3669 (head 14c2f5a7b7) | 【마감 때 갱신】 | 【마감 때 갱신】 |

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

배포: Pages 배포 성공 확인은 a957c511(run 46255510497, 20:15경: #3602·#3605·#3598·#3611 포함)까지. **#3600 이후 병합분(#3600·#3647·#3637·#3659 …)을 담은 Pages 배포는 확인하지 못함**(등록 스냅샷 커밋이 생기면 시작됨) — §2 B. Worker 배포는 #3595·#3594 성공 확인(그 뒤 PR은 Worker 파일 변경 없음).

## 2. 작업 목록 (이어서 할 것, 순서대로)

### A. 클리닉 (원장 최우선: "APMS 클리닉 기능이 그대로 아카이브로 오면서 정리")

- [ ] **§1 미병합 3건 마무리** — 표의 "다음 할 일"대로.
- [ ] **UID 집계 확인**(원장 21:17 "옛방식은 가고 지금 방식으로 가야지 uid집계로"): 반 공통·학년 공통에서 같은 문항은 반·응시·배정이 달라도 한 번만. 기준은 문항 UID. `shared/clinic/clinic-issue-core.js` `getWrongItemSourceKey`(555줄 부근)의 `origin:${assignmentId||sessionId}` 길을 없앰. UID를 못 구한 문항도 버리지 않고 "같은 시험 파일 + 같은 번호"로 하나로. 학생별 결과는 그대로여야 함. 병합 뒤 #3653의 학년 공통 요약 숫자("학년 공통 문항 n개")가 바르게 나오는지 다시 볼 것(전에는 촬영 자료에서 15 vs 실제 11).
- [ ] **PR3 — 유사 문제 포함**(설계 §6 PR3): 학생별 "유사 n개 더하기 / 목표 n문항까지 채우기". `apmath/js/clinic-recommendations.js`를 아카이브에서 불러 공용 모듈로. 완료 기준은 설계 문서.
- [ ] **PR4 — APMS 입구를 아카이브로**(설계 §6 PR4): 서랍·반 화면 단추·월간 오답 줄·시험 결과 화면·학생 상세의 클리닉 입구가 `workspace.html?view=clinic&issue=1&clinic_class=…`을 열게. 그 전에 원장 확인이 남은 것: 유형 출제(최다빈출·최다오답·단원별), 선택 문항 시험 배정, 추천클리닉 반복 운영을 **쓰는지**(학생에게 가는 길이라 오늘은 지우지 않았음) / 학생 스스로 공부 기록(오답 다시 풀기·유사 풀어보기)을 선생님 클리닉 화면에 묶을지.
- [ ] 작은 것
  - `tests/student-exam-clinic-entry.test.js:69-71`의 `?v=` 글자 고정 → `tests/helpers/html-asset-refs.cjs`의 assertLoads(리팩토링 창 알림).
  - **성공해도 뜨는 "팝업 차단을 해제하세요"**(기존 문제, #3660 검수에서 화면으로 확인): `apmath/js/clinic-print.js` `clinicPrintOpenEngineUrl`이 `window.open(url,'_blank','noopener')`의 반환값으로 차단을 판단하는데 `noopener`면 창이 열려도 늘 null. 고칠 길 둘: (가) `noopener` 없이 열고 `win.opener = null` — 차단을 정확히 알 수 있지만 인쇄 창이 APMS 탭과 같은 프로세스를 쓸 수 있어 무거운 인쇄 그리기 동안 APMS가 느려질 수 있음 (나) `noopener`는 두고 거짓 안내만 없앰 — 실제로 차단됐을 때 알려 줄 길이 없어짐(출제 단추 → 저장 요청을 기다린 뒤 창을 열어서 요청이 길면 차단될 수 있음). 3~5줄이지만 동작 판단이 필요해 오늘은 손대지 않음. 이 함수의 `noopener`를 붙잡는 테스트는 없음.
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

- 이 PC의 작업 폴더(`D:/AP-worktrees`): 【마감 때 갱신】
- origin에 있는 내 미병합 브랜치: §1 표의 3개 + 이 인계 브랜치. 다른 PC에서는 `git fetch origin <브랜치>` 뒤 `git worktree add <폴더> origin/<브랜치>`로 이어 갑니다.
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
- 【마감 때 갱신】
