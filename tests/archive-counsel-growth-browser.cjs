'use strict';
// Local Worker + synthetic D1 only. Requires Worker npm dependencies, Playwright,
// and AP_CHROME pointing to Chrome. Optional --output=/tmp/counsel-growth.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.AP_PLAYWRIGHT_MODULE || 'playwright');
const { applyD1Script, applyFixtureStatement } = require('./helpers/d1-fixture-sql.cjs');
const { createLocalStudentWorker } = require(process.env.AP_GROWTH_FIXTURE || './student-portal-accessibility-worker.cjs');
const root = path.resolve(__dirname,'..');
const output = process.argv.find(a => a.startsWith('--output='))?.slice(9);
const classId = 'qa-navigation-class', assignment = 'qa-navigation-complete', session = 'qa-navigation-session';
const origin = 'http://127.0.0.1:18751';
const date = '2026-12-16';
const url = id => origin + '/AP------/apmath/?' + new URLSearchParams({
    counselClass:classId,counselAssignment:assignment,counselSession:session,counselStudent:id
});

async function seed(worker) {
    const {db,identity:{id}} = worker;
    const source = 'MIXED:qa-growth';
    await applyFixtureStatement(db, 'ALTER TABLE class_exam_assignments ADD COLUMN cancelled_at TEXT');
    for (const file of ['Stage7a operation memos teacher.sql', '20260918_class_progress_phases.sql']) {
        await applyD1Script(db,fs.readFileSync(path.join(root,'apmath/worker-backup/worker/migrations',file),'utf8'));
    }
    await db.batch([
        db.prepare("CREATE TABLE IF NOT EXISTS wrong_clinic_sets(id,status,created_at)"),
        db.prepare("CREATE TABLE IF NOT EXISTS wrong_clinic_packets(set_id,recipient_student_id,recipient_class_id,status,created_at,is_submitted,item_count,review_saved_at,review_wrong_ids_json)"),
        db.prepare("INSERT INTO wrong_clinic_sets VALUES ('set','active','2026-12-15 22:02:01')"),
        db.prepare("INSERT INTO wrong_clinic_packets VALUES ('set',?,?,'active',?,1,4,?,'[1,2]')").bind(id,classId,date,date),
        db.prepare("UPDATE class_exam_assignments SET source_type='mixed',archive_file=?,exam_date=?,exam_title='합성 도형 확인' WHERE id=?").bind(source,date,assignment),
        db.prepare("UPDATE class_exam_assignments SET exam_date='2026-09-01' WHERE id='qa-navigation-pending'"),
        db.prepare('UPDATE exam_sessions SET exam_date=?,archive_file=? WHERE id=?').bind(date,source,session),
        db.prepare("INSERT INTO students (id,name,grade,school_name,status) VALUES ('second','다른 합성 학생','중2','합성 학교','재원')"),
        db.prepare("INSERT INTO class_students VALUES (?,'second')").bind(classId),
        db.prepare("INSERT INTO class_exam_assignment_recipients (assignment_id,student_id) VALUES (?,'second')").bind(assignment),
        db.prepare("INSERT INTO exam_sessions(id,student_id,score,exam_date,question_count,class_id,assignment_id,archive_file) VALUES('second-s','second',100,?,2,?,?,?)")
            .bind(date,classId,assignment,source),
        ...[[id,session,1,'correct'],[id,session,2,'wrong'],['second','second-s',1,'correct'],['second','second-s',2,'correct']]
            .map(([student,sid,no,mark])=>db.prepare('INSERT INTO assessment_result_items(session_id,student_id,assignment_id,class_id,order_no,result_status,metadata_json) VALUES (?,?,?,?,?,?,?)')
                .bind(sid,student,assignment,classId,no,mark,JSON.stringify({standardUnit:'도형',typeLabel:'삼각형의 넓이'}))),
        db.prepare('INSERT INTO wrong_answers(session_id,student_id,question_id) VALUES (?,?,?)').bind(session,id,'2'),
        db.prepare("INSERT INTO student_self_study_sets(student_id,assignment_id,class_id,kind,total,correct,wrong,items_json,updated_at) VALUES (?,?,?,'wrong',1,1,0,?,?)")
            .bind(id,assignment,classId,JSON.stringify([{k:'w:2',src:2,r:'c',n:3}]),date),
        db.prepare("INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count) VALUES('past',?,'합성 이전','2026-11-05',2)").bind(classId),
        db.prepare("INSERT INTO class_exam_assignment_recipients (assignment_id,student_id) VALUES ('past',?)").bind(id),
        db.prepare("INSERT INTO exam_sessions(id,student_id,score,exam_date,question_count,class_id,assignment_id) VALUES('past-s',?,0,'2026-11-05',2,?,'past')").bind(id,classId),
        ...[1,2].map(no=>db.prepare("INSERT INTO wrong_answers(session_id,student_id,question_id) VALUES ('past-s',?,?)").bind(id,String(no)))
    ]);
}

