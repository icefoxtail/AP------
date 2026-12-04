# 2025 연향중·왕운중 중2 2학기 중간 유사 — PLAN_ONLY 원격 감사 및 인계 (2026-12-01)

## 범위와 판정

- 기준 최신 원격 main `223171f72fed7217184844ea2d9db32b8683dc0e`; 실제 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`. repo `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `typebank-figure-plan-execution.md`, `common.md`, `outcome-method-review.md`, `git-evidence.md`의 blob은 기존 검토본과 동일.
- 정확히 **2025 연향중 q01–q23 (23문항·46축)**, **2025 왕운중 q01–q25 (25문항·50축)**. 합계 **48문항·96 P/S축**. 전 문항 `중2/2015`, 정답·해설 누락·inline img 0.
- 판정 **KEEP 34 / EXEMPT 31 / PLAN_REVIEW 31**, 세부 48행(각 P/S)의 독립 수학·시각 근거는 두 `VISUAL_AUDIT.md`를 참조. 핵심 산술식 36개를 별도 JS로 평가 **36/36 참**; 기하 합동·각도·면적 증명도 48문항 개별 문서 대조(공식 테스트 아님).
- P SVG **연향 15 + 왕운 19 = 원격 34/34**; SVG root/role/aria/title/desc/ID/닫힘 **문자열 검사** 34/34 성공. S SVG 0. 기존 JS 인접 레거시 `_plans`는 15/19로 존재하나 **공식 production plan 아님**.
- 공식 `archive/tools/geometry-equation/production/plans/25_연향중_2학기_중간_중2_유사/` 및 `.../25_왕운중_2학기_중간_중2_유사/`는 최신 main에서 404, 공식 JSON 0. 본 신규 Draft는 **VISUAL_AUDIT.md 2 + 운영 감사서 1, 정확히 3개 문서**만 추가. REVIEW 31축의 sourceQuote 실 인용, `mappedTo` 후보, `newVisualInformation` 허용 사실 및 점·선·표식 요구를 적었으나 실행형 plan 작성·확정은 하지 못함.
- **왕운중 q22 정적 핵심 조건**: 실제 q22 P SVG의 점 x좌표 순서 `A(53.214)<P(185.804)<Q(274.196)<C(406.786)`, 모두 y210. 이 순서에서 해설 합58°가 성립하고, 독립 좌표 반례 A-Q-P-C에서는 같은 ∠PBQ32°에 합122°도 가능. 따라서 A-P-Q-C **도형 의미 순서 유지**는 다음 S plan 및 `DRAWN_FEATURE_PARITY`의 필수 검증 항목; 이것은 q22의 제한된 **정적 순서 확인**이지 전체 패리티 PASS 아님.

## 축별 감사 집계

| 시험지 | qid | 기존 P SVG | KEEP | EXEMPT | PLAN_REVIEW | 공식 실행 JSON |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 2025 연향중 | 01–23 | 15 | 15 | 17 | 14 | 0 |
| 2025 왕운중 | 01–25 | 19 | 19 | 14 | 17 | 0 |
| **합계** | **48문항** | **34** | **34** | **31** | **31** | **0** |

- 연향 REVIEW P: q06, q12. S: q06, q07, q09, q11, q12, q14, q16, q18, q20, q21, q22, q23.
- 왕운 REVIEW P: q04, q09. S: q04, q06, q07, q08, q09, q10, q12, q16, q17, q18, q21, q22, q23, q24, q25.
- 31축의 실제 `sourceQuote`는 12~40자 원문 발췌이지만 **실제 JSON `sourceConditions[].mappedTo`, `newVisualInformation` 필드 작성·lint는 NOT_RUN**. 현재 감사서의 필드명은 대상 후보이며 PASS가 아니다.
- `ENGINE_CAPABILITY_PENDING` 확정 0건. 공식 엔진 미실행으로 미지원 여부 **NOT_DETERMINED**. 필요 기능 및 공식 오류가 실제 확인된 건만 축별 증거/필요 기능/오류 코드 명세.

## 충돌·EVIDENCE_DEBT

- 열린 PR **196개**의 제목·본문·메타를 읽고, **195개**의 실제 변경 파일 경로 **4,067개** 조회. 두 정확 stem과 직접 경로 일치 **0개**.
- **#956 `EVIDENCE_DEBT` 지속**: 일반 changed-file API가 422 `diff_not_available`. 비교 API가 base `053329c40948e8d18a4c0121bf4c7d9be6ef7c3b`와 head `2464f200c8dedba00918f254206b876df9c7d07c` 사이 **133개 변경 파일**을 반환했고 정확 stem 일치 0. REST changed-file API 첫 페이지 100개도 일치 0이나 뒤 33개 해당 페이지에서 422이므로 **PR 전체 changed-file 페이지 검증은 불완전**. #956을 가짜 PASS로 해소하지 않음.
- 최신 main의 기존 두 stem JS blob 연향 `fce22a796f9fcf5d48cd22822062cad3d7576525`, 왕운 `add26febab59952fe5fc644271eac1611ece5cfc`. 기존 공식 감사 없음: 정확한 official 폴더 404 및 docs/operations 321개 목록에서 두 정확 stem 감사명 없음.
- 기존 #3964, #4014(q03-S `axisScale/axisTickValues` 축 배율 OPEN), #4017(그 PR 왕운중 q15 P/S 내용 OPEN), #4020, #4023(매산 q10 `CONTENT_WORDING_OPEN`), #4029(2024 왕운 q13 `CONTENT_WORDING_OPEN`)와 모든 다른 작업은 보존.

