(function (root) {
    'use strict';

    const Model = root.ArchiveCounselModel;
    const View = root.ArchiveCounselView;
    const { esc } = View;
    const tabs = { student: '학생별', class: '반별', grade: '학년별' };
    const tabKeys = Object.keys(tabs);
    let taxonomy;

    const action = (label, name, value = '', emphasis = false) => '<button type="button" class="ac-button' +
        (emphasis ? ' ac-primary' : '') + '" data-ac-action="' + name + '" data-value="' + esc(value) + '">' + esc(label) + '</button>';

    function sourceUrl(file, mode) {
        const prefix = new URL('../archive/', document.baseURI);
        if (!mode) return new URL('exams/' + file.split('/').map(encodeURIComponent).join('/'), prefix).href;
        const url = new URL('engine.html', prefix);
        url.search = new URLSearchParams({ data: 'exams/' + file, mode });
        return url.href;
    }

    async function readBank(file) {
        if (!file || file.startsWith('MIXED:')) return null;
        const payload = await reportCenterFetchArchiveBankByFile(sourceUrl(file));
        return payload?.ok ? payload.list : null;
    }

    function typeLabels() {
        if (!taxonomy) {
            const url = new URL('../archive/data/meta-foundation/compiled/taxonomy_registry.json', document.baseURI);
            taxonomy = fetch(url).then(response => {
                if (!response.ok) throw new Error('유형 사전 조회 실패');
                return response.json();
            }).then(data => new Map(data.problemTypes.map(row => [row.problemTypeKey, row.canonicalLabelKo])))
                .catch(() => { taxonomy = null; return null; });
        }
        return taxonomy;
    }

    function open() {
        reportCenterExitSchoolExamPrintMode();
        reportCenterShowWideModal('리포트 센터 · 출제 결과 상담', '<div id="archive-counsel-center" class="ac-center"></div>');
        const host = document.getElementById('archive-counsel-center');
        if (host) mount(host, state.db, path => api.get(path));
    }

    function mount(host, db, request) {
        const raw = new Map((db.class_exam_assignments || []).map(row => [String(row.id), row]));
        const packs = new Map();
        const pending = new Map();
        const failures = new Set();
        const memo = new Map();
        const gradeChoices = new Map();
        const gradeDates = new Set();
        let groups = [];
        let group = null;
        let assignment = null;
        let sessionId = '';
        let tab = 'student';
        let questionNo = 0;
        let selectedBank = null;
        let previousBank = null;
        let labels = null;
        let bankStatus = '';
        let refreshError = false;
        let discoveringGrade = false;
        let gradeError = false;
        let gradeRequest = 0;
        let paperRequest = 0;
        let starting = true;

        host.innerHTML = '<div class="ac-hero"><div><h2>출제 결과 상담</h2><p>시험을 고르면 오답 입력을 마친 학생의 결과표가 열립니다.</p></div>' +
            action('리포트센터 처음으로', 'back') + '</div><div class="ac-selects">' +
            '<label>시험 검색<input type="search" data-ac-search placeholder="예: 2026 왕운중 중1 2학기 기말" autocomplete="off"></label>' +
            '<label>시험<select data-ac-select="exam"></select></label>' +
            '<label data-ac-assignment-label hidden>반 · 출제 회차<select data-ac-select="assignment"></select></label></div>' +
            '<div class="ac-tabs" role="tablist" aria-label="결과 보기" hidden>' +
            tabKeys.map(key => '<button type="button" role="tab" id="ac-tab-' + key + '" aria-controls="ac-panel" data-ac-action="tab" data-value="' +
                key + '">' + tabs[key] + '</button>').join('') + '</div>' +
            '<div class="ac-live" role="status" aria-live="polite"></div><div id="ac-panel" role="tabpanel"></div>';

        const find = selector => host.querySelector(selector);
        const valueOf = type => find('[data-ac-select="' + type + '"]');
        const panel = find('#ac-panel');
        const live = find('.ac-live');

        function updateGroups() {
            groups = Model.examGroups([...raw.values()], db.classes);
            if (group) group = groups.find(row => row.file === group.file) || group;
            updateExamOptions();
        }

        function updateExamOptions() {
            const tokens = find('[data-ac-search]').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
            const filtered = groups.filter(candidate => tokens.every(token => (candidate.title + ' ' +
                candidate.assignments.map(row => row.title + ' ' + row.className).join(' ')).toLowerCase().includes(token)));
            if (group && !filtered.includes(group)) filtered.unshift(group);
            valueOf('exam').innerHTML = '<option value="">' + (starting && !filtered.length ? '시험 목록을 불러오는 중' : filtered.length ? '시험을 선택하세요' : '검색된 아카이브 출제가 없습니다') + '</option>' +
                filtered.map(row => '<option value="' + esc(row.file) + '">' + esc(row.title) + '</option>').join('');
            valueOf('exam').value = group?.file || '';
        }

        function updateAssignmentOptions() {
            find('[data-ac-assignment-label]').hidden = !group;
            valueOf('assignment').innerHTML = group ? group.assignments.map(row => '<option value="' + esc(row.id) + '">' +
                esc(row.className + ' · ' + (row.date || '날짜 미상') + (row.stamp ? ' · ' + row.stamp.replace('T', ' ').slice(5, 16) : '')) +
                '</option>').join('') : '';
            valueOf('assignment').value = assignment?.id || '';
        }

        function selectedPack() { return assignment ? packs.get(assignment.id) : null; }

        function loadPack(row, refresh = false) {
            if (!row) return Promise.resolve(null);
            if (pending.has(row.id)) return pending.get(row.id);
            if (!refresh && packs.has(row.id)) return Promise.resolve(packs.get(row.id));
            failures.delete(row.id);
            const query = new URLSearchParams({ class: row.classId, assignment: row.id });
            const work = Promise.resolve().then(() => request('exam-sessions/by-class?' + query)).then(data => {
                const pack = Model.buildPack(data, row, db.students);
                packs.set(row.id, pack);
                return pack;
            }).catch(() => {
                failures.add(row.id);
                packs.delete(row.id);
                return null;
            }).finally(() => {
                pending.delete(row.id);
                if (host.isConnected) render();
            });
            pending.set(row.id, work);
            return work;
        }

        async function discover(date = '') {
            const query = date
                ? 'class-exam-assignments?' + new URLSearchParams({ history: '1', from: date, to: date })
                : 'class-exam-assignments/recent-summary?limit=100';
            const reply = await request(query);
            if (reply?.success !== true || !Array.isArray(reply.assignments)) return false;
            for (const row of reply.assignments) {
                const id = String(row.id);
                raw.set(id, { ...raw.get(id), ...row });
            }
            updateGroups();
            updateAssignmentOptions();
            return true;
        }

        function chooseExam(file) {
            const requestId = ++paperRequest;
            group = groups.find(row => row.file === file) || null;
            selectedBank = null;
            previousBank = null;
            bankStatus = '';
            gradeChoices.clear();
            tab = 'student';
            chooseAssignment(group?.assignments[0]?.id);
            if (!group) return;
            const key = group.file;
            bankStatus = key.startsWith('MIXED:') ? '' : '문항 분석을 불러오는 중입니다.';
            render();
            readBank(key).then(bank => {
                if (!host.isConnected || paperRequest !== requestId) return;
                selectedBank = bank;
                bankStatus = bank || key.startsWith('MIXED:') ? '' : '문항 원본을 불러오지 못했습니다. 저장된 정오를 표시합니다.';
                render();
            });
            if (group.previousFile) readBank(group.previousFile).then(bank => {
                if (!host.isConnected || paperRequest !== requestId) return;
                previousBank = bank;
                render();
            });
            typeLabels().then(dictionary => {
                if (!host.isConnected || paperRequest !== requestId) return;
                labels = dictionary;
                render();
            });
        }

        function chooseAssignment(id) {
            gradeRequest++;
            discoveringGrade = false;
            gradeError = false;
            assignment = group?.assignments.find(row => row.id === id) || null;
            sessionId = '';
            questionNo = 0;
            gradeChoices.clear();
            if (assignment && tab !== 'grade') void loadPack(assignment);
            updateAssignmentOptions();
            render();
        }

        function showTab(key) {
            if (!tabKeys.includes(key)) return;
            tab = key;
            render();
            if (tab === 'grade') void loadGrade();
        }

        async function loadGrade(refresh = false) {
            if (!assignment) return;
            const requestId = ++gradeRequest;
            const date = assignment.date;
            discoveringGrade = true;
            gradeError = false;
            render();
            try {
                const needsDiscovery = date && assignment.file.startsWith('original/') && (refresh || !gradeDates.has(date));
                const authorized = needsDiscovery ? await discover(date) : true;
                if (!host.isConnected || gradeRequest !== requestId) return;
                gradeError = !authorized;
                if (needsDiscovery && authorized) gradeDates.add(date);
                const selected = Model.gradeAssignments(group, assignment, gradeChoices).filter(row => row.picked);
                // Avoid a burst of teacher requests on large grades.
                for (let i = 0; i < selected.length; i += 4) {
                    if (!host.isConnected || gradeRequest !== requestId) break;
                    await Promise.all(selected.slice(i, i + 4).map(row => loadPack(row.picked, refresh)));
                }
            } catch {
                if (gradeRequest === requestId) gradeError = true;
            } finally {
                if (host.isConnected && gradeRequest === requestId) {
                    discoveringGrade = false;
                    render();
                }
            }
        }

        function results() {
            const pack = selectedPack();
            const session = pack?.submitted.find(row => row.id === sessionId);
            if (!session) return null;
            return Model.analyzeStudent(pack, session, selectedBank, labels ? key => labels.get(key) : null);
        }

        function studentList(pack) {
            const duplicates = new Map();
            for (const row of pack.submitted) duplicates.set(row.studentId, (duplicates.get(row.studentId) || 0) + 1);
            return '<aside class="ac-students"><h3>학생 <small>' + pack.submitted.length + '건 제출</small></h3>' +
                (pack.submitted.map(row => '<button type="button" data-ac-action="student" data-value="' + esc(row.id) +
                    '" aria-pressed="' + (row.id === sessionId) + '"><b>' + esc(row.name) +
                    '</b><span>' + (row.archived ? '열람용' : '결과 보기') +
                    (duplicates.get(row.studentId) > 1 ? ' · ' + esc((row.stamp || row.date).replace('T', ' ').slice(0, 16)) : '') + '</span></button>').join('') ||
                    '<p class="ac-muted">아직 확인된 제출이 없습니다.</p>') +
                (pack.pending.length ? '<details><summary>결과 기록 없는 학생 ' + pack.pending.length + '명</summary><p>' +
                    esc(pack.pending.map(row => row.name).join(' · ')) + '</p></details>' : '') + '</aside>';
        }

        function renderQuestion(entry) {
            const target = find('.ac-question-detail');
            if (!target || !entry) return;
            const question = entry.questions.find(q => q.no === questionNo);
            for (const chip of panel.querySelectorAll('[data-ac-question]')) {
                chip.setAttribute('aria-pressed', String(Number(chip.dataset.acQuestion) === questionNo));
            }
            if (!question) {
                target.innerHTML = '<p class="ac-muted">결과표에서 문항 번호를 누르면 단원, 유형과 풀이 근거가 열립니다.</p>';
                return;
            }
            const rawQuestion = question.sourceMatched ? selectedBank?.[question.no - 1] : null;
            const type = labels?.get(question.problemTypeKey) || question.type;
            const mark = entry.marks[question.no - 1];
            const content = rawQuestion?.content || rawQuestion?.question || '';
            const image = rawQuestion ? reportCenterResolveArchiveImageUrl({ url: sourceUrl(assignment.file) },
                reportCenterGetQuestionImageRaw(rawQuestion)) : '';
            const choices = Array.isArray(rawQuestion?.choices) ? rawQuestion.choices : [];
            const problem = content || image || choices.length ? '<div class="ac-problem">' +
                (content ? '<p>' + reportCenterArchiveTextToHtml(content) + '</p>' : '') +
                (image ? '<img src="' + esc(image) + '" alt="' + esc(rawQuestion.imageAlt || question.no + '번 문제 그림') + '" loading="lazy" decoding="async">' : '') +
                (choices.length ? '<ol>' + choices.map(choice => '<li>' + reportCenterArchiveTextToHtml(choice) + '</li>').join('') + '</ol>' : '') +
                '</div>' : '';
            const links = assignment.file.startsWith('MIXED:') ? '' : '<div class="ac-actions"><a target="_blank" rel="noopener" href="' +
                esc(sourceUrl(assignment.file, 'exam')) + '">원본 시험지</a><a target="_blank" rel="noopener" href="' +
                esc(sourceUrl(assignment.file, 'sol')) + '">해설 열기</a></div>';
            target.innerHTML = '<h3>' + question.no + '번 <span class="' + (mark === 'wrong' ? 'ac-orange' : '') + '">' + View.marks[mark] +
                '</span></h3><p class="ac-muted">' + esc([question.unit, type !== question.unit ? type : '', question.difficulty ? question.difficulty + '단계' : ''].filter(Boolean).join(' · ')) +
                '</p>' + (question.method ? '<p><b>이 문제에서 요구한 풀이</b> ' + esc(question.method) + '</p>' : '') +
                problem + links;
            if (problem) void reportCenterTypesetMath(target);
        }

        function studentView(pack) {
            const entry = results();
            return '<div class="ac-student-view">' + studentList(pack) + '<div class="ac-result">' +
                (entry ? '<div class="ac-actions">' + action('상담 문구 복사', 'copy') + action('학생 상담지 인쇄', 'print', '', true) +
                    '</div><section class="ac-question-detail" aria-live="polite" tabindex="-1"></section>' +
                    View.attemptPage(group, entry, memo.get(sessionId), true) +
                    '<label class="ac-memo">선생님 의견 <small>입력한 내용은 이 화면에서만 유지됩니다.</small><textarea data-ac-memo maxlength="180" rows="2">' +
                    esc(memo.get(sessionId) || '') + '</textarea></label>' +
                    View.examPage(group, entry, selectedBank, previousBank, true)
                    : '<p class="ac-empty">학생을 선택하면 상담지가 표시됩니다.</p>') + '</div></div>';
        }

        function gradeData() {
            const rows = Model.gradeAssignments(group, assignment, gradeChoices);
            const selected = rows.filter(row => row.picked);
            const ready = selected.map(row => packs.get(row.picked.id)).filter(Boolean);
            return { rows, ready, partial: gradeError || discoveringGrade || ready.length !== selected.length || selected.length !== rows.length };
        }

        function groupView() {
            const individual = tab === 'class';
            const grade = individual ? null : gradeData();
            const included = individual ? [selectedPack()].filter(Boolean) : grade.ready;
            const report = Model.aggregate(included);
            const caption = individual ? assignment.className + ' · ' + assignment.date
                : (group.grade || '같은 기출') + ' · ' + assignment.date + ' · 열람 가능한 ' + included.length + '개 반';
            let options = '';
            if (grade) {
                options = '<div class="ac-grade-classes">' + grade.rows.map(row =>
                    '<label>' + esc(row.className) + '<select data-ac-peer="' + esc(row.classId) + '"' + (row.options.length === 1 ? ' disabled' : '') +
                    '><option value="">회차 선택</option>' + row.options.map(option => '<option value="' + esc(option.id) + '"' +
                        (option.id === row.picked?.id ? ' selected' : '') + '>' +
                        esc(option.title + (option.stamp ? ' · ' + option.stamp.replace('T', ' ').slice(0, 16) : '')) +
                        '</option>').join('') + '</select></label>').join('') + '</div>';
            }
            return options + (grade && !assignment.file.startsWith('original/') ? '<p class="ac-state">편집한 시험지는 출제 회차가 확인된 반의 결과를 집계합니다.</p>' : '') +
                (included.length ? '<div class="ac-actions">' + action(tabs[tab] + ' 분석 인쇄', 'print', '', true) +
                '</div>' + View.groupPaper(group, tabs[tab], caption, report, included, selectedBank, grade?.partial) : '<p class="ac-empty">' +
                (discoveringGrade || pending.size ? '선택한 반의 결과를 불러오는 중입니다.' : '확인된 반 결과가 없습니다.') + '</p>') +
                (individual && included.length ? studentList(included[0]) : '');
        }

        function render() {
            if (!host.isConnected) return;
            find('.ac-tabs').hidden = !assignment;
            for (const button of host.querySelectorAll('[role="tab"]')) {
                const active = button.dataset.value === tab;
                button.setAttribute('aria-selected', String(active));
                button.tabIndex = active ? 0 : -1;
            }
            panel.setAttribute('aria-labelledby', 'ac-tab-' + tab);
            if (!assignment) {
                live.textContent = refreshError ? '최신 출제 목록을 불러오지 못했습니다. 이전에 받은 목록을 표시합니다.' : '';
                panel.innerHTML = '<p class="ac-empty">' + (starting ? '출제 결과 목록을 불러오는 중입니다.' : '상담할 시험을 검색하고 선택하세요.') + '</p>';
                return;
            }
            const pack = selectedPack();
            const loading = pending.has(assignment.id) || tab === 'grade' && discoveringGrade;
            const failed = failures.has(assignment.id) || tab === 'grade' && (gradeError || gradeData().rows.some(row => failures.has(row.picked?.id)));
            live.innerHTML = (loading ? '결과를 불러오는 중입니다. ' : '') + esc(bankStatus) +
                (failed ? ' 일부 결과를 불러오지 못했습니다. ' : '') +
                (loading ? '' : action(failed ? '다시 불러오기' : '결과 새로고침', 'retry'));
            if (!pack && tab !== 'grade') {
                panel.innerHTML = '<p class="ac-empty">' + (loading ? '출제 결과를 불러오는 중입니다.' : '출제 결과를 확인할 수 없습니다.') + '</p>';
                return;
            }
            const editing = document.activeElement?.matches('[data-ac-memo]');
            const excerpt = editing ? [document.activeElement.selectionStart, document.activeElement.selectionEnd] : null;
            panel.innerHTML = tab === 'student' ? studentView(pack) : groupView();
            const memoField = excerpt && find('[data-ac-memo]');
            if (memoField) {
                memoField.focus({ preventScroll: true });
                memoField.setSelectionRange(...excerpt);
            }
            if (tab === 'student') renderQuestion(results());
        }

        function print() {
            const entry = tab === 'student' ? results() : null;
            if (tab === 'student' && !entry) return;
            const page = document.createElement('div');
            page.id = 'ac-print-root';
            page.className = 'ac-center';
            page.innerHTML = entry ? View.attemptPage(group, entry, memo.get(sessionId), false) +
                View.examPage(group, entry, selectedBank, previousBank, false) : panel.querySelector('.ac-group-paper')?.outerHTML || '';
            if (!page.innerHTML) return;
            function clear() {
                page.remove();
                document.body.classList.remove('ac-printing');
            }
            document.getElementById(page.id)?.remove();
            document.body.append(page);
            document.body.classList.add('ac-printing');
            root.addEventListener('afterprint', clear, { once: true });
            root.requestAnimationFrame(() => root.print());
        }

        host.addEventListener('input', event => {
            if (event.target.matches('[data-ac-search]')) updateExamOptions();
            if (event.target.matches('[data-ac-memo]') && sessionId) memo.set(sessionId, event.target.value);
        });
        host.addEventListener('change', event => {
            const select = event.target;
            if (select.dataset.acSelect === 'exam') chooseExam(select.value);
            if (select.dataset.acSelect === 'assignment') {
                chooseAssignment(select.value);
                if (tab === 'grade') void loadGrade();
            }
            if (select.dataset.acPeer && assignment) {
                if (select.value) gradeChoices.set(select.dataset.acPeer, select.value);
                else gradeChoices.delete(select.dataset.acPeer);
                const chosen = group.assignments.find(row => row.id === select.value);
                if (chosen) void loadPack(chosen);
                render();
            }
        });
        host.addEventListener('keydown', event => {
            if (event.target.getAttribute('role') !== 'tab' || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            const i = tabKeys.indexOf(tab);
            const offset = event.key === 'ArrowLeft' ? -1 : 1;
            const target = event.key === 'Home' ? tabKeys[0] : event.key === 'End' ? tabKeys.at(-1) : tabKeys[(i + offset + tabKeys.length) % tabKeys.length];
            showTab(target);
            find('#ac-tab-' + target).focus();
        });
        host.addEventListener('click', event => {
            const question = event.target.closest('[data-ac-question]');
            if (question) {
                questionNo = Number(question.dataset.acQuestion);
                renderQuestion(results());
                const detail = find('.ac-question-detail');
                detail?.focus({ preventScroll: true });
                detail?.scrollIntoView({ block: 'center' });
                return;
            }
            const button = event.target.closest('[data-ac-action]');
            if (!button) return;
            const { acAction, value } = button.dataset;
            if (acAction === 'back') openReportCenterHome();
            if (acAction === 'tab') showTab(value);
            if (acAction === 'student') {
                sessionId = value;
                questionNo = 0;
                tab = 'student';
                render();
                [...host.querySelectorAll('[data-ac-action="student"]')].find(row => row.dataset.value === value)?.focus({ preventScroll: true });
            }
            if (acAction === 'retry') {
                if (tab === 'grade') void loadGrade(true);
                else { void loadPack(assignment, true); render(); }
            }
            if (acAction === 'copy') {
                const entry = results();
                if (entry) {
                    const message = [entry.summary, memo.get(sessionId)].filter(Boolean).join('\n');
                    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(message).then(
                        () => { live.textContent = '상담 문구를 복사했습니다.'; },
                        () => { live.textContent = '복사하지 못했습니다. 결과표의 상담 문구를 직접 선택해 주세요.'; }
                    );
                    else live.textContent = '결과표의 상담 문구를 직접 선택해 복사해 주세요.';
                }
            }
            if (acAction === 'print') print();
        });
        updateGroups();
        render();
        discover().then(ok => { refreshError = !ok; }).catch(() => { refreshError = true; }).finally(() => {
            if (!host.isConnected) return;
            starting = false;
            updateExamOptions();
            render();
        });
    }

    root.ArchiveCounselCenter = { open };
})(globalThis);