async function addJournal({db,identity:{id}}) {
    // The same original contains a wrong answer and an unknown new variant;
    // its retry and a view must not inflate first-attempt denominators.
    const events = [
        ['original','qa-navigation-question-2','wrong'],
        ['direct','practice-x','unknown'],
        ['direct','practice-y','correct'],
        ['tpl','practice-z','wrong'],
        ['tpl','practice-z','correct'],
        ['direct','practice-x','viewed']
    ];
    await db.batch(events.map(([kind,uid,outcome], index)=>db.prepare(`
        INSERT INTO student_wrong_review_events
          (student_id,assignment_id,session_id,class_id,original_no,source_uid,question_uid,event_id,attempted_at,outcome,kind,body)
          VALUES (?,?,?,?,2,'qa-navigation-question-2',?,?,?,?,?,'{}')`)
        .bind(id,assignment,session,classId,uid,'growth-'+index,date+'T00:00:0'+index+'Z',outcome,kind)));
}

async function run(browser,worker,width,height,withJournal = false) {
    const ctx = await browser.newContext({ viewport:{width,height}, locale:'ko-KR',timezoneId:'Asia/Seoul', serviceWorkers:'block',
        isMobile:width<500, hasTouch:width<=820 });
    const writes = [], errors = [];
    let failOnce = width===820;
    await ctx.addInitScript(({ session, origin })=>{
        if(location.origin!==origin) return;
        localStorage.setItem('APMATH_SESSION',JSON.stringify(session));
        Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.testCopy=text;}}});
    }, {session:worker.teacherSession,origin});
    // Never forward requests off-box (including optional fonts or catalog data).
    await ctx.route('**/*',async route=>{
        const req=route.request(), u=new URL(req.url()), method=req.method();
        const headers={'access-control-allow-origin':'*','access-control-allow-methods':'*','access-control-allow-headers':'*'};
        if(u.hostname==='ap-math-os-v2612.js-pdf.workers.dev' && u.pathname.startsWith('/api/')){
            if(method==='OPTIONS') return route.fulfill({status:204, headers});
            const endpoint=u.pathname.slice(5);
            if(method!=='GET'){
                writes.push(endpoint);
                if(endpoint!=='counsel-reports/draft') return route.abort();
            }
            if(failOnce && endpoint==='counsel-reports/growth'){
                failOnce=false;
                return route.fulfill({status:503,headers,json:{success:false}});
            }
            const options={method,headers:{...req.headers()}};
            delete options.headers.host;
            delete options.headers['content-length'];
            if(method!=='GET') options.body=req.postDataBuffer();
            const res=await worker.request(endpoint+u.search,options);
            const body=Buffer.from(await res.arrayBuffer());
            if(!res.ok) errors.push(endpoint+':'+res.status+':'+body.toString().slice(0,140));
            return route.fulfill({status:res.status,headers:{...Object.fromEntries(res.headers),...headers},body});
        }
        if(method==='GET' && u.origin===origin && u.pathname.startsWith('/AP------/')){
            const relative=decodeURIComponent(u.pathname.slice('/AP------/'.length));
            const file=path.resolve(root,relative+(relative.endsWith('/')?'index.html':''));
            if(file.startsWith(root+path.sep) && fs.existsSync(file)) return route.fulfill({path:file});
            return route.fulfill({status:404});
        }
        return route.abort('blockedbyclient');
    });
    const page=await ctx.newPage();
    page.setDefaultTimeout(10000);
    page.on('pageerror',e=>errors.push(e.message));
    const action=name=>page.locator('[data-ac-action="'+name+'"]').first();
    try {
        await page.goto(url(worker.identity.id));
        await action('growth').click();
        if(width===820) await action('growth-retry').click();
        const panel=page.locator('[data-ac-growth]');
        await panel.getByText('50% (1/2)',{exact:true}).waitFor();
        const text=await panel.innerText();
        assert.match(text,/\+50%p/);
        assert.match(text,/오답 표시 2\/4문항/);
        if (withJournal) {
            assert.match(text,/원본 재해결\s*0\/1/);
            assert.match(text,/새 유사 첫 시도\s*1\/2/);
            assert.match(text,/반복 오답\s*1\/1/);
            assert.match(text,/복습 이력 · 모르겠음 1회/);
            assert.doesNotMatch(text,/모두 맞혔습니다|원본 해결 확인/);
        } else {
            assert.match(text,/원본 재해결\s*1\/1/);
            assert.match(text,/새 유사 첫 시도\s*미확인/);
            assert.match(text,/반복 오답\s*미확인/);
        }
        const geometry=await panel.evaluate(el=>({x:el.getBoundingClientRect().x,width:el.getBoundingClientRect().width,
            overflows:el.scrollWidth-el.clientWidth, viewport:innerWidth,body:document.documentElement.scrollWidth}));
        assert.ok(geometry.overflows<=1 && geometry.x>=-1 && geometry.x+geometry.width<=geometry.viewport+1 && geometry.body<=geometry.viewport+1,JSON.stringify(geometry));
        await page.getByText('데이터 동기화 중...', {exact:true}).first().waitFor({state:'hidden'});
        if(output) await page.screenshot({path:path.join(output,'growth-'+width+'.png')});
        await action('growth-add').scrollIntoViewIfNeeded();
        if(output) await page.screenshot({path:path.join(output,'growth-'+width+'-note.png')});
        const field=page.locator('[data-ac-memo]');
        if(width===1440) {
            await field.fill('기존 의견');
            await action('growth-add').click();
            const note=await field.inputValue();
            assert.ok(note.startsWith('기존 의견\n') && note.includes('자습'));
            await action('growth-add').click();
            assert.equal(await field.inputValue(),note);
            await action('copy').click();
            await page.waitForFunction(()=>window.testCopy?.includes('자습'));
            assert.doesNotMatch(await page.evaluate(()=>window.testCopy),/교사용|미응시|반복 오답/);
            await Promise.all([page.waitForResponse(r=>r.url().includes('/counsel-reports/draft')),action('save').click()]);
            await page.getByText('상담 저장됨',{exact:true}).first().waitFor();
            assert.deepEqual(writes,['counsel-reports/draft']);
        } else {
            await page.waitForFunction(()=>document.querySelector('[data-ac-memo]')?.value.includes('기존 의견'));
            const saved = await field.inputValue();
            await field.fill('가'.repeat(180));
            await action('growth-add').click();
            assert.equal(await field.inputValue(),'가'.repeat(180));
            await field.fill(saved);
            assert.deepEqual(writes,[]);
        }
        const accepted = await field.inputValue();
        const inspect = el => ({
            donut: el.querySelector('.ac-donut').style.background,
            summary: el.querySelector('.ac-highlight section p').textContent,
            memo: el.querySelector('.ac-teacher-opinion')?.textContent,
            bars: [...el.querySelectorAll('.ac-track i')].map(bar=>bar.style.width)
        });
        const presented = await page.locator('.ac-result .ac-attempt').evaluate(inspect);
        assert.equal(presented.memo, accepted);
        if (withJournal) {
            assert.match(accepted,/유사문항은 2개 중 1개/);
            assert.match(accepted,/1문항은 아직 맞히지 못했습니다/);
        }
        await page.evaluate(()=>{window.print=()=>{window.testPrint=true;};});
        await action('print').click();
        await page.waitForFunction(()=>window.testPrint);
        await page.emulateMedia({media:'print'});
        const printed = await page.locator('#ac-print-root .ac-attempt').evaluate(inspect);
        assert.deepEqual(printed, presented);
        assert.deepEqual(printed.bars,['50%','50%']);
        assert.match(printed.donut,/50%/);
        const printText = await page.locator('#ac-print-root').innerText();
        assert.doesNotMatch(printText,/교사용|반복 오답|qa-navigation|다른 합성 학생/);
        assert.match(printText,/단원과 난도를 함께 확인할 수 있는 문항이 없습니다/);
        if(output) await page.pdf({path:path.join(output,'growth-'+width+'.pdf'),format:'A4',printBackground:true});
        await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
        await page.emulateMedia({media:'screen'});
        await page.locator('[data-ac-action="student"][data-value="second-s"]').click();
        await panel.getByText('100% (2/2)',{exact:true}).waitFor();
        assert.doesNotMatch(await panel.innerText(),/기존 의견|자습으로 다시 푼|오답 표시 2\/4|원본 재해결\s*1\/1/);
        assert.doesNotMatch(await panel.innerText(),/원본 재해결\s*0\/1|새 유사 첫 시도\s*1\/2/);
        assert.equal(await field.inputValue(),'');
        assert.deepEqual(errors,[]);
        console.log(width+'x'+height, withJournal ? 'journal mixed' : 'legacy only', 'PASS print parity',JSON.stringify(geometry));
    } catch(e) {
        console.error(errors, (await page.locator('body').innerText()).slice(-700));
        throw e;
    } finally { await ctx.close(); }
}

(async()=>{
    if(output) fs.mkdirSync(output,{recursive:true});
    const blocked=[];
    const worker=await createLocalStudentWorker(root,{outboundService:req=>{blocked.push(new URL(req.url).host); return new Response(null,{status:403});}});
    let browser;
    try {
        await seed(worker);
        browser=await chromium.launch({executablePath:process.env.AP_CHROME,headless:true});
        console.log('Chrome',browser.version());
        for(const [width,height] of [[1440,960],[820,1180],[390,844]]) await run(browser,worker,width,height);
        await addJournal(worker);
        for(const [width,height] of [[1440,960],[820,1180],[390,844]]) await run(browser,worker,width,height,true);
        assert.deepEqual(blocked,[]);
    } finally { await browser?.close(); await worker.dispose(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
