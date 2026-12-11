const studentRecordTrashLabels = {
    attendance: '출결', homework: '숙제 확인', consultation: '상담', school_exam: '학교 성적', student_report: '리포트'
};

function openStudentRecordTrash() {
    if (!state.auth.canRestoreStudentRecords) return;
    showModal('학생 삭제 기록', `
        <div data-student-record-trash>
            <p data-trash-status role="status"></p>
            <ul data-trash-list class="apms-record-trash-list"></ul>
            <button type="button" class="btn apms-button apms-button--quiet" data-trash-more hidden>더 보기</button>
            <button type="button" class="btn apms-button apms-button--quiet" onclick="openAddressBook()">학생관리로 돌아가기</button>
        </div>
    `);
    const root = document.querySelector('[data-student-record-trash]');
    if (!root) return;
    const status = root.querySelector('[data-trash-status]');
    const list = root.querySelector('[data-trash-list]');
    const more = root.querySelector('[data-trash-more]');
    let cursor = '';

    async function loadPage() {
        more.disabled = true;
        status.textContent = '삭제 기록을 불러오는 중입니다.';
        const query = cursor ? `?before=${encodeURIComponent(cursor)}` : '';
        const result = await api.get('student-record-trash' + query);
        if (!root.isConnected) return;
        more.disabled = false;
        if (!result?.success || !Array.isArray(result.records)) {
            status.textContent = '삭제 기록을 불러오지 못했습니다.';
            more.hidden = false;
            more.textContent = '다시 불러오기';
            return;
        }
        for (const entry of result.records) {
            const row = document.createElement('li');
            const summary = document.createElement('div');
            const name = document.createElement('strong');
            name.textContent = [entry.student_name || '학생', studentRecordTrashLabels[entry.kind], entry.record_date, entry.record_detail].filter(Boolean).join(' · ');
            const detail = document.createElement('small');
            const deletedAt = entry.deleted_at ? new Date(entry.deleted_at.replace(' ', 'T') + 'Z') : null;
            detail.textContent = [entry.deleted_by_name, deletedAt && deletedAt.toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })].filter(Boolean).join(' · ');
            summary.append(name, detail);
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'btn apms-button apms-button--quiet';
            button.textContent = '복구';
            button.setAttribute('aria-label', `${name.textContent} 복구`);
            button.addEventListener('click', async () => {
                if (!confirm(`${name.textContent} 기록을 복구할까요?`)) return;
                button.disabled = true;
                const restored = await api.post(`student-record-trash/${encodeURIComponent(entry.id)}/restore`, {}, { onlineOnly: true });
                if (!restored?.success) {
                    button.disabled = false;
                    toast(restored?.message || '기록을 복구하지 못했습니다.', 'error');
                    return;
                }
                applyRestoredStudentRecord(restored);
                row.remove();
                status.textContent = !list.children.length && !cursor ? '복구할 삭제 기록이 없습니다.' : '';
                toast('기록을 복구했습니다.', 'success');
            });
            row.append(summary, button);
            list.append(row);
        }
        cursor = result.next || '';
        more.hidden = !cursor;
        more.textContent = '더 보기';
        status.textContent = list.children.length ? '' : '복구할 삭제 기록이 없습니다.';
    }
    more.addEventListener('click', loadPage);
    loadPage();
}

function applyRestoredStudentRecord(result) {
    const fields = { attendance: 'attendance', homework: 'homework', consultation: 'consultations', school_exam: 'school_exam_records' };
    const field = fields[result.kind];
    const row = result.record;
    if (!field || !row) return;
    const put = rows => [row, ...(rows || []).filter(existing => String(existing.id) !== String(row.id))];
    state.db[field] = put(state.db[field]);
    const detail = state.ui.timetableStudentDetails?.[String(row.student_id)];
    if (Array.isArray(detail?.[field])) detail[field] = put(detail[field]);
    if (field === 'attendance' || field === 'homework') {
        const month = String(row.date || '').slice(0, 7);
        const cache = state.ui.monthlyAttendanceCache?.[month];
        if (Array.isArray(cache?.[field])) cache[field] = put(cache[field]);
        if (typeof ledgerState !== 'undefined' && ledgerState.date === row.date) {
            ledgerState[field] = put(ledgerState[field]);
        }
    }
    if (typeof apmsInvalidateDataIndexes === 'function') apmsInvalidateDataIndexes();
}
