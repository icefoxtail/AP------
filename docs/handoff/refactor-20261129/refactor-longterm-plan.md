# 아카이브·APMS 장기 리팩토링 계획 (2026-11-29)

근거: origin/main 260e654d58을 영역 8갈래로 읽은 조사 보고서(부록 D)와, 11-29 밤 작업에서 직접 확인한 사실. 숫자와 `file:line`은 보고서 그대로이고, 보고서가 "추정"이라고 한 것은 여기서도 "추정"이다.

---

## 0. 방향 (원장 결정, 2026-11-29)

리팩토링의 목적은 **병합이 쉽고, 아카이브 작업이 쉽고, 막는 것이 없게** 하는 것이다. 모토 "쉽게 넓게 빠르게 변화하게"에 어긋나는 것만 다룬다.

- **다룬다**: 병합·커밋·배포를 막거나 늦추는 장치, 손으로 맞춰야 해서 깜빡하면 깨지는 값, 한쪽만 고치게 만드는 사본.
- **다루지 않는다**: 보안·개인정보·백업 강화. 원장 판단은 "아카이브 1인 운영 체제에서 지금 당장 중요한 부분이 아니다"이다. 조사 기록은 공개 저장소에 올리지 않는다.
- **막지 않고 알린다**(원장: "항상 경고나 오픈을 해놓고 병합은 성공하게"): 검사가 어긋남을 찾으면 경고를 내고 OPEN 항목(수리 목록)으로 남긴다. 병합은 항상 성공한다.
- **판정 질문 하나**: "시험지·그림·해설·난이도·유형이 정상 절차로 바뀌었을 때 이 장치가 실패하는가?" 실패하면 그 장치를 없애거나 성질 검사로 바꾼다. 실제 결함(깨진 참조, 중복, 없는 파일, 학생이 보는 오류)을 잡는 검사는 남긴다.
- **벽시계 시간으로 막지 않는다**: 내용이 아니라 걸린 시간 때문에 실패하는 제한은 두지 않는다. 멈춘 실행은 워크플로의 `timeout-minutes`만 끊는다.

---

## 1. 11-29 밤에 한 것

<!-- TONIGHT:BEGIN -->
기준 시각 22:20 KST. 병합하지 못하고 브랜치에 올려 둔 것과 이어받는 방법은 인계 브랜치 `docs/refactor-handoff-20261129`의 `docs/handoff/refactor-20261129/HANDOFF.md`에 있다.

**병합된 것 (이 창, 18건)**

| PR | 무엇을 | 막던 것 |
|---|---|---|
| #3597 | AGENTS.md 글자 수 예산 맞춤, 테스트 인벤토리 누락 1건, finalqa 단언 한 줄 | main 빨강 3개 |
| #3601 | main의 전체 테스트가 새 병합에 취소되지 않고 끝까지 돌게 | main에 판정이 남지 않아 무엇이 빨간지 알 수 없었다 |
| #3621 | 런타임 검사의 벽시계 한도 제거 (인계 라인의 #3615가 먼저 3분→6분으로 급한 불을 껐다) | 학생 사이트 배포가 세 번 연속 막혔다 |
| #3646 | 배포 관문의 캠페인 증인 검사 2개를 권고로. 실패하면 경고와 OPEN 줄, 배포는 진행 | 한 캠페인의 고정값이 학생 사이트 갱신 전체를 멈출 수 있던 구조 |
| #3624 | 운영 자료·소스 글자에 기대던 테스트 2개를 성질 검사로 | main 빨강 2개 |
| #3625 | 평가 팩을 원본 시험지에 맞춤(정답 133, 발문 229, 해설 834, 깨진 그림 25→0). 동기화 도구는 실패하지 않고 경고만 | main 빨강 1개, 학생이 옛 정답으로 채점받던 것, 사전 커밋 훅이 커밋을 막던 것 |
| #3631 | 교과서 manifest 테스트의 바이트·개수 고정 제거 | main 빨강 1개 |
| #3632 | 카탈로그 조각 로더, 중단원 지정표 테스트의 낡은 가정 수정 | main 빨강 2개 |
| #3643 | 4칸 자료 테스트: 등록 전 초안의 흠 353건은 OPEN 목록으로, 등록된 자료의 결함만 실패 | main 빨강 1개(410건) |
| #3657 | 중학 도형 runtime 테스트: 등록기가 다시 등록한 행을 받아들이고, 난이도·유형처럼 메타에만 쓰는 등록의 어긋남은 NOTICE로 | main 빨강 1개 |
| #3658 | SVG 그림 글의 "축척" 안내를 엔진 그림에서도 막지 않고 목록으로. 소수 좌표 테스트의 내용 고정 단언 제거 | 그림 651장짜리 PR이 멈춘 사유, main 빨강 1개 |
| #3663 | scoped 모의 팩 테스트: 카탈로그 단원 판정을 기다리는 문항은 OPEN 안내로, 판정이 있는 문항만 단언 | main 빨강 1개(마지막) |
| #3638 | 학생 포털: 통신이 끊기거나 서버가 잠깐 오류를 내도 로그아웃되지 않고 다시 시도 단추가 나옴, 서비스 워커가 옛 자료를 주던 것, 포털 버전 5곳을 한 번에 올리는 스크립트 (포털 2026.11.29.2) | 학생이 PIN을 다시 치던 것, 손으로 맞추는 값 |
| #3667 | 학생 포털 후속: 초기화 코드를 한 벌로, `selfStudyTypeExhausted` 처리 (포털 2026.11.29.3) | 같은 일을 하는 코드 두 벌 |
| #3635 | 교사 화면: 0점이 빈칸으로 보이던 것, 리포트 작성일이 오전 9시 전에 하루 밀리던 것, 죽은 파일 3개와 함수 11개 | 같은 이름 함수 두 벌 |
| #3668 | 원장 대시보드의 죽은 사본 삭제 | 한쪽만 고치게 만드는 사본 |
| #3652 | 서버 `index.js`의 죽은 사본 66개(2,252줄)와 라우트 6곳의 인증 사본 삭제, 백업 안내서를 사실대로 | 한쪽만 고치게 만드는 사본 |
| #3599 | check-init 응답 정리 (0절의 범위 결정 전에 병합) | — |

**확인된 결과**
- 20:16 KST 학생 사이트 배포(run 46255510497) 통과. 런타임 검사 단계가 194초 걸렸다. 예전 180초 한도였다면 또 막혔을 시간이다.
- #3646 뒤로는 Pages 배포 실행이 아직 없었고, #3652의 서버 배포 실행(46260744291)은 21:08 KST부터 대기열에 있다(21:49 KST 확인). 확인 순서는 인계 문서 3절 표에 있다.

