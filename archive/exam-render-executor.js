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

    // 반 합성(renderComposed)만 쓴다: 입구 정리가 없어 쪽당 4이고 배치 태그가 없을 때만 균등 칸으로 간다.
    // 시험지 렌더(render)는 이 갈림을 쓰지 않고 항상 계획기 한 벌(layout-planner.js + equal-slot-engine.js)로 놓는다.
    function usesEqualSlots(qpp, questions, deps, allowSpan = false) {
        const url = deps.engineUrl || root.location?.href || 'https://ap.invalid/';
        const params = new URL(url, 'https://ap.invalid/').searchParams;
        if (Number(qpp) !== 4 || params.get('slotEngine') === 'legacy') return false;
        if (!allowSpan && params.get('equalSlots') !== '1' && questions.some(q => q.wide === true || ['fullwidth', 'subjective-2up', 'subjective-4up'].includes(q.layoutTag))) return false;
        if (!root.APEqualSlotEngine) throw Object.assign(new Error('EQUAL_SLOT_ENGINE_UNAVAILABLE'), { code: 'EQUAL_SLOT_ENGINE_UNAVAILABLE' });
        return root.APEqualSlotEngine.enabled(qpp, url, questions, allowSpan);
    }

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

async function renderComposed({ area, items, deps }) {
    const { document, staging, buildBox, makePage, applyAutoImageSizeClasses, raf, fitQuestionBox, autoCompress, afterPage } = deps;
    const { qpp, SE_OVERHEAD_COL, SE_OVERHEAD_GRID, SE_PAGE_TOLERANCE, SE_BLOCK_GAP } = deps;
    if (!items.length) return;
    staging.style.width = '83mm';
    staging.innerHTML = '';

    const stagedItems = items.map((q, idx) => {
        const box = buildBox(q, idx);
        staging.appendChild(box);
        return { q, box };
    });

    if (usesEqualSlots(qpp, items, deps)) {
        return root.APEqualSlotEngine.render({ area, items: stagedItems, deps: { ...deps, deferFinalize: true } });
    }

    await applyAutoImageSizeClasses(staging);
    await deps.typesetMath('composition-exam', [staging]);
    await raf();

    await measureProfiles(stagedItems, { raf, measurementMode: () => 'batch' });

    const tempPage = makePage(area, 0);
    const usablePageHeight = tempPage.body.clientHeight;
    area.removeChild(tempPage.page);

    const pages = [];
    let currentPage = { blocks: [], usedHeight: 0 };
    let activeChunk = [];
    let currentType = null;

    const flushBlock = () => {
        if (!activeChunk.length) return;
        const type = currentType || 'normal';
        const chunk = [...activeChunk];
        const hType = type === 'normal' ? 'proxyHeight_tight' : 'proxyHeight_raw';
        let blockH;

        if (type === 'wide') {
            blockH = chunk[0].profile.proxyHeight_raw + SE_OVERHEAD_COL + SE_OVERHEAD_GRID;
        } else {
            const split = Math.ceil(chunk.length / 2);
            const leftH = chunk.slice(0, split).reduce((sum, item) => sum + item.profile[hType], 0) + SE_OVERHEAD_COL;
            const rightH = chunk.slice(split).reduce((sum, item) => sum + item.profile[hType], 0) + SE_OVERHEAD_COL;
            blockH = Math.max(leftH, rightH) + SE_OVERHEAD_GRID;
        }

        const gap = currentPage.blocks.length ? SE_BLOCK_GAP : 0;
        const normalForceBreak = type === 'normal' && currentPage.blocks.length > 0;
        if ((normalForceBreak || currentPage.usedHeight + gap + blockH > usablePageHeight) && currentPage.blocks.length > 0) {
            pages.push(currentPage);
            currentPage = { blocks: [], usedHeight: 0 };
        }

        currentPage.usedHeight += (currentPage.blocks.length ? SE_BLOCK_GAP : 0) + blockH;
        currentPage.blocks.push({ type, items: chunk, blockH });
        activeChunk = [];
    };

    stagedItems.forEach(item => {
        const layoutTag = item.q.layoutTag || '';
        let qType = 'normal';
        let limit = qpp;
        if (item.q.wide === true || layoutTag === 'fullwidth') {
            qType = 'wide';
            limit = 1;
        } else if (layoutTag === 'subjective-2up') {
            qType = 'subj2';
            limit = 2;
        } else if (layoutTag === 'subjective-4up') {
            qType = 'subj4';
            limit = 4;
        }

        const isSpecialType = qType === 'subj2' || qType === 'subj4' || qType === 'wide';
        const prevWasSpecial = currentType === 'subj2' || currentType === 'subj4' || currentType === 'wide';
        if ((currentType !== null && currentType !== qType) || activeChunk.length >= limit || ((isSpecialType || prevWasSpecial) && currentPage.blocks.length > 0)) {
            flushBlock();
            if (isSpecialType && currentPage.blocks.length > 0) {
                pages.push(currentPage);
                currentPage = { blocks: [], usedHeight: 0 };
            }
            currentType = qType;
        }
        if (currentType === null) currentType = qType;
        activeChunk.push(item);
    });
    flushBlock();
    if (currentPage.blocks.length > 0) pages.push(currentPage);

    for (let pageIdx = 0; pageIdx < pages.length; pageIdx++) {
        const pageData = pages[pageIdx];
        // 첫 페이지만 전체 헤더, 2페이지부터는 작은 러닝 이름표
        const page = makePage(area, pageIdx + 1);

        pageData.blocks.forEach((block, blockIdx) => {
            if (block.type === 'wide') {
                const wideCol = document.createElement('div');
                wideCol.style.cssText = 'flex:1; display:flex; flex-direction:column; padding:0 8px; min-height:0; overflow:hidden;';
                wideCol.appendChild(block.items[0].box.cloneNode(true));
                page.body.appendChild(wideCol);
                return;
            }

            const grid = document.createElement('div');
            grid.className = 'grid-container';
            grid.style.flex = block.type === 'normal' ? '1 1 0' : 'none';
            if (blockIdx < pageData.blocks.length - 1) grid.style.marginBottom = `${SE_BLOCK_GAP}px`;

            const left = document.createElement('div');
            left.className = 'grid-col';
            const right = document.createElement('div');
            right.className = 'grid-col';
            grid.appendChild(left);
            grid.appendChild(right);
            page.body.appendChild(grid);

            const split = Math.ceil(block.items.length / 2);
            block.items.slice(0, split).forEach(item => left.appendChild(item.box.cloneNode(true)));
            block.items.slice(split).forEach(item => right.appendChild(item.box.cloneNode(true)));
        });

        deps.decorateBody?.(page, pageIdx === pages.length - 1);

        await deps.typesetMath('composition-exam', [page.page]);
        await raf();

        const boxes = page.page.querySelectorAll('.q-box');
        boxes.forEach(box => fitQuestionBox(box));

        if (page.body.scrollHeight > usablePageHeight + SE_PAGE_TOLERANCE) {
            boxes.forEach(box => autoCompress(box));
            await raf();
            await deps.typesetMath('composition-exam', [page.page]);
        }

        afterPage?.(page, pageIdx === pages.length - 1);
    }
}


    // 반 합성(renderComposed)의 덩어리 배치가 쓴다. 쪽을 만들기 전에 준비 상자마다 높이를 잰다.
    async function measureProfiles(items, deps) {
        const measure = deps.measure || (node => node.scrollHeight);
        if (deps.measurementMode?.() === 'batch') {
            items.forEach(item => { item.profile = { proxyHeight_raw: measure(item.box) }; });
            items.forEach(item => item.box.classList.add('fit-tight'));
            try {
                await deps.raf();
                items.forEach(item => { item.profile.proxyHeight_tight = measure(item.box); });
            } finally { items.forEach(item => item.box.classList.remove('fit-tight')); }
        } else for (const item of items) {
            item.profile = { proxyHeight_raw: measure(item.box) };
            item.box.classList.add('fit-tight');
            try { await deps.raf(); item.profile.proxyHeight_tight = measure(item.box); }
            finally { item.box.classList.remove('fit-tight'); }
        }
        return items;
    }

    return Object.freeze({ render, renderComposed, measureProfiles });
});
