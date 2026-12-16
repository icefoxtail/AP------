(function (root) {
    'use strict';

    const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
    const pct = value => Number.isFinite(value) ? new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 1 }).format(value) + '%' : '—';
    const rate = (n, d) => d ? 100 * n / d : null;
    const stages = ['기초', '기본', '응용', '심화', '최상위'];
    const symbols = { correct: 'O', wrong: '×', partial: '△', unchecked: '·' };
    const marks = { correct: '정답', wrong: '오답', partial: '부분득점', unchecked: '미확인' };
    // Display-only wording for reviewed methods. Stored source text stays intact.
    const parentMethods = new Map([
        ['부채꼴 넓이로 반지름을 구한 뒤 굴림 이동거리를 계산한다', '부채꼴의 넓이로 반지름을 구하고, 도형이 굴러간 거리를 계산합니다.'],
        ['정육각형을 정삼각형과 중심각 60° 부채꼴로 분할한다', '정육각형을 정삼각형과 중심각이 60°인 부채꼴로 나누어 풉니다.'],
        ['반원의 세 호를 길이비로 나눠 중심각을 복원한다', '반원을 이루는 세 호의 길이 비를 이용해 중심각을 구합니다.'],
        ['정이십각형의 대각선을 네 꼭짓점에서 세고 중복을 뺀다', '정이십각형의 네 꼭짓점에서 대각선 수를 센 뒤, 중복해서 센 만큼 뺍니다.'],
        ['남은 구의 부피로 반지름을 찾고 곡면·절단면을 합한다', '남은 부분의 부피로 반지름을 구하고, 곡면과 잘린 면의 넓이를 더합니다.'],
        ['상대도수를 20명 기준 정수 도수로 바꿔 순서 조건을 적용한다', '상대도수를 전체 20명에 맞는 인원수로 바꾼 뒤, 문제의 순서 조건을 적용합니다.'],
        ['이등변삼각형의 밑각과 삼각형 내각합을 결합한다', '이등변삼각형의 두 밑각이 같다는 성질과 삼각형의 내각의 합을 이용합니다.']
    ]);

    const saveLabels = {
        clean: '저장 전', dirty: '변경 사항 저장 전', loading: '저장한 상담을 불러오는 중',
        saving: '상담 저장 중', saved: '상담 저장됨', publishing: '발행본 보관 중', published: '발행본 보관됨',
        error: '저장 상태를 확인하지 못했습니다.', conflict: '다른 화면에서 상담 내용이 변경됐습니다.'
    };

    function toolButton(action, label, disabled = false, attrs = '') {
        return '<button type="button" class="ac-tool" data-ac-action="' + action + '"' +
            (disabled ? ' disabled' : '') + attrs + '>' + label + '</button>';
    }

    function counselToolbar({ status = 'clean', historyOpen = false, canSave = true, canPublish = true, canPrint = true, message, subtext } = {}) {
        const busy = ['loading', 'saving', 'publishing'].includes(status);
        const blocked = busy || status === 'conflict';
        return '<section class="ac-counsel-tools" aria-label="현재 상담">' +
            '<p role="status" data-ac-save-status data-state="' + esc(status) + '">' + esc(message || saveLabels[status] || '') + '</p>' +
            (subtext ? '<p class="ac-muted">' + esc(subtext) + '</p>' : '') +
            (status === 'conflict' ? toolButton('reload-draft', '저장된 의견 확인') : '') +
            '<div class="ac-tool-row"><div class="ac-tool-group">' + toolButton('save', '상담 저장', blocked || !canSave) +
            toolButton('publish', '발행본 보관', blocked || !canPublish) +
            toolButton('history', '이전 발행본', busy, ' aria-expanded="' + Boolean(historyOpen) + '"') + '</div>' +
            '<div class="ac-tool-group">' + toolButton('copy', '문구 복사') + toolButton('print', '인쇄', !canPrint) + '</div></div></section>';
    }

    const publicationClock = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });

    function publicationTime(value) {
        if (!value) return '';
        const date = new Date(value);
        return Number.isFinite(date.getTime())
            ? '<time datetime="' + esc(date.toISOString()) + '">' + esc(publicationClock.format(date)) + '</time>' : '';
    }

    function publicationList(rows = []) {
        return '<section class="ac-publications" aria-label="이전 발행본"><h3>이전 발행본</h3>' +
            (rows.length ? '<ul>' + rows.map(row => '<li><button type="button" class="ac-publication-row" data-ac-action="open-publication" data-value="' +
                esc(row.id) + '"><strong>' + (row.version ? esc(row.version) + '차 발행본' : '발행본') + '</strong>' + publicationTime(row.createdAt) +
                '<span>열기</span></button></li>').join('') + '</ul>' : '<p class="ac-muted">이 응시에 보관한 발행본이 없습니다.</p>') + '</section>';
    }

    function publicationToolbar({ version, createdAt, canRestore = true }) {
        return '<section class="ac-counsel-tools" aria-label="보관한 상담"><h3>' + (version ? esc(version) + '차 발행본' : '발행본') + '</h3>' +
            publicationTime(createdAt) + '<div class="ac-tool-row"><div class="ac-tool-group">' +
            toolButton('current', '현재 상담으로') + toolButton('restore', '의견을 가져와 새로 작성', !canRestore) +
            '</div><div class="ac-tool-group">' + toolButton('copy', '문구 복사') + toolButton('print', '인쇄') + '</div></div></section>';
    }

    function paperHeader(title, kicker, meta, page) {
        return '<header class="ac-paper-head"><div><p>' + esc(kicker) + '</p><h2>' + esc(title) +
            '</h2></div><span>AP 수학학원' + (page ? '<span' + (/^\d+ \/ \d+$/.test(page) ? ' class="ac-screen-page"' : '') + '><br>' + esc(page) + '</span>' : '') +
            '</span></header>' + (meta ? '<p class="ac-paper-meta">' + esc(meta) + '</p>' : '');
    }

    function rowTitle(title, detail = '') {
        return '<h3 class="ac-rule">' + esc(title) + (detail ? '<small>' + esc(detail) + '</small>' : '') + '</h3>';
    }

    function markChip(question, mark, interactive = false, difficulty = false) {
        const stage = question.difficulty;
        const data = interactive ? ' data-ac-question="' + question.no + '" aria-pressed="false"' : '';
        const tag = interactive ? 'button type="button"' : 'span';
        const closeTag = interactive ? 'button' : 'span';
        const label = question.no + '번 ' + marks[mark] + (stage ? ', 난도 ' + stage + '단계' : '');
        return '<' + tag + data + ' class="ac-chip ' + mark + (difficulty && stage ? ' ac-stage-' + stage : '') +
            (question.essay ? ' ac-written' : '') + '" aria-label="' + label + '">' + question.no +
            '<small aria-hidden="true">' + (difficulty ? (stage || '·') + ' ' : '') + symbols[mark] + '</small></' + closeTag + '>';
    }

    function partialResult(group) {
        if (!group.total || !group.unchecked) return '';
        const wrong = group.wrong ?? Math.max(0, group.total - group.correct - group.unchecked);
        const known = group.correct + wrong + (group.partial || 0);
        return '<span class="ac-result-status">' + (known
            ? '정답 ' + group.correct + ' · 오답 ' + wrong + (group.partial ? ' · 부분득점 ' + group.partial : '') : '결과 미확인') +
            '</span><small class="ac-result-detail">' + (known ? '미확인 ' + group.unchecked : group.total + '문항') + '</small>';
    }

    function levelRows(report, naturalCopy = false) {
        return report.byLevel.filter(group => group.total).map(group => {
            const stage = Number(group.level ?? group.key);
            if (!stages[stage - 1]) return '';
            const partial = naturalCopy ? partialResult(group) : '';
            return '<div class="ac-stage-summary"><b>' + stage + '단계 <span>' + stages[stage - 1] +
                '</span></b>' + (partial || '<strong>' + group.correct + ' <small>/ ' + group.total + '</small></strong>' +
                '<span>' + (group.unchecked ? '미확인 ' + group.unchecked : group.total < 3 ? '문항 수 참고' : pct(rate(group.correct, group.total))) + '</span>') + '</div>';
        }).join('');
    }

    function bars(groups, naturalCopy = false) {
        return groups.map(group => {
            const known = group.correct + group.wrong;
            const partial = naturalCopy ? partialResult(group) : '';
            return '<div class="ac-unit"><b>' + esc(group.key) + '</b><span class="ac-track"><i style="width:' +
                (rate(group.correct, group.total) ?? 0) + '%"></i><i class="ac-wrong-bar" style="width:' +
                (rate(group.wrong, group.total) ?? 0) + '%"></i></span><span>' + (partial || '<strong>' + group.correct + '</strong> / ' +
                group.total + (known < group.total ? '<small>미확인 ' + (group.total - known) + '</small>' : '')) + '</span></div>';
        }).join('');
    }

    function matrix(report, naturalCopy = false) {
        const levels = report.byLevel.filter(group => group.total).map(group => group.key);
        const units = report.levelByUnit.rows.filter(row => row.unit);
        if (!units.length || !levels.length) return '';
        return '<table class="ac-heat"><thead><tr><th scope="col">단원</th>' +
            levels.map(level => '<th scope="col">' + level + '단계</th>').join('') + '</tr></thead><tbody>' +
            units.map(unit => '<tr><th scope="row">' + esc(unit.unit) + '</th>' + levels.map(level => {
                const { total, correct, unchecked } = unit.cells[level];
                const color = total < 3 || unchecked ? '' : correct / total >= 0.7 ? 'ac-heat-good' : 'ac-heat-focus';
                const partial = naturalCopy ? partialResult(unit.cells[level]) : '';
                return '<td class="' + color + '">' + (partial || (total
                    ? correct + ' / ' + total + (unchecked ? '<small>미확인 ' + unchecked + '</small>' : '')
                    : '—')) + '</td>';
            }).join('') + '</tr>').join('') + '</tbody></table>';
    }

    function attemptPage(group, entry, memo, interactive) {
        const { report, session, pack, questions, summary, types } = entry;
        const totals = report.totals;
        const known = totals.correct + totals.wrong + (totals.partial || 0);
        const completeRate = totals.total && !totals.unchecked ? rate(totals.correct, totals.total) : null;
        const blue = rate(totals.correct, totals.total) ?? 0;
        const orange = blue + (rate(totals.wrong + (totals.partial || 0), totals.total) ?? 0);
        const donut = 'conic-gradient(#245bc4 0 ' + blue + '%, #db771e ' + blue + '% ' + orange + '%, #edf2fb ' + orange + '% 100%)';
        const comments = types.slice(0, 3).map(type => '<div><b>' + esc(type.label) + '</b><span>' +
            esc(type.nos.map(no => no + '번').join(' · ')) + '</span></div>').join('');
        const naturalCopy = entry.parentCopyVersion === 1;
        const advice = naturalCopy && String(memo || '').trim() ? String(memo) : String(memo || '').trim();
        const gradingScore = session.scoring_status === 'provisional'
            ? '<strong>채점 대기</strong><span>잠정 ' + (session.earned_x100 / 100) + '점 · 미채점 ' + session.missing_count + '문항</span>'
            : session.scoring_status === 'complete' && Number.isFinite(session.score)
                ? '<strong>' + session.score + '점</strong><span>원내 기출 점수</span>' : '';
        const schoolScore = Number.isFinite(session.school_exam_score)
            ? '<p class="ac-state">' + (session.school_exam_score_source === 'manual' ? '교사 수동 총점 ' : '학교 성적 ') + session.school_exam_score + '점</p>' : '';
        const scoreLabel = gradingScore || (naturalCopy
            ? '<strong>' + (completeRate !== null ? pct(completeRate) : known ? '일부 채점' : '채점 전') + '</strong>' +
                (completeRate !== null ? '<span>정답률</span>' : '')
            : '<strong>' + totals.correct + '<small> / ' + totals.total + '</small></strong><span>' +
                (completeRate !== null ? '정답률 ' + pct(completeRate) : known ? known + '문항 확인' : '정오 미확인') + '</span>');
        return '<article class="ac-paper ac-attempt">' +
            paperHeader(group.title.includes('기말') ? '우리 아이의 기말 결과' : '우리 아이의 시험 결과',
                group.title, session.name + ' · ' + pack.assignment.className + ' · ' + (session.date || pack.assignment.date), '1 / 2') +
            (session.archived ? '<p class="ac-state">열람용 응시 · 집계 제외</p>' : '') +
            schoolScore + '<div class="ac-highlight"><div class="ac-donut" style="background:' + donut + '"><div>' +
            scoreLabel + '</div></div><section><h3>' + (naturalCopy ? '이번 시험에서 확인한 점' : '학부모 상담 요약') +
            '</h3><p>' + esc(summary || (naturalCopy ? '채점 기록이 아직 없습니다.' : '')) + '</p>' +
            (naturalCopy ? '' : '<p class="ac-facts"><b>정답 ' + totals.correct + '</b><b class="ac-orange">오답 ' +
                totals.wrong + '</b><span>미확인 ' + totals.unchecked + '</span></p>') + '</section></div>' +
            (report.byLevel.some(row => row.total) ? '<section>' + rowTitle('난도별 결과', naturalCopy ? '현재까지 확인된 채점 결과' : '현재 시험에서 확인한 성취') + '<div class="ac-stage-grid">' + levelRows(report, naturalCopy) + '</div></section>' : '') +
            '<section>' + rowTitle('문항별 정오', interactive ? '번호를 눌러 풀이 근거 보기' : '출제 순서 기준') +
            '<div class="ac-chip-grid">' + questions.map((q, i) => markChip(q, entry.marks[i], interactive)).join('') +
            '</div><p class="ac-key"><b>O</b> 정답 <b class="ac-orange">×</b> 오답 ' + (entry.report.totals.partial ? '<b>△</b> 부분득점 ' : '') + '<b>·</b> 미확인 <span>점선: 서술형</span></p></section>' +
            (report.byUnit.groups.length ? '<section class="ac-analysis-grid"><div>' + rowTitle('단원별 결과') +
                bars(report.byUnit.groups, naturalCopy) + '</div><div>' + rowTitle('단원 × 난도') + (matrix(report, naturalCopy) || '<p class="ac-muted">단원과 난도를 함께 확인할 수 있는 문항이 없습니다.</p>') + '</div></section>' : '') +
            '<section>' + rowTitle('다시 볼 유형', '이 시험에서 틀린 문항 기준') +
            (comments ? '<div class="ac-type-grid">' + comments + '</div>' : '<p class="ac-muted">' +
                (totals.unchecked ? '확인된 오답이 아직 없습니다.' : '확인된 오답이 없습니다.') + '</p>') + '</section>' +
            (advice ? '<section>' + rowTitle('선생님 의견') + '<p class="ac-preserve' + (naturalCopy ? ' ac-teacher-opinion' : '') + '">' + esc(advice) + '</p></section>' : '') +
            '<footer>' + (naturalCopy
                ? '문항별 정답·오답을 기준으로 정리했습니다. 배점이 반영된 학교 성적은 성적표에서 확인해 주세요.'
                : '저장된 OMR의 문항별 정오 기준입니다. 배점이 반영된 학교 성적은 성적표에서 확인합니다.') + '</footer></article>';
    }

    function compareBar(profile, label) {
        if (!profile) return '';
        const groups = [profile.stages[1] + profile.stages[2], profile.stages[3], profile.hard, profile.stages[0]];
        const titles = ['기초·기본', '응용', '심화·최상위', '난도 미확인'];
        return '<div class="ac-compare-row"><b>' + esc(label) + '</b><div class="ac-compare-track">' +
            groups.map((n, i) => n ? '<span class="ac-band-' + i + '" style="flex:' + n + '" title="' + titles[i] + ' ' + n + '문항">' + n + '</span>' : '').join('') +
            '</div><span>' + profile.total + '문항</span></div>';
    }

    function sourcePaper(group, bank, previous, labelFor) {
        const model = root.ArchiveCounselModel;
        const profile = model.profile(bank);
        const before = model.profile(previous);
        const questions = model.sourceQuestions(bank, labelFor, group.file);
        const units = new Map();
        for (const row of questions) {
            const unit = row.unit || '단원 미등록';
            units.set(unit, (units.get(unit) || 0) + 1);
        }
        const pointsCount = questions.filter(row => row.points !== null).length;
        const points = questions.reduce((sum, row) => sum + (row.points ?? 0), 0);
        const rows = questions.map(q => '<tr><th scope="row">' + esc(q.no) + '</th><td>' +
            (q.difficulty ? '<span class="ac-source-level ac-level-' + q.difficulty + '">' + q.difficulty + '</span>' : '—') +
            '</td><td>' + (q.points ?? '—') + '</td><td class="ac-source-topic"><strong>' + esc(q.unit || '—') + '</strong>' +
            (q.type && q.type !== q.unit ? '<span>' + esc(q.type) + '</span>' : '') +
            (q.form ? '<small>' + esc(q.form) + '</small>' : '') + '</td><td>' +
            (q.decisive ? '<details><summary>' + esc(q.method || '핵심 풀이') + '</summary><p>' + esc(q.decisive) +
                '</p></details>' : esc(q.method || '—')) + '</td></tr>').join('');
        return '<article class="ac-paper ac-source-paper">' +
            paperHeader('시험지별 분석', group.title, group.kind || '', '') +
            '<div class="ac-group-facts"><div><span>문항 수</span><b>' + questions.length +
            '</b></div><div><span>난도 확인</span><b>' + (profile.total - profile.stages[0]) +
            '</b></div><div><span>배점 확인</span><b>' + pointsCount + ' / ' + profile.total + '</b></div>' +
            (pointsCount === profile.total ? '<div><span>총 배점</span><b>' + esc(Number(points.toFixed(2))) + '</b></div>' : '') + '</div>' +
            '<section>' + rowTitle(before ? '전년 같은 시험과 난도 비교' : '난도 분포', '4·5단계 ' + profile.hard + '문항') +
            compareBar(before, (Number(group.year) - 1) + '년') + compareBar(profile, group.year ? group.year + '년' : '선택한 시험') +
            '<p class="ac-key"><b>1·2 기초·기본</b><b>3 응용</b><b class="ac-orange">4·5 심화·최상위</b><span>회색: 난도 미등록</span></p></section>' +
            '<section>' + rowTitle('단원별 문항 수') + '<ul class="ac-source-units">' + [...units].map(([unit, n]) =>
                '<li>' + esc(unit) + ' <b>' + n + '</b></li>').join('') + '</ul></section>' +
            '<section>' + rowTitle('문항별 분석', '시험지 순서') + '<table class="ac-source-table"><thead><tr>' +
            '<th scope="col">번호</th><th scope="col">난도</th><th scope="col">배점</th><th scope="col">단원 · 유형</th>' +
            '<th scope="col">풀이 근거</th></tr></thead><tbody>' + rows + '</tbody></table></section>' +
            '<footer>등록된 시험지 JS 기준입니다. —는 미등록 항목입니다. 난도는 학원 문항 분석 기준입니다.</footer></article>';
    }

    function analysisAppendix(group, rows) {
        if (!rows?.length) return '';
        const units = new Map();
        const hard = [];
        let known = 0;
        for (const row of rows) {
            if (row.unit && !units.has(row.unit)) {
                units.set(row.unit, { color: (units.size % 6) + 1, count: 0 });
            }
            if (row.unit) units.get(row.unit).count++;
            if (row.difficulty) known++;
            if (row.difficulty >= 4) hard.push(row.no);
        }
        const unitPill = unit => {
            if (!unit) return '<span class="ac-appendix-missing">미등록</span>';
            return '<span class="ac-appendix-unit ac-unit-color-' + units.get(unit).color + '">' + esc(unit) + '</span>';
        };
        const stagePill = level => level
            ? '<span class="ac-source-level ac-level-' + Number(level) + '">' + esc(level) + '</span>'
            : '<span class="ac-appendix-missing">미등록</span>';
        const highLabel = known ? hard.length + '문항' : '미등록';
        const highNumbers = hard.length
            ? '<span class="ac-appendix-numbers">' + hard.map(no => esc(no) + '번').join(' · ') + '</span>'
            : '';
        const unitLegend = [...units].map(([unit, detail]) => '<li>' + unitPill(unit) + ' <b>' +
            detail.count + '문항</b></li>').join('');
        const missingUnits = rows.length - [...units.values()].reduce((sum, unit) => sum + unit.count, 0);
        const legends = ['기초', '기본', '응용', '심화', '최상위'].map((label, index) =>
            '<span>' + stagePill(index + 1) + ' ' + label + '</span>').join('');
        const body = rows.map(row => '<tr><th scope="row">' + esc(row.no) + '</th><td>' +
            stagePill(row.difficulty) + '</td><td>' + unitPill(row.unit) +
            '</td><td>' + esc(row.type || '미등록') + '</td><td class="ac-appendix-rate">' +
            (row.correctRate == null ? '—' : esc(row.correctRate) + '%') + '</td></tr>').join('');
        return '<article class="ac-paper ac-source-paper ac-appendix">' +
            paperHeader('시험지 한눈에 보기', group.title, '학부모 상담지 부록 · 문항별 단원과 난도', '') +
            '<section class="ac-appendix-overview" aria-label="시험지 구성">' +
            '<div class="ac-appendix-facts"><div><span>전체 문항</span><strong>' + rows.length + '문항</strong></div>' +
            '<div><span>고난도 · 4~5단계</span><strong>' + highLabel + '</strong>' + highNumbers + '</div>' +
            (known < rows.length ? '<div><span>난도 미등록</span><strong>' + (rows.length - known) + '문항</strong></div>' : '') + '</div>' +
            '<div class="ac-appendix-unit-summary"><b>단원별 출제</b><ul>' + unitLegend +
            (missingUnits ? '<li><span class="ac-appendix-missing">단원 미등록</span> <b>' + missingUnits + '문항</b></li>' : '') + '</ul></div></section>' +
            '<section>' + rowTitle('문항별 단원 · 유형 · 난도') +
            '<p class="ac-appendix-scale" aria-label="난도 범례">' + legends + '</p>' +
            '<table><thead><tr><th scope="col">문항</th><th scope="col">난도</th>' +
            '<th scope="col">단원</th><th scope="col">유형</th><th scope="col">정답률</th></tr></thead><tbody>' + body +
            '</tbody></table></section><footer>난도는 학원 문항 분석 기준이며 1~5단계로 표시합니다.<br>' +
            '정답률은 학원의 동일 시험 채점 기록을 집계해 반올림한 값입니다. —는 집계 기록이 없는 문항입니다.</footer></article>';
    }

    function examPage(group, entry, bank, previous, interactive, profiles) {
        const profile = profiles ? profiles.current : root.ArchiveCounselModel.profile(bank);
        const before = profiles ? profiles.previous : root.ArchiveCounselModel.profile(previous);
        const knownProfile = profile && !profile.stages[0];
        const comparison = knownProfile && before && !before.stages[0];
        const hard = entry.questions.filter(q => q.difficulty >= 4);
        const wrongQuestions = entry.questions.filter(q => ['wrong', 'partial'].includes(entry.marks[q.no - 1]));
        const focusRows = wrongQuestions.length <= 6 ? wrongQuestions : wrongQuestions
            .sort((a, b) => (b.difficulty ?? 0) - (a.difficulty ?? 0) || a.no - b.no)
            .slice(0, 6);
        const hardWrongs = hard.filter(q => entry.marks[q.no - 1] === 'wrong');
        const first = hard.filter(q => q.no <= Math.ceil(entry.questions.length * 0.6));
        const confirmed = entry.report.totals.correct + entry.report.totals.wrong;
        const naturalCopy = entry.parentCopyVersion === 1;
        const focusLabel = entry.report.totals.partial ? '복습 대상 ' : '오답 ';
        const focusDetail = wrongQuestions.length > focusRows.length
            ? focusLabel + wrongQuestions.length + '개 중 난도가 높은 6개'
            : focusLabel + focusRows.length + '개';
        const burden = naturalCopy
            ? (hard.length ? '4~5단계 문항은 ' + hard.map(q => q.no).join(', ') + '번에 나왔습니다.' : '')
            : hard.length && first.length > hard.length / 2
            ? '고난도 ' + hard.length + '문항 중 ' + first.length + '문항이 ' + Math.ceil(entry.questions.length * 0.6) + '번 안에 나왔습니다. 이 구간에서 오래 막히면 뒤 문항의 풀이 시간이 줄어들 수 있습니다.'
            : hard.length ? '고난도 문항은 ' + hard.map(q => q.no + '번').join(' · ') + '에 배치됐습니다. 각 문항의 풀이 단계와 서술 부담을 확인합니다.' : '';
        const rows = focusRows.map(q => '<tr><th scope="row">' + q.no + '번</th><td>' +
            (q.difficulty ? q.difficulty + '단계' : '—') + '</td><td class="ac-orange">' + marks[entry.marks[q.no - 1]] + '</td><td>' +
            esc((naturalCopy && parentMethods.get(q.method)) || q.method || q.type || q.unit || '분류 미확인') + '</td></tr>').join('');
        return '<article class="ac-paper ac-exam">' + paperHeader(group.title.includes('기말') ? '기말 시험지 분석' : '시험지 분석', group.title, entry.session.name + ' · ' + entry.pack.assignment.className, '2 / 2') +
            '<section>' + rowTitle(comparison ? '전년 같은 시험과 비교' : '이번 시험 난도 분포', '학원 문항 분석 기준') +
            (knownProfile ? '<div class="ac-compare-callout"><span>4·5단계 고난도</span><strong>' +
                (comparison ? before.hard + ' / ' + before.total + ' → ' : '') + profile.hard + ' / ' + profile.total + '문항</strong><span>' +
                (comparison ? pct(rate(before.hard, before.total)) + ' → ' : '') + pct(rate(profile.hard, profile.total)) + '</span></div>' : '') +
            (profile ? compareBar(comparison ? before : null, (group.year - 1) + '년') + compareBar(profile, group.year ? group.year + '년' : '이번 시험') +
                '<p class="ac-key"><b>기초·기본</b><b>응용</b><b class="ac-orange">심화·최상위</b><span>막대 숫자는 문항 수</span></p>'
                : '<p class="ac-muted">시험지 난도 자료를 아직 확인하지 못했습니다.</p>') + '</section>' +
            '<section>' + rowTitle('실제 시험 순서와 우리 아이의 결과', '번호 아래에 난도 단계와 정오 표시') +
            '<div class="ac-chip-grid">' + entry.questions.map((q, i) => markChip(q, entry.marks[i], interactive, true)).join('') +
            '</div><p class="ac-key"><b>O</b> 정답 <b class="ac-orange">×</b> 오답 ' + (entry.report.totals.partial ? '<b>△</b> 부분득점 ' : '') + '<b>·</b> 미확인 <span>점선: 서술형</span></p></section>' +
            (burden ? '<aside class="ac-burden"><b>' + (naturalCopy ? '난도가 높았던 문항' : '풀이 부담이 컸던 구간') +
                '</b><p>' + esc(burden) +
                (!naturalCopy && confirmed && hardWrongs.length ? ' 이 학생은 고난도 문항 중 ' + hardWrongs.map(q => q.no + '번').join(' · ') + '에서 오답이 확인됐습니다.' : '') + '</p></aside>' : '') +
            (rows ? '<section>' + rowTitle(entry.report.totals.partial ? '복습 문항의 풀이 핵심' : '오답 문항의 풀이 핵심', focusDetail) +
                '<table class="ac-focus-table"><thead><tr><th scope="col">문항</th><th scope="col">난도</th><th scope="col">결과</th><th scope="col">' +
                (naturalCopy ? '풀이 핵심' : '요구한 풀이') + '</th></tr></thead><tbody>' +
                rows + '</tbody></table></section>' : '') +
            '<footer>' + (naturalCopy ? '문항 난도는 학원에서 분류한 기준입니다.' :
                '시험 구성으로 풀이 부담을 설명합니다. 학생의 실제 시간 사용과 감점 이유는 답안·상담 기록에서 확인합니다.') + '</footer></article>';
    }

    function groupPaper(group, type, caption, report, pack, bank, labelOf) {
        const model = root.ArchiveCounselModel;
        const items = (pack?.submitted || []).filter(row => row.count === report.questions.length).flatMap(row => row.items || []);
        const questions = pack ? model.questionsFor(pack, bank, report.questions.length, items, labelOf)
            : model.sourceQuestions(bank, labelOf, group.file);
        const graded = q => q.correct + q.wrong + (q.partial || 0);
        const ranked = report.questions.filter(q => q.wrong || q.partial).sort((a, b) =>
            a.correct / graded(a) - b.correct / graded(b) || graded(b) - graded(a) || a.no - b.no);
        const rows = ranked.slice(0, 8).map(q => {
            const question = questions[q.no - 1];
            return '<tr><th scope="row">' + q.no + '번</th><td>' + esc(question?.type || '유형 미분류') +
                '</td><td>' + q.correct + ' / ' + graded(q) + '명</td><td>' + pct(rate(q.correct, graded(q))) + '</td></tr>';
        }).join('');
        const strip = report.questions.map(q => '<span class="ac-cohort-chip' + (q.wrong || q.partial ? ' has-wrongs' : '') + '"><b>' + q.no +
            '번</b><small>' + (graded(q) ? q.correct + ' / ' + graded(q) : '—') + '</small></span>').join('');
        return '<article class="ac-paper ac-group-paper">' +
            paperHeader(type + ' 시험 결과', group.title, caption, '교사용') +
            '<div class="ac-group-facts"><div><span>확인된 제출 학생</span><b>' + report.students + '명</b></div>' +
            '<div><span>전체 정오 확인</span><b>' + report.completeCount + '명</b></div>' +
            '<div><span>전체 정오 확인 학생의 평균 정답률</span><b>' + pct(report.average) + '</b></div>' +
            (Number.isFinite(report.averageScore) ? '<div><span>원내 평균 점수</span><b>' + report.averageScore + '점</b></div>' : '') +
            (report.provisionalCount ? '<div><span>채점 대기</span><b>' + report.provisionalCount + '명</b></div>' : '') + '</div>' +
            (report.duplicateCount ? '<p class="ac-state">복수 응시가 있는 학생 ' + report.duplicateCount + '명은 합계에서 제외했습니다.</p>' : '') +
            (strip ? '<section>' + rowTitle('문항별 정답 인원', '정답 / 확인 인원 · 주황색은 오답이 있었던 문항') +
                '<div class="ac-chip-grid">' + strip + '</div></section>' : '') +
            '<section>' + rowTitle('함께 살펴볼 문항', '문항마다 확인된 학생 수가 다를 수 있습니다') +
            (rows ? '<table class="ac-cohort-table"><thead><tr><th scope="col">문항</th><th scope="col">유형</th><th scope="col">정답 / 확인</th><th scope="col">정답률</th></tr></thead><tbody>' + rows + '</tbody></table>'
                : '<p class="ac-muted">확인된 오답이 없습니다.</p>') + '</section>' +
            '<footer>' + (type === '학년별' ? 'APMS 전체에서 같은 시험지를 본 해당 학년의 결과입니다. 여러 번 응시한 학생은 가장 최근 회차를 반영했습니다.' :
                '열람 권한 내 배정의 OMR 결과입니다. 학교 전체 성적 분포와 분모가 다릅니다.') + '</footer></article>';
    }

    root.ArchiveCounselView = { esc, marks, attemptPage, sourcePaper, analysisAppendix, examPage, groupPaper, counselToolbar, publicationList, publicationToolbar };
})(globalThis);
