(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const catalog = CalculationCatalog.create('./data/');
  const status = message => { $('status').textContent = message; };
  const escapeText = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uuid = () => crypto.randomUUID();
  const today = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0,10);
  const { pageSize } = CalculationPrintLayout;
  const { radicalExtractionSkill } = CalculationSelection;
  const selectedQpp = () => pageSize($('qpp').value);
  const workedExamplesEnabled = () => $('worked-examples').checked;
  const session = () => { try { return JSON.parse(localStorage.getItem('APMATH_SESSION') || 'null'); } catch { return null; } };
  const owner = () => String(session()?.id || session()?.user?.id || '');
  const draftKey = () => `calculation-teacher-draft-v1:${owner()}`;
  let index, classes = [], plan = null, busy = false, previewIndex = 0, previewToken = 0, readyPlan, readyQpp;
  const layoutFrozen = () => plan?.students.some(student => student.savedPaperId || student.done || student.unknown);
  const canIssue = () => plan?.students.some(student => !student.done) &&
    readyPlan === plan && readyQpp === plan.qpp;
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
    if (!owner()) return;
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
    for (const el of document.querySelectorAll('#grade,#title,#date,#worked-examples,#group-radicals,#skills input,#skills button,#classes input,#levels button,#all-levels')) el.disabled = on || !!plan || el.dataset.unavailable==='true';
    $('qpp').disabled=on || Boolean(layoutFrozen());
    $('prepare').hidden=!!plan; $('preview').hidden=!plan; $('assign').hidden=!plan; $('reset').hidden=!plan;
    $('preview').disabled=on || !plan;
    $('reset').disabled=on || !plan || plan.students.some(s=>s.unknown);
    updateCount();
  }
  function showPlans() {
    $('plans').replaceChildren();
    $('preview-picker').hidden=!plan; $('preview-placeholder').hidden=!!plan;
    if (!plan) { $('preview-student').replaceChildren(); return; }
    $('preview-student').innerHTML=plan.students.map((s,i)=>`<option value="${i}"${i===previewIndex?' selected':''}>${escapeText(s.className)} · ${escapeText(s.name)}</option>`).join('');
    for (const [i, student] of plan.students.entries()) {
      const row=document.createElement('p');
      const exampleText=student.workedExamples?.length?` · 예제 ${student.workedExamples.length}개`:'';
      row.textContent=`${student.className} · ${student.name}: ${student.questions.length}문항${exampleText} · ${student.done ? (student.pdfFailed ? '출제됨 · PDF 준비 실패' : '출제 완료') : student.unknown ? '결과 확인 필요 · 같은 요청으로 다시 시도' : student.error || '출제 전'}`;
      $('plans').append(row);
    }
  }
  function renderSkills() {
    const grade=$('grade').value, selected=selectedLevels();
    const rows=index.skills.filter(x=>x.grade===grade || (grade==='M1' && x.grade==='M1_PREP')), units=new Map();
    const open=new Set([...$('skills').querySelectorAll('details[open]')].map(el=>el.dataset.unit));
    for (const s of rows) { const key=s.grade+':'+s.unitId; const label=/^중[123]/.test(s.unitTitle)?s.unitTitle:`${s.grade==='M1_PREP'?'중1 선수 학습':'중'+grade.slice(1)} · ${s.unitTitle}`; if (!units.has(key)) units.set(key,{title:label,rows:[]}); units.get(key).rows.push(s); }
    $('skills').innerHTML=[...units.entries()].map(([key,u],i)=>`<details class="unit" data-unit="${escapeText(key)}" ${open.has(key)||u.rows.some(s=>counts.get(s.id)>0)||(!open.size && i===0)?'open':''}><summary>${escapeText(u.title)}</summary>${u.rows.map(s=>{const available=selected.reduce((sum,level)=>sum+Number(s.levels?.[level]||0),0), count=counts.get(s.id)||0;return `<div class="skill"><div class="skill-name">${escapeText(s.title)}<small data-stock="${escapeText(s.id)}" data-available="${available}" class="${count>available?'short':''}">${available}문항 가능${count>available?` · ${count}문항 요청`:''}</small></div><div class="counter"><button type="button" data-adjust="-1" data-key="${escapeText(s.id)}" aria-label="${escapeText(s.title)} 한 문항 빼기">−</button><input type="number" min="0" max="48" step="1" value="${count}" data-skill="${escapeText(s.id)}" aria-label="${escapeText(s.title)} 문항 수"><button type="button" data-adjust="1" data-key="${escapeText(s.id)}" aria-label="${escapeText(s.title)} 한 문항 더하기">+</button></div></div>`;}).join('')}</details>`).join('') || '이 학년에서 선택할 기능이 없습니다.';
    updateCount();
  }
  function updateCount() {
    const quotas=[...counts].filter(([,n])=>n>0).map(([skillId,count])=>({skillId,count}));
    $('radical-group-option').hidden=$('grade').value!=='M3' || !quotas.some(row=>row.skillId===radicalExtractionSkill);
    const n=quotas.reduce((sum,q)=>sum+q.count,0), selected=selectedLevels(), qpp=selectedQpp(), examplesOn=workedExamplesEnabled();
    for (const stock of $('skills').querySelectorAll('[data-stock]')) {
      const available=Number(stock.dataset.available), count=counts.get(stock.dataset.stock)||0, requested=count+(examplesOn&&count>0?1:0);
      stock.textContent=`${available}문항 가능${count>available?` · ${count}문항 요청`:''}${examplesOn&&count>0?` · 예제 포함 ${requested}개 필요`:''}`;
      stock.classList.toggle('short',requested>available);
    }
    const students=plan?plan.students.length:selectedStudents().length;
    $('count').textContent=String(plan?plan.students[previewIndex]?.questions.length||0:n);
    $('student-count').textContent=`${students}명 선택`; $('summary-students').textContent=`학생 ${students}명 · 중${$('grade').value.slice(1)}`;
    let message=''; let breakdown={};
    if (!index || !CalculationSelection.planLevels) message='문항 목록을 확인하고 있습니다.';
    else if (!students) message='받을 학생을 선택하세요.';
    else if (!selected.length) message='계산 단계를 한 개 이상 선택하세요.';
    else if (!n) message='유형별 문항 수를 입력하세요.';
    else if (n>48 || [...counts.values()].some(q=>!Number.isInteger(q)||q<0)) message='연습 문항 수는 1~48개로 선택해 주세요.';
    else if (examplesOn && quotas.some(q=>{
      const row=index.skills.find(s=>s.id===q.skillId);
      const available=selected.reduce((sum,level)=>sum+Number(row?.levels?.[level]||0),0);
      return available<q.count+1;
    })) message='연습 문항과 별도 예제를 만들 재고가 부족합니다. 해당 유형 문항 수를 줄이거나 예제 풀이를 끄세요.';
    else if (!$('title').value.trim() || !$('date').value) message='제목과 출제일을 입력하세요.';
    if (index && CalculationSelection.planLevels && selected.length && n>0 && n<=48) {
      try { const result=CalculationSelection.planLevels(index.skills,quotas,selected); breakdown=result.levelCounts; if(result.shortages.length)message='부족한 유형의 문항 수를 조정하세요.'; } catch { message='문항 수를 확인해 주세요.'; }
    }
    if (plan && plan.students[previewIndex]) { breakdown={}; for(const q of plan.students[previewIndex].questions) breakdown[q.practiceLevel]=(breakdown[q.practiceLevel]||0)+1; message=''; }
    $('level-summary').innerHTML=selected.map(level=>`<span>${level}단계 ${breakdown[level]||0}문항</span>`).join('');
    $('blocker').textContent=message;
    $('prepare').disabled=busy || !!plan || !!message;
    $('assign').disabled=busy || !canIssue();
    $('summary-print').textContent=plan && plan.students[previewIndex]
      ? CalculationPrintLayout.summary(plan.students[previewIndex].questions,plan.qpp??8,plan.students[previewIndex].workedExamples||[])
      : examplesOn?`쪽당 ${qpp}칸 · 연습 ${n}문항 · 유형별 예제 ${quotas.length}개 예정`:`쪽당 ${qpp}칸 · 연습 ${n}문항 · 전체 1~48문항`;
    $('mobile-summary').textContent=`학생 ${students}명 · 각 ${plan?plan.students[previewIndex]?.questions.length||0:n}문항`;
    $('mobile-hint').textContent=message || $('summary-print').textContent;
    $('mobile-primary').textContent=plan?'학생에게 출제':'미리보기';
    $('mobile-primary').disabled=busy || (plan ? !canIssue() : !!message);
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
    if ($('grade').value!==row.grade) { $('grade').value=row.grade; counts.clear(); if(index)renderSkills(); }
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
      const result=CalculationSelection.assemble([skill],[{skillId:quota.skillId,count:1}], [...unavailable],Math.random,{grade,practiceLevels});
      if(result.shortages.length||result.questions.length!==1) throw Error(`${source?.title||quota.skillId}: 연습과 겹치지 않는 예제 풀이를 고를 수 없습니다. 문항 수를 줄이거나 예제 풀이를 끄세요.`);
      const example=result.questions[0],key=formulaKey(example),uid=questionUid(example);
      if(!key||usedFormulas.has(key)||unavailable.has(uid)) throw Error(`${source?.title||quota.skillId}: 연습과 겹치지 않는 예제 풀이를 고를 수 없습니다. 문항 수를 줄이거나 예제 풀이를 끄세요.`);
      examples.push(example);unavailable.add(uid);usedFormulas.add(key);
    }
    return examples;
  }
  async function prepare() {
    const quotas=[...counts].map(([skillId,count])=>({skillId,count:Number(count)})).filter(x=>x.count!==0);
    const students=selectedStudents(), total=quotas.reduce((a,q)=>a+q.count,0);
    if (!quotas.length || quotas.some(q=>!Number.isInteger(q.count)||q.count<0) || total<1 || total>48) throw Error('연습 문항 수는 1~48개로 선택해 주세요.');
    if (!students.length) throw Error('학생을 선택해 주세요.');
    const grade=$('grade').value, practiceLevels=selectedLevels(),qpp=selectedQpp(),includeWorkedExamples=workedExamplesEnabled();
    const groupRadicals=$('group-radicals').checked && quotas.some(row=>row.skillId===radicalExtractionSkill);
    if (students.some(s=>classes.find(c=>c.id===s.classId)?.grade!==grade)) throw Error('선택한 반의 학년과 문제지 학년을 맞춰 주세요.');
    if (!practiceLevels.length) throw Error('계산 단계를 선택해 주세요.');
    if (!$('title').value.trim() || !$('date').value) throw Error('제목과 출제일을 입력해 주세요.');
    status('문항과 학생별 출제 이력을 확인하고 있습니다.');
    const skills=await Promise.all(quotas.map(q=>catalog.skill(q.skillId)));
    if(includeWorkedExamples)precheckWorkedExampleStock(skills,quotas,grade,practiceLevels);
    const used=new Set(), signatures=new Set(), results=[];
    for (const student of students) {
      const history=await api('/class-exam-assignments/question-history',{student_ids:[student.id],history_mode:'all',history_scope:'calculation-practice-v1'});
      if (history.history_scope !== 'calculation-practice-v1' || !Array.isArray(history.union_question_uids) || !history.coverage || history.coverage.unresolved !== 0) throw Error(`${student.name} 학생의 출제 이력을 확인할 수 없습니다. 잠시 후 다시 시도해 주세요.`);
      const options={grade,practiceLevels,groupRadicals};
      let result=CalculationSelection.assemble(skills,quotas,[...used,...history.union_question_uids],Math.random,options);
      const levelCounts=result=>practiceLevels.map(level=>Number(result.levelCounts?.[level]||0));
      const score=result=>levelCounts(result).reduce((sum,n)=>sum+n*n,0);
      const spread=result=>{const v=levelCounts(result);return Math.max(...v)-Math.min(...v);};
      if (result.shortages.length || spread(result)>=2) {
        // Other students may share some questions when the pool is small. A student's own
        // history and duplicates within that student's paper remain excluded.
        let shared=CalculationSelection.assemble(skills,quotas,history.union_question_uids,Math.random,options);
        if (!shared.shortages.length && (result.shortages.length || score(shared)<score(result))) result=shared;
        if (!result.shortages.length && result===shared) {
          for (let attempt=0; attempt<12 && signatures.has(result.questions.map(q=>q.questionUid).sort().join('|')); attempt++) {
            shared=CalculationSelection.assemble(skills,quotas,history.union_question_uids,Math.random,options);
            if (!shared.shortages.length && score(shared)<=score(result)) result=shared;
          }
        }
      }
      if (result.shortages.length) throw Error(`${student.name}: ${result.shortages.map(s=>`${skills.find(x=>x.id===s.skillId)?.title || s.skillId} ${s.available}/${s.requested}개`).join(', ')}. 문항 수를 줄여 주세요.`);
      const workedExamples=includeWorkedExamples?selectWorkedExamples(skills,quotas,history.union_question_uids,result.questions,grade,practiceLevels):undefined;
      result.questions.forEach(q=>used.add(q.questionUid));
      signatures.add(result.questions.map(q=>q.questionUid).sort().join('|'));
      results.push({...student,questions:result.questions,...(workedExamples?{workedExamples}:{}),saveBatchId:uuid(),assignmentBatchId:uuid(),savedPaperId:'',done:false,unknown:false,error:''});
    }
    plan={owner:owner(),title:$('title').value.trim(),date:$('date').value,grade,practiceLevels,quotas,indexVersion:index.indexVersion,sourceFiles:skills.map(s=>s.sourceFile),qpp,workedExamplesEnabled:includeWorkedExamples,groupRadicals,students:results};
    try { persist(); } catch(e) { plan=null; throw e; }
    previewIndex=0; showPlans(); status(`${students.length}명의 학생별 문제지를 만들었습니다.`); await preview(0);
  }
  async function previewUrl(activePlan, student) {
    const questionUids=student.questions.map(q=>q.questionUid);
    const meta={title:activePlan.title,questionUids,qpp:activePlan.qpp??8};
    if(activePlan.workedExamplesEnabled)meta.workedExamples=student.workedExamples||[];
    const envelope=await Archive2Output.publishOutputEnvelope({sourceKind:'calculation-practice-v1',sourceId:student.saveBatchId,mode:'exam',questionCount:questionUids.length,questionUids,meta,questions:student.questions});
    return Archive2Output.outputEnvelopeUrl('calculation-print.html',location.href,envelope,{preview:true});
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
              resolve();
            } catch (error) { reject(error); }
          };
          frame.src=url.href;
        }),
        new Promise((_, reject) => { timeout=setTimeout(()=>reject(Error('미리보기 준비 시간이 초과되었습니다.')), 45000); })
      ]);
    } finally { clearTimeout(timeout); }
  }
  async function preview(i=0) {
    if (!plan || !plan.students[i]) return;
    const activePlan=plan, token=++previewToken;
    const qpp=plan.qpp;
    const current=()=>token===previewToken && plan===activePlan && qpp===plan.qpp;
    previewIndex=i; $('preview-student').value=String(i); updateCount();
    const student=plan.students[i], frame=$('preview-frame');
    status(`${student.name} 학생의 미리보기를 준비하고 있습니다.`);
    try {
      if (!canIssue()) {
        const check=document.createElement('iframe');
        check.hidden=true;
        document.body.appendChild(check);
        try {
          for (const pending of activePlan.students.filter(s=>!s.done && s!==student)) {
            if (!current()) return;
            status(`${pending.name} 학생의 인쇄 배치를 확인하고 있습니다.`);
            try { await loadPreview(check, await previewUrl(activePlan, pending)); }
            catch (error) { throw Error(`${pending.name}: ${error.message}`); }
          }
        } finally { check.remove(); }
      }
      const url=await previewUrl(activePlan, student);
      if (!current()) return;
      frame.hidden=false;
      await loadPreview(frame, url);
      if (!current()) return;
      readyPlan=activePlan; readyQpp=qpp;
      status(`${student.name} 학생의 미리보기를 열었습니다.`);
    } catch(e) {
      if (current()) {
        readyPlan=null;
        status(`미리보기를 열지 못했습니다: ${e.message}`);
      }
    }
    finally { if (current()) updateCount(); }
  }
  async function issue() {
    if (!plan || plan.owner!==owner()) throw Error('현재 교사 계정의 작업을 확인할 수 없습니다.');
    if (!canIssue()) throw Error('미리보기에서 문제지 배치를 확인해 주세요.');
    for (const s of plan.students) {
      if (s.done) continue;
      const qpp=pageSize(plan.qpp);
      const meta={sourceKind:'calculation-practice-v1',title:plan.title,qpp,questionUids:s.questions.map(q=>q.questionUid),indexVersion:plan.indexVersion};
      if(plan.workedExamplesEnabled)meta.workedExamples=s.workedExamples||[];
      try {
        if (!s.savedPaperId) {
          status(`${s.name}: 문제지를 저장하고 있습니다.`); s.unknown=true; s.error=''; persist();
          const saved=await api('/archive-saved-papers',{schema_version:'archive-saved-paper-v1',save_batch_id:s.saveBatchId,index_version:plan.indexVersion,selection_filters:{grade:`중${(plan.grade || 'M1').slice(1)}`,primaryPaths:[],sourceFiles:plan.sourceFiles,...(Array.isArray(plan.practiceLevels)?{practiceLevels:plan.practiceLevels}:Number.isInteger(plan.practiceLevel)?{practiceLevel:plan.practiceLevel}:{})},papers:[{part_index:0,questions:s.questions,meta}]});
          if (saved.saved!==true || !Array.isArray(saved.papers) || saved.papers.length!==1 || !saved.papers[0].id) throw Error('저장 결과를 확인하지 못했습니다.');
          s.savedPaperId=String(saved.papers[0].id); s.unknown=false; persist();
        }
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
    readyPlan=null;
    try { persist(); }
    catch (error) {
      plan.qpp=previous;
      $('qpp').value=String(previous);
      status(error.message);
      return;
    }
    preview(previewIndex);
  });
  $('worked-examples').addEventListener('change',updateCount);
  $('levels').addEventListener('click',e=>{const button=e.target.closest('[data-level]');if(!button || busy || plan)return;const n=Number(button.dataset.level);if(levels.has(n))levels.delete(n);else levels.add(n);paintLevels();renderSkills();});
  $('all-levels').addEventListener('click',()=>{if(levels.size===5)levels.clear();else [1,2,3,4,5].forEach(n=>levels.add(n));paintLevels();renderSkills();});
  $('skills').addEventListener('input',e=>{if(e.target.matches('[data-skill]')){counts.set(e.target.dataset.skill,Number(e.target.value));updateCount();}});
  $('skills').addEventListener('click',e=>{const button=e.target.closest('[data-adjust]');if(!button || busy || plan)return;const id=button.dataset.key;counts.set(id,Math.max(0,Math.min(48,(counts.get(id)||0)+Number(button.dataset.adjust))));renderSkills();});
  $('classes').addEventListener('change',e=>{if(e.target.matches('[data-class]'))classChanged(e.target);else updateCount();});
  $('title').addEventListener('input',updateCount); $('date').addEventListener('change',updateCount);
  $('preview-student').addEventListener('change',e=>preview(Number(e.target.value)));
  $('mobile-primary').addEventListener('click',()=>run(plan?issue:prepare));
  $('prepare').addEventListener('click',()=>run(prepare)); $('preview').addEventListener('click',()=>preview(previewIndex)); $('assign').addEventListener('click',()=>run(issue));
  $('reset').addEventListener('click',()=>{if(plan?.students.some(s=>s.unknown))return; try{sessionStorage.removeItem(draftKey());}catch{} plan=null;previewToken++;previewIndex=0;$('preview-frame').hidden=true;renderClasses();showPlans();lock(false);status('새 문제지를 만들 수 있습니다.');});
  $('date').value=today();
  (async()=>{
    try {
      index=await catalog.index();
      restore();
      if (plan) {
        $('title').value=plan.title;
        $('date').value=plan.date;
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
      status(plan?'이전 작업을 이어서 확인하세요.':'유형과 학생을 선택하세요.');
      if (plan) await preview(previewIndex);
    } catch (e) {
      status(`문항 목록을 불러오지 못했습니다: ${e.message}`);
      $('prepare').disabled=true;
    }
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
      lock(false);
    } catch (e) {
      $('classes').textContent=`반 목록을 불러오지 못했습니다: ${e.message}`;
    }
  })();
})();
