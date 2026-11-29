# SVG 흐름의 "막는 장치" 조사 (2026-11-29, 읽기 전용)

## 1. 요약 (10줄)

1. 그림을 만들고 싣는 흐름(plan 쓰기 → 렌더 → 게시 → 병합 → 등록·배포)에서 그림을 멈추게 하는 장치를 **44개**(표의 행 수) 찾았다.
2. 이 가운데 **실제 결함을 잡는 것은 15개**(틀린 값, 정답 노출, 깨진 글·그림, 학생 눈에 보이는 내부 문구, R2에 없는 이미지 등)이고, 그대로 둔다.
3. **형식·규칙 때문에 막는 것은 18개**이고, 경고·OPEN 목록이나 점수 감점으로 내려도 된다. 나머지 **11개**는 인프라·운영 설정·엔진 기능 공백·비필수 검사라 규칙 문제가 아니다.
4. **원장님이 말한 "축척" 검사:** `archive/tools/svg-language-contract.cjs:80-82`의 `SVG_SCALE_GUIDANCE_FORBIDDEN`이다. 그림 글에 "축척"이나 영어 scale이 들어 있으면 막는다. 오늘(11-29 10:23Z) PR **#3604**(그림 651장 이동, 95장 연결)가 이 검사 하나로 통째로 멈췄다. 이유는 `꼭짓점 좌표와 길이 비율을 동일 축척으로 표시` 같은, 학생이 읽어도 아무 문제 없는 안내 문구다.
5. 실제로 막은 곳은 저장소가 아니라 **공장 병합 사전검사 `D:/AP-svg-factory/factory/merge/prlc.cjs:12`**다. 저장소 규칙은 옛 그림의 축척 문구를 목록으로만 남기는데, prlc는 옛 그림인지 묻지 않아 더 엄하다. #3604에서 prlc가 막은 그림은 45장(축척 43, 내부 문구 2)이고, 저장소 규칙대로라면 **2장**이다(`발문 SVG는 원형 그대로 보존`이라는 글이 학생 화면에 보이는 진짜 결함).
6. 같은 "축척" 금지가 plan을 쓰는 단계(`labor/ds/write-plans.mjs:296`)에도 있다. plan 22개가 이 사유로 거절됐다.
7. 더 큰 문제가 하나 있다. **공장 렌더가 11-23자 옛 엔진(`D:/AP-svg-factory/labor-wt`, main 기준 엔진 커밋 651개 뒤)**으로 돈다. 그래서 main이 이미 풀어 둔 것들이 공장에서는 효과가 없다: 글자 11px 바닥 해제(11-23), 라벨 자리 사다리(11-24), 90점 점수제(`score-candidate.mjs`).
8. 90점 점수제는 main에서도 **기본값이 꺼져 있다**(`APMS_ACCEPT_SCORED=1`이나 `--accept-scored 1`을 줘야 켜진다). 공장은 이 값을 주지 않는다.
9. 렌더에서 한 번도 통과하지 못한 키는 **651개**다(4,992키 중). 이 가운데 점수제에서 "감점" 대상인 것 102개, "엔진 자리 대기" 189개, "판정 불가"(글자 크기·측정) 116개, 실제 BLOCK 23개다.
10. plan 단계에서 거절된 키는 1,024개다(DeepSeek 744 + Gemini 280, 중복 미제거). 이 가운데 **형식 사유만으로 거절된 것이 179개**다.

## 2. 장치 표

판정 질문: "이 검사에 걸린 그림을 학생이 보면 틀린 수학을 보거나 그림을 못 읽는가?" 예 → 실제 결함, 아니오 → 형식.
건수는 공장 결과 파일에서 직접 셌다. 렌더 건수의 기준은 `anti-out/_ds-*/RESULT.tsv`(11-23~11-25)에서 키마다 한 번도 PASS가 없는 것(651키)이다.

### A. 병합·게시 (공장, 저장소 밖)

