const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Data = require('../archive/assessment/diagnostic-report-data.js');
const KeyResolver = require('../archive/archive2-key-resolver.js');

const taxonomy = {
  problemTypes: [
    { problemTypeKey: 'PT_SHAPE', canonicalLabelKo: '도형의 길이와 넓이' },
    { problemTypeKey: 'PT_NUMBER', canonicalLabelKo: '수와 연산' },
  ],
  templates: [
    { templateKey: 'TPL_SECTOR', canonicalLabelKo: '부채꼴의 길이와 넓이 구하기', parentProblemTypeKey: 'PT_SHAPE' },
    { templateKey: 'TPL_AREA', canonicalLabelKo: '분할한 도형의 넓이 구하기', parentProblemTypeKey: 'PT_SHAPE' },
    { templateKey: 'TPL_PROPERTY', canonicalLabelKo: '성질 판별', parentProblemTypeKey: 'PT_NUMBER' },
  ],
};
const labelOf = Data.createTypeLabelOf(taxonomy);
const first = { problemTypeKey: 'PT_SHAPE', templateKey: 'TPL_SECTOR', tags: ['부채꼴 넓이', '호의 길이', '회전 이동거리'] };
const second = { problemTypeKey: 'PT_SHAPE', templateKey: 'TPL_SECTOR', tags: ['정육각형', '부채꼴 넓이', '음영 면적'] };

test('every registered canonical template can supply a detailed label without question-specific rules', () => {
  const compiled = JSON.parse(fs.readFileSync(path.join(__dirname, '../archive/data/meta-foundation/compiled/taxonomy_registry.json'), 'utf8'));
  const labels = Data.createTypeLabelOf(compiled);
  assert.ok(compiled.templates.length > 1000);
  for (const row of compiled.templates) {
    const label = Data.getQuestionTypeLabel({ problemTypeKey: row.parentProblemTypeKey, templateKey: row.templateKey }, labels);
    assert.ok(label === row.canonicalLabelKo || label === `${labels(row.parentProblemTypeKey)} · ${row.canonicalLabelKo}`, row.templateKey);
    assert.equal(labels.typeInfo(row.templateKey).parentProblemTypeKey, row.parentProblemTypeKey);
  }
  for (const row of compiled.problemTypes) {
    assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: row.problemTypeKey }, labels), row.canonicalLabelKo);
  }
});

test('recorded short classification tags distinguish questions within the same template', () => {
  assert.equal(Data.getQuestionTypeLabel(first, labelOf), first.tags.join(' · '));
  assert.equal(Data.getQuestionTypeLabel(second, labelOf), second.tags.join(' · '));
  assert.notEqual(Data.getQuestionTypeLabel(first, labelOf), Data.getQuestionTypeLabel(second, labelOf));
  const resolved = { ...first, type: Data.getQuestionTypeLabel(first, labelOf) };
  assert.equal(Data.getQuestionTypeLabel(resolved, labelOf), resolved.type);
  const methodOnly = { tags: ['회전 이동거리', '호의 길이'], method: '기록된 풀이 방법', answer: '12', decisiveStep: '정답은 12' };
  assert.equal(Data.getQuestionTypeLabel(methodOnly, labelOf), '회전 이동거리 · 호의 길이');
});

test('broad tags, solution text, numerical answers, raw keys and error-cause guesses never become detailed tags', () => {
  const question = {
    problemTypeKey: 'PT_SHAPE', templateKey: 'TPL_SECTOR', unit: '평면도형', subUnit: '원과 부채꼴',
    tags: ['객관식', '평면도형', '원과 부채꼴', 'PT_SHAPE', 'TPL_SECTOR', '정답 12', 'x=12', '60도', '계산 실수', '개념 이해 부족', '넓이를 계산한다'],
    primaryMethod: '반지름 4를 구한다', decisiveStep: '정답은 12', answer: '12',
  };
  assert.equal(Data.getQuestionTypeLabel(question, labelOf), labelOf('TPL_SECTOR'));
  assert.equal(Data.getQuestionTypeLabel({ ...first, tags: ['삼각함수', '객관식'] }, labelOf), labelOf('TPL_SECTOR'));
  assert.equal(Data.getQuestionTypeLabel({ tags: ['부채꼴 넓이', '호의 길이'] }, labelOf), '유형 미분류', 'tags without a registered template or recorded method are insufficient');
});

