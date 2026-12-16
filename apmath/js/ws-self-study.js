/**
 * AP Math OS [js/ws-self-study.js]
 * 학생 자습 기록(포털 "오답 다시 풀기"·"유사 문항 풀어보기")을 선생님 화면에 보여 주는 계산과 마크업.
 * 화면 코드(ws-exam-workspace.js·student.js)는 이 파일의 함수만 부른다. DOM·네트워크·저장소를 쓰지 않는 순수 함수라
 * tests/ws-self-study.test.js가 그대로 불러 검사한다.
 *
 * 입력 모양은 서버 응답을 그대로 따른다(학생 화면 student/self-study-record.js와 같은 계약):
 *   세트 1건 = 학생 x 시험 배정 x kind('wrong' | 'similar')
 *   { student_id, assignment_id, kind, total, correct, wrong, updated_at, completed_at, items? }
 *   items 원소 = { k, u, src, r: 'c'|'w'|'u'|null, why: 'calc'|'misread'|'concept'|'method'|'guess'|null, n, t }
 *   반 단위 시험 조회(by-class의 assignment 분기)는 items가 있고, 학생 상세(detail-data)는 집계 숫자만 있다.
 * self_study_available과 review_available은 별개다. 꺼진 기록이나 조회하지 못한 기록은 판정하지 않는다.
 */
