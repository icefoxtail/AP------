# Fable 일요일 세션 결과·인계 (2026-11-29)

다음 창은 이 문서만 읽고 **"이어서 할 것"** 절부터 진행하면 됩니다.
원 지시서: 같은 폴더 `fable-sunday-layout-unify-brief.md`(+ `-addendum.md`). 12번(클리닉) 설계: `clinic-archive-design-20261129.md`(§6이 원장 최신 말씀), 출제 이전 설계: `clinic-archive-issue-design-20261129.md`.
맨 아래 "갱신 기록"의 마지막 시각이 최신입니다.

## 한눈에

| 묶음 | PR | 상태 |
|---|---|---|
| 클리닉 학생상세 출제일·1달 숨김 | #3592 | 병합 |
| 문제 모드 배치 통합(원본 열기·문제지 만들기, 쪽당 1·2·4·6·8) | #3594 | 병합 18:54 (e94083f123). Pages·Worker 배포 성공 확인 |
| 아카이브 "클리닉" 란(보기) | #3595 | 병합 18:43 (79ed5c2dc4). Worker 배포 성공 확인 |
| 오답 엔진 문제 배치 통합 + 그림 한 장 실패가 묶음 전체를 막지 않게 | #3602 | 병합 19:07 (4fda20c7cc) |
| 해설 배치 통합 1단계(문제지 만들기 → 원본 열기와 같은 길) | #3605 | 병합 19:13 (52c3a725eb) |
| "?" 도움말 공용 모듈 첫 묶음 | #3598 | 병합 19:30 (39a10464b7). Opus 검수 FAIL → 수정 → 겹침 0 확인 뒤 |
| Pages 배포 관문 시간 초과 수리(런타임 검사 한도 3분→6분) | #3615 | 병합 19:41 (b63717e0e9) |
| 단원별 기출 넓히기(기하·미적분Ⅱ) | #3600 | 병합 20:10 (c18155a3f5). Opus 검수 FAIL(첫 화면 받는 양 5~7배) → 수정 → 재검수 PASS(샤드 경로를 실제 브라우저로) |
| 클리닉 출제 로직 공용 모듈로 빼기(출제를 아카이브로 — 1단계) | #3611 | 병합 20:01 (1439c8ba2d). Opus 검수 PASS(옮기기 전과 payload 동일 11개 비교, 화면 연기 확인) + 모듈 못 불러올 때 알림 추가 |
| 아카이브 클리닉 란에서 출제(2단계: 학생별·반 공통) | (PR 예정) `claude/clinic-issue-ui-20261129` | **미병합.** Opus 작업자 진행(21:10 마감, PR까지만). 작업 폴더 `D:/AP-worktrees/clinic-issue2-20261129` |