test('template parent validation and honest fallback work with missing or legacy dictionaries', () => {
  const wrongParent = { ...first, problemTypeKey: 'PT_NUMBER', primaryMethod: '기록된 풀이 방법' };
  assert.equal(Data.getQuestionTypeLabel(wrongParent, labelOf), '수와 연산', 'a mismatched template cannot authorize its tags');
  assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: 'PT_SHAPE', templateKey: 'TPL_UNKNOWN' }, labelOf), '도형의 길이와 넓이');
  assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: 'PT_NUMBER', templateKey: 'TPL_PROPERTY' }, labelOf), '수와 연산 · 성질 판별');
  assert.equal(Data.getQuestionTypeLabel({ templateKey: 'TPL_AREA' }, labelOf), labelOf('TPL_AREA'));
  assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: 'PT_CUSTOM' }, (key) => key === 'PT_CUSTOM' ? '기록된 유형' : ''), '기록된 유형');
  assert.equal(Data.getQuestionTypeLabel({ templateKey: 'TPL_SECTOR', type: '기록된 세부 유형' }, (key) => key), '기록된 세부 유형');
  assert.equal(Data.getQuestionTypeLabel({ type: '서술형', subUnit: '자료의 정리' }, null), '자료의 정리');
  assert.equal(Data.getQuestionTypeLabel({ type: 'PT_UNKNOWN', subUnit: 'TPL_UNKNOWN', primaryMethod: '답을 구한다', answer: '7' }, null), '유형 미분류');
  assert.equal(Data.getQuestionTypeLabel(null, null), '유형 미분류');
});

test('source, frozen, textbook and catalog metadata containers keep the same labels after normalization', () => {
  for (const key of ['metadata', 'meta', 'archiveMetadata', 'canonicalMeta', 'authoringMeta']) {
    const nested = { [key]: { ...first } };
    assert.equal(Data.getQuestionTypeLabel(nested, labelOf), first.tags.join(' · '), key);
    const report = Data.computeDiagnosticReport({ questions: [{ no: 1, ...nested }], responses: { 1: 'X' }, labelOf });
    assert.equal(report.questions[0].typeLabel, first.tags.join(' · '), `${key} after normalization`);
    assert.equal(report.wrongList[0].typeLabel, first.tags.join(' · '));
  }
  assert.equal(Data.getQuestionTypeLabel({ meta: { metadata: { archiveMetadata: { typeKey: 'PT_SHAPE', templateKey: 'TPL_AREA' } } } }, labelOf), labelOf('TPL_AREA'));
  assert.equal(Data.getQuestionTypeLabel({ facets: { pt: 'PT_SHAPE', tpl: 'TPL_AREA' } }, labelOf), labelOf('TPL_AREA'));
  assert.equal(Data.getQuestionTypeLabel({ problem_type_key: 'PT_SHAPE', template_key: 'TPL_AREA' }, labelOf), labelOf('TPL_AREA'));
});

test('other registry kinds and missing-label sentinels are not reported as named question types', () => {
  const labels = Data.createLabelOf({
    taxonomy, concepts: { concepts: [{ conceptKey: 'CC_TEST', canonicalLabelKo: '비례 관계' }] },
    conditions: { conditions: [{ conditionKey: 'COND_TEST', canonicalLabelKo: '접한다' }] },
  }, KeyResolver);
  for (const key of ['CC_TEST', 'COND_TEST']) {
    assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: key }, labels), '유형 미분류');
  }
  const sentinels = ['미분류', '미등록', '미확인', 'UNKNOWN', '유형 정보 없음', '유형 확인 필요', '—'];
  const report = Data.computeDiagnosticReport({
    questions: sentinels.map((type, index) => ({ no: index + 1, type, subUnit: type })), labelOf: labels,
  });
  assert.equal(report.byQuestionType.groups.length, 0);
  assert.equal(report.byQuestionType.missing.total, sentinels.length);
  assert.ok(report.questions.every((question) => question.typeLabel === '유형 미분류'));
});

test('display-type grouping separates detailed questions and preserves raw PT/TPL counts', () => {
  const report = Data.computeDiagnosticReport({
    questions: [{ no: 1, ...first }, { no: 2, ...second }, { no: 3, ...first }, { no: 4 }],
    responses: { 1: 'X', 2: 'X', 3: 'O' }, labelOf,
  });
  assert.equal(report.byProblemType.groups.length, 1);
  assert.equal(report.byTemplate.groups.length, 1);
  assert.equal(report.byProblemType.groups[0].total, 3);
  assert.equal(report.byQuestionType.groups.length, 2);
  assert.deepEqual(report.byQuestionType.groups.map((group) => [group.label, group.total]), [[first.tags.join(' · '), 2], [second.tags.join(' · '), 1]]);
  assert.equal(report.byQuestionType.missing.total, 1);
  assert.equal(report.weakQuestionTypes.length, 2);
  assert.deepEqual(report.consistency, { ok: true, problems: [] });
});

