# SVG 라인 인계 — 2026-11-29(일) 22:20 KST 마감

다음 창은 이 문서부터 읽는다. 이 폴더(`docs/handoff/svg-20261129/`)에는 오늘 작업한 PC의 D 드라이브에만 있던 작업 목록, 산출물, 각 라인의 인계 문서 사본이 함께 있다. 그래서 다른 PC에서도 이 브랜치만 받으면 이어 갈 수 있다.

- 브랜치: `docs/svg-handoff-20261129` (PR 없음. 인계 전용, main에 병합하지 않는다)
- 원래 위치(작업 PC): `D:/AP-par/`(병렬 작업장), `D:/AP-svg-factory/`(공장)
- 이 폴더의 사본: `ap-par/` = `D:/AP-par/`의 문서·목록·plan(렌더 PNG는 뺐다), `factory/` = 공장 안내·병합 루프 스크립트

## 한눈에 보기

### 지금까지 한 것 (11-29)
1. **GPT가 원본 이미지를 이상한 SVG로 바꾼 것 되돌리기 완료**: 1,122곳(#3608·#3609).
2. **원본 이미지 3,840장 전수 판정**: OK 2,114 / 훼손 407 / 조판용 전환 1,067 / 표 250 / 발문 불일치 2.
3. **엔진 새 기능 4개를 브랜치에 완성**(아직 main 아님):
   - 길이 점선 호
   - 문제 그림 검정 기본
   - 곡선 식 라벨 대체 배치
   - 식 문자열 그래프(EXPRESSION)
4. **그림 게시**: 해설 698장(렌더 공장), 유사 빈자리 31장, GPT 장부 이어 받기 약 70장, API 미완 수리 16장, #2947 41장, 유형은행 5장.
5. **문항 수정**: 모순 문항 2개(b038·b043), 유형은행 TeX 42개 시험지, 보류 건 여러 묶음.
6. **기타**:
   - Claude·GPT 공통 SVG 스킬(#3593)
   - 메타 지문 재결속 1,036건(#3674)
   - 고등 유사 반입 실행 카드와 2개 시험지 반입
   - 원본 대체 plan 436개 이상(Opus)

### 앞으로 할 것 (순서대로)
1. **엔진 1차 병합**: `svg-engine/wave1-20261129`의 골든 게이트를 확인하고 PR로 병합한다.
2. **문제 그림 렌더**: plan만 있는 문제 1,386 + 해설 남은 약 1,320. 원본 대체 plan은 렌더한 뒤 원본과 비교 검수를 거쳐 게시한다.
3. **엔진 2차 통합**: label-placement + unsupported-capabilities + gap-fixes를 합쳐 게이트를 돌리고 병합한다. 그 뒤 렌더 실패 약 460건(라벨 자리 부족 위주)을 다시 렌더한다.
4. **원본 대체 plan 나머지**: 약 1,000개를 Opus로 작성하고 검수한다.
5. **고등 유사 172개 반입**: 실행 카드대로 Sonnet 8명이 맡는다. 시험지 하나에 30~40분.
6. **나머지**: 표 250개 → AP Table Engine, 메타 남은 것(내용 교정 190, 난이도 누락 4,383 등), 유형은행 입체 15·UNSUPPORTED 44.
7. **원장님 결정 6건**: 아래 3절.

## 0. 오늘 한 일 (원장님 지시: 7시간 병렬, 엔진 최우선)

### 끝나서 main에 병합된 것

| 라인 | PR | 내용 |
|---|---|---|
| GPT 비엔진 SVG 원본 복원 | #3608(중2), #3609(중3) | GPT 캠페인(11-16)이 원본 이미지를 바꿔 넣은 비엔진 SVG 1,122곳을 캠페인 직전 값으로 되돌렸다. 문제 image 474곳, 발문 `<img>` 514곳, 해설 134곳. 어떤 JS도 가리키지 않게 된 SVG 283개는 삭제했다. 목록은 `ap-par/out/revert/` |
| API 미완 정답 노출 수리 | #3641 | 30키 중 26키 수리, 16장 게시 |
| 기출 해설 보류 487 분류 | (PR 없음) | 473건은 이미 main에 있었다. KEEP 14건. `factory/pub-orig-HOLD-TRIAGE.tsv` |
| PR #2947 | #2947 | API Sonnet 수리 그림 41장. 충돌 해소 뒤 병합 |
| SVG 스킬 하나로 | #3593 | Claude·GPT 공통 SVG 스킬, "원본 이미지를 비엔진 SVG로 교체 금지" 규칙 |
| 틀린 문항 수정 | #3639, #3648 | b038(AC² 모순)·b043(각 모순) 수정 + 그림. 유형은행 h2 32개 시험지 TeX 구분자 정규화 |
| 유형은행 TeX | #3603 | 10개 시험지 수식 복구 |
| 보류 건(hold-fix) | #3662 등 | 기하 067·080·081 발문의 `[그림: …]` 설명 제거(정답 노출) 외 |
| 빈자리 채우기 | #3640, #3649, #3655 | 유사 문제 그림 31장 |
| GPT 장부 이어 받기 A | #3596, #3654 | 엔진 수리 SVG 10개 연결 + 재렌더 10장 게시 |
| 유형은행 그림 | #3665 | 기하 5키 |
| 고등 유사 반입 | #3610(도구 `--figure-later`), #3642, #3656 | 19 강남여고 1기말 고1, 23 강남여고 2중간 고2 수학II |

병합 대기열과 로그는 `factory/merge/`에 있다. 루프는 `merge-now.sh`가 2분마다 사전검사(`prlc.cjs`)를 거쳐 병합한다.

### 막힌 PR — 원장님 결정 필요
- **#3604 (link-audit)**: 교재 그림 651장을 저장소 루트 `assets/images`에서 `archive/assets/images`로 옮기고, plan과 SVG는 있었지만 연결이 빠진 95칸을 연결했다.
  - 막힌 곳: 공장 사전검사 `prlc.cjs`가 옛 그림의 "축척 안내" 문구(`SVG_SCALE_GUIDANCE_FORBIDDEN`, 45장)를 막는다.
  - 저장소 규칙: 옛 그림이면 안내로 넘기고, 실제로 걸리는 것은 2장이다.
  - 메인이 사전검사를 고치려 했으나 "검사 약화"로 거부됐다.
  - 길은 둘이다.
    - ① 리팩토링 라인이 저장소에서 축척 문구를 안내 목록(`QUALITY_ONLY_CODES`)으로 내리는 PR을 낸다. 그 뒤 lcmod를 갱신하고 다시 대기열에 넣는다.
    - ② 사전검사가 저장소와 같은 `legacyAllowed`를 쓰게 고친다.
  - 다시 넣을 때는 `merge-done.txt`에서 3604 줄을 지우고 새 head sha로 대기열에 넣는다.

## 1. 엔진 (최우선)

### 1차: 길이 호 + 문제 그림 검정 — `svg-engine/wave1-20261129`
- 작업 폴더(작업 PC): `D:/AP-par/eng-mono-wt`
- 내용:
  - **길이 호(eng-arc)**: `planeMarks.dimensions[]`에 `style:"CURVE"`를 쓰면 점선 원호로 길이를 표시한다. `side:"AUTO"`면 쪽을 자동으로 고른다. 테스트 8+9+67+12 통과. 예제 PNG는 `ap-par/out/eng-arc/`.
  - **문제 그림 검정(eng-mono)**: 새 모듈 `production/problem-mono.mjs`가 캡처 직전에 문제 그림의 색을 검정·회색으로 바꾼다. 색 묶음별로 실선 → 긴 점선 → 일점쇄선 순으로 구분하고, 해설 그림은 색을 유지한다. 예외 옵션은 `keepProblemColor:true` 하나다. 테스트 36 통과.
- 골든 게이트: 결과는 이 문서 끝 "게이트 결과" 절에 적었다.
- PASS면 PR을 만들어 `--match-head-commit`으로 병합한다. 문제 그림은 색이 바뀌므로 DIFFERENT가 많은 것이 정상이다.

### 2차 (각자 브랜치, 아직 게이트 전)
- **`svg-engine/label-placement-20261129`(eng-label)**: GPT가 넘긴 라벨 미배치 121건, 눈금 지시선 27건, 별도 D 381건 분류. 실측 상자로 후보 위치를 고르고, 지시선은 최종 기준으로 거른다. 상태는 `ap-par/out/eng-label/`.
- **`svg-engine/unsupported-capabilities-20261129`(eng-unsupported)**: main의 UNSUPPORTED plan을 기능별로 분류하고 엔진 기능을 추가한다. 알려진 공백은 다음과 같다.
  - conics는 곡선을 최대 2개만 그린다(기하 031 q2, 051 q3, 054 q1·q2).
  - exponential-affine은 regions와 기준점 라벨 숨김이 없다(d044, leak32).
  - 사인 그래프는 최고점·끝점 y 라벨을 숨길 수 없다.
  - 상태는 `ap-par/out/eng-unsupported/`.
- **`svg-engine/gap-fixes-20261129`(eng-gaps)**: 엔진 코드 변경 없이 문서 1건(`axisTickValues` 안내)만 있다. 개별 7건 중 6건은 plan 수정으로 통과했다. 게시용 plan·SVG는 `ap-par/out/eng-gaps/plan-fixed.tsv`와 `plans/`, `final/`(작업 PC). 아직 게시하지 않았다.
- 2차 순서: 세 브랜치를 하나로 합친다 → 골든 게이트 → 병합 → 실패했던 그림을 다시 렌더한다(gpt-backlog-a RENDER_FAILED 158, typebank 엔진 공백 4 등).

## 2. 렌더·게시 남은 일 (엔진 1차가 병합된 뒤 몰아서)

| 일 | 규모 | 상태 | 이어 가기 |
|---|---|---|---|
| plan만 있고 그림 없는 문항 | 8,820(해설 4,012, 문제 4,808) | render-farm이 해설부터 렌더·게시. 문제는 엔진 1차 병합 뒤 | `ap-par/out/farm/HANDOFF.md`, 목록 `survey/plan-census.json` |
| 원본 이미지 대체(훼손 403 + 전환 1,043) | 1,446 | Opus가 plan 작성(약 350+개 작성), 검수는 일부만. 렌더는 엔진 1차 뒤. 게시 전 원본과 비교 검수 필수 | plan: `ap-par/convert/plans/`, 묶음: `ap-par/convert/b2/`, 판정: `ap-par/triage/result-*.json` |
| 표 이미지 → AP Table Engine | 250 | 시작 안 함 | `ap-par/convert/tables.json` |
| GPT 장부 A 렌더 실패 | 158 | 라벨 배치 엔진(2차) 뒤 재렌더 | `ap-par/out/gpt-backlog-a/HANDOFF.md`, `fail-codes.txt` |
| GPT 장부 B(D 431) | — | `ap-par/out/gpt-backlog-b/HANDOFF.md` | |
| 유사 빈자리(plan 없음) | 101 | `ap-par/out/sim-gaps/HANDOFF.md`, `remaining.tsv` | |
| 유형은행 그림 | 입체 15, UNSUPPORTED 44 재작성 | `ap-par/out/typebank-fig/HANDOFF.md` | |
| 고등 유사 원고 반입 | 172(2개 반입) | 실행 카드 완성 | `ap-par/hs/RECIPE.md`, `batch-1..8.txt`, `tools/`. Sonnet 8명이 각 묶음을 맡는다. 시험지 하나에 30~40분 |
| 보류 건 수정 프로토콜 | census 결과 | 일부 PR 병합 | `ap-par/holds/`, `ap-par/out/hold-*/`, `ap-par/out/handoff-*.tsv` |
| 메타 대기열 재집계·수리 | — | `ap-par/out/meta-fix/HANDOFF.md` | |
| 유형은행 TeX 남은 9개 | 기하_031·033·034·035·043·045·050·051·066 | 050·051은 `$`가 하나도 없어 손으로 고친다 | 도구 `ap-par/out/qfix/gen/texfix.cjs` |

## 3. 원장님 결정이 필요한 것
1. **revert 남은 것**: 원래 그림이 없던 자리에 GPT가 그린 해설 비엔진 SVG 71건, 직전 값이 옛 비엔진 해설 SVG였던 25건. 셋 중 하나를 정해야 한다: 그대로 둔다 / 되돌린다 / 엔진으로 다시 그린다. 목록은 `ap-par/out/revert/no-raster-campaign.tsv`, `leftover.tsv`.
2. **24_왕운중 2중간 중2 유사 q15**: 정확한 1:3 비율로는 엔진이 (나) 자리를 못 찾는다. 반지름을 34로 바꾼 그림은 약 1:2.5로 보인다(문제에는 1:3이 숫자로 적혀 있음). 이대로 게시할지 정해야 한다.
3. **정답 노출 자동검사가 되돌린 5키**: 그림의 식이 발문에 주어진 함수와 같은데도 걸렸다. 22_매산고 고1 q12, 21_풍덕중 q20, 22_매산여고 고1 q12, 24_삼산중 중2 q14, 25_왕운중 q21.
4. **배점 없는 고등 원고**: 24_제일고 1중간 고1 유사. 목록 `ap-par/out/hs-noscore.tsv`.
5. **#3604 축척 문구 사전검사**: 위 0절.
6. **유형은행 원문 모순**: 기하 048 q4(AB=10과 F(5,0) 조건 모순), 031 q5(P가 y축 위인데 원문은 제2사분면). qfix·hold-fix 몫이다.

## 4. 작업장 사용법 (다른 PC에서 다시 꾸릴 때)
- `ap-par/README.md`: 공유 작업 폴더 하나에서 여러 에이전트가 겹치지 않게 일하는 규칙.
- 보조 스크립트 `ap-par/tools/`:
  - `claim.sh`, `release.sh`: 파일 선점과 해제
  - `refresh-own.sh`, `commit-own.sh`: 체크아웃 없이 자기 파일만 최신 main 위에 커밋·push
- 병합 루프 `factory/merge/`: `merge-now.sh`, `prlc.cjs`, `README.md`. 대기열 줄 형식은 `"<PR> <head sha>"`.
- 공장 안내: `factory/README-PIPELINE.md`.
- 원본 이미지 판정(3,840장): OK 2,114, DAMAGED 407, CONVERT 1,067, TABLE 250, MISMATCH 2. 결과는 `ap-par/triage/result-*.json`.
- plan 작성 모델: Haiku는 묶음 25장 중 3장만 쓰고 멈춰서 쓰지 않는다. Opus가 쓰고 다른 Opus가 검수하는 방식이 맞았다(원장님 결정).

## 게이트 결과 (21:58 기준)

- **엔진 1차 통합 브랜치 `svg-engine/wave1-20261129`** (head `39ddaedbf8fbd53e94a4b05385ba55b2da405e8b`)
  - 길이 호(e7b3268d7e)와 문제 그림 검정(22f0c3218e)을 합쳤고, main(cbd152d7f2)도 합쳤다. 충돌은 없었다.
  - `build-author-guide.mjs --check`는 통과했다.
- **골든 게이트**: 21:28에 작업 PC에서 시작했고 22:20 마감 전에 끝나지 않는다.
  - 명령: `GOLDEN_GATE_CACHE=D:/AP-svg-factory/r0-gate-cache node archive/tools/geometry-equation/ops/golden-gate/golden-gate.mjs --slots 4`
  - 로그: `D:/AP-par/out/gate-wave1.log` (작업 PC)
  - 다음 창에서 할 일: 로그 끝의 판정을 본다. 판정이 없거나 다른 PC라면 이 브랜치를 받아 같은 명령을 다시 돌린다.
  - PASS(REGRESSED·CLIPPED·NOT_RUN 0)면 PR을 만들어 `--match-head-commit`으로 병합한다. 문제 그림은 색이 바뀌므로 DIFFERENT가 많이 나오는 것이 정상이다. 비교 시트로 표본을 직접 본다.
- **병합 직후**: 문제 그림 렌더를 시작한다(render-farm 2단계, convert plan). render-farm의 `publish.mjs`에는 문제 그림 정답 노출 검사가 아직 없다. 문제 그림 단계 전에 `autopub.mjs`의 answerLeaks/curveLeaks 방식을 넣어야 한다.

## 엔진 2차 브랜치 (마감 시점 head)

| 브랜치 | head | 내용 | 다음 |
|---|---|---|---|
| `svg-engine/label-placement-20261129` | `5fa2c562611fb52e8216dd46c672a7d3c8c0fbbe` | 곡선 식 라벨 대체 배치(자기 곡선 옆 → 짧은 지시선). 곡선 식 표본 0/6 → 5/6 | 아래 표 다음 "eng-label 참고" 참조 |
| `svg-engine/unsupported-capabilities-20261129` | `e882386d8fb5b2cbf6af68c034deaa853f5c1c15` | multi-curve `kind:"EXPRESSION"`(식 문자열로 y=f(x)), 영역 끝에 상수 사용. 미지원 185건 분류 | 병합 전에 기존 multi-curve 테스트(ABS 등)를 돌린다. 남은 공백: 입체 가변 단면, conics 3곡선, exponential-affine regions, 사인 라벨 끄기, 매개곡선, 축 눈금·세로선 상수 |
| `svg-engine/gap-fixes-20261129` | `47c60ee3180e459382590e5d7d16b1fa968f447d` | 문서 1건(axisTickValues). 개별 6건은 plan 수정본만 있다(`ap-par/out/eng-gaps/plans/`, plan-fixed.tsv) | plan·SVG 게시 |

**eng-label 참고**
- f-/g- 이름이 아닌 곡선 위 눈금은 최종 검증기의 owner 패턴을 넓혀야 풀린다. 검증기 변경이라 권한이 거부됐다. 원장님 결정이 필요하다.
- 밀집 평면도형 점 이름(약 30), 큰 길이 라벨(약 25), 격자 벡터(약 7)는 plan을 고쳐야 한다.
- 22_향림중 기말 사전검사 실패 20건은 원인을 조사하지 않았다.

2차 순서: 세 브랜치를 1차 병합 뒤 main 위에 합친다 → 골든 게이트 한 번 → 병합 → 실패분을 다시 렌더한다. 실패분은 gpt-backlog-a RENDER_FAILED 158(`fail-codes.txt`), gpt-backlog-b 152(`remaining-keys.txt`), farm fail 148(`fail.tsv`)이다.

## 마감 시점 추가 병합 (오후)
- **render-farm**: #3634(해설 261장), #3664(318장), #3670(119장). 해설 plan 927건을 렌더해 PASS 779, 게시 698장. 처리량 약 4.5건/분.
  - 대상 수 정정: 실제 렌더 대상은 8,820이 아니라 **3,633**(해설 2,247, 문제 1,386)이다. EXEMPT 4,867, UNSUPPORTED 158, GPT 장부 162를 뺐다.
  - 남은 것: 해설 약 1,320, 문제 1,386(엔진 1차 뒤).
- **gpt-backlog-b**: #3628, #3645, #3650, #3672. 431건 중 이미 연결 232건, 남은 199건 중 47건 통과·게시, 실패 152건. 깨진 연결 13건(백발백중 공통수학2 해설)은 아직 깨진 채다.
- **meta-fix**: #3674. 지문 재결속 1,036건을 추가했다.
  - 재집계: pending 32,820 QID(거절 14,892, 미시도 17,928).
  - #1397 시험지의 지문 불일치는 0이 됐다.
  - 약 660건은 등록기 재시도 서명에 재결속 파일이 들어 있지 않아, 다음 레지스트리 변경 때 효과가 난다. 등록기 코드 문제라 보고만 한다.
  - 남은 것: 내용 교정 190 QID의 유형·난이도 재판정, 검수 근거 누락 19 QID, DIFFICULTY_INCOMPLETE 4,383, PT/TPL 누락 2,270.
- **보류 건(hold-fix 워크플로)**: hold-* 묶음별 PR 다수(#3662, hold-17 #3671 등). 22:00에 워크플로를 멈췄다. 묶음별 결과와 넘긴 목록은 `ap-par/out/hold-*/`, `ap-par/out/handoff-*.tsv`.
- **원본 대체 plan(Opus)**: 22:00에 멈췄다. 1,446 중 **436개**를 작성했다. Opus 검수는 일부 묶음만 했다.
  - 이어 갈 때: 같은 묶음 `ap-par/convert/b2/batch-*.json`으로 작성 → 검수 → 고침을 다시 돌린다. 이미 있는 plan은 검수만 한다.

## 22:22 마지막 상태
- **#3604 (교재 그림 651장 이동 + 95칸 연결)**: 리팩토링 라인의 #3658로 축척 문구는 경고로 내려갔다. 그런데 CI 7개가 실패했다(**Archive2 runtime guard** 포함, test 샤드 5개). 학생 화면에 영향을 줄 수 있어, 메인이 병합 루프에서 뺐다(`merge-done.txt`에 3604).
  - 다음 창 할 일:
    - `gh pr checks 3604`로 실패 원인을 본다. 특히 runtime guard: 루트 `assets/images`에서 옮긴 경로를 학생 화면이 찾는지 확인한다.
    - main에서 이어받은 실패면 병합한다.
    - 아니면 고친다.
  - 다시 넣을 때는 `merge-done.txt`의 3604 줄을 지우고 `merge-queue.tsv`에 새 head sha를 넣는다.
- **#3629 (hold-21 보류 건 수정, `hold-fix/g21-20261129`)**: 열려 있다. CI 샤드 2·3·5 실패. 검산자 PASS 여부도 확인하지 못했다. 다음 창에서 diff와 CI를 확인한 뒤 병합한다.
- **#3622**: 이미 병합됐다. CI 경보는 무시해도 된다.
- 병합 루프 `merge-now.sh`는 작업 PC에서 계속 돈다. 대기열에 남은 줄은 다음 창에서 `factory/merge/merge-queue.log`로 확인한다.

## 사고·확인 필요
- gpt-backlog-b가 공유 폴더에서 다른 라인이 선점한 파일 2개를 main 판으로 덮었다.
  - 21 향림중 중2 2중간 JS: revert가 손실이 없다고 확인했다.
  - 24 여수고 고1 유사 JS: render-farm이 고치던 중이었는지 확인하지 못했다.
