(function (root) {
    'use strict';

    const Model = root.ArchiveCounselModel;
    const View = root.ArchiveCounselView;
    const Growth = root.ArchiveCounselGrowth;
    const { esc } = View;
    const tabs = { analysis: '시험지 분석', student: '학생별', class: '반별', grade: '학년별' };
    const tabKeys = Object.keys(tabs);
    const grades = ['중1', '중2', '중3', '고1', '고2', '고3'];
    const pageSize = 60;
    let taxonomy;
    let examList;
    const hasSource = file => Boolean(file && !file.startsWith('MIXED:'));

    function registeredExams() {
        if (!examList) {
            const url = new URL('../archive/data/exam-list-v1.json', document.baseURI);
            examList = (root.APArchiveData?.fetch || fetch)(url, { cache: 'no-cache' }).then(async response => {
                if (!response.ok) throw new Error('시험지 목록 조회 실패');
                const data = await response.json();
                if (data.schemaVersion !== 'archive2-exam-list-v1' || !Array.isArray(data.exams) || !data.exams.length) {
                    throw new Error('등록 시험지 목록 확인 실패');
                }
                return data.exams;
            }).catch(error => {
                examList = null;
                throw error;
            });
        }
        return examList;
    }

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
        if (!hasSource(file)) return null;
        const payload = await reportCenterFetchArchiveBankByFile(sourceUrl(file));
        return payload?.ok ? payload.list : null;
    }

    function typeLabels() {
        if (!taxonomy) {
            if (typeof reportCenterLoadQuestionTypeLabels === 'function') {
                taxonomy = Promise.resolve(reportCenterLoadQuestionTypeLabels());
            } else {
                const url = new URL('../archive/data/meta-foundation/compiled/taxonomy_registry.json', document.baseURI);
                taxonomy = (root.APArchiveData?.fetch || fetch)(url).then(response => {
                    if (!response.ok) throw new Error('유형 사전 조회 실패');
                    return response.json();
                }).then(data => Model.createTypeLabelOf(data));
            }
            taxonomy = taxonomy.then(labelOf => {
                if (typeof labelOf !== 'function') { taxonomy = null; return null; }
                return labelOf;
            }).catch(() => { taxonomy = null; return null; });
        }
        return taxonomy;
    }

    function open(initialFile = '', initialStudent = null) {
        reportCenterExitSchoolExamPrintMode();
        const title = initialFile ? '시험지 분석표' : '출제 결과 상담';
        if (reportCenterShowWideModal(title, '<div id="archive-counsel-center" class="ac-center"></div>') === false) return;
        const host = document.getElementById('archive-counsel-center');
        if (host) mount(host, state.db, path => api.get(path), (path, body) => api.post(path, body), initialFile, initialStudent);
    }

    function openFromArchive() {
        const query = new URLSearchParams(root.location.search);
        const file = query.get('examAnalysis');
        if (file) {
            open(file);
            return;
        }
        const target = {
            classId: query.get('counselClass'),
            assignmentId: query.get('counselAssignment'),
            sessionId: query.get('counselSession'),
            studentId: query.get('counselStudent')
        };
        if (Object.values(target).every(Boolean)) open('', target);
    }

    function mount(host, db, request, write, initialFile, initialStudent) {
        let linkedFile = initialFile;
        let studentLinkStatus = initialStudent ? '학생 상담지를 불러오는 중입니다.' : '';
        const linked = Boolean(initialFile || initialStudent);
        const appendices = new Map();
        const study = new WeakMap(); // never included in a publication or printout
        const comparisons = new Map();
        let growthOpen = false;
        const ratesBySession = new Map();
        const raw = new Map((db.class_exam_assignments || []).map(row => [String(row.id), row]));
        const packs = new Map();
        const pending = new Map();
        const failures = new Set();
        let groups = [];
        let catalog = [];
        let catalogError = false;
        let limit = pageSize;
        let group = null;
        let assignment = null;
        let sessionId = '';
        let rosterStudentId = '';
        let tab = 'analysis';
        let questionNo = 0;
        let selectedBank = null;
        let previousBank = null;
        let labels = null;
        let bankStatus = '';
        let refreshError = false;
        let discoveringGrade = false;
        let gradeError = false;
        let gradeRequest = 0;
        let gradeAnalysis = null;
        let paperRequest = 0;
        let starting = true;
        let publicationOpen = null;
        let historyOpen = false;
        let publicationLoading = false;
        let publicationRequest = 0;
        let disposed = false;
        const filters = { grade: '', school: '', year: '', kind: '' };

        const finder = '<div class="find-search-row"><input type="search" data-ac-search aria-label="시험 검색" placeholder="학교명 또는 시험 이름 검색" autocomplete="off"></div>' +
            '<div class="find-grades" role="group" aria-label="학년">' + ['', ...grades].map(grade =>
                '<button type="button" class="find-grade" data-grade="' + grade + '" data-ac-action="grade" data-value="' + grade +
                '" aria-pressed="' + !grade + '">' + (grade || '전체') + '</button>').join('') + '</div>' +
            '<div class="find-more-fields">' +
            '<label class="finder-field"><span>학교</span><select data-ac-select="school"></select></label>' +
            '<label class="finder-field"><span>연도</span><select data-ac-select="year"></select></label>' +
            '<label class="finder-field"><span>자료 구분</span><select data-ac-select="kind"></select></label></div>' +
            '<div class="find-resultbar"><h2>등록 시험지</h2><span data-ac-count role="status"></span></div>' +
            '<div class="exam-rows" data-ac-exams aria-label="등록 시험지 목록"></div>';
        host.innerHTML = '<section class="ac-finder find-panel" aria-label="상담할 시험 찾기">' +
            (linked ? '<details class="find-more" data-ac-linked-finder><summary>다른 시험지 찾기</summary>' +
                '<div class="find-panel">' + finder + '</div></details>' : finder) +
            '<label class="finder-field" data-ac-assignment-label hidden><span>반 · 출제 회차</span><select data-ac-select="assignment"></select></label></section>' +
            '<div class="ac-tabs" role="tablist" aria-label="결과 보기" hidden>' +
            tabKeys.map(key => '<button type="button" role="tab" id="ac-tab-' + key + '" aria-controls="ac-panel" data-ac-action="tab" data-value="' +
                key + '">' + tabs[key] + '</button>').join('') + '</div>' +
            '<div class="ac-live" role="status" aria-live="polite"></div><div id="ac-panel" role="tabpanel" hidden></div>' +
            '<details class="ac-legacy find-more"><summary>기타 리포트</summary>' + action('리포트 센터 열기', 'legacy') + '</details>';

        const find = selector => host.querySelector(selector);
        const valueOf = type => find('[data-ac-select="' + type + '"]');
        const linkedFinder = find('[data-ac-linked-finder]');
        const panel = find('#ac-panel');
        const live = find('.ac-live');
        const documents = root.ArchiveCounselStore.create((method, path, body) => method === 'GET'
            ? request(path) : write(path, body), context => {
                if (disposed || !host.isConnected || tab !== 'student' ||
                    root.ArchiveCounselStore.keyOf(context) !== root.ArchiveCounselStore.keyOf(selectedContext() || {})) return;
                if (document.activeElement?.matches('[data-ac-memo]')) {
                    const field = document.activeElement;
                    const value = documents.state(context).memo;
                    if (field.value !== value) field.value = value;
                    updateSaveControls();
                }
                else render();
            });
        const beforeUnload = event => {
            if (!documents.hasUnsaved()) return;
            event.preventDefault();
            event.returnValue = '';
        };
        root.addEventListener('beforeunload', beforeUnload);
        const releaseEscape = typeof registerEscapeLayer === 'function'
            ? registerEscapeLayer(() => reportCenterCloseWideOverlay()) : null;
        const observer = typeof MutationObserver === 'function' ? new MutationObserver(() => {
            if (!host.isConnected) dispose();
        }) : null;
        if (host.parentNode) observer?.observe(host.parentNode, { childList: true });
        function dispose() {
            disposed = true;
            root.removeEventListener('beforeunload', beforeUnload);
            releaseEscape?.();
            observer?.disconnect();
            host.archiveCounselBeforeClose = null;
        }
        host.archiveCounselBeforeClose = () => {
            if (documents.hasUnsaved() && !root.confirm('저장하지 않은 상담 의견이나 확인 중인 발행 요청이 있습니다. 이 화면을 닫을까요?')) return false;
            dispose();
            return true;
        };

        function selectStudent(id) {
            resetPublication();
            sessionId = id;
            rosterStudentId = '';
            questionNo = 0;
            tab = 'student';
            updateAssignmentOptions();
            render();
            loadDraft();
            if (growthOpen) void loadGrowth();
            void loadAppendixRates(selectedContext());
        }

        function selectedContext() {
            const session = selectedPack()?.submitted.find(row => row.id === sessionId);
            return session && { session_id: session.id, assignment_id: assignment.id, student_id: session.studentId };
        }
        function resetPublication() {
            publicationRequest++;
            publicationOpen = null;
            publicationLoading = false;
            historyOpen = false;
        }
        function documentState() {
            const context = selectedContext();
            return context ? documents.state(context) : null;
        }
        function selectedAppendix() {
            const rows = appendices.get(sessionId);
            // Current previews follow the same labels as the other tables even
            // when taxonomy arrives after the checkbox was selected. Issued
            // snapshots take their separate, unchanged saved.appendix path.
            return rows && selectedBank?.length
                ? Model.appendixRows(Model.sourceQuestions(selectedBank, labels, group.file), appendixRateState().rates)
                : rows;
        }
        function appendixRateState(key = sessionId) {
            return ratesBySession.get(key) || { status: 'idle' };
        }
        function appendixReady() {
            return !selectedAppendix() || appendixRateState().status === 'ready';
        }
        function confirmAppendixReady() {
            if (appendixReady()) return true;
            live.textContent = appendixRateState().status === 'error'
                ? '정답률을 불러오지 못했습니다. 다시 불러온 뒤 부록을 인쇄하거나 발행해 주세요.'
                : '정답률을 불러온 뒤 부록을 인쇄하거나 발행할 수 있습니다.';
            return false;
        }
        function appendixPreview() {
            if (!selectedAppendix()) return '';
            return appendixReady() ? View.analysisAppendix(group, selectedAppendix())
                : '<p class="ac-state" role="status">정답률을 불러오면 시험지 분석표를 표시합니다.</p>';
        }

        function saveControls() {
            const row = documentState();
            if (!row) return '';
            const locked = documents.busy(row) || results()?.session.archived;
            const ready = appendixReady();
            const controls = View.counselToolbar({ status: row.status, historyOpen, canPrint: ready,
                canSave: row.loaded && !locked && (documents.dirty(row) || !row.version),
                canPublish: row.loaded && !locked && ready, message: row.message,
                subtext: row.pendingPublication ? '같은 요청으로 발행 결과를 다시 확인합니다.' :
                    row.updatedAt ? '마지막 저장 ' + new Date(row.updatedAt).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }) : '이 학생의 이번 응시에 저장합니다.' });
            const conflict = row.remote ? '<section class="ac-state" role="status"><b>현재 저장된 의견</b><p class="ac-preserve">' +
                esc(row.remote.memo || '작성된 의견 없음') + '</p><div class="ac-actions">' +
                action('내 의견으로 저장', 'keep-local') + action('저장된 의견 사용', 'use-saved') + '</div></section>' : '';
            const retry = !row.loaded && row.status === 'error' ? action('저장된 상담 다시 불러오기', 'reload-draft') : '';
            return controls + conflict + retry;
        }
        function updateSaveControls() {
            const target = find('[data-ac-counsel-tools]');
            if (target) target.innerHTML = saveControls();
        }
        function loadDraft() {
            const context = selectedContext();
            if (context) void documents.load(context).catch(() => {});
        }

        function rememberStudy(pack, payload) {
            const { self_study, self_study_available, review, review_available } = payload;
            study.set(pack, { self_study, self_study_available, review, review_available });
        }

        function growthPanel(entry, row) {
            const key = documents.keyOf(selectedContext());
            return Growth.panel(entry, study.get(entry.pack), comparisons.get(key), esc,
                row.loaded && !documents.busy(row) && !row.remote && !row.pendingPublication);
        }

        async function loadGrowth(retry = false) {
            const context = selectedContext();
            if (!Growth || !context || results()?.session.archived || publicationOpen) return;
            const key = documents.keyOf(context);
            if (comparisons.get(key)?.status === 'loading' || (!retry && comparisons.has(key))) return;
            const pendingGrowth = { status: 'loading' };
            comparisons.set(key, pendingGrowth);
            const refresh = () => {
                if (disposed || !host.isConnected || !growthOpen || tab !== 'student' || publicationOpen ||
                    key !== documents.keyOf(selectedContext() || {})) return;
                const target = find('[data-ac-growth]');
                if (target) target.innerHTML = growthPanel(results(), documentState());
            };
            refresh();
            try {
                const reply = await request('counsel-reports/growth?' + new URLSearchParams(context));
                if (comparisons.get(key) !== pendingGrowth) return;
                if (['forbidden','not_found','unauthorized','growth_unavailable'].includes(reply?.code || reply?.error)) {
                    comparisons.set(key, { status: 'restricted' });
                } else if (Growth.matches(reply, context)) comparisons.set(key, reply.growth);
                else comparisons.set(key, { status: 'error' });
            } catch {
                if (comparisons.get(key) !== pendingGrowth) return;
                comparisons.set(key, { status: 'error' });
            }
            refresh();
        }

        async function loadAppendixRates(context, retry = false) {
            if (!context || !hasSource(group.file)) return;
            const key = context.session_id;
            const current = appendixRateState(key);
            if (current.status === 'loading' || !retry && current.status !== 'idle') return;
            ratesBySession.set(key, { status: 'loading' });
            render();
            try {
                const reply = await request('counsel-reports/academy-rates?' + new URLSearchParams(context));
                if (!reply?.success || !Array.isArray(reply.rates) || !reply.rates.every(row =>
                    Number.isInteger(row?.ordinal) && row.ordinal > 0 && Number.isInteger(row.correct_rate) &&
                    row.correct_rate >= 0 && row.correct_rate <= 100)) throw new Error('정답률 조회 실패');
                const rates = new Map(reply.rates.map(row => [row.ordinal, row.correct_rate]));
                // An empty successful response means no recorded marks; a failed request does not.
                ratesBySession.set(key, { status: 'ready', rates });
                if (appendices.has(key)) appendices.set(key, Model.appendixRows(appendices.get(key), rates));
            } catch {
                ratesBySession.set(key, { status: 'error' });
            } finally {
                if (!disposed && tab === 'student' && sessionId === key) render();
            }
        }

        function updateGroups() {
            groups = Model.examGroups([...raw.values()], db.classes, catalog, initialStudent?.assignmentId);
            if (group) {
                group = groups.find(row => row.file === group.file) || group;
                assignment = group.assignments.find(row => row.id === assignment?.id) || group.assignments[0] || null;
                if (!assignment) tab = 'analysis';
            }
            updateExamOptions();
            updateAssignmentOptions();
        }

        function setFilterOptions(key, rows, all, format, sort) {
            const select = valueOf(key);
            const values = [...new Set(rows.map(row => String(row[key] || '')).filter(Boolean))].sort(sort);
            if (!values.includes(filters[key])) filters[key] = '';
            select.innerHTML = '<option value="">' + all + '</option>' + values.map(value =>
                '<option value="' + esc(value) + '">' + esc(format(value)) + '</option>').join('');
            select.value = filters[key];
            select.disabled = !values.length;
        }

        function updateExamOptions() {
            setFilterOptions('kind', groups, '전체 자료', value => value, (a, b) => a.localeCompare(b, 'ko'));
            const byGrade = groups.filter(row => (!filters.grade || row.grade === filters.grade) &&
                (!filters.kind || row.kind === filters.kind));
            setFilterOptions('school', byGrade, '전체 학교', value => value, (a, b) => a.localeCompare(b, 'ko'));
            const bySchool = byGrade.filter(row => !filters.school || row.school === filters.school);
            setFilterOptions('year', bySchool, '전체 연도', value => value + '년', (a, b) => Number(b) - Number(a));
            const tokens = find('[data-ac-search]').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
            const filtered = bySchool.filter(row => (!filters.year || String(row.year) === filters.year) &&
                tokens.every(token => ([row.year, row.title, row.school, row.grade, row.subject, row.kind].join(' ') + ' ' + row.assignments.map(item => item.title + ' ' + item.className).join(' ')).toLowerCase().includes(token)));
            if (group && !filtered.some(row => row.file === group.file)) chooseExam(null);
            find('[data-ac-count]').textContent = starting && !groups.length ? '' : filtered.length + '개';
            const list = find('[data-ac-exams]');
            const offset = group ? list.scrollTop : 0;
            list.innerHTML = filtered.slice(0, limit).map(row => {
                const selected = row.file === group?.file;
                return '<button type="button" class="exam-row' + (selected ? ' selected' : '') +
                    '" data-grade="' + esc(row.grade) + '" data-ac-action="exam" data-value="' + esc(row.file) + '" aria-pressed="' + selected +
                    '"><span class="exam-row-spine"><span class="exam-row-year">' + esc(row.year || '–') + '</span><span class="exam-row-grade">' +
                    esc(row.grade || '학년 미상') + '</span></span><span class="exam-row-main"><b class="exam-row-title">' + esc(row.year ? row.title.replace(/^\d{4}년 /, '') : row.title) +
                    '</b><span class="exam-row-meta">' + esc([row.kind, row.count ? row.count + '문항' : '',
                        row.assignments.length ? '출제 ' + row.assignments.length + '회' : ''].filter(Boolean).join(' · ')) +
                    '</span></span><span class="exam-row-state">' + (selected ? '선택됨' : '분석 보기') + '</span></button>';
            }).join('') || '<p class="ac-empty">' + (starting ? '등록 시험지를 불러오는 중입니다.' :
                groups.length ? '조건에 맞는 시험지가 없습니다.' : '확인할 수 있는 시험지가 없습니다.') + '</p>';
            if (filtered.length > limit) list.insertAdjacentHTML('beforeend', action('시험지 더 보기', 'more'));
            list.scrollTop = offset;
        }

        function updateAssignmentOptions() {
            find('[data-ac-assignment-label]').hidden = !assignment || tab === 'analysis';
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
                rememberStudy(pack, data);
                packs.set(row.id, pack);
                if (refresh) {
                    for (const session of pack.submitted) comparisons.delete(documents.keyOf({
                        session_id: session.id, assignment_id: row.id, student_id: session.studentId
                    }));
                    if (growthOpen && tab === 'student' && selectedPack() === pack) void loadGrowth();
                }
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

        async function discover() {
            const reply = await request('class-exam-assignments/recent-summary?limit=1000');
            if (reply?.success !== true || !Array.isArray(reply.assignments)) return false;
            for (const row of reply.assignments) {
                const id = String(row.id);
                raw.set(id, { ...raw.get(id), ...row });
            }
            updateGroups();
            return true;
        }

        function chooseExam(file, assignmentId) {
            const requestId = ++paperRequest;
            group = groups.find(row => row.file === file) || null;
            selectedBank = null;
            previousBank = null;
            bankStatus = '';
            tab = group && !hasSource(group.file) ? 'student' : 'analysis';
            chooseAssignment(assignmentId || group?.assignments[0]?.id);
            if (!group) return;
            const key = group.file;
            bankStatus = hasSource(key) ? '문항 분석을 불러오는 중입니다.' : '';
            render();
            readBank(key).then(bank => {
                if (!host.isConnected || paperRequest !== requestId) return;
                selectedBank = bank;
                bankStatus = bank || !hasSource(key) ? '' : '문항 원본을 불러오지 못했습니다.';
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
            resetPublication();
            gradeRequest++;
            discoveringGrade = false;
            gradeError = false;
            gradeAnalysis = null;
            assignment = group?.assignments.find(row => row.id === id) || null;
            sessionId = '';
            rosterStudentId = '';
            questionNo = 0;
            if (assignment && (tab === 'student' || tab === 'class')) void loadPack(assignment);
            updateAssignmentOptions();
            render();
        }

        function visibleTabs() {
            if (!group) return [];
            if (!hasSource(group.file)) return tabKeys.slice(1);
            return assignment ? tabKeys : ['analysis'];
        }

        function showTab(key) {
            if (!visibleTabs().includes(key)) return;
            tab = key;
            updateAssignmentOptions();
            if (tab === 'grade') void loadGrade();
            else if (tab !== 'analysis' && assignment && !selectedPack() && !failures.has(assignment.id)) void loadPack(assignment);
            render();
        }

        async function loadGrade(refresh = false) {
            if (!assignment || (!refresh && (gradeAnalysis || discoveringGrade))) return;
            const requestId = ++gradeRequest;
            discoveringGrade = true;
            gradeError = false;
            if (!hasSource(assignment.file)) void loadPack(assignment);
            render();
            try {
                const result = await request('counsel-reports/grade-analysis?' + new URLSearchParams({ assignment_id: assignment.id }));
                if (!host.isConnected || gradeRequest !== requestId) return;
                if (result?.success !== true || !Array.isArray(result.report?.questions)) throw new Error('학년 집계 조회 실패');
                gradeAnalysis = result;
            } catch {
                if (gradeRequest === requestId) {
                    gradeError = true;
                    gradeAnalysis = null;
                }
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
            const school = typeof reportCenterResolveExamScore === 'function'
                ? reportCenterResolveExamScore({ id: session.studentId },
                    { student_id: session.studentId, class_id: pack.assignment.classId,
                        exam_title: group.title, exam_date: session.date, archive_file: group.file }, group.file)
                : null;
            const entry = Model.analyzeStudent(pack, session, selectedBank, labels);
            if (['manual', 'ledger'].includes(school?.source)) entry.session = {
                ...session, school_exam_score: school.score, school_exam_score_source: school.source
            };
            return entry;
        }

        function studentList(pack, showRoster = false) {
            const roster = showRoster ? Model.studentRoster(assignment, db, pack) : null;
            const attempts = roster ? roster.flatMap(row => row.sessions.length ? row.sessions : [row]) : pack.submitted;
            const duplicates = new Map();
            for (const row of pack.submitted) duplicates.set(row.studentId, (duplicates.get(row.studentId) || 0) + 1);
            return '<aside class="ac-students"><h3>학생 <small>' + (roster ? roster.length + '명 · ' : '') + pack.submitted.length + '건 제출</small></h3>' +
                (attempts.map(row => !row.id ? '<button type="button" data-ac-action="roster-student" data-value="' + esc(row.studentId) +
                    '" aria-pressed="' + (row.studentId === rosterStudentId) + '"><b>' + esc(row.name) + '</b><span>이번 회차 기록 없음</span></button>' :
                    '<button type="button" data-ac-action="student" data-value="' + esc(row.id) +
                    '" aria-pressed="' + (row.id === sessionId) + '"><b>' + esc(row.name) +
                    '</b><span>' + (row.archived ? '열람용' : '결과 보기') +
                    (duplicates.get(row.studentId) > 1 ? ' · ' + esc((row.stamp || row.date).replace('T', ' ').slice(0, 16)) : '') + '</span></button>').join('') ||
                    '<p class="ac-muted">' + (roster ? '표시할 학생이 없습니다.' : '아직 확인된 제출이 없습니다.') + '</p>') +
                (!roster && pack.pending.length ? '<details><summary>결과 기록 없는 학생 ' + pack.pending.length + '명</summary><p>' +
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
            const type = question.type;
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
            const links = !hasSource(assignment.file) ? '' : '<div class="ac-actions"><a target="_blank" rel="noopener" href="' +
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
            if (entry && publicationOpen) {
                const saved = publicationOpen.snapshot;
                return '<div class="ac-student-view">' + studentList(pack, true) + '<div class="ac-result">' +
                    View.publicationToolbar({ createdAt: publicationOpen.created_at, canRestore: !entry.session.archived }) +
                    View.attemptPage(saved.group, saved.entry, saved.memo, false) +
                    View.examPage(saved.group, saved.entry, null, null, false, saved.profiles) +
                    View.analysisAppendix(saved.group, saved.appendix) + '</div></div>';
            }
            const row = documentState();
            const rateStatus = appendixRateState().status;
            return '<div class="ac-student-view">' + studentList(pack, true) + '<div class="ac-result">' +
                (entry ? '<div data-ac-counsel-tools>' + saveControls() + '</div>' +
                    (Growth && !entry.session.archived ? '<div class="ac-growth"><button type="button" class="ac-button" data-ac-action="growth" aria-expanded="' +
                        growthOpen + '" aria-controls="ac-growth-body">학생 성장 · 28일 비교와 오답 복습 ' + (growthOpen ? '접기' : '보기') +
                        '</button><section id="ac-growth-body" data-ac-growth' + (growthOpen ? '>' + growthPanel(entry, row) : ' hidden>') + '</section></div>' : '') +
                    (hasSource(group.file) ? '<div class="ac-actions ac-output-options">' +
                        action('시험지 분석표 보기', 'tab', 'analysis') +
                        '<label><input type="checkbox" data-ac-appendix' + (selectedAppendix() ? ' checked' : '') +
                        (!selectedBank?.length || rateStatus === 'loading' || row.pendingPublication ? ' disabled' : '') +
                        '> 시험지 분석표 첨부</label>' +
                        (rateStatus === 'loading' ? '<small role="status">정답률 불러오는 중</small>' :
                            rateStatus === 'error' ? '<small>정답률을 불러오지 못했습니다.</small>' +
                                action('정답률 다시 불러오기', 'reload-rates') : '') + '</div>' : '') +
                    (historyOpen ? View.publicationList(row.published.map(item => ({ ...item, createdAt: item.created_at }))) : '') +
                    (publicationLoading ? '<p class="ac-state" role="status">보관한 발행본을 불러오는 중입니다.</p>' : '') +
                    '<section class="ac-question-detail" aria-live="polite" tabindex="-1"></section>' +
                    View.attemptPage(group, entry, row.memo, true) +
                    '<label class="ac-memo">선생님 의견 <small>상담 저장을 누르면 이번 응시에 보관됩니다.</small><textarea data-ac-memo maxlength="180" rows="2"' +
                    (entry.session.archived ? ' readonly' : '') + '>' + esc(row.memo) + '</textarea></label>' +
                    (hasSource(group.file) && bankStatus.includes('불러오는 중')
                        ? '<p class="ac-state" role="status">시험지 분석을 불러오는 중입니다.</p>'
                        : View.examPage(group, entry, selectedBank, previousBank, true)) +
                    '<div data-ac-appendix-preview>' + appendixPreview() + '</div>'
                    : '<p class="ac-empty">' + (rosterStudentId ? '이 학생의 이번 회차는 제출 미확인입니다. 미응시를 오답으로 계산하지 않습니다.' :
                        '학생을 선택하면 상담지가 표시됩니다.') + '</p>') + '</div></div>';
        }

        function groupView() {
            if (tab === 'grade' && (discoveringGrade || !gradeAnalysis)) {
                return '<p class="ac-empty">' + (discoveringGrade ? 'APMS 전체 학년 결과를 불러오는 중입니다.' :
                    'APMS 전체 학년 결과를 확인할 수 없습니다.') + '</p>';
            }
            const pack = selectedPack();
            const grade = tab === 'grade' ? gradeAnalysis : null;
            const report = grade?.report || Model.aggregate([pack]);
            const caption = grade ? 'APMS 전체 ' + grade.grade + ' · 결과가 있는 ' + grade.classCount + '개 반'
                : assignment.className + ' · ' + assignment.date;
            return '<div class="ac-actions">' + action(tabs[tab] + ' 분석 인쇄', 'print', '', true) + '</div>' +
                View.groupPaper(group, tabs[tab], caption, report, pack, selectedBank, labels) +
                (!grade && pack ? studentList(pack) : '');
        }

        function render() {
            if (!host.isConnected) return;
            const available = visibleTabs();
            find('.ac-tabs').hidden = !available.length;
            panel.hidden = !group;
            for (const button of host.querySelectorAll('[role="tab"]')) {
                button.hidden = !available.includes(button.dataset.value);
                const active = button.dataset.value === tab;
                button.setAttribute('aria-selected', String(active));
                button.tabIndex = active ? 0 : -1;
            }
            panel.setAttribute('aria-labelledby', 'ac-tab-' + tab);
            if (studentLinkStatus) live.textContent = studentLinkStatus;
            else if (catalogError) live.innerHTML = '등록 시험지 목록을 불러오지 못했습니다. ' + action('목록 다시 불러오기', 'catalog');
            else live.textContent = linkedFile && !group ? '시험지 분석표를 불러오는 중입니다.' : '';
            if (!group) {
                if (!studentLinkStatus && !linkedFile && !catalogError && refreshError) live.textContent = '최신 출제 이력을 불러오지 못했습니다.';
                panel.replaceChildren();
                return;
            }
            if (tab === 'analysis') {
                panel.innerHTML = selectedBank
                    ? '<div class="ac-actions"><a target="_blank" rel="noopener" href="' + esc(sourceUrl(group.file, 'exam')) +
                        '">시험지 열기</a>' + action('분석표 인쇄', 'print', '', true) + '</div>' +
                        View.sourcePaper(group, selectedBank, previousBank, labels)
                    : '<div class="ac-empty" role="status">' + esc(bankStatus || '시험지 분석을 불러오는 중입니다.') +
                        (bankStatus.includes('못했습니다') ? ' ' + action('재시도', 'reload-exam') : '') + '</div>';
                return;
            }
            const pack = selectedPack();
            const loading = tab === 'grade' ? discoveringGrade : pending.has(assignment.id);
            const failed = tab === 'grade' ? gradeError : failures.has(assignment.id);
            live.innerHTML = (loading ? '결과를 불러오는 중입니다. ' : '') + esc(bankStatus) +
                (failed ? ' 일부 결과를 불러오지 못했습니다. ' : '') +
                (loading ? '' : action(failed ? '다시 불러오기' : '결과 새로고침', 'retry'));
            if (!pack && tab !== 'grade') {
                panel.innerHTML = '<p class="ac-empty">' + (loading ? '출제 결과를 불러오는 중입니다.' : '출제 결과를 확인할 수 없습니다.') + '</p>';
                return;
            }
            const active = document.activeElement;
            const editing = active?.matches('[data-ac-memo]');
            const excerpt = editing ? [active.selectionStart, active.selectionEnd] : null;
            const focus = host.contains(active) && active?.dataset.acAction
                ? { action: active.dataset.acAction, value: active.dataset.value || '' } : null;
            panel.innerHTML = tab === 'student' ? studentView(pack) : groupView();
            const memoField = excerpt && find('[data-ac-memo]');
            if (memoField) {
                memoField.focus({ preventScroll: true });
                memoField.setSelectionRange(...excerpt);
            } else if (focus) {
                [...host.querySelectorAll('[data-ac-action]')].find(button =>
                    button.dataset.acAction === focus.action && (button.dataset.value || '') === focus.value)?.focus({ preventScroll: true });
            }
            if (tab === 'student' && !publicationOpen) renderQuestion(results());
        }

        function print() {
            const entry = tab === 'student' ? results() : null;
            if (tab === 'student' && (!entry || !publicationOpen && !confirmAppendixReady())) return;
            const focused = document.activeElement;
            const page = document.createElement('div');
            page.id = 'ac-print-root';
            page.className = 'ac-center';
            const saved = publicationOpen?.snapshot;
            page.innerHTML = saved && entry ? View.attemptPage(saved.group, saved.entry, saved.memo, false) +
                View.examPage(saved.group, saved.entry, null, null, false, saved.profiles) :
                entry ? View.attemptPage(group, entry, documentState().memo, false) +
                    View.examPage(group, entry, selectedBank, previousBank, false) : panel.querySelector('.ac-group-paper, .ac-source-paper')?.outerHTML || '';
            if (entry) page.insertAdjacentHTML('beforeend', saved
                ? View.analysisAppendix(saved.group, saved.appendix)
                : View.analysisAppendix(group, selectedAppendix()));
            if (!page.innerHTML) return;
            page.querySelectorAll('details').forEach(detail => { detail.open = true; });
            function clear() {
                page.remove();
                document.body.classList.remove('ac-printing');
                if (focused?.isConnected) focused.focus({ preventScroll: true });
            }
            document.getElementById(page.id)?.remove();
            document.body.append(page);
            document.body.classList.add('ac-printing');
            root.addEventListener('afterprint', clear, { once: true });
            root.requestAnimationFrame(() => root.print());
        }

        host.addEventListener('input', event => {
            if (event.target.matches('[data-ac-search]')) {
                limit = pageSize;
                updateExamOptions();
            }
            const context = selectedContext();
            if (event.target.matches('[data-ac-memo]') && context) documents.edit(context, event.target.value);
        });
        host.addEventListener('change', event => {
            const select = event.target;
            if (select.matches('[data-ac-appendix]')) {
                if (select.checked && selectedBank?.length) {
                    const rows = Model.sourceQuestions(selectedBank, labels, group.file);
                    appendices.set(sessionId, Model.appendixRows(rows, appendixRateState().rates));
                } else {
                    appendices.delete(sessionId);
                }
                find('[data-ac-appendix-preview]').innerHTML = appendixPreview();
                updateSaveControls();
                if (selectedAppendix() && appendixRateState().status === 'idle') void loadAppendixRates(selectedContext());
                return;
            }
            const key = select.dataset.acSelect;
            if (Object.hasOwn(filters, key)) {
                filters[key] = select.value;
                limit = pageSize;
                updateExamOptions();
            }
            if (select.dataset.acSelect === 'assignment') {
                chooseAssignment(select.value);
                if (tab === 'grade') void loadGrade();
            }
        });
        host.addEventListener('keydown', event => {
            if (event.target.getAttribute('role') !== 'tab' || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            const available = visibleTabs();
            const i = available.indexOf(tab);
            const offset = event.key === 'ArrowLeft' ? -1 : 1;
            const target = event.key === 'Home' ? available[0] : event.key === 'End' ? available.at(-1) : available[(i + offset + available.length) % available.length];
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
            if (acAction === 'legacy') openReportCenterHome();
            if (acAction === 'catalog') void loadCatalog();
            if (acAction === 'reload-exam') chooseExam(group.file);
            if (acAction === 'more') {
                const next = limit;
                limit += pageSize;
                updateExamOptions();
                find('[data-ac-exams]').querySelectorAll('[data-ac-action="exam"]')[next]?.focus();
            }
            if (acAction === 'grade') {
                limit = pageSize;
                filters.grade = value === filters.grade ? '' : value;
                for (const chip of host.querySelectorAll('[data-ac-action="grade"]')) {
                    chip.setAttribute('aria-pressed', String(chip.dataset.value === filters.grade));
                }
                updateExamOptions();
            }
            if (acAction === 'exam') {
                studentLinkStatus = '';
                linkedFile = '';
                if (value !== group?.file) chooseExam(value);
                else if (tab !== 'analysis') showTab('analysis');
                if (linkedFinder) linkedFinder.open = false;
                updateExamOptions();
                find('.ac-tabs button[aria-selected="true"]')?.focus();
            }
            if (acAction === 'tab') {
                showTab(value);
                find('#ac-tab-' + value)?.focus({ preventScroll: true });
            }
            if (acAction === 'student') {
                selectStudent(value);
                [...host.querySelectorAll('[data-ac-action="student"]')].find(row => row.dataset.value === value)?.focus({ preventScroll: true });
            }
            if (acAction === 'roster-student') {
                resetPublication();
                sessionId = '';
                rosterStudentId = value;
                questionNo = 0;
                render();
            }
            if (acAction === 'retry') {
                if (tab === 'grade') void loadGrade(true);
                else { void loadPack(assignment, true); render(); }
            }
            if (acAction === 'copy') {
                const entry = results();
                if (entry) {
                    const saved = publicationOpen?.snapshot;
                    const message = saved ? Model.parentMessage(saved.group, saved.entry, saved.memo) :
                        Model.parentMessage(group, entry, documentState().memo);
                    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(message).then(
                        () => { live.textContent = '상담 문구를 복사했습니다.'; },
                        () => { live.textContent = '복사하지 못했습니다. 결과표의 상담 문구를 직접 선택해 주세요.'; }
                    );
                    else live.textContent = '결과표의 상담 문구를 직접 선택해 복사해 주세요.';
                }
            }
            const context = selectedContext();
            if (acAction === 'growth' && context && !publicationOpen) {
                growthOpen = !growthOpen;
                render();
                if (growthOpen) void loadGrowth();
                find('[data-ac-action="growth"]')?.focus({ preventScroll: true });
            }
            if (acAction === 'growth-retry') void loadGrowth(true);
            if (acAction === 'growth-add' && context && growthOpen && !publicationOpen) {
                const entry = results();
                const row = documentState();
                if (!entry || entry.session.archived || !row.loaded || documents.busy(row) || row.remote || row.pendingPublication) return;
                const text = Growth.memo(entry, Growth.analyze(entry, study.get(entry.pack)), comparisons.get(documents.keyOf(context)));
                const combined = [row.memo, text].filter(Boolean).join('\n');
                if (!text || row.memo.includes(text)) live.textContent = '이미 의견에 있는 문구입니다.';
                else if (combined.length > 180) live.textContent = '의견이 180자를 넘습니다. 기존 의견을 유지했습니다. 필요한 문장만 선택해 주세요.';
                else {
                    documents.edit(context, combined);
                    find('[data-ac-memo]')?.focus();
                    live.textContent = '선생님 의견에 추가했습니다. 확인 후 상담 저장을 눌러 주세요.';
                }
            }
            if (acAction === 'reload-rates') void loadAppendixRates(context, true);
            if (acAction === 'save' && context) void documents.save(context).catch(() => {});
            if (acAction === 'publish' && context) {
                if (!confirmAppendixReady()) return;
                const entry = results();
                if (entry && !entry.session.archived) {
                    const snapshot = Model.publicationSnapshot(group, entry, selectedBank, previousBank,
                        documentState().memo, selectedAppendix());
                    void documents.publish(context, snapshot).catch(() => {});
                }
            }
            if (acAction === 'reload-draft' && context) void documents.load(context, true).catch(() => {});
            if (acAction === 'keep-local' && context && documents.resolveConflict(context, false)) {
                void documents.save(context).catch(() => {});
            }
            if (acAction === 'use-saved' && context) documents.resolveConflict(context, true);
            if (acAction === 'history' && context) {
                historyOpen = !historyOpen;
                render();
            }
            if (acAction === 'open-publication' && context) {
                const requestId = ++publicationRequest;
                publicationLoading = true;
                render();
                void documents.publication(context, value).then(saved => {
                    if (disposed || requestId !== publicationRequest ||
                        documents.keyOf(context) !== documents.keyOf(selectedContext() || {})) return;
                    publicationOpen = saved;
                    publicationLoading = false;
                    render();
                    find('[data-ac-action="current"]')?.focus({ preventScroll: true });
                }).catch(() => {
                    if (disposed || requestId !== publicationRequest) return;
                    publicationLoading = false;
                    render();
                    live.textContent = '발행본을 불러오지 못했습니다. 이전 발행본에서 다시 선택해 주세요.';
                });
            }
            if (acAction === 'current') {
                publicationOpen = null;
                render();
                find('[data-ac-action="history"]')?.focus({ preventScroll: true });
            }
            if (acAction === 'restore' && context && publicationOpen && !results()?.session.archived) {
                const row = documentState();
                if (documents.dirty(row) && row.memo !== publicationOpen.snapshot.memo &&
                    !root.confirm('작성 중인 의견을 이 발행본의 의견으로 바꿀까요?')) return;
                documents.edit(context, publicationOpen.snapshot.memo);
                publicationOpen = null;
                historyOpen = false;
                render();
                find('[data-ac-memo]')?.focus({ preventScroll: true });
            }
            if (acAction === 'print') print();
        });
        async function loadCatalog() {
            starting = true;
            catalogError = false;
            try {
                catalog = await registeredExams();
            } catch {
                catalogError = true;
            } finally {
                starting = false;
                if (host.isConnected) {
                    const prior = group?.previousFile;
                    updateGroups();
                    if (linkedFile && !catalogError) {
                        if (groups.some(row => row.file === linkedFile && row.file.startsWith('original/'))) {
                            chooseExam(linkedFile);
                            updateExamOptions();
                            find('#ac-tab-analysis')?.focus({ preventScroll: true });
                        } else {
                            linkedFinder.open = true;
                            toast('연결된 시험지를 등록 목록에서 찾지 못했습니다.', 'warn');
                        }
                        linkedFile = '';
                    } else if (group?.previousFile && prior !== group.previousFile && tab === 'analysis') {
                        chooseExam(group.file);
                    }
                    render();
                }
            }
        }

        async function loadLinkedStudent(target, catalogLoaded) {
            try {
                const query = new URLSearchParams({ class: target.classId, assignment: target.assignmentId });
                const [reply] = await Promise.all([request('exam-sessions/by-class?' + query), catalogLoaded]);
                if (!host.isConnected || !studentLinkStatus) return;
                const rawAssignment = reply?.success === true && reply.assignments?.find(row =>
                    String(row.id) === target.assignmentId && String(row.class_id) === target.classId);
                if (!rawAssignment) throw new Error('출제 회차 미확인');
                raw.set(target.assignmentId, rawAssignment);
                updateGroups();
                const targetGroup = groups.find(row => row.assignments.some(item => item.id === target.assignmentId));
                const targetAssignment = targetGroup?.assignments.find(item => item.id === target.assignmentId);
                if (!targetAssignment) throw new Error('상담 가능한 출제 회차 미확인');
                const pack = Model.buildPack(reply, targetAssignment, db.students);
                if (!pack.submitted.some(row => row.id === target.sessionId && row.studentId === target.studentId)) {
                    throw new Error('학생 응시 미확인');
                }
                rememberStudy(pack, reply);
                packs.set(targetAssignment.id, pack);
                studentLinkStatus = '';
                chooseExam(targetGroup.file, targetAssignment.id);
                selectStudent(target.sessionId);
                find('#ac-tab-student')?.focus({ preventScroll: true });
            } catch {
                if (!host.isConnected || !studentLinkStatus) return;
                studentLinkStatus = '연결된 학생 상담지를 확인하지 못했습니다.';
                linkedFinder.open = true;
                render();
            }
        }

        updateGroups();
        render();
        const catalogLoaded = loadCatalog();
        if (initialStudent) void loadLinkedStudent(initialStudent, catalogLoaded);
        discover().then(ok => { refreshError = !ok; }).catch(() => { refreshError = true; }).finally(render);
    }

    root.ArchiveCounselCenter = { open, openFromArchive };
})(globalThis);
