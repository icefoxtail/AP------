// No HTTP server, external credentials or production data. Actual portal,
// schema and immutable bindings over an in-memory SQLite and object fixture.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { handleStudentPortal } from '../apmath/worker-backup/worker/routes/student-portal.js';
import { teacherReview } from '../apmath/worker-backup/worker/helpers/student-wrong-review.js';
import { openReviewIdentity, reviewIdentityKey, sealReviewIdentity, REVIEW_RECEIPT_TTL_MS } from '../apmath/worker-backup/worker/helpers/student-review-identity.js';
import { stableStringify } from '../apmath/worker-backup/worker/helpers/archive-saved-papers.js';
import { commitAnswerRelease, projectAnswerVisibilitySnapshot, releaseScope } from '../apmath/worker-backup/worker/helpers/assignment-answer-policy.js';

const sha = content => createHash('sha256').update(content).digest('hex');
const sameCards = xs => xs.map(({ssReviewReceipt,...q}) => q);
const dbText = path => readFileSync(new URL('../apmath/worker-backup/worker/' + path, import.meta.url), 'utf8');
const row = (file, ordinal, content, parents = []) => {
  const q = { content, choices:null, answer:'답 '+content, solution:'풀이 '+content };
  const ref = { file, ordinal, uid:'qid_v1_'+sha(file+'#'+ordinal), fingerprint:sha(JSON.stringify({ ...q,image:null })),
    identity:{ file, ordinal }, parents };
  return { q, ref };
};
function assets() {
  const file = 'original/unit/1.js', linked = 'similar/unit/1_유사1.js', choice = 'original/other/2.js';
  const fallback = [row(choice,1,'다른 단원 TPL'),row(choice,2,'다른 단원 PT')];
  const origins = [row(file,1,'1번 오답'),row(file,2,'2번 오답')];
  const similar = origins.map(({ref},i) => row(linked,i+1,'유사'+(i+1),[ref]));
  const secret = row('original/hidden/3.js',2,'비공개 문항');
  const objects = new Map(), buckets = {};
  const put = body => {
    const data = Buffer.from(JSON.stringify(body)), key = sha(data);
    objects.set('recommendations/v1/'+key+'.json', data);
    return [key,data.length];
  };
  const paper = (file,rows,family=[]) => {
    const prefix = sha(file).slice(0,2);
    (buckets[prefix] ??= {})[file] = put({ file, rows, family, familyIncomplete:false });
  };
  const group = (axis,value,rows) => put({ ck:'test',axis,value,rows });
  const both = { pt:'pt',tpl:'tpl',ptFormal:true,tplFormal:true,bucket:2 };
  const groups = [group('tpl','tpl',[{ ...both,...fallback[0] }]), group('pt','pt',[{ ...both,tpl:'other',...fallback[1] }])];
  paper(file,origins.map(({ref},i) => ({ ref, query:{ ...both,ck:'test',direct:[similar[i]],groups } })),[linked]);
  paper(linked,similar); paper(choice,fallback); paper(secret.ref.file,[null,secret]);
  paper('original/safe/4.js',[row('original/safe/4.js',1,'무관한 원본')]);
  const index = Array(256).fill(null);
  for (const [prefix,files] of Object.entries(buckets)) index[parseInt(prefix,16)] = put({ prefix,files });
  const manifest = sha('fixture'), version = 'archive2-canonical-v1:'+sha('fixture-version');
  const [root] = put({ schemaVersion:'apmath-student-recommendations-v1',manifest,version,groups:index });
  const reads = [];
  const env = {
    D09_RECOMMENDATIONS_ENABLED:'true', D09_RECOMMENDATIONS_ROOT_SHA256:root,
    D09_RECOMMENDATIONS_REVIEW_KEY:sha('synthetic test-only D09 AES key fixture'),
    D09_RECOMMENDATIONS_MANIFEST_SHA256:manifest, D09_RECOMMENDATIONS_CATALOG_VERSION:version,
    D09_RECOMMENDATION_RELEASE:{ fetch(req) {
      reads.push(req.url);
      assert.equal(req.cache,'no-store');
      assert.equal(req.redirect,'manual');
      assert.equal(req.headers.has('X-Student-Token'),false);
      return Response.json({ schemaVersion:'apmath-archive-public-data-v1',manifest });
    } },
    D09_RECOMMENDATION_ASSETS:{ get(key) {
      reads.push(key);
      const data = objects.get(key);
      return data ? { body:new Response(data).body,size:data.length } : null;
    } },
  };
  return { env, origins, similar, secret, fallback, reads };
}


