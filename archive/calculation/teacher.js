(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const catalog = CalculationCatalog.create('./data/');
  const status = message => { $('status').textContent = message; };
  const printOnlyNotice = '현재 화면에서 인쇄할 수 있습니다. 나중에 다시 사용하려면 보관함에 저장하세요.';
  const escapeText = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uuid = () => crypto.randomUUID();
  const today = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0,10);
  const { pageSize } = CalculationPrintLayout;
  const { isRadicalExtractionSkill } = CalculationSelection;
  const selectedQpp = () => pageSize($('qpp').value);
  const workedExamplesEnabled = () => $('worked-examples').checked;
  const session = () => { try { return JSON.parse(localStorage.getItem('APMATH_SESSION') || 'null'); } catch { return null; } };
  const owner = () => String(session()?.id || session()?.user?.id || '');
  const draftKey = () => `calculation-teacher-draft-v1:${owner()}`;
  let index, worksheetCatalog = [], classes = [], plan = null, busy = false, previewIndex = 0, previewToken = 0, readyPlan, readyQpp, displayedPaper, displayedPages=0;
  const papers = () => plan ? (plan.worksheet ? [plan.worksheet, ...plan.students] : plan.students) : [];
  const activePaper = () => papers()[previewIndex];
  const layoutFrozen = () => papers().some(paper => paper.savedPaperId || paper.done || paper.unknown);
  const layoutReady = () => !!plan && readyPlan === plan && readyQpp === plan.qpp;
  const previewReady = () => layoutReady() && displayedPaper === activePaper();
  const canIssue = () => previewReady() && plan.students.some(student => !student.done);
  const counts = new Map();
  const levels = new Set([1,2,3,4,5]);
  const selectedLevels = () => [...levels].sort((a,b)=>a-b);

  async function api(path, body, options = {}) {
    const token = session()?.session_token;
    if (!token || !owner()) { const e = Error('교사 로그인이 필요합니다.'); e.requestNotSent = true; throw e; }
    const base = (window.APMATH_API_BASE || 'https://ap-math-os-v2612.js-pdf.workers.dev/api').replace(/\/$/, '');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), options.timeout || (body ? 90000 : 30000));
    try {
      const response = await fetch(base + path, { method: body ? 'POST' : 'GET', headers: { Authorization: `Bearer ${token}`, ...(body ? {'Content-Type':'application/json'} : {}), ...(options.headers || {}) }, ...(body ? {body:JSON.stringify(body)} : {}), signal:controller.signal });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false) { const e = Error(data.error || `요청 실패 (${response.status})`); e.status=response.status; e.data=data; throw e; }
      return data;
    } finally { clearTimeout(timer); }
  }
  function persist() {
    try { sessionStorage.setItem(draftKey(), JSON.stringify(plan)); }
    catch { throw Error('이 브라우저에 작업을 보관할 수 없어 출제를 진행하지 않았습니다.'); }
  }
  function restore() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(draftKey()) || 'null');
      if (saved?.owner === owner() && Array.isArray(saved.students)) {
        plan=saved;
        plan.qpp=pageSize(plan.qpp);
        plan.workedExamplesEnabled=plan.workedExamplesEnabled===true || plan.students.some(s=>Array.isArray(s.workedExamples)&&s.workedExamples.length>0);
      }
    } catch { /* no usable draft */ }
  }
  function lock(on) {
    busy=on;
    for (const el of document.querySelectorAll('#grade,#title,#worked-examples,#group-radicals,#skills input,#skills button,#levels button,#all-levels')) el.disabled = on || !!plan || el.dataset.unavailable==='true';
    for (const el of $('classes').querySelectorAll('input')) el.disabled=on || !!plan?.students.length;
    $('qpp').disabled=on || layoutFrozen();
    $('individual').open=!!plan?.students.length || (!!plan && $('individual').open);
    $('date').disabled=on || !!plan?.students.length;
    $('preview-student').disabled=on;
    $('individual').hidden=!plan;
    $('paper-actions').hidden=!plan;
    $('prepare-students').hidden=!plan?.worksheet || !!plan.students.length;
    $('prepare').hidden=!!plan; $('preview').hidden=!plan; $('assign').hidden=!plan?.students.length; $('reset').hidden=!plan;
    $('preview').disabled=on || !plan;
    $('reset').disabled=on || !plan || papers().some(s=>s.unknown);
    updateCount();
  }
  function showPlans() {
    $('plans').replaceChildren();
    $('preview-picker').hidden=papers().length<2; $('preview-placeholder').hidden=!!plan;
    if (!plan) { $('preview-student').replaceChildren(); return; }
    $('preview-student').innerHTML=papers().map((s,i)=>`<option value="${i}"${i===previewIndex?' selected':''}>${s===plan.worksheet?'공통 학습지':escapeText(s.className)+' · '+escapeText(s.name)}</option>`).join('');
    for (const student of plan.students) {
      const row=document.createElement('p');
      const exampleText=student.workedExamples?.length?` · 예제 ${student.workedExamples.length}개`:'';
      row.textContent=`${student.className} · ${student.name}: ${student.questions.length}문항${exampleText} · ${student.done ? (student.pdfFailed ? '출제됨 · PDF 준비 실패' : '출제 완료') : student.unknown ? '결과 확인 필요 · 같은 요청으로 다시 시도' : student.error || '출제 전'}`;
      $('plans').append(row);
    }
  }
  function renderSkills() {
    const grade=$('grade').value, selected=selectedLevels();
    const rows=worksheetCatalog.filter(x=>(x.grade===grade || (grade==='M1' && x.grade==='M1_PREP')) &&
      (x.worksheetSelection!==false || (plan && counts.get(x.id)>0))), units=new Map();
    const open=new Set([...$('skills').querySelectorAll('details[open]')].map(el=>el.dataset.unit));
    for (const s of rows) { const key=s.grade+':'+s.unitId; const label=/^중[123]/.test(s.unitTitle)?s.unitTitle:`${s.grade==='M1_PREP'?'중1 선수 학습':'중'+grade.slice(1)} · ${s.unitTitle}`; if (!units.has(key)) units.set(key,{title:label,rows:[]}); units.get(key).rows.push(s); }
    $('skills').innerHTML=[...units.entries()].map(([key,u],i)=>`<details class="unit" data-unit="${escapeText(key)}" ${open.has(key)||u.rows.some(s=>counts.get(s.id)>0)||(!open.size && i===0)?'open':''}><summary>${escapeText(u.title)}</summary>${u.rows.map(s=>{const available=selected.reduce((sum,level)=>sum+Number(s.levels?.[level]||0),0), count=counts.get(s.id)||0;return `<div class="skill"><div class="skill-name">${escapeText(s.title)}<small data-stock="${escapeText(s.id)}" data-available="${available}" class="${count>available?'short':''}">${available}문항 가능${count>available?` · ${count}문항 요청`:''}</small></div><div class="counter"><button type="button" data-adjust="-1" data-key="${escapeText(s.id)}" aria-label="${escapeText(s.title)} 한 문항 빼기">−</button><input type="number" min="0" max="48" step="1" value="${count}" data-skill="${escapeText(s.id)}" aria-label="${escapeText(s.title)} 문항 수"><button type="button" data-adjust="1" data-key="${escapeText(s.id)}" aria-label="${escapeText(s.title)} 한 문항 더하기">+</button></div></div>`;}).join('')}</details>`).join('') || '이 학년에서 선택할 기능이 없습니다.';
    updateCount();
  }
  function updateCount() {
    const quotas=[...counts].filter(([,n])=>n>0).map(([skillId,count])=>({skillId,count}));
    $('radical-group-option').hidden=$('grade').value!=='M3' || !quotas.some(row=>isRadicalExtractionSkill(row.skillId));
    const n=quotas.reduce((sum,q)=>sum+q.count,0), selected=selectedLevels(), qpp=selectedQpp(), examplesOn=workedExamplesEnabled();
    for (const stock of $('skills').querySelectorAll('[data-stock]')) {
      const row=worksheetCatalog.find(s=>s.id===stock.dataset.stock);
      const rawRow=index?.skills?.find(s=>s.id===stock.dataset.stock);
      const available=Number(stock.dataset.available), count=counts.get(stock.dataset.stock)||0, requested=count+(examplesOn&&count>0?1:0);
      const rawAvailable=rawRow?selected.reduce((sum,level)=>sum+Number(rawRow.levels?.[level]||0),0):available;
      const reviewRemaining=Math.max(0,rawAvailable-requested);
      const reviewNote=count>0&&requested<=available?` · 복습 ${reviewRemaining}문항 남음`:'';
      stock.textContent=`${available}문항 가능${count>available?` · ${count}문항 요청`:''}${examplesOn&&count>0?` · 예제 포함 ${requested}개 필요`:''}${reviewNote}`;
      stock.classList.toggle('short',requested>available);
    }
    const students=plan?.students.length || selectedStudents().length;
    $('count').textContent=String(plan?activePaper()?.questions.length||0:n);
    $('student-count').textContent=`${students}명 선택`; $('summary-students').textContent=plan?.students.length ? `학생별 학습지 ${students}개 · 중${plan.grade.slice(1)}` : `중${$('grade').value.slice(1)} 공통 학습지`;
    let message=''; let breakdown={};
    if (!index || !CalculationSelection.planLevels) message='문항 목록을 확인하고 있습니다.';
    else if (!selected.length) message='계산 단계를 한 개 이상 선택하세요.';
    else if (!n) message='유형별 문항 수를 입력하세요.';
    else if (n>48 || [...counts.values()].some(q=>!Number.isInteger(q)||q<0)) message='연습 문항 수는 1~48개로 선택해 주세요.';
    else if (examplesOn && quotas.some(q=>{
      const row=worksheetCatalog.find(s=>s.id===q.skillId);
      const available=selected.reduce((sum,level)=>sum+Number(row?.levels?.[level]||0),0);
      return available<q.count+1;
    })) message='연습 문항과 별도 예제를 만들 재고가 부족합니다. 해당 유형 문항 수를 줄이거나 예제 풀이를 끄세요.';
    else if (!$('title').value.trim()) message='학습지 제목을 입력하세요.';
    if (index && CalculationSelection.planLevels && selected.length && n>0 && n<=48) {
      try { const result=CalculationSelection.planLevels(worksheetCatalog,quotas,selected); breakdown=result.levelCounts; if(result.shortages.length)message='부족한 유형의 문항 수를 조정하세요.'; } catch { message='문항 수를 확인해 주세요.'; }
    }
    if (plan && activePaper()) { breakdown={}; for(const q of activePaper().questions) breakdown[q.practiceLevel]=(breakdown[q.practiceLevel]||0)+1; message=''; }
    $('level-summary').innerHTML=selected.map(level=>`<span>${level}단계 ${breakdown[level]||0}문항</span>`).join('');
    $('blocker').textContent=message;
    $('prepare').disabled=busy || !!plan || !!message;
    $('assign').disabled=busy || !canIssue();
    $('prepare-students').disabled=busy || !students || !!plan?.students.length;
    for (const mode of ['exam','ans','sol']) $('print-'+mode).disabled=busy || !previewReady();
    $('save-paper').disabled=busy || !previewReady();
    $('save-paper').textContent=activePaper()?.savedPaperId ? '보관함에서 배포/복사' : '보관함에 저장 · 배포/복사';
    const paper=activePaper();
    const examples=paper ? (paper.workedExamples?.length || 0) : examplesOn ? quotas.length : 0;
    $('summary-print').textContent=[
      `한 쪽 ${qpp}칸`,
      `연습 ${paper ? paper.questions.length : n}문항`,
      examples ? `예제 ${examples}개` : '',
      previewReady() ? `전체 ${displayedPages}쪽` : '',
    ].filter(Boolean).join(' · ');
    $('mobile-summary').textContent=`학습지 ${$('count').textContent}문항`;
    $('mobile-hint').textContent=message || $('summary-print').textContent;
    $('mobile-primary').textContent=plan?'문제지 인쇄':'학습지 만들기';
    $('mobile-primary').disabled=busy || (plan ? !previewReady() : !!message);
  }
  function renderClasses() {
    $('classes').innerHTML=classes.length ? classes.map(c=>`<div class="class"><label><input type="checkbox" data-class="${escapeText(c.id)}"> ${escapeText(c.name)}</label><div class="students" data-roster="${escapeText(c.id)}"></div></div>`).join('') : '선택할 반이 없습니다.';
    if (plan) for (const c of classes) {
      const students=plan.students.filter(s=>s.classId===c.id);
      if (!students.length) continue;
      const classBox=document.querySelector(`[data-class="${CSS.escape(c.id)}"]`);
      classBox.checked=true;
      document.querySelector(`[data-roster="${CSS.escape(c.id)}"]`).innerHTML=students.map(s=>`<label><input type="checkbox" checked disabled> ${escapeText(s.name)}</label>`).join('');
    }
  }
  async function classChanged(el) {
    const row=classes.find(c=>c.id===el.dataset.class), target=document.querySelector(`[data-roster="${CSS.escape(row.id)}"]`);
    if (!el.checked) { target.replaceChildren(); updateCount(); return; }
    if (!row.grade) { el.checked=false; target.textContent='반의 학년을 확인할 수 없습니다.'; return; }
    const others=[...document.querySelectorAll('[data-class]:checked')].filter(x=>x!==el).map(x=>classes.find(c=>c.id===x.dataset.class)?.grade);
    if (others.some(g=>g!==row.grade)) {el.checked=false;target.textContent='같은 학년의 반을 선택해 주세요.';return;}
    if ($('grade').value!==row.grade) { el.checked=false; target.textContent='학습지와 같은 학년의 반을 선택하세요.'; return; }
    target.textContent='학생을 불러오는 중…';
    try {
      const data=await api(`/class-exam-assignments/roster?class_id=${encodeURIComponent(row.id)}`);
      if (!el.checked) return;
      if (!Array.isArray(data.students)) throw Error('학생 명단 형식을 확인하지 못했습니다.');
      row.students=data.students.filter(s=>s.id).map(s=>({id:String(s.id),name:String(s.name || '이름 없음')}));
      target.innerHTML=row.students.length ? row.students.map(s=>`<label><input type="checkbox" data-student="${escapeText(s.id)}" data-parent="${escapeText(row.id)}" checked> ${escapeText(s.name)}</label>`).join('') : '학생이 없습니다.';
      updateCount();
    } catch(e) { el.checked=false; target.textContent=`명단을 불러오지 못했습니다: ${e.message}`; updateCount(); }
  }
  function selectedStudents() {
    return [...document.querySelectorAll('[data-student]:checked')].map(el=>{const c=classes.find(x=>x.id===el.dataset.parent), s=c.students.find(x=>x.id===el.dataset.student);return {id:s.id,name:s.name,classId:c.id,className:c.name};});
  }
  function questionUid(question) { return String(question?.questionUid || ''); }
  function formulaKey(question) {
    const display=CalculationFormulaPrompt?.display?CalculationFormulaPrompt.display(question):(question?.content||question?.question||'');
    return String(display).replace(/<br\s*\/?>/gi,'').replace(/\$/g,'').replace(/\s+/g,'').trim();
  }
  function precheckWorkedExampleStock(skills,quotas,grade,practiceLevels) {
    for (const quota of quotas) {
      const skill=skills.find(row=>row.id===quota.skillId);
      const candidates=(skill?.questions||[]).filter(q=>q.grade===skill.grade&&practiceLevels.includes(q.practiceLevel));
      const formulaCount=new Set(candidates.map(formulaKey).filter(Boolean)).size;
      if (formulaCount<quota.count+1) throw Error(`${skill?.title||quota.skillId}: 연습 문항 ${quota.count}개와 별도 예제를 함께 만들 재고가 부족합니다. 유형별 문항 수를 줄이거나 예제 풀이를 끄세요.`);
    }
  }
  function selectWorkedExamples(skills,quotas,excludedUids,practiceQuestions,grade,practiceLevels) {
    const unavailable=new Set([...(excludedUids||[]),...practiceQuestions.map(questionUid)]);
    const usedFormulas=new Set(practiceQuestions.map(formulaKey).filter(Boolean));
    const examples=[];
    for (const quota of quotas) {
      const source=skills.find(row=>row.id===quota.skillId);
      const eligible=(source?.questions||[]).filter(q=>questionUid(q)&&!unavailable.has(questionUid(q))&&!usedFormulas.has(formulaKey(q)));
      const skill={...source,questions:eligible};
      // Model the most advanced step actually present on this worksheet.
      const target=Math.max(...practiceQuestions.filter(q=>q.skillId===quota.skillId).map(q=>q.practiceLevel));
      const availableLevels=practiceLevels.filter(level=>eligible.some(q=>q.practiceLevel===level)).sort((a,b)=>Math.abs(a-target)-Math.abs(b-target) || b-a);
      if (!availableLevels.length) throw Error(`${source.title}: 연습과 겹치지 않는 예제가 부족합니다.`);
      const result=CalculationSelection.assemble([skill],[{skillId:quota.skillId,count:1}], [...unavailable],Math.random,{grade,practiceLevel:availableLevels[0]});
      if(result.shortages.length||result.questions.length!==1) throw Error(`${source?.title||quota.skillId}: 연습과 겹치지 않는 예제 풀이를 고를 수 없습니다. 문항 수를 줄이거나 예제 풀이를 끄세요.`);
      const example=result.questions[0],key=formulaKey(example),uid=questionUid(example);
      if(!key||usedFormulas.has(key)||unavailable.has(uid)) throw Error(`${source?.title||quota.skillId}: 연습과 겹치지 않는 예제 풀이를 고를 수 없습니다. 문항 수를 줄이거나 예제 풀이를 끄세요.`);
      examples.push(example);unavailable.add(uid);usedFormulas.add(key);
    }
    return examples;
  }
  async function prepare(individual=false) {
    const quotas=[...counts].map(([skillId,count])=>({skillId,count:Number(count)})).filter(x=>x.count!==0);
    const students=individual ? selectedStudents() : [], total=quotas.reduce((a,q)=>a+q.count,0);
    if (!quotas.length || quotas.some(q=>!Number.isInteger(q.count)||q.count<0) || total<1 || total>48) throw Error('연습 문항 수는 1~48개로 선택해 주세요.');
    if (individual && (!plan?.worksheet || plan.students.length || !students.length)) throw Error('학생별 학습지를 받을 학생을 선택해 주세요.');
    const grade=$('grade').value, practiceLevels=selectedLevels(),qpp=selectedQpp(),includeWorkedExamples=workedExamplesEnabled();
    const groupRadicals=$('group-radicals').checked && quotas.some(row=>isRadicalExtractionSkill(row.skillId));
    if (students.some(s=>classes.find(c=>c.id===s.classId)?.grade!==grade)) throw Error('선택한 반의 학년과 문제지 학년을 맞춰 주세요.');
    if (!practiceLevels.length) throw Error('계산 단계를 선택해 주세요.');
    if (!$('title').value.trim()) throw Error('학습지 제목을 입력하세요.');
    if (individual && !$('date').value) throw Error('학생별 배포일을 입력하세요.');
    status(individual?'학생별 출제 이력을 확인하고 있습니다.':'학습지를 만들고 있습니다.');
    const skills=await Promise.all(quotas.map(q=>catalog.skill(q.skillId)));
    if (!individual) {
      const printable=CalculationSelection.worksheetSkills(skills,practiceLevels);
      if (includeWorkedExamples) precheckWorkedExampleStock(printable,quotas,grade,practiceLevels);
      const result=CalculationSelection.assemble(printable,quotas,[],Math.random,{grade,practiceLevels,groupRadicals});
      if (result.shortages.length) throw Error('선택한 유형의 문항이 부족합니다.');
      const worksheet={questions:result.questions,saveBatchId:uuid()};
      if (includeWorkedExamples) worksheet.workedExamples=selectWorkedExamples(printable,quotas,[],result.questions,grade,practiceLevels);
      plan={owner:owner(),title:$('title').value.trim(),date:$('date').value,grade,practiceLevels,quotas,indexVersion:index.indexVersion,sourceFiles:skills.map(s=>s.sourceFile),qpp,workedExamplesEnabled:includeWorkedExamples,groupRadicals,worksheet,students:[]};
      previewIndex=0;
      showPlans();
      await preview(0);
      try { persist(); } catch { status(printOnlyNotice); }
      return;
    }
    claimWorksheet();
    const used=new Set(), signatures=new Set(), results=[];
    const signature=questions=>{
      const ids=questions.map(questionUid);
      return (groupRadicals?ids:ids.sort()).join('|');
    };
    const printedCommon = plan.worksheet?.printed
      ? [...plan.worksheet.questions.map(questionUid), ...(plan.worksheet.workedExamples || []).map(questionUid)].filter(Boolean)
      : [];
    for (const student of students) {
      const history=await api('/class-exam-assignments/question-history',{student_ids:[student.id],history_mode:'all',history_scope:'calculation-practice-v1'});
      if (history.history_scope !== 'calculation-practice-v1' || !Array.isArray(history.union_question_uids) || !history.coverage || history.coverage.unresolved !== 0) throw Error(`${student.name} 학생의 출제 이력을 확인할 수 없습니다. 잠시 후 다시 시도해 주세요.`);
      const options={grade,practiceLevels,groupRadicals};
      const excludedCommonAndHistory=[...history.union_question_uids, ...printedCommon];
      const printable=CalculationSelection.worksheetSkills(skills,practiceLevels,excludedCommonAndHistory);
      if (includeWorkedExamples) precheckWorkedExampleStock(printable,quotas,grade,practiceLevels);
      let result=CalculationSelection.assemble(printable,quotas,[...used],Math.random,options);
      const levelCounts=result=>practiceLevels.map(level=>Number(result.levelCounts?.[level]||0));
      const score=result=>levelCounts(result).reduce((sum,n)=>sum+n*n,0);
      const spread=result=>{const v=levelCounts(result);return Math.max(...v)-Math.min(...v);};
      if (result.shortages.length || spread(result)>=2) {
        // Other students may share some questions when the pool is small. A student's own
        // history and duplicates within that student's paper remain excluded.
        let shared=CalculationSelection.assemble(printable,quotas,[],Math.random,options);
        if (!shared.shortages.length && (result.shortages.length || score(shared)<score(result))) result=shared;
        if (!result.shortages.length && result===shared) {
          for (let attempt=0; attempt<12 && signatures.has(signature(result.questions)); attempt++) {
            shared=CalculationSelection.assemble(printable,quotas,[],Math.random,options);
            if (!shared.shortages.length && score(shared)<=score(result)) result=shared;
          }
        }
      }
      if (result.shortages.length) throw Error(`${student.name}: ${result.shortages.map(s=>`${skills.find(x=>x.id===s.skillId)?.title || s.skillId} ${s.available}/${s.requested}개`).join(', ')}. 문항 수를 줄여 주세요.`);
      const workedExamples=includeWorkedExamples?selectWorkedExamples(printable,quotas,[],result.questions,grade,practiceLevels):undefined;
      result.questions.forEach(q=>used.add(q.questionUid));
      signatures.add(signature(result.questions));
      results.push({...student,questions:result.questions,...(workedExamples?{workedExamples}:{}),saveBatchId:uuid(),assignmentBatchId:uuid(),savedPaperId:'',done:false,unknown:false,error:''});
    }
    plan.date=$('date').value;
    plan.students=results;
    try { persist(); } catch(e) { plan.students=[]; throw e; }
    readyPlan=null; previewIndex=1; showPlans(); await preview(previewIndex);
  }
  async function paperUrl(activePlan, student, mode='exam', preview=false) {
    const questionUids=student.questions.map(q=>q.questionUid);
    const meta={title:activePlan.title,questionUids,qpp:activePlan.qpp??8};
    if(activePlan.workedExamplesEnabled)meta.workedExamples=student.workedExamples||[];
    const envelope=await Archive2Output.publishOutputEnvelope({sourceKind:'calculation-practice-v1',sourceId:student.saveBatchId,mode,questionCount:questionUids.length,questionUids,meta,questions:student.questions});
    return Archive2Output.outputEnvelopeUrl('calculation-print.html',location.href,envelope,{preview});
  }
  async function loadPreview(frame, url) {
    let timeout;
    try {
      return await Promise.race([
        new Promise((resolve, reject) => {
          frame.onload=async () => {
            try {
              const child=frame.contentWindow;
              if (child?.location.href!==url.href) return;
              await child.__AP_CALCULATION_PRINT_READY__;
              if (!child.__AP_OUTPUT_RENDER_READY__) throw Error(child.__AP_OUTPUT_RENDER_ERROR__ || '문제지 미리보기를 확인할 수 없습니다.');
              resolve(child.document.querySelectorAll('#paper .page').length);
            } catch (error) { reject(error); }
          };
          frame.src=url.href;
        }),
        new Promise((_, reject) => { timeout=setTimeout(()=>reject(Error('미리보기 준비 시간이 초과되었습니다.')), 45000); })
      ]);
    } finally { clearTimeout(timeout); }
  }
  async function preview(i=0,notice='') {
    if (!plan || !papers()[i]) return;
    const activePlan=plan, token=++previewToken;
    const qpp=plan.qpp;
    const current=()=>token===previewToken && plan===activePlan && qpp===plan.qpp;
    displayedPaper=null;
    previewIndex=i; $('preview-student').value=String(i); updateCount();
    const student=papers()[i], frame=$('preview-frame');
    const name=student===plan.worksheet ? '공통 학습지' : student.name+' 학생 학습지';
    status(`${name} 미리보기를 준비하고 있습니다.`);
    try {
      if (!layoutReady() && activePlan.students.length) {
        const check=document.createElement('iframe');
        check.className='print-layout-check';
        check.tabIndex=-1;
        check.setAttribute('aria-hidden','true');
        document.body.appendChild(check);
        try {
          for (const pending of papers().filter(s=>!s.done && s!==student)) {
            if (!current()) return;
            const pendingName=pending===activePlan.worksheet?'공통 학습지':pending.name;
            status(`${pendingName} 인쇄 배치를 확인하고 있습니다.`);
            try { await loadPreview(check, await paperUrl(activePlan, pending,'exam',true)); }
            catch (error) { throw Error(`${pendingName}: ${error.message}`); }
          }
        } finally { check.remove(); }
      }
      const url=await paperUrl(activePlan, student,'exam',true);
      if (!current()) return;
      frame.hidden=false;
      const pages=await loadPreview(frame, url);
      if (!current()) return;
      displayedPages=pages;
      readyPlan=activePlan; readyQpp=qpp; displayedPaper=student;
      status(notice || `${name} 인쇄 준비가 되었습니다.`);
    } catch(e) {
      if (current()) {
        readyPlan=null;
        status(`미리보기를 열지 못했습니다: ${e.message}`);
      }
    }
    finally { if (current()) updateCount(); }
  }
  function claimWorksheet() {
    if (!owner() || (plan.owner && plan.owner!==owner())) throw Error('학습지를 사용할 교사 계정으로 로그인해 주세요.');
    if (!plan.owner && plan.worksheet && !plan.students.length) plan.owner=owner();
  }
  function paperMeta(paper) {
    const meta={sourceKind:'calculation-practice-v1',title:plan.title,qpp:pageSize(plan.qpp),questionUids:paper.questions.map(questionUid),indexVersion:plan.indexVersion};
    if (plan.workedExamplesEnabled) meta.workedExamples=paper.workedExamples || [];
    return meta;
  }
  async function savePaper(paper,meta) {
    if (paper.savedPaperId) return;
    claimWorksheet();
    paper.unknown=true;
    try {
      persist();
    } catch (error) { paper.unknown=false; throw error; }
    try {
      const saved=await api('/archive-saved-papers',{
        schema_version:'archive-saved-paper-v1', save_batch_id:paper.saveBatchId, index_version:plan.indexVersion,
        selection_filters:{grade:`중${(plan.grade || 'M1').slice(1)}`,primaryPaths:[],sourceFiles:plan.sourceFiles,...(Array.isArray(plan.practiceLevels)?{practiceLevels:plan.practiceLevels}:Number.isInteger(plan.practiceLevel)?{practiceLevel:plan.practiceLevel}:{})},
        papers:[{part_index:0,questions:paper.questions,meta}]
      });
      if (saved.saved!==true || saved.papers?.length!==1 || !saved.papers[0].id) throw Error('저장 결과를 확인하지 못했습니다. 같은 요청으로 다시 시도해 주세요.');
      paper.savedPaperId=String(saved.papers[0].id); paper.unknown=false; persist();
    } catch(error) {
      if (error.requestNotSent || (error.status>=400 && error.status<500)) { paper.unknown=false; persist(); }
      throw error;
    }
  }
  async function openLibrary() {
    const paper=activePaper();
    if (!paper || !previewReady()) return;
    status('학습지를 보관함에서 열고 있습니다.');
    await savePaper(paper,paperMeta(paper));
    const url=new URL('../workspace.html',location.href);
    url.searchParams.set('view','saved'); url.searchParams.set('paper_id',paper.savedPaperId);
    location.assign(url.href);
  }
  async function printPaper(mode) {
    if (!previewReady() || !activePaper()) return;
    if (activePaper() === plan.worksheet && !plan.worksheet.printed) {
      plan.worksheet.printed = true;
      try { persist(); } catch {}
    }
    if (mode==='exam') {
      $('preview-frame').contentWindow.print();
      return;
    }
    const popup=window.open('about:blank','_blank');
    if (!popup) throw Error('인쇄 창을 열 수 없습니다. 팝업을 허용한 뒤 다시 눌러 주세요.');
    try {
      popup.location.replace((await paperUrl(plan,activePaper(),mode)).href);
    } catch(error) { popup.close(); throw error; }
  }
  async function issue() {
    if (!plan || plan.owner!==owner()) throw Error('현재 교사 계정의 작업을 확인할 수 없습니다.');
    if (!canIssue()) throw Error('미리보기에서 문제지 배치를 확인해 주세요.');
    for (const s of plan.students) {
      if (s.done) continue;
      const meta=paperMeta(s);
      try {
        status(`${s.name}: 문제지를 저장하고 있습니다.`);
        s.error='';
        await savePaper(s,meta);
        status(`${s.name}: 학생에게 출제하고 있습니다.`); s.unknown=true; persist();
        let issued;
        try {
          issued=await api('/class-exam-assignments',{contract_version:'archive2-v1',saved_paper_id:s.savedPaperId,assignment_batch_id:s.assignmentBatchId,class_id:s.classId,student_ids:[s.id],exam_date:plan.date},{headers:{'X-Archive2-Contract':'archive2-v1'},timeout:150000});
        } catch(e) {
          const assignment=e.data?.assignment;
          const uids=e.data?.question_uids;
          const sameQuestions=!Array.isArray(uids) || (uids.length===meta.questionUids.length && uids.every((uid,i)=>uid===meta.questionUids[i]));
          if (e.status!==502 || e.data?.saved!==true || typeof assignment?.id!=='string' || !assignment.id.trim() || !assignment.pdf_status || assignment.pdf_status==='ready' || !sameQuestions) throw e;
          issued={assignment};
        }
        if (!issued.assignment?.id) throw Error('출제 결과를 확인하지 못했습니다.');
        s.done=true; s.pdfFailed=Boolean(issued.assignment.pdf_status && issued.assignment.pdf_status!=='ready'); s.unknown=false; s.error=''; persist(); showPlans();
      } catch(e) {
        if (e.requestNotSent || (e.status>=400 && e.status<500)) s.unknown=false;
        s.error=`${s.savedPaperId?'출제':'저장'} 실패: ${e.message}`;
        try { persist(); } catch { /* prior frozen request remains */ }
        showPlans(); throw Error(`${s.name}: ${s.error}${s.unknown?' 결과가 불확실하므로 같은 요청으로 다시 확인하세요.':''}`);
      }
    }
    status(plan.students.some(s=>s.pdfFailed) ? '출제했습니다. PDF 준비에 실패한 학생을 확인해 주세요.' : '선택한 학생에게 출제했습니다.');
  }
  async function run(fn) { if(busy)return; lock(true); try { await fn(); } catch(e) {status(e.message || '작업을 완료하지 못했습니다.');} finally {lock(false); showPlans();} }
  function paintLevels(){ for(const button of $('levels').querySelectorAll('[data-level]'))button.setAttribute('aria-pressed',String(levels.has(Number(button.dataset.level)))); $('all-levels').textContent=levels.size===5?'전체 해제':'전체 선택'; }
  $('grade').addEventListener('change',()=>{counts.clear();renderSkills();});
  $('qpp').addEventListener('change',()=>{
    if (!plan) { updateCount(); return; }
    const previous=plan.qpp;
    if (busy || layoutFrozen()) { $('qpp').value=String(previous); return; }
    plan.qpp=selectedQpp();
    let notice='';
    try { persist(); }
    catch (error) {
      if (plan.students.length) {
        plan.qpp=previous;
        $('qpp').value=String(previous);
        status(error.message);
        return;
      }
      notice=printOnlyNotice;
    }
    readyPlan=null;
    return preview(previewIndex,notice);
  });
  $('worked-examples').addEventListener('change',updateCount);
  $('levels').addEventListener('click',e=>{const button=e.target.closest('[data-level]');if(!button || busy || plan)return;const n=Number(button.dataset.level);if(levels.has(n))levels.delete(n);else levels.add(n);paintLevels();renderSkills();});
  $('all-levels').addEventListener('click',()=>{if(levels.size===5)levels.clear();else [1,2,3,4,5].forEach(n=>levels.add(n));paintLevels();renderSkills();});
  $('skills').addEventListener('input',e=>{if(e.target.matches('[data-skill]')){counts.set(e.target.dataset.skill,Number(e.target.value));updateCount();}});
  $('skills').addEventListener('click',e=>{const button=e.target.closest('[data-adjust]');if(!button || busy || plan)return;const id=button.dataset.key;counts.set(id,Math.max(0,Math.min(48,(counts.get(id)||0)+Number(button.dataset.adjust))));renderSkills();});
  $('classes').addEventListener('change',e=>{if(e.target.matches('[data-class]'))classChanged(e.target);else updateCount();});
  $('title').addEventListener('input',updateCount); $('date').addEventListener('change',updateCount);
  $('preview-student').addEventListener('change',e=>preview(Number(e.target.value)));
  $('mobile-primary').addEventListener('click',()=>run(plan?()=>printPaper('exam'):prepare));
  for (const mode of ['exam','ans','sol']) $('print-'+mode).addEventListener('click',()=>run(()=>printPaper(mode)));
  $('save-paper').addEventListener('click',()=>run(openLibrary));
  $('prepare-students').addEventListener('click',()=>run(()=>prepare(true)));
  $('prepare').addEventListener('click',()=>run(prepare)); $('preview').addEventListener('click',()=>preview(previewIndex)); $('assign').addEventListener('click',()=>run(issue));
  $('reset').addEventListener('click',()=>{if(papers().some(s=>s.unknown))return; try{sessionStorage.removeItem(draftKey());}catch{} plan=null;for(const row of worksheetCatalog)if(row.worksheetSelection===false)counts.delete(row.id);renderSkills();previewToken++;previewIndex=0;$('preview-frame').hidden=true;renderClasses();showPlans();lock(false);status('새 문제지를 만들 수 있습니다.');});
  $('date').value=today();
  (async()=>{
    try {
      index=await catalog.index();
      worksheetCatalog=index.skills.map(row=>({...row, levels:Object.fromEntries(
        Object.entries(row.levels).map(([level,count])=>[level,CalculationSelection.worksheetStock(Number(level),count)])
      )}));
      restore();
      if (plan) {
        $('title').value=plan.title;
        $('date').value=plan.students.length ? plan.date : today();
        $('grade').value=plan.grade || 'M1';
        $('qpp').value=String(pageSize(plan.qpp));
        $('worked-examples').checked=plan.workedExamplesEnabled===true;
        $('group-radicals').checked=plan.groupRadicals===true;
        levels.clear();
        for (const n of plan.practiceLevels || [plan.practiceLevel || 1]) levels.add(n);
        for (const q of plan.quotas || []) counts.set(q.skillId,q.count);
      }
      paintLevels();
      renderSkills();
      lock(false);
      showPlans();
      status(plan?'이전 작업을 이어서 확인하세요.':'학년과 유형별 문항 수를 선택하세요.');
      if (plan) await preview(previewIndex);
    } catch (e) {
      status(`문항 목록을 불러오지 못했습니다: ${e.message}`);
      $('prepare').disabled=true;
    }
  })();
  $('roster').addEventListener('toggle',async()=>{
    if (!$('roster').open || classes.length || $('classes').dataset.loading) return;
    $('classes').dataset.loading='1';
    $('classes').textContent='반 목록을 불러오고 있습니다.';
    try {
      const data=await api('/qr-classes');
      if (!Array.isArray(data.classes) && !Array.isArray(data.data)) throw Error('반 목록 형식을 확인하지 못했습니다.');
      classes=(data.classes || data.data).filter(x=>x.id).map(x=>{
        const name=String(x.name||x.class_name||'이름 없는 반');
        const raw=String(x.grade||x.grade_label||x.class_grade||'').replace(/\s/g,'');
        const match=raw ? raw.match(/^중([123])$/) : name.match(/중([123])/);
        return {id:String(x.id),name,grade:match?'M'+match[1]:''};
      });
      renderClasses();
      lock(busy);
    } catch (e) {
      $('classes').textContent=`반 목록을 불러오지 못했습니다: ${e.message}`;
    } finally { delete $('classes').dataset.loading; }
  });
})();
