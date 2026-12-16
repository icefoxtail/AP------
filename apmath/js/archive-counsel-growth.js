(function (root, factory) {
    const growth = factory();
    if (typeof module === 'object' && module.exports) module.exports = growth;
    else root.ArchiveCounselGrowth = growth;
})(globalThis, function () {
    'use strict';

    const valid = n => Number.isSafeInteger(n) && n >= 0;
    const pair = () => ({ correct: 0, counted: 0 });
    const fraction = row => row.counted ? row.correct + '/' + row.counted : '미확인';
    const checked = row => row.correct + row.wrong;
    const rate = row => checked(row) ? Math.round(100 * row.correct / checked(row)) + '% (' + row.correct + '/' + checked(row) + ')' : '미확인';
    const list = value => Array.isArray(value) ? value : [];
    const same = (row, entry) => row?.assignment_id === entry.pack.assignment.id && row.student_id === entry.session.studentId;

    // The assignment API optionally supplies a per-source teacher summary.
    // Never call a student endpoint or reconstruct first attempts from n/latest.
    function analyze(entry, data = {}) {
        const wrong = new Map(entry.questions.filter(q => entry.marks[q.no - 1] === 'wrong').map(q => [q.no, q]));
        const journal = data.review_available === true && Array.isArray(data.review);
        const single = entry.pack.submitted.filter(s => s.studentId === entry.session.studentId && !s.archived).length === 1;
        const legacy = data.self_study_available === true && Array.isArray(data.self_study) && single;
        const result = {
            journal, legacy, hasOriginalHistory: false, original: pair(), fresh: pair(), repeated: pair(), latest: pair(), similar: pair(),
            uncertain: 0, unknown: 0, latestUnknown: 0, unattempted: 0, wrong: wrong.size, next: []
        };
        if (entry.session.archived) return result;
        const repeats = new Set(), recovered = new Set(), latestRight = new Set();
        const issued = new Map(list(entry.pack.questionRows).map(q => [q.order_no, q.question_uid]));
        const sourceMatches = (no, uid) => {
            const q = wrong.get(no);
            const expected = issued.get(no) || q?.questionUid;
            return q && (!uid || uid === 'w:' + no || !expected || expected === uid);
        };
        if (journal) {
            const unique = new Map();
            for (const row of data.review) {
                if (!same(row, entry) || row.session_id !== entry.session.id || row.result_source !== 'student_practice') continue;
                if (!sourceMatches(row.original_no, row.original_uid)) { result.uncertain++; continue; }
                unique.set(row.original_no, unique.has(row.original_no) ? null : row);
            }
            for (const [no, row] of unique) {
                if (!row) { result.uncertain++; continue; }
                const { original_attempts: oa, original_correct: oc, practice_attempts: pa, practice_correct: pc,
                    fresh_attempts: fa, fresh_correct: fc, unknown_count: unknown, wrong_count: misses } = row;
                if (![oa, oc, pa, pc, fa, fc, unknown, misses].every(valid) ||
                    oc > oa || pc > pa || fc > fa || fa > pa || fc > pc || fa - fc > pa - pc ||
                    oa + pa !== oc + pc + unknown + misses) { result.uncertain++; continue; }
                const { original_unknown: ou, fresh_unknown: fu } = row;
                const split = ou !== undefined || fu !== undefined;
                // Keep issued originals with only unknown or ambiguous tries out
                // of the denominator instead of reviving a stale latest answer.
                if (oa) result.hasOriginalHistory = true;
                if (split && (!valid(ou) || !valid(fu) || ou > oa - oc || fu > fa - fc ||
                    ou + fu > unknown || unknown - ou - fu > pa - pc - (fa - fc))) {
                    result.uncertain++; continue;
                }
                result.unknown += unknown;
                if (oa + pa > unknown) {
                    result.repeated.counted++;
                    if (misses >= 2) { repeats.add(no); result.repeated.correct++; }
                }
                if (split ? oa > ou : oc || oa > unknown) {
                    result.original.counted++;
                    if (oc) { recovered.add(no); result.original.correct++; }
                } else if (!split && oa && misses) result.uncertain++;
                if (split) {
                    result.fresh.counted += fa - fu;
                    result.fresh.correct += fc;
                    continue;
                }
                // Older Workers only report the total unknown count. Count where
                // the number of fresh unknowns has a unique solution.
                const low = Math.max(0, unknown - (oa - oc) - (pa - pc - (fa - fc)));
                const high = Math.min(unknown, fa - fc);
                if (low !== high) result.uncertain++;
                else { result.fresh.counted += fa - low; result.fresh.correct += fc; }
            }
        }
        if (legacy) {
            // Assignment snapshots have no session identity. They are shown
            // independently, never added to the journal or official results.
            const unique = new Map();
            for (const set of data.self_study) {
                if (!same(set, entry) || set.class_id !== entry.pack.assignment.classId || !['wrong','similar'].includes(set.kind)) continue;
                if (!Array.isArray(set.items) || set.items.length !== set.total) { result.uncertain++; continue; }
                for (const item of set.items) {
                    const no = item?.src || Number(/^[ws]:(\d+)/.exec(item?.k)?.[1]);
                    if (!item?.k || !sourceMatches(no, set.kind === 'wrong' ? item.u : null)) { result.uncertain++; continue; }
                    const key = set.kind === 'wrong' ? 'w:' + no : 's:' + item.k;
                    unique.set(key, unique.has(key) ? null : { no, kind: set.kind, mark: item.r });
                }
            }
            for (const item of unique.values()) {
                if (!item) { result.uncertain++; continue; }
                if (item.mark === null) { result.unattempted++; continue; }
                if (item.mark === 'u') { result.latestUnknown++; continue; }
                if (item.mark !== 'c' && item.mark !== 'w') { result.uncertain++; continue; }
                const cell = item.kind === 'wrong' ? result.latest : result.similar;
                cell.counted++;
                if (item.mark === 'c') {
                    cell.correct++;
                    if (item.kind === 'wrong') latestRight.add(item.no);
                }
            }
        }
        const skills = new Map();
        for (const q of wrong.values()) {
            const label = [q.type, q.unit].find(t => t && !/미분류|미확인|^(PT|TPL)[_:-]/i.test(t)) || '유형 미확인';
            if (!skills.has(label)) skills.set(label, { label, nos: [], repeated: 0, pending: 0 });
            const skill = skills.get(label);
            skill.nos.push(q.no);
            if (repeats.has(q.no)) skill.repeated++;
            if (!(result.hasOriginalHistory ? recovered : latestRight).has(q.no)) skill.pending++;
        }
        result.next = [...skills.values()].sort((a,b) =>
            b.repeated - a.repeated || b.pending - a.pending || b.nos.length - a.nos.length || a.nos[0] - b.nos[0]).slice(0, 3);
        return result;
    }

    function matches(reply, context) {
        const growth = reply?.growth;
        if (!reply?.success || !growth || !['student_id','assignment_id','session_id'].every(k => growth[k] === context[k])) return false;
        if (growth.status === 'limit') return valid(growth.limit);
        return growth.status === 'ready' && [growth.previous, growth.current].every(period =>
            /^\d{4}-\d\d-\d\d$/.test(period?.from) && /^\d{4}-\d\d-\d\d$/.test(period.through) && valid(period.unknown_kind) &&
            (period.packets === undefined || ['issued','submitted','reviewed','marked','items'].every(key => valid(period.packets?.[key]))) &&
            [period.exam, period.clinic].every(row =>
                ['submitted','absent','correct','wrong','partial','unchecked','incomplete'].every(key => valid(row?.[key]))));
    }

    function trend(growth, kind) {
        const a = growth.previous[kind], b = growth.current[kind];
        if (!checked(a) || !checked(b)) return '비교 자료 부족';
        const delta = Math.round(100 * (b.correct / checked(b) - a.correct / checked(a)));
        return (delta > 0 ? '+' : '') + delta + '%p' + (Math.min(checked(a), checked(b)) < 10 ? ' · 표본 적음' : '');
    }

    function memo(entry, stats, growth) {
        if (entry.session.archived || growth?.status === 'restricted') return '';
        const lines = [];
        if (growth?.status === 'ready' && checked(growth.current.exam)) {
            const { from, through, exam } = growth.current;
            lines.push(from + '~' + through + ' 일반 시험 첫 제출에서 정오가 확인된 ' + checked(exam) + '문항 중 ' + exam.correct + '문항을 맞혔습니다.');
        }
        const solved = stats.hasOriginalHistory ? stats.original : stats.latest;
        if (solved.counted) lines.push('이번 시험 오답을 자습으로 다시 푼 결과, ' +
            (solved.correct === 0 ? solved.counted + '문항은 아직 맞히지 못했습니다.' :
                solved.correct === solved.counted ? solved.counted + '문항을 모두 맞혔습니다.' :
                    solved.counted + '문항 중 ' + solved.correct + '문항을 맞혔습니다.'));
        if (stats.fresh.counted) lines.push('처음 푼 유사문항은 ' + stats.fresh.counted + '개 중 ' + stats.fresh.correct + '개를 맞혔습니다.');
        return lines.join(' ');
    }

    function panel(entry, data, growth, esc, editable) {
        if (entry.session.archived) return '';
        if (!growth || growth.status === 'loading') return '<p role="status">학생 성장 기록을 확인하는 중입니다.</p>';
        if (growth.status === 'restricted') return '<p>담당 학생과 현재 응시를 확인할 수 없습니다. 결과를 새로고침해 주세요.</p>';
        const stats = analyze(entry, data);
        const tile = (title, value, caption) => '<div><span>' + title + '</span><strong>' + value + '</strong><small>' + caption + '</small></div>';
        const packetText = (p, label) => !p.issued ? '<div><b>' + label + '</b><span>배부 없음</span></div>' :
            '<div><b>' + label + '</b><span>제출 ' + p.submitted + '/' + p.issued +
            '회 · 표시 미확인 ' + (p.submitted - p.reviewed) + '회</span><span>오답 표시 ' +
            (p.items ? p.marked + '/' + p.items + '문항' : '미확인') + '</span></div>';
        const packets = growth?.status !== 'ready' ? '' :
            !growth.current.packets || !growth.previous.packets ? '<small>개별 오답 클리닉 배부 기록 미확인</small>' :
            !growth.current.packets.issued && !growth.previous.packets.issued ? '<small>두 기간에 개별 오답 클리닉 배부 기록이 없습니다.</small>' :
            '<section class="ac-growth-periods"><h4>개별 오답 클리닉</h4>' + packetText(growth.previous.packets, '직전 28일') +
            packetText(growth.current.packets, '최근 28일') + '</section><small>배부 자료 생성일 기준 · 제출 / 배부 횟수, 학생이 오답으로 표시한 수 / 표시를 저장한 자료의 문항 수입니다. 시험 정답률과 별개입니다.</small>';
        const official = growth?.status === 'ready' ? ['exam','clinic'].map(kind => {
            if (kind === 'clinic' && [growth.previous.clinic, growth.current.clinic].every(c => !c.submitted && !c.absent && !c.incomplete)) {
                return '<small>두 기간에 보충 클리닉 시험 기록이 없습니다.</small>';
            }
            const row = p => {
                const cell = p[kind];
                return '<div><small>' + p.from + ' ~ ' + p.through + '</small><b>' + rate(cell) + '</b>' +
                    '<span>제출 ' + cell.submitted + '회 · 미응시 ' + cell.absent + '회 · 확인 보류 ' + cell.incomplete + '회</span>' +
                    '<span>부분 ' + cell.partial + '문항 · 미확인 ' + cell.unchecked + '문항</span></div>';
            };
            return '<section class="ac-growth-periods"><h4>' + (kind === 'exam' ? '일반 시험' : '보충 클리닉') +
                '<br><em>' + trend(growth, kind) + '</em></h4>' + row(growth.previous) + row(growth.current) + '</section>';
        }).join('') + (growth.current.unknown_kind + growth.previous.unknown_kind ?
            '<small>구분할 수 없는 출제 ' + (growth.current.unknown_kind + growth.previous.unknown_kind) + '회는 제외했습니다.</small>' : '') :
            growth?.status === 'limit' ? '<p>비교 범위가 ' + growth.limit + '회를 넘어 일부 결과로 추세를 계산하지 않았습니다.</p>' :
            '<p>기간별 기록을 확인하지 못했습니다. <button type="button" class="ac-button" data-ac-action="growth-retry">다시 조회</button></p>';
        const solved = stats.hasOriginalHistory ? stats.original : stats.latest;
        const text = memo(entry, stats, growth);
        return '<h3>학생 성장 <small>교사용 · ' + esc(entry.pack.assignment.className) + ' · ' + esc(entry.session.name || '이름 미확인') + '</small></h3>' +
            '<p>최초 정답률 · 출제일 기준 직전 28일과 최근 28일 (한국 시간)</p>' + official +
            '<small>회차별 현재 유효한 첫 제출의 정답 / 정오 확인 문항입니다. 미응시는 배정 명단에 있고 제출 기록이 없는 경우입니다. 부분득점과 미확인은 빼고 계산합니다.</small>' +
            packets + '<h4>이번 응시 자습 · ' + esc(entry.pack.assignment.date || '출제일 미확인') + ' 출제분의 조회 시점 누적</h4>' +
            '<div class="ac-growth-stats">' +
                tile('원본 재해결', fraction(solved), stats.hasOriginalHistory ? '한 번 이상 해결 / 정오 확인 원본' : '자습표 최근 정답 / 정오 확인 원본') +
                tile('새 유사 첫 시도', fraction(stats.fresh), '첫 정답 / 정오 확인 첫 시도') +
                tile('반복 오답', fraction(stats.repeated), '자습 오답 2회 이상 / 정오 확인 복습 묶음') + '</div>' +
            '<small>공식 오답 ' + stats.wrong + '문항 기준 · 자습 기록은 성적에 반영하지 않습니다. ' +
                (stats.journal ? '<br>복습 이력 · 모르겠음 ' + stats.unknown + '회. ' : '복습 이력이 없어 첫 시도와 반복 오답은 미확인입니다. ') +
                (stats.legacy ? '<br>자습표 최근 기록 · 유사 정답 ' + fraction(stats.similar) + ' · 모르겠음 ' + stats.latestUnknown + '개 · 미시도 ' + stats.unattempted + '개. ' : '자습표 연결 미확인. ') +
                (stats.uncertain ? '구분할 수 없는 기록은 제외했습니다.' : '') + '</small>' +
            (stats.next.length ? '<h4>보강할 유형</h4><ul>' + stats.next.map(skill => '<li>' + esc(skill.label) + ' · ' +
                skill.nos.join(', ') + '번' + (!skill.pending ? ' · 원본 해결 확인' : '') + (skill.repeated ? ' · 반복 오답 ' + skill.repeated + '문항' : '') + '</li>').join('') + '</ul>' :
                '<small>보강을 제안할 확정 오답이 없습니다.</small>') +
            (text ? '<section class="ac-growth-note"><p>' + esc(text) + '</p><button type="button" class="ac-button" data-ac-action="growth-add"' +
                (editable ? '' : ' disabled') + '>선생님 의견에 추가</button><small>의견은 직접 저장해 주세요. 자동 발송되지 않습니다.</small></section>' : '');
    }

    return { analyze, matches, memo, panel, trend };
});