// A base64url receipt may legitimately start with "js" after the r1. prefix.
// Authenticate every opaque field in its actual scope before checking the rest
// of the exact wire envelope for source locations and private information.
async function assertCardResponse(body, data, scope) {
  assert.deepEqual(Object.keys(body), ['questions']);
  assert.ok(Array.isArray(body.questions));
  const key = body.questions.length ? await reviewIdentityKey(data.env) : null;
  const expected = [];
  for (const q of body.questions) {
    assert.deepEqual(Object.keys(q).sort(),['answer','choices','content','no','solution','ssKey','ssKind','ssReviewAlias','ssReviewReceipt','ssSrc']);
    assert.match(q.ssKey,/^guarded:[a-f0-9]{64}$/);
    assert.match(q.ssReviewAlias,/^review:[a-f0-9]{64}$/);
    assert.match(q.ssReviewReceipt,/^r1\.[A-Za-z0-9_-]{91}$/);
    const proof = await openReviewIdentity(key, { ...scope, originalNo:q.ssSrc, kind:q.ssKind },
      q.ssKey, q.ssReviewAlias, q.ssReviewReceipt);
    assert.ok(proof && !proof.expired, 'receipt authentication');
    const source = [...data.similar, ...data.fallback].find(({ref}) => ref.uid === proof.uid);
    assert.ok(source, 'receipt must identify an approved practice fixture');
    expected.push(source.q);
  }
  assert.doesNotMatch(JSON.stringify({ questions:sameCards(body.questions) }),
    /qid_v1_|\.js|original\/|similar\/|비공개|fingerprint|session_id|manifest|reason|blocked|\.json|MIXED:|archive_file|student_token|sourceFile|sourceArchive|questionUid|release_payload|review_receipt|https?:\/\//i,
    'clear response must not expose private or source data');
  for (const [i,{no,content,choices,answer,solution}] of body.questions.entries()) {
    assert.equal(no, i + 1);
    assert.deepEqual({ content, choices, answer, solution }, expected[i]);
  }
}

test('a signed r1.js prefix is not a source path; an injected clear path and a forged receipt still fail', async t => {
  const f = fixture(t);
  f.issue();
  const [q] = await f.read({extra:'&original_no=1'});
  const scope = { studentId:'s', assignmentId:'submitted', sessionId:'sid' };
  const key = await reviewIdentityKey(f.env);
  // Restrict just the first 12 bits of a single test IV. Encryption, expiry
  // and authentication still use the actual receipt implementation.
  const random = crypto.getRandomValues.bind(crypto);
  const iv = t.mock.method(crypto, 'getRandomValues', bytes => {
    random(bytes);
    if (bytes.length === 12) { bytes[0] = 0x8e; bytes[1] = 0xc0 | (bytes[1] & 0x0f); }
    return bytes;
  });
  let proof;
  try {
    proof = await sealReviewIdentity(key, f.similar[0].ref.uid, { ...scope, originalNo:q.ssSrc, kind:q.ssKind }, q.ssKey);
  } finally { iv.mock.restore(); }
  assert.match(proof.ssReviewReceipt, /^r1\.js/);
  const check = patch => assertCardResponse({ questions:[{ ...q, ...proof, ...patch }] }, f, scope);
  await check({});
  await assert.rejects(check({ solution:'source.js' }), /clear response/);
  await assert.rejects(check({ content:'비공개' }), /clear response/);
  await assert.rejects(check({ ssReviewReceipt:'r1.js'+'A'.repeat(89) }), /receipt authentication/);
});

