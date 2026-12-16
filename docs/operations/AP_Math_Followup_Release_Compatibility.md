# AP Math 5~13번: 오답 복습 #4892를 포함한 main과의 호환성

2026-12-16 11:10 한국 시간에 별도 오답 복습 PR #4892가 main `49ce92e8aa41c829eadbcc4bfb6611dfb3014774`에 병합됐다. 이 main과 확인했던 #4892 `4c47a403`의 Git 트리가 동일하다(`7676032b717e72fab3b905bc940945aee3efc3da`). 따라서 기존 복습 코드와 학교별 기출의 선택 범위 보존을 승계하며, 오답 복습을 새로 구현하거나 별도 PR 브랜치를 수정하지 않는다.

포털 4파일에 공식 `verifyVersion`을 적용한 결과 main은 **2026.12.16.1**, 후속 통합 후보는 **2026.12.16.2**다. Git 기준이며 운영 반영 증거가 아니다. 이 작업은 원격 브랜치 인계까지다. 5~13번의 main 병합·운영 배포, D1 변경, 비밀값 등록, 실제 학생 출제 또는 외부 발송은 하지 않았다.

## 후속 후보에 유지할 내용

공통 기준 `dafa609c`, #4892 `4c47a403`, 5~13번 `aee8f05de7`의 두 통합 순서를 비교했다. 아래 **5파일**의 충돌을 한쪽 파일로 덮어쓰지 않고 조정한 통합안을 검증했다. 이후 main이 바뀌면 다시 대조한다.

1. `apmath/student/index.html`: 공통 기준과 양쪽의 포털 버전 문자열만 임시로 같은 값으로 맞춘 뒤 3방향 결합한다. 신고 CSS와 지연 로드되는 `./question-quality.js`, 복습의 `self-study-type.js → self-study-recommend.js → wrong-review-record.js → wrong-review.js` 순서, 두 기능의 본문 처리를 모두 유지한다. 그림 확대처럼 독립 버전인 주소는 그대로 둔다.
2. `apmath/student/sw.js`, `manifest.json`, `student-version.json`: 신고 JS·CSS를 앱 셸에 남기고 두 기능을 안내한다. HTML의 `STUDENT_APP_VERSION`·포털 형식 `?v=`, SW의 `STUDENT_SW_VERSION`, 두 JSON의 버전을 맞춘다. 이번 후보는 `.1 → .2`다. **이미 .2를 내보냈다면 재사용하지 않는다.** 예: 같은 날에는 `node tools/bump-student-portal-version.mjs 2026.12.16.3 --write`. 실제 공개 버전보다 높아야 한다.
3. `tests/student-portal-accessibility-worker.cjs`: `createLocalStudentWorker(root, { questionReportSecret, outboundService } = {})`. `cf: false`, 명시한 모의 통신만 허용하고 기본 403, 테스트 시크릿은 주입한 경우에만 바인딩한다.

## 출시 전 구분할 검사

- 양방향 임시 조합에서 충돌 조정 뒤 공통 12파일의 바이트가 일치했다. .2와 그다음 .3 모의 버전 각각에서 JS 문법, 두 기능의 로더·공개 검사 자산, 포털 4파일 버전, SQLite 메모리 DB에서 신규 스키마의 DDL과 두 추가 마이그레이션의 순서를 확인했다. 이는 실제 공개 응답이나 통합판의 실사용 검증이 아니다.
- 먼저 기존 출제 수명주기(특히 `class_exam_assignments.cancelled_at`, `20261002_archive2_paper_lifecycle_foundation.sql`)와 현재 채점 뷰를 확인한다. 기본 `schema.sql`만으로 모든 선행 이력이 적용됐다고 가정하거나 이미 적용한 ALTER를 재실행하지 않는다.
- 이번 변경으로 추가되는 신고 기능은 [신고 운영 요건](../architecture/question-quality-reports-v1.md)에 따른 별도 `20261216_question_quality_reports.sql`과 `QUESTION_REPORT_SECRET`이 필요하다. 별도 #4892의 `20261216_student_wrong_review_events.sql`은 이번에 새로 필요한 마이그레이션이 아니다. main 병합만으로 운영 D1에서의 적용 여부를 단정하지 않는다. 기존 저널이 없거나 읽히지 않으면 새 유사 첫 시도·반복 오답은 미확인으로 두고 0건이나 오답으로 처리하지 않는다. 유사 제작 공급 색인은 새 공개 자료 판본을 만들어야 바뀐다. 운영 DB로 시험하지 않는다.
- `tools/ci/student-portal-public-release.mjs`의 양쪽 자산 목록 합집합, 시험지 선택 학년·UID 유지, 미제출 보호, 담당 반 권한, 신고 중복·복습 기록 분리 및 상담 지표를 재확인한다. 격리 환경에서 `NODE_ENV=test node --test --test-concurrency=1 tests/apms-worker-deploy.test.mjs tests/question-quality.test.cjs tests/student-wrong-review-worker.test.mjs`, `node tools/check-archive2-runtime.cjs`와 실제 Chrome의 PC·태블릿·모바일 흐름을 확인한다.
- Archive 작업실과 APMS 교사 HTML의 캐시 키는 Pages가 파일 내용 해시로 갱신한다. 소스 버전을 수동 변경하지 않는다. 반대로 학생 HTML은 Git 바이트와 대조하므로 위 버전 조정이 필요하다. 회차 계약 `archive/archive2-series.js`는 브라우저와 Worker 공용이므로 APMS 배포 감지 목록과 Pages 대기 목록 양쪽에 둔다.