(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.WsSelfStudy = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    // 학생 화면(student/self-study-record.js)의 WHY_LABELS와 같은 말.
    const WHY_ORDER = ['calc', 'misread', 'concept', 'method', 'guess'];
    const WHY_LABELS = { calc: '계산 실수', misread: '문제를 잘못 읽음', concept: '개념을 모름', method: '풀이 방법이 안 떠오름', guess: '찍음' };
    const KIND_LABELS = { wrong: '오답 다시 풀기', similar: '유사 문항' };
    const ANSWERED = ['c', 'w', 'u'];
    const TOP_WRONG_QUESTIONS = 5;

    const text = value => String(value ?? '');
    const num = value => { const n = Number(value); return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0; };

    function defaultEsc(value) {
        return text(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    /** items가 배열이면 정상 원소만, JSON 문자열이면 한 번 풀어 본다. 깨졌으면 null. */
    function cleanItems(raw) {
        let list = raw;
        if (typeof list === 'string') {
            try { list = JSON.parse(list); } catch (e) { return null; }
        }
        if (!Array.isArray(list)) return null;
        return list.filter(item => item && typeof item === 'object' && !Array.isArray(item));
    }

    /** 세트 한 건의 풀이 현황. items가 비었거나 깨졌으면 서버가 계산해 둔 숫자(correct·wrong)로 대신한다. */
    function setStats(set) {
        const items = cleanItems(set && set.items);
        if (items && items.length) {
            let correct = 0;
            let wrong = 0;
            items.forEach(item => {
                if (item.r === 'c') correct += 1;
                else if (item.r === 'w' || item.r === 'u') wrong += 1;
            });
            return { answered: correct + wrong, correct, wrong, items };
        }
        const correct = num(set && set.correct);
        const wrong = num(set && set.wrong);
        return { answered: correct + wrong, correct, wrong, items: null };
    }

    /** 문항 원본 번호: src, 없으면 키("w:12", "s:12:파일:3")에서 읽는다. 못 읽으면 0. */
    function sourceNo(item) {
        const direct = Number(item && item.src);
        if (Number.isFinite(direct) && direct > 0 && item.src !== null && item.src !== '') return Math.floor(direct);
        const match = /^[ws]:(\d{1,4})(?::|$)/.exec(text(item && item.k));
        return match ? Number(match[1]) : 0;
    }

    function kstMonthDay(iso) {
        const ms = Date.parse(text(iso));
        if (!Number.isFinite(ms)) return '';
        const d = new Date(ms + 9 * 3600 * 1000).toISOString();
        return `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`;
    }

    function pairText(stats) {
        return `${stats.correct}/${stats.answered}`;
    }

    /**
     * 반 단위 요약.
     * rows: 시험 상세의 학생 줄 [{ sid, name, pending, wrongs: [] }]  (학생 명단·제출 여부·오답)
     * 반환: null(그리지 않음) 또는
     *   { targetCount, practicedCount, similarCount, hasRecords, notDone: [이름], stillWrong: [{ no, students, unknown }],
     *     why: [{ code, label, students }], byStudent: { sid: { text, title } } }
     */
    function summarizeClass({ rows, selfStudy, available } = {}) {
        if (available !== true || !Array.isArray(selfStudy)) return null;
        const roster = Array.isArray(rows) ? rows : [];
        const bySid = new Map(roster.map(row => [text(row.sid), row]));

        const perStudent = new Map();
        selfStudy.forEach(set => {
            if (!set || typeof set !== 'object') return;
            const sid = text(set.student_id);
            if (!bySid.has(sid)) return; // 이 시험 명단에 없는 학생(제외·전반)은 센 사람 수에 넣지 않는다.
            const kind = set.kind === 'similar' ? 'similar' : set.kind === 'wrong' ? 'wrong' : '';
            if (!kind) return;
            const stats = setStats(set);
            const entry = perStudent.get(sid) || {};
            // 같은 학생·같은 kind가 둘이면(있을 수 없지만) 더 많이 푼 쪽을 쓴다.
            if (!entry[kind] || stats.answered > entry[kind].answered) entry[kind] = stats;
            perStudent.set(sid, entry);
        });

        const practicedIds = new Set();
        const similarIds = new Set();
        const byStudent = {};
        const stillMap = new Map();
        const whySets = new Map();
        perStudent.forEach((entry, sid) => {
            const wrongSet = entry.wrong && entry.wrong.answered > 0 ? entry.wrong : null;
            const similarSet = entry.similar && entry.similar.answered > 0 ? entry.similar : null;
            if (!wrongSet && !similarSet) return;
            practicedIds.add(sid);
            if (similarSet) similarIds.add(sid);
            const parts = [];
            if (wrongSet) parts.push(`다시 풂 ${pairText(wrongSet)}`);
            if (similarSet) parts.push(`유사 ${pairText(similarSet)}`);
            const titleParts = [];
            if (wrongSet) titleParts.push(`${KIND_LABELS.wrong} ${wrongSet.answered}문항 중 ${wrongSet.correct}문항 맞음`);
            if (similarSet) titleParts.push(`${KIND_LABELS.similar} ${similarSet.answered}문항 중 ${similarSet.correct}문항 맞음`);
            byStudent[sid] = { text: parts.join(' · '), title: titleParts.join(' / ') };

            const stillOfStudent = new Map(); // 문항 번호 -> 모름 여부(그 학생이 한 번이라도 '모름'이면 true)
            [wrongSet, similarSet].forEach(stats => {
                if (!stats || !stats.items) return;
                stats.items.forEach(item => {
                    if (item.r === 'w' || item.r === 'u') {
                        const no = sourceNo(item);
                        if (no) stillOfStudent.set(no, stillOfStudent.get(no) === true || item.r === 'u');
                        if (WHY_ORDER.includes(item.why)) {
                            if (!whySets.has(item.why)) whySets.set(item.why, new Set());
                            whySets.get(item.why).add(sid);
                        }
                    }
                });
            });
            stillOfStudent.forEach((unknown, no) => {
                const cur = stillMap.get(no) || { no, students: 0, unknown: 0 };
                cur.students += 1;
                if (unknown) cur.unknown += 1;
                stillMap.set(no, cur);
            });
        });

        // 다시 풀 거리가 있는 학생(제출했고 틀린 문항이 있음) + 실제로 푼 학생.
        const target = new Set(practicedIds);
        roster.forEach(row => { if (!row.pending && Array.isArray(row.wrongs) && row.wrongs.length) target.add(text(row.sid)); });
        const notDone = roster.filter(row => target.has(text(row.sid)) && !practicedIds.has(text(row.sid))).map(row => text(row.name));

        const stillWrong = [...stillMap.values()]
            .sort((a, b) => b.students - a.students || a.no - b.no)
            .slice(0, TOP_WRONG_QUESTIONS);
        const why = WHY_ORDER.filter(code => whySets.has(code)).map(code => ({ code, label: WHY_LABELS[code], students: whySets.get(code).size }));

        return {
            targetCount: target.size,
            practicedCount: practicedIds.size,
            similarCount: similarIds.size,
            hasRecords: practicedIds.size > 0,
            notDone, stillWrong, why, byStudent
        };
    }

    /** 요약 한 줄 글. 기록이 없으면 null. */
    function summaryLine(summary) {
        if (!summary || !summary.hasRecords) return null;
        const parts = [`${summary.targetCount}명 중 ${summary.practicedCount}명 다시 풀었음`];
        if (summary.similarCount > 0) parts.push(`유사 문항 ${summary.similarCount}명`);
        return parts.join(' · ');
    }

    /**
     * 시험 상세의 자습 칸. summary가 null(기능 꺼짐·필드 없음)이면 빈 문자열.
     * 기록 0건: 풀 거리가 있는 학생(오답 있음)이 있을 때만 옅은 한 줄, 없으면 아무것도 그리지 않는다.
     */
    function renderClassHtml(summary, { esc = defaultEsc, open = false, alongsideReview = false } = {}) {
        if (!summary) return '';
        if (!summary.hasRecords) {
            return summary.targetCount > 0 ? '<div class="wsx-ss wsx-ss--empty">자습 기록 없음</div>' : '';
        }
        const sections = [];
        if (summary.notDone.length) {
            sections.push(`<div class="wsx-ss__sec">
                <div class="wsx-ss__h">${alongsideReview ? '기존 자습 기록이 없는 학생' : '아직 안 푼 학생'} <span class="wsx-ss__sub">${summary.notDone.length}명</span></div>
                <div class="wsx-ss__names">${summary.notDone.map(name => `<span class="wsx-ss__name">${esc(name)}</span>`).join('')}</div>
            </div>`);
        }
        if (summary.stillWrong.length) {
            sections.push(`<div class="wsx-ss__sec">
                <div class="wsx-ss__h">다시 풀고도 틀린 문항</div>
                ${summary.stillWrong.map(q => `<div class="wsx-ss__row"><span class="wsx-ss__rowlabel">${esc(q.no)}번${q.unknown ? ` <span class="wsx-ss__sub">모름 ${q.unknown}명</span>` : ''}</span><span class="wsx-ss__rowcount">${q.students}명</span></div>`).join('')}
            </div>`);
        } else {
            sections.push('<div class="wsx-ss__sec"><div class="wsx-ss__ok">다시 푼 문항은 모두 맞혔습니다.</div></div>');
        }
        if (summary.why.length) {
            sections.push(`<div class="wsx-ss__sec">
                <div class="wsx-ss__h">틀린 이유</div>
                <div class="wsx-ss__whys">${summary.why.map(w => `<span class="wsx-ss__why">${esc(w.label)} <b>${w.students}명</b></span>`).join('')}</div>
            </div>`);
        }
        return `<details class="wsx-ss"${open ? ' open' : ''} ontoggle="wsxSelfStudyToggle(this)">
            <summary class="wsx-ss__summary"><span class="wsx-ss__tag">${alongsideReview ? '기존 자습' : '자습'}</span><span class="wsx-ss__line">${esc(summaryLine(summary))}</span></summary>
            <div class="wsx-ss__body">${sections.join('')}</div>
        </details>`;
    }

    /** 학생 한 줄 표시(작은 칩). 풀지 않았으면 빈 문자열. */
    function renderBadgeHtml(summary, sid, { esc = defaultEsc } = {}) {
        const badge = summary && summary.byStudent ? summary.byStudent[text(sid)] : null;
        return badge ? `<span class="wsx-ss-badge" title="${esc(badge.title)}">${esc(badge.text)}</span>` : '';
    }

    /**
     * 학생 상세 성적 탭: 시험(assignment) 한 건의 자습 한 줄. detail-data는 집계 숫자만 오고, 틀린 이유는 세트별 why_counts로 온다(없으면 생략).
     * sets: detail-data의 self_study 전체. 해당 시험의 기록이 없으면 null.
     */
    function studentExamLine(sets, assignmentId) {
        const id = text(assignmentId);
        if (!id || !Array.isArray(sets)) return null;
        const mine = sets.filter(set => set && text(set.assignment_id) === id);
        const parts = [];
        let latest = '';
        ['wrong', 'similar'].forEach(kind => {
            const stats = mine.filter(set => set.kind === kind).map(setStats).sort((a, b) => b.answered - a.answered)[0];
            if (!stats || stats.answered <= 0) return;
            parts.push(`${KIND_LABELS[kind]} ${stats.answered}문항 중 ${stats.correct}개 맞음`);
        });
        if (!parts.length) return null;
        mine.forEach(set => { if (text(set.updated_at) > latest) latest = text(set.updated_at); });
        const day = kstMonthDay(latest);
        const top = topWhy(mine);
        return `${day ? `${day} ` : ''}자습 · ${parts.join(' · ')}${top ? ` · 주로 ${top}` : ''}`;
    }

    /**
     * 서버가 세트마다 실어 주는 why_counts({calc, ...})를 합쳐 가장 많은 이유 하나(동률이면 둘까지)의 문구.
     * why_counts가 하나도 없거나(옛 서버) 틀린 이유가 0건이면 ''.
     */
    function topWhy(sets) {
        const total = {};
        sets.forEach(set => {
            const counts = set && set.why_counts;
            if (!counts || typeof counts !== 'object') return;
            WHY_ORDER.forEach(code => { total[code] = (total[code] || 0) + num(counts[code]); });
        });
        const max = Math.max(0, ...WHY_ORDER.map(code => total[code] || 0));
        if (max <= 0) return '';
        return WHY_ORDER.filter(code => (total[code] || 0) === max).slice(0, 2).map(code => WHY_LABELS[code]).join('·');
    }

    /** 시험 목록 항목의 작은 표시 글. 값이 없거나(옛 서버) 0이면 ''. */
    function examListBadgeText(count) {
        const n = Number(count);
        return Number.isFinite(n) && n > 0 ? `자습 ${Math.floor(n)}명` : '';
    }

    /** 목록 응답(assignments)이 알려 주는 그 시험의 자습 인원: 숫자면 그 값, 필드가 없으면 null(모름). */
    function listCount(assignments, assignmentId, field = 'self_study_students') {
        const id = text(assignmentId);
        const row = (Array.isArray(assignments) ? assignments : []).find(a => a && text(a.id) === id);
        const n = row ? row[field] : undefined;
        return typeof n === 'number' && Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
    }

    /**
     * 시험을 열 때 assignment 조회가 필요한 id와, 목록이 이미 "0명"이라고 알려 추가 호출 없이 빈 기록으로 둘 id를 나눈다.
     * 필드를 모르는 id(옛 서버·목록에 없는 id)는 지금처럼 조회한다. 0명이어도 "자습 기록 없음" 한 줄은 오답 있는 학생이 있으면 그려진다.
     */
    function planLoad(ids, assignments) {
        const fetch = [];
        const empty = [];
        (Array.isArray(ids) ? ids : []).forEach(id => {
            const noStudy = listCount(assignments, id) === 0;
            const reviewCount = listCount(assignments, id, 'review_students');
            (noStudy && !reviewCount ? empty : fetch).push(id);
        });
        return { fetch, empty };
    }

    function renderStudentLineHtml(sets, assignmentId, { esc = defaultEsc } = {}) {
        const line = studentExamLine(sets, assignmentId);
        return line ? `<span class="ap-ss-line__text">${esc(line)}</span>` : '';
    }

    // 자동 오답 학습은 기존 자습 세트·공식 시험 점수와 합산하지 않는다.
    // 한 오답의 원본은 여러 번 맞혀도 한 번만 재해결, 연습 문항은 시도별로 표시한다.
    const PRACTICE_KINDS = { direct: '유사문항', tpl: '같은 풀이', pt: '같은 유형', fresh: '새 문항 첫 시도' };
    const REVIEW_NOTICE = '학생 자습 기록 · 시험 성적과 별개';
    function needsReviewTypes(items) {
        return Array.isArray(items) && items.some(row => row && (row.pt || row.tpl) && (num(row.wrong_count) || num(row.unknown_count)));
    }
    function reviewProgress({ sid, session, wrongs, available, review, concept, typeLabel } = {}) {
        if (available !== true || !Array.isArray(review) || !session?.assignment_id || !session.id || !sid ||
            session.scoring_status === 'provisional' || num(session.missing_count) ||
            text(session.student_id) !== text(sid)) return null;
        const nos = [...new Set((Array.isArray(wrongs) ? wrongs : []).map(Number)
            .filter(n => Number.isSafeInteger(n) && n > 0))].sort((a, b) => a - b);
        if (!nos.length) return null;
        const byNo = new Map();
        for (const item of review) {
            if (!item || text(item.student_id) !== text(sid) || text(item.assignment_id) !== text(session.assignment_id) ||
                (item.session_id && text(item.session_id) !== text(session.id))) continue;
            const no = Number(item.original_no);
            if (!nos.includes(no)) continue;
            // 응시가 식별되지 않거나 같은 원본에 두 집계가 있으면 덧셈도 임의 선택도 하지 않는다.
            byNo.set(no, !item.session_id || byNo.has(no) ? null : item);
        }
        const result = { total: nos.length, unstarted: [], recovered: [], repeated: [], guidance: [],
            unknown: 0, unconfirmed: [], practice: {}, practiced: 0 };
        for (const no of nos) {
            const item = byNo.get(no);
            if (item === null) { result.unconfirmed.push(no); continue; }
            const attempts = num(item?.original_attempts) + num(item?.practice_attempts);
            if (!attempts) { result.unstarted.push(no); continue; }
            result.practiced++;
            if (num(item.original_correct) && num(item.original_attempts)) result.recovered.push(no);
            result.unknown += num(item.unknown_count);
            const wrong = Math.min(num(item.wrong_count), attempts - num(item.unknown_count) -
                num(item.original_correct) - num(item.practice_correct));
            if (wrong >= 2) result.repeated.push(no);
            // 학생이 직접 표시한 '모름'도 지도 참고는 가능하지만 오답은 아니다.
            if ((wrong > 0 && item.last_outcome === 'wrong') || (wrong >= 2 && !item.last_outcome) ||
                (num(item.unknown_count) && item.last_outcome === 'unknown')) {
                const label = concept?.(session, no)?.label;
                // PT/TPL은 연습 후보의 힌트다. 등록 사전으로 확인한 한글명만 참고로 보여 준다.
                const hint = (item.pt || item.tpl) && typeLabel?.({ pt: item.pt, tpl: item.tpl });
                const reason = WHY_ORDER.includes(item.last_reason) ? WHY_LABELS[item.last_reason] : '';
                const type = hint && hint !== '유형 미분류' && hint !== label ? `연습 유형 참고: ${hint}` : '';
                result.guidance.push([`${no}번`, label, reason, type, !label && !type && '유형 확인 필요'].filter(Boolean).join(' '));
            }
            const kinds = Object.keys(PRACTICE_KINDS);
            // Older responses can supply the combined practice count without a breakdown.
            if (!kinds.some(k => k !== 'fresh' && num(item[k + '_attempts']))) kinds.push('practice');
            for (const kind of kinds) {
                const tried = num(item[kind + '_attempts']);
                if (!tried) continue;
                const pair = result.practice[kind] ||= { attempts: 0, correct: 0 };
                pair.attempts += tried;
                pair.correct += Math.min(num(item[kind + '_correct']), tried);
            }
        }
        return result;
    }

    function renderReviewLineHtml(progress, { esc = defaultEsc, student = false } = {}) {
        if (!progress) return '';
        const numbers = list => list.map(no => no + '번').join(', ');
        const parts = [];
        if (progress.unstarted.length) parts.push('미학습 ' + numbers(progress.unstarted));
        if (progress.recovered.length) parts.push('원본 재해결 ' + numbers(progress.recovered));
        else if (progress.practiced) parts.push('원본 재해결 없음');
        for (const [kind, pair] of Object.entries(progress.practice)) {
            parts.push(`${PRACTICE_KINDS[kind] || '연습 문항'} ${pair.attempts}회 중 ${pair.correct}회 정답`);
        }
        if (progress.repeated.length) parts.push('반복 오답 ' + numbers(progress.repeated));
        if (progress.unknown) parts.push(`모름 ${progress.unknown}회(오답 제외)`);
        if (progress.unconfirmed.length) parts.push('확인 필요 ' + numbers(progress.unconfirmed));
        const help = progress.guidance.length ? `<div>추가 지도 · ${esc(progress.guidance.join(' · '))}</div>` : '';
        return `<div class="ap-ss-line__text" ${student ? 'data-review-student' : 'data-review-row'}>
            ${student ? `<div>${REVIEW_NOTICE}</div>` : ''}<div>${esc(parts.join(' · '))}</div>${help}</div>`;
    }

    function summarizeReviewClass(rows, loaded, concept, typeLabel) {
        const byStudent = new Map();
        for (const row of Array.isArray(rows) ? rows : []) {
            if (row.pending || row.provisional || (row.current && (row.current.state !== 'submitted' || num(row.current.missing_count)))) continue;
            const entry = loaded?.[row.session?.assignment_id];
            const progress = reviewProgress({ sid: row.sid, session: row.session, wrongs: row.wrongs,
                available: entry?.reviewAvailable, review: entry?.review, concept, typeLabel });
            if (progress) byStudent.set(text(row.sid), progress);
        }
        return byStudent;
    }

    function renderReviewClassHtml(byStudent) {
        if (!byStudent?.size) return '';
        const rows = [...byStudent.values()];
        const count = key => rows.filter(p => p[key].length > 0).length;
        const direct = rows.reduce((sum, p) => sum + (p.practice.direct?.correct || 0), 0);
        const attempts = rows.reduce((sum, p) => sum + (p.practice.direct?.attempts || 0), 0);
        const line = [`미학습 문항 있음 ${count('unstarted')}명`, `원본 재해결 ${count('recovered')}명`,
            attempts && `유사문항 ${attempts}회 중 ${direct}회 정답`, `반복 오답 ${count('repeated')}명`, `추가 지도 ${count('guidance')}명`];
        return `<section class="wsx-ss" data-review-class><div class="wsx-ss__body">
            <div class="wsx-ss__sec"><div class="wsx-ss__h">오답 학습 <span class="wsx-ss__sub">${REVIEW_NOTICE}</span></div>
            <div class="wsx-ss__line">${line.filter(Boolean).join(' · ')}</div></div></div></section>`;
    }

    return { WHY_LABELS, KIND_LABELS, setStats, sourceNo, summarizeClass, summaryLine, renderClassHtml, renderBadgeHtml, studentExamLine, renderStudentLineHtml, topWhy, examListBadgeText, listCount, planLoad,
        reviewProgress, summarizeReviewClass, renderReviewLineHtml, renderReviewClassHtml, needsReviewTypes };
});
