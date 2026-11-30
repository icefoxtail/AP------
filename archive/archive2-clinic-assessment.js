(function (root, factory) {
    const api = factory(root);
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.Archive2ClinicAssessment = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
    'use strict';
    const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    const label = status => ({PLANNED:'준비', SAVING:'시험지 저장 중', SAVED:'시험지 저장 완료', ASSIGNING:'학생 배정 중', ASSIGNED:'배정 완료', FAILED:'실패', OUTCOME_UNKNOWN:'결과 확인 필요', SAVE_OUTCOME_UNKNOWN:'시험지 저장 결과 확인 필요', ASSIGNMENT_OUTCOME_UNKNOWN:'배정 결과 확인 필요', IN_PROGRESS:'진행 중', COMPLETE:'확인 완료', UNWRITTEN:'배정되지 않음 확인', PARTIAL:'일부만 확인', UNRESOLVED:'미확정', CLEAR:'미확정 배정 없음', RESOLVED:'확인 완료', pending:'응시 대기', result:'응시 결과', partial:'일부 결과 미확인', unresolved:'결과 확인 필요', excluded:'배정 제외', correct:'정답', wrong:'오답', ungraded:'채점 전', unanswered:'미응답'})[status] || '확인 필요';

    function create(options = {}) {
        const factory = options.clientFactory || root.ClinicAssessment?.create;
        if (typeof factory !== 'function' || typeof options.request !== 'function') throw new TypeError('assessment client and request are required');
        const client = factory({request: options.request, archive2Core: options.archive2Core, isOnline: options.online || (() => root.navigator?.onLine !== false)});
        const confirm = options.confirm || (message => root.confirm(message));
        const state = {plan:null, recipients:new Map(), result:null, reconciliation:null, discovery:null, results:[], errors:[], busy:false, error:'', classId:'', started:false};
        const notify = () => { if (typeof options.onChange === 'function') options.onChange(state); };
        async function run(work) {
            if (state.busy) throw new Error('시험 배정 작업이 진행 중입니다.');
            state.busy = true; state.error = ''; notify();
            try { return await work(); }
            catch (error) { state.error = String(error?.message || error || '요청에 실패했습니다.'); throw error; }
            finally { state.busy = false; notify(); }
        }
        async function prepare(input) {
            return run(async () => {
                if (state.plan && state.started && state.result?.status !== 'ASSIGNED') throw new Error('진행 중인 배정을 먼저 확인하거나 같은 작업에서 다시 시도하세요.');
                const plan = await client.createPlan(input);
                state.recipients = new Map((input.selections || []).map(({studentId, studentName}) => [studentId, studentName]));
                state.plan = plan; state.result = null; state.reconciliation = null; state.started = false;
                state.classId = String(plan.cohorts?.[0]?.classId || '');
                return plan;
            });
        }
        function confirmation(plan) {
            const lines = (plan.cohorts || []).map(cohort => `${cohort.className || cohort.classId}: 학생 ${cohort.studentIds.length}명, 문항 ${cohort.questionUids.length}개`);
            return `아래에 표시된 학생과 문항 순서로 시험을 배정합니다.\n${plan.title} · ${plan.examDate}\n${lines.join('\n')}\n확인 후 배정할까요?`;
        }
        async function issue() {
            if (!state.plan) throw new Error('먼저 시험 계획을 확인하세요.');
            if (state.started) throw new Error('이미 시작한 배정입니다. 같은 작업 다시 시도 또는 미확정 확인을 이용하세요.');
            return run(async () => {
                if (!await confirm(confirmation(state.plan))) return null;
                state.started = true;
                state.result = {status:'OUTCOME_UNKNOWN', cohorts:[]};
                state.result = await client.issue(state.plan, {onProgress: progress => { state.result = progress; notify(); }});
                return state.result;
            });
        }
        function cancel() {
            if (state.busy || state.started) throw new Error('시작한 배정은 취소할 수 없습니다. 미확정 배정을 확인하세요.');
            state.plan = null; state.result = null; notify();
        }
        async function retry() {
            if (!state.plan || !state.result || state.result.status === 'ASSIGNED') throw new Error('다시 시도할 미완료 배정이 없습니다.');
            return run(async () => {
                state.result = await client.issue(state.plan, {onProgress: progress => { state.result = progress; notify(); }});
                return state.result;
            });
        }
        async function reconcile(classId = state.classId) {
            return run(async () => {
                state.classId = String(classId || '');
                state.reconciliation = await client.reconcile({classId:state.classId});
                const operation = (state.reconciliation.operations || []).find(row => row.operationId === state.plan?.operationId);
                if (state.reconciliation.unlocked && operation && ['COMPLETE', 'UNWRITTEN'].includes(operation.status)) {
                    state.plan = null; state.result = null; state.started = false;
                }
                return state.reconciliation;
            });
        }
        async function refresh(classId = state.classId) {
            return run(async () => {
                state.classId = String(classId || '');
                const discovery = await client.discover({classId:state.classId});
                const results = []; const errors = [];
                for (const assignment of discovery.assignments || []) {
                    try { results.push(await client.loadResults({classId:state.classId, assignmentId:assignment.assignmentId})); }
                    catch (error) { errors.push({assignmentId:assignment.assignmentId, message:String(error?.message || error)}); }
                }
                state.discovery = discovery; state.results = results; state.errors = errors;
                return {discovery, results, errors};
            });
        }
        function renderPlan(plan, disabled) {
            if (!plan || state.result?.status === 'ASSIGNED') return '';
            const cohorts = plan.cohorts.map(cohort => {
                const recipients = cohort.studentIds.map(id => state.recipients.get(id) || id).join(', ');
                const items = cohort.contentBatches.flatMap(batch => batch.papers.flatMap(paper => paper.items));
                return `<div><strong>${esc(cohort.className || cohort.classId)}</strong> · ${esc(recipients)}
                    <ol>${items.map(item => `<li>${esc(item.sourceFile)} · ${esc(item.sourceOrdinal)}번</li>`).join('')}</ol></div>`;
            });
            return `<section><h4>배정 전 확인</h4><p>${esc(plan.title)} · ${esc(plan.examDate)}</p>
                ${cohorts.join('')}
                <button type="button" data-assessment-action="issue"${state.result ? ' disabled' : disabled}>확인하고 시험 배정</button>
                ${state.started ? '' : `<button type="button" data-assessment-action="cancel"${disabled}>계획 취소</button>`}
            </section>`;
        }

        function renderProgress(result, disabled) {
            if (!result) return '';
            const cohorts = result.cohorts || [];
            const papers = cohorts.flatMap(cohort => (cohort.saveBatches || []).flatMap(batch =>
                (batch.papers || []).map(paper => {
                    const error = paper.error ? ` · ${esc(paper.error)}` : '';
                    const pdf = paper.pdfFailure ? ` <strong>배정은 저장됨 · PDF 생성 확인 필요: ${esc(paper.pdfFailure)}</strong>` : '';
                    return `<p>${esc(cohort.className || cohort.classId)} · ${esc(paper.paperIndex)}/${esc(paper.paperCount)}: ${esc(label(paper.status))}${error}${pdf}</p>`;
                })));
            return `<section><h4>배정 상태: ${esc(label(result.status))}</h4>
                ${papers.join('')}
                ${result.status === 'ASSIGNED' ? '' : `<button type="button" data-assessment-action="retry"${disabled}>같은 작업 다시 시도</button>`}
                ${result.recoveryReceiptPending ? '<p>미확정 확인 정보가 남아 있습니다. 미확정 배정을 확인하세요.</p>' : ''}
            </section>`;
        }

        function renderReconciliation(reconciliation) {
            if (!reconciliation) return '';
            const operations = (reconciliation.operations || []).map(operation => `<p>${esc(operation.title)} · ${esc(label(operation.status))}
                ${operation.savedPaperOnlyCount ? ` · 학생 배정 전 저장된 시험지 ${esc(operation.savedPaperOnlyCount)}개` : ''}</p>`);
            return `<p>미확정 확인: ${esc(label(reconciliation.status))}
                ${reconciliation.unlocked ? '' : ' · 확인이 끝날 때까지 새 배정이 제한됩니다.'}</p>${operations.join('')}`;
        }

        function renderResults() {
            const results = state.results.map(result => {
                const students = (result.students || []).map(student => {
                    const score = student.scoreAvailable ? ` · ${esc(student.score)}점` : '';
                    const questions = student.status === 'pending' || student.status === 'excluded'
                        ? [] : (student.questionResults || []);
                    return `<div><strong>${esc(student.studentName || student.studentId)}</strong> · ${esc(label(student.status))}${score}
                        ${questions.length ? `<ul>${questions.map(q => `<li>${esc(q.orderNo)}번 · ${esc(label(q.status))}</li>`).join('')}</ul>` : ''}</div>`;
                });
                return `<article><h5>${esc(result.assignment.examTitle)} · ${esc(result.assignment.examDate)}</h5>
                    <p>결과 범위: ${result.coverage?.resultCoverage === 'complete' ? '확인 완료' : '일부 미확인'}</p>
                    ${students.join('')}</article>`;
            });
            const errors = state.errors.map(row => `<p role="alert">배정 ${esc(row.assignmentId)} 결과 확인 실패: ${esc(row.message)}</p>`);
            return `<section><h4>기존 배정과 응시 결과</h4>
                ${state.discovery && !state.discovery.assignments?.length ? '<p>확인된 배정이 없습니다.</p>' : ''}
                ${results.join('')}${errors.join('')}</section>`;
        }

        function render() {
            const disabled = state.busy ? ' disabled' : '';
            return `<div class="archive2-clinic-assessment">
                ${state.error ? `<p role="alert">${esc(state.error)}</p>` : ''}
                ${renderPlan(state.plan, disabled)}
                ${renderProgress(state.result, disabled)}
                <div><button type="button" data-assessment-action="reconcile"${disabled}>미확정 배정 확인</button>
                    <button type="button" data-assessment-action="refresh"${disabled}>기존 배정·응시 결과 새로고침</button></div>
                ${renderReconciliation(state.reconciliation)}
                ${renderResults()}
            </div>`;
        }
        function bind(container, classId = state.classId) {
            if (!container) throw new TypeError('container is required');
            container.querySelectorAll('[data-assessment-action]').forEach(button => button.addEventListener('click', () => {
                const action = button.getAttribute('data-assessment-action');
                const fn = {issue, retry, cancel, reconcile: () => reconcile(classId), refresh: () => refresh(classId)}[action];
                if (fn) Promise.resolve().then(() => fn()).catch(error => { state.error = String(error?.message || error); notify(); });
            }));
        }
        return Object.freeze({state, prepare, issue, retry, cancel, reconcile, refresh, render, bind});
    }
    return Object.freeze({create});
}));
