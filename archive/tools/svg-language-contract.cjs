const ALLOWED_MATH_WORDS = new Set([
  'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'log', 'ln', 'lim', 'max', 'min', 'sqrt', 'pi',
  'theta', 'alpha', 'beta', 'gamma', 'delta', 'omega',
  'xy', 'xz', 'yz',
  'mm', 'cm', 'km', 'm', 'kg', 'g', 'ha'
]);
const INTERNAL_TERMS = new Set(['svg', 'apmath', 'source', 'bound', 'sourcebound', 'debug', 'generator', 'renderer', 'candidate', 'provenance']);
const COMPOUND_VARIABLE_PRODUCTS = new Set(['ab', 'uv', 'nm']);
const MIXED_CASE_POINT_LABELS = new Set(['Apr', 'Bpr', 'Cp', 'Tx', 'Ty']);
const TEX_MATH_COMMANDS = new Set(['dfrac', 'frac', 'tfrac', 'overline', 'rightarrow', 'leftarrow', 'angle', 'perp', 'ne', 'neq', 'le', 'ge', 'left', 'right', 'cdot', 'times', 'sqrt', 'int']);
const MEANINGFUL_DESCRIPTION_MARKERS = [
  '관계', '위치', '조건', '교점', '접점', '중심', '반지름', '접선', '수직', '평행', '변', '각', '넓이', '길이',
  '그래프', '표', '구간', '영역', '대칭', '이동', '원', '점', '선분', '직선', '곡선', '변화', '분포', '확률',
  '값', '풀이', '단계', '수량', '거리', '최댓값', '최솟값', '선택지', '참', '거짓', '겉면', '곡면', '도형의', '함수',
  '비교', '보여', '도식', '다이어그램', '벤', '내분', '사분면', '볼록', '인수', '약분', '여집합', '포함', '집합', '합집합', '교집합', '수직선', '대응'
];

function hasSubstantiveKoreanMathReasoning(value) {
  const text = String(value || '').replace(/\s+/g, ' ').trim();
  if (!/[.!?。！？]$/.test(text) || !/(?:이므로|따라서|에서|에 따라|에 의해|이면|이며|만족하는|일 때|인 경우)/.test(text)) return false;
  const relationCount = (text.match(/[=≠≤≥<>∥∼≅:→]/g) || []).length;
  return relationCount >= 2 && /[A-Za-z]/.test(text) && /\d/.test(text) && /[가-힣]/.test(text);
}

function isGenericScaffoldDescription(value) {
  const text = String(value || '').replace(/\s+/g, ' ').trim();
  return /^(?:(?:문항|도형)(?:의)?\s*)?(?:(?:핵심|주요)\s*)?(?:관계|내용)(?:을|를)\s*(?:표시한|나타낸|보여\s*주는)\s*(?:(?:해설)\s*)?(?:그림|도형|그래프)$/.test(text);
}