**main 빨강 14개의 현재** (run 46241658398 기준. "해결"은 수리 PR이 병합됐다는 뜻이고, main의 다음 전체 테스트 판정으로 확인해야 한다)
- 해결 14: agents-md-budget, test-inventory, finalqa-evidence-harness, archive2-registered-rpm-path, archive2-assign-original, assessment-mock-2sem-final-packs, archive2-textbook-manifest, archive2-catalog-shards-loader, archive2-middle-parent-assignments, item-4slot-data, meta-foundation-middle-geometry-runtime, svg-point-decimal-labels, archive2-unit-tree(인계 라인 #3600), assessment-scoped-mock-packs(#3663)
- main의 전체 테스트는 연속 병합으로 계속 취소돼, 이 창에서는 판정을 보지 못했다

**브랜치에 올려 둔 작업** (22:17 KST까지. 전부 main에 병합하지 않았다. 상태와 검수 결과는 인계 문서 4절)
- 배포 관문 정책: "사이트가 실제로 만들어지고 열리는가"만 필수, 나머지는 경고 (원장 결정, 2-1)
- 배포 관문 후속: OPEN 문구 정정 (반응 시간 권고 부분은 검수 FAIL)
- main 실패를 "새로 생김 / 그대로 / 풀림" OPEN 목록으로 내는 장치 (2-0)
- 개수·바이트 고정 단언 2차 묶음 (2-2의 3번)
- "지금 실패"로 보관만 하던 테스트 삭제 1차 26개 (원장 결정)
- 옛 출제 창 되돌림 스위치 폐지 (원장 결정)
- 진단평가 다시 채점 미리 보기 도구 (원장 결정. 학생이 고른 답이 저장돼 있지 않아 정확한 재채점은 할 수 없다)
- 테스트 실행기가 새 `.mjs`·`.cjs` 테스트를 자동으로 줍게 (2-2의 4번. 마감까지 끝났는지는 인계 문서 4절)
<!-- TONIGHT:END -->

---

## 2. 지금 ~ 2주: 막는 것 없애기 (우선순위 순)

먼저 사실 하나. main 브랜치에는 보호 규칙도 필수 검사도 없다(11-29 확인). GitHub가 병합을 막는 일은 없다. 실제로 일을 세우는 곳은 다섯 군데다: ① 학생 사이트 배포 관문 ② 등록기(자료 PR은 한 건씩) ③ 서버(Worker) 배포 게이트 ④ 로컬 사전 커밋 훅 ⑤ 손으로 맞추는 값의 충돌과, 늘 빨간 CI가 만드는 소음. SVG 그림 흐름의 막는 장치는 따로 조사했다(2-6).

### 2-0. 공통 장치: 실패를 "경고 + OPEN 항목"으로 내보내는 한 벌
지금은 검사마다 실패하면 빨간불로 끝나고, 무엇이 새 실패이고 무엇이 물려받은 실패인지는 사람이 로그를 읽어 가린다. 이것을 한 벌로 바꾼다.

- main의 전체 테스트가 끝나면 실패 목록(테스트 이름 + 첫 실패 줄)을 OPEN 목록 하나에 자동으로 갱신한다. 새로 생긴 것, 그대로인 것, 풀린 것이 구분되게 한다. 11-29에 main의 전체 테스트가 새 병합에 취소되지 않고 끝까지 돌게 고쳤으므로(1절) 이 목록을 만들 재료는 생겼다.
- PR에서는 "이 PR이 새로 만든 실패"만 경고로 보여 준다. 어느 쪽도 병합을 막지 않는다.
- 로컬 훅, 등록기, 배포 관문도 같은 형식(경고 한 줄 + OPEN 항목)으로 내보낸다.
- OPEN 목록을 어디에 둘지(고정 이슈 하나, 또는 저장소 밖 파일)는 착수 때 정한다.

### 2-1. 학생 사이트 배포 관문
여기가 막히면 병합한 것이 학생에게 나가지 않는다. 11-29 저녁에 세 번 연속 막혔다.

- **[끝] 런타임 검사의 벽시계 한도 제거** (#3615 → #3621). 테스트는 전부 통과했는데 묶음 전체 3분 한도에 걸려 잘린 것이었다. 11-24에 600초로 늘린 값이 11-27에 180초로 되돌아온 것은 테스트가 `timeout <= 180000`을 고정하고 있었기 때문이다. 그 고정도 같이 없앴다.
- **[끝] 관문 필수 검사 13개 중 캠페인 증인 2개를 권고로 내림** (#3646): `chrome_geumdang`, `chrome_qid9_student`. 10월 한 캠페인의 고정값에 기대는 검사라, 시험지나 화면이 정상적으로 바뀌면 학생 사이트 갱신 전체를 멈추는 구조였다. 이제 실패하면 경고와 OPEN 줄을 남기고 배포는 진행한다. 원장의 "항상 경고나 오픈을 해놓고 병합은 성공하게"에 따라 진행했다. 되돌리려면 그 PR 하나를 되돌리면 된다. 표는 인계 브랜치의 `release-gate.md`. 남은 것: 두 검사를 일반 표본 검사로 바꾸기, `mock_qa`의 고정값(SOURCE_SHA·SOURCE_COUNT) 걷어내기. (부록 A T7-7 ②)
- **반응 시간 테스트 3개**(compose-performance, key-resolver, quick-pools)가 릴리스 러너에서 106~119초를 쓴다. quick-pools의 "실제 카탈로그 진단" 테스트가 각 4~11초이고, 카탈로그가 커질수록 늘어난다. 500ms 반응 한도 단언은 러너 부하에 흔들릴 수 있으니, 배포 관문에서는 권고로 두고 PR 쪽에서만 필수로 하는 안을 검토한다.
- **배포가 성공하면 뒤따르는 워크플로 8개**가 매번 Chrome을 설치하며 돈다. "이번 배포가 실제로 바뀌었나" 조건을 단다. (T7-7 ①)
- **Worker 배포의 Pages 대기 게이트**(최대 14분, `apms-worker-deploy-gate.mjs:119`): 화면 필터 하나를 고쳐도 걸린다. Worker 번들에 실리는 archive 파일(`archive2-core.js` 등)에서 화면 전용 규칙을 떼어 내면 사라진다. (T5-4)

### 2-2. main CI를 초록으로, 그리고 다시 빨개지지 않게
main이 늘 빨가면 내 PR이 만든 실패를 가려낼 수 없다. 11-29 기준 빨강 14개의 처리 상황은 1절 표에 있다. 고쳐도 **다시 빨개지는 구조**를 없애는 것이 본론이다.

1. **평가 팩이 원본 시험지의 사본이다.** `archive/assessment/*.generated.js`는 문항 1,593개 + 312개의 사본을 들고 있어서, 원본이 바뀔 때마다 팩 테스트가 빨개지고 학생은 옛 정답으로 채점받는다. 병합 뒤 자동으로 다시 만들게 한다. 가장 싼 길은 등록기 레인에 `build-m1-2final-mock.cjs --refresh`와 `sync-diagnostic-content.js` 두 줄을 넣는 것이다(등록 구조 개편 라인과 함께). 지금은 이 PC의 사전 커밋 훅이 1학기 팩만 맞춘다. 다른 PC와 2학기 팩은 맞추지 않는다. 근본 해결은 팩에 참조만 두고 화면이 원본에서 읽는 구조다. (T6-1)
2. **`?v=` 값을 글자로 고정한 테스트**(클리닉 3파일 5곳 등)와 손으로 올리는 `?v=` 108개(17개는 이미 어긋남). 빌드가 내용 해시를 찍게 하고 테스트는 "실린다"만 본다. (T6-4)
3. **운영 자료의 정확한 개수를 고정한 단언**(96파일 274곳, 추정)과 **워크플로 본문을 글자로 단언하는 테스트 27개**. 결함 조건("중복 0", "개수 == records.length")과 구조 단언("필수 단계 id가 있다")으로 바꾼다. (T7-4)
4. **테스트 실행기가 `.mjs/.cjs`를 자동으로 줍지 않는다.** 새 테스트마다 손 목록(312줄)을 고쳐야 하고, 빠뜨리면 인벤토리 테스트가 빨개진다(11-28 실제 발생). 자동 수집으로 바꾼다. (T7-2)
5. **scoped 모의 팩 테스트에 남은 15건**: 카탈로그 재검토 대기 14건과 범위 결정이 필요한 1문항(왕의중 S1_02 23번).
6. **"지금 실패"로 보관만 하는 테스트 68개**는 삭제하거나 주인에게 돌려준다. (T7-5)

### 2-3. 커밋·병합을 막는 로컬 장치
- **사전 커밋 훅**(`.git/hooks/pre-commit`, 이 PC 전용, 저장소 밖): `archive/exams/`가 스테이징되면 진단평가 동기화 도구를 돌리고, 도구가 실패하면 커밋을 막는다. 부분 체크아웃이나 main을 받는 병합 커밋에서 막힌다(11-29 실제 발생). 도구가 실패하지 않고 경고만 하도록 고쳤다(1절). 2-2의 1번이 끝나면 이 훅은 없앤다.
- **이 PC `.git/info/exclude` 16·21·23줄**이 새 파일을 숨긴다. 추적되지 않는 줄 모르고 지나가게 된다. 원장 승인 뒤 지운다. (T8-4)
- **AGENTS.md 6,000자 예산 테스트**: 안내표에 한 줄 넣을 때마다 빨개진다(11-29 발생). 예산은 두되 안내표를 별도 파일로 빼는 안을 검토한다.

### 2-4. 손으로 맞추는 값
깜빡하면 깨지고, 여러 라인이 같은 줄을 고쳐 충돌한다.

- **학생 포털 버전 5곳**(한 달에 25번 손으로 올림): 올리기 스크립트를 만들었다(1절). 다음은 빌드가 자동으로 찍게 한다. (T3-4)
- **CI 경로 목록**: 목록에 없는 파일이 하나라도 섞이면 전체 테스트로 떨어진다(최근 150건 중 140건). 경로 그룹을 파일 하나로 모은다. (T7-9)
- **테스트 인벤토리, 메타 런타임 팩 목록 두 벌, 릴리스 manifest.** (T7-2, T5-9)

### 2-5. 느린 CI
- test 샤드 5개가 같은 준비를 다섯 번 한다. (T7-1)
- 임시 git 저장소를 만드는 테스트가 전체 시간의 44%다. 등록 구조 개편 뒤에 한다. (T7-3)
- Playwright 설치가 24곳에 복붙돼 있다. (T7-8)

### 2-6. SVG 그림 흐름의 막는 장치
원장 말(11-29): "SVG도 축척이 없다고 막고, 뭐한다고 막고 막 그러던데 그런 부분들도 다 살펴봐줘." 11-23에 정한 방향(100점이 아니라 학생이 읽히는 90점이면 통과, 막는 것은 틀린 값·정답 노출·깨짐·잘림뿐)이 실제 코드와 공장 흐름에 어디까지 들어갔는지 전수로 조사했다.

조사 결과(전문은 인계 브랜치의 `svg-blockers.md`): 그림을 멈추게 하는 장치는 44개다. 실제 결함을 잡는 15개는 그대로 둔다(정답 노출, 엉뚱한 변의 직각 표시, 학생 눈에 보이는 내부 문구, 열리지 않는 그림, R2에 없는 이미지). 형식·규칙이라 경고로 내려도 되는 것이 18개이고, 나머지 11개는 운영 설정·인프라·엔진 기능 공백이다. 쌓여 있는 양: 렌더에서 한 번도 통과하지 못한 키 651개(4,992키 중), plan 단계에서 거절된 키 1,024개(형식 사유만으로 179개), 유사 빈 그림 자리 819키, 병합 보류 PR #3604(그림 651장).

- **"축척" 검사의 정체**: `archive/tools/svg-language-contract.cjs:81`의 `SVG_SCALE_GUIDANCE_FORBIDDEN`이다. 그림 글에 "축척"이나 scale이 있으면 막는다. 걸리는 문구 대부분은 "동일 축척으로 표시" 같은 문제없는 안내다. 저장소 규칙은 옛 그림이면 목록으로만 남겼는데, 공장 병합 사전검사(`factory/merge/prlc.cjs:12`)는 옛 그림인지 묻지 않아 더 엄했고, 한 번 막힌 PR은 완료 목록에 넣어 다시 집지 않는다(`merge-now.sh`). #3604는 45장 때문에 통째로 멈췄고, 저장소 기준으로 걸리는 것은 2장(보이는 내부 문구)이다.
- **공장 렌더가 옛 엔진으로 돈다**: `D:/AP-svg-factory/labor-wt`가 11-23 판본이라 main이 이미 푼 것(그림 속 글자 11px 바닥 해제, 라벨 자리 사다리, 90점 점수제)이 공장 렌더에는 적용되지 않는다. 90점 점수제는 main에서도 기본값이 꺼져 있다(`APMS_ACCEPT_SCORED`).

할 일(순서):
1. **[끝, 저장소]** 축척 안내를 엔진 그림에서도 막지 않고 안내 목록으로(#3658). 소수 좌표 테스트의 내용 고정 단언도 같이 지웠다.
2. **[공장, SVG 라인]** 병합 사전검사를 저장소 기준에 맞추고(1줄), 막힌 PR을 완료 목록에 넣지 않는다(1줄). plan 단계의 "축척" 금지도 뺀다.
3. **[공장, SVG 라인]** 렌더를 main 엔진으로 옮기고 90점 점수제를 켠 뒤, 한 번도 통과 못 한 651키를 다시 렌더한다(대상 최대 365키, 추정).
4. **[공장, SVG 라인]** plan의 형식 거절(캡션 없음, 모르는 필드, 해설 그림의 점 이름)을 자동 채움·경고로 바꾼다(형식만으로 거절된 179개, 추정). 엔진은 통과했는데 뒤 검사 코드가 죽은 `CHECK_ERROR`(28장)는 해설 그림에서 통과+경고로.
5. **[저장소, 다음]** 접근성 색인 빌더의 감사 모드와 QID9 정규화 도구에 남은 같은 "축척" 금지, 색인 행 분류 때문에 등록이 멈추는 두 코드(표 E4·E5)를 목록으로.
6. 그대로 막는 것: 정답 노출, 틀린 직각·값 표기, 보이는 내부 문구, 깨진 그림, 축척이 달라 모양이 틀려 보이는 경우(원이 타원으로 보임).

---

## 3. 다음(2~6주): 한쪽만 고치게 만드는 사본 정리
사본이 있으면 수정이 한쪽에만 들어가고, 그 차이를 테스트가 고정해서 다음 병합을 막는다.

- **서버**: `index.js`의 죽은 사본(1절에서 진행), 라우트 verifyAuth 사본, 도우미 97개 중복. (T2-1, T2-2 ①, T2-7)
- **교사 앱**: 같은 이름 함수 두 벌(0점이 빈칸으로 보임, 1절에서 진행), initial-data 적재 두 벌, API 래퍼 4벌. (T4-1, T4-6, T4-5)
- **아카이브**: 경로 정규화 약 16벌, 시험지 읽기 약 50벌, 오류 문구 모듈을 절반만 사용, MathJax 설정 7~9벌, 인쇄 함수 두 벌. (T5-3, T5-2, T6-3, T6-2)
- **학생 포털**: 초기화 목록 두 벌, 세션 키 직접 파싱 16파일. (T3-6)

## 4. 나중(분기)
- 큰 파일 분리: Worker 라우트 2~3천 줄, 포털 `index.html`, APMS의 JS 안 CSS. (T2-9, T3-6, T4-9)
- 저장소 무게: `docs/` 증거 2,705개, `archive/tools`의 끝난 캠페인 코드 599개, `_generated` 184MB, .gitignore와 어긋난 추적 2,164개. (T8-1, T8-2, T6-6, T8-4)
- 끝난 캠페인 워크플로·도구 삭제. (T7-10, T8-3)

## 5. 원장 결정이 필요한 것 (막는 것 관련만)
- 학생 사이트 배포 관문도 "경고만"으로 할지. 메인 제안은 "사이트가 실제로 만들어지고 열리는가"(빌드와 실제 화면 확인)만 통과 조건으로 남기고 나머지는 전부 경고로 내리는 것이다. 통과하지 못하면 이전 사이트가 그대로 남으므로 학생이 깨진 화면을 보는 일은 없다. (2-1)
- 배포 관문의 캠페인 증인 2개는 11-29에 권고로 내렸다(#3646). 원치 않으면 그 PR을 되돌린다 (2-1)
- "지금 실패" 테스트와 참조 0 도구의 일괄 삭제 목록 (T7-5, T8-3)
- 이 PC `.git/info/exclude` 3줄 삭제 (2-3)
- scoped 모의 팩의 범위 밖 1문항을 다른 문항으로 바꿀지 (2-2의 5번)
- 옛 출제 창 되돌림 스위치(`assign=legacy`) 폐지 (T5-6)
- 진단평가 정답이 바뀐 133문항: 이미 본 결과를 다시 채점할지 (1절, 목록은 `D:\AI_WS\tmp\main-green\assessment-packs\answer-changes.tsv`)

---

## 6. 다른 라인과의 경계

### 제외 목록 (BRIEF, 다른 라인이 하는 중)
| 다른 라인 | 범위 | 이 계획에서 닿는 항목 |
|---|---|---|
| 배치 계획기 통합·엔진 견고화 | engine/mixed_engine 배치·넘침·그림 크기, exam/solution-render-executor, equal-slot-engine, layout-authority/materializer, 해설 모드 배치, 오답 엔진 합류 | T6-2 전부, T6-3 ③, T6-4 ④, 렌더 준비 전역, T5-7 엔진 HTML 사본, T2-9 exams.js PDF |
| 인계 12번 | 클리닉·오답 정리와 아카이브 연결, 유사 문항 코드 세 벌 | T1-3 wrong-clinics set, T2-2 ④, T2-4 wrong-clinics, T2-7 clinic-*, T4-5 clinic-print·study-material-wrong, T6-4 ①, T6-5 ② weakness, T3-2·T3-6 자습 상태, T5-3 similar-import |
| 사용설명서·단원별 기출 넓히기·학교 클릭 모의고사·문항 JS 정본 문서 후속 | "?" 도움말, 기출 부족 시 보충, 모의고사 자동 | T3-4·T3-6(포털 머리), T5-1(같은 화면), T6-1(팩 생성기), T8-5(docs/agents) |
| 등록 구조 개편·meta-slim | 조각 정본, 등록기 레인, 큰 데이터 쪼개기, 메타 줄이기 | T5-3 ④, T5-5, T5-9, T7-3, T7-4 a, T7-7, T7-9, T7-10, T8-1, T8-2 ④, T6-6 |
| workspace 분리·옛 화면 삭제(인계서) | archive2-workspace 화면별 분리, mixer.html 등 | T5-3 ①(derive 파일), T5-6, T6-5 |
| SVG 엔진·그림 파이프라인 | geometry-equation, 그림 장부, plan·렌더 | T8-3 hs-quadratic, T6-5 ③(`_plans/`), T8-1(one-route-upgrade 증거) |
| 시험지·문항 데이터 내용 | archive/exams, archive/data 값 | T6-1 ③ 정답 동기화는 데이터 변경이므로 원장 결정과 함께 |

### 그 밖에 순서를 맞출 곳
- 놀이터 리팩토링(`apmath/playground`): 이 계획은 건드리지 않는다.
- CI 라인: T1-4 ③, T2-10, T3-4 ②, T6-4 ⑤, T7 전반, T8-1 ④. main test 취소 규칙 수리와 T7-1이 같은 `ci.yml`이다.
- 학생 포털 FE: T1-1 ③, T3 전반, T4-2 ①(학생 sw.js).
- 도메인 이전 계획: T1-1 ⑤(§7-2), T5-7 ③, T8-7.
- AP Table Engine 담당: T5-8. ALIVE 라인: T6-8. EIE: T8-3 EIE 흔적.
- 메인 CI 빨강 목록(STATE.md 18:40): 이 계획과 별도로 처리 중이다. #3597이 test-inventory를 다룬다.

---

# 부록 A. 영역별 상세 (조사 보고서 정리)

본문 2~4절이 가리키는 T 번호의 상세다. 조사 시점의 순서 제안은 0절의 방향에 맞춰 본문으로 다시 줄 세웠으므로 여기에는 싣지 않았다.

공통 표기
- **[불변]**: 출력이 바뀌지 않는 단계. **[변경]**: 출력(화면·응답·인쇄)이 바뀌는 단계.
- **Worker**: `apmath/worker-backup/**`가 병합되면 Worker가 즉시 자동 배포된다(`.github/workflows/apms-worker-deploy.yml`). 아카이브 파일 7개(`archive2-canonical/-core/-history/-output/-output-contract.js`, `exam-display-title.js`, `mixer-selector.js`)도 Worker 번들에 들어가므로, 이 파일을 고쳐도 Worker가 재배포된다(`tools/ci/apms-worker-bundle-paths.txt`).
- **포털 버전**: 학생 포털 파일을 고치면 손으로 버전을 올려야 한다(T3-4).
- "메인에 보냄"은 조사자가 "지금 바로" 후보로 메인에 먼저 알린 것이다.

### T2 서버(Worker) 구조

#### T2-1 `index.js`의 죽은 사본 삭제 [S]
- **왜**: 작업자가 index.js 사본을 고치면 효과가 없다. 예를 들어 학부모 리포트 문구를 고쳤는데 그대로인 일이 생긴다.
- **지금**: index.js는 3,725줄이다(worker-data는 3,726줄로 셌다). 두 조사자의 수치가 다르다. worker-api(도달 분석): 최상위 선언 120개 중 66개, 2,254줄에 도달할 수 없다. 같은 이름 비교 61개 중 25개가 다르다. worker-data(참조 0 반복): 함수 62개, 약 1,970줄이다. 사본 97쌍 중 44쌍이 다르다. 예: 학부모 문구: `index.js:1764` buildReportWritingSeeds vs 실제 `reports-ai.js:307`, `index.js:2052` buildLearningLifeSeeds. `index.js:953` scanTimetableConflicts vs `timetable-conflicts.js:38`. 외부에서 import하는 것은 `tools/test-report-cohort-stats.mjs`의 buildReportExamCohortStats(살아 있음)뿐이다.
- **단계**: [불변] 삭제만 하는 PR 1~2개(AI 리포트 묶음 1507~2979 / 나머지). 두 조사자 모두 메인에 보냈다.
- **위험**: Worker 재배포.
- **완료**: `node --check`, `tools/test-report-cohort-stats.mjs`, `apms-worker-test-gate.sh`를 통과한다. index.js를 읽는 테스트를 통과한다. 조사자마다 9개와 14개로 다르게 셌으므로 합집합을 돌린다. `worker-api/index-dead.mjs`를 다시 돌리면 dead 0이다.

#### T2-2 인증 코드를 한 벌로, 인증 게이트를 표 하나로 [M, ① S]
- **왜**: 인증 규칙을 강화할 때 한 곳만 바뀐다(T1-1·T1-2를 고칠 때 가장 큰 사고 위험). 공개 분기와 교사 분기가 한 함수에 섞여 있어, 분기를 추가하다 인증을 빠뜨리면 바로 공개 API가 된다(check-init이 그런 구조다).
- **지금**: verifyAuth가 8벌이다: `index.js:199`와 check-omr:7, class-daily:9, exams:31, homework-photo:7, operations:5, reports-ai:5, study-material-wrongs:42. 라우트 사본은 Basic만 받고 login_id를 돌려주지 않는다. index가 먼저 중앙 verifyAuth를 부르므로 사본만 성공하는 경우는 없다. index와 helpers에 같은 helper가 두 벌 있다: isAdmin·isStaff·canAccess*·getAllowedClassIds·makeId·safeAll·jsonResponse·readJsonBody·headers. `index.js:40`과 `response.js:2`의 Methods 목록이 다르다. 게이트가 두 층이다. index에서 401까지 처리하는 리소스 15묶음: `index.js:3263, 3284, 3291, 3301, 3314, 3621`. teacher=null로 넘기는 12묶음(3609~3716): 분기마다 requireTeacher를 따로 쓴다(exams 26회, homework-photo 10회). 표본에서 누락은 찾지 못했다. 지점(branch) 격리는 없다. 담당반이 유일한 경계다. `teachers.js:10`은 권한이 부족할 때 401을 준다. FE는 401이면 로그아웃시킨다(`core.js:88`). `student-portal.js:59`에 깨진 문자열 `'?ъ썝'`이 남아 있다.
- **단계**: ① [불변] 라우트 verifyAuth 사본 7벌(약 110줄)을 지운다. `teacher || await verifyAuth(...)`는 `teacher`로 바꾼다. requireTeacher 이름은 유지한다(`tests/archive-unit-given-exclude.test.js:267`). 메인에 보냄. ② [불변] `helpers/auth.js`에 verifyAuth·세션·학생 토큰·PIN 확인·해시를 모은다. ③ [불변] 라우팅 표 `{resource, auth:'teacher'|'admin'|'student'|'public', handler}`를 두고 index가 표대로 게이트한다. 공개 목록 테스트 1개를 둔다. ④ [변경] teachers.js:10은 403으로 바꾸고, `'?ъ썝'`을 지운다(1줄, 클리닉 라인과 조율).
- **위험**: Worker 재배포. 리소스 하나라도 잘못 분류하면 401이 난다. 라우트 파일을 문자열로 읽는 테스트를 함께 고쳐야 한다.
- **겹침**: study-material·student-portal의 클리닉 부분.
- **완료**: verifyAuth 정의가 1개다. 공개 리소스는 표에 적힌 것만 열린다(테스트).

#### T2-3 스키마 정본·적용 장부·운영 인덱스 [M, 인덱스 확인 S]
- **왜**: 새 기능을 만드는 작업자가 schema.sql만 보고 칼럼을 빠뜨린다. 복구 연습이나 새 DB 구성이 운영과 다르게 된다. 인덱스가 정말 빠져 있다면 학생 수와 시험 기록이 늘수록 선생님 첫 화면과 리포트가 느려진다(**추정**).
- **지금**: 규모: 스키마 테이블 74개, 인덱스 226개(`schema.sql` 1,390줄). schema.sql에 없는 것: 마이그레이션에만 있는 테이블 22개, 칼럼 45개, 인덱스 92개. `wrong_clinic_*` 5개 테이블은 코드 DDL에만 있다(`wrong-clinics.js:55-172`). 마이그레이션 69개에 적용 장부가 없다. 이름 체계가 섞여 있고, 같은 인덱스를 두 번 만드는 파일이 있다(`stage5g2_pin_unique.sql`, `stage5g_2_pin_unique.sql`). 배포 워크플로는 "apply by hand"라고 적는다(`apms-worker-deploy.yml:18-20`). 그래서 런타임에 칼럼을 확인하는 곳이 21곳이다. 테스트 DB도 손으로 조립한다(`tests/archive2-worker-runtime.mjs:168-330`). 인덱스: `migrations/20260914_restore_missing_source_indexes.sql:1-18`은 9월 운영 대조에서 빠진 27개를 담고 있다(exam_sessions 4, wrong_answers 2, class_students 2, students 2, school_exam_records 4, academy_schedules 3 등). 파일에 "intentionally not applied"라고 적혀 있다. 그 뒤 적용 기록은 없다.
- **단계**: ① 원장이 운영에서 인덱스 목록을 읽기 전용으로 확인한다. 빠진 것만 `CREATE INDEX IF NOT EXISTS`로 적용한다. ② 원장이 `sqlite_schema`를 덤프한다. 그것으로 schema.sql을 다시 만들고 정본으로 선언한다. ③ `migrations/APPLIED.md` 장부를 두거나, 새 파일부터 `NNNN_` 번호와 `wrangler d1 migrations apply` 체계로 바꾼다. 옛 stage/phase 파일과 중복 파일은 `_archive/`로 옮긴다. ④ "schema.sql에 마이그레이션의 테이블·칼럼이 다 있다" 대조 테스트를 넣는다(개수 고정 없음).
- **위험**: ①②는 운영 D1이라 원장 손이다. 인덱스를 만드는 동안 쓰기가 잠깐 막힌다. ③④는 Worker 재배포만 따르고 무해하다.
- **완료**: 장부와 운영이 일치하고, 대조 테스트가 통과한다.

#### T2-4 요청할 때마다 스키마를 만드는 곳 [S+S]
- **지금** (11-18 가설 중 일부만 유효: `figure-reports.js`는 이미 고쳐졌다. 남은 DDL은 20문, 2곳) `wrong-clinics.js:55-182` ensureWrongClinicTables: CREATE TABLE 5개와 INDEX 3개를 batch로 보내고, PRAGMA를 읽고, 필요하면 ALTER 4개를 보낸다. 캐시가 없다. 호출은 10곳이다. 학생 포털 클리닉 3곳(`student-portal.js:704, 716, 729`)이 포함된다. `index.js:416-454` ensurePublicInquiriesTable: 약 10번 순차 왕복한다(전체 UPDATE 2문 포함). 인증 없는 POST(`index.js:3250-3254`)도 이 쓰기를 일으킨다.
- **왜**: 학생 포털 클리닉 응답이 매번 D1 왕복 2~3회만큼 느려진다.
- **단계**: ① [불변] 두 함수에 모듈 단위 1회 메모를 둔다. `tests/public-inquiry-schema-self-heal.test.mjs:12-18`이 소스를 잘라 실행하므로 이 테스트도 같이 고친다. ② [변경] 정의를 마이그레이션으로 옮기고 코드의 DDL을 지운다. 운영 D1 적용이 먼저다(원장 손).
- **겹침**: wrong-clinics는 클리닉 라인(인계 12번). **완료**: 요청 경로에 DDL이 없다.

#### T2-5 선생님 첫 화면(initial-data)의 큰 조회 [M]
- **왜**: 학생과 기간이 늘수록 첫 화면이 느려지고 응답이 커진다. PIN·주소·보호자 전화가 모든 관리자 브라우저 메모리에 들어간다.
- **지금** (11-18 가설 확인) 관리자 분기(`index.js:3407-3446`): 20개 쿼리 대부분이 `SELECT *`다. students·classes·class_students·class_textbooks는 무제한이다. `students *`에 student_pin·student_address·parent_phone이 들어 있다. `class_exam_assignments * LIMIT 500`이 시험지 사본 `mixed_payload_json`까지 싣는다. 출제 목록 API는 이미 `has_mixed_payload` 플래그로 이 칼럼을 피한다(`exams.js:2131-2132`). 교사 분기(`index.js:3524` 부근): wrong_answers에 기간·LIMIT가 없다. Worker 전체로는 `SELECT *` 327곳, WHERE·LIMIT 없는 SELECT 48개다.
- **단계**: ① [변경] mixed_payload_json을 빼고 has_mixed_payload를 준다. FE가 이 칼럼을 쓰는지 먼저 확인한다. ② [변경] students는 필요한 칼럼만 고르고, PIN은 따로 보는 API로 옮긴다. ③ [변경] 교사 분기 wrong_answers를 최근 300 세션으로 한정한다(관리자 분기와 같은 방식).
- **위험**: Worker 재배포. 칼럼이 사라지면 APMS 표시가 깨질 수 있다.
- **선행**: T4-6(FE 적재 통합)과 같이 보면 좋다.
- **완료**: 응답에 PIN·주소·mixed_payload_json이 없다. APMS 화면을 실제로 열어 확인한다.

#### T2-6 반복문 안 쓰기가 중간에 실패하면 반쯤 저장됨 [M, PR 3개]
- **지금**: `eie.js:983-1013`은 DELETE 뒤 칸마다 await INSERT를 한다. 중간에 실패하면 시간표 시트가 반쯤 빈다. `timetable-versions.js:483-505`는 순차 INSERT OR IGNORE라 다시 실행하면 된다. `study-material-wrongs.js:786-812`, `963-975`는 학생·문항마다 순차로 쓴다. 시간표 적용(`activateVersion*`)은 batch 1회라 안전하다(`:1034, 1184`).
- **단계**: [불변] `env.DB.batch`(원자적)로 바꾼다. 파일 하나에 PR 하나. 문장 수 한도가 있으니 묶음을 나눈다.
- **위험**: Worker 재배포. **완료**: 실패를 주입한 테스트에서 이전 상태가 유지된다.

#### T2-7 도우미 중복과 "받은 시험지인가" 규칙 복붙 [M]
- **지금**: 같은 이름 함수 97개가 2벌 이상이고, 그중 44개는 내용이 다르다. 칼럼 캐시가 8벌이다(check-omr:5, exams:60, student-portal:30, assessment-result-items:24, clinic-provenance:32, clinic-repeat:193, student-learning-history:53, given-question-uids:17). `helpers/assessment-result-items.js:39-44`는 PRAGMA가 일시 실패하면 빈 Set을 캐시한다. 그러면 그 isolate가 사는 동안 칼럼이 "없는" 것으로 동작한다. 다른 벌은 실패를 캐시하지 않는다(`check-omr.js:61-63`). 날짜 등 작은 도우미: todayKstDateString 5벌, kstDateString 3, todaySeoul 2, makeId 3, sha256hex 4. `helpers/time.js`(288줄)를 import하는 파일은 3개뿐이다. 수신자·제외·취소 SQL 조립: `student-portal.js` 한 파일에만 3벌이다(137, 307, 473). exams·given-question-uids·student-learning-history·clinic-repeat에도 같은 판단이 있다. 주석도 같은 규칙을 요구한다(`student-portal.js:113~115`). 피해(취소된 시험지가 일부 화면에만 보임)는 **추정**이다.
- **단계** (모두 [불변]) ① `helpers/schema-probe.js`로 모은다. 실패는 캐시하지 않는 쪽으로 통일한다(오류 경로만 바뀜). ② `helpers/kst.js`로 날짜 도우미를 합친다. ③ `helpers/assignment-recipient-sql.js`로 수신자 규칙을 모은다.
- **위험**: Worker 재배포. **겹침**: clinic-provenance·clinic-repeat는 클리닉 라인.

#### T2-8 응답·오류 형식 세 갈래 [M]
- **지금**: 오류 본문 모양: `{error}` 281곳, `{success:false,error}` 212곳, `{success:false,message}` 15곳. 라우트 자체 래퍼가 13벌이다. 500 응답에 D1 원문이 그대로 나가는 곳: `exams.js:1946, 1993, 2102`, `archive-saved-papers.js:507`. 전역 catch는 일반 문구를 낸다(`index.js:3720~3722`).
- **단계**: ① [불변] `response.js`에 ok/fail 한 벌을 두고 래퍼를 바꾼다. ② [변경] 500 응답에서 원문을 빼고 로그로 보낸다.
- **위험**: FE가 error와 message 중 하나만 읽는 곳이 있을 수 있다(**추정**). 서버 문장을 정규식으로 맞추는 FE가 있다(`archive2-assign.js:248-280`, T5-2). 문구를 바꿀 때 같이 본다.

#### T2-9 2,000~3,000줄 라우트 파일과 문자열 고정 테스트 [L]
- **지금**: billing-accounting-foundation.js: 함수 하나(759~3055)에 하위 자원 21개가 들어 있다. exams.js: class-exam-assignments(1773~2575)와 exam-sessions(2575~3280)가 인라인이다. timetable-versions.js: 함수 91개. worker를 다루는 tests 52개가 모두 파일을 문자열로 읽는다(실제 import·실행은 19개). 참조 수: exams.js 20, eie.js 15, student-portal 9, billing 8.
- **단계**: ① 문자열 테스트를 "파일 묶음 읽기" helper로 바꾼다. ② [불변] `routes/billing/*.js`, `routes/exams/{assignments,sessions}.js`로 옮기고 원 파일에는 디스패처만 남긴다.
- **위험**: Worker 재배포, 문자열 테스트 대량 수정. **겹침**: exams.js의 PDF·archive2 쪽은 엔진 배치 라인.

#### T2-10 배포 게이트와 Worker 테스트 [M]
- **지금**: `tools/ci/apms-worker-test-gate.sh`는 테스트 15개를 돌리고, 대부분 archive2·출제·진도다. 파일 이름으로 참조하는 테스트가 없는 파일이 21개다(이름 기준 후보). 예: homework-photo(911줄), reports-ai(1,681), study-material-wrongs(1,201), attendance-homework, auth, `helpers/clinic-repeat`(2,003). 수납(테스트 8개)·시간표·학생 테스트는 일반 CI에만 있다. CI 실패는 병합을 막지 않으므로, 병합하면 게이트만 거쳐 운영에 배포된다(`apms-worker-deploy.yml:96-125`). 배포 뒤 스모크와 자동 롤백이 없다. Worker helpers를 import하는 `tools/test-*.mjs` 8개(예 `tools/test-student-create-idempotency.mjs:1-19`)는 인벤토리·CI 밖에 있다(T7-6).
- **단계**: ① [불변] 게이트에 billing 8개·timetable·students 테스트를 추가한다. ② 배포 뒤 health 스모크를 넣고, 직전 tag로 되돌리는 절차를 문서로 둔다. ③ tools/test-*.mjs를 tests/로 옮긴다. ④ homework-photo·attendance-homework에 node:sqlite 단위 테스트를 1개씩 만든다.
- **위험**: 게이트가 길어진다. **겹침**: CI 라인(배포 워크플로).

#### T2-11 외부 AI 호출에 시간 제한 [S]
- **지금**: `reports-ai.js:1418, 1473, 1529`의 프록시 fetch에 AbortSignal이 없다. 실패하면 fallback 리포트를 쓰는 처리는 있다(1450~1460).
- **단계**: 3곳에 `AbortSignal.timeout(25000)`를 넣는다. 시간 초과는 기존 fallback을 탄다.
- **위험**: Worker 재배포. 제한이 너무 짧으면 정상 응답도 fallback이 된다.

### T3 학생 포털

#### T3-1 통신이 잠깐 끊기면 로그아웃 [S]
- **지금**: 앱을 열면 저장된 세션으로 loadHome을 부른다(`apmath/student/index.html:2610-2614`). loadHome은 어떤 오류든 clearSession+renderLogin으로 처리하고(`:721-728`), 브라우저 원문 메시지를 그대로 보여 준다(`:630`). 서버 호출 5곳(`:540, :557, :574, :2099`, 버전 확인 `:298`)에 시간 제한이 없다. 15초 제한이 있는 `student-fetch.js`는 자습 모듈 3개만 쓴다. 응답이 오지 않으면 로그인 버튼(`:651-656`)과 부팅 화면(`:2613`)이 수 분 동안 잠긴다. 이 경로를 검사하는 테스트가 없다.
- **단계**: ① [변경, 포털 버전] apiGet/apiPost에 시간 제한을 붙이고 오류에 status를 담는다. loadHome은 401/404일 때만 세션을 지운다(Worker `student-portal.js:50,60,69`와 맞춤). 다시 시도 버튼을 두고, 가짜 fetch 테스트로 TypeError·500·401 세 경우를 확인한다. ② [변경] `catch → toast(e.message)` 자리(`:589, :671, :1768` 등)의 문구를 한국어 공통 함수로 바꾼다.
- **위험**: 401 판정이 틀리면 만료된 세션이 남아 빈 화면이 된다. Worker 변경은 없다.
- **완료**: 오프라인과 500에서 세션이 유지되고, 401에서만 로그인 화면이 나온다.

#### T3-2 서비스 워커가 `archive/data/*.json`을 옛 사본으로 준다 [S]
- **지금**: `apmath/student/sw.js:93-98`은 `?v=` 없는 같은 출처 GET을 캐시 먼저로 영구 보관한다. 이 분기로 가는 파일: 같은 유형 색인과 조각(`self-study-type.js:29, :398, :314-315`), `similar-links-v1.json`(`similar-link.js:16`), 그림 갱신 색인. 그림 갱신 색인은 부르는 쪽이 `cache:'no-cache'`를 쓰지만 무시된다(`archive/student-svg-refresh.js:73`). 11-24에 `archive/exams/*.js`만 네트워크 먼저로 바꿨다(`sw.js:76-81`, `450712a98b`).
- **단계**: [변경] `sw.js:78` 정규식을 `/\/archive\/(exams\/.+\.js|data\/.+\.json)$/`로 넓힌다. `tests/student-portal-sw-exam-files.test.js`에 data JSON 경우를 추가하고 포털 버전을 올린다. T3-1과 같은 버전 올림에 묶을 수 있다.
- **겹침**: 유사 문항 라인에 알린다(바꾸는 파일은 sw.js 하나).


#### T3-4 포털 버전 손 관리와 매번 다시 받기 [M, ① S]
- **지금**: 손으로 맞추는 값이 5종이다: `index.html:70` STUDENT_APP_VERSION, `?v=2026.11.28.1` 20곳, `sw.js:5`, `manifest.json:4`, `student-version.json:2`. 이와 별개로 archive 파일 날짜형 `?v=` 4종(`:18-26`)과 자습 동적 로드 5종(`self-study-view.js:24-28`)도 손으로 관리한다. 10-29 이후 포털 버전 올림 커밋이 25번이다. 빌드에는 내용 해시 스탬프 기능이 있다(`tools/lib/stamp-html-versions.mjs`, `build-archive-pages-site.mjs:574-604`). 그러나 공개 배포 검증이 "저장소 바이트 = 공개 바이트"를 비교하므로, 학생 포털·플래너·숙제·오답 인쇄·두 엔진 HTML은 제외된다(`build-archive-pages-site.mjs:566-572` → `tools/ci/student-portal-public-release.mjs` PUBLIC_ASSETS). `?v=` 요청은 networkFirst+no-store다(`sw.js:83-91`, `:28`). 그래서 열 때마다 자원 24개와 index.html, 614,442바이트를 다시 받는다. 스크립트 20개가 `<head>`에서 동기 로드된다.
- **단계**: ① [불변] `tools/bump-student-portal-version.mjs`와 테스트를 만든다(기본 dry-run, 날짜형 `?v=`는 건드리지 않음). 메인에 보냄. ② [변경] 공개 검증이 빌드 결과(찍힌 바이트)와 비교하게 바꾸고, 포털을 versionStamp 대상에 넣는다. SW 버전은 해시 묶음에서 만든다. ③ ②가 끝난 뒤에만 `?v=` 자원을 "캐시 먼저+뒤에서 갱신"으로 바꾼다.
- **위험**: ②는 배포 관문 변경이다. 틀리면 학생 배포가 막히거나 잘못 통과한다. ②보다 ③을 먼저 하면 옛 사본이 남는다.
- **겹침**: CI 라인(배포 관문), "?" 도움말 라인(index.html 머리), T6-4.

#### T3-5 옛 플래너 사본이 아직 배포된다 [S]
- **지금**: 루트 `planner/index.html`은 947줄이고 실질 수정이 05-10이 마지막이다. 현행 `apmath/planner/`는 1,774줄이다. 코드 링크는 0이지만 배포 목록 `trees`에 들어 있다. 도메인 이전 계획 §1.1은 루트 쪽을 학생 화면으로 적고 있다.
- **단계**: [변경] 쿼리를 유지하는 이동 페이지로 바꾼다. 다음 PR에서 manifest와 계획서를 갱신한다.
- **위험**: 인쇄물·QR 배포 여부는 확인하지 못했다. 이동 페이지로 두면 안전하다.

#### T3-6 index.html 한 파일에 전역 57개, 초기화 목록 두 벌 [L, ① S]
- **지금**: 인라인 2,600줄, 함수 165개, 최상위 상태 57개(`:81-127`)다. 학생 전환 때 초기화 목록이 saveSession(`:426-450`, 23항목)과 clearSession(`:499-536`, 30항목)에 따로 있다. `selfStudyTypeExhausted`(`:93`)는 어느 목록에도 없다. 그래서 같은 탭에서 다음 학생에게 앞 학생의 표시가 남는다.
- **단계**: ① [불변] `resetStudentState()` 하나로 모은다(순수 이동, `selfStudyTypeExhausted` 추가는 별도 한 줄 [변경]). ② [불변] `session-api.js`(T3-1과 함께), `omr-view.js`, `wrong-clinic-view.js` 순으로 떼어 낸다.
- **위험**: 많은 테스트가 index.html 원문을 정규식으로 읽는다(예 `student-portal-self-study-type.test.js:279, :415`). 포털 버전 올림.
- **겹침**: 자습 상태는 유사 라인, 클리닉은 클리닉 라인, 머리 구조는 "?" 도움말 라인.

### T4 교사 앱(APMS)

#### T4-1 같은 이름 함수 두 벌(0점이 빈칸) [S]
- **지금**: `apEscapeHtml`이 두 벌이다: `core.js:1532`와 `dashboard.js:50`. dashboard.js가 나중에 로드되어(`index.html:1113` > 1075) 이긴다. dashboard.js 판은 숫자 0을 빈 문자열로 만들고 작은따옴표를 escape하지 않는다. 호출은 606곳이다. 결과: `core.js:1566` 0점 문항이 "점"으로, `:1604`·`:1639` 오답 0회가 "오답 회"로 보인다. `classroom.js:2265`만 따로 보정했다(한쪽만 고친 흔적). `goHome`도 `core.js:2473`과 `ui.js:1607` 두 벌이고 ui.js 판이 이긴다.
- **단계**: ① [변경, 아주 작음] `dashboard.js:50-53`을 지우고 `tests/fixtures/apmath-surface-dashboard.json:60`을 갱신한다. ② [불변] index.html 전 스크립트 대상 "최상위 이름 중복 0" 테스트(`tests/apmath-no-duplicate-globals.test.js`)를 만든다. 허용 목록 2개로 시작해서 0으로 줄인다.
- **위험**: Pages 배포만 있다. **완료**: 0점이 "0점"으로 보이고, 중복 선언이 0이다.

#### T4-2 교사 서비스 워커가 학생 포털 캐시를 지운다 [S~M]
- **지금**: `apmath/service-worker.js:16` activate는 같은 출처의 모든 캐시를 지운다. 학생 `sw.js:44`도 똑같다. 그래서 공용 기기에서 둘이 번갈아 서로의 캐시를 지운다. fetch(28-51)는 아카이브 시험지·그림을 포함한 같은 출처의 모든 GET을 `?v=` 키로 쌓고 지우지 않는다. no-store(35)가 페이지의 `force-cache`(`qr-omr.js:84`, `report-center.js:912`)를 무력화한다. SW 버전도 손으로 맞춘다(`index.html:1120`, `CACHE_NAME 'v4-playground'`).
- **단계**: ① activate에서 `apmath-os-shell-` 접두사 캐시만 지운다. 학생 sw.js도 같은 원칙으로 맞춘다(T3). ② 캐시 대상을 apmath 셸로 좁히고, 같은 경로의 옛 `?v=` 항목을 지운다. ③ 아카이브 시험지는 SW를 통과시킨다.
- **위험**: 오프라인 대체 동작이 바뀐다(Pages만).

#### T4-3 교사 index.html의 손 `?v=` → T6-4

#### T4-4 호출되지 않는 함수·파일과 죽은 쪽을 시험하는 테스트 [M, ① S]
- **지금**: 죽은 함수: 한 번만 정의되고 호출되지 않는 최상위 함수가 93개, 약 1,240줄이다. 직접 확인한 것은 11개이고 나머지 82개는 집계 **추정**이다. 예: `core.js:410`(88줄), `classroom-planner.js:1421`(84), `report-center.js:8449`, `dashboard.js:956`. 죽은 쪽을 시험하는 테스트: `tests/schedule-dashboard-series.test.js:41`이 죽은 `dashboard-admin.js:11`을 시험한다. 이 함수는 살아 있는 `dashboard.js:1255`와 이름만 다른 완전 복사다. `tests/apmath-student-detail-memo-blank.test.js:16`도 죽은 `student.js:1183`을 읽는다. 죽은 파일: `apmath/css/apms-student-experience.css`(273줄), `apmath/js/wangji-foundation.js`(38), `eie/js/views/eie-timetable-months.js`(11).
- **단계**: ① [불변] 확인된 11개와 죽은 파일 3개를 지운다. 메인에 보냄. ② 나머지 82개를 파일별로 확인해 지우고, 테스트를 살아 있는 쪽으로 옮긴다. ③ surface fixture를 "이름 목록 고정" 대신 "중복·미정의 0" 검사로 바꾼다.
- **위험**: `window[name]` 동적 호출, 콘솔·북마클릿 사용.
- **완료**: 참조 grep 0. `apmath-global-surface.test.js --update` 후 통과, `apmath-onclick-defined.test.js` 통과.

#### T4-5 서버 호출 래퍼 4벌, 시간 제한 없음 [M]
- **지금**: 래퍼 4벌: `core.js:512` api, `study-material-wrong.js:31` call(), `wangji-student-management.js:59-77`(401 처리 없음, 자체 주소 20-22), `clinic-print.js:480`(제외 영역). 직접 fetch 6곳: `classroom-planner.js:19,306`, `report-text.js:1258`, `ws-exam-workspace.js:922`, `core.js:769·802`. 시간 제한이 없어서 느린 망에서 "데이터 동기화 중..."이 끝나지 않는다. `api.get`은 네트워크 실패 때 `{}`를, 5xx 때 서버 JSON을 그대로 돌려준다(`core.js:513-521`).
- **단계**: ① [불변] `api.request(method, path, {timeoutMs})`에 401/403 처리를 모으고 직접 fetch 4곳을 옮긴다. ② [변경] GET 20초 시간 초과와 실패 토스트를 넣는다.
- **위험**: 동기화 대기열의 멱등 키 규칙(`core.js:594-597`)은 건드리지 않는다.
- **겹침**: clinic-print·study-material-wrong은 클리닉·오답 라인.

#### T4-6 initial-data 적재가 두 벌이고 이미 어긋남 [S]
- **지금**: `core.js:850-893`(loadData)과 `927-969`(refreshDataOnly)가 표 40개를 손으로 나열한다. refresh 쪽에는 `exam_question_reviews`·`exam_analysis_meta`가 없다. 표마다 빈 배열로 둘지 이전 값을 유지할지가 다르다(944-956 vs 957-968). 다시 받기 호출은 42곳이다.
- **단계**: 표 목록 하나와 `applyInitialData(data,{keepMissing})` 하나로 합치고 누락 2표를 채운다. 저장 뒤 새 값이 보이게 되는 변화가 있다.
- **완료**: `tests/apmath-examdata-loaders.test.js` 등 core 테스트를 통과한다. 메인 후보로 적혔다.

#### T4-7 중복 제출 방지가 없는 화면 [M]
- **지금**: 쓰기 호출 수 대비 방지 장치 수: `schedule.js` 16/0, `dashboard-admin.js` 8/0, `management.js` 29/12. 예: `schedule.js:920` addUnifiedSchedule은 버튼(907)을 막지 않는다. 서버 쪽 중복 방지는 확인하지 못했다(**추정**).
- **단계**: 공통 `apmsRunOnce(button, asyncFn)`를 만들어 schedule.js부터 적용하고, 다음에 dashboard-admin과 나머지에 적용한다.

#### T4-8 학부모 리포트 작성일이 아침에 하루 틀림 [S]
- **지금**: `report-center.js:2497`, `5458`이 `toISOString().slice(0,10)`(UTC)를 쓴다. 그래서 오전 9시 전에 뽑으면 전날 날짜가 찍힌다. "오늘 날짜" 도우미는 12벌이고, 인라인 `toLocaleDateString('sv-SE')`가 92곳이다.
- **단계**: ① [변경] 두 줄을 `getTodayKstDateText()`로 바꾼다. ② [불변] 도우미를 core 하나로 모은다.

#### T4-9 JS 안 CSS와 인라인 style [L, 나중]
- **지금**: `<style>`을 만드는 함수가 31개, CSS 줄이 1,993줄이다. 큰 것: `report-center.js:7275`(986줄), `classroom-planner.js:446`(466). index.html 인라인 CSS 984줄(18-1002), 인라인 `style=` 1,914개, `!important` 1,101개.
- **단계**: [불변] 인쇄 CSS, 플래너 CSS, index 인라인 CSS 순으로 같은 주입 순서를 지키며 파일로 옮긴다. override 병합([변경])은 렌더 비교 하네스가 생긴 뒤에 한다.
- **위험**: 리포트 PDF 인쇄의 CSS 순서.

#### T4-10 그 밖 (기록)
- 전역 이름공간: 45파일, 함수 2,466개, `onclick=` 732개. `state.ui.currentClassId`를 9파일이 쓴다. 할 일은 T4-1 ②의 중복 0 테스트와 `apmsSetCurrentClass()` 하나다. 모듈 전환은 보고서가 권하지 않는다.
- 테스트 0인 파일: `wangji-student-management.js`(997줄), `student-export.js`(339), EIE `eie-operation-schedule.js`·`eie-excel-parser.js`·`eie-operation-memos.js`, `apms-compat` 2파일. wangji-student-management의 인증 헤더 테스트부터 만든다(T4-5와 함께).

### T5 아카이브 화면·자료 흐름

#### T5-1 단원별 기출만 원본 문항을 검증 없이, 다른 규칙으로 복원 [M]
- **지금**: `unit-past-exams.js:245-268`은 원본을 `<script>`로 전역에 주입한다(`?v=20260827b` 고정, `:110-118`, `:254`). 문항은 id→번호→자리 순으로 찾고(`:273-286`), 해시·지문 확인이 없다. 다른 화면은 `archive2-source.js`를 쓴다: fetch+격리 평가(`:20-38`), 지문 확인(`:49-59`), 원본 해시 주소(`:184`). 그런데 `unit-past-exams.html`은 이 파일을 싣지 않는다.
- **왜**: 원본이 바뀌면 문제지 만들기는 막고 알리지만, 단원별 기출은 번호가 같은 다른 문항을 그대로 낼 수 있다(선생님·학생).
- **단계**: ① [불변] `archive2-source.js`를 싣고, 지문 확인은 끈 채 `Archive2Source.load`로 바꾼다. ② [변경] 복원을 `Archive2Source.restore(…, {requireSourceHash:true})`로 바꾸고, 실패 문항은 missing으로 빼며 알린다. ③ 전역 주입 loadScript를 지운다.
- **위험**: 어긋난 문항이 단원별 기출에서 빠진다(의도). Pages만.
- **겹침**: "단원별 기출 넓히기" 라인(같은 화면). 순서를 조율한다.

#### T5-2 공용 오류 문구 모듈을 절반만 씀 [S~M]
- **지금**: `archive2-error-detail.js`(11-18 이후 생김)를 끝까지 쓰는 곳은 workspace와 generated-bank, 2곳이다. 자기 규칙을 쓰는 곳: `archive2-assign.js:248-280`이 서버 한국어 문장을 정규식으로 맞춘다. `unit-past-exams.js:96-101, 338-341`은 사본이다. `:244`에서 위치 정보를 실어 두고 화면에 보일 때 버린다. `:601,714,732`는 `alert(error.message)`다. `problem-bank-search.html:252,266,356`은 원문 그대로다(영문 경로 포함). 토스트 JS·CSS가 2벌이다.
- **단계**: ① [불변] 토스트를 공용으로 옮긴다. ② [변경] unit-past와 검색 화면이 `describe()`를 쓰게 한다. ③ assign의 정규식을 서버 오류 코드(`error.data.code`)로 바꾼다. 서버 응답 형식이 바뀌면 Worker 협의가 필요하다(T2-8).
- **위험**: 문구를 고정한 테스트가 있을 수 있다.

#### T5-3 경로 정규화·시험지 읽기 규칙이 여러 벌 [M]
- **화면 쪽** (11-18의 "19벌"은 지금 약 16벌, 규칙 4종): 전체형: `archive2-canonical.js:18`, `archive2-core.js:70`(Worker 번들). NFC 없음: `archive2-workspace-derive.js:99`, `meta-foundation-runtime.js:33` 등. `exams/`만 처리: `unit-past-exams-core.js:315`, `question-identity.js:9` 등. 반대 규약: `engine.html:1481-1512`. 옛 학기 후보 규칙 2벌이 서로 다르다(`unit-past-exams-core.js:319-330`, `student-svg-refresh.js:36-40`). 실제로 어긋난 흔적은 못 찾았다(피해는 **추정**).
- **도구 쪽** (`archive/tools`): 시험지 JS를 읽는 함수가 약 50벌이다(loadBank 22곳·본문 21가지 등). 등록 경로의 네 벌이 서로 다르다. `auto-register-merged-source.mjs:67-74`: 16MB 상한, 샌드박스에 console이 없다. `reviewed-apply-core.mjs:249-257`: `window.questions`를 먼저 보고, examData 대체가 없다. 지문 함수 사본이 8곳이다. 같은 이름인데 뜻이 다른 것도 있다(`generated-meta/rebuild-main-source-consumer.mjs:25`, fnv1a64). 정렬 JSON 직렬화가 104벌이다.
- **단계**: ① [불변] derive의 사본을 `C.normalizeFile`로 바꾼다(5줄, 메인 후보). 다음에 `unit-past-exams-core.js:315`를 core로, 옛 학기 규칙을 core 한 곳으로 옮긴다. ② [불변] `archive/tools/lib/exam-bank.mjs`를 하나 만들고 fixture 테스트를 둔다. 처음에는 아무것도 바꾸지 않는다. ③ 시험지 중 두 배열이 동시에 있거나 console을 쓰는 파일 수를 센다. 0이면 이관해도 불변이다. ④ 등록 밖 도구부터 이관한다. 등록 경로는 등록 라인이 한다.
- **위험**: 읽기 우선순위를 통일하면 특정 시험지의 등록 결과가 바뀔 수 있다. 그래서 ③이 먼저다.
- **겹침**: workspace 분리 라인(derive 파일), 등록 구조 개편, 유사 문항 코드 세 벌(`similar-import/lib.mjs`).

#### T5-4 Worker에 실리는 `archive2-core.js`에 화면 전용 규칙 46개 [M~L]
- **지금**: 내보내는 63개 중 Worker가 부르는 것은 6개, 화면만 부르는 것은 46개, 직접 부르는 곳이 없는 것은 11개다. 화면 필터 하나를 고쳐도 Worker 배포와 Pages 대기 게이트(최대 14분, `apms-worker-deploy-gate.mjs:119`)가 돈다. `archive2-canonical.js`도 같다.
- **단계**: ① [불변] 화면 전용을 `archive2-finder.js`(번들 밖)로 옮기고, core는 재내보내기로 호환한다(Worker 배포 1회). ② 화면이 새 파일을 직접 부르게 하고 재내보내기를 지운다. ③ canonical의 브라우저 로더도 같은 방식을 검토한다.
- **위험**: 스크립트 순서(HTML 6개 이상), `core.X`를 고정한 테스트.

#### T5-5 "조각 → 전체 묶음" 폴백이 화면마다 3벌 [M]
- **지금**: 같은 판단이 `archive2-workspace.js:2053-2175`, `unit-past-exams.js:1139-1249`, `problem-bank-search.html:359-420`에 각각 있다. 전체 묶음은 619개 파일, 원시 약 167MB를 하나씩 SHA-256 확인한다(`archive2-canonical.js:641-713`). 주석 실측은 진입 13.3초→7.0초다(`archive2-boot.js:288-289`). 스냅숏은 자료 PR마다 무효가 된다(`archive2-snapshot.js:12-15`).
- **단계**: ① [불변] `Archive2CatalogShards.createSession({need,onWholeBundle})`로 모은다. ② [변경] 폴백일 때 "전체 자료를 받는 중"을 표시한다.
- **위험**: 세 화면의 첫 화면 흐름이 바뀌므로 브라우저 QA가 필요하다.
- **겹침**: 등록 구조 개편(큰 데이터 쪼개기). 화면 쪽 세션만 맡는다.

#### T5-6 운영 화면 뒤 옛 경로 약 6,500줄 [L, 원장 결정 먼저]
- **지금**: 옛 `archive/index.html`(3,830줄)은 `?legacy=1`이나 옛 출제 iframe(`assign=legacy`: `archive2-workspace-core.js:384-386` 등)에서만 쓰인다. 그 안에 따로 있는 것: 자체 비밀번호 로그인 폼(`index.html:3012-3033`) 세션 토큰을 주소 해시로 넘기는 코드(`:1735-1754`, 받는 쪽 4벌) db.js 2.1MB와 폴백 61MB 카탈로그(`archive2-entry.js:62`) `mixer.html`(2,481줄)은 링크가 없다. `assign=legacy`는 테스트가 살려 둔다(`tests/archive2-assign-legacy-switch.test.js`).
- **단계**: ① 원장이 되돌림 스위치 폐지를 결정한다. ② [불변] 결정 전에도 index.html의 옛 홈과 옛 출제 창을 파일로 나눌 수 있다. ③ 결정 뒤 옛 출제 창·해시 세션·로그인 폼을 제거한다.
- **위험**: 옛 주소로 들어오는 선생님.
- **겹침**: 인계서의 "옛 화면 삭제". `assign=legacy`가 그 목록에 들었는지 확인하고, 입구 변경은 클리닉 라인과 조율한다.

#### T5-7 세션·API 클라이언트·서버 주소 사본 (세 앱 공통) [M]
- **지금**: 아카이브 화면: API 주소 7벌, 토큰→헤더 6벌, 요청 함수 2벌(`archive2-workspace-core.js:533-598`, `unit-past-exams.js:641-672`)이다. 만료 판정은 `archive2-session.js:28` 한 곳뿐이다. 교사 세션 직접 읽기: `APMATH_SESSION`을 직접 JSON.parse하는 파일이 16개다(apmath/js 3, 학생 index.html 2곳, archive 11). `archive-session.js`는 쓰기와 인계만 맡는다. 학생 세션 키: 학생 포털과 `archive/figure-zoom.js:75-76`이 각자 상수로 들고 있다. 그래서 그림 신고가 조용히 실패할 수 있다. Worker 주소를 정하는 방식이 4가지다(상수, `window.APMATH_API_BASE ||`, `WSM_*`, `WANGJI_*`). 코드에서 15곳이다(도메인 이전 계획서는 13곳으로 적음). 교사 앱의 래퍼 4벌은 T4-5에 있다.
- **단계**: ① [불변] `archive2-session.js`에 `apiBase()`·`authHeader()`를 두고, 요청 함수를 작은 공용 파일로 뺀다. ② [불변] `shared/js/`에 세션 읽기 도우미(`readTeacherSession`, `readStudentPortalSession`)를 두고 앱별 PR로 교체한다. ③ 프론트 API 주소를 `archive-asset-base.js`처럼 한 모듈에서 읽는다(도메인 이전 선택 과제 A, 착수 조건은 이미 충족).
- **위험**: 한 곳만 빠뜨리면 그 화면의 로그인 판정이 달라진다. 앱별 PR로 나눈다.
- **겹침**: 도메인 이전 계획, 엔진 HTML은 엔진 라인.

#### T5-8 표 안전 변환(AP Table allow-list) 인라인 2벌이 갈라짐 [S]
- **지금**: `generated-bank.html:402-450`과 `problem-bank-search.html:270-324`에 같은 이름의 함수가 있는데 본문이 다르다.
- **단계**: [불변] `archive2-safe-table.js`로 합치고 차이는 옵션(`wrapText`)으로 둔다. AP Table Engine 담당에 알린다.

#### T5-9 메타 런타임 팩 목록 두 벌 [S]
- **지금**: `meta-foundation-runtime.js:3-14`(10개)와 `archive2-canonical.js:138-150`(11개)가 따로 있다. `h1-original-source-v1.json`(6.7MB)이 오버레이에서 말없이 빠진다(`:210`). 의도인지는 확인하지 못했다(`:15` TODO).
- **단계**: [불변] 제외를 `OVERLAY_EXCLUDED_PATHS` 상수와 이유 주석으로 명시한다(메인 후보, 20줄 안팎). 의도는 meta-slim 라인에 확인한다.

### T6 아카이브 렌더 주변·하위 폴더·릴리스에 실리는 것

#### T6-1 진단평가 팩의 문항 사본 1,593개 [M~L]
- **왜**: 학생이 진단평가에서 이미 고친 문항의 옛 정답으로 채점받고 옛 해설을 본다. 진단 결과가 원본 문항과 이어지지 않는다(UID 부분은 **추정**).
- **지금**: `assessment-packs-1sem.generated.js`(66,047줄, 3.5MB)는 86개 팩·1,593문항의 content·choices·answer·solution을 통째로 복사해 둔다. 현재 원본과 비교한 결과: 정답 다름 133, 발문 228, 보기 102, 해설 828, 같음 713. 발문·보기가 같은데 정답만 다른 문항이 74개다(기출 67·14파일, 유형 7). 표본 `25_연향중_1학기_기말_중3_기출c.js #23`은 수학으로 확인했고, 팩 쪽이 틀린 옛 정답이다. `_sourceFile` 1,085개가 `original/original/...`로 접두가 두 번 붙어 있다. 동기화 도구 `tools/sync-diagnostic-content.js:58`은 이를 알고 건너뛰며, 어디서도 부르지 않는다. `tests/assessment-assign-panel.test.js:18,187`은 이 경로를 단언한다. 생성원이 흩어져 있다. `tools/regen-diagnostic-packs.js`는 호출처가 0이고 난이도를 하/중/상으로 고른다(AGENTS의 정수 1~5와 어긋남). `assessment-question-index-1sem.generated.js`는 저장소에 생성기가 없다. 사고 흔적: `fdb69d67ad`(11-23)는 파일명 정정이다. 11-27 batch-17/18은 팩 파일을 직접 고쳤다.
- **단계**: ① [불변] 팩↔원본 차이 보고 도구를 만든다("정답만 다름" 목록 포함). ② [자료 변경] 이중 접두 1,085개를 정정하고 테스트 단언을 갱신한다. ③ [학생 출력 변경] 정답·발문·보기를 동기화한다. 이미 본 시험 결과와의 관계는 원장이 결정한다. ④ [L] 팩은 (파일, 문항번호/UID) 참조만 두고 내용은 원본에서 읽는 구조로 바꾼다.
- **위험**: 진행 중인 반 배정·결과의 정답 키가 바뀐다. Worker·D1 변경은 없다(정적 파일).
- **겹침**: "단원별 기출 넓히기", "학교 클릭→모의고사 자동" 라인이 팩 생성기를 만질 수 있다.

#### T6-2 인쇄 경로: 오답 인쇄의 빠진 대책, 두 벌 인쇄 함수 [S/S/M, 엔진 라인과 조율]
- **오답 인쇄** (`apmath/wrong_print_engine.html:411-441`): `__AP_RENDER_READY__`를 시간 제한 없이 기다린다(420). 인쇄 전에 투명 이미지를 불투명 JPEG로 바꾸지 않는다. 엔진은 20초 경쟁과 300dpi 치환을 한다(`engine.html:3279`, `3185-3191`; `mixed_engine.html:3030`). 피해(스풀 사고 재발)는 **추정**이다.
- **빠른 인쇄(GDI)의 한글 소실 보정**: `<조건>/<보기>` 상자 속 한글이 사라지는 html2canvas 결함의 보정(`.ap-h2c-clone`)이 호출처 0인 raster 경로(`mixed_engine.html:2977`)에만 있다. 실제 경로 `native_print.js:343` → `equal-slot-engine.js:410-424`에는 보정이 없다. 결함 재현은 **추정**이다.
- **두 벌 인쇄 함수**: 인쇄 함수 14개가 engine·mixed에 두 벌이다(waitForMathJaxOrContinue는 오답까지 3벌). 'native'·'raster' 분기는 호출처가 없다. 죽은 코드: `prepareRasterPrint`, `native_print.js:227-312`, `engine.html:3296-3308, 3360-3387`.
- **단계**: ① [변경] 오답 페이지에 `print_image_optimizer.js`를 싣고 20초 경쟁을 넣는다. ② 실제 Chrome에서 상자 문항으로 GDI 이미지를 확인하고, 재현되면 보정을 공용 CSS와 `rasterizePage` onclone으로 옮긴다. ③ [불변] 죽은 분기를 지운다. ④ [불변] 인쇄 함수를 공용 파일로 모은다.
- **겹침**: 모두 **엔진 라인**(오답 엔진 합류·equal-slot-engine)과 순서를 맞춘다. 합류할 때 같이 가져가는 것이 맞다. 렌더 준비 전역(`__AP_RENDER_READY__` 5파일 9번)은 엔진 라인에 기록만 넘긴다.

#### T6-3 MathJax 설정 여러 벌 [M]
- **지금** (두 보고서가 센 범위가 달라 7벌과 9벌로 나뉜다. 둘 다 적는다) archive-periphery는 7벌로 셌다. wideparen 매크로·의미분석 끄기·한글 글꼴 훅이 화면마다 다르다. engine.html만 셋 다 있다. mixed_engine은 글꼴 훅이 없다. 오답(`wrong_print_engine.html:9-19`)은 의미분석 끄기가 없다. generated-bank(`:155`)와 mixer는 wideparen이 없다. student-crossapp는 9벌로 셌다. APMS 리포트 `report-center.js:2565`·`report-print.js:849`와 `problem-bank-search.html:422`는 `mathjax@3` CDN(부 버전 고정 없음)이고 wideparen이 없다. 근거: 의미분석 끄기의 효과는 "해설 8문항 2.2초→0.13초"다(`engine.html:64-66` 주석). `\wideparen`은 시험지 79파일에 135회 나온다(generated/lite에는 0). 리포트 화면의 수식 피해는 **추정**이다(리포트가 문항 본문을 그리는지 못 봄).
- **단계**: ① [불변에 가까움] `archive/mathjax-config.js`를 만들어 generated-bank·mixer부터 쓰게 한다. ② 오답·학생 자습 화면에 적용한다(학생 화면은 포털 공개 검증 대상). ③ engine·mixed에 적용한다(엔진 라인과 함께, 설정 블록만). ④ [변경] 검색 화면과 APMS 리포트를 로컬 MathJax 4 vendor로 바꾼다.
- **위험**: 의미분석을 끄면 aria 속성이 빠진다(`engine.html:67`에 되돌리는 법이 있다). **겹침**: 엔진 라인, 리포트 센터 업그레이드(나중 과제).

#### T6-4 `?v=` 캐시 문자열 손 관리 (여러 앱) [S~M]
- **지금**: HTML 태그의 `?v=`는 배포 빌드가 내용 해시로 덮어쓴다(`tools/lib/stamp-html-versions.mjs`, `build-archive-pages-site.mjs:574/593`). 손 값은 실제로 쓰이지 않는다. 예외는 아래와 같다. 교사 index.html: `?v=` 41개를 손으로 적는다. 테스트 3파일 5곳이 그 손 문자열을 고정한다: `clinic-class-batch.test.js:266-270`, `clinic-polish.test.js:231-233`, `student-exam-clinic-entry.test.js:69-71`(모두 11-23). 이는 같은 일을 막으려 만든 helper(`tests/helpers/html-asset-refs.cjs`, 27파일 사용)의 방침을 되돌린 것이다. 11-18의 "고정 테스트 47개"는 실제 운영값 고정으로 보면 이 3파일이다. JS 본문 안 주소 12곳은 스탬프되지 않는다. 예: `unit-past-exams.js:1128, 1142, 254`, `output-metadata-loader.js:9`, `svg-accessibility-lazy.js:55`. question-meta.js가 두 값으로 캐시된다. 바이트 비교 대상이라 스탬프에서 빠지는 페이지: 학생 포털·플래너·숙제·오답 인쇄·두 엔진(`build-archive-pages-site.mjs:566-572`). 두 화면 이상이 쓰는 로컬 js/css 108개 중 17개가 화면마다 `?v=`가 다르다. 오답 화면이 특히 뒤처져 있다. 예: screen-runtime.js `20260913.1` vs 엔진 `20261123-engine-robust-1`. 피해는 **추정**이다.
- **단계**: ① [불변] 클리닉 테스트 3개의 고정을 helper로 바꾼다. 메인에 보냄. 클리닉 라인 파일이라 순서를 맞춘다. ② [불변] 교사 index.html의 손 `?v=`를 지우고 "손 `?v=` 금지" 한 줄 테스트를 둔다. ③ [불변] 빌드가 `window.ARCHIVE_ASSET_VERSIONS`를 만들고, `archive-asset-base.js`의 `versioned(path)`로 동적 주소를 찍는다. question-meta.js 두 값은 하나로 맞춘다(메인 후보). ④ 오답 화면 `?v=`를 엔진과 맞춘다(엔진 라인 확인 뒤). ⑤ 공개 검증을 빌드 결과와 비교하게 바꾼다(= T3-4 ②).
- **위험**: ⑤는 배포 관문 변경이다.

#### T6-5 사이트에 실리지만 아무도 읽지 않는 것 [S 묶음]
- **지금**: 죽은 파일: `print_guard.js`(152줄): 07-20 이후 로드처 0이다. `docs/agents/archive2-code.md:92`는 아직 쓰는 것처럼 적는다. `render-authority.css`: 로드처 0. 로드처 없는 화면 코드: weakness-aggregator/closed-loop/metadata-join/student-view/supplement-preset.js 5개: HTML 로드처 0이다. 줄 수는 864줄(archive-screens)과 약 870줄(archive-periphery)로 셌다. review-save-transaction·review-session-store·review-source-writer.js: 사이트에 안 실리는 내부 검수 화면만 읽는다. 링크 없는 페이지와 파일: `progress.html`: 링크 0인데 `archive-progress-observer.yml`은 PR이 닫힐 때마다 돈다. `prototypes/ap-galaxy`(6.9MB): manifest 사유("workspace가 링크")와 달리 링크 0이다. `vendor/mathjax-newcm-font`(146개, 2.28MB)와 `tex-chtml*.js`(1.9MB): 참조 0. `archive/exams` 통째 싣기: `*_plans/`(12,369개, 약 49.7MB), `.finalqa-evidence.json`, `review-receipt.json`(105) 같은 작업 기록이 공개 사이트에 실린다. 시험지가 `_plans` 그림을 쓰는 곳은 0이다. 사이트 한도: 기준 1GB, 경고 여유 50MB(`build-archive-pages-site.mjs:617`). 반대 방향 검사가 없다. `archive-pages-site-reach.test.mjs`는 "빼낸 것을 화면이 요구하는가"만 본다.
- **단계**: ① [불변] print_guard.js와 픽스처를 지운다(manifest:144, `archive-ci-scope.mjs:50`, 문서 1줄 포함, 메인에 보냄). render-authority.css도 지운다(전용 테스트 1개 정리). ② weakness 5개와 review 3개를 manifest에서 뺀다. weakness는 클리닉 라인에 쓸 계획인지 먼저 묻는다. ③ manifest tree에 파일 이름 패턴 제외(`_plans/` 등)를 넣고, reach 테스트에 반대 방향 검사를 더한다. ④ ap-galaxy, progress 페이지, newcm 글꼴은 원장 확인 뒤에 정리한다(글꼴은 Chrome 네트워크 확인 뒤).
- **위험**: 패턴 제외가 쓰이는 파일을 빼면 학생 화면이 깨진다. staged_site_chrome 단계가 이를 거른다.
- **겹침**: archive/exams 구조는 SVG·등록 라인, 옛 화면 삭제는 인계서.

#### T6-6 `archive/_generated` 184MB 원시 산출물 [M]
- **지금**: 수치: 1,821개(archivetools, periphery 표)와 1,818개·184MB(periphery 본문)로 적혔다. `check-git-growth.mjs:31-47,227`은 3개만 허용하고 나머지는 금지 원시 산출물로 분류한다. `.gitignore:249-250`도 무시 대상인데 추적 중이다. 사이트 입력은 3개뿐이다. phase1(1,404개·145MB)과 phase3(398개·39MB)는 `archive/tools/intelligence` 캠페인 스크립트만 읽는다. 10-28 이후 커밋이 없다.
- **왜**: 작업 폴더마다 184MB를 더 체크아웃한다(작업 폴더 하나 약 7GB로 C 드라이브가 찬 적이 있다).
- **단계**: ① 아직 쓰는 intelligence 스크립트를 목록화한다. ② 안 쓰는 phase1/phase3를 Drive cold(`git-evidence.md` 절차)로 옮기고, 읽는 스크립트와 함께 지운다(T8-2와 묶음).
- **위험**: 메타 재생성 도구가 다시 필요로 할 수 있다. 이력이 남으므로 저장소 크기는 그대로이고 체크아웃만 줄어든다.
- **겹침**: 메타 줄이기·등록 구조 개편, CI 라인(git-growth).

#### T6-7 하위 폴더 캠페인 잔재 [S]
- 대상: `archive/archive/`(7, 읽는 곳 0) `archive/reports/solution-upgrade`(8) `archive/evidence/`(12, 금지 루트, `check-git-growth.mjs:39`) `archive/fixtures/visual-negative-regressions`(12) `archive/textbook/CODEX_*.md`·reports/ 루트 `_review_source_23_hyanglim_m2_pages.png`(1.9MB)
- 어느 것도 사이트에 실리지 않는다.
- **단계**: Drive로 옮긴 뒤 한 PR로 삭제한다(`exam-lint.mjs:6` 주석도 같이 고침). [불변]

#### T6-8 ALIVE 현황 [판단]
- `alive/`는 1,290개·18.5MB다. `alive/engine`(Python 생성 엔진과 테스트 61개)은 10-15 이후 커밋이 없다. 어떤 CI에서도 돌지 않는다(`tests/test-inventory.json:6`이 대상에서 명시적으로 뺐다). `06_EXECUTION/H1_SCHOOL_EXPANSION`(1,031개)은 `auto-register-approved-qid9.yml:7-9`의 등록 트리거로 살아 있다.
- **단계**: 원장에게 "Python 엔진을 계속 쓸 것인가"만 묻는다. 안 쓰면 engine/·90_ARCHIVE를 보관 처리하고, 쓰면 CI 한 칸에 넣는다. **겹침**: ALIVE 라인.

#### T6-9 테스트가 0~2개인 렌더 주변 파일 [S]
- 대상: `mathjax-atomic-inline.js`는 0개(5화면과 학생 화면이 씀), note-sheet.js는 0개(링크 테스트 1개뿐), `native_print.js`는 직접 0개다.
- **단계**: 순수 함수 단위 테스트를 추가한다. atomic-inline 테스트는 메인에 보냄(가짜 MathJax vm). [불변]

### T7 CI·테스트

#### T7-1 CI test 샤드 5개가 같은 준비를 다섯 번 [M]
- **지금**: `ci.yml` test-shards matrix 1~5(:80-93)가 샤드마다 같은 일을 다 돈다: 전체 이력 체크아웃, 메타 조립, 문법 검사, skills, git-growth, 증거 테스트, PR 등록 자료 생성(:191-194), Chrome·playwright 설치, 권고 진단 2개(continue-on-error), 증가 감시. 샤드마다 다른 것은 테스트 분배(:289-293)뿐이다. 주석 근거: "forty merges queued 100+ runs and the student release waited 40-50 minutes"(:19-20) "a 35-request registration PR took 42.5 min"(:91-92)
- **단계**: ① [불변] 권고 진단·문법·skills·git-growth·증거 테스트를 preflight job 1개로 옮기고, test 집계가 그 결과도 요구하게 한다. ② [불변] 등록 투영을 1회 만들어 artifact로 넘긴다(테스트가 투영된 작업 트리를 요구하는지 먼저 확인). ③ `fetch-depth: 0`은 유지한다. 테스트가 고정 SHA를 쓴다(예 `archive-m3-e052-q5-complete-given.test.mjs:21-22`).
- **위험**: 워크플로 본문을 단언하는 테스트를 고쳐야 한다(T7-4c). 단계별 시간은 **추정**이다(gh 미조회).
- **겹침**: "main test 최신만 → 계속 취소" 수리와 같은 파일(`ci.yml:22-24`). 순서를 맞춘다.

#### T7-2 실행기가 `.mjs/.cjs`를 자동으로 줍지 않음 [S→M]
- **지금**: 자동 수집은 `tests/*.test.js`만 한다(`run-tests.js:862-869`). `.mjs/.cjs` 331개 중 225개는 requiredCommands(:197~)에 손으로 적었다. 11-28에 추가된 `tests/archive-mesan-solution-qa.test.cjs`가 어디에도 없어서 test-inventory 테스트가 1개 실패했다(직접 실행 확인). STATE.md 18:40 기준으로 PR #3597이 이 실패를 다뤘다(병합 여부는 ORCH 확인).
- **단계**: ① 누락 1개를 등록한다(#3597). ② [불변] `.mjs/.cjs`도 자동 수집하고, requiredCommands는 timeout·인자가 다른 17개만 남긴다. 지금 안 도는 106개는 제외 목록으로 명시한다.
- **위험**: 다른 잡에서만 돌던 테스트가 두 번 돌 수 있다. 제외 목록으로 막는다.

#### T7-3 전체 테스트 시간의 큰 몫을 소수 테스트가 쓴다 [L]
- **지금**: 아래 수치는 이름 기반 집계이고 표본 3개만 확인했다(`tools/ci/test-durations.json` 1,951초 기준). 임시 git 저장소를 만드는 테스트 81파일이 860초(44%)다. 큰 정본을 이름으로 읽는 테스트 162파일이 1,287초다. 최상위: `meta-foundation-middle-geometry-runtime.test.js` 204초(혼자 10.4%) `archive-reviewed-exam-registration-v2.test.mjs` 164초 캠페인 이름이 박힌 테스트 47파일이 218초다.
- **단계**: ① [불변] 같은 정본을 읽는 테스트끼리 공용 로더를 쓴다. ② 봉인 영수증 재검증을 1개 공용 테스트로 모은다(단언 수 보존을 증명). ③ middle-geometry-runtime을 분할한다.
- **위험**: 검사 약화로 오해받기 쉽다. **선행**: 등록 구조 개편(큰 데이터 쪼개기)이 끝나면 ①의 효과가 달라진다 → 나중.

#### T7-4 방침에 어긋나는 고정 단언 [M, b는 S]
- a) 운영 데이터 정확 개수: 휴리스틱 집계로 96파일 274곳이다(fixture 포함이라 과대, **추정**). 확인한 예: `meta-foundation-middle-geometry-runtime.test.js:44-47, 55`, `archive2-generated-bank-registration.test.js:65`.
- b) `?v=` 값 고정 → T6-4 ①.
- c) 워크플로 본문 고정: 27개 테스트가 `.yml`을 읽어 단언한다. 예: `archive-problem-renderer-ui-contract.test.js:736-749`(`timeout-minutes: 25`, `playwright@1\.62\.1`), `ci-pr-run-cancel.test.mjs`.
- 정당한 고정은 정리 대상이 아니다: sha256 리터럴 11파일 중 10파일, 커밋 SHA 22파일 중 21파일이 영수증·봉인 문맥이다.
- **단계**: a는 "개수 == records.length"·"중복 0" 같은 결함 조건으로, c는 "필수 단계 id가 있다" 같은 구조 단언으로 바꾼다.
- **겹침**: a 일부는 meta-slim·등록 라인 파일이다.

#### T7-5 안 도는 테스트 83개 중 68개가 "지금 실패"로 보관만 됨 [S~M]
- **지금**: 인벤토리 notRun 87항목의 구성: fails-now 68(코드·자료와 어긋남 32, 고정값 검사 11, 환경 11, 입력 자료 없음 10, 시간 초과 3, python 1), pending 15, quarantined 4. 다른 PC 경로를 가리키는 것도 있다.
- **단계**: ① "입력 자료 없음"·"고정값 검사" 21개는 원장 확인 뒤 일괄 삭제한다. ② "어긋남" 32개는 영역 주인에게 수리 또는 삭제로 나눠 준다.

#### T7-6 인벤토리 밖에서 아무도 안 돌리는 테스트 31개 [M]
- **지금**: 인벤토리는 `*.test.*`·`*.e2e.*`만 센다. 그래서 `tests/` 바로 아래 브라우저 하네스 46개 중 25개는 이름이 어디에도 나오지 않는다(three-engine-fast-* 5개, archive-*-browser 등). Worker 계약 테스트 `tools/test-*.mjs` 8개도 밖에 있다. 그중 6개는 참조 0이다. 통과 여부는 NOT_RUN이다.
- **단계**: ① [불변] universe에 `tests/*-browser.cjs`·`tools/test-*.mjs`를 넣어 run/elsewhere/notRun으로 분류한다. ② tools/test-*.mjs를 `tests/*.test.mjs`로 옮긴다(T2-10).
- **겹침**: fast 하네스는 엔진 라인 소관일 수 있다.

#### T7-7 Pages 배포가 뒤따르는 워크플로 8개를 깨우고, 학생 배포 관문이 캠페인 증인에 묶임 [M]
- **지금**: pages-release는 3시간마다 돈다(:10-11). 성공하면 8개가 뒤따르고, 매번 playwright+chromium을 설치한다(예 `g7-student-live.yml:34-37`). 관문 `--required`에 `chrome_geumdang`(:164-172)과 `chrome_qid9_student`(:174-185)가 들어 있다(:294). 내용 변화 없는 배포(NO_OP)에도 뒤따르는 잡이 도는지는 **추정**이다.
- **왜**: 10월 한 캠페인의 검사 하나가 깨지면 학생 사이트 갱신 전체가 멈춘다.
- **단계**: ① [불변] 뒤따르는 8개에 "이번 배포가 실제로 바뀌었나" 조건을 단다. ② [변경, 원장 승인] 캠페인 증인 2개를 advisory로 내리고 일반 표본 검사로 대체한다.
- **겹침**: 등록 구조 개편이 pages-release 입력을 바꿀 수 있다.

#### T7-8 Playwright 두 버전과 준비 단계 복붙 [S~M]
- **지금**: `playwright@1.56.1`이 16곳(13개 워크플로), `1.62.1`이 8곳이다. 모두 캐시 없이 설치한다. 메타 조립이 14개 워크플로에 20번, setup-chrome이 11번이다. composite action은 0개다.
- **단계**: ① [불변] `.github/actions/setup-browser`와 `assemble-metadata` composite를 만든다. ② [변경 가능] 버전 통일은 실험실 화면 스크린샷 비교 뒤에 한다.

#### T7-9 "무엇을 바꾸면 어디를 같이 고치나" 목록이 흩어짐 [M]
- **지금**: `archive-ci-scope.mjs:27-99` TECHNICAL_INPUTS(~110 경로), 워크플로 `paths:`, `*.paths`·`*-trigger-paths.txt`, `ci.yml:135-147` 문법 검사 목록, pages 관문 단계 id 13개(:294), 테스트 목록 3벌이 따로 있다. 목록에 없는 파일이 하나라도 섞이면 전체 테스트로 떨어진다. 주석에 따르면 "최근 150건 중 140건"이다(:103-105).
- **단계**: [불변] 경로 그룹을 `tools/ci/path-groups.json` 하나로 모으고, 문법 검사는 `git ls-files`+제외 목록으로 바꾼다. 이전 PR 100개의 scope 결과로 비교 확인한다.
- **겹침**: registration 그룹은 등록 라인.

#### T7-10 끝난 캠페인 워크플로 4개 [S]
- 대상: `gpt2-cas-distributed-smoke.yml`, `gpt2-connected-host-canary.yml`: 단위 테스트는 이미 `run-tests.js:442-447`에서 돈다. 삭제는 메인 후보다. `auto-register-approved-qid9.yml`, `archive-reviewed-exam-meta-register.yml`: `archive-ci-scope.mjs:64-65`와 인벤토리에 이름이 있어 함께 고쳐야 한다. 등록 라인에 확인한다.

### T8 저장소 위생·도구·문서

#### T8-1 docs/가 증거 저장소가 됨 [L]
- **지금**: docs/ 3,291개 중 md는 881개(13MB)뿐이다. md가 아닌 파일 2,410개 중 1,396개(118MB)는 어떤 코드·테스트·워크플로도 읽지 않는다. 11월에 2,705개가 늘었다(그중 2,600개가 json·png·jsonl·csv). 원인: 증거 금지 목록 `tools/check-git-growth.mjs:33-42`(RAW_OUTPUT_ROOTS)에 docs/가 없다. 반대로 운영이 증거에 묶인 곳이 있다. Pages 빌드가 `docs/operations/` 증거를 sha 고정 입력으로 받는다(`build-archive-pages-site.mjs:181-206`). tests 25개 파일이 docs/operations 경로를 75번 읽는다.
- **단계**: ① 폴더 표("코드가 읽음/아무도 안 읽음")를 확정한다. ② [불변] 안 읽는 1,396개를 Drive 팩 검증 후 HEAD에서 뺀다. ③ [변경] 코드가 읽는 증거는 `tests/fixtures/`나 `archive/data/evidence-authority/`로 옮긴다. ④ [불변] RAW_OUTPUT_ROOTS에 docs/ 대용량 산출물을 더한다(기존 검사를 넓힘, 장치 한 겹).
- **위험**: ②에서 Drive 검증을 빼먹으면 증거가 사라진다. ③에서는 Pages manifest sha와 테스트 25개가 깨질 수 있다.
- **겹침**: CI 라인, 등록 라인(reviewed-* 소비자), SVG 라인(`docs/plans/archive-one-route-upgrade`는 new-type-keys.mjs가 읽는다).

#### T8-2 archive/tools 코드의 55%가 끝난 캠페인 [M]
- **지금**: 1,088개 중 599개, 49,824줄이 참조 0이다: intelligence 321, logic-visual-audit 109, meta-foundation 92, function-family 28, high1-svg-audit 18. 대표: `intelligence/*sequential*` 201개다. 입력 폴더가 Git에 없어서 새 클론에서는 돌 수 없다. 등록 writer의 `EXCLUDED_CODE_DIRS`(`tools/ci/archive-registration-writer.mjs:70-73`)에 intelligence/가 없다. 그래서 죽은 스크립트를 지우기만 해도 등록이 다시 돈다(12~14분, :65-66).
- **단계** (모두 [불변]) ① PR1: sequential 201개, audit-sequential-codeification, `tools/alive-source-recovery/p1_offline_regression.mjs`를 지운다(메인 후보, 등록기가 쉴 때). ② PR2: high1-svg-audit, function-family, logic-visual-audit와 이들만 읽는 docs 증거(T8-1)를 지운다. ③ PR3: intelligence 나머지를 지운다(T6-6과 함께). ④ meta-foundation 92개는 등록 라인에 목록만 넘긴다.
- **위험**: readdir로 동적 호출하는 곳을 놓칠 수 있다(확인된 2곳은 같은 캠페인).

#### T8-3 tools/ 루트와 저장소 루트의 흔적 [S]
- **tools/**: 루트 82개 중 32개가 참조 0이다. 날짜·회차 이름 13개(round18/19, eie_*_20260604 4개 등)는 먼저 지울 수 있다. `tools/hs-quadratic-svg-upgrade/`는 555파일, 바깥 참조 0, 09-09가 마지막이다. SVG 라인 확인 뒤 삭제한다. 운영 PC 도구(`backup-d1.ps1`, `fix-print-queue.ps1`, `setup-sindoh-ps.ps1`)는 남긴다.
- **저장소 루트**: `25_금당고/매산고/순천고_2학기_중간_고1_기출.js`: 09-24 사본으로, 정본과 다르고 참조 0이다. 바로 지워도 된다(메인 후보). `tools/test-onboarding-tasks.mjs:222`는 루트 `CODEX_RESULT.md`에 'Round 4-3'이 있다고 단언하지만 파일에는 0건이다. 어디서도 안 도는 죽은 테스트와 흔적 파일이 서로를 붙든다. 그 밖: `CODEX_TASK.md`, `design-qa.md`, `verify-eie-*-parity.html` 2개, `build_archive_db.cmd`, `eie_v21_recovery/`. `report-ai-proxy/`와 `plans/`는 판정 불명이다.
- 루트 `package-lock.json`(`"packages": {}`, 루트 package.json 없음): 두 보고서가 엇갈린다. ci-tests는 참조 0으로 보고 삭제 후보로 적었다. archivetools는 "워크플로 2개가 캐시 키로 언급"이라 적었다. 삭제 전에 워크플로를 grep해서 확인한다.
- **위험**: 사람이 손으로 돌리는 도구일 수 있다. 참조 0 목록 나머지는 원장 확인 뒤에 지운다.

#### T8-4 .gitignore와 어긋나게 추적되는 파일 2,164개, 로컬 제외 설정 [S~M]
- **지금**: `archive/_generated` 1,821개(T6-6), hs-quadratic 133개, archive-work 19, archive/evidence 12, docs `*.log` 16 등이 무시 대상인데 추적 중이다. 그래서 기존 파일 수정은 잡히고 새 파일은 안 보이는 "반쯤 추적" 상태다. 이 PC의 `.git/info/exclude`(모든 워크트리 공유)가 `archive/exams/types/`(:16), `sample/`(:21), `docs/rules/`(:23)를 숨긴다. 그래서 새 유형 시험지와 규칙 문서가 `git status`에 나오지 않는다. 유형 시험지만 우회 안내가 있다(`docs/agents/aistudio-similar.md:65,76`).
- **단계**: ① 원장 승인 후 로컬 exclude 3줄을 지운다(저장소 변경 아님). ② `_generated` 정리(T6-6).
- **위험**: 루트 체크아웃의 미추적 파일이 많이 드러날 수 있다.

#### T8-5 현행 문서에서 닿지 않는 md와 낡은 "CURRENT" [M]
- **지금**: 진입 문서에서 링크 2단계로 닿는 md는 881개 중 86개다. 이름이 어디에도 나오지 않는 md는 459개다(그중 149개는 외부 저장소 `docs/awesome-design-md/`). CURRENT 문서 89개 중 15개가 연결되지 않는다. 예: `docs/operations/Archive_Registration_Assistant_CURRENT.md`. `docs/MASTER_CURRENT_PROGRESS.md`는 09-28 이후 그대로다. `docs/rules/MANIFEST.md`의 "byte/hash가 다르면 fail closed"는 AGENTS의 "바이트 고정 없음"과 결이 다르다. 이를 검사하는 코드는 0이고, 판단은 원장 몫이다.
- **단계** (문서만, [불변]) ① awesome-design-md를 지운다. ② 고아와 날짜 이름 md를 `docs/_archive/`나 Drive로 옮기고, 링크 검사로 확인한다. ③ 고아 CURRENT 15개는 주인 라인이 판정한다.
- **위험**: 외부 모델 프롬프트가 GitHub URL로 직접 가리키는 문서는 이번 집계에 보이지 않는다.

#### T8-6 Python 도구 의존성 목록 없음 [S]
- **지금**: archive/tools의 py는 37개이고, 그중 past-exam-pipeline이 26개다. PIL 9파일, fitz 3파일인데 requirements·pyproject가 0개다.
- **단계**: `past-exam-pipeline/requirements.txt`에 Pillow·PyMuPDF를 적는다. 버전은 EVIDENCE_DEBT로 둔다(메인 후보).

#### T8-7 도메인 이전 계획서가 못 잡은 코드 [S 문서 / M 코드]
- **지금**: 학생 배포 검증 `tools/ci/student-portal-public-release.mjs:13`(PUBLIC_BASE github.io), `:66` `redirect:'error'`, `:68`이 있다. 사용자 도메인을 붙이면 301 때문에 매 배포 검증이 실패한다. 같은 주소를 고정한 곳: 워크플로 4개(`student-portal-public-browser.yml:103` 등), `tools/smoke-api.mjs:4-7`, `smoke-browser.mjs:4-5`. 계획서의 재검색 명령(:103-104)이 `tools/`·`.github/`를 빼서 이것들을 못 잡았다. §1.3 표가 낡았다(`r2.ap-math.com`은 코드 0, Worker 주소는 13곳이 아니라 15곳). 선택 과제 A의 착수 조건(S20)은 이미 충족됐다(`archive/archive-asset-base.js:53`).
- **단계**: ① 계획서를 보강한다(메인에 보냄). ② [불변] PUBLIC_BASE와 워크플로 base-url을 환경 변수 하나로 바꾼다(기본값은 현재 주소). ③ 주소 통합(T5-7 ③).
- **위험**: 이전 날짜는 원장이 정한다.

---

# 부록 B. 범위에서 뺀 것 (공개 저장소에는 올리지 않음)

원장 결정(2026-11-29)으로 리팩토링 범위에서 뺀 영역이다. 조사 기록은 공개 저장소에 올리지 않았고, 이 계획의 할 일에도 넣지 않는다.

# 부록 C. 확인하지 못한 것 (추정·미확인 모음)

**운영 상태 (원장 손 또는 대시보드)**
- 운영 D1의 실제 스키마와 인덱스. 9월에 빠진 27개를 그 뒤 적용했는지. wrong_clinic·public_inquiries의 실제 칼럼.
- 운영 데이터 규모. initial-data 응답 크기·시간. 학생이 100명을 넘는 교사에서 D1 바인딩 100 한도로 실패하는지(`index.js:3519~3528`).
- R2 `apmath-homework-photo`·`apmath-exam-pdfs` 수명 규칙. 운영 Worker의 ALLOWED_ORIGINS와 Rate Limiting 바인딩(대시보드).

**코드로 끝까지 못 본 것**
- 라우트 32개 전 분기의 행 단위 권한(IDOR). operations·exams·class-daily 등 표본만 봤다.
- check-init·qr-classes·ai/student-report를 archive 등 다른 폴더에서 부르는지. 오답 클리닉 set 키가 학생 인쇄물·QR에 노출되는지.
- APMS 죽은 함수 82개, archive/tools·tools 참조 0 목록. 이름 문자열 기준이라 동적 호출·콘솔·북마클릿·사람의 수동 실행을 못 본다.
- `archive2-core.js` 사용 집계는 정규식 기준이라 동적 호출을 못 셌다. archive-periphery는 `build-archive-pages-site.mjs:731` 주석("no screen reads them yet")과 archive-screens의 "조각을 3화면이 쓴다"가 어긋난다고 적었다.
- `archive/_generated` 추적분의 모든 소비자. intelligence 중 아직 쓰는 스크립트.
- 시험지 중 `window.questions`와 `window.questionBank`를 함께 정의하거나 console을 쓰는 파일 수(T5-3 피해 규모).
- 진단 팩의 정답 차이 74건 중 어느 쪽이 맞는지. 표본 1건만 확인했고, 나머지는 "원본이 나중에 고쳐졌다"는 **추정**이다.
- `item-4slot.js`·`question-binding.js`·`question-field-layers.js`의 동적 로드. archive/exams의 `.png` 398개 사용 여부.
- APMS 리포트가 문항 본문(수식)을 그리는지. `\wideparen`이 실제로 얼마나 쓰이는지.
- 루트 `planner/` 접속 실적과 인쇄물·QR 배포. progress.html·ap-galaxy의 외부 사용. report-ai-proxy의 배포처.
- 외부 모델 프롬프트가 GitHub URL로 직접 여는 docs 문서.

**실행하지 않은 것 (NOT_RUN)**
- 브라우저: 학생 휴대폰 체감 시간·옛 캐시 사례, 교사 SW 캐시 크기, CSS 덮어쓰기 화면, 중복 제출 실제 발생, 빠른 인쇄 한글 소실, 오답 인쇄 스풀, MathJax 글꼴 요청, 진단 문항 UID 해석 실패.
- CI: 단계별 소요·큐 대기·취소 빈도(gh 미조회). NO_OP 배포의 결론. `tools/test-*.mjs` 8개와 브라우저 하네스 25개의 통과 여부.
- 서버 쪽 중복 제출 방지, miniflare 테스트가 간접으로 지나가는 라우트 범위(T2-10의 "테스트 없음"은 이름 기준).
- 테스트를 직접 돌린 것은 `tests/test-inventory.test.js` 하나뿐이다(ci-tests).

**보고서끼리 수치가 어긋난 곳 (본문에 둘 다 적음)**
- index.js 죽은 코드: 66 선언·2,254줄(worker-api) vs 62 함수·약 1,970줄(worker-data). 갈라진 사본은 25/61 vs 44/97. index.js를 읽는 테스트는 9 vs 14. 파일 줄 수는 3,725 vs 3,726.
- MathJax 설정: 7벌(archive-periphery) vs 9벌(student-crossapp). 센 범위가 다르다.
- `archive/_generated`: 1,821개 vs 1,818개.
- weakness 5개 파일: 864줄 vs 약 870줄.
- 루트 `package-lock.json`: 참조 0(ci-tests) vs 워크플로 2개가 캐시 키로 언급(archivetools).
- Worker 주소: 코드 15곳(student-crossapp) vs 도메인 이전 계획서 13곳.

---

# 부록 D. 근거

보고서(모두 `D:\AI_WS\tmp\longterm-refactor\`)와 집계 스크립트 폴더:

| 보고서 | 영역 | 스크립트·결과 폴더 |
|---|---|---|
| `worker-api.md` | Worker 라우트·인증·응답 | `worker-api\` (route-table.mjs, unauth-scan.mjs, index-dead.mjs, dup-compare.mjs, sql-interp.mjs) |
| `worker-data.md` | Worker 스키마·쿼리·백업·배포 | `worker-data\` (analyze.cjs, deadfn-iter.cjs, copy-drift.cjs, tests-map.cjs, dead-test-impact2.cjs, analysis.json) |
| `apms-teacher.md` | 교사 앱(apmath/index.html·js·css), EIE 지도 | `apms-teacher\` (lines, scan, globals, deadfn, cssinjs, cssdup, overlap, testref) |
| `student-crossapp.md` | 학생 포털·앱 간 결합·호스트 문자열 | `student-crossapp\` (scan.js, show.js, dups.txt) |
| `archive-screens.md` | 아카이브 화면·자료 로더 | `archive-screens\` (count.js, g.js, ver.js, vc.js, bundle.js, sizes.js, css.js, core-usage.js, jsbytes.js) |
| `archive-periphery.md` | 인쇄·MathJax·렌더 주변, 하위 폴더, ALIVE, Pages 범위 | `archive-periphery\` (map.js, refs.js, globals.js, versions.js, sizes.js, pack-drift.js, pack-drift-sample.js, exams-kind.js, map.txt, refs.txt) |
| `ci-tests.md` | 워크플로·테스트 실행기·tools/ | `ci-tests\` (wf.js, wf-miss.js, inv2.js, dup.js, refs.js, pins.js, slow.js, req.js, browser-scripts.js, hsq.js, big.js, campaign-tests.js, inv-test.log) |
| `archivetools-docs-root.md` | archive/tools(geometry 제외)·docs·저장소 루트 | `archivetools-docs-root\` (agg.cjs, refs.cjs, refs-zero.txt, dups.cjs, show-fn.cjs, stable-cls.cjs, docs*.cjs, root.cjs, root-table.tsv, ignored-tracked.txt) |

참고: 공통 지시 `BRIEF.md`, 오늘 밤 진행 `STATE.md`. archive-periphery.md는 19:04에 도착해 이 초안에 반영했다.
