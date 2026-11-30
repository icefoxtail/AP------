/* 클리닉 란(아카이브) 순수 계산. 화면 파일(archive2-clinic.js)이 부르고, Node 테스트가 그대로 검사한다.
   서버(wrong-clinics/class-status)의 출제 묶음을 학생별·출제별로 다시 묶고, APMS 학생 상세와 같은 "1달" 규칙으로 거른다. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Archive2ClinicModel = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const text = (value) => String(value ?? "").trim();
  const collator = typeof Intl !== "undefined" ? new Intl.Collator("ko") : null;
  const byName = (a, b) => (collator ? collator.compare(a, b) : a < b ? -1 : a > b ? 1 : 0);

  // 'YYYY-MM-DD'만 인정한다(달력에 없는 날은 빈 값). apmath/js/student.js apmsWrongClinicIssueDate와 같은 규칙.
  function issueDate(createdAt) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(text(createdAt));
    if (!m) return "";
    const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > new Date(Date.UTC(y, mo, 0)).getUTCDate()) return "";
    return `${m[1]}-${m[2]}-${m[3]}`;
  }

  // 오늘에서 달력 한 달 전. 전달에 같은 날이 없으면 전달 말일(3-31 -> 2-28/29). apmsWrongClinicMonthAgo와 같다.
  function monthAgo(today) {
    const base = issueDate(today);
    if (!base) return "";
    let y = Number(base.slice(0, 4)), mo = Number(base.slice(5, 7)) - 1;
    const d = Number(base.slice(8, 10));
    if (mo < 1) { mo = 12; y -= 1; }
    const day = Math.min(d, new Date(Date.UTC(y, mo, 0)).getUTCDate());
    return `${String(y).padStart(4, "0")}-${String(mo).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  // 출제 뒤 한 달이 지났으면 true(정확히 한 달 전 날짜는 아직 보인다). 날짜가 없거나 깨진 행은 숨기지 않는다.
  function isOld(createdAt, today) {
    const issued = issueDate(createdAt), cutoff = monthAgo(today);
    return Boolean(issued && cutoff && issued < cutoff);
  }

  function todayKst(now = new Date()) {
    try { return now.toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" }); }
    catch { return now.toISOString().slice(0, 10); }
  }

  const SCOPE_LABELS = { class: "반 공통 오답", grade: "학년 공통 오답", type: "유형 공통 오답" };
  const scopeLabel = (mode) => SCOPE_LABELS[text(mode)] || "개인 오답";

  // class-status 응답(clinics[])을 학생 한 명의 출제 한 건씩(packet 단위) 줄로 편다.
  function flatten(clinics) {
    const rows = [];
    for (const clinic of Array.isArray(clinics) ? clinics : []) {
      const setId = text(clinic?.set_id);
      if (!setId) continue;
      const createdAt = text(clinic.created_at);
      for (const packet of Array.isArray(clinic.student_packets) ? clinic.student_packets : []) {
        const submitted = packet?.is_submitted === 1 || packet?.is_submitted === "1" || packet?.is_submitted === true;
        const wrong = Number(packet?.review_wrong_count);
        rows.push({
          packetId: text(packet?.packet_id),
          packetKey: text(packet?.packet_key),
          setKey: text(clinic.public_set_key),
          setId,
          title: text(clinic.title) || "오답 클리닉",
          mode: text(clinic.mode) || "student",
          createdAt,
          date: issueDate(createdAt),
          studentId: text(packet?.student_id),
          studentName: text(packet?.student_name) || "이름 없음",
          itemCount: Number(packet?.item_count) || 0,
          submitted,
          submittedAt: text(packet?.submitted_at),
          wrongCount: Number.isFinite(wrong) && wrong > 0 ? wrong : 0,
        });
      }
    }
    return rows;
  }

  // 기본은 최근 1달만. showOld면 전부. oldCount는 1달이 지나 숨긴 건수(보기를 누르기 전·후 모두 같은 값).
  function filterByPeriod(rows, { showOld = false, today } = {}) {
    const all = Array.isArray(rows) ? rows : [];
    const oldCount = all.filter((row) => isOld(row.createdAt, today)).length;
    return { rows: showOld ? all : all.filter((row) => !isOld(row.createdAt, today)), oldCount };
  }

  const newestFirst = (a, b) => text(b.createdAt).localeCompare(text(a.createdAt)) || a.title.localeCompare(b.title, "ko");

  // 반 학생 목록: 이름 · 가장 최근 출제일 · 안 푼 것 · 오답 체크. roster에 없는 학생(퇴원 등)도 출제가 있으면 뒤에 붙는다.
  function summarizeStudents(roster, rows) {
    const byStudent = new Map();
    for (const row of rows || []) {
      if (!row.studentId) continue;
      if (!byStudent.has(row.studentId)) byStudent.set(row.studentId, []);
      byStudent.get(row.studentId).push(row);
    }
    const people = [];
    const seen = new Set();
    for (const student of Array.isArray(roster) ? roster : []) {
      const id = text(student?.id);
      if (!id || seen.has(id)) continue;
      seen.add(id);
      people.push({ id, name: text(student.name) || "이름 없음", rosterMember: true });
    }
    for (const [id, list] of byStudent) {
      if (seen.has(id)) continue;
      seen.add(id);
      people.push({ id, name: list[0].studentName, rosterMember: false });
    }
    return people.map((person) => {
      const list = byStudent.get(person.id) || [];
      const dates = list.map((row) => row.date).filter(Boolean).sort();
      return {
        id: person.id,
        name: person.name,
        rosterMember: person.rosterMember,
        total: list.length,
        lastDate: dates.length ? dates[dates.length - 1] : "",
        pending: list.filter((row) => !row.submitted).length,
        wrong: list.reduce((sum, row) => sum + row.wrongCount, 0),
      };
    }).sort((a, b) => (a.rosterMember === b.rosterMember ? 0 : a.rosterMember ? -1 : 1) || byName(a.name, b.name));
  }

  // 학생 한 명의 목록(최근 출제가 위). filter: all | pending | submitted
  function studentRows(rows, studentId, filter = "all") {
    return (rows || [])
      .filter((row) => row.studentId === text(studentId))
      .filter((row) => filter === "pending" ? !row.submitted : filter === "submitted" ? row.submitted : true)
      .sort(newestFirst);
  }

  // 출제별: 출제 한 번(set)이 한 줄. 반 전체에 낸 것과 개인에게 낸 것이 한 목록에 날짜 내림차순.
  function groupBySet(rows) {
    const sets = new Map();
    for (const row of rows || []) {
      if (!sets.has(row.setId)) {
        sets.set(row.setId, {
          setId: row.setId, setKey: row.setKey, title: row.title, mode: row.mode, createdAt: row.createdAt, date: row.date,
          targetCount: 0, submittedCount: 0, students: [],
        });
      }
      const set = sets.get(row.setId);
      set.targetCount += 1;
      if (row.submitted) set.submittedCount += 1;
      set.students.push(row);
    }
    for (const set of sets.values()) set.students.sort((a, b) => byName(a.studentName, b.studentName));
    return [...sets.values()].sort(newestFirst);
  }

  const packetUrl = (key, mode, base = "../apmath/") =>
    `${base}wrong_print_engine.html?packet=${encodeURIComponent(text(key))}&mode=${["exam", "ans", "sol"].includes(mode) ? mode : "exam"}`;

  function commonPrintUrl(set, mode = "exam", base = "../apmath/") {
    if (set?.mode !== "class" || !text(set.setKey)) return "";
    const outputMode = ["exam", "ans", "sol"].includes(mode) ? mode : "exam";
    return `${base}wrong_print_engine.html?set=${encodeURIComponent(text(set.setKey))}&mode=${outputMode}&commonCopy=1`;
  }

  // APMS 출력 센터를 그 반(과 학생)으로 여는 주소. APMS가 #clinic=<반>&student=<학생>을 읽는다.
  function newClinicUrl(classId, studentId, base = "../apmath/") {
    const cls = text(classId);
    if (!cls) return base;
    return `${base}#clinic=${encodeURIComponent(cls)}${text(studentId) ? `&student=${encodeURIComponent(text(studentId))}` : ""}`;
  }

  // 오류를 "없어요"와 구분되는 세 종류로 나눈다: login(로그인 필요) · forbidden(권한 없음) · failed(통신 실패 등)
  function errorKind(error) {
    const status = Number(error?.status) || 0;
    if (status === 401 || error?.requestNotSent) return "login";
    if (status === 403) return "forbidden";
    return "failed";
  }

  // ---- 출제 단계(아카이브 안에서 출제) ----
  // 출제 계산(오답 모으기·payload·요청 본문)은 shared/clinic/clinic-issue-core.js(ClinicIssueCore) 한 벌이다.
  // 아래 함수는 서버 응답을 그 모듈이 읽는 db 모양으로 옮기고, 모듈 결과를 화면용 요약으로 줄이기만 한다(본문을 다시 만들지 않는다).

  // exam-sessions/by-class 응답(+ qr-classes 반 목록)을 ClinicIssueCore ctx.db로 옮긴다.
  // 응답의 students는 서버가 그 반 재원생만 준다. APMS처럼 전체 db가 없으므로 class_students를 그 명단으로 만든다.
  function buildIssueDb({ classId, classes, byClass } = {}) {
    const res = byClass || {};
    const arr = (value) => (Array.isArray(value) ? value : []);
    const cls = text(classId);
    const students = arr(res.students).filter((row) => text(row?.id))
      .map((row) => ({ ...row, id: text(row.id), status: text(row.status) || "재원" }));
    const sessionIds = new Set(arr(res.sessions).map((row) => text(row?.id)).filter(Boolean));
    return {
      classes: arr(classes).map((row) => ({ ...row, id: text(row?.id) })),
      students,
      class_students: students.map((row) => ({ class_id: cls, student_id: row.id })),
      exam_sessions: arr(res.sessions),
      // 서버는 반 학생의 오답 전부를 준다. APMS(clinicPrintRefreshClassAssignments)처럼 받은 응시의 오답만 남긴다.
      wrong_answers: arr(res.wrong_answers).filter((row) => sessionIds.has(text(row?.session_id))),
      exam_blueprints: arr(res.blueprints),
      class_exam_assignments: arr(res.assignments),
      class_exam_assignment_exclusions: arr(res.exclusions),
      assessment_result_items: arr(res.result_items),
      class_exam_assignment_questions: arr(res.assignment_questions),
    };
  }

  // 출제 시험 목록 기간(원장 결정 2026-11-29): 기본 최근 1달, "더 보기"는 1달 반(45일)까지만. 그보다 오래된 시험은 보이지 않는다.
  const MORE_DAYS = 45;
  function daysAgo(today, days) {
    const base = issueDate(today);
    if (!base) return "";
    const date = new Date(`${base}T00:00:00Z`);
    date.setUTCDate(date.getUTCDate() - days);
    return date.toISOString().slice(0, 10);
  }
  // 출제 시험 목록 창 { from, to }. more면 45일 전부터, 아니면 달력 한 달 전부터(오늘 포함).
  function examWindow(today, more = false) {
    const to = issueDate(today);
    return { from: more ? daysAgo(to, MORE_DAYS) : monthAgo(to), to };
  }
  // rows: 지금 보이는 시험. moreCount: "더 보기"를 누르면 더 보이는(1달~45일) 시험 수. 45일보다 오래된 시험은 어느 쪽에도 없다.
  // 날짜가 없는 시험은 숨기지 않는다.
  function resolveIssuePrefill(groups, { sessions = [], examKeys = [], assignmentIds = [] } = {}) {
    // The returned session decides the group. Parallel assignments can share a
    // legacy group even when their display titles produce different fallback keys.
    // This narrow path supports one result entry; ambiguous multi-entry requests fail closed.
    if (assignmentIds.length) {
      const rejected = { examKeys: [], missing: 1, assignmentIdsByExamKey: {}, scopeError: true };
      if (sessions.length !== 1 || assignmentIds.length !== 1 || examKeys.length > 1) return rejected;
      const sessionId = text(sessions[0]), assignmentId = text(assignmentIds[0]);
      if (!sessionId || !assignmentId) return rejected;
      const group = groups.find((row) => row.sessions.some((session) =>
        text(session.id) === sessionId && text(session.assignment_id) === assignmentId));
      if (!group?.printable) return rejected;
      return { examKeys: [group.examKey], missing: 0, assignmentIdsByExamKey: { [group.examKey]: assignmentId } };
    }
    const matched = new Set();
    let missing = 0;
    for (let i = 0; i < Math.max(sessions.length, examKeys.length); i++) {
      const sessionId = text(sessions[i]);
      const group = (sessionId && groups.find((row) => row.sessions.some((session) => text(session.id) === sessionId)))
        || groups.find((row) => row.examKey === examKeys[i]);
      if (group?.printable) matched.add(group.examKey); else missing++;
    }
    return { examKeys: [...matched], missing };
  }

  function recentExams(groups, { today, showMore = false } = {}) {
    const all = Array.isArray(groups) ? groups : [];
    const month = examWindow(today, false).from, more = examWindow(today, true).from;
    const dated = (group) => issueDate(group?.examDate);
    const inMonth = (group) => !dated(group) || !month || dated(group) >= month;
    const inMore = (group) => !dated(group) || !more || dated(group) >= more;
    const moreCount = all.filter((group) => inMore(group) && !inMonth(group)).length;
    return { rows: all.filter(showMore ? inMore : inMonth), moreCount };
  }

  // ---- 학년 공통 ----
  // exam-sessions/by-grade?class=&grade=&from=&to= 주소. APMS clinicPrintRefreshGradeClinicData와 같은 인자, 기간은 출제 시험 목록 창.
  function gradeRoute(classId, grade, { from, to } = {}) {
    const params = new URLSearchParams({ class: text(classId), grade: text(grade), from: text(from), to: text(to) });
    return `/exam-sessions/by-grade?${params.toString()}`;
  }
  const GRADE_TABLES = ["classes", "class_students", "students", "assignments", "sessions", "wrong_answers", "blueprints", "exclusions"];
  // by-grade 응답 -> ClinicIssueCore ctx.gradeData 한 칸. APMS처럼 표가 빠진 응답은 실패로 본다(던진다).
  function buildGradeData(res, { from, to } = {}) {
    if (!res || res.success !== true || res.error || !GRADE_TABLES.every((name) => Array.isArray(res[name]))) {
      throw Object.assign(new Error(text(res?.error || res?.message) || "학년 전체 조회 응답을 확인할 수 없습니다."), { badResponse: true });
    }
    return { ...res, result_items: Array.isArray(res.result_items) ? res.result_items : [],
      assignment_questions: Array.isArray(res.assignment_questions) ? res.assignment_questions : [], from, to, status: "ready" };
  }
  // 학년 자료의 반 목록을 db.classes에 합친다(APMS clinicPrintMergeDbRows('classes')와 같은 뜻: 같은 id는 서버 값이 이긴다).
  // 공용 모듈은 db.classes의 그 반 grade로 학년 반을 찾으므로, 서버가 정규화한 학년 이름을 그 반에 넣는다.
  function withGradeClasses(db, gradeData, classId) {
    if (gradeData?.status !== "ready") return db;
    const byId = new Map((db?.classes || []).map((row) => [text(row.id), row]));
    for (const row of gradeData.classes || []) if (text(row?.id)) byId.set(text(row.id), { ...byId.get(text(row.id)), ...row, id: text(row.id) });
    const own = byId.get(text(classId));
    if (own && text(gradeData.grade)) byId.set(text(classId), { ...own, grade: text(gradeData.grade) });
    return { ...db, classes: [...byId.values()] };
  }

  // 시험 한 줄에 쓰는 응시 학생 수(같은 학생이 두 번 응시해도 한 명)
  function examTakers(group) {
    return new Set((group?.sessions || []).map((s) => text(s?.student_id)).filter(Boolean)).size;
  }

  // "중2A 오답 클리닉 · 11/29"
  function defaultIssueTitle(className, today) {
    const date = issueDate(today);
    const md = date ? `${Number(date.slice(5, 7))}/${Number(date.slice(8, 10))}` : "";
    return `${text(className) || "반"} 오답 클리닉${md ? ` · ${md}` : ""}`;
  }

  // 고른 값 -> 출제 요약과 서버로 보낼 본문. core = ClinicIssueCore(화면은 window의 것을, 테스트는 require한 것을 넘긴다).
  // mode student: 고른 학생 중 고른 시험에 오답이 있는 학생만 받는다(오답 0인 학생은 빈 문제지가 생기지 않게 빼고 skipped로 알린다).
  // mode class : 반 전체 통계의 공통 오답을 고른 학생 모두가 같은 문항으로 받는다.
  // mode grade : 그 반 학년의 모든 반 응시를 모아 학년 공통 오답(중복 뺀 문항)을 고른 학생 모두가 받는다.
  //              ctx.gradeData에 그 반의 학년 자료(by-grade)가 ready여야 한다. 없거나 받는 중·실패면 낼 수 없다.
  function issuePlan(core, ctx, classId, { mode = "student", examKeys = [], studentIds = [], title = "", assignmentIdsByExamKey } = {}) {
    const issueMode = ["class", "grade"].includes(mode) ? mode : "student";
    const exams = (examKeys || []).map(String).filter(Boolean);
    const chosen = [...new Set((studentIds || []).map(text).filter(Boolean))];
    const base = { mode: issueMode, examCount: exams.length, chosenCount: chosen.length, recipients: [], skipped: [], itemCount: 0, perStudent: [], classCount: 0, payload: null, request: null };
    if (issueMode === "grade") {
      const status = ctx?.gradeData?.get?.(text(classId))?.status;
      if (status !== "ready") return { ...base, canIssue: false, reason: status === "loading" ? "grade-loading" : status === "error" ? "grade-error" : "grade-missing" };
      if (!text(core.getClassGrade(ctx, classId))) return { ...base, canIssue: false, reason: "no-grade" };
    }
    if (!exams.length) return { ...base, canIssue: false, reason: "no-exam" };
    if (!chosen.length) return { ...base, canIssue: false, reason: "no-student" };
    const payload = core.buildPayload(ctx, classId, {
      mode: issueMode, selectedExamKeys: exams, selectedStudentIds: chosen, assignmentIdsByExamKey,
      headerOptions: text(title) ? { title: text(title) } : null,
    });
    const pool = issueMode === "grade" ? core.getGradeStudents(ctx, classId) : core.getClassStudents(ctx, classId);
    const names = new Map(pool.map((s) => [text(s.id), text(s.name) || "이름 없음"]));
    const classOf = new Map(pool.map((s) => [text(s.id), text(s.classId || classId)]));
    let recipients, perStudent, itemCount;
    if (issueMode === "grade") {
      itemCount = (payload.gradeWrongItems || []).length;
      recipients = itemCount ? chosen.filter((id) => names.has(id)) : [];
      perStudent = recipients.map((id) => ({ id, name: names.get(id), count: itemCount }));
    } else if (issueMode === "student") {
      const counts = new Map((payload.students || []).map((row) => [text(row.studentId), (row.wrongItems || []).length]));
      recipients = chosen.filter((id) => (counts.get(id) || 0) > 0);
      perStudent = recipients.map((id) => ({ id, name: names.get(id) || "이름 없음", count: counts.get(id) }));
      itemCount = perStudent.reduce((sum, row) => sum + row.count, 0);
    } else {
      itemCount = (payload.classWrongItems || []).length;
      recipients = itemCount ? chosen.filter((id) => names.has(id)) : [];
      perStudent = recipients.map((id) => ({ id, name: names.get(id), count: itemCount }));
    }
    const skipped = chosen.filter((id) => !recipients.includes(id)).map((id) => ({ id, name: names.get(id) || "이름 없음" }));
    const request = recipients.length ? core.buildWrongClinicRequest(ctx, classId, payload, recipients) : null;
    const reason = !itemCount ? "no-wrong" : !recipients.length ? "no-recipient" : "";
    const classCount = new Set(recipients.map((id) => classOf.get(id) || text(classId))).size;
    return { ...base, recipients, skipped, itemCount, perStudent, classCount, payload, request, canIssue: !reason, reason };
  }

  // 원본 확인이 끝난 학생별 유사 문항을 payload에 붙이고 화면 합계·서버 요청을 같은 payload에서 갱신한다.
  function appendIssueRecommendations(core, ctx, classId, plan, recommendation) {
    if (!plan?.canIssue || plan.mode !== "student" || !recommendation || recommendation.status !== "ready") return { addedCount: 0, addedByStudent: {} };
    const wrongCounts = new Map(plan.perStudent.map((row) => [row.id, row.count]));
    const added = core.appendRecommendationItems(
      { getArchiveDisplayTitle: (file) => String(file || "").split("/").pop() || "Archive 2.0 문항" },
      plan.payload,
      (studentId) => recommendation.itemsByStudent?.[studentId] || [],
      (studentId, candidate) => recommendation.verifiedByKey?.[JSON.stringify([String(studentId || ""), String(candidate?.sourceQuestionUid || "")])] || null,
    );
    plan.perStudent = plan.perStudent.map((row) => ({
      ...row,
      wrongCount: wrongCounts.get(row.id) || 0,
      similarCount: added.addedByStudent[row.id] || 0,
      count: (wrongCounts.get(row.id) || 0) + (added.addedByStudent[row.id] || 0),
    }));
    plan.itemCount = plan.perStudent.reduce((sum, row) => sum + row.count, 0);
    if (added.addedCount) plan.request = core.buildWrongClinicRequest(ctx, classId, plan.payload, plan.recipients);
    return added;
  }

  // 학년 공통 요약 줄: 받는 학생을 반별로 센다 [{ classId, className, count }] (반 이름 순)
  function gradeRecipientsByClass(core, ctx, classId, recipients) {
    const want = new Set((recipients || []).map(text));
    const byClass = new Map();
    for (const s of core.getGradeStudents(ctx, classId)) {
      if (!want.has(text(s.id))) continue;
      const key = text(s.classId);
      if (!byClass.has(key)) byClass.set(key, { classId: key, className: text(s.className) || "반", count: 0 });
      byClass.get(key).count += 1;
    }
    return [...byClass.values()].sort((a, b) => byName(a.className, b.className));
  }

  // 미리보기는 학생 한 명 것만 보낸다(학생별이면 그 학생 문항, 반 공통이면 공통 문항 그대로).
  function previewPayload(plan, studentId) {
    const payload = plan?.payload;
    if (!payload) return null;
    if (plan.mode !== "student") return payload;
    const id = text(studentId) || plan.recipients[0] || "";
    return { ...payload, students: (payload.students || []).filter((row) => text(row.studentId) === id) };
  }

  const ISSUE_REASONS = {
    "no-exam": "오답을 모을 시험을 고르세요.",
    "no-student": "받을 학생을 고르세요.",
    "no-wrong": "고른 시험에서 고른 학생들의 오답이 없습니다. 다른 시험이나 학생을 골라 보세요.",
    "no-recipient": "받을 학생 중 이 반(학년) 명단에 있는 학생이 없습니다.",
    "grade-loading": "학년 자료를 받는 중입니다. 잠시만 기다려 주세요.",
    "grade-error": "학년 자료를 받지 못해 학년 공통으로 낼 수 없습니다. 다시 시도해 주세요.",
    "grade-missing": "학년 자료를 아직 받지 않았습니다.",
    "no-grade": "이 반의 학년이 정해져 있지 않아 학년 공통으로 낼 수 없습니다. APMS 반 설정에서 학년을 넣어 주세요.",
  };
  const issueReasonText = (reason) => ISSUE_REASONS[reason] || "";

  // 출제(POST wrong-clinics) 실패 문구. 학생에게 가지 않았음을 분명히 하고, 고른 값은 화면이 그대로 둔다.
  function issueFailureText(error) {
    const kind = errorKind(error);
    if (kind === "login") return "로그인이 풀려 출제하지 못했습니다. 학생에게 가지 않았습니다. 다시 로그인한 뒤 출제해 주세요.";
    if (kind === "forbidden") return "이 반(또는 고른 학생)에게 출제할 권한이 없습니다. 학생에게 가지 않았습니다.";
    if (error?.timeout) return "응답이 늦어 출제됐는지 확인하지 못했습니다. 출제별 목록을 새로 고침해 확인한 뒤 다시 시도해 주세요.";
    const server = text(error?.data?.message || "");
    return `출제하지 못했습니다. 학생에게 가지 않았습니다.${server && server !== "Forbidden" ? ` (${server})` : ""} 잠시 뒤 다시 시도해 주세요.`;
  }

  return {
    issueDate, monthAgo, isOld, todayKst, scopeLabel, flatten, filterByPeriod,
    summarizeStudents, studentRows, groupBySet, packetUrl, commonPrintUrl, newClinicUrl, errorKind,
    buildIssueDb, MORE_DAYS, daysAgo, examWindow, recentExams, resolveIssuePrefill, examTakers, defaultIssueTitle, issuePlan, appendIssueRecommendations,
    gradeRoute, buildGradeData, withGradeClasses, gradeRecipientsByClass, previewPayload, issueReasonText, issueFailureText,
  };
});
