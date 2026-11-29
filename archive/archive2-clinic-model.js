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
          setId: row.setId, title: row.title, mode: row.mode, createdAt: row.createdAt, date: row.date,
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

  return {
    issueDate, monthAgo, isOld, todayKst, scopeLabel, flatten, filterByPeriod,
    summarizeStudents, studentRows, groupBySet, packetUrl, newClinicUrl, errorKind,
  };
});