## 공식 검증·금지 범위

- `git status --short --branch` 결과 `not a git repository`. 이전에 거절된 부분 체크아웃 복원을 재시도/우회하지 않음.
- #4023 **REVIEW 20축**, #4029 **REVIEW 33축**, 신규 **REVIEW 31축**의 실제 실행 가능한 공식 plan/검증은 모두 후속. 이 문서로 이전 Draft의 완료를 주장하지 않음.
- 공식 shallow/full lint, 관련 Node 비렌더 테스트, 독립 geometry observer/수학 자동검사, 독립 XML parse, 전체 정적 feature parity, `DRAWN_FEATURE_PARITY`, `git diff --check` / `git diff --cached --check` = **ENV_BLOCKED / NOT_RUN**. 원격 API 텍스트 SHA/readback 및 특정 q22 좌표 속성 비교만 별도 수행.
- 엔진 수정·렌더/복구·SVG/PNG 생성·JS 연결·학생 화면·인쇄·배포 검증 = **NOT_RUN**. 필수 검사·#956 해결 전 **DRAFT 유지, 병합 NOT_RUN**.

## 후속 순서

1. 사용자에게 허용된 기존 Git checkout이 생기면 #4023의 20축 lint/비렌더/정적 패리티/diff부터; 거절된 부분 checkout 복원은 영구적으로 재시도하지 않는다.
2. 이후 #4029 33축 및 이번 신규 31축의 공식 `qNN-problem.plan.json`/`qNN-solution.plan.json` 작성. `AUTHOR_GUIDE.md` 각 capability의 정확한 `sourceQuote`, `sourceConditions[].mappedTo`, `newVisualInformation`, 모든 점·선·각·같은 길이·평행·직각·영역·패널을 실 필드로 검수한다. P에는 해답 파생값을 넣지 않는다.
3. 공식 shallow/full lint, 비렌더, 독립 수학, 정적 DRAWN_FEATURE_PARITY, 두 git diff 검증, 원격 최신 PR 충돌 검증 후 **조건 전부 충족했을 때만** 정상 PR 병합, merge SHA와 원격 main blob SHA 대조.
4. 다음 적격 예비 후보 두 건: **2025 삼산중 중2 2학기 중간 유사** `25_삼산중_2학기_중간_중2_유사.js` 24문항/P SVG11/blob `85640249220521faa4b98926e058ffc228d20726`; **2024 향림중 중2 2학기 중간 유사** `24_향림중_2학기_중간_중2_유사.js` 24문항/P SVG14/blob `aa1f3ff7ee75d578193f6f271f2272bdc03bf338`. 이번 main의 공식 plan 폴더 404 및 195개 PR path 직접 충돌 0이나 #956 부채·신규 감사 중복 재확인은 후속 필수.

## 원격 검증란

- 신규 Draft PR 번호/head SHA: PR 생성 뒤 별도로 확인.
- 신규 문서 3개 원격 정확 문자열·Git blob SHA: 생성 뒤 readback 검증.
- 최신 main 및 두 원문 JS blob SHA 재조회: PR 생성 뒤 실시.
- 정상 병합/원격 main 결과: **NOT_RUN**.

## 2026-12-01 후속 완료 수납 — 신규 21축 JSON 작성 (테스트 미실행)

- #4032 기존 10축 + 이번 **연향중 10축·왕운중 11축 = 총 31/31축** production plan JSON 작성. 신규 파일 21개는 21/21 JSON 직렬화·파싱 확인. 기존 5개 Draft의 117개 plan 및 #4032 기존 10개는 변경하지 않았으며 신규 포함 총 148개로 계산된다(이번 턴의 148개 전체 공식 재검증은 아님).
- 신규 21축: `sourceConditions` **60건** 모두 현행 원문 연속 인용(12~40자)·실제 JSON mappedTo 확인, `newVisualInformation` 21/21 비어 있지 않음. 좌표/수선발 계산으로 각도·직각·등변·평행·길이/넓이 정적 조건 오류 0. 왕운 q22 **A–P–Q–C** 선순서와 58°/122° 분기는 실제 점 좌표에서 별도 확인. 공식 엔진 PASS와 혼동하지 않는다.
- 현행 실행 환경의 현재 scratch에는 Git 저장소가 없고, 발견된 타 scratch의 기존 부분 checkout은 main보다 크게 뒤처졌으며 AUTHOR_GUIDE.md/plan-lint/node_modules가 빠져 있다. 여유 디스크 **17GB**, 20GB 미만 작업공간 신설 기준. 취소·거절된 접근 재시도·우회 없음. 따라서 6개 Draft 공식 shallow/full lint·비렌더 테스트·독립 DRAWN_FEATURE_PARITY·로컬 정규 Git diff --check 및 --cached --check는 **ENV_BLOCKED / NOT_RUN**. 기존 117개의 과거 정적 결과를 현행 공식 검사로 격상하지 않는다.
- 조건 미충족으로 Draft 유지/Ready·병합 **NOT_RUN**. 새 HEAD CI·충돌·#956 EVIDENCE_DEBT 확인 필요. 원본 SVG/PNG·시험 JS·공유 엔진·#4035 q12-P ENGINE_CAPABILITY_PENDING 및 타 Draft/OPEN/WIP는 불변. 렌더·SVG/PNG 생성·JS 연결·화면·인쇄·배포도 금지/NOT_RUN.
