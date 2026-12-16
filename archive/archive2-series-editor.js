// Attach a versioned round plan to the existing teacher workspace. The active round is
// an ordinary editable paper; other rounds contain UID, row and pins, never source bodies.
(function () {
  "use strict";
  const WS = window.Archive2Workspace, A = WS.api;
  const S = window.Archive2Series, C = window.Archive2Core, G = window.Archive2GivenQuestions;
  const state = A.state;
  const { esc, button, options } = A;
  const fail = message => { throw new Error(message); };
  const tick = () => new Promise(resolve => setTimeout(resolve, 0));
  const owner = () => { const account = A.session(); return account?.id || account?.user?.id || ""; };
  const config = () => ({ rounds: 1, purpose: "", fresh: false, classId: "", studentId: "", classes: null, roster: [] });
  let inputs = config(), building = false;
  let historyInMemory = null;
  const currentHistory = () => historyInMemory && historyInMemory.account === owner() ? historyInMemory.result : null;
  const reset = () => { state.worksheetSeries = null; inputs = config(); historyInMemory = null; };
  const permitted = () => !state.receipts.length && !state.sealed && !state.assignBusy && !state.saveBusy &&
    state.saveResultState !== "RESULT_UNKNOWN" && !A.isAssessmentRecipeMode();
  const enabled = () => Boolean(state.worksheetSeries || inputs.purpose || inputs.rounds > 1 || inputs.classId || inputs.fresh);
  function fields() {
    if (!permitted() || state.derive || state.derivationSource) return "";
    const profile = S.PROFILES[inputs.purpose];
    const classes = inputs.classes?.map(c => ({ value: c.id, label: c.name })) || [];
    const roster = inputs.roster.map(c => ({ value: c.id, label: c.name }));
    const target = inputs.classes
      ? `<label>반<select id="series-class">${options(classes, inputs.classId, "대상 없음")}</select></label>
        ${inputs.classId ? `<label>학생<select id="series-student">${options(roster, inputs.studentId, "반 전체")}</select></label>` : ""}`
      : button("series-target", "반·학생 이력 적용", 'class="small"');
    return `<div class="cz-block series-fields" data-series-fields>
      <div class="inline"><label>구성 목적<select id="series-purpose">${options(Object.entries(S.PROFILES).map(([value, [label]]) => ({ value, label })), inputs.purpose, "기존 방식")}</select></label>
      <label>회차<select id="series-count">${options(Array.from({ length: 8 }, (_, i) => ({ value: i + 1, label: (i + 1) + "회" })), inputs.rounds, null)}</select></label></div>
      ${profile ? `<p class="muted">${esc(profile[2])} 난이도 1~5 목표 비율 ${profile[1].join(" : ")}</p>` : ""}
      <details ${inputs.classes || inputs.fresh ? "open" : ""}><summary>이전 출제 · ${inputs.fresh ? "새 문제만" : "반복 허용"}</summary>
        <div class="inline">${target}</div>
        <label class="check"><input type="checkbox" id="series-fresh" ${inputs.fresh ? "checked" : ""}>새 문제만</label>
        <p class="muted">반·학생을 고르면 담당 반에서 아직 내지 않은 문항을 먼저 쓰고, 풀이까지 확인된 문항은 뒤로 보냅니다. 새 문제만 고르면 그 대상에게 낸 문항과 이번 묶음에서 쓴 문항을 제외합니다. 인쇄만 한 내역은 알 수 없습니다.</p>
      </details></div>`;
  }
  function patchFields() {
    const node = document.querySelector("[data-series-fields]");
    if (node) node.outerHTML = fields();
  }
  async function loadTargets() {
    const target = inputs, account = owner();
    try {
      const data = await A.assignRequest("/qr-classes", { method: "GET", timeoutMs: 20000 });
      if (target !== inputs || account !== owner()) return;
      inputs.classes = G.classOptions(data.classes || data.data, state.filters.grade);
      patchFields();
      if (!inputs.classes.length) A.status("담당 반이 없습니다. 이력 없이도 만들 수 있습니다.");
    } catch { A.status("담당 반을 불러오지 못했습니다. 교사 로그인과 연결을 확인하세요.", true); }
  }
  async function change(el) {
    if (!permitted()) return;
    const target = inputs, account = owner();
    if (el.id === "series-purpose") inputs.purpose = el.value;
    if (el.id === "series-count") inputs.rounds = Number(el.value);
    if (el.id === "series-student") inputs.studentId = el.value;
    if (el.id === "series-fresh") inputs.fresh = el.checked;
    if (el.id === "series-class") {
      const id = el.value;
      inputs.classId = id; inputs.studentId = ""; inputs.roster = [];
      if (id) {
        patchFields();
        try {
          const data = await A.assignRequest("/class-exam-assignments/roster?class_id=" + encodeURIComponent(id), { method: "GET", timeoutMs: 20000 });
          if (target !== inputs || account !== owner() || id !== inputs.classId) return;
          inputs.roster = G.rosterOptions(data.students);
        } catch {
          if (target !== inputs || account !== owner() || id !== inputs.classId) return;
          inputs.classId = "";
          A.status("학생을 불러오지 못해 반 선택을 해제했습니다. 다시 선택하세요.", true);
        }
      }
    }
    if (!inputs.purpose && (inputs.rounds > 1 || inputs.classId || inputs.fresh)) inputs.purpose = "basic";
    patchFields();
    document.getElementById(el.id)?.focus({ preventScroll: true });
  }
  async function priorExposure(choice) {
    const target = choice.studentId ? { kind: "student", studentId: choice.studentId }
      : choice.classId ? { kind: "class", classId: choice.classId } : null;
    if (!target) {
      if (choice.fresh) fail("새 문제만 만들려면 이전 출제를 확인할 반이나 학생을 고르세요.");
      return null;
    }
    const found = await G.fetchGiven(A.assignRequest, target, { attempts: true });
    if (choice.fresh && (!found.ok || found.truncated || found.unresolved || !found.coverageChecked))
      fail("이전 출제를 모두 확인하지 못해 새 문제로 단정할 수 없습니다. 연결과 출제 기록을 확인하거나 반복 허용으로 바꿔 주세요.");
    return found;
  }
  function current() {
    const s = state.worksheetSeries;
    if (s) s.rounds[s.active] = S.pack(state.selected, state.pins);
    return s;
  }
  function requestFor(s, rows) {
    return {
      filters: { grade: s.grade, primaryPaths: [...new Set(rows.flatMap(row => row.paths))],
        scopeQuestionUids: [...new Set(rows.flatMap(row => row.scopeQuestionUids))] },
      rows, useMode: A.workspaceUseMode(), canonicalAuthority: state.catalog?.canonicalAuthority,
      projectionPolicy: state.catalog?.projectionPolicy, seed: state.seed, pins: [],
    };
  }
  function previewRound(index) {
    const s = state.worksheetSeries, round = s.rounds[index];
    if (!round) fail("해당 회차가 없습니다.");
    const selected = S.recordsFor(round, state.byUid), rows = S.rowsFor(s, state.byUid, round);
    s.active = index;
    Object.assign(state, {
      round: index + 1, selected, rows, pins: [...round.pins], prepared: [], previewIndex: 0, undo: [],
      composeShortage: s.plans.map(p => ({
        label: p.label, difficultyBuckets: p.difficultyBuckets, requested: p.count,
        got: round.rowIds.filter(id => id === p.id).length,
      })).filter(row => row.got < row.requested),
    });
  }
  function shortNotice(s) {
    const requested = s.plans.reduce((n, p) => n + p.count, 0);
    return s.rounds.filter(r => r.uids.length < requested).length;
  }
  function balanceMarkup() {
    const s = state.worksheetSeries;
    const planned = s.plans.reduce((n, p) => n + p.count, 0);
    // The selector rounds each row separately. Compare the live selection, including pins
    // and replacements, not a global percentage or the first generated round.
    const target = [0, 0, 0, 0, 0], actual = [0, 0, 0, 0, 0];
    for (const p of s.plans)
      S.quota(s.bucketWeights, p.count, p.difficultyBuckets).forEach((n, i) => { target[i] += n; });
    for (const r of state.selected) if (S.digit(r.difficultyBucket)) actual[r.difficultyBucket - 1]++;
    const restricted = s.plans.some(p => p.difficultyBuckets.length &&
      s.bucketWeights.some((w, i) => w > 0 && !p.difficultyBuckets.includes(i + 1)));
    const format = s.purpose === "mock" || s.purpose === "written";
    const essays = new Set(s.written), goal = Math.round(s.writtenRatio * planned);
    const written = state.selected.filter(r => essays.has(r.questionUid)).length;
    const changed = target.some((n, i) => n !== actual[i]) || (format && written !== goal);
    const lines = [];
    if (restricted) lines.push("지정한 난이도 안에서 목표를 다시 나눴습니다.");
    if (changed) {
      const supply = [0, 0, 0, 0, 0];
      for (const uid of s.scope) {
        const bucket = state.byUid.get(uid)?.difficultyBucket;
        if (S.digit(bucket)) supply[bucket - 1]++;
      }
      const limited = target.flatMap((n, i) => n > supply[i] ? [`${i + 1}단계 후보 ${supply[i]}개`] : []);
      if (format && goal > essays.size) limited.push(`서술형 후보 ${essays.size}개`);
      if (limited.length) lines.push(limited.join(" · ") + "뿐입니다. 문항 수나 범위를 조정하세요.");
      else lines.push("목표와 다릅니다. 고정 문항과 회차별 조건을 확인하고 필요한 문항을 교체하세요.");
    } else lines.push("난이도 배분이 목표와 일치합니다.");
    if (format) lines.push(`서술형 목표 ${goal}문항 · 실제 ${written}문항`);
    const row = (label, counts) => `<tr><th scope="row">${label}</th>${counts.map(n => `<td>${n}</td>`).join("")}</tr>`;
    const table = changed ? `<table aria-label="난이도별 문항 수"><thead><tr><th scope="col">난이도</th>
      ${target.map((_, i) => `<th scope="col">${i + 1}단계</th>`).join("")}</tr></thead>
      <tbody>${row("목표", target)}${row("실제", actual)}</tbody></table>` : "";
    return `<div data-series-balance class="${changed ? "callout" : "cz-mix"}">${table}${lines.map(line => esc(line)).join("<br>")}</div>`;
  }
  function resultMarkup() {
    const s = current();
    const count = s.rounds.length;
    const prior = S.counts(s.rounds.slice(0, s.active));
    const repeat = s.rounds[s.active].uids.filter(u => prior.has(u)).length;
    const history = currentHistory();
    const priorLine = !history ? "" : !history.ok
      ? "이력 확인 실패로 이번에는 출제 이력을 반영하지 않았습니다."
      : `이전 출제 중복 ${state.selected.filter(q => history.uids.has(q.questionUid)).length}문항 · ${history.attempted ? "풀이 확인 " + state.selected.filter(q => history.attempted.has(q.questionUid)).length + "문항" : "실제 풀이 미확인"}${history.unresolved || history.truncated || !history.coverageChecked ? " (일부 이력 미확인)" : ""}`;
    const planned = s.plans.reduce((n, p) => n + p.count, 0);
    return `<section class="cz-block series-results" data-series-results>
      <h2>${esc(S.PROFILES[s.purpose][0])} · ${count}회분</h2>
      <p>${esc(s.grade)} ${esc(s.subject)} · 회당 ${planned}문항 요청 · 후보 ${s.scope.length}문항</p>
      ${s.note ? `<p class="muted">${esc(s.note)}</p>` : ""}
      <div class="actions" role="group" aria-label="회차별 미리보기">${s.rounds.map((r, i) =>
        button("series-show", `${i + 1}회 · ${r.uids.length}문항`, `class="small ${i === s.active ? "active" : ""}" data-series-round="${i + 1}" aria-pressed="${i === s.active}"`)).join("")}</div>
      <p class="muted">${s.fresh ? "새 문제만" : "반복 허용"} · 앞 회차와 겹친 문항 ${repeat}개${priorLine ? `<br>${esc(priorLine)}` : ""}</p>
      ${shortNotice(s) ? `<p class="callout">${shortNotice(s)}개 회차는 후보가 부족해 있는 만큼만 넣었습니다.</p>` : ""}
      <details><summary>선택 범위와 배분</summary><p>난이도 1~5 목표 비율 ${s.bucketWeights.join(" : ")}</p>
        ${s.plans.map(p => `<p>${esc(p.label)} · ${p.difficultyBuckets.join("·") || "1~5"}단계 · ${p.count}문항</p>`).join("")}
        <p class="muted">기존 문항과 고정 상태는 회차별로 유지합니다. 출력은 현재 회차, 보관함 저장은 전체 묶음입니다.</p></details>
      ${button("series-again", "같은 범위로 새 묶음 만들기", 'class="small"')}
    </section>`;
  }
  // Source format is not in the catalog. Read only the chosen files, in bounded
  // batches, with the same hashes, UID checks and format classifier as grading.
  async function classify(records, spec, stillCurrent) {
    if (!["written", "mock"].includes(spec.purpose)) return [];
    if (spec.formCheckComplete && Array.isArray(spec.writtenUids)) return spec.writtenUids;
    const essays = [];
    for (let i = 0; i < records.length; i += 160) {
      if (!stillCurrent()) fail("화면이 바뀌어 문제지를 바꾸지 않았습니다.");
      const group = records.slice(i, i + 160);
      const questions = await window.Archive2Source.restore(group, state.catalog);
      for (const q of questions) if (window.ArchiveExamGrading.normalizeQuestionFormat(q) === "essay") essays.push(q.questionUid);
      A.status(`서술형 확인 중 · ${Math.min(i + group.length, records.length)}/${records.length}`);
      await tick();
    }
    return essays;
  }
  function localSpec() {
    const req = A.request();
    const purpose = inputs.purpose || "basic";
    if (purpose === "weak" && !state.filters.metaPT && !state.filters.metaTPL && !state.filters.L4)
      fail("취약 유형 보강은 ‘더 자세한 조건’에서 유형이나 풀이를 먼저 고르세요.");
    const uids = A.pool().filter(r => A.workspaceMatches(r, req.filters) && A.workspaceEligibility(r).ok &&
      req.rows.some(row => C.rowMatches(r, row, req))).map(r => r.questionUid);
    return { ...inputs, purpose, source: "compose", uids, title: state.header.title, filters: state.filters,
      subject: A.composeSubjectLabel(), rows: req.rows, count: req.rows.reduce((n, row) => n + row.count, 0) };
  }
  async function startWorksheetSeries(external) {
    if (building || !permitted()) return { ok: false, error: "진행 중인 작업이 끝난 뒤 다시 시도하세요." };
    building = true;
    const panel = document.getElementById("content");
    const previous = panel?.inert, draftId = state.draftId, view = state.view, version = state.catalog?.indexVersion;
    const account = owner();
    const stillCurrent = () => draftId === state.draftId && view === state.view && version === state.catalog?.indexVersion &&
      account === owner() && (!external?.isCurrent || external.isCurrent()) && permitted();
    if (panel) panel.inert = true;
    try {
      A.status("범위와 난이도를 확인하고 있습니다.");
      await tick();
      const spec = external || localSpec();
      const { source, filters, count, rounds, purpose } = spec;
      if (!Object.hasOwn(S.PROFILES, purpose) || !["compose", "school", "search"].includes(source)) fail("구성 목적을 확인하세요.");
      if (!Number.isInteger(rounds) || rounds < 1 || rounds > 8 || !Number.isInteger(count) || count < 1 || count > 50)
        fail("연속 제작은 한 번에 1~8회, 회당 1~50문항입니다. 기존 문제지는 그대로입니다.");
      if (!filters?.grade || !/^[중고][123]$/.test(filters.grade)) fail("이 범위의 학년을 확인하세요.");
      if (!Array.isArray(spec.uids) || !spec.uids.length) fail("조건에 맞는 문항이 없습니다. 기존 문제지는 그대로입니다.");
      const uids = [...new Set(spec.uids)];
      if (!S.uidList(uids, 20000)) fail("후보 범위를 2만 문항 이내로 좁혀 주세요.");
      if (!stillCurrent()) fail("화면이 바뀌어 문제지를 바꾸지 않았습니다.");
      const history = await priorExposure(spec);
      const base = { grade: filters.grade };
      const rows = spec.rows || [{ id: "series", count, label: spec.title || "검색 결과", difficultyBuckets: spec.difficulties || [] }];
      if (rows.some(r => !Array.isArray(r.difficultyBuckets) || !r.difficultyBuckets.every(S.digit)))
        fail("난이도는 정수 1~5만 선택할 수 있습니다.");
      const pool = uids.map(u => state.byUid.get(u));
      if (pool.some(r => !r || !A.workspaceEligibility(r).ok || !C.matches(r, base, A.workspaceMatchOptions())))
        fail("범위에서 사용하기 어려운 문항을 찾았습니다. 조건을 다시 확인하세요.");
      let records = pool.filter(r => S.digit(r.difficultyBucket) && !(spec.fresh && history.uids.has(r.questionUid)) &&
        rows.some(row => C.rowMatches(r, row, A.workspaceMatchOptions())));
      const essays = new Set(await classify(records, spec, stillCurrent));
      if (purpose === "written") records = records.filter(r => essays.has(r.questionUid));
      if (!records.length) fail("조건에 맞는 후보가 없어 기존 문제지를 유지했습니다.");
      const scope = records.map(r => r.questionUid);
      const positions = new Map(scope.map((u, i) => [u, i]));
      const s = { version: S.VERSION, source, purpose, grade: base.grade, scope, active: 0, rounds: [],
        note: String(spec.note || "").slice(0, 1000), subject: String(spec.subject || C.subjectProjectionLabel(filters) || (/^중/.test(base.grade) ? "수학" : "")).slice(0, 100),
        fresh: Boolean(spec.fresh), weights: scope.map(u => Number(spec.weights?.[u] || 0)),
        written: scope.filter(u => essays.has(u)),
        writtenRatio: purpose === "mock" && Number.isFinite(spec.writtenRatio) ? spec.writtenRatio : purpose === "written" ? 1 : .2,
        bucketWeights: S.validMix(spec.bucketWeights) ? spec.bucketWeights : S.PROFILES[purpose][1],
        plans: rows.map(row => ({ id: row.id, label: String(row.label || "선택 범위").slice(0, 500), count: row.count,
          difficultyBuckets: [...row.difficultyBuckets],
          members: Array.isArray(row.scopeQuestionUids) && rows.length > 1 ? row.scopeQuestionUids.map(u => positions.get(u)).filter(Number.isInteger) : null })),
      };
      const seed = crypto.randomUUID(), planRows = S.rowsFor(s, state.byUid);
      const request = requestFor(s, planRows);
      for (let i = 0; i < rounds; i++) {
        if (!stillCurrent()) fail("화면이 바뀌어 문제지를 바꾸지 않았습니다.");
        A.status(`${i + 1}/${rounds}회 문항을 고르고 있습니다.`);
        await tick();
        const round = S.select(s, { request: { ...request, seed: seed + "-" + i }, byUid: state.byUid,
          familyRecords: state.catalog.records, history, previous: s.rounds });
        if (!round.uids.length) fail(`${i + 1}회에 낼 새 문제가 부족합니다. 회차를 줄이거나 반복을 허용하세요. 기존 문제지는 그대로입니다.`);
        s.rounds.push(round);
      }
      if (!S.valid(s) || !stillCurrent()) fail("범위나 회차가 바뀌어 문제지를 바꾸지 않았습니다.");
      if (state.selected.length && shortNotice(s))
        fail("요청한 수보다 후보가 적어 기존 결과를 유지했습니다. 문항 수를 줄이거나 새 작업을 시작하세요.");
      if (state.selected.length) A.save();
      const title = String(spec.title || S.PROFILES[purpose][0]).trim().slice(0, 136);
      A.resetWorkingDraft();
      Object.assign(state, {
        view: "compose", worksheetSeries: s, filters: { grade: s.grade }, title, header: { ...state.header, title },
        draftId: seed, seed, sources: [], urlSources: [], urlRange: "", scopes: [], distribution: "pool", count,
        editSavedPaperId: "", studentIds: [], classId: "", studentLabels: [], questionListOpen: true, previewOpen: true,
      });
      // Keep the target only in this teacher's live editor, never in a draft or saved paper.
      historyInMemory = history && {
        account, result: history, target: spec.studentId ? { studentId: spec.studentId } : { classId: spec.classId },
      };
      previewRound(0);
      if (view !== "compose") A.urlState(); else A.replaceUrlState();
      A.save(); A.render();
      A.status(`${rounds}회분을 만들었습니다. 출력은 현재 회차, 저장은 전체 묶음입니다.`);
      // The generation panel is still inert until finally; a Finder dialog may also
      // still be open. Move focus once after unlock, never after another edit or Back.
      if (A.focusComposeResult) {
        const result = panel?.querySelector?.("[data-cz-result-title]");
        if (result) window.requestAnimationFrame(() => {
          if (result.isConnected && state.worksheetSeries === s && state.view === "compose" &&
              state.draftId === seed && owner() === account && !panel.inert &&
              document.activeElement === document.body && !document.querySelector("dialog[open]")) A.focusComposeResult();
        });
      }
      return { ok: true };
    } catch (error) {
      const message = A.teacherErrorMessage(error, "문항과 범위를 확인하지 못했습니다. 기존 결과는 그대로입니다.");
      A.status(message, true, error);
      return { ok: false, error: message };
    } finally {
      if (panel) panel.inert = previous;
      building = false;
    }
  }
  function changeRound(index) {
    const s = current();
    if (!s || !permitted() || index === s.active) return;
    previewRound(index);
    A.save(); A.render();
    document.querySelector(`[data-series-round="${index + 1}"]`)?.focus({ preventScroll: true });
  }
  function candidates() {
    const s = current();
    const other = S.counts(s.rounds.filter((_, i) => i !== s.active));
    return s.scope.filter(u => !(s.fresh && other.has(u))).map(u => state.byUid.get(u)).filter(Boolean);
  }
  function orderCandidates(records) {
    const s = current();
    const used = S.counts(s.rounds.filter((_, i) => i !== s.active));
    const history = currentHistory();
    const rank = u => (used.get(u) || 0) * 3 + (history?.attempted?.has(u) ? 2 : history?.uids.has(u) ? 1 : 0);
    records.sort((a, b) => rank(a.questionUid) - rank(b.questionUid) || C.compareRecency(a, b));
  }
  function rebuild() {
    const s = current();
    const locked = new Set(state.pins);
    const next = S.select(s, { request: { ...requestFor(s, S.rowsFor(s, state.byUid)), seed: crypto.randomUUID() },
      byUid: state.byUid, familyRecords: state.catalog.records, history: currentHistory(),
      previous: s.rounds.filter((_, i) => i !== s.active),
      blocked: state.selected.filter(r => !locked.has(r.questionUid)).map(r => r.questionUid),
      pins: state.selected.filter(r => locked.has(r.questionUid)).map(({ questionUid, rowId }) => ({ questionUid, rowId })),
    });
    if (next.uids.length < state.selected.length) fail("바꿀 후보가 부족해 현재 회차를 그대로 유지했습니다.");
    // Pins stay in the same positions even when the mixer reorders by year.
    for (const u of next.pins) {
      const from = next.uids.indexOf(u), to = s.rounds[s.active].uids.indexOf(u);
      for (const key of ["uids", "rowIds"]) [next[key][from], next[key][to]] = [next[key][to], next[key][from]];
    }
    state.ackWarnings = false;
    s.rounds[s.active] = next;
    previewRound(s.active); A.save(); A.render();
  }
  function move(index, offset) {
    const other = index + offset;
    if (!state.selected[index] || !state.selected[other] || !permitted()) return;
    if ([index, other].some(i => state.pins.includes(state.selected[i].questionUid))) fail("고정한 문항은 고정을 해제한 뒤 옮기세요.");
    const next = state.selected.slice();
    [next[other], next[index]] = [next[index], next[other]];
    state.selected = next; state.undo = []; state.ackWarnings = false;
    A.save(); A.render();
  }
  function canEditAt(i) {
    const item = state.selected[i];
    return Boolean(item && !state.sealed && !A.lockedIndex(i) && !state.pins.includes(item.questionUid));
  }
  function canMove(i, step) {
    return canEditAt(i) && canEditAt(i + step);
  }
  function moveMarkup(i) {
    return [-1, 1].map(step => button("series-move", step === 1 ? "아래로" : "위로",
      `class="small" data-index="${i}" data-step="${step}" aria-label="${i + 1}번 ${step === 1 ? "아래로" : "위로"}" ${canMove(i, step) ? "" : "disabled"}`)).join("");
  }
  async function action(name, b) {
    if (!permitted()) return;
    if (name === "series-show") changeRound(Number(b.dataset.seriesRound) - 1);
    else if (name === "series-target") { b.disabled = true; try { await loadTargets(); } finally { b.disabled = false; } }
    else if (name === "series-move") move(Number(b.dataset.index), Number(b.dataset.step));
    else if (name === "series-again") {
      const s = current();
      if (s.fresh) fail("새 문제만 만들려면 새 작업에서 대상을 다시 선택해 최신 이력을 확인하세요.");
      if (historyInMemory && (!owner() || !currentHistory())) fail("로그인이 바뀌었습니다. 새 작업에서 출제 대상을 다시 선택하세요.");
      await startWorksheetSeries({ ...historyInMemory?.target, source: s.source, title: state.header.title, filters: { grade: s.grade },
        subject: s.subject, uids: s.scope, purpose: s.purpose, note: s.note, rounds: s.rounds.length, rows: S.rowsFor(s, state.byUid),
        count: s.plans.reduce((n, p) => n + p.count, 0), weights: Object.fromEntries(s.scope.map((u, i) => [u, s.weights[i]])),
        writtenUids: s.written, writtenRatio: s.writtenRatio, formCheckComplete: true, bucketWeights: s.bucketWeights });
    }
  }
  function updateReview(result) {
    const s = current();
    for (let i = 0; i < s.rounds.length; i++) {
      if (i === s.active) continue;
      const round = s.rounds[i];
      const report = C.review(S.recordsFor(round, state.byUid), requestFor(s, S.rowsFor(s, state.byUid, round)));
      for (const message of report.hardFailures) result.hardFailures.push(`${i + 1}회: ${message}`);
      for (const message of report.warnings) if (!result.warnings.includes(message)) result.warnings.push(message);
    }
    if (result.hardFailures.length) result.status = "HARD_BLOCK";
    else if (result.warnings.length) result.status = "WARN";
    return result;
  }
  // Switching previews must not allocate a second save_batch_id. The full teacher-only plan
  // is stored just once, outside the student's print metadata.
  function signature() {
    const s = current();
    return JSON.stringify({ id: state.draftId, version: state.catalog?.indexVersion, header: state.header,
      qpp: state.qpp, includeQr: state.includeQr, rounds: s.rounds, parents: s.parents });
  }
  const progressLabel = () => `${state.round}/${state.worksheetSeries.rounds.length}회`;
  const printLabel = () => `${state.round}회 출력`;
  function titleFor(i) {
    const title = String(state.header.title || state.title).trim();
    return state.worksheetSeries.rounds.length > 1 ? `${title} · ${i + 1}회` : title;
  }
  function filtersForSave() {
    const s = current(), uids = [...S.counts(s.rounds).keys()];
    const records = uids.map(u => state.byUid.get(u));
    const matchOptions = A.workspaceMatchOptions();
    // Never infer a course from the first question or the teacher's free-form title.
    const choices = C.subjectProjectionOptions(s.grade).filter(({ value }) =>
      records.every(r => C.matches(r, { grade: s.grade, semanticSubject: value }, matchOptions)));
    return { grade: s.grade, scopeQuestionUids: uids, primaryPaths: [...new Set(records.map(r => C.generalPathKey(r, 4)))],
      ...(choices.length === 1 ? { semanticSubject: choices[0].value } : {}) };
  }
  async function buildPapers() {
    const s = current(), start = signature();
    if (!S.valid(s)) fail("회차 정보를 확인할 수 없습니다. 기존 결과를 유지했습니다.");
    const papers = [];
    const { parents, ...plan } = s;
    for (let i = 0; i < s.rounds.length; i++) {
      const r = s.rounds[i], title = titleFor(i);
      const questions = await window.Archive2Source.restore(S.recordsFor(r, state.byUid), state.catalog);
      if (s.purpose === "written" && questions.some(q => window.ArchiveExamGrading.normalizeQuestionFormat(q) !== "essay"))
        fail(`${i + 1}회에서 서술형 여부가 바뀐 문항을 발견했습니다. 교체 후 저장하세요.`);
      papers.push({ index: i, questions,
        ...(i === 0 ? { worksheet_plan: { ...plan, active: 0, title: state.header.title } } : {}),
        ...(parents ? { lineage: { parent_kind: "SAVED_PAPER", parent_id: parents[i].id,
          parent_snapshot_hash: parents[i].hash, parent_revision: null, derivation_type: "REVISION" } } : {}),
        meta: { title, identityTitle: title, customTitle: title, count: questions.length,
          grade: s.grade, subject: s.subject, questionUids: r.uids,
          printHeaderOptions: { ...state.header, title }, includeQr: state.includeQr, qpp: state.qpp,
          sourceType: "mixed", seriesId: state.draftId, roundNo: i + 1, worksheetVersion: S.VERSION,
          outputContractVersion: C.VERSION, indexVersion: state.catalog.indexVersion },
      });
    }
    if (start !== signature()) fail("편집 내용이 바뀌어 저장하지 않았습니다. 다시 시도하세요.");
    return papers;
  }
  function restoreDraft(s) {
    if (!S.valid(s) || state.receipts.length || state.sealed) fail("회차 정보를 확인할 수 없습니다.");
    historyInMemory = null; inputs = config();
    state.worksheetSeries = s;
    state.filters = { grade: s.grade };
    previewRound(s.active);
  }
  async function openBundle(paper) {
    const batchId = paper.save_batch_id, account = owner(), view = state.view, draftId = state.draftId;
    if (!batchId) fail("저장 묶음 번호를 확인할 수 없습니다.");
    const batch = await A.api("/archive-saved-papers/save-batches/" + encodeURIComponent(batchId));
    if (!batch.saved || !Array.isArray(batch.papers) || batch.papers.length !== paper.part_count ||
        batch.papers.some((p, i) => p.library_status === "TRASHED" || p.part_index !== i || p.save_batch_id !== batchId) ||
        batch.papers[paper.part_index]?.id !== paper.id)
      fail("묶음의 일부가 휴지통에 있거나 확인되지 않습니다. 보관함에서 복원 후 다시 열어 주세요.");
    const all = await Promise.all(batch.papers.map(async p => p.id === paper.id ? paper :
      (await A.api("/archive-saved-papers/" + encodeURIComponent(p.id))).paper));
    const s = all[0]?.snapshot?.worksheetPlan;
    if (!S.valid(s) || s.rounds.length !== all.length) fail("저장 묶음의 편집 정보를 확인하지 못했습니다.");
    await A.ensureShardFiles(all.flatMap(p => p.snapshot?.questions || []), [], { grades: [s.grade] });
    const notices = [];
    for (const [i, p] of all.entries()) {
      if (p.id !== batch.papers[i].id || p.save_batch_id !== batchId || p.library_status === "TRASHED" ||
          p.snapshot?.meta?.worksheetVersion !== S.VERSION || p.snapshot.meta.roundNo !== i + 1 ||
          JSON.stringify(s.rounds[i].uids) !== JSON.stringify(p.snapshot.meta.questionUids))
        fail("저장한 문항과 회차 정보가 달라 열지 않았습니다.");
      const validated = A.validateSavedPaperRevision(p);
      if (validated.notice) notices.push(`${i + 1}회: ${validated.notice}`);
      const before = s.rounds[i];
      const kept = new Set(validated.records.map(r => r.questionUid));
      s.rounds[i] = { uids: before.uids.filter(u => kept.has(u)),
        rowIds: before.rowIds.filter((id, n) => kept.has(before.uids[n])), pins: before.pins.filter(u => kept.has(u)) };
    }
    if (account !== owner() || view !== state.view || draftId !== state.draftId)
      fail("화면이 바뀌어 저장 묶음을 열지 않았습니다.");
    const meta = paper.snapshot.meta;
    const title = String(s.title || meta.title).slice(0, 150);
    s.active = paper.part_index;
    s.parents = all.map(p => ({ id: p.id, hash: p.snapshot_hash }));
    A.resetWorkingDraft();
    Object.assign(state, {
      title, header: { ...meta.printHeaderOptions, title }, qpp: meta.qpp, includeQr: meta.includeQr === true,
      count: s.plans.reduce((n, p) => n + p.count, 0), distribution: "pool", view: "compose", editSavedPaperId: "",
      classId: "", studentIds: [], studentLabels: [], questionListOpen: true, previewOpen: true,
      lastSavedPaperIds: all.map(p => p.id), composeNotice: "묶음 전체를 새 수정본으로 열었습니다. 원래 저장본은 그대로입니다. " + notices.join(" "),
    });
    restoreDraft(s);
    A.save(); A.render(); A.status(state.composeNotice);
  }
  Object.assign(A, { startWorksheetSeries });
  window.Archive2SeriesEditor = {
    enabled, change, fields, current, reset, action, resultMarkup, balanceMarkup, candidates, orderCandidates, canEditAt, canMove, moveMarkup,
    updateReview, requestFor, rebuild, signature, progressLabel, printLabel, titleFor, filtersForSave, buildPapers, openBundle, restoreDraft,
  };
})();