| # | 위치 | 막을 때 문구 | 멈추는 곳 | 무엇을 보나 | 판정 | 최근 건수 | 제안 |
|---|---|---|---|---|---|---|---|
| A1 | `factory/merge/prlc.cjs:12` | `#PR BLOCKED precheck: … SVG_SCALE_GUIDANCE_FORBIDDEN` | 병합(PR 통째로) | 새 SVG 언어 계약. `isAdvisoryError(e)`를 옛 그림 여부 없이 부른다 | **형식**(축척 문구·숨은 표기) / 일부 실제(보이는 내부 문구) | #3604 1건: 그림 45장 걸림(축척 43, 내부 문구 2) | 저장소와 같은 기준 쓰기: `isAdvisoryError(e, !c.isEngineSvg(svg,{newPath:true}))`. 축척은 아래 E1대로 목록으로 |
| A2 | `factory/merge/merge-now.sh:19` | `BLOCKED precheck` 뒤 `merge-done.txt`에 기록 | 병합 (다시 시도하지 않음) | A1의 결과 | 운영 방식 | #3604가 영구 제외 상태 | 막힌 그림 목록만 OPEN으로 남기고 DONE에 넣지 않기(다시 돌면 재시도) |
| A3 | `factory/pub-orig/autopub.mjs:103` | `AUTO SVG_LANG <code>` → HOLD | 게시(그 그림) | 언어 계약에서 `QUALITY_ONLY_CODES`만 통과시킨다. title/desc 없음, 축척, 아무도 안 가리키는 id 중복도 HOLD | **형식** | 현재 HOLD에 0행(지난 건수는 알 수 없음) | `isAdvisoryError(e, legacy)`로 바꾸기 |
| A4 | `factory/pub-orig/build.cjs` skips (HOLD 사유) | `EXISTING_SOLUTION_IMAGE 덮어쓰기 보류`, `ASSET_ALREADY_EXISTS(파일만 있고 필드 없음)`, `EXISTING_EMPTY_SOLUTION_FIELDS`, `PROBLEM_SIDE` | 게시(그 그림) | 덮어쓰기 방지 | 정책(결함 아님) | 9행 / HOLD 14행 | 그대로 두되 "파일만 있고 필드 없음" 3행은 필드만 연결 |
| A5 | `factory/pub-orig/HOLD.tsv` VISUAL 행 | `VISUAL C 곡선 일부만 보임` 등 | 게시 | 눈 검수(Gemini 2회 수리 실패) | **실제**(그림이 안 읽힘) | 5행 | 그대로 |
| A6 | `factory/pub-sim/autopub.mjs:244` | `AUTO 정답 노출(그림 식) y=…` | 게시(문제 그림) | 문제 그림의 `y=…` 식이 발문 글자로 덮이지 않으면 정답 노출로 본다(글자 세기 휴리스틱) | **실제** 의도. 다만 오판 가능 | 현재 HOLD 12행 중 AUTO 5, FIXLOOP_GAVE_UP 4(20:36 기준. 조사 중에 33행에서 12행으로 줄었다. 다른 작업이 돌고 있다) | 그대로 두되 PNG 표본 확인 |
| A7 | `factory/pub-sim/autopub.mjs:245` | `그림 글 원문 표기 루트…` | 게시(그 그림) | 그림 글에 "루트"나 "sqrt(" | **형식**(읽힘. 표기만 거침) | 현재 0행 | 경고 목록으로 |
| A8 | `factory/pub-sim/autopub.mjs:194,221,223` | `PARSE`, `TEX q…`, `깨진 글 n곳` | 시험지 통째로 반입 제외 | 시험지 JS 파싱, TeX, 깨진 글 | **실제**(학생 화면 글이 깨짐) | `auto-exam-excluded.tsv` 2개 | 그대로 |
| A9 | `factory/pub-sim/autopub.mjs:262` | `테스트 실패: …` throw | 그 회차 전체(ERROR) | 관련 테스트 실패인데 원인 시험지를 못 찾음 | 혼합 | 알 수 없음 | 실패 테스트 이름만 기록하고 나머지는 진행 |

### B. 렌더 (공장 래퍼와 엔진)

