'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { build, reconcile } = require('../archive/calculation/build.cjs');
const selection = require('../archive/calculation/selection.js');
const catalog = require('../archive/calculation/catalog.js');
const printLayout = require('../archive/calculation/calculation-layout.js');
const formulaPrompt = require('../archive/calculation/calculation-formula-prompt.js');
const { retiredSkillIds } = require('../apmath/worker-backup/worker/helpers/calculation-retired-skills.cjs');
const crypto = require('node:crypto');
const katex = require('../apmath/playground/next/kit/vendor/katex/katex.min.js');

test('calculation print keeps the supplied order at eight per page even with long work', () => {
  const short = Array.from({length:20}, (_, id) => ({id, content:'다음을 계산하시오. $2+3$', solution:'$2+3$<br>$=5$'}));
  const long = [
    {id:20, long:true, content:'다음을 계산하시오.', solution:'$=1$'},
    {id:21, long:false, content:'분수계수가 포함된 연립방정식의 해를 구하시오.', solution:Array(6).fill('$x=18$').join('<br />')}
  ];
  const mixed = [...short.slice(0, 6), ...long, ...short.slice(6)];
  const {pages, legacyQpp} = printLayout.plan(mixed);
  assert.deepEqual(pages.map(page => page.questions.length), [8, 8, 6]);
  assert.deepEqual(pages.map(page => page.capacity), [8, 8, 8]);
  assert.deepEqual(pages.flatMap(page => page.questions), mixed);
  assert.equal(legacyQpp, 8);
});

test('calculation uses the Archive grid and places each worked example before its skill', () => {
  const practice = Array.from({length:8}, (_, i) => ({
    questionUid:'practice-'+i, skillId:i<4?'arithmetic':'fraction'
  }));
  const example = {questionUid:'example-fractions',skillId:'fraction'};
  for (const qpp of [2, 4, 6, 8]) {
    const visible = printLayout.plan(practice, qpp);
    assert.deepEqual(visible.grid,{columns:2,rows:qpp / 2});
    assert.equal(visible.pages.length,Math.ceil(practice.length / qpp));
    assert(visible.pages.every(page=>page.cells.length===qpp));
    assert.deepEqual(visible.pages.flatMap(page => page.questions),practice);
    assert.deepEqual(visible.pages[0].cells.slice(0,qpp / 2).map(cell=>cell.column),Array(qpp / 2).fill(0));
  }
  const lesson = printLayout.plan(practice, 4, [example], new Map([[example.questionUid,2]]));
  const entries = lesson.pages.flatMap(page=>page.cells.flatMap(cell=>cell.item?[cell.item]:[]));
  assert.deepEqual(entries.map(({question})=>question.questionUid),[
    ...practice.slice(0,4).map(q=>q.questionUid),
    example.questionUid,...practice.slice(4).map(q=>q.questionUid)
  ]);
  assert.equal(entries.filter(item=>item.worked).length,1);
  assert.deepEqual(entries.filter(item=>!item.worked).map(item=>item.number),[1,2,3,4,5,6,7,8]);
});

test('the two compact calculation layouts keep the selected capacity, order, and partial last page', () => {
  const practice = Array.from({length:40}, (_, i) => ({questionUid:'q-'+i, skillId:'arithmetic'}));
  for (const [qpp, columns, counts] of [[16, 2, [16, 16, 8]], [32, 4, [32, 8]]]) {
    const result = printLayout.plan(practice, qpp);
    assert.deepEqual(result.grid, {columns, rows:8});
    assert.deepEqual(result.pages.map(page => page.questions.length), counts);
    assert.deepEqual(result.pages.flatMap(page => page.cells.filter(cell => cell.item).map(cell => cell.item.number)),
      practice.map((_, i) => i + 1));
  }
});

test('measured content can reserve rows without changing the reading order', () => {
  assert.equal(printLayout.requiredSpan(121, 40, 8), 4);
  assert.equal(printLayout.requiredSpan(41, 40, 1), 1);
  const question = {questionUid:'fraction',skillId:'fractions-add'};
  const example = {questionUid:'worked',skillId:question.skillId};
  const {pages} = printLayout.plan([question],32,[example],new Map([['worked',4],['fraction',2]]));
  assert.deepEqual(pages[0].cells.filter(c=>c.item).map(c=>[c.item.question.questionUid,c.row,c.span]),[
    ['worked',0,4], ['fraction',4,2]
  ]);
});

test('basic radical drills keep bare roots while inward conversion squares small positive coefficients', () => {
  const { skills } = require('../archive/calculation/units/m3-radicals.cjs');
  const questions = id => {
    const skill = skills.find(row => row.id === 'm3-radicals-' + id);
    return Array.from({length:skill.count}, (_, i) => {
      const item = skill.make(i);
      return {...item, prompt:formulaPrompt.display({...item, skillId:skill.id})};
    });
  };
  const bareRoot = /^\$\\sqrt\{(\d+)\}\$$/;
  const multiple = /^\$(\d+)\\sqrt\{(\d+)\}\$$/;
  const values = questions('square-value');
  const extracted = questions('simplify');
  const embedded = questions('to-single-root');
  assert(values.some(q => q.prompt === '$\\sqrt{144}$' && q.answer === '$12$'));
  assert(extracted.some(q => q.prompt === '$\\sqrt{288}$' && q.answer === '$12\\sqrt{2}$'));
  assert(embedded.some(q => q.prompt === '$2\\sqrt{5}$' && q.answer === '$\\sqrt{20}$'));
  for (const q of values) {
    const n = Number(q.prompt.match(bareRoot)[1]);
    assert.equal(Number(q.answer.slice(1, -1)) ** 2, n);
    assert(n <= 256);
  }
  for (const q of extracted) {
    const n = Number(q.prompt.match(bareRoot)[1]);
    const [, a, r] = q.answer.match(multiple).map(Number);
    assert.equal(a ** 2 * r, n);
    assert(n <= 288);
    for (let factor = 2; factor * factor <= r; factor++) assert(r % (factor * factor) !== 0);
  }
  for (const q of embedded) {
    const [, a, r] = q.prompt.match(multiple).map(Number);
    assert.equal(Number(q.answer.match(bareRoot)[1]), a ** 2 * r);
    assert(a >= 2 && a <= 4 && r <= 7);
    assert(q.solution.includes(`\\sqrt{${a}^{2}}\\times\\sqrt{${r}}`));
  }
});

test('grouped extraction follows the common radical and ascending coefficient without losing selected level counts', () => {
  const skill = build().skills.find(row => row.id === selection.radicalExtractionSkill);
  const quota = [{skillId:skill.id,count:16}];
  const options = {grade:'M3',practiceLevels:[1,2],groupRadicals:true};
  const draw = (initial, excluded = []) => {
    let seed = initial;
    const random = () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 2**32);
    return selection.assemble([skill],quota,excluded,random,options);
  };
  const papers = [31, 819, 1079, 2007].map(seed => draw(seed));
  const signature = paper => paper.questions.map(q=>q.questionUid).join('|');
  assert.equal(new Set(papers.map(signature)).size,4);
  assert.equal(signature(draw(31)),signature(papers[0]));
  for (const paper of papers) {
    assert.equal(paper.questions.length,quota[0].count);
    assert.deepEqual(paper.shortages,[]);
    const terms = paper.questions.map(q => q.answer.match(/^\$(\d+)\\sqrt\{(\d+)\}\$$/).slice(1).map(Number).reverse());
    assert.deepEqual(terms,terms.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]));
    assert(new Set(terms.map(([base])=>base)).size>=6);
    assert.deepEqual(paper.levelCounts,{1:8,2:8});
  }
  const excluded = papers[0].questions[1].questionUid;
  assert(!draw(31,[excluded]).questions.some(q=>q.questionUid===excluded));
});

