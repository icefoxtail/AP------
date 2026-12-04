# H1 원본 기출 2021 순천고·제일고 2mid SVG production — PLAN_ONLY 감사 (2026-12-01 KST)

## 범위·선정 근거

| 항목 | 순천고 | 제일고 |
| --- | --- | --- |
| 정확한 stem | `21_순천고_2학기_중간_고1_기출` | `21_제일고_2학기_중간_고1_기출` |
| 원본 JS | `archive/exams/original/high/h1/2mid/<stem>.js` | 동일 경로 규칙 |
| 원본 Git blob | `d87d45c85b8c20b291f0025a72666deaebf749d3` | `a57f41beb718c16387a841e00ec76516b06c9f40` |
| 문항 / P / S | 22 / 22 / 22 | 22 / 22 / 22 |
| 연결 기존 그림 P/S | 1 PNG / 16 SVG | 3 PNG / 14 SVG |
| 신규 production plan | q15-S, q17-S | q16-S |
| 학교별 P/S 원시 감사 | `production/plans/<stem>/VISUAL_AUDIT.md` | 동일 경로 규칙 |

- 착수 기준 Git `origin/main`은 `7dfc652879c8b45992b2297e85c90a4b4efa8f20`. 직전 PR #4018은 이 SHA로 병합된 것이며 2021 매산고·복성고는 재작업하지 않았다. 마감 직전 fresh fetch의 `main`은 `2dfe80142abcb8970371c5a46e1e4d0131f37641`이고, 중간 추가된 #4019는 학생 검증기 workflow 단일 파일만 바꾸어 이번 6개 파일과 충돌하지 않는다.
- 열린 PR 제목·본문 **193건**을 두 방향 검색으로 합집합 확인했다. #956 제외 **192건의 실제 변경 파일명 192/192건 조회**, 총 4,047 경로 열거(중복 제외 3,865). 이번 두 정확한 stem의 JS/자산/production plans/감사서 및 운영 감사서와 직접 겹치는 조회 가능 PR 경로는 0. #956 `422 diff not_available`은 실제 재현되므로 **EVIDENCE_DEBT / OPEN**; 미조회 부분을 충돌 없음으로 간주하지 않았다.
- 기존의 정확한 두 `production/plans/<stem>`과 `VISUAL_AUDIT.md`가 `main`에 없었음을 확인했다. 레거시 `<stem>_plans`, 4-slot 등록 메타, 원본 PNG/SVG는 신규 production plan과 분리했다. 이 작업에서 기존 파일의 수정·삭제는 없다.
- 실제 `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/{common,visual-svg,typebank-figure-plan-execution,git-evidence,outcome-method-review}.md`, **현재 실제** `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md`의 3-12와 마지막 capability 계약을 읽고 적용했다.

## 독립 P/S 및 수학 결과

| 판정 | 순천고 P | 순천고 S | 제일고 P | 제일고 S | 합계 |
| --- | ---: | ---: | ---: | ---: | ---: |
| KEEP (기존 연결 자산 보존) | 1 | 16 | 3 | 14 | 34 |
| BENEFICIAL (신규 제작용 plan) | 0 | 2 | 0 | 1 | 3 |
| EXEMPT (개별 사유 포함) | 21 | 4 | 19 | 7 | 51 |
| BLOCKED / 신규 ENGINE_CAPABILITY_PENDING | 0 | 0 | 0 | 0 | 0 |
| 총계 | 22 | 22 | 22 | 22 | 88 |

- 44문항의 P/S 88축은 두 학교 `VISUAL_AUDIT.md`에서 **문항별 개별 판정·수학 계산·기존 자산 여부**를 기록했다. 객관식 순천 19·제일 18문항 및 서술형 순천 3·제일 4문항의 발문·정답 표시·해설 계산을 대조했다. `수학(상)`과 `수학(하)` 혼재를 임의 통일하지 않았다.
- 독립 계산/전수 열거 표본: 순천 q15 `f=(2,3,1),g=id,h≡2`에서 곱 6; q17의 3원소 순열 6개 완전 열거에서 `g²=id`는 정확히 4개; q19의 256개 부분집합 완전 열거에서 `f_A>f_B`는 192개; q22의 재귀식 메모이제이션 독립 평가에서 80~100 합 2068. 제일 q16 `f=(2,0,1,3),g≡2,h=id`에서 합 6; q17의 고정점 경로에서 해 `0,2,4,6` 합 12. 나머지 qid별 등식/부등식·조건 경계 계산은 학교별 감사표에 남겼다.
- JS 연결 자산은 순천 17/17, 제일 17/17 **실재**. 문제 PNG 4, 해설 SVG 30. 현행 JS에 인라인 `<img>` 0. 연결된 30개 SVG 전부 XML 파싱 및 루트 `role=img`·`title`·`desc`·`aria-labelledby` 해석 30/30, 중복 ID 0. 이 사실은 그림의 실제 픽셀·수학 내용 패리티를 증명하지 않으므로 별도로 분리한다.

## 신규 공식 plan의 capability별 계약·정적 패리티