| # | 위치 | 문구 | 멈추는 곳 | 무엇을 보나 | 판정 | 건수(한 번도 PASS 없는 키) | 제안 |
|---|---|---|---|---|---|---|---|
| B1 | `labor/ds-gem/lib.mjs:7`, `labor/ds/lib.mjs` `REPO='D:/AP-svg-factory/labor-wt'` | (검사 아님) | 렌더 전체 | 엔진 판본. labor-wt는 11-23 16:10 커밋 `6868032182`이고 main 기준 엔진 커밋 651개 뒤다. `label-room.mjs`·`score-candidate.mjs`가 없고 글자 바닥 해제도 없다 | 운영(main 완화가 공장에 반영 안 됨) | 아래 B3~B5의 대부분 | 렌더를 main 판본 워크트리로 |
| B2 | `production/render-plan.mjs:62-73`, `score-candidate.mjs:5-6` | (꺼져 있으면 아무 일 없음) | 렌더 | 90점 점수제. 기본값 꺼짐 | 운영(원장 결정 11-23인데 기본값 꺼짐) | DEDUCT 102 | 공장 `render-env.mjs`에 `APMS_ACCEPT_SCORED=1`. 또는 main 기본값 켜기 |
| B3 | `render-plan.mjs:459` (`LAYOUT_INVENTORY_INCOMPLETE`, `phase2.mjs:2118`, `construction-candidate-svg-v1.mjs:234`) | `LAYOUT_INVENTORY_INCOMPLETE:{unresolved…}` | 렌더 | 라벨을 놓을 자리를 못 찾음(점수표: WAIT_ENGINE) | 실제에 가까움(필요한 값이 빠짐). 다만 main에는 자리 사다리(LEADER·MARGIN, 11-24)와 best-effort SVG가 있다(`render-plan.mjs:423-457`) | **174** | main 엔진으로 다시 렌더. best-effort는 OPEN 목록으로만 |
| B4 | `phase2.mjs:261`, `:2154`, `construction-archive-capture-v1.mjs:157-160` | `ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL`, `UNSUPPORTED_DISPLAY_ENVELOPE`(…`REQUESTED_PROFILE_FONT_SCALE`), `ARCHIVE_PREFLIGHT_FAIL` | 렌더 | 학생 화면 크기에서 글자가 11px 아래인지, 측정이 되는지 | **형식**(main은 11-23에 "학생은 확대해 본다"며 바닥을 풀었다. `display-envelope.mjs:41-42`) | 46 + 25 + 18 = **89**(상세에 FONT_SCALE이 나온 행 67) | main 엔진으로 다시 렌더 |
| B5 | 관찰기 DEDUCT 코드: `stat-chart-v1.mjs:2043` STAT_LABEL_OUT_OF_BOUNDS, `plane-marks-observer-worker.py:1304` DIMENSION_CROSSES_STROKE, `graph_observer.py:6687-6922` LABEL_NEAREST_CURVE_MISMATCH 등 | 코드 그대로 | 렌더 | 겹침·가까움·안쪽 여백 | **형식/품질**(점수표 DEDUCT) | **102**(STAT_LABEL 27, DIMENSION 23, NEAREST_CURVE 13, MAPPING_OVAL 8, COLLISION 7, TICK_LEADER 6 …) | 점수 감점으로(B2를 켜면 된다) |
| B6 | 관찰기 BLOCK 코드: `primitive-observer-worker.py:155` RIGHT_ANGLE_RAY_OWNER_MISMATCH, NON_CANONICAL_NUMBER, PUBLICATION_TEXT_NOT_READY | 코드 그대로 | 렌더 | 직각 표시가 엉뚱한 변에 있음, 값 표기 오류 | **실제** | 13 + 4 + 4 = **23** | 그대로 |
| B7 | 엔진 기능 한계: UNSUPPORTED_CINDY_EXACT_RATIONAL, INVALID_POLAR_ANGLE, EXP_LOG_PAIR_PLAN_INVALID, UNSUPPORTED_OVERVIEW_FAMILY 등 | 코드 그대로 | 렌더 | 엔진이 못 그리는 꼴 | 엔진 공백(결함도 형식도 아님) | 17 + 6 + 4 + 2 … | 엔진 기능 추가 대기열로 |
| B8 | 축척(동일 단위) 거절: `graph_framing.py:297` AXIS_SCALE_UNSUPPORTED_FAMILY, `:591` AXIS_SCALE_RATIO_OUT_OF_RANGE, `:599` AXIS_SCALE_WITH_SQUEEZE, `:624` EQUAL_UNIT_PARABOLA_TOO_NARROW, `:836,:982` EQUAL_UNITS_WINDOW_TOO_WIDE | 코드 그대로 | 렌더 | x·y 축척을 다르게 쓸 수 있는 그래프 종류 제한, 동일 축척 창이 너무 넓음 | 엔진 공백(형식에 가까움) | 최근 렌더 **0**. 문서상 남은 건 2건: 21 순천여고 수II q10 `axisScale`, 26 순천고 유사 q11 | `axisScale`을 다른 그래프 종류로 넓히는 엔진 기능 |
| B9 | 동일 축척 필수: `graph_framing.py:3214,3354` PIECEWISE_ARC_REQUIRES_EQUAL_UNITS, `:4154,:4211` GRAPH_(RIGHT_)ANGLE_UNEQUAL_UNITS, `:4344` OVERLAY_CIRCLE_REQUIRES_EQUAL_UNITS | 코드 그대로 | 렌더 | 축척이 다르면 원이 타원으로, 직각이 직각이 아니게 보임 | **실제**(모양이 틀려 보임) | 최근 0 | 그대로 |
| B10 | `labor/ds-gem/render.mjs:103` | `CHECK_ERROR` | 게시 입력(PASS → FAIL) | 엔진은 통과했는데 그 뒤 내용 검사 코드가 오류로 죽음 | 인프라(그림 결함 아님) | **28** | 해설 그림은 PASS+경고로. 문제 그림만 FAIL 유지(정답 노출 검사를 못 돌렸으므로) |
| B11 | `labor/ds-gem/render.mjs:97` | `SAME_DRAWING` | 게시 입력 | 다른 키와 plan 그림이 같음 | 형식(복사 실수일 수도) | 3 | 경고로 |
| B12 | `labor/ds-gem/render.mjs:102` | `CONTENT_CHECK` | 게시 입력 | mustShow/mustNotShow | 실제 | 0 | 그대로 |
| B13 | WORKER_TIMEOUT, `read-plan`, `'factRole'`, `stat-chart` | 코드 그대로 | 렌더 | 시간 초과, plan 파일 읽기 실패, 래퍼 예외 | 인프라 | 24 + 91 + 6 + 4 | 다시 돌리기(규칙 아님) |

