# 2024 연향중·왕운중 중2 2학기 중간 유사 — PLAN_ONLY 원격 감사 / 재개 인계 (2026-12-01)

## 범위와 판정

- 기준 원격 `main ed008d546c1c10d391c8a5dfb8fe1da4035f7fab`, 실제 정본 `archive/tools/geometry-equation/production/AUTHOR_GUIDE.md` (원격 Git Blob `0eadbdb50f12626b903024fb0b6ea43fc7c43164`).
- 정확히 두 시험지: `24_연향중_2학기_중간_중2_유사.js` q01–q23 (23문항/46축, blob `9451544bb6c1ba5a332c85c46c2f2704241816ab`), `24_왕운중_2학기_중간_중2_유사.js` q01–q24 (24문항/48축, blob `8fb2bcaf8b23a83daf537799b96c014c5c1cc7a6`). 모두 중2 / 2015 교육과정, 정답·풀이 누락 없음.
- 합계 **47문항/94축 = KEEP 30 / EXEMPT 31 / PLAN_REVIEW 33**, `BLOCKED_CONTENT`으로 축 전체를 포기하지 않음. P/S 전 문항 개별 근거·계산은 각 `VISUAL_AUDIT.md`에 수록. 38개 산술 항등식 독립 JS 평가 **38/38 참**(공식 수학 자동검사 아님).
- JS의 기존 P SVG **연향 13 + 왕운 17 = 30/30** 원격 파일 blob 존재. `<svg>` / `role=img` / `aria-labelledby` / `title` / `desc` / ID / 닫힘 구조를 **문자열 검사**했으며 30/30 통과. XML 독립 파싱·마크 좌표/의미·DRAWN_FEATURE_PARITY나 렌더 결과 검증은 하지 않음. S SVG 0. JS 인접 레거시 `_plans`는 13/17이나 정규 production plan이 아님.
- 정확한 두 stem의 `archive/tools/geometry-equation/production/plans/<stem>/` main 폴더는 모두 404, 공식 plan **0**. 본 Draft가 추가하는 것은 오직 **감사서 3개**이고 공식 실행형 `qNN-*.plan.json`은 **0**. P/S REVIEW 33축의 실제 sourceQuote(원문 문자열)·mappedTo(제안 필드)·newVisualInformation 범위·도형 표식·독립 수학을 기록했지만 **유효한 실제 plan/린트 통과 증거가 아님**.
- 2024 왕운중 q13 '평행사변형이 되지 않는 것'의 ①은 평행사변형 충분조건이 아니라는 뜻이지 **평행사변형이 절대 될 수 없다는 뜻이 아니므로 `CONTENT_WORDING_OPEN`**. JS 문구/정답 변경 없음.

## 축별 합계

| 시험지 | qid | P SVG | KEEP | EXEMPT | PLAN_REVIEW | 미작성 공식 JSON |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 2024 연향중 | q01–q23 | 13 | 13 | 14 | 19 | 19 |
| 2024 왕운중 | q01–q24 | 17 | 17 | 17 | 14 | 14 |
| **합계** | **47문항** | **30** | **30** | **31** | **33** | **33** |

- 연향 REVIEW P: **q03, q04, q13, q14, q17, q20, q21, q22** (8); S: **q03, q04, q09, q12, q13, q14, q16, q19, q20, q21, q22** (11).
- 왕운 REVIEW P: **q09, q10, q15, q17, q19** (5); S: **q09, q14, q17, q18, q19, q20, q21, q22, q24** (9).
- `ENGINE_CAPABILITY_PENDING` **확정 0**; 엔진을 사용하지 않아 기능 지원 판정은 **NOT_DETERMINED**. 공식 `AUTHOR_GUIDE.md`의 `construction-spike-v1` / `PLANE_FIGURE_v1` / `planeMarks` 및 필요한 `composite-panels-v1` 기능 확인 후, 미지원이 재현될 때 **증거·필요 기능·실제 오류 코드**와 함께 축별 명세. 계약과 충돌하는 가상 오류 코드를 쓰지 않는다.

## 충돌·보존·제약