function fixture(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(dbText('schema.sql'));
  for (const file of ['20260916_archive2_question_bridge','20260929_archive_saved_papers','20261002_archive2_assignment_context',
    '20261002_archive2_paper_lifecycle_foundation','20261216_class_exam_answer_visibility','20261216_student_wrong_review_events'])
    db.exec(dbText('migrations/'+file+'.sql'));
  db.exec(`INSERT INTO classes(id,name,grade) VALUES ('c','합성 반','고1');
    INSERT INTO students(id,name,grade,status,student_pin) VALUES('s','가','고1','재원','1111'),('other','나','고1','재원','2222');
    INSERT INTO class_students(class_id,student_id) VALUES ('c','s'),('c','other');
    INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
      VALUES ('submitted','c','제출본','2026-12-01',2,'exams/original/unit/1.js');
    INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES('submitted','s');
    INSERT INTO exam_sessions(id,student_id,exam_title,question_count,class_id,archive_file,assignment_id)
      VALUES ('sid','s','제출본',2,'c','exams/original/unit/1.js','submitted');`);
  const run = (sql,...args) => db.prepare(sql).run(...args);
  const prepare = (sql,args=[]) => {
    const query = () => {
      const stmt = db.prepare(sql);
      const values = /\?\d+/.test(sql) ? [Object.fromEntries(args.map((x,i) => ['?'+(i+1),x]))] : args;
      return { stmt,values };
    };
    return { bind:(...params) => prepare(sql,params),
      async first() { const {stmt,values} = query(); return stmt.get(...values); },
      async all() { const {stmt,values} = query(); return {results:stmt.all(...values)}; },
      run() { const {stmt,values} = query(); return {meta:stmt.run(...values)}; }
    };
  };
  const data = assets();
  const { env, origins } = data;
  env.DB = { prepare, async batch(statements) { return Promise.all(statements.map(s => s.all())); } };
  for (const {ref} of origins) {
    run("INSERT INTO wrong_answers(session_id,question_id,student_id) VALUES('sid',?,'s')",String(ref.ordinal));
    run(`INSERT INTO assessment_result_items(session_id,assignment_id,student_id,class_id,order_no,result_status,source_archive_file,
      source_question_no,source_question_uid,source_question_ordinal,source_fingerprint,source_identity_status)
      VALUES('sid','submitted','s','c',?,'wrong',?,?,?,?,?,'VERIFIED')`, ref.ordinal,ref.file,ref.ordinal,ref.uid,ref.ordinal,ref.fingerprint);
  }
  function issue({ ref,q } = data.secret, restricted=true) {
    const id = randomUUID(), paper = randomUUID(), batch = randomUUID(), date = '2026-12-16';
    const file = 'MIXED:archive2-saved-'+paper+'-'+batch;
    const writeKey = sha(JSON.stringify(['c',date,file]));
    const requestHash = sha(JSON.stringify(['teacher','c',date,paper,batch,['s']]));
    const snapshot = { meta:{title:'연습',grade:'고1',questionUids:[ref.uid],qpp:4,sourceKind:'archive2-studio'},selectionFilters:{},
      questions:[{...q, questionUid:ref.uid, sourceArchiveFile:ref.file,sourceOrdinal:ref.ordinal,sourceFingerprint:ref.fingerprint}],
      bridgeRows:[{order_no:1,question_uid:ref.uid,source_archive_file:ref.file,source_question_ordinal:ref.ordinal,
        source_fingerprint:ref.fingerprint,resolution_status:'VERIFIED'}] };
    const hash = sha(stableStringify(snapshot));
    const { examOnly, afterRelease } = projectAnswerVisibilitySnapshot(snapshot,'연습');
    const output = { contractVersion:'archive2-output-envelope-v1',defaultMode:'exam',
      availableModes:restricted?['exam']:['exam','sol','ans'],qpp:4,includeQr:false,...(restricted?{}:{printHeaderOptions:{}}) };
    const context = { schemaVersion:'archive2-assignment-context-v1',content:{sourceKind:'saved-paper',savedPaperId:paper,snapshotHash:hash},
      output,assignment:{classId:'c',examDate:date,operation:'INITIAL_DISTRIBUTION',relatedAssignmentId:null,
        qrTarget:{identityKind:'ASSIGNMENT_ID'},assignmentWriteKey:writeKey,targetStudentIds:['s']} };
    const issued = {questions:snapshot.questions,meta:snapshot.meta};
    const seal = restricted ? sha(JSON.stringify([hash,requestHash,examOnly])) :
      sha(JSON.stringify(['연습',file,4,issued,snapshot.bridgeRows]));
    run(`INSERT INTO archive_saved_papers(id,owner_teacher_id,save_batch_id,part_index,part_count,title,grade,subject,question_count,
      snapshot_json,snapshot_hash,save_request_hash,source_index_version,schema_version,created_at)
      VALUES (?,'teacher',?,0,1,'연습','고1','수학',1,?,?,?,?,'archive-saved-paper-v1',datetime('now'))`,
      paper,batch,JSON.stringify(snapshot),hash,sha(paper),env.D09_RECOMMENDATIONS_CATALOG_VERSION);
    run(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file,source_type,
      mixed_payload_json,archive2_snapshot_hash,archive2_write_key,saved_paper_id)
      VALUES (?,'c','연습',?,1,?,?,?,?,?,?)`,
      id,date,file,restricted?'d09_restricted_v1':'mixed',restricted?examOnly:JSON.stringify(issued),seal,writeKey,paper);
    run("INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES(?,'s')",id);
    if (restricted) run("INSERT INTO class_exam_answer_visibility_v1(assignment_id,request_hash,release_payload_json) VALUES(?,?,?)",id,requestHash,afterRelease);
    run(`INSERT INTO class_exam_assignment_questions(assignment_id,order_no,question_uid,source_archive_file,source_question_ordinal,
      source_fingerprint,resolution_status) VALUES(?,1,?,?,?,?,'VERIFIED')`,id,ref.uid,ref.file,ref.ordinal,ref.fingerprint);
    run(`INSERT INTO archive2_assignment_context_snapshots(assignment_id,saved_paper_id,saved_paper_snapshot_hash,
      output_context_hash,assignment_context_hash,context_json) VALUES (?,?,?,?,?,?)`,
      id,paper,hash,sha(JSON.stringify(output)),sha(JSON.stringify(context.assignment)),JSON.stringify(context));
    return id;
  }
  async function read({sid='s',id='submitted',extra='',teacher=null,method='GET',status=200,
    headers={'X-Student-Token':sha(sid+':'+(sid==='s'?'1111':'2222')+':student-portal:v1')},notebook=false,offset=0,list=false,changes=0}={}) {
    const url = new URL('https://fixture.invalid/api/student-portal/' +
      (notebook?'exams?notebook_offset='+offset:list?'exams?list=1':'recommendations?assignment_id='+id) + '&student_id='+sid+extra);
    const before = db.prepare('SELECT total_changes() AS n').get().n;
    const res = await handleStudentPortal(new Request(url,{method,headers}),env,teacher,url.pathname.split('/').filter(Boolean),url);
    assert.equal(db.prepare('SELECT total_changes() AS n').get().n,before+changes,'no recommendation writes');
    assert.equal(res.status,status);
    assert.equal(res.headers.get('Cache-Control'),'private, no-store');
    const body = await res.json();
    if (notebook || list) return body;
    const grade = db.prepare("SELECT round_no,input_hash FROM exam_grade_projection WHERE sid='sid'").get();
    await assertCardResponse(body, data, { studentId:sid, assignmentId:id, sessionId:'sid',
      roundNo:grade?.round_no, inputHash:grade?.input_hash });
    return body.questions;
  }
  return { ...data, db, issue, run, read };
}

test('only the affected student receives server-selected cards, before release and before OMR', async t => {
  const f = fixture(t);
  assert.deepEqual(await f.read(),[]);
  assert.equal((await f.read({notebook:true})).review_recommendations_mode,undefined);
  const id = f.issue();
  const page = await f.read({notebook:true});
  assert.equal(page.review_recommendations_mode,'guarded-v1');
  assert.equal(page.review_protected_complete,false);
  assert.equal((await f.read({sid:'other',notebook:true})).review_recommendations_mode,undefined);
  const cards = await f.read();
  assert.deepEqual(cards.map(q => [q.no,q.ssSrc,q.ssKind]), [[1,1,'direct'],[2,1,'tpl'],[3,2,'direct'],[4,2,'pt']]);
  assert.deepEqual((await f.read({extra:'&original_no=2'})).map(q => q.ssSrc),[2,2]);
  const targets = await releaseScope(f.env,id);
  assert.equal(await commitAnswerRelease(f.env,targets,'teacher',true),true);
  const again = await f.read();
  assert.deepEqual(sameCards(again),sameCards(cards));
  assert.notEqual(again[0].ssReviewReceipt,cards[0].ssReviewReceipt);
  f.run("INSERT INTO exam_sessions(id,student_id,question_count,class_id,assignment_id) VALUES ('done','s',1,'c',?)",id);
  assert.deepEqual(await f.read(),[]);
  assert.equal((await f.read({notebook:true})).review_recommendations_mode,undefined);
});
test('no caller candidate, source, round, foreign paper, teacher, or pre-OMR discovery', async t => {
  const f = fixture(t), id = f.issue();
  for (const key of ['token','assignment_id','student_id','candidate','resumeUid','exclude','session_id','round_no','mode','uid','source'])
    assert.deepEqual(await f.read({extra:'&'+key+'=copy',status:400}),[]);
  for (const n of ['-1','0','1a','01','81','1&original_no=1'])
    assert.deepEqual(await f.read({extra:'&original_no='+n,status:400}),[]);
  assert.deepEqual(await f.read({id}),[]);
  assert.deepEqual(await f.read({sid:'other'}),[]);
  assert.deepEqual(await f.read({method:'POST',status:405}),[]);
  assert.deepEqual(await f.read({teacher:{id:'staff'},status:403}),[]);
  assert.deepEqual(await f.read({headers:{Authorization:'Bearer fake'},status:403}),[]);
  assert.deepEqual(await f.read({headers:{},status:401}),[]);
  assert.deepEqual(await f.read({extra:'&original_no=3'}),[]);
  assert.deepEqual(f.reads,[]);
});
test('overlap: exact held origin, protected child and plain paper family', async t => {
  const f = fixture(t);
  f.issue(f.similar[0]);
  f.issue(f.origins[1]);
  const cards = await f.read();
  assert.deepEqual(cards.map(q => [q.ssSrc,q.ssKind]),[[1,'tpl'],[1,'pt']]);
  f.run(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
      VALUES ('safe','c','다른 시험','2026-12-16',1,'exams/original/safe/4.js')`);
  f.run("INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES('safe','s')");
  assert.deepEqual(sameCards(await f.read()),sameCards(cards),'an unrelated, complete family is not a reason to close');
  f.run(`INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
      VALUES ('open','c','보호','2026-12-16',2,'exams/original/other/2.js')`);
  f.run("INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES('open','s')");
  assert.deepEqual(await f.read(),[]);
});
test('missing or altered bridge and unsupported scope are not retried in public mode', async t => {
  const f = fixture(t);
  const id = f.issue();
  assert.ok((await f.read()).length);
  f.run("UPDATE class_exam_assignment_questions SET source_fingerprint=? WHERE assignment_id=?",sha('tamper'),id);
  assert.deepEqual(await f.read(),[]);
  f.run('DELETE FROM class_exam_assignment_questions WHERE assignment_id=?',id);
  assert.deepEqual(await f.read(),[]);
  f.run('DELETE FROM class_exam_assignment_recipients WHERE assignment_id=?',id);
  for (let i=0;i<8;i++) f.issue();
  assert.equal((await f.read()).length,4);
  f.issue();
  assert.deepEqual(await f.read(),[]);
});
test('scope changes while loading, stale release, or disabled config cannot reuse cards', async t => {
  const f = fixture(t);
  f.issue();
  assert.ok((await f.read()).length);
  const original = f.env.D09_RECOMMENDATION_RELEASE.fetch;
  f.env.D09_RECOMMENDATION_RELEASE.fetch = () => Response.json({ manifest:sha('stale'),schemaVersion:'apmath-archive-public-data-v1' });
  assert.deepEqual(await f.read(),[]);
  let first = true;
  f.env.D09_RECOMMENDATION_RELEASE.fetch = req => {
    if (first) { first=false; f.run("DELETE FROM wrong_answers WHERE session_id='sid' AND question_id='1'"); }
    return original(req);
  };
  assert.deepEqual(await f.read({changes:1}),[]);
  assert.deepEqual(await f.read({extra:'&original_no=1'}),[]);
  assert.deepEqual((await f.read()).map(q => q.ssSrc),[2,2]);
  f.env.D09_RECOMMENDATIONS_ENABLED='false';
  assert.deepEqual(await f.read({status:404}),[]);
  assert.equal((await f.read({notebook:true})).review_recommendations_mode,undefined);
  assert.equal((await f.read({notebook:true})).review_protected_complete,false);
});