test('replacing a published question preserves its old edition and skips the same prompt in new papers', () => {
  const skill = { id: 'sample-add', grade: 'M2', sourceFile: 'calculation/data/sample-add.json' };
  const make = (ordinal, content, answer, solution) => ({
    questionUid: 'qid_v1_' + crypto.createHash('sha256').update(skill.sourceFile + '#' + ordinal).digest('hex'),
    sourceFile: skill.sourceFile, sourceOrdinal: ordinal, skillId: skill.id, grade: skill.grade,
    practiceLevel: 2, family: 'add', sourceFingerprint: crypto.createHash('sha256').update(JSON.stringify([content, answer, solution])).digest('hex'),
    content, answer, solution
  });
  const original = make(1, '$2+5$', '$7$', '$7$');
  const unchanged = make(2, '$4+5$', '$9$', '$4+5=9$');
  const revised = make(2, original.content, original.answer, '$2+5=7$');
  const revisedSource = { ...skill, questions: [unchanged, revised] };
  const first = reconcile(revisedSource, [original, unchanged]);
  assert.deepEqual(first.questions.map(q => q.sourceOrdinal), [2, 3]);
  assert.deepEqual(first.historical, [original]);
  assert.deepEqual(first.equivalentUids, { [original.questionUid]: first.questions[1].questionUid });
  assert.deepEqual(reconcile(revisedSource, first.questions, first.historical), first);
  const nextBank = { ...skill, questions: first.questions, retiredQuestions: first.historical, equivalentUids: first.equivalentUids };
  const paper = selection.assemble([nextBank], [{ skillId: skill.id, count: 1 }], [original.questionUid],
    () => 0, { grade: 'M2', practiceLevels: [2] });
  assert.deepEqual(paper.questions, [unchanged]);
  assert.deepEqual(selection.variants([nextBank], [original], [], () => 0).questions.map(row => row.question), [unchanged]);
  assert.throws(() => selection.variants([nextBank], [{ ...original, solution: 'forged' }], [], () => 0), /ORIGINAL_LEVEL_UNRESOLVED/);

  const correctedBank = { ...nextBank, questions: nextBank.questions.map(q => ({...q, practiceLevel:3})) };
  assert.equal(selection.variants([correctedBank], [original], [], () => 0).questions[0].question.practiceLevel, 3);
});

test('retired stage-one quadratic questions with only a different function name are seen as the same exercise', () => {
  const sourceFile = 'calculation/data/m3-quadratic-functions-value.json';
  const skill = {id:'m3-quadratic-functions-value', grade:'M3', sourceFile};
  const make = (sourceOrdinal, name, input) => {
    const content = `이차함수 $${name}(x)=x^{2}+9$에서 $${name}(${input})$의 값을 구하시오.`;
    return {
      questionUid:'qid_v1_' + crypto.createHash('sha256').update(sourceFile + '#' + sourceOrdinal).digest('hex'),
      sourceFile, sourceOrdinal, sourceFingerprint:content, skillId:skill.id, grade:skill.grade,
      practiceLevel:1, family:'quadratic-value', content, answer:`$${input ** 2 + 9}$`, solution:'계산 과정'
    };
  };
  const original = make(1, 'k', 2);
  const equivalent = make(2, 'f', 2);
  const distinct = make(3, 'f', 3);
  const active = {...skill, questions:[equivalent, distinct]};
  const revised = reconcile(active, [original, equivalent, distinct]);
  assert.deepEqual(revised.questions.map(q => q.questionUid), [equivalent.questionUid, distinct.questionUid]);
  assert.deepEqual(revised.historical, [original]);
  assert.deepEqual(revised.equivalentUids, {[original.questionUid]:equivalent.questionUid});
  const paper = selection.assemble([{...active, equivalentUids:revised.equivalentUids}],
    [{skillId:skill.id,count:1}],[original.questionUid],() => 0,{grade:'M3',practiceLevels:[1]});
  assert.deepEqual(paper.questions,[distinct]);
});

test('calculation name aliases keep variable relationships and exclude the same past exercise', () => {
  const sourceFile = 'calculation/data/m2-powers-product.json';
  const skill = {id:'m2-powers-product',grade:'M2',sourceFile};
  const make = (sourceOrdinal, expression) => ({
    questionUid:'qid_v1_' + crypto.createHash('sha256').update(sourceFile + '#' + sourceOrdinal).digest('hex'),
    sourceFile, sourceOrdinal, sourceFingerprint:expression, skillId:skill.id, grade:skill.grade,
    practiceLevel:1, family:'product', content:`다음 식을 간단히 하시오. $${expression}$`
  });
  const retired = make(1,String.raw`m^{2}\times m^{3}`);
  const current = make(2,String.raw`x^{2}\times x^{3}`);
  const different = make(3,String.raw`x^{2}\times y^{3}`);
  const edition = {...skill, questions:[current,different]};
  const published = reconcile(edition,[retired,current,different]);
  assert.deepEqual(published.equivalentUids,{[retired.questionUid]:current.questionUid});
  assert.deepEqual(published.historical,[retired]);
  const paper = selection.assemble([{...edition,equivalentUids:published.equivalentUids}],
    [{skillId:skill.id,count:1}],[retired.questionUid],() => 0,{grade:'M2',practiceLevels:[1]});
  assert.deepEqual(paper.questions,[different]);
});

test('every calculation question, answer and solution formula parses with the print renderer KaTeX', () => {
  for (const malformed of [String.raw`\divy`, String.raw`\timesx`])
    assert.throws(() => katex.__parse(malformed, { throwOnError: true, trust: false }), /Undefined control sequence/);
  const { skills } = build();
  let failed = 0, formulas = 0;
  const examples = [];
  for (const skill of skills) for (const question of skill.questions) for (const field of ['content', 'answer', 'solution']) {
    // Match calculation-print.js mathContent: each line then each $...$ span.
    const lines = String(question[field] ?? '').split(/<br\s*\/?>|\r?\n/i);
    for (const line of lines) {
      const parts = line.split(/\$([^$]+)\$/g);
      for (let i = 0; i < parts.length; i++) {
        try {
          if (i % 2) { formulas++; katex.__parse(parts[i].replace(/\\t?frac\b/g,'\\dfrac'), { throwOnError: true, trust: false }); }
          else if (parts[i].includes('$')) throw new Error('unmatched or empty math delimiter');
        } catch (error) {
          failed++;
          if (examples.length < 25) examples.push(`${skill.id} ${question.questionUid} ${field}: ${parts[i].slice(0, 160)} — ${error.message}`);
        }
      }
    }
  }
  assert.ok(formulas > 0, 'calculation corpus contained no math to check');
  assert.equal(failed, 0, `${failed} invalid math spans or delimiters; first ${examples.length}:\n${examples.join('\n')}`);
});

test('active questions have only renderable math in the displayed prompt', () => {
  const {skills} = build();
  assert.deepEqual(new Set(skills.filter(skill=>!formulaPrompt.isMiddleDrill(skill.id)).map(skill=>skill.id)),new Set(formulaPrompt.activeSkillIds));
  const formulaOnly = /^(?:\$[^$\p{Script=Hangul}]+\$)(?:<br>\$[^$\p{Script=Hangul}]+\$)*$/u;
  const fail = [];
  for (const skill of skills) for (const question of skill.questions) {
    const view = formulaPrompt.display(question);
    assert(formulaPrompt.taskLabel(question));
    assert(!view.includes('\\square'), view);
    if (!formulaOnly.test(view)) {
      if (fail.length < 10) fail.push(`${skill.id} ${question.sourceOrdinal}: ${view}`);
      continue;
    }
    for (const match of view.matchAll(/\$([^$]+)\$/g)) katex.__parse(match[1],{throwOnError:true,trust:false});
  }
  assert.equal(fail.length,0,fail.join('\n'));
});

