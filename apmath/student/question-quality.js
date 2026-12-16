// Shared, optional entry points. No fetch on load, no browser storage or offline
// writes. The student and staff applications supply their own authenticated API.
(function (root) {
    'use strict';
    const endpoint = 'student-portal/question-reports';
    const reasons = {
        answer: '정답', explanation: '해설', figure: '그림', notation: '수식',
        condition: '조건', similar_link: '유사 연결', type: '유형'
    };
    const states = { open: '접수', review: '검토 중', correction: '교정 의뢰', verified: '검수 완료', dismissed: '오류 아님' };
    const transitions = {
        open: [['review', '검토 시작']],
        review: [['correction', '교정 의뢰 기록'], ['dismissed', '오류 아님']],
        correction: [['verified', '검수 완료'], ['review', '다시 검토']],
        verified: [['review', '다시 검토']], dismissed: [['review', '다시 검토']]
    };
    const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    const options = map => Object.entries(map).map(([k,v]) => '<option value="' + k + '">' + v + '</option>').join('');
    const notice = error => /[가-힣]/.test(error?.message || '') ? error.message : '서버 응답을 확인하지 못했습니다. 다시 시도해 주세요.';
    const guard = result => {
        if (result?.success !== true) throw new Error(result?.message || '연결을 확인하고 다시 시도해 주세요.');
        return result;
    };

    function openDialog(heading, markup) {
        document.querySelector('dialog.qq-dialog')?.close();
        const box = document.createElement('dialog');
        box.className = 'qq-dialog';
        box.setAttribute('aria-labelledby', 'qq-title');
        box.innerHTML = `<header><h2 id="qq-title">${heading}</h2><button type="button" data-qq-close>닫기</button></header>
            ${markup}<p class="qq-message" role="status" aria-live="polite"></p>`;
        document.body.append(box);
        const close = () => box.close();
        box.querySelector('[data-qq-close]').onclick = close;
        root.addEventListener('pagehide', close);
        root.addEventListener('popstate', close);
        box.addEventListener('close', () => {
            root.removeEventListener('pagehide', close);
            root.removeEventListener('popstate', close);
            box.remove();
        }, { once: true });
        box.showModal();
        return { box, tell: text => { box.querySelector('.qq-message').textContent = text; } };
    }

    function report(count, send) {
        if (!Number.isInteger(count) || count < 1 || count > 80) return;
        const numbers = Array.from({ length: count }, (_, i) => `<option value="${i+1}">${i+1}번</option>`).join('');
        const { box, tell } = openDialog('문항 오류 신고', `
            <p>시험지에 나온 번호와 확인이 필요한 부분을 골라 주세요.</p>
            <form>
                <label>문항 번호<select name="number" required autofocus><option value="">번호 선택</option>${numbers}</select></label>
                <label>신고 항목<select name="category" required><option value="">항목 선택</option>${options(reasons)}</select></label>
                <small>신고해도 점수나 원본은 바뀌지 않아요.</small>
                <button class="qq-primary" type="submit">신고 보내기</button>
            </form>`);
        const form = box.querySelector('form');
        form.onsubmit = async event => {
            event.preventDefault();
            const submit = form.querySelector('button');
            if (submit.disabled) return;
            const order = Number(form.elements.number.value), category = form.elements.category.value;
            for (const el of form.elements) el.disabled = true;
            tell('접수 중…');
            try {
                const result = guard(await send(endpoint, { order_no: order, category }));
                if (!box.open) return;
                form.remove();
                tell(`${order}번 · ${reasons[category]} ${result.duplicate ? '이미 접수한 신고예요.' : '신고를 접수했어요.'}`);
                box.querySelector('[data-qq-close]').focus();
            } catch (error) {
                tell(notice(error));
                for (const el of form.elements) el.disabled = false;
            }
        };
    }

    // Copy an unverified finding, not a write request or an automatic approval.
    function handoff(row) {
        return [
            `[문항 신고 #${row.id} · ${reasons[row.category]} · ${row.reports}건] 오류 확정 전`,
            `UID: ${row.question_uid}`, `출제 출처: ${row.source_archive_file} · 원본 순번 ${row.source_question_ordinal}`,
            `출제 시 문항 지문: ${row.source_fingerprint}`, `메타 지문: ${row.metadata_hash || '미기록'}`,
            '현재 UID·출처와 실제 학생 화면을 대조하세요. 지문 차이 자체는 오류가 아닙니다.',
            '실제 결함만 docs/agents/common.md 수정 프로토콜에 따라 최소 교정하고 영향 범위와 검산·검수 근거를 남기세요.',
            '신고는 원본 수정·등록·병합·배포 승인이 아닙니다.'
        ].join('\n');
    }

    function caseMarkup(row) {
        const actions = transitions[row.state].map(([next, title]) =>
            `<button type="button" data-qq-next="${next}">${title}</button>`).join('');
        return `<article data-qq-case="${row.id}">
            <h3>#${row.id} · ${reasons[row.category]} <span>${row.reports}건 묶음</span></h3>
            <p>${esc(row.source_archive_file)} · 원본 순번 ${row.source_question_ordinal}</p>
            <small>최근 신고 ${esc(new Date(row.last_report_at).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'}))} · ${states[row.state]}</small>
            <details><summary>UID와 출제 판본</summary><pre>${esc(handoff(row))}</pre>
            ${row.review_commit ? `<p>검수 기록: ${esc(row.review_commit)}</p>` : ''}</details>
            ${row.state === 'correction' ? '<label>검수한 커밋<input name="commit" autocapitalize="none" autocomplete="off" placeholder="전체 SHA 40자리" maxlength="40"></label>' : ''}
            <div class="qq-actions"><button type="button" data-qq-copy>교정 정보 복사</button>${actions}</div>
            <small role="status"></small>
        </article>`;
    }

    function moderate(read, write) {
        const { box, tell } = openDialog('문항 신고 관리', `
            <p>같은 출처·판본·항목의 신고를 모았어요. 교정 정보를 복사해 기존 검수 절차에 전달한 뒤 상태를 기록하세요.</p>
            <div class="qq-filters"><label>처리 상태<select name="state">${options(states)}</select></label>
            <button type="button" data-qq-refresh>새로고침</button></div>
            <div class="qq-rows"></div><button type="button" data-qq-more hidden>더 보기</button>`);
        const filter = box.querySelector('select'), list = box.querySelector('.qq-rows');
        const more = box.querySelector('[data-qq-more]'), refresh = box.querySelector('[data-qq-refresh]');
        let before = null, busy = false;
        function lock(value) {
            busy = value;
            for (const el of box.querySelectorAll('select,input,button:not([data-qq-close])')) el.disabled = value;
        }
        async function load(append = false, message = '') {
            if (busy || !box.open) return;
            lock(true);
            if (!append) { list.replaceChildren(); before = null; more.hidden = true; }
            list.setAttribute('aria-busy','true');
            tell('신고 목록을 불러오는 중…');
            try {
                const result = guard(await read(endpoint + '?state=' + filter.value + (before ? '&before=' + before : '')));
                if (!box.open) return;
                for (const row of result.rows) {
                    list.insertAdjacentHTML('beforeend', caseMarkup(row));
                    list.lastElementChild.onclick = event => handle(row, event.currentTarget, event.target);
                }
                before = result.before;
                more.hidden = !before;
                tell(message || (list.childElementCount ? '' : '이 단계의 신고가 없습니다.'));
            } catch (error) { tell(notice(error)); }
            finally { lock(false); list.removeAttribute('aria-busy'); }
        }
        async function handle(row, article, button) {
            if (busy || button.tagName !== 'BUTTON') return;
            const local = article.querySelector('[role=status]');
            if (button.hasAttribute('data-qq-copy')) {
                try { await navigator.clipboard.writeText(handoff(row)); local.textContent = '복사했습니다. 외부로 전송되지 않았습니다.'; }
                catch { article.querySelector('details').open = true; local.textContent = '위 정보를 직접 복사해 주세요.'; }
                return;
            }
            const next = button.dataset.qqNext;
            const commit = next === 'verified' ? article.querySelector('input').value.trim().toLowerCase() : '';
            if (next === 'verified' && !/^[a-f0-9]{40}$/.test(commit)) {
                local.textContent = '검수한 커밋의 전체 SHA 40자리를 입력하세요.'; return;
            }
            lock(true);
            local.textContent = '기록 중…';
            try {
                guard(await write(endpoint + '/status', {
                    case_id:row.id, revision:row.revision, previous:row.state, next, review_commit:commit
                }));
            } catch (error) { local.textContent = notice(error); return; }
            finally { lock(false); }
            await load(false, `#${row.id} · ${states[next]} 상태로 기록했습니다.`);
        }
        filter.onchange = refresh.onclick = () => load();
        more.onclick = () => load(true);
        load();
    }
    root.QuestionQuality = Object.freeze({ report, moderate });
})(globalThis);