### C. plan 쓰기 (공장, 렌더 전에 거절)

| # | 위치 | 문구 | 멈추는 곳 | 무엇을 보나 | 판정 | 건수(지금 fail.json) | 제안 |
|---|---|---|---|---|---|---|---|
| C1 | `labor/ds/write-plans.mjs:296` (ds-gem 같음) | `plan.caption에 입력용 표기(^, sqrt, \frac)나 "축척"이 있다` | plan 저장 | 캡션·설명에 "축척", ^, sqrt | **형식** | "축척" 22(ds 18 + gem 4), 입력용 표기 19 | "축척"은 빼기. ^와 sqrt는 자동 변환이나 경고로 |
| C2 | `write-plans.mjs:295` | `plan.caption가 없다` / `plan.accessibilityDescription가 없다` | plan 저장 | 캡션 누락 | **형식**(그림 모양과 무관) | 66 + 10 | 발문·역할로 기계 캡션을 채움(등록기와 같은 방식) |
| C3 | `write-plans.mjs:300` | `plan.newVisualInformation이 없다` | plan 저장 | 메타 칸 누락 | **형식** | 66 + 10 | 빈 배열 허용, 경고 |
| C4 | `write-plans.mjs:287` | `이 형태(…)의 본보기에 없는 최상위 필드` | plan 저장 | 모르는 최상위 필드 | **형식** | 26 + 25 | 모르는 필드는 지우고 진행, 경고 |
| C5 | `write-plans.mjs:297` | `plan.caption 언어 계약 위반` | plan 저장 | 캡션 언어 계약 | **형식**(저장소에서는 목록감) | 8 이상 | 저장소 advisory 기준과 맞추기 |
| C6 | `labor-wt/…/ops/antigravity/check-submission.mjs:129` | `점 이름 "C"은 발문·해설에 없다` | plan 저장 | 그림 점 이름이 발문·해설에 있는지 | 문제 그림은 실제에 가까움, **해설 그림은 형식**(수선의 발 H 같은 보조점) | 71 + 25 = **96** | 해설 그림은 경고로 |
| C7 | `check-submission.mjs:126-127` | `그림 라벨에 "y"가 없다` / `나오면 안 되는 "…"` | plan 저장·렌더 뒤 | mustShow/mustNotShow | mustNotShow는 실제, mustShow의 축 이름 "x","y"는 형식 | "y" 22, "x" 20, "2" 11 … | 축 이름만 mustShow에서 빼거나 경고로 |
| C8 | `write-plans.mjs:306` answerLeaks/curveLeaks | 정답 노출 | plan 저장 | 문제 그림 정답 노출 | **실제** | 셈 안 함 | 그대로(해설 그림은 이미 정보 우선) |
| C9 | `write-plans.mjs:308` | `그림 글자에 내부 id 같은 이름(L1, T2 …)이 보인다` | plan 저장 | 학생 눈에 보이는 내부 id | **실제** | 셈 안 함 | 그대로 |
| C10 | `write-plans.mjs:361` → `plan-lint.cjs` | `plan-lint <code>` | plan 저장 | 식 해석 불가, 필요한 도형 누락 등 | 대부분 **실제** | UNRESOLVED_EXPRESSION 68, REQUIRED_SOURCE_GEOMETRY_NOT_DISPLAYED 97, INVALID_EXACT_SCALAR 66 … | 그대로 |