test('formula prompts keep input conditions and computational targets', () => {
  const display = (skillId, content) => formulaPrompt.display({skillId, content, answer:'never include answers'});
  const squareForm = display('m3-quadratic-functions-standard-form',
    '다음 이차함수를 $y=a(x-p)^{2}+q$ 꼴로 나타내시오. $y=x^{2}+4x-5$');
  assert.equal(squareForm, '$y=x^{2}+4x-5$');
  assert.equal(formulaPrompt.taskLabels['m3-quadratic-functions-standard-form'], '표준형 y=a(x-p)²+q로 바꾸기');
  const value = display('m3-quadratic-functions-value',
    '이차함수 $y=x^{2}$에서 $x=-5$일 때 $y$의 값을 구하시오.');
  assert.equal(value, String.raw`$y=x^{2},\quad x=-5,\quad y=$`);
  const evaluation = display('m2-linear-functions-evaluate',
    '일차함수 $f(x)=x-1$에 대하여 $f(3)$의 값을 구하시오.');
  assert.equal(evaluation,String.raw`$f(x)=x-1,\quad f(3)=$`);
  assert.equal(display('m3-quadratic-functions-value','이차함수 $f(x)=x^{2}$에서 $f(-2)$의 값을 구하시오.'),
    String.raw`$f(x)=x^{2},\quad f(-2)=$`);
  assert.equal(formulaPrompt.taskLabels['m3-polynomials-expand'],'전개');
  assert.equal(formulaPrompt.taskLabels['m3-polynomials-formula'],'전개');
  const conditional = display('m2-linear-functions-evaluate',
    String.raw`$f(x)=ax+b$, $f(-4)=-5$, $f(2)=7$일 때 $f(-\frac{1}{2})$의 값을 구하시오.`);
  assert.equal(conditional,String.raw`$f(x)=ax+b$<br>$f(-4)=-5,\quad f(2)=7,\quad f(-\frac{1}{2})=$`);
  const inverse = display('m2-linear-functions-evaluate',
    '$f(x)=2x+3$, $f(a)=-3$일 때 $a$의 값을 구하시오.');
  assert.equal(inverse,String.raw`$f(x)=2x+3$<br>$f(a)=-3,\quad a=$`);
  const quotient = display('m2-powers-monomial-quotient',
    String.raw`문자는 0이 아니다. 다음 식을 간단히 하시오. $a^{3}b\div ab$`);
  assert.match(quotient,/a\\ne\s*0/);
  assert.match(quotient,/b\\ne\s*0/);
  assert(!quotient.includes(String.raw`x\ne0`));
  const fraction = display('m2-powers-quotient',
    String.raw`다음 식을 간단히 하시오. $\dfrac{x^{2}y}{x}$`);
  assert(fraction.includes(String.raw`x\ne0`));
  assert(!fraction.includes(String.raw`y\ne0`));
  const multiple = display('m2-powers-monomial-quotient',
    String.raw`다음 식을 간단히 하시오. $(-8x^{3}y^{2})\div(2xy)\div x$`);
  assert(multiple.includes(String.raw`x\ne0`));
  assert(multiple.includes(String.raw`y\ne0`));

});

test('quadratic standard-form practice starts from a small expanded polynomial', () => {
  const skill = build().skills.find(item => item.id === 'm3-quadratic-functions-standard-form');
  for (const q of skill.questions) {
    const given = [...q.content.matchAll(/\$([^$]+)\$/g)].at(-1)?.[1];
    const parts = given?.replace(/\s/g,'').match(/^y=([+-]?(?:\d*|\\dfrac\{1\}\{2\}))x\^(?:\{2\}|2)([+-]\d*)x([+-]\d+)?$/);
    assert(parts,q.content);
    const coefficient = token => token.includes('\\dfrac') ? (token.startsWith('-') ? -0.5 : 0.5)
      : token === '-' ? -1 : token === '' || token === '+' ? 1 : Number(token);
    assert(Math.abs(coefficient(parts[1])) <= 3,q.content);
    assert(Math.abs(coefficient(parts[2])) <= 12,q.content);
    assert(Math.abs(Number(parts[3] || 0)) <= 10,q.content);
  }
});

test('calculation sources are reproducible and have unique questions and identities', () => {
  const data = build();
  assert(data.skills.every(skill => !retiredSkillIds.includes(skill.id)));
  const middle1 = data.skills.filter(skill => ['M1','M1_PREP'].includes(skill.grade));
  assert.equal(middle1.length, 30);
  assert(middle1.every(skill => skill.questions.length >= 8));
  assert.ok(data.skills.some(skill => skill.grade === 'M2'));
  assert.ok(data.skills.some(skill => skill.grade === 'M3'));
  const all = data.skills.flatMap(skill => skill.questions);
  assert.equal(new Set(all.map(q => q.questionUid)).size, all.length);
  assert.equal(new Set(all.map(q => q.content)).size, all.length);
  assert.ok(all.every(q => !Object.hasOwn(q, 'choices') && typeof q.answer === 'string' && q.answer.trim()));
  assert.ok(all.every(q => Number.isInteger(q.practiceLevel) && q.practiceLevel >= 1 && q.practiceLevel <= 5));
  const prep = data.skills.find(skill => skill.grade === 'M1_PREP');
  const middle2 = data.skills.find(skill => skill.grade === 'M2');
  assert.ok(prep && middle2);
  const realLevels = [...new Set(prep.questions.map(question => question.practiceLevel))].sort();
  const paper = selection.assemble([prep], [{skillId:prep.id,count:Math.min(5, prep.questions.length)}], [], () => 0, {grade:'M1',practiceLevels:realLevels});
  assert.ok(paper.questions.length > 0 && paper.questions.every(question => question.grade === 'M1_PREP'));
  assert.throws(() => selection.assemble([middle2], [{skillId:middle2.id,count:1}], [], () => 0, {grade:'M1',practiceLevels:[1]}), /SKILL_GRADE_MISMATCH/);
  const functions = data.skills.find(skill => skill.id === 'm2-linear-functions-evaluate');
  let seed = 43;
  const random = () => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 4294967296);
  const worksheet = selection.assemble([functions], [{skillId:functions.id,count:8}], [], random,
    {grade:'M2',practiceLevels:[2,5]});
  assert.deepEqual(worksheet.levelCounts,{2:4,5:4});
  const formulas = worksheet.questions.map(q => [...q.content.matchAll(/\$([^$]+)\$/g)]
    .map(match => match[1]).slice(0, -1).join('\n'));
  assert.equal(new Set(formulas).size,8);
  assert.deepEqual(build(), data);
});

