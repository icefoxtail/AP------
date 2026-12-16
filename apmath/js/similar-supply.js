/* Teacher-only planning: compare aggregate wrong demand with one current
 * publication. No assigned paper or student's study record is changed. */
(function (root, factory) {
    const api = factory(root);
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.SimilarSupply = api;
})(globalThis, function (root) {
    'use strict';
    const schema = 'apms-similar-supply-v1';
    const path = '../archive/data/archive2-catalog-shards-v1/';
    const uidPattern = /^qid_v1_[a-f0-9]{64}$/;
    const groups = {
        create: '제작 우선', link: '연결 점검', metadata: '유형 보완', quality: '내용 점검',
        used: '배정 제외', narrow: '세부 유형 보강', direct: '직접 유사 보강', ready: '확보'
    };
    const check = ok => { if (!ok) throw Error('INVENTORY_INVALID'); };
    const push = (map, key, value) => {
        if (!key) return;
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(value);
    };
    function decode(doc) {
        check(doc?.schemaVersion === schema && Array.isArray(doc.items) && Array.isArray(doc.keys) && Array.isArray(doc.files));
        const key = i => i === -1 ? '' : doc.keys[i];
        const rows = doc.items.map(([hash, fileIndex, no, tpl, pt, status, typed, direct, broken, held]) => {
            const file = doc.files[fileIndex];
            check(/^[0-9a-f]{64}$/.test(hash) && typeof file === 'string' && file.endsWith('.js') &&
                !/[?#:\\]/.test(file) && !file.split('/').some(p => !p || p === '..' || p === '.') &&
                typeof key(tpl) === 'string' && typeof key(pt) === 'string' && ['ok', 'link', 'hold'].includes(status) &&
                Array.isArray(direct) && Number.isInteger(broken) && Number.isInteger(held));
            return { uid: 'qid_v1_' + hash, file, no, tpl: key(tpl), pt: key(pt), status, typed: typed === 1,
                direct, broken, held, course: doc.course };
        });
        const byTpl = new Map(), byPt = new Map();
        for (const row of rows) {
            row.direct = row.direct.map(i => {
                if (typeof i === 'string' && /^ALI(?:VE|TE)-[A-Za-z0-9_-]+$/.test(i)) return i;
                check(Number.isInteger(i) && rows[i]?.status === 'ok' && rows[i] !== row);
                return rows[i].uid;
            });
            if (row.course !== '?') {
                push(byTpl, row.tpl, row);
                push(byPt, row.pt, row);
            }
        }
        return { rows, byTpl, byPt };
    }

    // In order of specificity. A candidate appearing in all three bands is
    // counted once, not three times. Inventory can be reused across learners.
    function counts(base, pool, assigned) {
        const used = new Set([base.uid]);
        let excluded = 0, broken = 0, held = 0, unverified = 0;
        function take(uid) {
            if (used.has(uid)) return false;
            used.add(uid);
            if (assigned.has(uid)) { excluded++; return false; }
            return true;
        }
        const direct = base.direct.filter(take).length;
        function rung(rows) {
            let n = 0;
            for (const row of rows || []) {
                if (row.file === base.file || used.has(row.uid)) continue;
                if (row.status === 'ok' && row.typed) { if (take(row.uid)) n++; }
                else {
                    used.add(row.uid);
                    if (row.status === 'link') broken++;
                    else if (row.status === 'hold') held++;
                    else unverified++;
                }
            }
            return n;
        }
        const tpl = rung(pool.byTpl.get(base.tpl)), pt = rung(pool.byPt.get(base.pt));
        return { direct, tpl, pt, excluded, broken, held, unverified, available: direct + tpl + pt };
    }

    function classify(base, supply) {
        if (!base || base.status === 'link') return ['link', '오답 UID와 현행 출처를 먼저 대조하세요.'];
        if (base.status === 'hold') return ['quality', '기준 문항의 내용·정답·해설과 검수 상태를 확인하세요.'];
        if (base.course === '?') return ['metadata', '학년·과목 연결이 없어 후보를 비교할 수 없습니다.'];
        if (base.broken) return ['link', '직접 유사 ' + base.broken + '건의 출처·번호·과목 연결을 확인하세요.'];
        if (!base.tpl || !base.pt) return ['metadata',
            [!base.tpl && '세부 유형', !base.pt && '유형'].filter(Boolean).join('·') + ' 키를 확인한 뒤 비교하세요.'];
        if (supply.available < 2) {
            if (supply.available + supply.excluded >= 2) return ['used', '같은 반에 배정한 자료를 빼면 두 문항이 안 됩니다.'];
            if (supply.broken) return ['link', '같은 유형 후보 ' + supply.broken + '건의 출처 연결을 확인하세요.'];
            if (supply.held) return ['quality', '같은 유형 후보 ' + supply.held + '건의 검수 상태·정답·해설부터 확인하세요.'];
            if (base.held) return ['quality', '직접 유사 ' + base.held + '건의 검수 상태·정답·해설부터 확인하세요.'];
            if (supply.unverified) return ['metadata', '같은 분류 ' + supply.unverified + '건의 추천 자격(단원·난이도 등)을 먼저 확인하세요.'];
            return ['create', '배정 전 재고도 ' + (2 - supply.available - supply.excluded) + '문항 부족합니다.'];
        }
        if (supply.direct + supply.tpl < 2) return ['narrow', '넓은 유형까지 써야 두 문항을 채울 수 있습니다.'];
        if (!supply.direct) return ['direct', '세부 유형으로 대체할 수 있지만 직접 유사가 없습니다.'];
        return ['ready', '직접 유사와 세부 유형으로 두 문항 이상 확보했습니다.'];
    }

    function analyze(demand, parts) {
        const assigned = new Set(demand.assigned);
        const byUid = new Map();
        for (const pool of parts) for (const row of pool.rows) {
            check(!byUid.has(row.uid));
            byUid.set(row.uid, { base: row, pool });
        }
        const order = Object.keys(groups);
        const seen = new Set();
        return demand.rows.map(row => {
            check(uidPattern.test(row.uid) && !seen.has(row.uid) && Number.isInteger(row.learners) && row.learners > 0 &&
                Number.isInteger(row.attempts) && row.attempts >= row.learners);
            seen.add(row.uid);
            const { base, pool } = byUid.get(row.uid) || {};
            const supply = base?.status === 'ok' && base.course !== '?' ? counts(base, pool, assigned) : null;
            const [group, reason] = classify(base, supply);
            const gap = group === 'create' ? 2 - supply.available - supply.excluded : 0;
            return { uid: row.uid, learners: row.learners, attempts: row.attempts, file: base?.file, no: base?.no,
                tpl: base?.tpl, pt: base?.pt, supply, group, reason, score: row.learners * gap };
        }).sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || b.score - a.score ||
            b.learners - a.learners || b.attempts - a.attempts || a.uid.localeCompare(b.uid));
    }

    async function inventory(demand, reader, signal) {
        if (!demand.rows.length) return { rows: [], version: '' };
        const read = async (name, sha) => {
            const response = await reader.fetch(new URL(path + name, root.document.baseURI).href, { cache: 'no-cache', signal });
            check(response.ok);
            const bytes = await response.arrayBuffer();
            if (sha) {
                const sum = await root.crypto.subtle.digest('SHA-256', bytes);
                check(Array.from(new Uint8Array(sum), n => n.toString(16).padStart(2, '0')).join('') === sha);
            }
            return JSON.parse(new TextDecoder().decode(bytes));
        };
        const [index, current] = await Promise.all([read('supply/index.json'), read('index.json')]);
        check(index.schemaVersion === schema && /^archive2-canonical-v1:[a-f0-9]{64}$/.test(index.indexVersion) &&
            index.indexVersion === current.indexVersion && index.groups?.length);
        const needed = new Set(demand.rows.map(row => row.uid.slice(7, 15)));
        const selected = index.groups.filter(g => {
            check(/^[a-f0-9]{64}$/.test(g.sha) && /^(?:[a-f0-9]{8})+$/.test(g.prefixes));
            for (let i = 0; i < g.prefixes.length; i += 8) if (needed.has(g.prefixes.slice(i, i + 8))) return true;
            return false;
        });
        const parts = [];
        for (let i = 0; i < selected.length; i += 3) {
            const batch = await Promise.all(selected.slice(i, i + 3).map(async g => {
                const part = await read('supply/' + g.sha + '.json', g.sha);
                check(part.indexVersion === index.indexVersion && part.course === g.course && part.items.length * 8 === g.prefixes.length);
                return decode(part);
            }));
            parts.push(...batch);
        }
        return { rows: analyze(demand, parts), version: index.indexVersion };
    }

    function workNote(row) {
        return [groups[row.group] + ' · ' + row.reason, row.uid, row.file && row.file + ' · ' + row.no + '번',
            row.tpl && '세부 유형: ' + row.tpl, row.pt && '유형: ' + row.pt].filter(Boolean).join('\n');
    }
    const esc = value => apEscapeHtml(String(value ?? ''));
    function card(row, i) {
        const s = row.supply;
        const title = row.file ? row.file.split('/').pop().replace(/\.js$/, '').replaceAll('_', ' ') + ' · ' + row.no + '번' :
            '미연결 문항 ' + row.uid.slice(7, 15);
        const action = ['metadata', 'link', 'quality'].includes(row.group)
            ? '<a href="../archive/workspace.html?view=health" target="_blank" rel="noopener">자료 점검</a>'
            : '<a href="../archive/workspace.html?view=compose&amp;uid=' + row.uid + '" target="_blank" rel="noopener">문제지 구성</a>';
        return `<article class="supply-item">
            <div><b class="supply-tag" data-kind="${row.group}">${groups[row.group]}</b>
                <strong>${esc(title)}</strong>
                <div class="supply-reason">${esc(row.reason)}</div>
                <small>${esc(row.tpl || '세부 유형 미확인')} · ${esc(row.pt || '유형 미확인')}</small>
            </div>
            <div class="supply-counts"><span>오답<b>${row.learners}명</b>${row.attempts}건</span>
                <span>직접 유사<b>${s?.direct ?? '—'}</b></span><span>세부 유형<b>${s && row.tpl ? s.tpl : '—'}</b></span>
                <span>유형<b>${s && row.pt ? s.pt : '—'}</b></span>
                ${s?.excluded ? '<small>이미 배정한 후보 ' + s.excluded + '개 제외</small>' : ''}
            </div>
            <div class="supply-links">${action}
                <button type="button" class="wsx-btn" data-note="${i}">작업 메모 복사</button>
            </div>
        </article>`;
    }

    function open(host, classId, name) {
        if (!classId || !host || host.querySelector('.supply-pane')) return;
        const pane = document.createElement('section');
        pane.className = 'supply-pane';
        pane.setAttribute('aria-label', '유사문항 제작 우선순위');
        pane.innerHTML = `<div class="supply-toolbar">
            <button type="button" class="wsx-btn" data-back>평가로 돌아가기</button>
            <strong>${esc(name)} · 유사문항 제작 우선순위</strong>
            <select class="wsx-btn" aria-label="오답 집계 기간" data-days>
                <option value="7">최근 7일</option><option value="30" selected>최근 30일</option><option value="45">최근 45일</option>
            </select>
            <button type="button" class="wsx-btn" data-refresh>새로고침</button>
            </div><p role="status"></p><div data-results></div>`;
        host.append(pane);
        host.classList.add('is-supply');
        const find = s => pane.querySelector(s);
        find('[data-back]').focus();
        let controller, rows = [], visible = [], page = 0;
        const pageSize = 20;
        function render() {
            const start = page * pageSize;
            find('[data-cards]').innerHTML = visible.slice(start, start + pageSize).map((row, i) => card(row, start + i)).join('');
            find('[data-prev]').disabled = !page;
            find('[data-next]').disabled = start + pageSize >= visible.length;
            find('[data-page]').textContent = visible.length ? (start + 1) + '–' + Math.min(start + pageSize, visible.length) + ' / ' + visible.length : '해당 문항 없음';
        }
        function show(summary) {
            const counts = Object.entries(groups).map(([key, label]) => {
                const n = rows.filter(row => row.group === key).length;
                return n ? `<option value="${key}">${label} ${n}</option>` : '';
            }).join('');
            find('[data-results]').innerHTML = `
                <div class="supply-summary"><b>제작 우선 ${rows.filter(r => r.group === 'create').length}문항</b>
                <span>집계 기간 ${esc(summary.from)} ~ ${esc(summary.to)}</span>
                <span>현재 반 재원생의 확정 오답 기준 · 부분 점수 제외</span></div>
                <p>한 문항당 복습용 2개가 목표입니다. 직접 유사 → 같은 세부 유형 → 같은 유형 순으로 한 번씩 셉니다.
                제작 우선은 오답 학생 수 × 배정 전 부족 수가 큰 순서입니다.</p>
                <details><summary>집계 기준과 제한</summary>
                    <p>이 반의 시험 중 배정과 제출이 연결된 건만 사용합니다. 최근 배정분과 ${esc(summary.through)}까지 예정된 배정분에서 확인한 UID는 후보에서 뺍니다.
                    유형은 같은 학년·통합 과목의 등록값과 본문에 결속된 분류를 사용합니다. 교과서·기출의 연결 유사와 검증된 생성 유사도 포함합니다.
                    이는 제작 판단용 재고입니다. 다른 반의 미제출 시험과 개인별 풀이 이력은 실제 출제 전에 다시 확인하세요. — 표시는 0이 아니라 확인 불가입니다.</p>
                </details>
                ${rows.length ? `<div class="supply-toolbar"><select class="wsx-btn" data-group aria-label="제작 사유">
                    <option value="">전체 ${rows.length}</option>${counts}</select><span data-page></span>
                    <button type="button" class="wsx-btn" data-prev>이전</button><button type="button" class="wsx-btn" data-next>다음</button>
                </div><div data-cards></div>` : ''}`;
            if (!rows.length) return;
            page = 0; visible = rows;
            find('[data-group]').onchange = e => { visible = rows.filter(r => !e.target.value || r.group === e.target.value); page = 0; render(); };
            find('[data-prev]').onclick = () => { page--; render(); };
            find('[data-next]').onclick = () => { page++; render(); };
            render();
        }
        async function refresh() {
            controller?.abort();
            const request = controller = new AbortController();
            const timer = setTimeout(() => request.abort(), 30000);
            const current = () => pane.isConnected && request === controller;
            find('[role=status]').textContent = '반 오답과 최신 문항을 대조하고 있습니다…';
            find('[data-results]').replaceChildren();
            rows = visible = [];
            try {
                const url = new URL(CONFIG.API_BASE.replace(/\/$/, '') + '/wrong-clinics/similar-demand', document.baseURI);
                const days = find('[data-days]').value;
                url.search = new URLSearchParams({ class_id: classId, days });
                const response = await fetch(url, { headers: getAuthHeader(), signal: request.signal, cache: 'no-store' });
                if (response.status === 401 || response.status === 403) throw Error('ACCESS');
                if (response.status === 422) throw Error('LIMIT');
                check(response.ok);
                const data = await response.json();
                check(data.success && data.days === Number(days) && Array.isArray(data.rows) && Array.isArray(data.assigned) &&
                    Number.isInteger(data.unlinked) && Number.isInteger(data.unknownAssigned));
                if (!current()) return;
                const result = await inventory(data, root.APArchiveData.fresh(), request.signal);
                if (!current() || request.signal.aborted) throw Error('STALE');
                rows = result.rows;
                const notes = [];
                if (data.unlinked) notes.push('오답 ' + data.unlinked + '건은 출처 연결 확인이 필요합니다.');
                if (data.unknownAssigned) notes.push('배정 ' + data.unknownAssigned + '개는 문항 식별이 안 돼 제외 여부를 확인하지 못했습니다.');
                if (!rows.length) notes.unshift('이 기간에 비교 가능한 확정 오답이 없습니다.');
                find('[role=status]').textContent = notes.join(' ');
                show(data);
            } catch (error) {
                if (current()) find('[role=status]').textContent = error.message === 'ACCESS' ? '이 반을 조회할 권한이 없습니다.' :
                    error.message === 'LIMIT' ? '배정 내역이 많습니다. 집계 기간을 줄여 주세요.' :
                        '최신 오답이나 자료를 확인하지 못했습니다. 새로고침으로 다시 시도하세요.';
            } finally { clearTimeout(timer); }
        }
        find('[data-back]').onclick = () => {
            controller?.abort(); pane.remove(); host.classList.remove('is-supply');
            host.querySelector('[data-open-supply]')?.focus();
        };
        find('[data-refresh]').onclick = refresh;
        find('[data-days]').onchange = refresh;
        pane.addEventListener('click', async e => {
            const button = e.target.closest('[data-note]');
            if (!button) return;
            const note = workNote(visible[button.dataset.note]);
            try { await navigator.clipboard.writeText(note); button.textContent = '복사됨'; }
            catch {
                const area = document.createElement('textarea');
                area.readOnly = true; area.value = note; area.setAttribute('aria-label', '복사용 작업 메모');
                button.replaceWith(area); area.select();
            }
        });
        refresh();
    }
    return { decode, analyze, inventory, workNote, open };
});
