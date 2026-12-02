function stripHtml(value) {
  return String(value || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeTags(value) {
  if (Array.isArray(value)) return value.map(v => String(v || '').trim()).filter(Boolean);
  if (typeof value === 'string') return value.split(/[,\s]+/).map(v => v.trim()).filter(Boolean);
  return [];
}

// Include the values used by the index's audit and statistics as well as its rows.
export function questionIndexSourceFields(q, primaryStandardCourse) {
  const content = String(q.content || '');
  const explicitImage = Boolean(q.image);
  const contentImg = /<img\b/i.test(content);
  const contentSvg = /<svg\b/i.test(content);
  const contentTable = /<table\b/i.test(content);
  const hasVisual = explicitImage || contentImg || contentSvg || contentTable;
  const choices = Array.isArray(q.choices) ? q.choices : [];
  return {
    id: q.id ?? q.number ?? '',
    standardUnit: String(q.standardUnit || '').trim(),
    standardUnitKey: String(q.standardUnitKey || '').trim(),
    subUnitKey: String(q.subUnitKey || '').trim(),
    subUnit: String(q.subUnit || '').trim(),
    subUnitConfidence: String(q.subUnitConfidence || '').trim(),
    subUnitClassificationDepth: String(q.subUnitClassificationDepth || '').trim(),
    course: String(q.standardCourse || primaryStandardCourse || '').trim(),
    level: String(q.level || '').trim(),
    questionType: String(q.questionType || '').trim(),
    tags: normalizeTags(q.tags),
    hasImage: hasVisual,
    hasSolutionImage: Boolean(q.solutionImage),
    contentText: stripHtml(q.content),
    choicesText: stripHtml(choices.map(choice => String(choice || '')).join(' ')),
    _rawStandardCourse: String(q.standardCourse || '').trim(),
    _hasChoicesArray: Array.isArray(q.choices),
    _tagsMissing: q.tags === undefined || q.tags === null || q.tags === '',
    _vis: { explicitImage, contentImg, contentSvg, contentTable, hasVisual },
  };
}