function isMathIdentifier(token, text, index) {
  const lower = token.toLowerCase();
  const before = text[index - 1] || '';
  const after = text[index + token.length] || '';
  const nearby = text.slice(Math.max(0, index - 3), Math.min(text.length, index + token.length + 3));
  const compactMath = /^[A-Za-z]{2,4}$/.test(token)
    && ((before && '0123456789=+-*/^_([{≤≥±−×÷⋅·'.includes(before)) || (after && '0123456789₀₁₂₃₄₅₆₇₈₉⁰¹²³⁴⁵⁶⁷⁸⁹=+-*/^_)}]≤≥±−×÷⋅·(′’\''.includes(after)));
  const mixedCaseMathLabel = MIXED_CASE_POINT_LABELS.has(token)
    || /^[A-Z]{1,2}(?:min|max)$/.test(token)
    || /^[xy][A-Z]{1,3}$/.test(token);
  const inlineEquationIdentifier = /^[a-z]{2,3}$/.test(token)
    && /[=+*/^_≤≥±−×÷⋅·]/.test(nearby);
  const integralMarker = lower === 'int'
    && /[0-9₀-₉ₐ-ₜ⁰-⁹[(]/.test(after)
    && /[=+]/.test(text.slice(Math.max(0, index - 3), index));
  const differential = ['dx', 'dt'].includes(lower) && /(?:∫|\bint)/i.test(text);
  return ALLOWED_MATH_WORDS.has(lower)
    || token.length === 1
    || /^[A-Z]{2,4}$/.test(token)
    || COMPOUND_VARIABLE_PRODUCTS.has(lower)
    || mixedCaseMathLabel
    || inlineEquationIdentifier
    || compactMath
    || integralMarker
    || differential;
}

function decodeXml(value) {
  return String(value).replace(/<[^>]*>/g, '').replace(/&(#x[0-9a-f]+|#[0-9]+|amp|lt|gt|quot|apos);/gi, (entity, body) => {
    const lower = body.toLowerCase();
    if (lower === 'amp') return '&';
    if (lower === 'lt') return '<';
    if (lower === 'gt') return '>';
    if (lower === 'quot') return '"';
    if (lower === 'apos') return "'";
    const codePoint = lower.startsWith('#x') ? Number.parseInt(lower.slice(2), 16) : Number.parseInt(lower.slice(1), 10);
    if (!Number.isInteger(codePoint) || codePoint < 0 || codePoint > 0x10ffff || (codePoint >= 0xd800 && codePoint <= 0xdfff)) return entity;
    return String.fromCodePoint(codePoint);
  }).replace(/\\n(?=[A-Z(])/g, ' ').replace(/\s+/g, ' ').trim();
}

function attributes(tag) {
  const found = {};
  for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(["'])(.*?)\2/g)) found[match[1].toLowerCase()] = decodeXml(match[3]);
  return found;
}

function inspectText(value, surface, assetRef, errors) {
  const text = decodeXml(value);
  if (!text) return text;
  if (/축척|\bscale(?:d|s|ing)?\b/i.test(text)) {
    errors.push({ code: 'SVG_SCALE_GUIDANCE_FORBIDDEN', assetRef, surface, text });
  }
  for (const match of text.matchAll(/[A-Za-z]+/g)) {
    const token = match[0];
    const lower = token.toLowerCase();
    if (INTERNAL_TERMS.has(lower)) {
      errors.push({ code: 'SVG_INTERNAL_STUDENT_TEXT_FORBIDDEN', assetRef, surface, token, text });
      continue;
    }
    if (text[match.index - 1] === '\\' && TEX_MATH_COMMANDS.has(lower)) {
      errors.push({ code: 'SVG_MATH_MARKUP_ACCESSIBILITY_REQUIRES_REVIEW', assetRef, surface, token, text });
      continue;
    }
    if (['dx', 'dt'].includes(lower)) {
      const before = text[match.index - 1] || '';
      const after = text[match.index + token.length] || '';
      const boundedDifferential = /^d[xt][[(]/.test(text.slice(match.index, match.index + 4));
      if (/(?:∫|\\int|\bint)/i.test(text) || before && ')]}|0123456789'.includes(before) && after && ' ,.;:)]}[가를은는이에'.includes(after) || boundedDifferential) continue;
    }
    if (isMathIdentifier(token, text, match.index)) continue;
    errors.push({ code: 'SVG_ENGLISH_STUDENT_TEXT_REQUIRES_REVIEW', assetRef, surface, token, text });
  }
  return text;
}

// 그림이 다른 요소의 id를 모양으로 가리키는가: url(#id)(그라데이션·clipPath·marker·mask·filter), href="#id"(use), CSS `#id` 선택자, SMIL begin/end="id.…".
// 가리키는 id가 겹치면 브라우저가 첫 번째 것만 잡아 그림이 달라질 수 있다. 아무도 가리키지 않는 id(점·선 이름표)의 중복은 그림에 영향이 없다.
function isVisuallyReferenced(source, id) {
  const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('#' + escaped + '(?![\\w.:-])').test(source)
    || new RegExp('\\b(?:begin|end)\\s*=\\s*(["\'])[^"\']*(?<![\\w.:-])' + escaped + '\\.', 'i').test(source);
}

function validateSvgStudentLanguage(svg, options = {}) {
  const assetRef = options.assetRef || '<memory>';
  const source = String(svg ?? '');
  const errors = [];
  const rootMatch = source.match(/<(?:(?<prefix>[a-z_][\w.-]*):)?svg\b[^>]*>/i);
  if (!rootMatch) return { status: 'FAIL', errors: [{ code: 'SVG_ROOT_MISSING', assetRef }] };
  const root = attributes(rootMatch[0]);
  const tagPrefix = rootMatch.groups?.prefix ? rootMatch.groups.prefix + ':' : '';
  const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  const ids = [...source.matchAll(/(?<![\w:.-])id\s*=\s*(["'])(.*?)\1/g)].map(match => decodeXml(match[2]));
  const idCounts = new Map();
  for (const id of ids) idCounts.set(id, (idCounts.get(id) || 0) + 1);
  const duplicateIds = [...idCounts].filter(([, count]) => count > 1).map(([id]) => id);
  if (duplicateIds.length) {
    errors.push({ code: 'SVG_ACCESSIBILITY_DUPLICATE_ID', assetRef, referencedDuplicateIds: duplicateIds.filter(id => isVisuallyReferenced(source, id)) });
  }
  const titlePattern = new RegExp('<' + escapeRegExp(tagPrefix) + 'title\\b([^>]*)>([\\s\\S]*?)<\\/' + escapeRegExp(tagPrefix) + 'title\\s*>', 'gi');
  const descriptionPattern = new RegExp('<' + escapeRegExp(tagPrefix) + 'desc\\b([^>]*)>([\\s\\S]*?)<\\/' + escapeRegExp(tagPrefix) + 'desc\\s*>', 'gi');
  const titles = [...source.matchAll(titlePattern)].map(match => ({ attrs: attributes(match[1]), text: decodeXml(match[2]) }));
  const descriptions = [...source.matchAll(descriptionPattern)].map(match => ({ attrs: attributes(match[1]), text: decodeXml(match[2]) }));

  if (root.role !== 'img') errors.push({ code: 'SVG_ACCESSIBILITY_ROLE_IMG_REQUIRED', assetRef });
  if (titles.length !== 1 || descriptions.length !== 1) {
    errors.push({ code: 'SVG_ACCESSIBILITY_TITLE_DESC_REQUIRED', assetRef, titleCount: titles.length, descriptionCount: descriptions.length });
  }
  if (titles.length === 1 && descriptions.length === 1) {
    const title = titles[0];
    const description = descriptions[0];
    const titleId = title.attrs.id;
    const descriptionId = description.attrs.id;
    if (!titleId || !descriptionId || titleId === descriptionId || idCounts.get(titleId) !== 1 || idCounts.get(descriptionId) !== 1) {
      errors.push({ code: 'SVG_ACCESSIBILITY_TITLE_DESC_ID_INVALID', assetRef, titleId: titleId || '', descriptionId: descriptionId || '' });
    }
    const refs = (root['aria-labelledby'] || '').split(/\s+/).filter(Boolean);
    const describedBy = (root['aria-describedby'] || '').split(/\s+/).filter(Boolean);
    const titleBound = refs.includes(titleId);
    const descriptionBound = refs.includes(descriptionId) || describedBy.includes(descriptionId);
    if (!titleBound || !descriptionBound || new Set(refs).size !== refs.length || new Set(describedBy).size !== describedBy.length || refs.concat(describedBy).some(id => idCounts.get(id) !== 1)) {
      errors.push({ code: 'SVG_ACCESSIBILITY_ARIA_REFERENCE_INVALID', assetRef, refs, titleId: titleId || '', descriptionId: descriptionId || '' });
    }
    for (const [surface, value, minimumKorean] of [['title', title.text, 2], ['desc', description.text, 8]]) {
      const koreanCount = (value.match(/[가-힣]/g) || []).length;
      if (koreanCount < minimumKorean) errors.push({ code: 'SVG_ACCESSIBILITY_KOREAN_MEANING_REQUIRED', assetRef, surface, text: value, koreanCount });
      inspectText(value, surface, assetRef, errors);
    }
    const normalizedDescription = description.text.replace(/\s+/g, ' ').trim();
    if (isGenericScaffoldDescription(normalizedDescription)
        || (!MEANINGFUL_DESCRIPTION_MARKERS.some(marker => normalizedDescription.includes(marker))
          && !hasSubstantiveKoreanMathReasoning(normalizedDescription))) {
      errors.push({ code: 'SVG_ACCESSIBILITY_DESCRIPTION_NOT_SUBSTANTIVE', assetRef, surface: 'desc', title: title.text, text: normalizedDescription });
    }
  }

  for (const match of source.matchAll(/<(?:[a-z_][\w.-]*:)?text\b([^>]*)>([\s\S]*?)<\/(?:[a-z_][\w.-]*:)?text\s*>/gi)) {
    const attrs = attributes(match[1]);
    inspectText(match[2], attrs.id ? `text#${attrs.id}` : 'text', assetRef, errors);
  }
  if (root['aria-label']) inspectText(root['aria-label'], 'aria-label', assetRef, errors);
  for (const match of source.matchAll(/\baria-label\s*=\s*(["'])(.*?)\1/gi)) {
    if (match[2] !== root['aria-label']) inspectText(match[2], 'aria-label', assetRef, errors);
  }
  for (const match of source.matchAll(/\btitle\s*=\s*(["'])(.*?)\1/gi)) inspectText(match[2], 'title-attribute', assetRef, errors);
  for (const match of source.matchAll(/\baria-(?:labelledby|describedby)\s*=\s*(["'])(.*?)\1/gi)) {
    const refs = decodeXml(match[2]).split(/\s+/).filter(Boolean);
    if (new Set(refs).size !== refs.length || refs.some(id => idCounts.get(id) !== 1)) {
      errors.push({ code: 'SVG_ACCESSIBILITY_ARIA_REFERENCE_INVALID', assetRef, refs });
    }
  }

  return { status: errors.length ? 'FAIL' : 'PASS', assetRef, errors };
}

// 문구 품질 미달: 그림이 열리고 읽히는 데는 지장이 없다. 등록기(studentIndexes)에서는 게시를 막지 않고 목록·건수로만 보고한다
// (options.advisory 배열을 주면 이 코드들은 거기에 쌓고 통과, 나머지 실제 결함(루트 없음·보이는 글의 내부 문구·모양이 가리키는 id 중복)은 계속 던진다).
// 이유: 저장소에 같은 판정에 걸리는 옛 그림이 수천 개라, 그 그림을 건드리거나 새로 연결하는 수정 하나가 게시를 멈췄다.
const QUALITY_ONLY_CODES = new Set([
  'SVG_ACCESSIBILITY_DESCRIPTION_NOT_SUBSTANTIVE',
  'SVG_ACCESSIBILITY_KOREAN_MEANING_REQUIRED',
  'SVG_ENGLISH_STUDENT_TEXT_REQUIRES_REVIEW',
  'SVG_MATH_MARKUP_ACCESSIBILITY_REQUIRES_REVIEW',
  // Scale guidance ("same scale" notes) reads fine to students and never shows wrong math: list it for every figure, engine output included (director decision 2026-11-29).
  'SVG_SCALE_GUIDANCE_FORBIDDEN'
]);

// 보이지 않는 접근성 표기 누락(title/desc·role·aria 참조 없음): 학생 눈에는 보이지 않는 표기 문제라, 엔진 그림이든 옛 그림이든 막지 않고 목록으로만 남긴다
// (2026-11-24 방침 변경: 이전에는 엔진 표지가 있는 그림이면 엔진 회귀로 보고 막았다).
// 이유: 등록 실행 45334205571이 24_매산여고_1학기_중간_고2_확률과통계_유사/q07-problem.svg 한 장의 title/desc 누락 때문에
// "필수 등록 미완"으로 끝나 학생 사이트 릴리스가 막혔다. 엔진 회귀를 잡는 일은 그림을 만드는 쪽(SVG 라인 게시 단계)의 몫이고,
// 등록기는 `--quality-report`의 수리 목록(legacy-a11y)으로만 알린다. 색인 행은 title/desc가 없으면 기계 대체 문구를 쓴다.
const HIDDEN_NOTATION_CODES = new Set([
  'SVG_ACCESSIBILITY_TITLE_DESC_REQUIRED',
  'SVG_ACCESSIBILITY_ROLE_IMG_REQUIRED',
  'SVG_ACCESSIBILITY_ARIA_REFERENCE_INVALID',
  'SVG_ACCESSIBILITY_TITLE_DESC_ID_INVALID'
]);
// 수리 목록의 legacy-a11y 분류에 쓰는 전체 집합: 위 4종 + 그림 안의 "축척" 안내 문구(한국어 "좌표는 발문과 동일한 축척으로 표시" 등).
// 축척 안내는 학생이 읽어도 피해 없는 부가 문구라 옛 그림·엔진 그림 모두 목록으로만 둔다(옛 그림 2026-11-24, 엔진 그림 2026-11-29: QUALITY_ONLY_CODES).
// 영어 문구는 이 코드와 별개로 ENGLISH_STUDENT_TEXT_REQUIRES_REVIEW 목록에 그대로 남는다.
const LEGACY_ACCESSIBILITY_CODES = new Set([...HIDDEN_NOTATION_CODES, 'SVG_SCALE_GUIDANCE_FORBIDDEN']);
// 엔진 표지는 두 종류다(저장소 archive/assets SVG 전수 조사, 표지가 있는 그림 수 / 그중 표기 누락 수):
// - 확정 표지: 있으면 언제나 엔진 산출물로 본다. data-engine-version 6,661/0, data-stat-chart 591/0, data-set-diagram 320/0,
//   data-publication-profile="geometry-publication-v1" 107/0, data-text-free 18/0, data-number-line 7/0. 이미 저장소에 있는 그림이 새로 막히지 않는다.
// - 신규 경로 표지: composite 1,734/382, conic 113/20, ellipse-figure 126/21, lattice-path 34/3, solid-figure 30/1, container-fill 3/3,
//   data-publication-profile(fragment-publication-spike-v1) 7,666/28. 옛 엔진이 표기 없이 낸 그림이 이미 있어, 이 표지만으로는 막지 않고
//   `--base`에 없던 경로(새 파일)일 때만 엔진 산출물로 본다(options.newPath).
const CONFIRMED_ENGINE_MARKERS = [
  /\sdata-engine-version\s*=/, /\sdata-stat-chart\s*=/, /\sdata-set-diagram\s*=/, /\sdata-number-line\s*=/, /\sdata-text-free\s*=/,
  /\sdata-publication-profile\s*=\s*["']geometry-publication-v1["']/
];
const NEW_PATH_ENGINE_MARKERS = [
  /\sdata-composite\s*=/, /\sdata-conic\s*=/, /\sdata-ellipse-figure\s*=/, /\sdata-lattice-path\s*=/, /\sdata-solid-figure\s*=/,
  /\sdata-container-fill\s*=/, /\sdata-publication-profile\s*=/
];
function isEngineSvg(svg, options = {}) {
  const root = String(svg ?? '').match(/<(?:[a-z_][\w.-]*:)?svg\b[^>]*>/i);
  if (!root) return false;
  if (CONFIRMED_ENGINE_MARKERS.some(pattern => pattern.test(root[0]))) return true;
  if (!options.newPath || !NEW_PATH_ENGINE_MARKERS.some(pattern => pattern.test(root[0]))) return false;
  // newPath는 true/false 또는 함수. 함수는 "확정 표지가 없고 신규 경로 표지가 있을 때만" 불러 새 파일 여부를 늦게 묻는다.
  return typeof options.newPath === 'function' ? options.newPath() === true : options.newPath === true;
}
// 시험지·문항·역할에서 만들 수 있는 것만 쓰는 기계 대체 문구(그림 내용을 추측하지 않는다).
function substituteAccessibilityText(use = {}) {
  const exam = String(use.sourceExamRef || '').split('/').pop().replace(/\.js$/i, '').replace(/_/g, ' ').trim();
  const number = String(use.sourceQid ?? '').match(/\d+/);
  const role = use.visualRole === 'solution' ? '해설 그림' : '문제 그림';
  return [exam, number ? `${Number(number[0])}번` : '', role].filter(Boolean).join(' ');
}

// 화면에 보이지 않는 곳(title·desc·aria-label)에 내부 용어(source·svg 등)가 든 것: 학생 눈에는 안 보이므로 그림 한 장 때문에 등록·배포를 세우지 않는다.
// 옛 그림·새 엔진 그림 구분 없이 목록으로만 남기고, 색인 행의 글은 호출 쪽이 기계 대체 문구로 바꾼다(hasHiddenInternalText).
// 보이는 <text>의 내부 글자(surface가 text, text#id)와 title 속성(surface title-attribute)은 학생 눈에 닿으므로 계속 막는다.
const HIDDEN_TEXT_SURFACES = new Set(['title', 'desc', 'aria-label']);
function isHiddenInternalTextError(error) {
  return error.code === 'SVG_INTERNAL_STUDENT_TEXT_FORBIDDEN' && HIDDEN_TEXT_SURFACES.has(error.surface);
}
// title/desc가 아예 없는 그림인가(색인 행은 기계 대체 문구를 쓴다. 엔진 그림이어도 같다).
function hasMissingTitleDesc(svg, options = {}) {
  return validateSvgStudentLanguage(svg, options).errors.some(error => error.code === 'SVG_ACCESSIBILITY_TITLE_DESC_REQUIRED');
}
// 색인 행에 쓸 title/desc 글에 내부 용어가 들어 있는가(그렇다면 행은 기계 대체 문구를 쓴다).
function hasHiddenInternalText(svg, options = {}) {
  const result = validateSvgStudentLanguage(svg, options);
  return result.errors.some(error => isHiddenInternalTextError(error) && (error.surface === 'title' || error.surface === 'desc'));
}

// 등록기·수리 목록이 같은 기준으로 가르는 한 곳: 이 오류가 막지 않고 목록으로만 남는 것인가.
// 겹치는 id를 아무도 가리키지 않으면(오류의 referencedDuplicateIds가 비어 있으면) 학생 그림은 그대로이니 목록으로만 남긴다(엔진 그림 포함).
// title/desc·aria가 가리키는 id의 중복은 TITLE_DESC_ID_INVALID·ARIA_REFERENCE_INVALID가 따로 잡고, 엔진 그림은 그쪽에서 계속 막힌다.
function isAdvisoryError(error, legacyAllowed) {
  if (QUALITY_ONLY_CODES.has(error.code) || HIDDEN_NOTATION_CODES.has(error.code) || (legacyAllowed && LEGACY_ACCESSIBILITY_CODES.has(error.code))) return true;
  if (isHiddenInternalTextError(error)) return true;
  return error.code === 'SVG_ACCESSIBILITY_DUPLICATE_ID' && Array.isArray(error.referencedDuplicateIds) && error.referencedDuplicateIds.length === 0;
}
function advisoryLabel(error) {
  return error.code === 'SVG_ACCESSIBILITY_DUPLICATE_ID' ? 'SVG_ACCESSIBILITY_DUPLICATE_ID_UNREFERENCED' : error.code;
}

function assertSvgStudentLanguage(svg, options = {}) {
  const result = validateSvgStudentLanguage(svg, options);
  if (result.status !== 'PASS' && Array.isArray(options.advisory)) {
    const legacyAllowed = !isEngineSvg(svg, { newPath: options.newPath });
    const isAdvisory = error => isAdvisoryError(error, legacyAllowed);
    const blocking = result.errors.filter(error => !isAdvisory(error));
    for (const error of result.errors) {
      if (isAdvisory(error)) options.advisory.push({ assetRef: options.assetRef || '<memory>', code: advisoryLabel(error), surface: error.surface || '' });
    }
    if (!blocking.length) return { ...result, status: 'PASS', advisoryErrors: result.errors };
    result.errors = blocking;
  }
  if (result.status !== 'PASS') {
    const details = result.errors.map(error => `${error.code}${error.token ? `:${error.token}` : ''}${error.surface ? `@${error.surface}` : ''}`).join(',');
    const failure = new Error(`SVG_STUDENT_LANGUAGE_CONTRACT_FAIL:${options.assetRef || '<memory>'}:${details}`);
    failure.svgFindings = result.errors;
    throw failure;
  }
  return result;
}

module.exports = { validateSvgStudentLanguage, assertSvgStudentLanguage, QUALITY_ONLY_CODES, HIDDEN_NOTATION_CODES, LEGACY_ACCESSIBILITY_CODES, isAdvisoryError, isHiddenInternalTextError, hasHiddenInternalText, hasMissingTitleDesc, isEngineSvg, substituteAccessibilityText };
