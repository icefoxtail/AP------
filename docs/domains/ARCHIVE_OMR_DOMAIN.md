# ARCHIVE_OMR_DOMAIN

## A. 정책

- 학생 시험지 직접 열기 금지.
- 레거시 OMR은 제출을 한 번만 확정한다. 실점수 OMR은 채점 상태가 허용하는 1회 수정·철회 규칙을 따른다.
- `MIXED:{key}` 처리와 archive 원문/assets 태그 흐름을 보존한다.

## B. 현재 구현 구조

- frontend: `archive/engine.html`, `archive/mixed_engine.html`, `check/check.js`, `check/index.html`, `apmath/js/qr-omr.js`
- route: `routes/check-omr.js`, `routes/exams.js`
- DB: `exam_sessions`, `wrong_answers`, `exam_blueprints`, `class_exam_assignments`
- UI: check/QR/OMR, archive assignment, report archive details

## C. 데이터/API 흐름

Archive 엔진은 시험 배정과 blueprint API를 호출한다. 인쇄된 구 QR의 `check/` 주소는 학생포털의 OMR 목록으로 이동한다. 학생포털에서 제출하며 이전 응시·오답 기록은 같은 저장소에서 조회한다. 배정 ID가 없는 응시는 반·시험 정보로 배정을 하나로 특정할 수 있을 때만 연결한다. 여러 후보가 있으면 제출 상태 확인을 안내한다. 구 `check-pin`은 학생포털 로그인을 안내하고, `check-init` 조회는 담당반 권한이 있는 교직원에게만 제공한다.

리포트 통계에서는 `exam_sessions.archive_file`과 시험 연도를 같은 아카이브 시험지 cohort 식별의 최우선 기준으로 사용한다. `archive_file`이 없는 과거/수기 기록은 제목, 날짜, 문항 수 조합으로만 fallback하며, 제목만 같은 다른 날짜 시험은 섞지 않는다.

## D. 회귀 위험

- 제출 완료 후 수정 허용
- 학생에게 archive path 노출
- MIXED mapping 실패
- clinic print/wrong print 흐름 깨짐
- `archive_file` 누락 또는 불일치로 리포트 cohort가 반 기준 fallback에 머무는 위험

## E. 추가 계획

wrong answer print, clinic print, archive asset 처리, OMR 제출 잠금 정책을 별도 검수 문서로 보강한다.

## F. 작업 후 업데이트 규칙

OMR/archive 변경 시 `CURRENT_FRONTEND_MAP.md`, `CURRENT_API_FLOW_MAP.md`, `CURRENT_REGRESSION_RISK_MAP.md`, `ARCHIVE_OMR_NEXT_PLAN.md`, `CODEX_RESULT.md`를 업데이트한다.
