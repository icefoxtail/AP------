# 토큰 효율 규칙 (상세)

> 루트 `AGENTS.md`의 "토큰 효율" 규칙을 자세히 적은 문서다. 2026-10 Archive 2.0 개선 작업에서 실제로 토큰이 많이 든 곳을 근거로 만들었다.
> 정해진 품질 절차(테스트, 런타임 검사, 시험지 CREATE·R1·R2·R3 검수 범위)는 이 문서로 줄이지 않는다.

## 1. 추가 측정은 표본으로

- 기본은 대표 표본 몇 개로 확인한다. 전수 측정은 사용자가 요청했거나, 개수 자체가 결과물(예: 누락 목록)일 때만 한다.
- 이유: 인쇄 잘림 수정 한 단계가 전 학년 출력물을 몇 시간 동안 측정했다. 출력 시점의 잘림 검사가 잘린 문제지를 이미 오류로 막고 있었다.

## 2. 무거운 검사는 한 번

| 검사 | 소요 (4코어 작업 기계 실측) | 쓰는 시점 |
| --- | --- | --- |
| `node tools/run-tests.js` (전체 테스트) | 약 9~10분 | 병합 직전 1회 |
| `node tools/check-archive2-runtime.cjs` | 약 3분 | 단계당 1회 |
| Pages 배포 워크플로 | 작업기 배포 대기 최대 14분 포함 | 결과는 Actions에서 확인 |

- 런타임 검사는 작업 폴더의 `archive/data/svg-accessibility-index.js`와 `archive/data/archive2-catalog.json`을 다시 만든다. 의도한 변경이 아니면 `git checkout -- <경로>`로 되돌린다.
- `tools/run-tests.js`는 시작할 때 카탈로그 산출물(`archive2-catalog.json` 등 Archive2 canonical 4종과 `archive2-source-verification/`)을 다시 만들고, 끝나면 건드리지 않은 것만 원래대로 되돌린다. 재생성본을 커밋해야 하면 `APMATH_KEEP_TEST_OUTPUT=1`로 돌린다. 이유: 병합 직후 sync bot 커밋 전에는 커밋본이 낡아서, 전체 테스트마다 작업 트리가 더러워져 실수 커밋 위험이 있었다. 그 밖의 파일은 되돌리지 않고 `CHANGED_DURING_RUN`으로만 알린다.
- main과 비교할 때는 실패한 테스트만 main에서 다시 돌린다. 전체 테스트를 main에서 한 번 더 돌리지 않는다.
- 이유: 구현·검토·수정 때마다 전체 테스트와 런타임 검사를 다시 돌렸고, main 비교를 위해 전체 테스트를 한 번 더 돌렸다.

## 3. 검토는 위험에 맞춰

- 코드 검토자는 바뀐 부분을 읽고 관련 테스트만 다시 돌린다. 구현자가 한 측정을 반복하지 않는다.
- 문서 작업과, 이미 검토를 마친 변경의 단순 병합은 별도 검토를 생략한다. CI와 배포 관문이 마지막 확인을 맡는다.

## 4. 한 번에 하나

- 무거운 작업(전체 테스트, 런타임 검사, Chrome 측정)은 한 번에 하나만 돌린다.
- 이유: 두 작업을 같이 돌리자 시간 기준 테스트(조합 성능, 런타임 검사의 하위 프로세스 시간 초과)가 흔들려 재실행이 늘었다.

## 5. main 합치기와 생성 파일

- main은 PR 직전에 한 번만 합친다.
- 생성 파일(목록·DB·색인·SVG 접근성 색인)이 충돌하면 손으로 고치지 않는다. main 쪽을 받은 뒤 생성기를 한 번만 다시 돌린다.
- 이유: main이 자주 바뀌어 생성 파일이 반복해서 충돌했고, 재생성을 여러 번 다시 했다.

## 6. 테스트는 결함 조건으로

- 계속 늘어나는 운영 데이터(시험지·문항·이미지 수)의 정확한 개수를 테스트에 고정하지 않는다. 누락 0, 중복 0, 깨진 참조 0 같은 결함 조건을 검사한다.
- 이유: 시험지가 늘 때마다 테스트의 고정 숫자를 고치는 수정이 반복됐다.

