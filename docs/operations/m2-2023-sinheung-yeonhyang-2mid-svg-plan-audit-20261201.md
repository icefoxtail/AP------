# 2023 신흥중·연향중 중2 2학기 중간 유사 — 원격 PLAN_ONLY 제한 환경 감사 (2026-12-01)

## 범위·근거

- 기준 `main`: `44dcec8c02ea31142996f7f9e9bfe486fa3bfde9` (조회 시점). 대상 JS blob: 신흥중 `3354e4bf6be7e030e08b58f94b0fbd0341d4aa5f`; 연향중 `e904ef8f1032089981180549c4dd83d665606ed6`.
- 실제 24+24=48문항, P/S 96축; 2015 교육과정·중2 모두 일치. 기존 문제 SVG 19+17=36개, JS 경로와 GitHub 원격 자산 이름 36/36 일치, S SVG 0개. 현행 두 JS의 답·해설 공란 없음.
- 대상 정확한 stem의 `production/plans/`는 GitHub Content API 404. JS 옆 레거시 `_plans` 19+17=36개와 공식 경로를 혼동하지 않음. `docs/operations` 목록에서 해당 2023 두 학교의 중2 2mid 공식 선행 감사서 없음.
- 읽은 계약: `AGENTS.md`, `archive/AGENTS.md`, `docs/agents/visual-svg.md`, `common.md`, `outcome-method-review.md`, `git-evidence.md`, `typebank-figure-plan-execution.md`, 실제 `production/AUTHOR_GUIDE.md`. 사용자 명시 제외 범위 우선.

## PR 충돌 조사

- 열린 PR 188건(조회 시점) 제목·본문과 파일 경로 조사. 187건의 변경 경로 확인 완료; #956은 첫 페이지 100경로 조회 이후 두 번째 페이지가 GitHub `422 diff_not_available`이므로 전체 경로 **EVIDENCE_DEBT**. 확인 가능한 원격 경로 총 4,104개(고유 3,910), 두 대상의 JS·assets·정확한 공식 plan·새 감사 문서 경로와 직접 겹침 0건; #956 잔여 경로의 부재는 단정하지 않음.
- 별도 Draft #3964는 2021 신흥중·연향중 중2 기말 작업으로 본 대상과 별개, 변경·병합 금지. 이전 `OPEN`(내용 충돌), #956 조회 예외 및 타 작업 보존.

## 독립 P/S 감사 결과

- 신흥중: P=KEEP19/EXEMPT3/PLAN_REVIEW2; S=EXEMPT22/PLAN1(초안 q03-S)/PLAN_REVIEW1. `archive/tools/geometry-equation/production/plans/23_신흥중_2학기_중간_중2_유사/VISUAL_AUDIT.md` 참고.
- 연향중: P=KEEP17/EXEMPT4/PLAN_REVIEW3; S=EXEMPT23/PLAN_REVIEW1. `archive/tools/geometry-equation/production/plans/23_연향중_2학기_중간_중2_유사/VISUAL_AUDIT.md` 참고.
- 수학 검산은 본문 표의 각 qid 해설 관계를 독립 대조했으며 자동 수학 테스트는 NOT_RUN. 공식 계획 q03-S의 두 이동거리식 `50t`·`150(t−12)`은 `t=18`에서 모두 900이므로 교점은 `(18,900)`.
- 신규 capability 구현/거절 코드 확인 전 `ENGINE_CAPABILITY_PENDING` 확정 없음. plane/circle 표현 미확인은 PLAN_REVIEW로 두며 미지원 사실을 추정하지 않음.

## 검증 상태와 병합 차단

| 게이트 | 결과 | 근거 또는 차단 사유 |
| --- | --- | --- |
| 최신 main·후보 JS 원격 읽기 | PASS | 지정 blob SHA, 24+24 qid |
| 열린 PR 실제 파일 경로 | PARTIAL / EVIDENCE_DEBT | #956 422, 187/188 완료 |
| 원본 이미지 참조·실물 존재 | PASS 36/36 | GitHub 원격 디렉터리·JS 비교 |
| 원본 SVG 접근성 루트·ID 정적 검사 | PASS 36/36 (lexical) | role, title, desc, aria, unique element IDs |
| 원본 SVG XML 파서·실제 그린 특징 패리티 | NOT_RUN | 로컬 작업환경에 체크아웃·검증기 부재 |
| sourceQuote·mappedTo·newVisualInformation (q03-S) | LOCAL_STRUCTURAL_CHECK PASS | 26자 현행 JS 정확 포함·5/5 선언 경로·2항, 공식 lint 아님 |
| 공식 plan-lint shallow/full | NOT_RUN | 복원 거부된 체크아웃 부재, 공식 스크립트/의존성 실행 불가 |
| 관련 비렌더 Node 테스트·독립 수학 자동검사 | NOT_RUN | 동일 실행환경 부재 |
| `git diff --check`·cached diff | NOT_RUN | 로컬 git 체크아웃 없음 |
| PR 병합·원격 main blob SHA | NOT_RUN | 필수 lint·비렌더 검사 미충족(초안 병합 금지) |
| 엔진 수정·렌더·복구·SVG/PNG·JS 이미지 연결·UI·모바일·A4·인쇄·배포 | NOT_RUN | 사용자 명시 PLAN_ONLY 금지 |

## 다음 작업자 인계

1. 부분 체크아웃 복원 거부를 우회하지 않는다. 승인된 작업용 체크아웃이 실제로 제공될 때만 공식 `plan-lint` shallow/full, 비렌더 테스트, git diff를 실행한다.
2. q03-S 초안에 대해 공식 capability 계약·수학 값 검증 후 필요하면 JSON만 보정하고, `PLAN_REVIEW` 7축은 실제 plan의 필요성과 지원 기능을 확정한다. 엔진 미지원이 확인되면 명확한 필요 연산·거절 코드와 함께 ENGINE_CAPABILITY_PENDING으로 인계한다.
3. #956 diff 조회 예외·Draft #3964·기존 내용 OPEN과 다른 작업을 그대로 보존한다. 검증이 모두 PASS 되기 전에는 이 작업 PR을 병합하지 않는다.