test('active practice stock covers advanced levels within the school bank budget', () => {
  const {skills} = build();
  const byId = new Map(skills.map(s=>[s.id,s.questions]));
  const established = skills.filter(skill => !formulaPrompt.isMiddleDrill(skill.id));
  assert.equal(established.length,58);
  assert(established.reduce((n,s)=>n+s.questions.length,0)<=13442);
  assert(skills.filter(s=>s.worksheetSelection!==false).reduce((n,s)=>n+s.questions.length,0)<=13442);
  for (const {id,questions} of skills) {
    assert(questions.every(q=>/^\$[^$]+\$(?: \(중근\))?$/.test(q.answer)),id);
    for (const level of [4,5]) {
      const count = questions.filter(q=>q.practiceLevel===level).length;
      if (count) assert(count>=24,`${id} level ${level}: ${count}`);
    }
  }
  for (const [id,level] of [['integers-addition',1],['integers-subtraction',1],['integers-multiplication',1],['integers-division',1],['integers-mixed',2]]) {
    const pool = byId.get(id).filter(q=>q.practiceLevel===level);
    assert(pool.length>=24,id);
    assert(pool.filter(q=>/^\$[+-]?[01]\$$/.test(q.answer)).length<=pool.length*0.15,id);
  }
  for (const slug of ['brackets','fraction','decimal']) {
    const pool = byId.get('equations-'+slug).filter(q=>q.practiceLevel===3);
    assert(pool.length>=24,slug);
    assert(pool.filter(q=>q.answer==='$x=0$').length<=pool.length*0.1,slug);
  }
  for (const q of byId.get('rationals-mixed').filter(q=>q.practiceLevel===5)) {
    assert.match(q.content,/\^\{[23]\}/);
    assert.match(q.content,/\\left\[.*\\left\\\{/);
    assert.match(q.content,/\\(?:times|div)/);
  }
});

test('all 93 published middle-school stages can supply eight exercises, a separate example and eight fresh variants', () => {
  const index = require('../archive/calculation/data/index.json');
  const active = index.skills.filter(row => row.worksheetSelection !== false);
  for (const [grade, chapterSizes] of [
    ['M2',[8,14,6,8,4,3,2]], ['M3',[7,8,9,9,10,2,3]]
  ]) {
    const rows = active.filter(row => row.grade === grade);
    const chapters = new Map();
    for (const row of rows) chapters.set(row.unitId,(chapters.get(row.unitId) || 0)+1);
    assert.deepEqual([...chapters.values()],chapterSizes);
    for (const level of [4,5]) {
      assert(rows.some(row=>selection.worksheetStock(level,row.levels[level])>=17),grade+' level '+level);
    }
    for (const row of rows) {
      const {skill} = require('../archive/calculation/data/' + row.file);
      for (const level of [1,2,3,4,5].filter(n => row.levels[n])) {
        const options = {grade,practiceLevel:level};
        const printable = selection.worksheetSkills([skill],[level],[],()=>0.2);
        const quota = count => [{skillId:row.id,count}];
        const first = selection.assemble(printable,quota(8),[],()=>0.2,options);
        assert.equal(first.questions.length,8,row.id);
        const example = selection.assemble(printable,quota(1),first.questions.map(q=>q.questionUid),()=>0.2,options).questions[0];
        assert(example,row.id);
        const review = selection.variants([skill],first.questions,[example.questionUid],()=>0.3);
        assert.deepEqual(review.shortages,[],row.id);
        assert.equal(review.questions.length,8,row.id);
        const prompts = [...first.questions,example,...review.questions.map(entry=>entry.question)].map(formulaPrompt.display);
        assert.equal(new Set(prompts).size,17,row.id);
      }
    }
    const chapterRows=rows.filter(row=>row.unitId===rows[0].unitId).slice(0,3);
    const chapter = chapterRows.map(row=>require('../archive/calculation/data/' + row.file).skill);
    const review = selection.assemble(chapter,chapterRows.map(row=>({skillId:row.id,count:3})),[],()=>0.2,
      {grade,practiceLevels:[1,2,3,4,5]});
    assert.deepEqual(review.shortages,[]);
    assert.equal(review.questions.length,9);
  }
});

test('commutative drills keep distinct operand pairs and zero-product includes repeated roots', () => {
  const operandPairs = [
    ['m2-drill-expressions-same-base-product', expression=>expression.split(/\\times\s*/)],
    ['m3-drill-expansion-monic-product', expression=>expression.match(/\([^()]+\)/g)],
    ['m3-drill-equations-zero-product', expression=>expression.match(/\([^()]+\)/g)]
  ];
  for(const [id,split] of operandPairs) {
    const {skill} = require('../archive/calculation/data/'+id+'.json');
    const pairs = new Set();
    for(const question of skill.questions) {
      const expression = formulaPrompt.display(question).slice(1,-1).replace(/\\(?:left|right)\b/g,'');
      const operands = split(expression);
      assert.equal(operands?.length,2,question.content);
      const key = operands.slice().sort().join('|');
      assert(!pairs.has(key),question.content);
      pairs.add(key);
    }
    if(id.endsWith('zero-product')) {
      assert.doesNotMatch(skill.title,/두 근/);
      assert(skill.questions.some(q=>q.answer.includes('중근')));
    }
  }
});

test('the same published exercise is excluded across the established and staged calculation skills', () => {
  const old = require('../archive/calculation/data/m2-recurring-to-fraction.json').skill;
  const current = require('../archive/calculation/data/m2-drill-recurring-pure-to-fraction.json').skill;
  const [legacyUid, stagedUids] = Object.entries(current.crossSkillEquivalentUids)
    .find(([uid]) => old.questions.some(q=>q.questionUid===uid));
  assert(stagedUids.length);
  const staged = current.questions.find(q=>q.questionUid===stagedUids[0]);
  const former = old.questions.find(q=>q.questionUid===legacyUid);
  assert(old.crossSkillEquivalentUids[staged.questionUid].includes(former.questionUid));
  const worksheet = selection.assemble([{...current,questions:[staged]}],
    [{skillId:current.id,count:1}],[former.questionUid],()=>0,
    {grade:'M2',practiceLevel:staged.practiceLevel});
  assert.equal(worksheet.questions.length,0);
  const legacyOrigin = old.questions.find(q=>q.practiceLevel===former.practiceLevel&&q.questionUid!==former.questionUid);
  const review = selection.variants([{...old,questions:[legacyOrigin,former]}],[legacyOrigin],[staged.questionUid],()=>0);
  assert.equal(review.questions.length,0);
  assert.equal(review.shortages.length,1);

  const history = require('../archive/calculation/data/history/m2-recurring-to-fraction.json').questions;
  const oldNotation = new Set(history.filter(q=>q.content.includes('\\overline')).map(q=>q.questionUid));
  const [overlineUid, dotUids] = Object.entries(current.crossSkillEquivalentUids)
    .find(([uid]) => oldNotation.has(uid));
  const historicalWorksheet = selection.worksheetSkills([current],[staged.practiceLevel],[overlineUid],()=>0);
  assert(historicalWorksheet[0].questions.every(q=>!dotUids.includes(q.questionUid)));

  const sameBase = require('../archive/calculation/data/m2-drill-expressions-same-base-product.json').skill;
  const formerProduct = require('../archive/calculation/data/m2-powers-product.json').skill.questions
    .find(q=>q.sourceOrdinal===11);
  const stagedProduct = sameBase.questions.find(q=>q.sourceOrdinal===2);
  assert.match(formulaPrompt.display(formerProduct), /x\^\{3\}\\times\s*x\^\{2\}/);
  assert.match(formulaPrompt.display(stagedProduct), /x\^\{2\}\\times\s*x\^\{3\}/);

  const standardForm = require('../archive/calculation/data/m3-drill-quadratic-formulas-complete-square-form.json').skill;
  const formerQuadratic = require('../archive/calculation/data/history/m3-quadratic-functions-standard-form.json').questions
    .find(q=>q.sourceOrdinal===391);
  const stagedQuadratic = standardForm.questions.find(q=>formulaPrompt.display(q)==='$y=x^{2}-2x$');
  assert.equal(formulaPrompt.display(formerQuadratic),'$y=x^{2}-2x+0$');
  assert.equal(formulaPrompt.display(stagedQuadratic),'$y=x^{2}-2x$');

  for(const [bank,older,matching] of [
    [sameBase,formerProduct,stagedProduct], [standardForm,formerQuadratic,stagedQuadratic]
  ]) {
    const opts={grade:bank.grade,practiceLevel:matching.practiceLevel};
    const quota=[{skillId:bank.id,count:1}];
    const seen=[older.questionUid];
    assert(bank.crossSkillEquivalentUids[older.questionUid].includes(matching.questionUid),matching.content);
    const nextPaper=selection.assemble([{...bank,questions:[matching]}],quota,seen,()=>0,opts);
    assert.equal(nextPaper.questions.length,0);
    const wrong=bank.questions.find(q=>q.questionUid!==matching.questionUid && q.practiceLevel===matching.practiceLevel);
    const nextReview=selection.variants([{...bank,questions:[wrong,matching]}],[wrong],seen,()=>0);
    assert.equal(nextReview.questions.length,0);
    assert.equal(nextReview.shortages.length,1);
  }
});

test('the recurrence notation marks the earliest repeating digit and the shortest block', () => {
  const bank = id => require('../archive/calculation/data/m2-drill-recurring-'+id+'.json').skill.questions;
  function parseMarked(text) {
    const match = text.match(/^(-?\d+)\.(\d*)\\dot\{(\d)\}(?:(\d*)\\dot\{(\d)\})?$/);
    assert(match,text);
    const [,whole,prefix,first,middle,last] = match;
    const cycle = first+(middle || '')+(last || '');
    for(let length=1;length<cycle.length;length++) {
      if(cycle.length%length===0)
        assert.notEqual(cycle,cycle.slice(0,length).repeat(cycle.length/length),text);
    }
    if(prefix) assert.notEqual(prefix.at(-1),cycle.at(-1),text);
    return {whole,prefix,cycle};
  }
  for(const q of bank('cycle')) {
    const [declared,notation] = q.answer.slice(1,-1).split(',\\quad ');
    const {whole,prefix,cycle} = parseMarked(notation);
    assert.equal(declared,cycle,q.content);
    assert.equal(formulaPrompt.display(q), '$'+whole+'.'+prefix+cycle.repeat(3)+'\\cdots$',q.content);
  }
  const decimalLengths = new Map([[9,[0,1]],[90,[1,1]],[99,[0,2]],[900,[2,1]],[990,[1,2]],[999,[0,3]]]);
  const formats = [
    ['pure-to-fraction',[9,99,999]],
    ['delayed-to-fraction',[90,900,990]],
    ['fraction-to-decimal',[...decimalLengths.keys()]]
  ];
  for(const [id,denominators] of formats) {
    const {skill} = require('../archive/calculation/data/m2-drill-recurring-'+id+'.json');
    const values = new Map(denominators.map(denominator=>[denominator,0]));
    const toDecimal = id==='fraction-to-decimal';
    for(const q of skill.questions) {
      const display = formulaPrompt.display(q).slice(1,-1);
      const result = q.answer.slice(1,-1);
      const fraction = (toDecimal ? display : result).match(/^(-?)\\dfrac\{(\d+)\}\{(\d+)\}$/);
      assert(fraction,q.content);
      const [,sign,numeratorText,denominatorText] = fraction;
      const numerator = Number(numeratorText), denominator = Number(denominatorText);
      const {whole,prefix,cycle} = parseMarked(toDecimal ? result : display);
      assert(values.has(denominator),q.content);
      let a = numerator, b = denominator;
      while(b) [a,b] = [b,a%b];
      assert.equal(a,1,q.content);
      assert.deepEqual([prefix.length,cycle.length],decimalLengths.get(denominator),q.content);
      const multiplied = Number(whole.replace('-','')+prefix+cycle);
      const subtracted = Number(whole.replace('-','')+prefix);
      assert.equal(multiplied-subtracted,numerator,q.content);
      assert.equal(whole.startsWith('-'),sign==='-',q.content);
      values.set(denominator,values.get(denominator)+1);

      if(toDecimal) {
        const remainders = [];
        let remainder = numerator%denominator;
        while(!remainders.includes(remainder)) {
          remainders.push(remainder);
          remainder = 10*remainder%denominator;
        }
        remainders.push(remainder);
        assert(q.solution.includes('$'+remainders.join('\\to')+'$'),q.solution);
        const particle = [0,1,3,6,7,8].includes(remainder%10) ? '이' : '가';
        assert(q.solution.includes('나머지 $'+remainder+'$'+particle+' 다시 나옵니다.'),q.solution);
      }
    }
    assert(Math.min(...values.values())>0,id);
    assert(Math.max(...values.values())-Math.min(...values.values())<=1,id);
    const options = {grade:skill.grade,practiceLevel:skill.questions[0].practiceLevel};
    const quota = count => [{skillId:skill.id,count}];
    assert.equal(selection.assemble([skill],quota(32),[],()=>0.3,options).questions.length,32,id);
    const firstRound = selection.assemble([skill],quota(denominators.length),[],()=>0.3,options).questions;
    assert.equal(new Set(firstRound.map(q=>q.family)).size,denominators.length,id);
  }
});

test('recurring decimals and repeated roots use middle-school notation', () => {
  const {skills} = build();
  const byId = new Map(skills.map(s=>[s.id,s.questions]));
  for (const direction of ['decimal','fraction']) for (const q of byId.get('m2-recurring-to-'+direction)) {
    assert.match(q.content+q.answer,/\\dot\{\d\}/);
    const fraction = (direction==='decimal' ? q.content : q.answer).match(/\\dfrac\{(\d+)\}\{(\d+)\}/);
    assert(fraction && Number(fraction[2])<100,q.content);
    const dividend=Number(fraction[1]), divisor=Number(fraction[2]);
    const gcd=(a,b)=>b ? gcd(b,a%b) : a;
    assert.equal(gcd(dividend,divisor),1);
    const mathLines=q.solution.split('<br>');
    const remainderNotes=mathLines.filter(line=>line.includes('나머지'));
    const cycle=q.answer.match(/\\dot\{(\d)\}(\d*)\\dot\{(\d)\}/);
    if (direction==='decimal' && cycle && cycle[2].length+2>3) {
      const seen=new Set(), trail=[];
      let remainder=dividend%divisor;
      while(!seen.has(remainder)) {
        seen.add(remainder);trail.push(remainder);remainder=(10*remainder)%divisor;
      }
      trail.push(remainder);
      assert.equal(remainderNotes.length,1);
      assert(remainderNotes[0].includes('$'+trail.join('\\to')+'$'),q.solution);
      const particle=['이','이','가','이','가','가','이','이','이','가'][remainder%10];
      assert(remainderNotes[0].includes(`반복된 나머지 $${remainder}$${particle} 다시 나옵니다.`),q.solution);
      assert(!remainderNotes[0].includes('='),q.solution);
    } else assert.equal(remainderNotes.length,0);
    assert.doesNotMatch(q.content+q.answer+mathLines.filter(line=>!remainderNotes.includes(line)).join('<br>'),/\\overline|나머지|\\div\d+\}\$/);
  }
  const repeated = byId.get('m3-quadratic-solving-factor').filter(q=>/\^\{2\}=0\$/.test(q.content));
  assert(repeated.length>0);
  for (const q of repeated) {
    assert.match(q.answer,/중근/);
    assert.equal(q.solution.split('<br>').at(-1),q.answer);
  }
  assert(byId.get('m3-radicals-simplify').some(q=>q.practiceLevel===2 && q.answer==='$11\\sqrt{2}$'));
  assert(byId.get('m3-quadratic-solving-formula').every(q=>q.solution.includes('b^{2}-4ac=')&&!q.solution.includes('D=')));
});

test('quotas exclude seen items, report shortages, and enforce paper cap', () => {
  const skills = [{id:'s', grade:'M2', questions:[{questionUid:'a',skillId:'s',grade:'M2',practiceLevel:1}, {questionUid:'b',skillId:'s',grade:'M2',practiceLevel:1}, {questionUid:'c',skillId:'s',grade:'M2',practiceLevel:2}]}];
  const options = {grade:'M2',practiceLevel:1};
  assert.deepEqual(selection.assemble(skills, [{skillId:'s',count:2}], ['a'], () => 0, options).shortages, [{skillId:'s',requested:2,available:1}]);
  assert.throws(() => selection.assemble(skills, [{skillId:'s',count:81}], [], Math.random, options));
  assert.throws(() => selection.assemble(skills, [{skillId:'s',count:1},{skillId:'s',count:1}], [], Math.random, options));
  assert.throws(() => selection.assemble(skills, [{skillId:'s',count:1}], [], Math.random, {grade:'M3',practiceLevel:1}));
  assert.throws(() => selection.assemble(skills, [{skillId:'s',count:1}], []));
});

test('100 accumulated items and 50 wrong produce 50 distinct unseen variants', () => {
  const qs = Array.from({length: 400}, (_, i) => ({questionUid:'q'+i, skillId:'s', grade:'M2', practiceLevel:1, family:String(i % 2), sourceFingerprint:'fp'+i, content:'q'+i, answer:'a'+i, solution:'s'+i}));
  const skills = [{id:'s', grade:'M2', questions:qs}];
  const accumulated = qs.slice(0, 100);
  const wrong = accumulated.slice(0, 50);
  const result = selection.variants(skills, wrong, accumulated.map(q => q.questionUid), () => 0.5);
  assert.equal(result.shortages.length, 0);
  assert.equal(result.questions.length, 50);
  assert.equal(new Set(result.questions.map(row => row.question.questionUid)).size, 50);
  for (const [i, row] of result.questions.entries()) {
    assert.equal(row.originalUid, wrong[i].questionUid);
    assert.equal(row.question.skillId, wrong[i].skillId);
    assert.notEqual(row.question.family, wrong[i].family);
    assert.ok(!accumulated.some(q => q.questionUid === row.question.questionUid));
  }
  const legacy = {...wrong[0]}; delete legacy.practiceLevel;
  assert.equal(selection.variants(skills, [legacy], accumulated.map(q => q.questionUid), () => 0).questions[0].question.practiceLevel, 1);
  assert.throws(() => selection.variants(skills, [{...legacy,practiceLevel:2}], [], () => 0));
  assert.throws(() => selection.variants(skills, [{...legacy,content:'changed'}], [], () => 0));
  const otherLevel = {...qs[1], questionUid:'different-level', practiceLevel:2, family:'other'};
  const limited = [{id:'s',grade:'M2',questions:[qs[0],otherLevel]}];
  assert.equal(selection.variants(limited, [qs[0]], [], () => 0).shortages.length, 1);
});

test('catalog checks the published shard digest and refuses altered content', async () => {
  const shard = JSON.stringify({schemaVersion:'calculation-source-v1', skill:{id:'s-0', grade:'M1', unitId:'s', questions:Array.from({length:400}, () => ({skillId:'s-0',grade:'M1',practiceLevel:1}))}});
  const digest = crypto.createHash('sha256').update(shard).digest('hex');
  const skills = Array.from({length:35}, (_, i) => ({id:'s-'+i, file:'s-'+i+'.json', grade:'M1', unitId:'s', sha256:digest, count:400, levels:{1:400,2:0,3:0,4:0,5:0}}));
  const fetcher = async url => new Response(String(url).endsWith('index.json') ? JSON.stringify({schemaVersion:'calculation-source-v1',skills}) : shard);
  const api = catalog.create('http://localhost/data/', fetcher, crypto.webcrypto);
  assert.equal((await api.skill('s-0')).questions.length, 400);
  const altered = catalog.create('http://localhost/data/', async url => new Response(String(url).endsWith('index.json') ? JSON.stringify({schemaVersion:'calculation-source-v1',skills}) : shard + ' '), crypto.webcrypto);
  await assert.rejects(altered.skill('s-0'), /내용이 목록과 다릅니다/);
});

test('multiple selected practice levels balance across the paper and respect the subset', () => {
  const skills = [{id:'s',levels:{1:10,2:10,3:10,4:10,5:10}}];
  assert.deepEqual(selection.planLevels(skills,[{skillId:'s',count:16}],[1,2,3,4,5]), {levelCounts:{1:4,2:3,3:3,4:3,5:3},shortages:[]});
  assert.deepEqual(selection.planLevels(skills,[{skillId:'s',count:7}],[5,2]), {levelCounts:{2:4,5:3},shortages:[]});
  for (const levels of [[], [1,1], [0], [6], ['1']]) assert.throws(() => selection.planLevels(skills,[{skillId:'s',count:1}],levels));
});

test('residual reassignment handles constrained skills and chains in either order', () => {
  const skills = [
    {id:'flex-a',levels:{1:1,2:1,3:0}},
    {id:'flex-b',levels:{1:0,2:1,3:1}},
    {id:'limited',levels:{1:2,2:0,3:0}}
  ];
  const quotas = [{skillId:'flex-a',count:1},{skillId:'flex-b',count:1},{skillId:'limited',count:2}];
  for (const order of [quotas, quotas.slice().reverse()]) {
    assert.deepEqual(selection.planLevels(skills,order,[1,2,3]), {levelCounts:{1:2,2:1,3:1},shortages:[]});
  }
  assert.deepEqual(selection.planLevels(skills,[{skillId:'limited',count:3}],[1,2,3]), {
    levelCounts:{1:2,2:0,3:0}, shortages:[{skillId:'limited',requested:3,available:2}]
  });
});

test('multiple-level assembly uses remaining stock, honors grade and never repeats a UID', () => {
  const questions = [1,2,3].flatMap(level => Array.from({length:4},(_,i)=>({questionUid:`q${level}-${i}`,skillId:'s',grade:'M1_PREP',practiceLevel:level})));
  const skills = [{id:'s',grade:'M1_PREP',questions}];
  const result = selection.assemble(skills,[{skillId:'s',count:6}],['q1-0','q2-0'],()=>0,{grade:'M1',practiceLevels:[1,2]});
  assert.deepEqual(result.levelCounts,{1:3,2:3});
  assert.deepEqual(result.shortages,[]);
  assert.equal(result.questions.length,6);
  assert.equal(new Set(result.questions.map(q=>q.questionUid)).size,6);
  assert(result.questions.every(q=>q.practiceLevel!==3 && !['q1-0','q2-0'].includes(q.questionUid)));
  const shortage = selection.assemble(skills,[{skillId:'s',count:8}],['q1-0','q2-0'],()=>0,{grade:'M1',practiceLevels:[1,2]});
  assert.deepEqual(shortage.shortages,[{skillId:'s',requested:8,available:6}]);
  assert.deepEqual(shortage.levelCounts,{1:3,2:3});
  assert.throws(()=>selection.assemble(skills,[{skillId:'s',count:1}],[],()=>0,{grade:'M2',practiceLevels:[1,2]}),/SKILL_GRADE_MISMATCH/);
});

test('assembly reduces repeated families and answers across selected levels', () => {
  const questions = [
    {questionUid:'a1',skillId:'s',grade:'M2',practiceLevel:1,family:'A',answer:'same'},
    {questionUid:'a2',skillId:'s',grade:'M2',practiceLevel:2,family:'A',answer:'same'},
    {questionUid:'a3',skillId:'s',grade:'M2',practiceLevel:2,family:'A',answer:'different'}
  ];
  const skill = {id:'s',grade:'M2',questions};
  const options = {grade:'M2',practiceLevels:[1,2]};
  const quota = [{skillId:'s',count:2}];
  const distinctAnswers = selection.assemble([skill],quota,[],()=>0,options);
  assert.deepEqual(distinctAnswers.questions.map(q=>q.answer),['same','different']);
  assert.deepEqual(selection.assemble([skill],quota,[],()=>0,options),distinctAnswers);

  // An eight-question paper has enough distinct families in its allocated pools;
  // selection should use those before repeating a family.
  const sample = [1,2].flatMap(level => Array.from({length:8},(_,i)=>({
    questionUid:`sample-${level}-${i}`,skillId:'s',grade:'M2',practiceLevel:level,
    family:`family-${level}-${i}`,answer:`answer-${i % 4}`
  })));
  const paper = selection.assemble([{id:'s',grade:'M2',questions:sample}],[{skillId:'s',count:8}],[],()=>0.37,options);
  assert.equal(paper.questions.length,8);
  assert.equal(new Set(paper.questions.map(q=>q.family)).size,8);
  assert.equal(new Set(paper.questions.map(q=>q.questionUid)).size,8);
});

test('linear-function papers vary inputs and include a fraction when the selected stages have room and stock', () => {
  const skillId = 'm2-linear-functions-evaluate';
  const make = (practiceLevel, inputs) => inputs.map((input, i) => ({
    questionUid:`function-${practiceLevel}-${i}`, grade:'M2', skillId, practiceLevel,
    content:`$f(x)=2x+1$일 때 $f(${input})$의 값을 구하시오.`,
    family:i < 4 ? 'same' : 'other', answer:`answer-${input}`
  }));
  const first = make(1, ['0','0','0','0','1','2','3']);
  const higher = make(5, ['0','1','2','3','-1','-2','5',String.raw`-\frac{1}{2}`]);
  const skill = {id:skillId, grade:'M2', questions:[...first, ...higher]};
  const quota = [{skillId, count:8}];
  const options = {grade:'M2', practiceLevels:[1,5]};
  const choose = (exclusions=[]) => selection.assemble([skill], quota, exclusions, () => 0, options);
  const result = choose();
  assert.deepEqual(result.levelCounts, {1:4,5:4});
  assert.equal(result.questions.filter(q => q.content.includes('$f(0)$')).length, 1);
  assert(result.questions.some(q => q.content.includes(String.raw`$f(-\frac{1}{2})$`)));
  assert.equal(new Set(result.questions.map(q => q.answer)).size, 8);
  const noFraction = choose([higher.at(-1).questionUid]);
  assert.deepEqual(noFraction.shortages, []);
  assert.equal(noFraction.questions.length, 8);
  assert(!noFraction.questions.includes(higher.at(-1)));
});

test('level filters reject ambiguous options and string levels; unused pools do not shuffle', () => {
  const questions = [
    {questionUid:'valid', skillId:'s', grade:'M2', practiceLevel:1},
    {questionUid:'bad-string', skillId:'s', grade:'M2', practiceLevel:'2'},
    ...Array.from({length:20},(_,i)=>({questionUid:`other-${i}`, skillId:'s', grade:'M2', practiceLevel:2}))
  ];
  const skills = [{id:'s',grade:'M2',questions}], quota=[{skillId:'s',count:1}];
  const paper = selection.assemble(skills,quota,[],()=>{ throw Error('unexpected shuffle'); },{grade:'M2',practiceLevels:[1,2]});
  assert.deepEqual(paper.questions.map(q=>q.questionUid),['valid']);
  assert.throws(()=>selection.assemble(skills,quota,[],Math.random,{grade:'M2',practiceLevel:1,practiceLevels:[1]}),/INVALID_GRADE_OR_LEVEL/);
  assert.throws(()=>selection.assemble(skills,quota,[],Math.random,{grade:'M2',practiceLevel:1,practiceLevels:undefined}),/INVALID_GRADE_OR_LEVEL/);
  const invalidOnly = [{id:'s',grade:'M2',questions:[questions[1]]}];
  const shortage = selection.assemble(invalidOnly,quota,[],Math.random,{grade:'M2',practiceLevels:[2]});
  assert.deepEqual(shortage.shortages,[{skillId:'s',requested:1,available:0}]);
  assert.deepEqual(shortage.levelCounts,{2:0});
});

test('short grouped radical sheets contain ascending pairs and a full stock can vary family order', () => {
  const {skill}=require('../archive/calculation/data/m3-radicals-simplify.json');
  function draw(count,seed) {
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
    return selection.assemble([skill],[{skillId:skill.id,count}],[],random,
      {grade:'M3',practiceLevels:[1,2],groupRadicals:true}).questions;
  }
  const fullOrders=new Set();
  for (const seed of [71,123,920,1543]) {
    const four=draw(4,seed).map(q=>q.answer.match(/^\$(\d+)\\sqrt\{(\d+)\}\$$/).slice(1).map(Number));
    assert.equal(new Set(four.map(row=>row[1])).size,2);
    for (const i of [0,2]) {
      assert.equal(four[i][1],four[i+1][1]);
      assert(four[i][0]<four[i+1][0]);
    }
    fullOrders.add(draw(skill.questions.length,seed).map(q=>q.questionUid).join('|'));
  }
  assert.equal(fullOrders.size,4);
});

test('historical radical and distribution exercises can start a new round after their former level is retired', () => {
  for (const id of ['m3-radicals-simplify','m2-polynomials-distribute-sum']) {
    const {skill}=require('../archive/calculation/data/'+id+'.json');
    const retiredQuestions=require('../archive/calculation/data/'+skill.history.file).questions;
    const levels=new Set(skill.questions.map(q=>q.practiceLevel));
    const former=retiredQuestions.find(q=>!levels.has(q.practiceLevel));
    assert.ok(former);
    const result=selection.variants([{...skill,retiredQuestions}],[former],[]);
    assert.deepEqual(result.shortages,[]);
    assert.equal(result.questions[0].question.skillId,id);
    assert.notEqual(result.questions[0].question.questionUid,former.questionUid);
  }
});

test('the maximum printable advanced worksheet with an example still has an unseen same-level variant', () => {
  const {skill}=require('../archive/calculation/data/m3-polynomials-formula.json');
  const count=skill.questions.filter(q=>q.practiceLevel===5).length;
  const options={grade:'M3',practiceLevels:[5]};
  const [printable]=selection.worksheetSkills([skill],[5],[],()=>0.5);
  const capacity=selection.worksheetStock(5,count);
  const draw=(n,used)=>selection.assemble([printable],[{skillId:skill.id,count:n}],used,()=>0.5,options).questions;
  const questions=draw(capacity-1,[]);
  const practiceIds=questions.map(q=>q.questionUid);
  const [example]=draw(1,practiceIds);
  const seen=[...practiceIds,example.questionUid];
  assert.equal(seen.length,count-1);
  assert.equal(new Set(seen).size,seen.length);
  const review=selection.variants([skill],[questions[0]],seen,()=>0.5);
  assert.deepEqual(review.shortages,[]);
  assert.equal(review.questions[0].question.practiceLevel,5);
  assert(!seen.includes(review.questions[0].question.questionUid));
});

test('published arithmetic drills cover inputs and outcomes appropriate to the selected level', () => {
  const questions=(id,level)=>require('../archive/calculation/data/'+id+'.json').skill.questions.filter(q=>q.practiceLevel===level);
  const elementary=questions('equations-one-side',2);
  const easyRoots=elementary.filter(q=>/^\$x=(?:0|-?1)\$$/.test(q.answer)).length;
  assert(easyRoots>0 && easyRoots<elementary.length/2);
  const introductory=questions('m2-linear-functions-evaluate',1);
  const zeroInputs=introductory.filter(q=>q.content.includes('f(0)')).length;
  assert(zeroInputs>0 && zeroInputs<introductory.length/2);
  const linear=questions('m2-linear-functions-evaluate',2).map(q=>Number(q.answer.slice(1,-1)));
  assert(linear.every(Number.isFinite));
  assert(linear.some(n=>n>0) && linear.some(n=>n<0) && linear.includes(0));
  assert(linear.filter(n=>Math.abs(n)<=1).length<linear.length/2);
  const quadratic=questions('m3-quadratic-functions-value',5);
  const distances=quadratic.map(q=>Number(q.family.split('distance-').pop()));
  assert(distances.filter(n=>n>1).length>quadratic.length/2);
  assert(quadratic.some(q=>/f\(-?\\(?:d)?frac/.test(q.content)) && quadratic.some(q=>q.content.includes('f(x)=-')));
  assert(new Set(quadratic.map(q=>q.answer)).size>quadratic.length/4);
  for (const q of questions('m2-linear-solving-substitution',5)) {
    const substitution=q.solution.split('<br>').at(-1);
    assert.doesNotMatch(substitution, /--|\+-|(?<![\d.])1\(/);
  }
  const division=questions('m3-radicals-multiply-divide',2).filter(q=>q.content.includes('\\div'));
  assert(division.some(q=>q.answer.includes('\\sqrt')) && division.some(q=>!q.answer.includes('\\sqrt')));
});

test('negative numeric fractions show the sign before the fraction throughout the active bank', () => {
  const {skills} = require('../archive/calculation/data/index.json');
  for (const {file} of skills) {
    const {skill} = require('../archive/calculation/data/'+file);
    for (const q of skill.questions) {
      for (const field of ['content','answer','solution']) {
        assert.doesNotMatch(q[field],/\\d?frac\{-\d+\}\{/,`${q.questionUid}: ${field}`);
      }
    }
  }
  const {skill} = require('../archive/calculation/data/expressions-multiply-divide.json');
  const {questions:history} = require('../archive/calculation/data/history/expressions-multiply-divide.json');
  const negative = skill.questions.filter(q=>q.practiceLevel===5 && q.content.includes('-\\dfrac{2}{3}'));
  assert(negative.some(q=>q.content.includes('\\div\\left(-\\dfrac{2}{3}\\right)')));
  for (const q of negative) {
    const oldContent=q.content.replace('\\div\\left(-\\dfrac{2}{3}\\right)','\\div-\\dfrac{2}{3}')
      .replace(/-\\dfrac\{(\d+)\}/g,'\\dfrac{-$1}');
    const old=history.find(prior=>prior.content===oldContent);
    assert(old,q.content);
    assert.equal(skill.equivalentUids[old.questionUid],q.questionUid);
  }
});

test('vertex-form solutions substitute directly, display the square without extra parentheses, and evaluate integer products', () => {
  const {skill} = require('../archive/calculation/data/m3-quadratic-functions-value.json');
  const rows = skill.questions.filter(q=>q.practiceLevel===5);
  let negativeFractions = 0, integerProducts = 0;
  for (const q of rows) {
    const [substitute,,square,...rest]=q.solution.replace(/\\(?:left|right)/g,'').split('<br>');
    const [,aTex,pTex,cTex,inputTex] = q.content.match(/f\(x\)=(-?\d*)\(x(-\d+)\)\^\{2\}(\+\d+)\$.*f\(([^)]+)\)/);
    const a = aTex==='-'?-1:Number(aTex||1), p = Number(pTex), c = Number(cTex);
    assert(substitute.includes(`(${inputTex}${pTex})^{2}`),q.solution);
    assert.doesNotMatch(square, /\(\d+\)|\(\\dfrac\{/);
    const fraction = inputTex.match(/^(-?)\\dfrac\{(\d+)\}\{(\d+)\}$/);
    if (fraction?.[1]) negativeFractions++;
    const x = fraction?Number(fraction[1]+fraction[2])/Number(fraction[3]):Number(inputTex);
    const product = a*(x+p)**2;
    if (Math.abs(a)>1 && Number.isInteger(product)) {
      integerProducts++;
      assert.equal(rest[0],`$=${product}${cTex}$`,q.solution);
      assert.equal(rest.at(-1),`$=${product+c}$`,q.solution);
    }
  }
  assert(negativeFractions>0 && integerProducts>0);
});

test('basic radical operations use non-square radicands and division still gives both types of result', () => {
  const {skill} = require('../archive/calculation/data/m3-radicals-multiply-divide.json');
  const basic = skill.questions.filter(q=>q.practiceLevel<=2);
  for (const q of basic) for (const [,radicand] of q.content.matchAll(/\\sqrt\{(\d+)\}/g)) {
    assert(!Number.isInteger(Math.sqrt(Number(radicand))),q.content);
  }
  const division = basic.filter(q=>q.content.includes('\\div'));
  assert(division.some(q=>/^\$\d+\$$/.test(q.answer)));
  assert(division.some(q=>/^\$\\sqrt/.test(q.answer)));
});

test('integer practice keeps zero operands out of level 1 and within five percent of level 2', () => {
  for (const slug of ['addition','subtraction','multiplication','division','mixed']) {
    const {skill} = require(`../archive/calculation/data/integers-${slug}.json`);
    const level2 = skill.questions.filter(q=>q.practiceLevel===2);
    for (const q of skill.questions) {
      assert.doesNotMatch(q.content,/\(0\)(?:[+-]|\\times)\(0\)/);
      if (q.practiceLevel===1) assert(!q.content.includes('(0)'),q.content);
    }
    const zeros = level2.filter(q=>q.content.includes('(0)')).length;
    assert(zeros <= 6 && zeros <= level2.length*0.05,`${slug}: ${zeros}/${level2.length}`);
    assert(level2.length>=24 && level2.some(q=>q.content.includes('(+')) && level2.some(q=>q.content.includes('(-')),slug);
  }
});

test('substitution shows a multiplication sign and groups only negative inputs', () => {
  const {skill} = require('../archive/calculation/data/m2-linear-solving-substitution.json');
  const rows = skill.questions.filter(q=>q.practiceLevel===5);
  const signs = new Set();
  for (const q of rows) {
    const [,x,y] = q.answer.match(/^\$x=(-?\d+),\\quad y=(-?\d+)\$$/).map(Number);
    const [,slopeText,constant=''] = q.solution.match(/\$y=(-?\d*)x([+-]\d+)?\$/);
    const slope = slopeText==='-'?-1:Number(slopeText||1);
    const factor = x<0?`(${x})`:String(x);
    const term = Math.abs(slope)>1?`${slope}\\times ${factor}`:slope<0?`-${factor}`:factor;
    assert.equal(q.solution.split('<br>').at(-1),`$y=${term}${constant}=${y}$`);
    assert.equal(slope*x+Number(constant),y);
    signs.add(Math.sign(x));
  }
  assert.deepEqual([...signs].sort(),[-1,0,1]);
});

test('solutions omit unnecessary parentheses around non-negative numbers and expand M3 formula L5 stock', () => {
  const checkIds = [
    'm2-linear-solving-substitution',
    'm2-polynomials-monomial',
    'm3-quadratic-solving-formula',
    'expressions-substitution',
    'expressions-like-terms',
    'm3-quadratic-functions-value',
    'm3-quadratic-functions-standard-form',
  ];
  for (const id of checkIds) {
    const {skill} = require(`../archive/calculation/data/${id}.json`);
    for (const q of skill.questions) {
      const stripped = q.solution.replace(/[fghk]\(\d+\)/g,'').replace(/\(\+\d+\)/g,'').replace(/\(\d+\s*,\s*-?\d+\)/g,'');
      assert.doesNotMatch(stripped, /(?:^|[=+\-\s\\times])\(\d+\)(?:\^\{?2\}?|[xy]|[+\-=]|$|\$)/, `${id} ${q.questionUid}: ${q.solution}`);
    }
  }
  const {skill: formula} = require('../archive/calculation/data/m3-polynomials-formula.json');
  const l5 = formula.questions.filter(q=>q.practiceLevel===5);
  assert(l5.length>=50, `expected >= 50 L5 items, got ${l5.length}`);
  assert(new Set(l5.map(q=>q.family)).size>=3, 'expected >= 3 L5 families');
});
