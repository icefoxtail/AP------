(function attachExamRenderExecutor(root, factory) {
    const api = factory(root);
    if (typeof module === 'object' && module.exports) module.exports = api;
    if (root) root.APExamRenderExecutor = api;
})(typeof window !== 'undefined' ? window : globalThis, function createExamRenderExecutor(root) {
    'use strict';

    // Size and paginate only after every question figure has loaded/decoded.
    // Share the existing solution asset budget; a 1.2s staging wait can reject
    // valid cold images before MathJax or any page measurement begins.
    const EXAM_IMAGE_TIMEOUT_MS = 15000;

    // 시험지 문제 모드 렌더. 원본 열기(engine.html)와 문제지 만들기(mixed_engine.html)가 같이 쓴다.
    // 문항 상자를 만든 뒤 배치는 쪽당 문항 수와 무관하게 계획기 한 벌이 한다: 모든 문항을 기본 칸에 먼저 놓고,
    // 안 들어가는 문항만 칸을 세로로 더 준다(끝은 한 단 전체). 배치 태그의 유무로 길이 갈리지 않는다.
    async function render({ area, data, deps }) {
        if (!area || !Array.isArray(data)) throw new TypeError('APExamRenderExecutor.render requires area and data');
        const required = [
            'makePage', 'applyAutoImageSizeClasses', 'typesetMath', 'raf',
            'getArchiveQuestionSourceRef', 'stripInlineImagesFromContent',
            'sanitizeProtectedSegments', 'normalizeQuestionNotes', 'normalizeViewBlocks',
            'normalizeQuestionTables', 'formatQuestionContent', 'wrapLatex',
            'renderQuestionImageHTML', 'renderChoicesHTML', 'normalizeQuestionImageSources'
        ];
        for (const name of required) {
            if (typeof deps?.[name] !== 'function') throw new TypeError(`APExamRenderExecutor missing dependency: ${name}`);
        }
        const document = deps.document || root?.document;
        if (!document) throw new TypeError('APExamRenderExecutor requires document');
        const appState = deps.appState || {};
        const staging = deps.stagingHost || document.getElementById('staging');
        if (!staging) throw new Error('EXAM_STAGING_MISSING');
        const prepareImageSizes = target => deps.applyAutoImageSizeClasses(target, EXAM_IMAGE_TIMEOUT_MS, deps.abortSignal);
        staging.style.width = '83mm';
        staging.innerHTML = '';
        const items = data.map((q, i) => {
            const box = document.createElement('div');
            box.className = 'q-box';
            box.dataset.sourceRef = deps.getArchiveQuestionSourceRef(q, i);
            // 그림 크기 규칙(figure-size.js): 보기가 그림 안에 든 문항은 그림을 줄이지 않는다. 오답 엔진은 이 모듈을 불러오지 않아 영향이 없다.
            if (root.APFigureSize?.choicesAreFigure(q)) box.dataset.apFigBundle = '1';
            const hasImageField = !!q.image;
            const rawContent = deps.stripInlineImagesFromContent(q.content || q.question || '', hasImageField);
            const formattedContent = deps.sanitizeProtectedSegments(
                deps.normalizeQuestionNotes(
                    deps.normalizeViewBlocks(
                        deps.normalizeQuestionTables(
                            deps.formatQuestionContent(deps.wrapLatex(rawContent), q)
                        )
                    )
                )
            );
            const imageHTML = deps.renderQuestionImageHTML(q);
            const choicesHTML = deps.renderChoicesHTML(q);
            const sectionHtml = typeof deps.getSectionHeadingHtml === 'function' ? deps.getSectionHeadingHtml(q, i, 'box') : '';
            box.innerHTML = `${sectionHtml}<div class="q-num">${i + 1}.</div>
                             <div class="q-content">${formattedContent}</div>
                             ${imageHTML}
                             ${choicesHTML}`;
            deps.normalizeQuestionImageSources(box);
            root.APRenderDiagnostics?.noteHtml?.(box, [q.content, q.choices]); // 태그 짝이 안 맞으면 알림 띠에만 알린다(그림은 그대로)
            staging.appendChild(box);
            return { q, box, originalIndex: i };
        });
        if (!root.APEqualSlotEngine) throw Object.assign(new Error('EQUAL_SLOT_ENGINE_UNAVAILABLE'), { code: 'EQUAL_SLOT_ENGINE_UNAVAILABLE' });
        appState.layoutMeasurementLedger = null;
        return root.APEqualSlotEngine.render({ area, items, deps: {
            ...deps, qpp: appState.qpp, applyAutoImageSizeClasses: prepareImageSizes, deferFinalize: true, autoPromote: true,
            makePage: (target, number) => { const page = deps.makePage(target, 'exam', number); return { page, body: page.body }; }
        } });
    }

    // 반 합성(오답 클리닉 출력 등): 한 area에 학생·구역마다 한 번씩 불린다. 시험지 렌더와 같은 계획기 한 벌로 놓는다.
    // 배치 힌트(layoutTag·wide)는 렌더용 사본에서 접고, 구역이 끝날 때 쪽 수가 정해지도록 그 구역의 칸 수를 바로 확정한다(settleSection).
    async function renderComposed({ area, items, deps }) {
        if (!items.length) return;
        if (!root.APEqualSlotEngine) throw Object.assign(new Error('EQUAL_SLOT_ENGINE_UNAVAILABLE'), { code: 'EQUAL_SLOT_ENGINE_UNAVAILABLE' });
        const { staging, buildBox } = deps;
        staging.style.width = '83mm';
        staging.innerHTML = '';
        const layoutOf = root.APRenderStateNormalizer?.renderQuestionLayout || (question => question);
        const stagedItems = items.map((q, idx) => {
            const box = buildBox(q, idx);
            staging.appendChild(box);
            return { q: layoutOf(q), box, originalIndex: idx };
        });
        return root.APEqualSlotEngine.render({ area, items: stagedItems, deps: { ...deps, deferFinalize: true, settleSection: true, autoPromote: true } });
    }

    return Object.freeze({ render, renderComposed });
});