test('a hold outside the home list and two notebook pages is still enforced by the server', async t => {
  const f = fixture(t);
  const id = f.issue(f.similar[0]);
  f.db.exec(`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<151)
    INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,archive_file)
      SELECT 'dummy'||i,'c','완료'||i,'2026-12-18',1,'exams/original/test/'||i||'.js' FROM n;
    INSERT INTO class_exam_assignment_recipients(assignment_id,student_id)
      SELECT id,'s' FROM class_exam_assignments WHERE id LIKE 'dummy%';
    INSERT INTO exam_sessions(id,student_id,class_id,assignment_id,question_count)
      SELECT 'session'||id,'s','c',id,1 FROM class_exam_assignments WHERE id LIKE 'dummy%';`);
  const home = await f.read({list:true});
  assert.equal(home.exams.length,150);
  assert.equal(home.exams.some(x => x.assignment_id === id),false);
  const pages = [];
  let offset=0;
  while (offset != null) {
    const page = await f.read({notebook:true,offset});
    pages.push([page.review_protected_complete,page.review_recommendations_mode]);
    offset = page.notebook_next_offset;
  }
  assert.deepEqual(pages,[[true,undefined],[true,undefined],[false,'guarded-v1']]);
  const cards = await f.read({extra:'&original_no=1'});
  assert.deepEqual(cards.map(x => x.ssKind),['tpl','pt']);
  assert.ok(cards.every(q => q.content !== f.similar[0].q.content));
});
test('English active status on a previously authenticated session is supported, but not withdrawal or lost class', async t => {
  const f = fixture(t);
  f.issue();
  f.run("UPDATE students SET status='active' WHERE id='s'");
  assert.ok((await f.read()).length);
  f.run("UPDATE students SET status='퇴원' WHERE id='s'");
  assert.deepEqual(await f.read(),[]);
  f.run("UPDATE students SET status='재원' WHERE id='s'");
  f.run("DELETE FROM class_students WHERE student_id='s'");
  assert.deepEqual(await f.read(),[]);
});
test('current actual100 grade and withdrawn or stale head are distinct', async t => {
  const f = fixture(t);
  f.issue();
  f.run("INSERT INTO exam_grade_rubric VALUES ('submitted',1,2,'proof','fixture','{}')");
  for (const {ref} of f.origins) f.run("INSERT INTO exam_grade_line VALUES ('submitted',1,?,?,?,?,'objective',5000,'{}')",
    ref.ordinal,ref.uid,ref.file,ref.ordinal);
  f.db.exec(`INSERT INTO exam_grade_seal VALUES ('submitted',1,'sealed');
    INSERT INTO exam_grade_paper(a,mode,active_v) VALUES ('submitted','actual100',1);
    UPDATE exam_sessions SET grade_active=1 WHERE id='sid';
    INSERT INTO exam_grade_projection VALUES ('sid','submitted','s','sid',1,1,0,0,'fixture-input');
    INSERT INTO exam_grade_head(a,t,round_no,revision,state,edits_used,sid) VALUES ('submitted','s',1,1,'submitted',0,'sid');
    UPDATE assessment_result_items SET cap_x100=5000,earned_x100=0,score=0,max_score=50,is_correct=0,
      input_role='student',input_actor='s',input_at=datetime('now') WHERE session_id='sid';`);
  const cards=await f.read();
  assert.equal(cards.length,4);
  const grade={session_id:'sid',round_no:1,input_hash:'fixture-input'}, current=attempt(cards[0]);
  assert.equal((await practice(f,[current],{grade})).status,200,'current actual100 proof');
  f.run("UPDATE exam_grade_head SET round_no=2,revision=2");
  assert.deepEqual(await f.read(),[]);
  assert.equal((await (await practice(f,[current],{grade})).json()).code,'STALE_ROUND');
  f.run("UPDATE exam_grade_head SET round_no=1,state='withdrawn',sid=NULL,edits_used=1,revision=3");
  assert.deepEqual(await f.read(),[]);
});
test('verified normal mixed work protects only its rows; no fallback if its copy or bridge drifts', async t => {
  const f = fixture(t);
  const normal = f.issue(f.origins[1],false);
  const focus = () => f.read({extra:'&original_no=1'});
  assert.deepEqual(await focus(),[],'no D09: keep ordinary selection');
  assert.equal((await f.read({notebook:true})).review_recommendations_mode,undefined);
  f.issue();
  const cards = await focus();
  assert.deepEqual(cards.map(q => q.ssKind),['direct','tpl']);
  assert.deepEqual(await f.read({extra:'&original_no=2'}),[]);
  f.issue(f.similar[0],false);
  assert.deepEqual((await focus()).map(q => q.ssKind),['tpl','pt']);
  f.db.exec('SAVEPOINT unsigned');
  f.run("UPDATE class_exam_assignments SET mixed_payload_json='{}' WHERE id=?",normal);
  assert.deepEqual(await focus(),[]);
  f.db.exec('ROLLBACK TO unsigned;RELEASE unsigned;');
  f.run("UPDATE class_exam_assignment_questions SET source_question_ordinal=1 WHERE assignment_id=?",normal);
  assert.deepEqual(await focus(),[]);
});