## 7. 긴 명령은 끝까지 기다린다

- 긴 명령은 백그라운드로 돌리고 완료 표식을 기다린다. 예: `node tools/run-tests.js > run.log 2>&1; echo "RC=$?" >> run.log`를 백그라운드로 실행한 뒤 `until grep -q '^RC=' run.log; do sleep 15; done`.
- 도중에 멈추고 PARTIAL로 끝내지 않는다.
- 이유: 긴 명령을 기다리지 않고 멈춘 작업자를 다시 띄우는 비용이 들었다.

## 8. 작업 지시서

- 완료 증거를 최소로 적는다(예: "알려진 잘림 3건 해결 + 화면 확인 1회"). "전체 측정"처럼 끝이 열린 지시는 쓰지 않는다.
- 기계적인 작업(병합, 재생성, 문서)은 추론 수준을 낮게 두고, 복잡한 로직만 높게 둔다.

## 9. 총괄(ROOT)의 진행 확인과 보고

- 진행 확인은 상태 요약과 마지막 몇 줄만 본다. 큰 상태 파일·로그·대화 기록을 통째로 출력하지 않는다.
- 사용자 보고는 짧게 한다. 결정이 필요한 것은 모아서 한 번에 묻는다.

## 10. 문서 구조 원칙 (apps-in-toss-harness 구조 참고)

- 루트 `AGENTS.md`는 짧은 안내판이고, 영역 문서(`docs/agents/`)는 그 작업을 할 때만 읽는다.
- 현재 진행 상황은 문서에 쌓지 않는다. PR·Actions·이슈에서 확인한다.
- 규칙에는 이유를 한 줄 붙이고, 사고에서 얻은 교훈은 원칙 한 단락으로 남긴다.
- 문서 구조는 검사기로 지킨다(`tests/agents-md-budget.test.js`). 원인보다 결과(실제로 무엇이 읽히는지)를 직접 재는 검사가 더 튼튼하다.

## 11. 테스트 목록 (돌지 않는 테스트를 보이게)