배포: Pages 배포 성공 2회 확인 — e94083f1(#3594·#3595, 18:55경), **a957c511(run 46255510497, 20:15경: #3602·#3605·#3598·#3611 포함)**. 그 사이 네 번은 런타임 검사 시간 초과로 실패(3분 한도 — #3615, 이어서 리팩토링 창의 #3621 "한도 없음"으로 풀림). **#3600(20:10 병합)은 a957c511 뒤라 다음 Pages 배포에 실립니다** — "이어서 할 것 1". Worker 배포는 79ed5c2d(#3595)·e94083f1(#3594) 성공 확인(#3602·#3605·#3598·#3611·#3600은 Worker 파일 변경 없음).

## 한 것 (확인 근거)

### 1. 문제 모드 배치 계획기 한 벌 (#3594)
- 길: `renderExam` → `APExamRenderExecutor.render` → `APEqualSlotEngine.render`, 칸 배정은 새 `archive/layout-planner.js`. 쪽당 4의 출력은 그대로(쪽 DOM 동일 10/10). 옛 사본 약 1,440줄 삭제.
- 전후 비교 245건(30개 × 쪽당 4·2·6·8 × 두 화면 + 문제지 만들기 쪽당 1 × 5): 전부 열림, 번호순, 빠짐 0, 잘림 0.
- 인쇄 경로(쪽을 그림으로 바꿔 찍는 기본 인쇄, dry-run): 원본 열기 쪽당 8(5쪽)·문제지 만들기 쪽당 6(6쪽) 오류 없이 변환(그림 자체는 눈으로 못 봄).
- 서버 PDF: 쪽당 4가 아닌 PDF만 다시 만들어지게 판본 문자열 추가(`exam-pdf.js`).
- 테스트: 옛 갈래 이름 고정 → 성질 검사(새 `tests/archive-layout-planner.test.js` 등 27파일, Opus 작업자).

### 2. 오답 엔진 (#3602)
- `renderMeasuredExamPages`가 늘 `APExamRenderExecutor.renderComposed` → 같은 칸 엔진(학생·구역별 자동 승격). 옛 사본 약 160줄 삭제.
- 운영에서 **열리지 않던 묶음**(17 서울가산중 22번이 든 학생 묶음, EQUAL_SLOT_AUDIT_FAILED)이 열림. 그림 크기 규칙을 오답 엔진도 씀(26 강남여고 대수 3·12·20번 10/9.2/8.9px → 12.7px). 그림 한 장이 안 받아져도 묶음 전체가 실패하지 않음.
- 확인: 학생별·학년·반 × 문제·해설·정답, 양면 빈 쪽, 휴대폰 390 화면. main 병합 뒤 문제·해설 모드 재확인.

### 3. 해설 배치 통합 1단계 (#3605)
- 문제지 만들기의 해설이 원본 열기와 같은 길(먼저 재고 → 순수 계획 → 그리기). `mixed_engine.html` 11줄.
- 전후 비교 35건: 나빠진 것 0. 25 왕운중 2기말 중2 20번이 "담지 못했습니다" → 문제·해설·그림 전부 보임(화면 직접 확인).
- 달라지는 것: 문제지 만들기 쪽당 1의 해설이 한 단 → 두 단(원본 열기와 같음, 쪽 수 절반가량). 서버 PDF 영향 없음.
- 두 화면의 문항 자리 일치 596/697 → 599/697. 남은 차이는 두 HTML의 해설 CSS·조각 나누기가 각자라서.

### 4. 클리닉 (12번)
- #3592: 선생님 오답클리닉-학생상세에 출제일, 출제 후 1달 지난 것 숨김.
- #3595: 아카이브 사이드바 "클리닉" → 반 → 학생 → 출제 목록(출제일·상태·문제/정답/해설/삭제), 출제별 보기. 주소 인자 `?view=clinic&clinic_class=<반>`. "새 클리닉 출제" 단추는 아직 APMS(`#clinic=<반>`)로 넘어감.
- 원장 최신 말씀(18:35): **출제 자체가 아카이브 안으로**(학생별·반별, 오답 다시 풀기 + 유사, 모아서 한꺼번에 출제). → 설계 `clinic-archive-issue-design-20261129.md`(4개 PR 계획), 1단계 PR #3611.

### 5. 도움말 (#3598)
- `shared/help/`(공용 모듈 + 화면 키별 내용 파일). 붙인 화면: 아카이브 홈·학교별 기출·문제지 만들기 / APMS 원내평가·OMR / 학생 포털 시험지 목록·틀린 번호 체크·제출 결과·유사·오답 풀기.
- 검수 지적 수정: "?" 자리를 화면별 숫자가 아니라 다른 단추와 겹치지 않는 자리로 스스로 고름(7개 화면 겹침 0), 패널 바깥 누르면 닫힘, 학생 OMR 입력 화면은 따라 하기 자동 시작 없음.
- **정직 보고**: 첫 작업자가 화면 확인 중 서비스 워커 때문에 운영 Worker로 읽기 GET 3건(가짜 토큰, 응답 404, 쓰기·로그인 없음)을 흘림. 이후 `serviceWorkers:'block'` + context 단위 차단으로 0건 확인.

### 6. 단원별 기출
- 선행 조사 표: `D:\AI_WS\tmp\unit-pool-survey\tables.md`. 요지: 고2 기하 기출 199·유형은행 1,161 / 미적분Ⅱ 기출 47·유형은행 1,855, 전부 단원·유형 값이 채워져 있음.
- #3600(병합): 기출 → 유사 → 유형 → 문제집 → 교과서 순으로 모자란 만큼 채움("기출 먼저" 기본, "섞어서"는 기출 최소 절반), 칸에 "기출 수 +그 밖 수", "기출 부족" 표시, 연도별 줄, 유형 다양화·연도 돌림, 원본–유사 짝·사본 짝 중복 방지, H22-GE-04 묶음 추가(빌더로 — `archive2-unit-tree` "h2 공간좌표" 테스트 풀림). 화면 그림 `D:\AI_WS\tmp\unit-pool-build\shots\`.
- 확인(재검수, 운영과 같은 샤드 경로를 실제 브라우저로): 고2 기하 공간좌표 20문항(기출 3 + 유형 17, 추가 요청 0건), 미적분Ⅱ 여러 가지 적분법 20문항(기출 1 + 유형 19), 고1 함수는 기출 428문항만. 첫 화면 요청 수는 main과 동일(중1 28건, 중3 29건), 보충 샤드는 기출이 모자랄 때만(고1에서 1개 5.9MB).

### 7. 배포 관문 수리 (#3615)
- Pages 배포의 `archive2_runtime` 단계가 395bccfc·8cca9929·604ea2b5에서 연속 실패(run 46250617382, 46250780919, 46252113095) — `spawnSync ETIMEDOUT`. 묶음 전체 3분 한도에서 따로 도는 반응 시간 검사 3파일이 106~119초를 씀. 한도만 6분으로(단언·500ms 한도 그대로).
- **겹침(원장 지적)**: 아카이브리팩토링 창이 같은 수리를 #3616(벽시계 제한 제거)으로 올리던 중이었음. #3615가 먼저 병합됐고, #3616이 그 줄을 덮어쓰도록 알림. 이후 이 두 파일(`tools/check-archive2-runtime.cjs`, `tests/archive2-runtime-preparation.test.cjs`)과 CI·워크플로는 이 라인이 건드리지 않음. 교훈: CI·배포 관문은 리팩토링 라인 것 — run 번호를 넘기고, 직접 고치려면 먼저 물어 답을 받은 뒤.

## 알려 둘 것 (결함·바뀐 시험지)
- 17 서울가산중 1학기 중간 중3 22번(한 단보다 넓은 11칸 제곱근표): 문제 모드 쪽당 2·6·8에서도 쪽당 4처럼 가로에 맞춰 줄고(글자 8.3px) LAYOUT_OVERFLOW 알림. 해설 모드는 두 화면 모두 6.07px. 근본 수리는 그 표를 HTML 표(AP Table Engine)로 옮기는 자료 수정.
- 23 매산여고 2기말 고2 확통 5·6번 해설: 문제지 만들기에서만 글자 7.97px(원본 열기 11.3px). 전부터 있던 것. 문제 다시보기 안의 표준정규분포표가 문제지 만들기에서 자연 폭 348px(원본 열기 331px, 단 폭 316px). 표 CSS·MathJax 설정은 두 화면이 같음 — 17px 차이의 원인 미확정.
- 출력 캐시 브라우저 테스트 1건 실패(내 #3594에서 생김): `tests/archive2-output-cache-browser.cjs`의 `pending-exam-image-cancellation`(문제지 만들기 쪽당 1, 정답 → 문제 모드가 그림 받는 중 → 정답으로 복귀). 테스트는 `OUTPUT_PERFORMANCE_FAILED`(코드 없는 오류 — requireThat이 아니라 페이지 안 예외나 시간 초과)로 끝남. 작업자 관찰은 "돌아올 때 캐시 MISS". **내가 일반 경로(봉투 없이 key= 방식)로 재현해 보면 HIT**(보이는 화면 유지, 후보 쪽 8개는 버려짐)이라 하네스 고유 조건(봉투·그림 든 8문항)에서만 나는 것으로 보임. 재현: `NODE_PATH=D:/AI_WS/tmp/engine-robust/node_modules CHROME_BIN=<chrome> node tests/archive2-output-cache-browser.cjs`. 학생 피해 없음(같은 화면을 한 번 더 그림). CI의 "Archive snapshot recovery in Chrome"은 그 앞 단계(물려받은 `archive2-textbook-manifest` #103)에서 먼저 멈춤.
- 오답 엔진 휴대폰 화면(≤640px)은 그림 크기 규칙이 아직 옛것(`figure-size.css`의 미디어 조건).
- 도움말: 폰에서 오른쪽 끝이 단추로 찬 화면은 "?"가 화면 중간 높이에 놓여 설명 글 끝을 조금 가릴 수 있음(단추와는 안 겹침).
- 엔진 PR 셋(#3594·#3602·#3605)은 메인이 직접 만들고 측정 도구로 확인했으며, 별도 검수 에이전트의 PASS는 받지 않았음(테스트 정리 Opus 작업자가 엔진 동작을 같이 봄).
- main에서 물려받은 테스트 빨강은 아카이브리팩토링 창이 가져감(catalog-shards-loader, middle-parent-assignments, assign-original 버튼 글자, registered-rpm-path 고정 해시, save round trip, main test 취소 규칙). `agents-md-budget`(AGENTS.md 6253자 > 6000자, 링크 없는 문서 1개)도 main 상태.

## 되돌리는 법
- 각 PR 하나를 되돌리면 됩니다(자료 변경 없음). #3594를 되돌리면 서버 PDF 판본 문자열도 돌아가 예전 PDF를 다시 씁니다.
- 해설 통합만 끄기: `mixed_engine.html`의 `layoutPlannerMode`를 `'observed'`로(한 줄), 또는 주소에 `&layoutPlanner=observed`.

## 이어서 할 것 (순서대로)
1. **배포 확인(작음)**: `gh run list --workflow "Archive Pages Release" --limit 5` — c18155a3f5(#3600)를 포함한 실행이 success인지만 확인. 병합·배포를 막는 것은 아카이브리팩토링 창 담당이라, 실패하면 고치지 말고 run 번호와 한 줄만 넘김(인계: `.tmp\handoff\refactor-night-20261129-handoff.md`). 성공하면 학생 사이트에서 단원별 기출(고2 기하 공간좌표)을 한 번 열어 봄(로그인·저장·출제 단추는 누르지 않기).
2. **클리닉 출제를 아카이브 안으로 — 2단계 PR 이어받기**: 브랜치 `claude/clinic-issue-ui-20261129`, 작업 폴더 `D:/AP-worktrees/clinic-issue2-20261129`(PR 번호는 맨 아래 갱신 기록). 아카이브 클리닉 란에서 반 → 학생 여러 명 → 시험 → 학생별/반 공통 → 미리보기 → 출제. 출제 본문은 `ClinicIssueCore.buildWrongClinicRequest`가 만든 그대로.
   - **병합 전 반드시**: 로컬 wrangler dev + 시험 계정으로 실제 출제를 한 번 해 보고(운영 API·운영 D1 금지), 학생 포털에 그 클리닉이 뜨는지 확인. 그다음 Opus 검수 → 병합.
   - 그 뒤: 설계 문서(`clinic-archive-issue-design-20261129.md`)의 PR3(유사 포함) → PR4(APMS 입구를 아카이브로 돌리고 중복 삭제, 원장 결정 뒤).
   - 원장 결정 3가지(설계 문서 끝): ① 아카이브로 안 옮기는 출제 칸(학년 공통·유형별·선택 문항 시험 배정·반복 운영)을 쓰는지, 바구니의 "클리닉지 출력" 삭제 ② 학생 스스로 공부 기록과 선생님 클리닉을 화면에서 묶을지 ③ 출제 때 시험 기본 범위(권고: 최근 1달 + 더 보기).
   - 묶어서 할 작은 것: `tests/student-exam-clinic-entry.test.js:69-71`의 `?v=` 글자 고정을 `tests/helpers/html-asset-refs.cjs`의 assertLoads로(리팩토링 창 알림).
3. **단원별 기출 후속**(#3600 병합됨): 원장 결정 — 출제물 머리글·미리보기의 원천 표기 문구("단원별 기출"에 유형은행이 섞일 때), "부족 단원에서 바로 유사 더 만들기 요청" 단추. 작은 것: 보충 샤드 받기 실패 시 클릭마다 다시 요청함(화면은 안 깨짐), 기하 공간좌표 소단원을 펼치면 유형은행 문항이 줄에 안 보임(단원 칸으로 고르면 됨), 유형 값이 없는 기출은 초안 힌트를 유형으로 쓰지 않음.
4. **해설·정답 배치 통합 나머지**(조사 보고 요약):
   - 2단계: 옛 사본 삭제 약 −800줄 — `engine.html renderSolLegacy`(약 265줄)·`renderAnsLegacy`, `mixed_engine.html` 옛 `renderSol`/`renderAns` 본문(그중 71줄은 도달 불가), 실행기의 observed 길(약 270줄), `layout-authority.js`의 `planLegacySolutionLayout`·`observeLegacySolutionDomLayout`. 고정 테스트 10여 개(archive-render-authority-adapter, archive-legacy-browser, archive-layout-browser, archive-question-image-map-regression:263, layout-authority.test 등)를 성질 검사로. E의 `renderer=legacy`·`screenRuntime=legacy` 대체 경로를 어떻게 할지 먼저 정함.
   - 3단계: 오답 엔진 해설(`renderComposed` 207줄) → 같은 진입점(`deps.makeSolutionBox`, 학생·구역별 쪽 묶음, 양면 빈 쪽 홀짝, 24문항 체크포인트 주의). 같이 볼 것(리팩토링 창 조사 `D:\AI_WS\tmp\longterm-refactor\archive-periphery.md` ②): 오답 클리닉 인쇄에는 시험지 인쇄의 스풀 대책(safePrint의 대기·이미지 불투명 치환)과 대기 제한이 없음.
   - 두 HTML의 해설 CSS와 `makeSolutionHtmlChunks`를 공용으로(자리 일치 599/697을 올리는 길).
   - 정답 모드: 세 화면이 이미 `APAnswerRenderExecutor.render` 하나. `fitAnswerPages`가 E·M에 같은 내용으로 따로 있음 → 공용으로.
5. **사용설명서 다음 묶음**: APMS 서랍 메뉴·출제 흐름, 학생 포털 홈·로그인, 문제지 만들기의 생성 이후 단계(교체·저장·출력), 아카이브 클리닉 란.
6. 자료 수정: 17 서울가산중 22번 표를 HTML 표로.
7. 정본 후속(원 지시서의 마지막 항목) — 손대지 않음.

## 작업 폴더 (D:/AP-worktrees)
- 삭제함(병합·미커밋 없음 확인 뒤): layout-unify, wrong-unify, sol-unify, clinic-archive, help-module, clinic-issue, unit-pool(무시된 생성물 사본 question_metadata.json만 있어 강제 삭제).
- 남음: `clinic-issue2-20261129`(클리닉 출제 화면 2단계, 미병합 — "이어서 할 것 2").
- 측정 도구(`measure.cjs`)의 기본 대상 폴더(sol-unify)는 지웠으니, 다시 쓸 때는 환경변수 `WT=<새 워크트리>`를 줄 것.
- 남의 것(건드리지 않음): `refactor-small-20261129`, `refactor-worker-20261129`, 루트 `.claude/worktrees/refactor-main-20261124`(아카이브리팩토링 창이 삭제를 부탁했으나 그 창이 다시 활동 중이라 두었음).

## 도구 (저장소 밖)
- 문제 모드 전후 비교: `D:\AI_WS\tmp\layout-unify\measure.cjs base|work`, `diff.cjs`. 대상 폴더는 환경변수 `WT`(기본 `D:/AP-worktrees/sol-unify-20261129`), 기준 커밋 748cc57c70.
- 해설 모드: 같은 폴더 `measure-sol.cjs base|work [--engine E|M]`, `diff-sol.cjs [--em work]`, 결과 `out-sol/`(diff-summary.md, em-work.md).
- playwright-core: `D:/AI_WS/tmp/engine-robust/node_modules/playwright-core`. 대표 시험지 목록: `D:\AI_WS\tmp\engine-robust\picks.json`.
- 세션 임시 폴더의 일회용 스크립트(사라질 수 있음): `solshot.cjs`(해설 화면 쪽 저장), `solwide.cjs`(해설 상자 가로 넘침 원인), `cachedbg.cjs`(캐시 HIT/MISS 재현), `wprobe.cjs`·`printprobe.cjs`.

## 갱신 기록
- 18:25 초안. 18:55 #3595 병합 등 반영.
- 19:45 엔진 PR 셋·도움말 병합, 배포 관문 수리(#3615), #3600 검수 FAIL·#3611 검수 중 상태로 전면 갱신.
- 20:30 #3611(20:01)·#3600(20:10) 병합, Pages 배포 성공(a957c511, #3600 제외) 확인, 작업 폴더 7개 삭제. 남은 미병합은 클리닉 출제 화면 2단계 하나.
- 20:40 **클리닉 출제 화면 = PR #3637**(head 12a350c14d, 미병합). 화면 그림 `D:\AI_WS\tmp\clinic-issue-ui\shots\`(메인이 PC·폰 그림 확인). 테스트 8개(출제 본문이 공용 모듈 결과와 같음, 두 번 눌러도 1건, 실패 시 선택 유지). 작업자가 남긴 확인거리: ① 로컬 서버에서 실제 출제 1회 ② 미리보기에서 `19_신흥중_2학기_중간_중2_수학.js` 문항 글에 `<p>` 태그가 그대로 보임(이 PR 탓인지 미확정) ③ 출제 요청 60초 제한, 자동 재전송 없음. → Opus 검수자가 로컬 wrangler dev + 시험 계정으로 실제 출제 확인 중(21:30 마감). 결과는 이 아래 줄에.
- 참고: 병합된 PR들의 옛 head(#3594 b8fe248c, #3595 3c0cfa74, #3598 c12870b4, #3600 c9b33bb6)에 대한 CI 실패 알림이 뒤늦게 왔음 — 전부 새 head로 바뀌어 병합된 뒤의 것. #3600 병합 head의 "Archive2 runtime guard" 재실행은 run 46255889998(20:33 현재 진행 중, 결과 미확인).
- 20:50 **원장 결정 3건**(원문은 `clinic-archive-design-20261129.md` §7): ① 학년 전체·반 전체 오답은 쓴다, 학생에게 안 가는 출력은 없앤다 ② 출제 화면 시험 목록은 1달 기본·최대 1.5달·그 이전 숨김 ③ 이름은 "단원별 기출" 하나, "유사 더 만들기 요청" 단추는 만들지 않음. 이에 따라 Opus 작업자 둘 시작:
  - `D:/AP-worktrees/clinic-drop-20261129` (브랜치 `claude/clinic-drop-nonstudent-20261129`, main 기준): APMS 바구니 `클리닉지 출력`과 출제 실패 시 임시 출력(`clinicPrintOpenStoredOrFallback`) 삭제. 21:30 마감.
  - `D:/AP-worktrees/clinic-grade-20261129` (브랜치 `claude/clinic-issue-grade-20261129`, PR #3637 위에 쌓음): 첫 커밋 = 기간 규칙(1달·45일), 그다음 아카이브 출제 화면에 "학년 공통" 추가. 21:35 마감.
  - 출력 캐시 테스트(`pending-exam-image-cancellation`) 조사는 못 끝냄: 조사용 작업 폴더는 변경 없이 삭제. 알려 둘 것의 해당 줄 그대로 유효(재현 도구 `cachedbg.cjs`는 평범한 경로에서 캐시가 쓰임 → 테스트 하네스의 봉투·그림 고정물 쪽 문제로 추정, 원인 미확정).
  - Pages 배포: a957c511까지 성공. #3600(c18155a3f5)을 담은 배포는 20:50 현재 아직 시작 안 됨(등록 스냅샷 커밋이 생기면 시작).
- 21:05 **PR #3637 병합(3fbefacdd9, 21:03)** — 아카이브 클리닉 란 "새 클리닉 출제"(학생별·반 공통). 검수(Opus) PASS: 로컬 Miniflare(Worker 전체 + 로컬 D1·R2)에서 시험 계정으로 실제 출제 → D1 행(sets·distributions·packets·items) 확인 → 학생 포털 API에 packet 보임 → 문제지 열림. 실패(500·연결 끊김) 때 "학생에게 가지 않았습니다" 안내·선택 유지·행 수 그대로, 두 번 눌러도 1건. 아카이브 본문 = 공용 모듈 결과(반 공통 완전 일치, 학생별은 오답 0 학생만 뺌). 새는 요청 0건. 화면 그림 `D:\AI_WS\tmp\clinic-issue-verify\shots\`(메인이 PC·폰 그림 확인). 기간 규칙(1달 기본·더 보기 45일·그 이전 숨김) 커밋 17939a1d73 포함.
  - NOT_RUN: APMS 출력 센터 화면에서의 직접 출제(본문 비교로 대신), 학생 포털 목록 화면(로컬 schema.sql에 마이그레이션 열이 빠져 `student-portal/home` 500 — PR 무관).
  - 검수에서 나온 기존 결함 ①: **반 공통(학년 공통도 같은 길)에서 같은 문항이 학생 수만큼 반복될 수 있음.** `shared/clinic/clinic-issue-core.js` `getWrongItemSourceKey`가 출처 미확정 응시에 `origin:${assignmentId||sessionId}`를 키로 써서 응시마다 키가 달라짐(result_items·assignment_questions가 없는 옛 방식 자료에서). APMS도 똑같음. 운영 자료에서 얼마나 생기는지 미확인(EVIDENCE_DEBT). 공용 모듈에서 따로 고칠 후보.
  - 검수에서 나온 기존 결함 ②: **오답 엔진에서 문항 글의 `<p>`가 글자로 보임**(예: `19_신흥중_2학기_중간_중2_수학.js`). 원본 시험지 111개가 문항 글에 `<p>`를 씀. 검수 작업자가 원인·수정 중(브랜치 `claude/wrong-print-p-tag-20261129`, 폴더 `D:/AP-worktrees/clinic-issue2-20261129`, 21:40 마감).
- 21:05 **PR #3647 병합(6e16225f01, 20:58)** — "단원별 기출" 이름 통일: 불러오기 실패 안내 2곳("단원별 출제 도구" → "단원별 기출"), 파일 이름표 1곳("단원별 문제지" → "단원별 기출 문제지"), 테스트 단언 2곳. 작업 폴더 삭제함.