- 열린 PR **195개** 중 **194개**의 실제 변경 경로 총 **4,055개**를 열람했고, 본 두 정확 stem과 같은 JS/자산/공식 plan/감사서 경로 직접 충돌 0. **#956 파일 목록 API 422 `diff_not_available`: `EVIDENCE_DEBT`**. 완전한 open PR 무충돌 검증 아님.
- 기존 Draft **#3964**, **#4014** (`q03-S` `axisScale/axisTickValues` 축 배율 OPEN), **#4017** (그 PR의 왕운중 `q15` P/S 내용 OPEN), **#4020**, **#4023** (매산중 `q10 CONTENT_WORDING_OPEN`) 및 다른 작업에 쓰기·리베이스·병합·브랜치 복원 금지. **거절된 부분 checkout 복원 재시도/우회 금지**.
- 로컬 디렉터리에서 `git status`가 `not a git repository`로 반환되어 공식 코드 워크트리 없음. 도구 목록이 별도 executor를 제공하더라도 거절된 부분 checkout 복원을 우회하여 새 checkout을 만드는 방식은 사용하지 않음.
- 따라서 공식 **shallow/full lint**, 관련 **비렌더 테스트**, 공식 수학/geometry observer, `DRAWN_FEATURE_PARITY`, 독립 XML parse, 정확한 feature-level 정적 패리티, `git diff --check`, `git diff --cached --check` 전부 **ENV_BLOCKED / NOT_RUN**. 문서 내용/블롭 비교만 원격 API로 수행.
- 엔진 수정·렌더/복구·SVG/PNG 생성·JS 이미지 연결·학생 화면·인쇄·배포 검증 = **NOT_RUN**. 신규 PR은 **Draft 유지**, 필수 검증 없이 정상 병합 금지. main의 원격 파일 SHA를 새 PR이 바꾸지 않았는지 읽기 전용 확인.

## 후속 작성·검증 순서

1. 권한이 명시적으로 허용된 실제 Git checkout과 정본 도구가 있는 경우에만 **기존 Draft #4023** 공식 shallow/full lint·관련 비렌더·독립 수학·DRAWN_FEATURE_PARITY·`git diff` 검증부터 완료한다. 거절된 checkout 복원은 절대 재시도하지 않는다.
2. 이후 **#4023의 REVIEW 20축**과 본 신규 REVIEW 33축의 공식 `qNN-problem.plan.json`/`qNN-solution.plan.json`을 `AUTHOR_GUIDE.md` 계약 그대로 작성한다. `caption`, `sourceQuote`(해당 문항 실제 12–40자), `sourceConditions[].mappedTo`(실제로 존재하는 plan 필드), `newVisualInformation`(P 답 누설 금지), `hiddenPointNames`, 표식/기하 관계를 점·선·호·직각·등변·평행·원·영역까지 확인한다.
3. 공식 shallow/full lint, 비렌더 tests, 독립 수학 검산, DRAWN_FEATURE_PARITY, `git diff --check`, 전체 열린 PR 경로 재열람 및 #956 부채 해결을 확인한다. **모두 충족된 경우에만** Draft를 정상 PR로 전환·병합하고 main 원격 blob SHA와 PR 병합 SHA를 대조한다.
4. 다음 후보 (정식 재조사는 후속 사이클): **2025 연향중 중2 2학기 중간 유사**, JS blob `fce22a796f9fcf5d48cd22822062cad3d7576525`; **2025 왕운중 중2 2학기 중간 유사**, JS blob `add26febab59952fe5fc644271eac1611ece5cfc`. main에 두 JS 존재하고 현 시점 읽은 194개 PR 경로와 exact stem 직접 일치 0이지만 #956 제외·기존 감사/plan 확인 전이므로 **예비 후보**.

## 원격 영속 검증란

- 새 Draft PR 번호/헤드 SHA: 생성 뒤 기입 대상(이 문서는 생성 전 작성).
- 신규 감사서 3개 원격 readback **3/3 정확 문자열 일치**와 SHA: 생성 뒤 검증 대상.
- 원격 main head와 본 두 JS blob SHA 재확인: Draft 생성 뒤 검증 대상.
- 정상 병합: **NOT_RUN / DRAFT 유지**.
