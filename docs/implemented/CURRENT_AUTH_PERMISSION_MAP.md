# CURRENT_AUTH_PERMISSION_MAP

## 1. 교사/admin 인증

- `core.js`는 `APMATH_SESSION`을 localStorage에 저장한다.
- session token이 있으면 Bearer 인증을 사용한다.
- raw password 계열은 `sanitizeSessionForStorage`에서 제거한다.
- Worker `verifyAuth`는 Bearer token과 Basic Auth fallback을 처리한다.
- `teacher_sessions`는 token, teacher_id, expires_at, revoked_at, last_used_at을 가진다.

## 2. 권한/scope

- admin은 initial-data에서 전체 students/classes 등을 조회한다.
- teacher는 `teacher_classes`로 classIds를 얻고, 해당 class의 students로 scope를 제한한다.
- `canAccessStudent`, `canAccessClass`, `getAllowedClassIds` helper가 존재한다.
- 학생 삭제 기록의 조회와 복구에는 관리자 역할 외에 계정별 `apms.student_records.restore` 승인이 필요하다. Worker는 목록과 복구 요청에서 각각 인증과 승인을 확인한다.
- timetable 일부 전체 데이터는 teacher scope와 별도로 전용 배열로 내려간다. 이 경로는 회귀 위험이 높다.
- 시간표 개편안 관리 권한은 원장과 교사에게 역할로 부여한다. 전체 반 편집, 명단 갱신, 적용 예약·취소·즉시 적용에 사용한다. 배정 목록의 학생 연락처·PIN은 원장 계정으로 조회한다.

- APMS 교사는 교사 역할을 유지한다. APMS의 `apms.all_master` 권한을 가진 계정은 교사 사이드바의 마지막 메뉴인 **운영 대시보드**를 별도 탭에 열 수 있다. 운영 탭의 APMS 요청은 서버가 Bearer 세션과 권한을 확인한 뒤 운영 범위로 처리한다.
- 학생 기록 복구는 운영 화면에서 `apms.student_records.restore` 권한이 있는 계정이 사용한다.

## 3. 학생 인증

- 학생 포털은 PIN 로그인 후 `student_token`을 사용한다.
- planner는 `PLANNER_SID`, `PLANNER_PIN`, `planner_auth_{sid}`, `planner_pin_{sid}` 흐름이 있다.
- homework photo와 material OMR은 학생 token/PIN 기반 확인이 섞여 있다.

## 4. 감사/개인정보

- `staff_permissions`, `audit_logs`, `privacy_access_logs` table이 있다.
- `foundation-logs` route가 존재한다.
- UI 노출은 원장/admin 승인 전 숨김으로 취급한다.

초등부 전체 운영은 박준성 교사의 운영 대시보드에서도 가능하다. 인증된 `t01` 계정의 `apmath` 지점 `apms.all_master` 권한을 사용하며, 교사 탭과 비인가 계정의 담당 범위는 유지한다. [운영 반영 확인](../guides/timetable/APMS_ELEMENTARY.md)
