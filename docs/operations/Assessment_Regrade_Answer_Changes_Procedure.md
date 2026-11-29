# 평가 팩 정답 변경 재채점 절차 (2026-11-29)

#3625에서 평가 팩 정답 133개(44팩)가 원본 시험지에 맞춰 바뀌었다. 이 절차는 기존 학생 결과에 미치는 영향을 미리 확인하기 위한 것이다. 운영 적용 범위와 방법은 결과를 검토한 뒤 별도로 결정한다.

## 1. 결론: 학생이 고른 답은 서버에 없다

- 제출은 "틀린 번호 목록"만 보낸다. 학생 OMR(`apmath/student/index.html` 2530~2533 틀린 번호 켜고 끄기, 2600 제출)과 선생님 입력(`routes/exams.js` 3115)은 `wrong_ids`만 서버에 보낸다. 고른 보기 번호는 보내지 않는다.
- 서버는 받은 시점에 한 번만 점수를 낸다. `routes/student-portal.js` 827~828행: `score = round((문항수 - 오답수) / 문항수 * 100)`. 정답 키를 서버가 갖고 비교하지 않는다. 다시 계산하는 API도 없다.
- `assessment_result_items.student_answer`·`correct_answer`·`score` 칸은 있지만(`schema.sql` 122~124) 저장할 때 항상 NULL이다(`helpers/assessment-result-items.js` 435~438).
- 발문과 보기가 같다고 표시된 정답 변경(`stemChoicesUnchanged=Y`)에 한해 다음처럼 판정한다.
  - 옛 기준 **정답**으로 표시된 문항: 학생 답 = 옛 정답이었다는 뜻이므로 새 기준으로는 **오답**(`inferred_wrong`). 단, 학생·선생님이 표시를 정확히 했다는 전제다.
  - 옛 기준 **오답**: 새 정답을 골랐는지 알 수 없다(`needs_paper`). 시험지·OMR 종이를 보고 사람이 정해야 한다. 도구는 이 행을 바꾸지 않고 목록으로만 낸다.
  - 나중에 `student_answer`가 채워진 행이 있으면 새 정답과 직접 비교한다(`regraded`).
  - 발문이나 보기의 동일성이 확인되지 않았거나, 저장된 답과 기존 정오가 모순되면 `needs_review`로 보낸다.

## 2. 저장 구조 (재채점에 쓰는 것)

| 테이블 | 칼럼 | 뜻 |
| --- | --- | --- |
| `exam_sessions` | `id`, `student_id`, `score`, `question_count`, `assignment_id`, `pack_id`(있을 때), `archive_file` | 시험 1회 결과, 점수는 정수 백분율 |
| `wrong_answers` | `session_id`, `question_id`(=문항 순서 번호 문자열), `student_id` | 오답 1개당 1행. 학생 화면 오답·리포트 오답 수의 원천 |
| `assessment_result_items` | `session_id`, `order_no`, `pack_id`, `is_correct`, `result_status`, 단원·유형·난이도 스냅샷 | 문항별 정오. 단원·유형 분석 리포트가 읽음 |
| `class_exam_assignments` | `id`, `pack_id` | 배정과 팩 연결 |

정답 변경 목록의 `packId`+`no`를 결과 행의 `pack_id`+`order_no`와 맞춘다. 팩의 `no`가 배정 순서(`order_no`)와 같다는 전제이며, 적용 전 표본 1~2팩으로 확인한다(NOT_RUN).

## 3. 순서

1. **읽기 전용 SELECT** (운영 D1, 원장 또는 권한자가 실행). 팩 목록은 `answer-changes.tsv`의 `packId` 44개다. 영향받는 세션을 먼저 찾고, 점수 검산에 필요한 전체 문항을 내보낸다.
   ```sql
   SELECT DISTINCT i.session_id
   FROM assessment_result_items i
   LEFT JOIN class_exam_assignments a ON a.id = i.assignment_id
   WHERE COALESCE(i.pack_id, a.pack_id) IN ('<packId>', ...);

   SELECT i.session_id, i.order_no, COALESCE(i.pack_id, a.pack_id) AS pack_id, i.student_id,
          i.is_correct, i.result_status, i.student_answer
   FROM assessment_result_items i
   LEFT JOIN class_exam_assignments a ON a.id = i.assignment_id
   WHERE i.session_id IN ('<sessionId>', ...);

   SELECT s.id, s.question_count, s.score FROM exam_sessions s
   WHERE s.id IN ('<sessionId>', ...);
   ```
   `assessment_result_items`가 없는 옛 결과는 이 조회의 탐지 범위 밖이다. 배정 및 기존 제출 자료와 대조해 별도로 집계한다.
2. **미리 보기**: `node tools/assessment-regrade-preview.cjs --changes answer-changes.tsv --items items.json --sessions sessions.json --out preview.json`. 학생 ID가 포함된 입력과 결과는 접근이 제한된 업무 저장소에 보관한다.
3. **원장 확인**: `sessionChanges`에서 `projected`인 세션만 새 점수를 표시한다. 문항 번호 1부터 마지막 번호까지 중복 없이 채점 결과가 있고, 계산한 옛 점수가 저장 점수와 일치하며, 변경된 문항 중 확인 대기 건이 없는 경우다. `needs_review` 세션에는 새 점수 대신 확인 사유를 넣는다. `items`에서 발문·보기 및 기록을 대조할 항목과 종이 확인 대상(`needs_paper`)을 찾는다.

## 4. 학생·학부모에게 달라지는 것

- 학생 포털 시험 점수와 오답 번호(`exam_sessions.score`, `wrong_answers`), 오답 클리닉 대상.
- 선생님 리포트·학부모 리포트의 점수, 오답 수, 단원·유형별 정답률(`assessment_result_items`).
- 이미 내려받거나 인쇄한 리포트 PDF·공유 링크 화면은 다시 만들지 않으면 옛 값 그대로다.
- `inferred_wrong`는 점수를 내리는 쪽이다. 학생·학부모 안내를 원장이 정한다.

## 5. 서버가 다시 채점하려면 (설계만, 이번에 고치지 않음)

Worker는 병합 즉시 운영에 배포되므로 고치지 않았다. 앞으로 같은 일을 정확히 하려면 제출 때 학생이 고른 답을 `student_answer`에 저장하고(OMR이 보기 선택 방식이어야 함), 관리자 전용 `POST /api/assessment/regrade`(세션·팩 지정 → 서버 정답으로 재판정 → 미리 보기 응답, `apply=true`일 때만 쓰기)를 둔다.