| plan | capability / 시각정보 | 정적 DRAWN_FEATURE_PARITY |
| --- | --- | --- |
| 순천 q15-S | `composite-panels-v1` + MAPPING 3패널: `f:1→2,2→3,3→1`, `g=id`, `h≡2` | 패널 3 / 화살표 9 / 선언 함수표 3 일치 |
| 순천 q17-S | 같은 capability + MAPPING 4패널: 항등, `(ab)`, `(ac)`, `(bc)` | 패널 4 / 화살표 12 / 네 순열 `g²=id` 완전 열거 일치 |
| 제일 q16-S | 같은 capability + MAPPING 3패널: `f:0→2,1→0,2→1,3→3`, `g≡2`, `h=id` | 패널 3 / 화살표 12 / 조건 (3개)과 일대일대응 일치 |

- **sourceQuote:** 공식 `composite-panels-v1`·내부 `set-diagram-figure-v1` MAPPING의 현재 열거 최상위 계약에 `sourceQuote`가 없으므로 신규 3개 모두 **CAPABILITY_SOURCEQUOTE_EXEMPT (0건)**. 정확 인용 12~40자 규칙을 허용하지 않는 키로 억지 충족시키지 않았다.
- **sourceConditions:** 총 11개, `mappedTo` 28/28개는 실제 `panels[i].plan.diagram.columns/arrows/highlight`에 존재함을 JSON 탐색으로 대조. `newVisualInformation` 6개와 `accessibilityDescription` 3개는 실제로 그려지는 관계·원소/화살표에 대응한다. 캡션만으로 누락된 표식을 대신하지 않았다.
- **DRAWN_FEATURE_PARITY:** 원문에서 독립 산출한 세 대응 사양과 계획 안의 10패널·33화살표를 일대일 비교, 3/3 PASS. 문제축 신규 plan은 0이고 어느 문제 그림에도 미지 답·해설 값을 추가하지 않았다. 이 정적 검사 결과는 렌더·화소·학생 화면 검사의 대체물이 아니다.

## 검증과 금지된 단계

- 원본 시험지 `node --check` 2/2 PASS (수정하지 않음).
- 공식 `node archive/tools/geometry-equation/ops/claude-batch/plan-lint.cjs --shallow <3개 실제 plan 경로>`: **OK 3 / FAIL 0 / SKIP 0**.
- 공식 동일 도구 **full (기본)**: **OK 3 / FAIL 0 / SKIP 0**. sparse 체크아웃에서 정본 `archive/tools/pipeline-core`, `archive/tools/past-exam-pipeline`, `archive/data/master_tables`, `alive/runtime/provider-bridge` 등 실제 import 의존 파일을 가져와 원본 linter 자체로 검사했으며 엔진 소스는 수정하지 않았다.
- Chrome 없는 pure Node 검사 (`composite-expand-optional-fields.test.mjs`, `composite-accessible-names.test.mjs`, `plan-lint-notes.test.mjs`): **17/17 PASS, FAIL 0, SKIP 0**.
- 넓은 7개 테스트 파일을 별도로 호출했을 때 31개 중 **비브라우저 검증 15 PASS / 16 ENV_BLOCKED**. 16개는 `/opt/google/chrome/chrome` 부재로 `browserType.launch` 단계에서 실패했다. **그 묶음은 전체 PASS가 아니며 RENDER_NOT_RUN**으로 기록한다. 브라우저 복원·설치·렌더 재시도는 이 범위에서 하지 않는다.
- 정확히 6개 신규 텍스트 파일만 stage하여 `git diff --check`와 `git diff --cached --check` **PASS**; 삭제·기존 파일 변경 0. 대상 외 수정/삭제/새 파일은 PR에 포함하지 않는다.
- **명시적 NOT_RUN:** engine 개발·수정, 공식 렌더·복구, SVG/PNG 생성, 이미지 JS 연결, 학생 화면(PC/모바일)·390px·A4·인쇄·출고·배포·게시·등록·픽셀 패리티. PLAN_ONLY는 학생 화면에 새 그림이 존재함을 뜻하지 않는다.

## 보존할 기존 OPEN·다음 인계

- `#956` PR 파일 목록 422 EVIDENCE_DEBT / OPEN.
- 2019 복성고 q16-S `STATIC_PARITY_OPEN`·`ENGINE_CAPABILITY_PENDING` 및 이전 접근성 이슈, 2020 효천고 q15-S `ACCESSIBILITY_OPEN`, 2022 효천고 q14-S `mappedTo OPEN`, 2021 매산고 q20-S 다주기 함수 교점의 `ENGINE_CAPABILITY_PENDING` 모두 **별도 OPEN 보존, 이 PR에서 범위 확장하지 않음**. 다른 Draft와 타 라인 변경도 보존했다.
- 다음 우선 대상은 `21_팔마고_2학기_중간_고1_기출.js`(21문항/42축, 기존 P 3·S 14)와 `21_효천고_2학기_중간_고1_기출.js`(22문항/44축, 기존 P 3·S 16). 현재 정확한 stem의 공식 plan 폴더가 없고 접근 가능한 열린 PR 192개의 경로와 직접 충돌이 0이다. 다음 착수 때 **fresh main·전체 열린 PR·기존 감사와 실제 JS/자산**을 다시 검사하고, 충돌·기완료이면 정확히 두 시험지를 대체 선정할 것.
