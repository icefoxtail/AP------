# SVG 라인 인계 — 2026-11-29(일) 22:20 KST 마감

다음 창은 이 문서부터 읽는다. 이 폴더(`docs/handoff/svg-20261129/`)에는 오늘 작업한 PC의 D 드라이브에만 있던 작업 목록, 산출물, 각 라인의 인계 문서 사본이 함께 있다. 그래서 다른 PC에서도 이 브랜치만 받으면 이어 갈 수 있다.

- 브랜치: `docs/svg-handoff-20261129` (PR 없음. 인계 전용, main에 병합하지 않는다)
- 원래 위치(작업 PC): `D:/AP-par/`(병렬 작업장), `D:/AP-svg-factory/`(공장)
- 이 폴더의 사본: `ap-par/` = `D:/AP-par/`의 문서·목록·plan(렌더 PNG는 뺐다), `factory/` = 공장 안내·병합 루프 스크립트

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

## 게이트 결과
(마감 직전에 갱신)