test('registered extension templates require a verified PT parent and an eligible source', () => {
  const extensions = { definitions: [
    { key: 'EXT-TPL-DIRECT', kind: 'tpl', label: '도형의 경계 조건 구하기', parentRefs: { ptKeys: ['PT_SHAPE'] } },
    { key: 'EXT-TPL-RECORD', kind: 'tpl', label: '회전한 도형의 넓이 비교', parentRefs: { recordIds: ['M1-RPM-TEST'] } },
    { key: 'EXT-TPL-UNRESOLVED', kind: 'tpl', label: '부모가 없는 확장 유형', parentRefs: { recordIds: ['M1-RPM-MISSING'] } },
  ] };
  const rpmCrosswalks = [{ records: [{
    id: 'M1-RPM-TEST', curriculum: '2022', standardCourse: '중1 수학',
    rpmPath: { majorUnit: '도형', midUnit: '평면도형', l3: '원의 측정', l4: '회전 도형' },
    problemTypeKey: 'PT_SHAPE', templateKey: 'TPL_SECTOR',
  }] }];
  const labels = Data.createLabelOf({ taxonomy, extensions, rpmCrosswalks }, KeyResolver);
  for (const templateKey of ['EXT-TPL-DIRECT', 'EXT-TPL-RECORD']) {
    const question = { problemTypeKey: 'PT_SHAPE', templateKey };
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceKind: 'generated' }, labels), labels(templateKey));
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceFile: 'similar/middle/test.js' }, labels), labels(templateKey));
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceFile: 'https://example.test/project/archive/exams/similar/middle/test.js?v=1' }, labels), labels(templateKey));
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceFile: '/archive/exams/generated/test.js' }, labels), labels(templateKey));
    assert.equal(Data.getQuestionTypeLabel({ ...question, _sourceFile: 'similar/middle/test.js' }, labels), labels(templateKey));
    assert.equal(Data.getQuestionTypeLabel({ ...question, source_archive_file: 'archive\\exams\\similar\\middle\\test.js' }, labels), labels(templateKey));
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceFile: 'original/middle/test.js' }, labels), labels('PT_SHAPE'));
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceKind: 'generated', sourceFile: 'https://example.test/archive/exams/original/middle/test.js' }, labels), labels('PT_SHAPE'));
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceKind: 'generated', _sourceFile: 'archive\\exams\\original\\middle\\test.js' }, labels), labels('PT_SHAPE'));
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceFile: 'similar/middle/test.js', metadata: { _sourceFile: 'original/middle/test.js' } }, labels), labels('PT_SHAPE'));
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceFile: 'unknown-test.js' }, labels), labels('PT_SHAPE'));
    assert.equal(Data.getQuestionTypeLabel({ ...question, sourceKind: 'generated', problemTypeKey: 'PT_NUMBER' }, labels), labels('PT_NUMBER'));
  }
  assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: 'PT_SHAPE', templateKey: 'EXT-TPL-UNRESOLVED', sourceKind: 'generated' }, labels), labels('PT_SHAPE'));
});

test('L3 candidate bindings validate the recorded PT without choosing an ambiguous tree parent', () => {
  const extensionKey = 'EXT-TPL-L3-CANDIDATE';
  const extensions = { definitions: [{
    key: extensionKey, kind: 'tpl', label: '도형의 넓이 조건으로 길이 구하기', curriculum: '2022',
    parentRefs: { l3Labels: ['평면도형의 측정'], unitKeys: ['H22-GE-01'] },
  }] };
  const shared = { curriculum: '2022', standardUnitKey: 'H22-GE-01', rpmPath: { majorUnit: '도형', midUnit: '평면도형', l3: '평면도형의 측정' } };
  const rpmCrosswalks = [{ records: [
    { ...shared, id: 'GEO-RPM-1' },
    { ...shared, id: 'GEO-RPM-2', standardCourse: '기하', problemTypeKey: 'PT_SHAPE', templateKey: 'TPL_AREA' },
    { ...shared, id: 'GEO-RPM-3', curriculum: '2015', problemTypeKey: 'PT_NUMBER' },
    { ...shared, id: 'GEO-RPM-4', standardUnitKey: 'H22-GE-02', problemTypeKey: 'PT_NUMBER' },
  ] }];
  const resolver = KeyResolver.create({ taxonomy, extensions, rpmCrosswalks });
  assert.equal(resolver.lookup(extensionKey).parent, null, 'the original ambiguous tree remains ambiguous');
  assert.equal(resolver.lookup(extensionKey).parentStatus, 'LABEL_AMBIGUOUS');
  assert.deepEqual(resolver.lookup(extensionKey).candidateParentPtKeys, ['PT_SHAPE']);
  const labels = Data.createLabelOfFromResolver(resolver);
  assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: 'PT_SHAPE', templateKey: extensionKey, sourceKind: 'generated' }, labels), labels(extensionKey));
  assert.equal(Data.getQuestionTypeLabel({ problemTypeKey: 'PT_NUMBER', templateKey: extensionKey, sourceKind: 'generated' }, labels), labels('PT_NUMBER'));
});