### D. 저장소 CI·등록·배포

| # | 위치 | 문구 | 멈추는 곳 | 무엇을 보나 | 판정 | 건수 | 제안 |
|---|---|---|---|---|---|---|---|
| E1 | `archive/tools/svg-language-contract.cjs:80-82`, `:211`, `:262-266` | `SVG_STUDENT_LANGUAGE_CONTRACT_FAIL:…:SVG_SCALE_GUIDANCE_FORBIDDEN@…` | 등록기 studentIndexes(엔진 그림이면 막음, 옛 그림이면 목록) | 그림 글에 "축척"이나 `\bscale(d|s|ing)?\b` | **형식**(읽히는 안내 문구) | 문서상 옛 그림 69개(`docs/agents/visual-svg.md:249`). 새 엔진 그림 건수는 세지 않음 | `QUALITY_ONLY_CODES`에 넣어 모든 그림에서 목록으로(1줄) |
| E2 | 같은 파일 `:87` (보이는 `<text>`) | `SVG_INTERNAL_STUDENT_TEXT_FORBIDDEN@text` | 등록·병합 | 학생 눈에 보이는 내부 용어(svg, source 등) | **실제** | #3604에 2장 | 그대로(그 2장만 고침) |
| E3 | 같은 파일 `:119`, `:129` + `:265` | `SVG_ROOT_MISSING`, 가리키는 id 중복 | 등록 | 그림이 열리지 않거나 모양이 달라짐 | **실제** | 셈 안 함 | 그대로 |
| E4 | `archive/tools/build-svg-accessibility-index.cjs:167,172` | `SVG_ACCESSIBILITY_PROBLEM_SOURCE_SURFACE_UNSUPPORTED` / `…_AUTHORITY_UNSUPPORTED` | 등록(throw) | 문제 그림이 정해진 필드나 폴더 밖에서 연결됨 | **형식**(색인 행 분류 문제) | 셈 안 함 | 목록으로, 행은 대체 문구로 |
| E5 | `build-svg-accessibility-index.cjs:109` | `SVG_ACCESSIBILITY_SUBSTITUTE_FOR_ENGINE_SVG` | 등록(throw) | 엔진 그림 행에 기계 대체 문구 | **형식**(숨은 글) | 셈 안 함 | 목록으로 |
| E6 | `build-svg-accessibility-index.cjs:99,144` | `SVG_ACCESSIBILITY_ASSET_NOT_FOUND` | 등록 | 연결된 그림 파일이 없음 | **실제**(깨진 그림) | 셈 안 함 | 그대로 |
| E7 | `tests/svg-point-decimal-labels.test.js:90` | `student-facing decimal point labels remain` | CI·전체 테스트(전 저장소 SVG를 훑음) | 그림 좌표 라벨에 소수(예: D(4.6,6.8)) | **형식**(읽힘. 근삿값일 뿐) | 셈 안 함 | 경고 목록으로 |
| E8 | `tests/svg-point-decimal-labels.test.js:92` | `reviewed solution-coordinate annotations changed or disappeared` | CI | 승인된 그림의 글이 바뀌거나 파일이 옮겨지면 실패 | **형식**(내용 고정. 11-24 "고정 없음"과 맞지 않음) | 셈 안 함(#3604처럼 그림을 옮기면 걸릴 수 있음, 확인 안 함) | 삭제 |
| E9 | `tools/ci/archive-pages-image-r2-gate.mjs:216,226-238` | `IMAGE_ORDER_FAIL` / `Pages release waits for the R2 exam images` | 학생 사이트 배포 | R2에 그림 바이트가 SHA까지 맞게 있는지 | **실제**(없으면 학생 화면에 깨진 그림). 다만 한 장이 없어도 배포 전체가 기다린다 | 셈 안 함 | 그대로 |
| E10 | `.github/workflows/r2-archive-assets-copy.yml:109,178,298` | `Missing required secret`, `fail_plan`, `Refusing to upload` | R2 복사 | 비밀값, 바뀐 이미지 목록, 모드 | 인프라 | 셈 안 함 | 그대로 |
| E11 | `.github/workflows/svg-engine-tests.yml` | (필수 검사 아님) | 막지 않음 | 엔진 테스트 전체 | 해당 없음 | - | 그대로 |
| E12 | `tests/svg-language-gate.test.cjs`, `svg-score-gate.test.js`, `svg-accessibility*.test.cjs` | 코드 회귀 | CI | 견본(fixture)만 본다. 실제 그림은 보지 않는다 | 해당 없음(그림 한 장 때문에 빨개지지 않음) | - | 그대로 |

판정 집계(44행 = A 9 + B 13 + C 10 + D 12. B·C의 일부 행은 같은 종류의 코드를 묶었다):
- 실제 결함 15개: A5, A6, A8, B3, B6, B9, B12, C7(mustNotShow 쪽), C8, C9, C10, E2, E3, E6, E9
- 형식·규칙 18개: A1, A3, A7, B4, B5, B8, B11, C1, C2, C3, C4, C5, C6, E1, E4, E5, E7, E8
- 그 밖 11개: 운영 설정 A2, A4, B1, B2 / 인프라 A9, B10, B13, E10 / 엔진 공백 B7 / 막지 않는 검사 E11, E12

## 3. 지금 대기·보류 중인 그림

| 목록 | 수 | 근거 |
|---|---|---|
| 렌더에서 한 번도 통과 못 한 키 | **651** / 4,992키 | `anti-out/_ds-*/RESULT.tsv`(11-23~11-25). 그 뒤 새 렌더는 없음 |
| plan이 거절돼 렌더도 못 한 키 | **1,024**(ds 744 + gem 280, 중복 미제거) | `labor/ds*/plans/*.fail.json`. 형식 사유만으로 거절된 것 179 |
| 유사 빈 그림 자리 | 819키(운영 시험지 815) | `pub-sim/MISSING.tsv`(11-25): 렌더 FAIL 291, 렌더 안 됨 519, PASS인데 아직 안 채움 9 |
| 게시 보류 | 유사 12행, 기출 해설 14행 | `pub-sim/HOLD.tsv`(20:36), `pub-orig/HOLD.tsv` |
| 병합 보류 PR | #3604 1건(SVG 651장) | `factory/merge/merge-queue.log` |

**막힌 사유 상위 5(렌더, 한 번도 통과 못 한 651키 기준)**
1. `LAYOUT_INVENTORY_INCOMPLETE` 174: 라벨 자리를 못 찾음. 옛 엔진이라 main의 자리 사다리를 못 씀
2. `read-plan` 91: plan 파일 읽기 실패(인프라)
3. 학생 화면 글자·측정(`ACTUAL_ARCHIVE_DISPLAY_ENVELOPE_PREFLIGHT_FAIL` 46, `UNSUPPORTED_DISPLAY_ENVELOPE` 25, `ARCHIVE_PREFLIGHT_FAIL` 18) 89: main은 글자 바닥을 이미 풀었음
4. `CHECK_ERROR` 28: 엔진은 통과, 뒤 검사 코드 오류
5. `STAT_LABEL_OUT_OF_BOUNDS` 27: 통계 그림 라벨이 가장자리 여백 안쪽에 걸침(점수표 DEDUCT)

**plan 거절 사유 상위(형식)**: 점 이름이 발문에 없음 96, 캡션 없음 76, newVisualInformation 없음 76, 모르는 최상위 필드 51, "축척"·입력 표기 41.

## 4. 바로 바꿀 수 있는 것

1. **공장 병합 사전검사를 저장소 기준에 맞추기.** `D:/AP-svg-factory/factory/merge/prlc.cjs:12` 한 줄: `c.isAdvisoryError(e, !c.isEngineSvg(svg, {newPath: true}))`. 그리고 `merge-now.sh:19`에서 BLOCKED를 `merge-done.txt`에 넣지 않게(1줄). 효과(센 값): #3604에서 막힌 그림이 45장에서 2장으로 준다. 남는 2장(`BV-BAKBAL-H-COM2-P116-Q13-S1-R1/T1-R1-solution.svg`의 보이는 글 "발문 SVG는 원형 그대로 보존")은 진짜 결함이라 글을 지워야 PR이 통과한다.
2. **"축척" 문구를 모든 그림에서 목록으로.** `archive/tools/svg-language-contract.cjs:190-195`의 `QUALITY_ONLY_CODES`에 `SVG_SCALE_GUIDANCE_FORBIDDEN`을 넣기(1줄, `tests/svg-accessibility-compiler.test.cjs:268,319`와 `tests/svg-language-gate.test.cjs:111`의 단언 3곳도 같이 고침). 그리고 `labor/ds/write-plans.mjs:296`과 ds-gem 사본의 정규식에서 `|축척` 빼기(1줄씩). 효과: 1번과 합치면 #3604의 43장이 이 사유에서 풀린다(센 값). plan 22개도 이 사유에서는 풀리지만, 다른 사유 없이 통과할지는 확인하지 않았다.
3. **공장 렌더를 main 엔진과 90점 점수제로.** `labor/ds*/lib.mjs:7`의 `REPO`를 main 판본 워크트리로 바꾸고, `render-env.mjs`에 `env.APMS_ACCEPT_SCORED='1'`(2줄). 그다음 한 번도 통과 못 한 651키를 다시 렌더(`render.mjs --rerender`). 효과(추정): 대상은 자리 없음 174 + 글자·측정 89 + 감점 102 = 최대 365키. 실제로 몇 개가 통과할지는 다시 렌더해야 안다.
4. **CHECK_ERROR를 해설 그림에서는 PASS+경고로.** `labor/ds-gem/render.mjs:103`, `labor/ds/render.mjs:103`(줄마다 1줄). 효과: 최대 28장(추정, 문제/해설 비율은 세지 않음).
5. **plan 형식 거절을 자동 채움·경고로.** `write-plans.mjs:295`·`:300`은 캡션·newVisualInformation이 없으면 발문으로 채우고, `:287`은 모르는 필드를 지우고 진행하고, `check-submission.mjs:129`는 해설 그림에서 경고만(약 10~15줄). 효과(추정): 형식만으로 거절된 plan 179개가 렌더로 넘어간다. 렌더 통과 수는 알 수 없다.
6. (덤) `tests/svg-point-decimal-labels.test.js:92`의 승인 목록 고정 단언 삭제(1줄). 내용 고정 금지 방침과 맞춘다.

## 5. 확인하지 못한 것 (NOT_RUN · EVIDENCE_DEBT)

- 저장소 전체 SVG 가운데 "축척" 문구가 든 엔진 그림 수: 전수 스캔 안 함. 문서의 옛 그림 69개만 인용했다.
- E4·E5·E7·E8이 최근 등록 실행이나 CI에서 몇 번 걸렸는지: Actions 기록을 보지 않음.
- B1에서 labor-wt와 main의 차이 가운데 이 세 기능 말고 무엇이 더 다른지, 그리고 651키가 main 엔진에서 몇 개 통과할지: 렌더를 실행하지 않아 모른다.
- `pub-sim/HOLD-EXAMS.tsv`(375개 시험지, 11-24 10:16)가 지금도 쓰이는지: autopub 코드에서 읽는 곳을 찾지 못했다. 11-24 "그림 없이 바로 반입" 결정 이전의 옛 목록으로 보인다(추정).
- plan fail 1,024키와 렌더 FAIL 651키, MISSING 819키 사이의 겹침은 일부만 셌다(MISSING 기준만).
- `pub-sim/HOLD.tsv`와 `repair-gem/FIXED.tsv`가 조사 중(20:34~20:36)에도 바뀌었다. 보류 건수는 그 시점의 값이다.
- 공장 폴더 전체 grep은 시간 초과로 멈췄다. 공장 쪽은 README가 가리키는 스크립트(merge, pub-orig, pub-sim, labor/ds·ds-gem, labor-wt의 check-submission)만 봤다.

집계에 쓴 스크립트: `D:\AI_WS\tmp\longterm-refactor\svg-blockers\` (agg-result.cjs, agg2.cjs, pr-scan.cjs, problems.cjs, problems2.cjs, missing.cjs, scale-codes.cjs, fail-codes.tsv)