function attempt(q,patch={}) {
  return { event_id:randomUUID(), original_no:q.ssSrc, original_uid:'w:'+q.ssSrc, question_uid:q.ssKey,
    kind:q.ssKind, attempted_at:new Date().toISOString(), outcome:'correct',
    ...(q.ssReviewAlias ? { review_alias:q.ssReviewAlias, review_receipt:q.ssReviewReceipt } : {}),
    ...patch };
}
const practice = (f,events,{studentId='s',assignmentId='submitted',sessionId='sid',grade}={}) => {
  const student_token=sha(studentId+':'+(studentId==='s'?'1111':'2222')+':student-portal:v1');
  const url = new URL('https://fixture.invalid/api/student-portal/wrong-review'+(events?'':'?student_id='+studentId));
  return handleStudentPortal(new Request(url,events?{method:'POST',body:JSON.stringify({
    student_id:studentId,student_token,assignment_id:assignmentId,session_id:sessionId,grade_scope:grade,events
  })}:{headers:{'X-Student-Token':student_token}}),f.env,null,url.pathname.split('/').filter(Boolean),url);
};

for (const firstGuarded of [false,true]) test('teacher credit and student journal identity survive mode switch ' + firstGuarded,async t => {
  const f=fixture(t);
  const oldUid=f.similar[0].ref.uid;
  const publicEvent=attempt({ssSrc:1,ssKey:oldUid,ssKind:'direct'});
  if (!firstGuarded) assert.equal((await practice(f,[publicEvent])).status,200);
  const hold=f.issue();
  const q=(await f.read({extra:'&original_no=1'}))[0];
  assert.equal(q.ssReviewAlias,'review:'+sha('student-review-alias-v1|'+oldUid));
  const protectedEvent=attempt(q);
  assert.equal((await practice(f,[protectedEvent])).status,200);
  if (firstGuarded) {
    f.run("UPDATE class_exam_assignments SET cancelled_at=datetime('now') WHERE id=?",hold);
    assert.deepEqual(await f.read(),[]);
    publicEvent.attempted_at=new Date(Date.now()+1000).toISOString();
    assert.equal((await practice(f,[publicEvent])).status,200);
  }
  assert.equal(f.db.prepare('SELECT COUNT(*) n FROM student_wrong_review_events WHERE question_uid=?').get(oldUid).n,2);
  const history=(await (await practice(f,null)).json()).events;
  const protectedHistory=history.find(e=>e.event_id===protectedEvent.event_id);
  assert.equal(protectedHistory.question_uid,q.ssKey);
  assert.equal(protectedHistory.review_alias,q.ssReviewAlias);
  assert.doesNotMatch(JSON.stringify(protectedHistory),new RegExp(oldUid+'|review_receipt|private_review_uid'));
  const summary=await teacherReview(f.env,{role:'admin'},{studentId:'s'});
  assert.equal(summary.available,true);
  assert.equal(summary.rows[0].practice_correct,2);
  assert.equal(summary.rows[0].fresh_correct,1);
});

