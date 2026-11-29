(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    if (root) root.APLayoutPlanner = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
    'use strict';
    // 시험지 문제 모드의 배치 계획기 한 벌(2026-11-29). 원본 열기(engine.html)와 문제지 만들기(mixed_engine.html)가 같이 쓴다.
    // DOM을 모른다: 입력은 문항 목록·칸 격자·측정값, 출력은 쪽·단·칸 배정이다. 그리기와 측정은 equal-slot-engine.js가 한다.
    // 규칙(원장 2026-11-18 확정): 칸은 "기본 칸"과 "여러 칸을 세로로 합친 칸(끝은 한 단 전체)"뿐이고, 번호순으로 왼쪽 단 위→아래, 오른쪽 단 위→아래로 채운다.
    // 배치 힌트(layoutTag·wide)의 유무로 길이 갈리지 않는다. 쪽당 문항 수는 격자의 행 수만 바꾼다.
    const VERSION = '20261129.1';

    // 쪽당 문항 수 -> 격자. 쪽당 1만 한 단이고 나머지는 두 단이다. 쪽당 2는 행이 1이라 모든 문항이 한 단 전체가 된다.
    function gridFor(qpp) {
        const parsed = Math.floor(Number(qpp));
        const count = Number.isFinite(parsed) && parsed >= 1 ? parsed : 4;
        const columns = count === 1 ? 1 : 2;
        return { columns, rows: Math.max(1, Math.ceil(count / columns)) };
    }
    function normalizeGrid(grid) {
        const rows = Math.floor(Number(grid?.rows)), columns = Math.floor(Number(grid?.columns));
        return { rows: rows >= 1 ? rows : 2, columns: columns >= 1 ? columns : 2 };
    }
    function clampSpan(span, rows) {
        const parsed = Math.floor(Number(span));
        return Number.isFinite(parsed) && parsed > 1 ? Math.min(rows, parsed) : 1;
    }

    // items를 번호순으로 칸에 놓는다. 돌려주는 값은 쪽 배열이고, 쪽은 칸(rows x columns개, 단 우선 순서) 배열이다.
    // 칸 = { row, column, item, span, covered }. span칸짜리 문항은 그 단에 남은 칸이 모자라면 남은 칸을 비우고 다음 단 맨 위에서 시작한다
    // (뒤 문항이 빈칸을 거슬러 채우지 않으므로 읽는 순서는 항상 번호순이다). covered는 위 문항이 덮은 칸이다.
    function plan(items, options = {}) {
        const { rows, columns } = normalizeGrid(options);
        const spanOf = typeof options.spanOf === 'function' ? options.spanOf : () => 1;
        const fresh = () => Array.from({ length: rows * columns }, (_, index) => ({ row: index % rows, column: Math.floor(index / rows), item: null, span: 1, covered: false }));
        const pages = [];
        let page = null, column = columns, row = 0;
        for (const item of items) {
            const span = clampSpan(spanOf(item), rows);
            if (page && row + span > rows) { column += 1; row = 0; }
            if (!page || column >= columns) { page = fresh(); pages.push(page); column = 0; row = 0; }
            const index = column * rows + row;
            page[index].item = item; page[index].span = span;
            for (let offset = 1; offset < span; offset += 1) page[index + offset].covered = true;
            row += span;
            if (row >= rows) { column += 1; row = 0; }
        }
        return pages;
    }

    // 측정한 후보(프로파일별 자연 크기 {width, height})로 그 문항에 필요한 칸 수를 정한다.
    // unit: 기본 칸 하나의 바깥 높이, pad: 칸 위아래 안쪽 여백의 합, width: 칸 안쪽 폭, span: 지금 칸 수.
    // 글자가 minScale 아래로 내려가지 않는 가장 작은 칸 수를 고르고, 없으면 한 단 전체(rows)다. 칸은 줄이지 않는다.
    function requiredSpan({ candidates = [], width, unit, pad = 0, span = 1, rows = 2, minScale = 0 }) {
        const current = clampSpan(span, rows);
        for (let next = current + 1; next < rows; next += 1) {
            const height = next * unit - pad;
            if (!(height > 0)) continue;
            if (candidates.some(candidate => Math.min(1, width / candidate.width, height / candidate.height) >= minScale - 1e-9)) return next;
        }
        return Math.max(current, rows);
    }

    // 읽는 순서(쪽 -> 단 -> 위에서 아래)로 문항을 편다. 계획 결과를 확인할 때 쓴다.
    function readingOrder(pages) {
        return pages.flatMap(page => page.filter(cell => cell.item && !cell.covered).map(cell => cell.item));
    }

    return Object.freeze({ VERSION, gridFor, plan, requiredSpan, readingOrder });
});