- 모든 테스트 파일은 `tests/test-inventory.json`의 한 칸에 속해야 한다. 칸은 `run`(전체 test 잡에서 돎), `elsewhere`(다른 워크플로·스크립트가 돎 — 잡 이름을 적음), `notRun`(안 돎 — 이유를 적음)이다. `tests/test-inventory.test.js`가 "목록에도 없고 돌지도 않는 테스트"를 막는다.
- 대상: git이 추적하는 `*.test.{js,mjs,cjs}`, `*.e2e.{js,mjs,cjs}` 전부(어느 폴더든)와 `tests/test_*.py`. `tests/` 최상위에서 이름에 `.test.`가 없는 스크립트(`*-browser.cjs`, 하네스 등)는 테스트 진입점이 아니라 대상이 아니다.
- `run`은 규칙이다. `tests/` 바로 아래 `이름.test.js`·`이름.test.mjs`·`이름.test.cjs`는 실행기(`tools/run-tests.js`)가 자동으로 모으므로 목록을 고치지 않아도 된다(`.js`는 `collectTests()`, `.mjs`·`.cjs`는 `collectAutoModuleCommands()`가 `node --test <파일>` 명령으로 `requiredCommands` 끝에 붙인다). 손으로 적은 명령이 이미 그 파일을 돌리면(제한 시간·옵션이 따로 있는 것) 그 명령만 쓰고, `notRun`·`elsewhere`에 적힌 파일은 줍지 않아 한 파일은 한 번만 돈다. 그래서 목록에는 여기서 돌리지 않는 것(`notRun`·`elsewhere`)과 `tests/` 밖·하위 폴더의 테스트만 적는다. 하위 폴더·다른 위치의 테스트를 여기서 돌리려면 `requiredCommands`에 명령을 추가한다(목록 검사는 실행기에서 직접 읽는다). 이유: `.mjs`를 새로 두고 목록·명령 추가를 잊어 main이 빨개진 일이 있다(2026-11-28).
- `notRun`의 `reason`은 사실만 적는다: `pending`(조사 대기), `finished-campaign`(끝난 캠페인 — 근거 적기), `fails-now`(지금 돌리면 실패 — `local`에 결과·실패 문구, 환경 요인이면 `envFactor`), `quarantined`(실행기 격리 목록). "안 돌려도 됨" 같은 판단은 적지 않는다.
- 안 돌던 테스트를 켤 때는 `notRun`에서 지운다(`tests/` 바로 아래 `.test.{js,mjs,cjs}`면 그것으로 자동으로 돌고, 다른 위치면 `requiredCommands`에 명령을 더한다). 로컬·CI에서 통과를 확인하고, 실패하면 고치는 것이 기본이다. `local` 결과는 어느 PC·어느 날짜의 한 번 실행이라 근거이지 판정이 아니다.
- 안 돌던 것을 정리할 때의 기준(2026-11-24): 파일마다 따로 돌려 통과한 것만 켠다(파일 하나 30초 미만). 시험지·문항의 내용·개수·해시를 고정하는 검사와, 저장소에 없는 생성 자료가 있을 때만 검사하고 없으면 그냥 통과하는 것은 켜지 않는다. 입력 자료가 저장소에서 사라진 끝난 캠페인 검사(`archive/_generated/intelligence/phase*` 기반 219개와 격리 중이던 print-render 기준선 1개)는 파일째 지웠다 — 자료를 되살릴 계획이 없고 개수 고정 단언이었기 때문이다. 실패하는 나머지는 `fails-now`에 분류(입력 자료 없음·환경 요인·실제 코드와 어긋남·고정값 검사)와 첫 실패 문구를 적어 둔다.
- 이유: 이름이 실행기에 없는 `.mjs`/`.cjs` 테스트가 수백 개 꺼진 채였고(고1 문제지 저장이 3주간 전면 실패해도 잡는 검사가 없었다), "있는데 안 도는 검사"는 지켜 주는 것이 없는 것과 같다.

## 12. 알려진 실패 (KNOWN-FAIL 서명) — 삭제됨

- 2026-11-18 삭제했다(`tests/known-failures.json`, `tools/lib/known-failures.js`, 실행기의 KNOWN-FAIL 처리). 이유: 대상이던 고정 비교(현재 원본·판본을 과거 영수증·상수와 대조하는 검사)를 없앴고, 실패를 서명으로 허용하는 장치가 남으면 새 실패가 묻힌다. 이제 `tools/run-tests.js`는 실패를 실패로 그대로 센다(파일 단위 `quarantined` 목록만 따로 남아 있다).

## 13. CI `test`는 샤드로 나눠 돈다

- PR·push CI의 전체 테스트는 `test-shards` 매트릭스(`node tools/run-tests.js --shard i/n`)로 나뉘어 돌고, 이름이 `test`인 집계 잡 하나가 모든 샤드의 PASS/FAIL을 모아 판정한다(`tools/ci/aggregate-test-shards.mjs`). 샤드가 실패·취소·누락이면 `test`는 실패한다. 체크 이름 `test`는 바꾸지 않는다.
- 분할은 결정적이고(`tools/ci/test-shard.cjs`, 소요 시간 힌트 `tools/ci/test-durations.json`) 힌트에 없는 테스트도 어느 샤드엔가 자동으로 들어간다. 시간 힌트는 CI 샤드 결과 artifact(`test-shard-*`)에서 `node tools/ci/refresh-test-durations.mjs --dir <artifacts>`로 새로 만든다. 낡아도 테스트가 빠지지는 않고 균형만 흐트러진다.
- 이유: 샤드마다 체크아웃·준비(약 8분)를 다시 하지만, 직렬 440개로 30~40분 기다리던 것을 줄이기 위해서다. 새 테스트는 그대로 `tests/이름.test.{js,mjs,cjs}`로 두거나 `requiredCommands`에 더하면 된다.

## 운영 교훈 (2026-10)

