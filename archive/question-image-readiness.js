(function attachQuestionImageReadiness(root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    if (root) root.APQuestionImageReadiness = api;
}(typeof globalThis === 'undefined' ? this : globalThis, function createQuestionImageReadiness() {
    'use strict';

    const QUESTION_IMAGE_SELECTOR = '.q-content img, [data-semantic-content="1"] img, .q-image-wrap img, .choices img';
    const DEFAULT_TIMEOUT_MS = 1200;
    const now = () => typeof performance !== 'undefined' && typeof performance.now === 'function' ? performance.now() : Date.now();

    function abortedError() {
        return Object.assign(new Error('DISCARDED_STALE'), { code: 'DISCARDED_STALE' });
    }

    function checkAbort(signal) {
        if (signal?.aborted) throw abortedError();
    }

    function asList(value) {
        return Array.from(value || []);
    }

    function collectImages(root, selector = 'img') {
        return asList(root?.querySelectorAll?.(selector));
    }

    function collectQuestionImages(root) {
        return collectImages(root, QUESTION_IMAGE_SELECTOR);
    }

    function imageSource(image) {
        return String(image?.currentSrc || image?.src || image?.getAttribute?.('src') || '');
    }

    function normalizeQuestionImageSources(root, resolve) {
        if (typeof resolve !== 'function') throw new TypeError('QUESTION_IMAGE_RESOLVER_MISSING');
        const images = collectQuestionImages(root);
        images.forEach(image => {
            const raw = String(image.getAttribute?.('src') || '').trim();
            if (!raw) return;
            const normalized = resolve(raw, image);
            if (typeof normalized === 'string' && normalized !== raw) image.setAttribute('src', normalized);
        });
        return images;
    }

    // Registered textbook sources keep their figures beside the source JS (textbooks/<folder>/<set>/qNN.png)
    // and reference them by that bare file name, which the engine pages (archive/) cannot resolve on their
    // own. The src is resolved here, at render time, against the directory of the question's own source
    // file; the exam JS, the catalog fingerprints and the frozen snapshots keep the original bytes.
    const SOURCE_RELATIVE_IMAGE = /^q\d+[A-Za-z0-9_.-]*\.(?:png|jpe?g|webp|svg)$/i;

    function sourceFileOfImage(image) {
        const ref = String(image?.closest?.('[data-source-ref]')?.dataset?.sourceRef || '');
        const hash = ref.indexOf('#');
        return hash > 0 ? ref.slice(0, hash) : '';
    }

    function resolveSourceRelativeImage(src, sourceArchiveFile) {
        const raw = String(src || '').trim();
        const file = String(sourceArchiveFile || '').trim().replace(/\\/g, '/').replace(/^\/?(?:archive\/)?exams\//, '');
        if (!SOURCE_RELATIVE_IMAGE.test(raw) || !file.startsWith('textbooks/') || file.split('/').some(part => part === '..' || part === '.')) return src;
        const directory = file.slice(0, file.lastIndexOf('/'));
        return directory ? `exams/${directory}/${raw}` : src;
    }

    function inspectImage(image) {
        if (!image) return { status: 'error', reason: 'MISSING_IMAGE' };
        if (image.complete !== true) return { status: 'pending', reason: 'LOAD_PENDING', src: imageSource(image) };
        const naturalWidth = Number(image.naturalWidth) || 0;
        const naturalHeight = Number(image.naturalHeight) || 0;
        if (naturalWidth <= 0 || naturalHeight <= 0) return {
            status: 'error', reason: 'COMPLETE_WITHOUT_DIMENSIONS', naturalWidth, naturalHeight, src: imageSource(image)
        };
        return { status: 'loaded', naturalWidth, naturalHeight, src: imageSource(image) };
    }

    async function waitForDecode(image, timeoutMs, signal) {
        checkAbort(signal);
        if (typeof image?.decode !== 'function') return inspectImage(image);
        let decodePromise;
        try {
            decodePromise = Promise.resolve(image.decode());
        } catch (error) {
            checkAbort(signal);
            return { status: 'error', reason: 'DECODE_ERROR', message: String(error?.message || error) };
        }
        let timer, onAbort;
        let decoded;
        try {
            decoded = await Promise.race([
                new Promise((resolve, reject) => {
                    timer = setTimeout(() => resolve({ status: 'timeout', reason: 'DECODE_TIMEOUT' }), timeoutMs);
                    onAbort = () => reject(abortedError());
                    signal?.addEventListener('abort', onAbort, { once: true });
                    if (signal?.aborted) onAbort();
                }),
                decodePromise.then(() => ({ status: 'decoded' })).catch(error => ({
                    status: 'error', reason: 'DECODE_ERROR', message: String(error?.message || error)
                }))
            ]);
        } finally {
            clearTimeout(timer);
            if (onAbort) signal?.removeEventListener('abort', onAbort);
        }
        checkAbort(signal);
        if (decoded.status !== 'decoded') return { ...decoded, src: imageSource(image) };
        return inspectImage(image);
    }

    async function waitForImage(image, timeoutMs = DEFAULT_TIMEOUT_MS, signal) {
        checkAbort(signal);
        const budget = Number.isFinite(Number(timeoutMs)) ? Math.max(0, Number(timeoutMs)) : DEFAULT_TIMEOUT_MS;
        const deadline = now() + budget;
        const immediate = inspectImage(image);
        if (immediate.status === 'loaded') return waitForDecode(image, budget, signal);
        if (immediate.status === 'error') return immediate;
        if (!image?.addEventListener) return { status: 'timeout', reason: 'LOAD_TIMEOUT' };

        const eventResult = await new Promise((resolve, reject) => {
            let settled = false;
            const timer = setTimeout(() => finish({ status: 'timeout', reason: 'LOAD_TIMEOUT', src: imageSource(image) }), budget);
            const cleanup = () => {
                clearTimeout(timer);
                image.removeEventListener?.('load', onLoad);
                image.removeEventListener?.('error', onError);
                signal?.removeEventListener('abort', onAbort);
            };
            const finish = (result, error) => {
                if (settled) return;
                settled = true;
                cleanup();
                if (error) reject(error);
                else resolve(result);
            };
            const onLoad = () => {
                const loaded = inspectImage(image);
                finish(loaded.status === 'loaded' ? loaded : {
                    ...loaded, reason: loaded.reason || 'LOADED_WITHOUT_DIMENSIONS'
                });
            };
            const onError = () => finish({ status: 'error', reason: 'LOAD_ERROR', src: imageSource(image) });
            const onAbort = () => finish(null, abortedError());
            image.addEventListener('load', onLoad, { once: true });
            image.addEventListener('error', onError, { once: true });
            signal?.addEventListener('abort', onAbort, { once: true });
            if (signal?.aborted) return onAbort();
            // A cached image can finish between the initial check and listener registration.
            if (image.complete === true) onLoad();
        });
        checkAbort(signal);
        if (eventResult.status !== 'loaded') return eventResult;
        return waitForDecode(image, Math.max(0, deadline - now()), signal);
    }

    function summarize(results) {
        const list = asList(results);
        return Object.freeze({
            images: list.length,
            loaded: list.filter(result => result?.status === 'loaded').length,
            errors: list.filter(result => result?.status === 'error').length,
            timeouts: list.filter(result => result?.status === 'timeout' || result?.status === 'pending').length
        });
    }

    function createReadinessError(results, failureCodes = {}) {
        const list = asList(results);
        const bad = list.find(result => result?.status !== 'loaded') || { status: 'error', reason: 'UNKNOWN' };
        const code = bad.status === 'error'
            ? String(failureCodes.error || 'IMAGE_READINESS_INCOMPLETE')
            : String(failureCodes.timeout || 'IMAGE_READINESS_INCOMPLETE');
        const error = new Error(code);
        error.code = code;
        error.details = { summary: summarize(list), results: list };
        return error;
    }

    async function waitForImages(images, options = {}) {
        checkAbort(options.signal);
        const list = asList(images);
        const timeoutMs = Number(options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
        const results = await Promise.all(list.map(async image => {
            try {
                await globalThis.APArchiveData?.rewriteImage(image);
            } catch (error) {
                checkAbort(options.signal);
                return { status: 'error', reason: error.message, src: imageSource(image) };
            }
            return waitForImage(image, timeoutMs, options.signal);
        }));
        checkAbort(options.signal);
        const summary = summarize(results);
        let unhandled = results.some(result => result?.status !== 'loaded');
        // onFailure(image, result) => true 이면 그 그림은 호출한 쪽이 대신 처리한 것(예: 빈 상자 표식으로 교체)이라 전체를 막지 않는다.
        // 처리하지 못한(false·예외) 그림이 하나라도 남으면 예전처럼 던진다. 오류와 시간 초과를 같게 본다.
        let recovered = 0;
        if (unhandled && typeof options.onFailure === 'function') {
            unhandled = false;
            results.forEach((result, index) => {
                if (result?.status === 'loaded') return;
                let handled = false;
                try { handled = options.onFailure(list[index], result) === true; } catch (error) { handled = false; }
                if (handled) recovered += 1; else unhandled = true;
            });
        }
        if (options.throwOnFailure !== false && unhandled) {
            throw createReadinessError(results, options.failureCodes);
        }
        return Object.freeze({ summary, results: Object.freeze(results), recovered });
    }

    function validateImages(images, options = {}) {
        const results = asList(images).map(inspectImage);
        const bad = results.some(result => result?.status !== 'loaded');
        return Object.freeze({
            ok: !bad,
            code: bad ? createReadinessError(results, options.failureCodes).code : null,
            summary: summarize(results),
            results: Object.freeze(results)
        });
    }

    return Object.freeze({
        QUESTION_IMAGE_SELECTOR,
        DEFAULT_TIMEOUT_MS,
        collectImages,
        collectQuestionImages,
        normalizeQuestionImageSources,
        sourceFileOfImage,
        resolveSourceRelativeImage,
        inspectImage,
        waitForImage,
        waitForImages,
        validateImages,
        summarize,
        createReadinessError
    });
}));