test('private proof scope, absence, expiry and exact offline retries',async t => {
  const f=fixture(t);
  f.issue();
  const q=(await f.read({extra:'&original_no=1'}))[0], event=attempt(q);
  const s={studentId:'s',assignmentId:'submitted',sessionId:'sid',originalNo:1,kind:'direct'};
  const key=await reviewIdentityKey(f.env);
  for (const patch of [{kind:'tpl'},{original_no:2,original_uid:'w:2'},{question_uid:'guarded:'+sha('another')},
      {review_alias:'review:'+sha('wrong')},{review_receipt:'r1.'+'A'.repeat(91)}]) {
    assert.equal((await practice(f,[{...event,...patch}])).status,409);
  }
  for (const bind of [{studentId:'other'},{assignmentId:'other'},{sessionId:'other'},{roundNo:2,inputHash:'obsolete'}]) {
    const bad=await sealReviewIdentity(key,f.similar[0].ref.uid,{...s,...bind},q.ssKey);
    assert.equal((await practice(f,[attempt({...q,...bad})])).status,409);
  }
  assert.equal((await practice(f,[{...event,review_receipt:undefined}])).status,400);
  assert.equal(f.db.prepare('SELECT COUNT(*) n FROM student_wrong_review_events').get().n,0);
  const receipt=await sealReviewIdentity(key,f.similar[0].ref.uid,s,q.ssKey,Date.now()-REVIEW_RECEIPT_TTL_MS-1000);
  const expired={ ...event,review_receipt:receipt.ssReviewReceipt };
  assert.equal((await (await practice(f,[expired])).json()).code,'REVIEW_PROOF_EXPIRED');
  assert.equal((await practice(f,[event])).status,200);
  assert.equal((await practice(f,[expired])).status,200,'exact accepted row, even after expiry');
  f.env.D09_RECOMMENDATIONS_REVIEW_KEY=sha('rotate fixture only');
  assert.equal((await practice(f,[event])).status,200,'exact accepted row, even after key rotation');
  assert.equal((await practice(f,[{...event,event_id:randomUUID()}])).status,409);
  f.run("DELETE FROM class_students WHERE class_id='c' AND student_id='s'");
  assert.equal((await practice(f,[event])).status,409,'retained ownership is required at retry');
  assert.equal(f.db.prepare('SELECT COUNT(*) n FROM student_wrong_review_events').get().n,1);
});

test('unconfigured identity key leaves ordinary practice unchanged and guarded route closed',async t => {
  const f=fixture(t);
  f.issue();
  delete f.env.D09_RECOMMENDATIONS_REVIEW_KEY;
  assert.equal((await f.read({notebook:true})).review_recommendations_mode,undefined);
  assert.deepEqual(await f.read({status:404}),[]);
  assert.equal((await practice(f,[attempt({ssSrc:1,ssKey:f.similar[0].ref.uid,ssKind:'direct'})])).status,200);
});