- Pages 등록 커밋이 main 경쟁에서 지면 실패가 아니라 경고다. 다음 main의 배포가 등록을 이어받는다.
- 검증 실패는 학생 사이트 배포만 막는다. 병합은 CI와 따로 진행한다.
- 작업기(APMS Worker)는 학생 사이트보다 먼저 배포된다(배포 순서 관문).

## 14. CI는 "운영에서 겪을 문제"만 잡는다 (2026-11-22)

- 절대 시간 문턱(ms) 단언은 `tests/helpers/time-budget.cjs`의 `timeBudget(ms)`를 쓴다. CI에서는 10배로 넓어져 수 초 단위 회귀만 잡고, 로컬은 원래 값이다. 이유: 공용 러너 부하에서 500ms 문턱이 640~1300ms로 흔들려 병합마다 빨강이 났다.
- 테스트 기본 제한 시간은 180초(`tools/run-tests.js`). 60초는 부하에서 출력 없이 시간 초과로 죽었다.
- 파일 sha·`?v=` 문자열·운영 문항 수·함수 이름 같은 값 고정 단언은 만들지 않는다. 지키려는 것이 운영 결함이면 결함 조건(누락·중복·깨진 참조 0)으로 쓴다.
- PR에서 화면(`archive/archive2-*.js|css`, `archive/*.css|html`)·문서(`*.md`)만 바꾸면 범위 규칙(`tools/ci/archive-ci-scope.mjs`)이 `screen` 그룹을 골라, 그 파일을 이름으로 적은 테스트(도우미 한 단계 포함)만 돈다. main push는 항상 전체이고, Worker 번들·등록 입력은 그대로 전체로 간다.
- 등록기는 main이 그사이 움직여도 다시 계산하지 않는다(2026-11-24). 끝난 결과를 최신 main 위에 새 커밋 하나로 얹어 fast-forward로 푸시한다(`tools/ci/git-push-derived-with-retry.mjs`). 경쟁 커밋이 등록기 소유 경로를 건드렸으면 푸시하지 않고 `HANDED_OVER`로 다음 실행에 넘긴다. 레인 증명은 계산한 기준의 입력 다이제스트라 얹은 트리에서 새 입력은 자동으로 "아직 등록 안 됨"이 된다. 이유: 병합이 이어지는 날 재생성 반복으로 한 실행이 44분 넘게 푸시하지 못했다.

## 15. SVG 엔진 테스트는 별도 워크플로로 돈다 (2026-11-23, 비필수)

- `archive/tools/geometry-equation/` 안의 node `*.test.mjs`(tests·ops/svg-m1)와 python `test_*.py` 전부가 `.github/workflows/svg-engine-tests.yml`에서 돈다. 엔진·pipeline-core·이 워크플로가 바뀐 PR과 main push에서만 돌고, 화면·자료 PR에는 돌지 않는다. `test` 샤드(ci.yml)에는 넣지 않는다. 이유: 샤드는 12~18분 걸리고 범위 불일치로 중단되는 문제가 있다.
- 6개 샤드(node 4 + python 2, `tools/ci/svg-engine-shard-run.mjs`, 분할은 `test-shard.cjs`와 같은 규칙, 시간 힌트 `tools/ci/svg-engine-test-durations.json`)로 나뉘고, `SVG engine tests` 잡이 결과를 모아 작업 요약에 공개한다. 의존성은 로컬과 같은 `production/setup-spikes.mjs`(npm ci·해시 고정 pip·해시 고정 글꼴)로 깔고, Chrome은 버전을 고정한다.
- 필수 체크가 아니다. 순서: 전체 결과 공개 → 깨진 것 수리(격리·skip으로 초록 만들지 않음) → 필수. 필수로 바꾸기 전에 paths 필터로 안 돈 체크가 "대기"로 남아 병합을 막는지 먼저 확인하고, 막으면 항상 도는 얇은 집계 잡 하나만 필수로 둔다.
- 비필수 기간에 실패한 테스트도 `tests/test-inventory.json`의 `elsewhere`에 둔 채 수리 목록에 올린다(`notRun`으로 되돌리지 않는다).
