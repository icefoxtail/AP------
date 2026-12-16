import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import growth from '../apmath/js/archive-counsel-growth.js';
import { handleCounselReports } from '../apmath/worker-backup/worker/routes/counsel-reports.js';

const context = { session_id: 'sa', student_id: 'a', assignment_id: 'current' };
const teacher = { role: 'teacher', id: 'teacher' };
function fixture() {
  const sql = new DatabaseSync(':memory:');
  sql.exec(readFileSync(new URL('../apmath/worker-backup/worker/schema.sql', import.meta.url), 'utf8'));
  sql.exec(`
    ALTER TABLE class_exam_assignments ADD COLUMN cancelled_at TEXT;
    INSERT INTO teacher_classes VALUES ('teacher','room');
    INSERT INTO class_students VALUES ('room','a'),('room','b');
  `);
  const paper = (id, date, clinic = false, room = 'room') => {
    sql.prepare('INSERT INTO class_exam_assignments(id,class_id,exam_title,exam_date,question_count,mixed_payload_json) VALUES(?,?,?,?,4,?)')
      .run(id, room, id, date, clinic ? JSON.stringify({ meta: { clinicRecommendationAssessment:
        { schemaVersion: 'apms-clinic-recommendation-assessment-v1', kind: 'FOLLOW_UP', recommendationMode: 'same_uid' } } }) : '');
    sql.prepare('INSERT INTO class_exam_assignment_recipients(assignment_id,student_id) VALUES(?,?)').run(id,'a');
  };
  const attempt = (id, assignment, student, outcomes, stamp = '2026-12-16 01:00:00', room = 'room') => {
    sql.prepare('INSERT INTO exam_sessions(id,assignment_id,class_id,student_id,question_count,created_at) VALUES(?,?,?,?,4,?)')
      .run(id, assignment, room, student, stamp);
    outcomes.forEach((mark,index) => sql.prepare(
      'INSERT INTO assessment_result_items(session_id,assignment_id,class_id,student_id,order_no,result_status) VALUES(?,?,?,?,?,?)')
      .run(id,assignment,room,student,index+1,mark));
  };
  paper('current','2026-12-16');
  attempt('sa','current','a',['correct','wrong','partial','unchecked']);
  attempt('sb','current','b',['wrong','wrong','wrong','wrong']);
  const db = { prepare(query) {
    const stmt = sql.prepare(query);
    const wrap = args => {
      const bound = query.includes('?1') ? [Object.fromEntries(args.map((v,i) => ['?' + (i+1),v]))] : args;
      return { first: () => stmt.get(...bound), all: () => ({ results: stmt.all(...bound) }) };
    };
    return { ...wrap([]), bind: (...args) => wrap(args) };
  } };
  async function get(ids = context, actor = teacher) {
    const url = new URL('https://local.invalid/api/counsel-reports/growth?' + new URLSearchParams(ids));
    const reply = await handleCounselReports(new Request(url), {DB:db}, actor, ['api','counsel-reports','growth'], url);
    return { code: reply.status, value: await reply.json(), cache: reply.headers.get('cache-control') };
  }
  return {sql, paper, attempt, get};
}

test('두 기간 경계, 첫 유효 제출, 미응시·부분점수·미확인, 일반 시험과 클리닉을 분리한다', async () => {
  const {sql, paper, attempt, get} = fixture();
  paper('old','2026-10-21');
  paper('prev','2026-10-22');
  paper('prevEnd','2026-11-18');
  paper('first','2026-11-19');
  paper('tomorrow','2026-12-17');
  paper('clinic','2026-12-15', true);
  paper('cancel','2026-12-15');
  paper('excluded','2026-12-15');
  paper('replaced','2026-12-15');
  paper('notAssigned','2026-12-15');
  paper('different','2026-12-15', false, 'other');
  sql.exec(`
    UPDATE class_exam_assignments SET cancelled_at='2026-12-12' WHERE id='cancel';
    DELETE FROM class_exam_assignment_recipients WHERE assignment_id='notAssigned';
    INSERT INTO class_exam_assignment_exclusions(assignment_id,student_id) VALUES ('excluded','a');
    INSERT INTO class_exam_assignment_lifecycle_events(event_id,assignment_id,related_assignment_id,actor_teacher_id,operation,operation_identity)
      VALUES ('event','current','replaced','teacher','REPLACEMENT_ASSIGNMENT','identity');
  `);
  attempt('second','current','a',['correct','correct','correct','correct'],'2026-12-16 01:01:00');
  attempt('prev','prev','a',['correct','wrong','wrong','wrong']);
  attempt('first','first','a',['wrong','correct']);
  attempt('clinic','clinic','a',['correct','correct','correct','wrong']);
  const reply = await get();
  assert.equal(reply.code,200);
  assert.equal(reply.cache,'private, no-store');
  assert.ok(growth.matches(reply.value,context));
  const { current, previous } = reply.value.growth;
  assert.deepEqual([current.from,current.through,previous.from,previous.through],['2026-11-19','2026-12-16','2026-10-22','2026-11-18']);
  assert.deepEqual(current.exam, { submitted:2, absent:0, correct:2, wrong:2, partial:1, unchecked:3, incomplete:0 });
  assert.deepEqual(previous.exam,{ submitted:1, absent:1, correct:1, wrong:3, partial:0, unchecked:0, incomplete:0 });
  assert.deepEqual(current.clinic,{ submitted:1, absent:0, correct:3, wrong:1, partial:0, unchecked:0, incomplete:0 });
  assert.match(growth.trend(reply.value.growth,'exam'),/^\+25%p/);
  assert.equal(growth.trend(reply.value.growth,'clinic'),'비교 자료 부족');
});

test('반·담당 학생·배정·응시와 결과 문항의 소유자가 일치해야 하고 다른 학생의 답이나 개인정보를 응답하지 않는다', async () => {
  const {sql, get} = fixture();
  assert.equal((await get(context,null)).code,401);
  assert.equal((await get(context,{ role:'student',id:'a' })).code,403);
  assert.equal((await get(context,{ ...teacher,id:'other' })).code,403);
  assert.equal((await get({ ...context,student_id:'b' })).code,404);
  assert.equal((await get({ ...context,assignment_id:'bad' })).code,404);
  const b = { ...context,student_id:'b',session_id:'sb' };
  const student = (await get(b)).value;
  assert.equal(student.growth.current.exam.wrong,4);
  assert.equal(growth.matches(student,context),false);
  assert.doesNotMatch(JSON.stringify(student),/answer|metadata|class_id|student_name|exam_title|contact|\bsa\b/);
  sql.exec("UPDATE assessment_result_items SET student_id='b' WHERE session_id='sa' AND order_no=1");
  assert.equal((await get()).value.growth.current.exam.correct,0);
  sql.exec("DELETE FROM class_students WHERE student_id='a'");
  assert.equal((await get()).code,403);
  assert.equal((await get(context,{role:'admin'})).code,200);
  sql.exec("UPDATE class_exam_assignments SET cancelled_at='2026-12-12' WHERE id='current'");
  assert.equal((await get(b)).code,403);
});

test('불명확한 첫 제출과 초과 범위는 표본으로 덮지 않는다', async () => {
  const {paper,attempt,get} = fixture();
  attempt('duplicate','current','a',['correct','correct','correct','correct']);
  const row = (await get()).value.growth.current.exam;
  assert.equal(row.incomplete,1);
  assert.equal(row.correct + row.wrong,0);
  for(let i=0;i<120;i++) paper('extra'+i,'2026-12-02');
  const truncated = (await get()).value.growth;
  assert.equal(truncated.status,'limit');
  assert.equal(truncated.current,undefined);
});

const entry = {
  session: { studentId:'a',id:'sa' },
  pack: { assignment: { id:'current',classId:'room',className:'합성반',date:'2026-12-16' }, submitted:[{studentId:'a'}] },
  marks: ['wrong','wrong','correct','unchecked','partial'],
  questions: [{no:1,questionUid:'u1',type:'함수'},{no:2,questionUid:'u2',type:'<script>'},{no:3},{no:4},{no:5}]
};
const first = {
  ...context, result_source:'student_practice', original_no:1,original_uid:'u1', original_attempts:2,original_correct:1,
  practice_attempts:3,practice_correct:2,fresh_attempts:2,fresh_correct:1,unknown_count:1,wrong_count:1
};
const second = { ...first, original_no:2, original_uid:'u2', original_correct:0, unknown_count:0, wrong_count:3 };
const legacy = {
  self_study_available:true,
  self_study:[{student_id:'a',assignment_id:'current',class_id:'room',kind:'wrong',total:2,
    items:[{k:'u1',u:'u1',src:1,r:'c',n:3},{k:'w:2',src:2,r:'u',n:4}]},
    {student_id:'b',assignment_id:'current',class_id:'room',kind:'wrong',total:1,items:[{k:'w:2',src:2,r:'w',n:1}]}]
};

test('기존 자습표 최신 답으로 첫 시도, 반복 오답을 추측하지 않고 재응시 연결이 모호하면 집계하지 않는다', () => {
  const stats = growth.analyze(entry,legacy);
  assert.deepEqual(stats.latest,{correct:1,counted:1});
  assert.equal(stats.fresh.counted+stats.repeated.counted,0);
  assert.ok(!stats.journal && stats.latestUnknown === 1);
  const emptyJournal = growth.analyze(entry,{...legacy,review_available:true,review:[]});
  assert.match(growth.memo(entry,emptyJournal),/자습으로 다시 푼/);
  const ambiguous = {...entry, pack:{...entry.pack,submitted:[{studentId:'a'},{studentId:'a'}]}};
  assert.equal(growth.analyze(ambiguous,legacy).latest.counted,0);
  const html = growth.panel(entry,legacy,{status:'error'},s=>s.replaceAll('<','&lt;'),true);
  assert.ok(html.includes('다시 조회') && html.includes('미확인') && !html.includes('<script>'));
});

test('선택 응시의 교사용 복습 집계만 사용한다. 모르는 답의 분류를 증명할 수 없는 분모는 제외한다', () => {
  const data = { ...legacy,review_available:true,review:[first,second,
    {...second,student_id:'b'},{...first,session_id:'old'},{...first,assignment_id:'other'},
    {...first,original_no:3},{...first,original_no:4},{...first,original_no:5},{...second,original_uid:'wrong-source'}] };
  const stats = growth.analyze(entry,data);
  assert.deepEqual(stats.original,{correct:1,counted:2});
  assert.deepEqual(stats.fresh,{correct:1,counted:2}); // first's one unknown could be either original or fresh
  assert.deepEqual(stats.repeated,{correct:1,counted:2});
  assert.deepEqual(stats.next[0].nos,[2]);
  assert.equal(stats.unknown,1);
  assert.match(growth.memo(entry,stats),/유사문항은 2개 중 1개/);
  const allFresh = {...first,original_attempts:0,original_correct:0,practice_attempts:2,practice_correct:1,wrong_count:0};
  const known = growth.analyze(entry,{review_available:true,review:[allFresh]});
  assert.deepEqual(known.fresh,{correct:1,counted:1});
  assert.equal(known.repeated.correct,0);
  const dup = growth.analyze(entry,{review_available:true,review:[second,second]});
  assert.equal(dup.repeated.counted,0);
});

test('개별 오답 클리닉은 학생·반·활성 배부만 집계하고 미제출과 표시 미확인을 오답으로 간주하지 않는다', async () => {
  const {sql,get} = fixture();
  assert.equal((await get()).value.growth.current.packets,undefined);
  sql.exec(`
    CREATE TABLE wrong_clinic_sets(id,status,created_at);
    CREATE TABLE wrong_clinic_packets(set_id,recipient_student_id,recipient_class_id,status,created_at,is_submitted,item_count,review_saved_at,review_wrong_ids_json);
    INSERT INTO wrong_clinic_sets VALUES ('set','active','2026-12-15 23:59:59'),('old','active','2026-11-18 23:59:59'),('off','deleted','2026-12-15');
    INSERT INTO wrong_clinic_packets VALUES
      ('set','a','room','active',NULL,1,5,'2026-12-16','[2,4]'),
      ('set','a','room','active',NULL,1,5,'2026-12-16','[7]'),
      ('set','a','room','active',NULL,0,5,NULL,NULL),
      ('old','a','room','active',NULL,1,5,'2026-12-16','[]'),
      ('set','b','room','active',NULL,1,5,'2026-12-16','[1]'),
      ('set','a','other','active',NULL,1,5,'2026-12-16','[1]'),
      ('off','a','room','active',NULL,1,5,'2026-12-16','[1]'),
      ('set','a','room','deleted',NULL,1,5,'2026-12-16','[1]');
  `);
  const reply = await get();
  assert.ok(growth.matches(reply.value,context));
  const {current,previous} = reply.value.growth;
  assert.deepEqual(current.packets,{issued:3,submitted:2,reviewed:1,marked:2,items:5});
  assert.deepEqual(previous.packets,{issued:1,submitted:1,reviewed:1,marked:0,items:5});
  assert.equal(current.exam.wrong,1);
  assert.match(growth.panel(entry,legacy,reply.value.growth,s=>s,true),/오답 표시 2\/5문항/);
});

test('오답과 모르겠음이 같은 묶음에 있어도 원본·새 유사의 실제 분모를 보존한다', () => {
  const mixed = { ...first, original_attempts:1,original_correct:0,practice_attempts:4,practice_correct:2,
    fresh_attempts:3,fresh_correct:1,wrong_count:2,unknown_count:1,original_unknown:0,fresh_unknown:1 };
  const observe = row => growth.analyze(entry, { ...legacy, review_available:true, review:[row] });
  const exact = observe(mixed);
  assert.deepEqual(exact.original,{correct:0,counted:1});
  assert.deepEqual(exact.fresh,{correct:1,counted:2});
  assert.deepEqual(exact.repeated,{correct:1,counted:1});
  assert.equal(exact.unknown,1);
  assert.equal(exact.uncertain,0);
  assert.equal(exact.next[0].pending,1);
  assert.doesNotMatch(growth.memo(entry,exact),/모두 맞혔습니다/);
  assert.match(growth.memo(entry,exact),/유사문항은 2개 중 1개/);
  const other = observe({...mixed,original_unknown:1,fresh_unknown:0});
  assert.equal(other.original.counted,0);
  assert.deepEqual(other.fresh,{correct:1,counted:3});
  for (const malformed of [{original_unknown:1},{fresh_unknown:-1},{fresh_unknown:0},{fresh_unknown:null}]) {
    const invalid = observe({...mixed,...malformed});
    assert.equal(invalid.fresh.counted,0);
    assert.equal(invalid.uncertain,1);
  }
});

test('취소 이력만 남은 출제도 최근 정답률과 미응시 분모에서 제외한다', async () => {
  const {sql,paper,attempt,get} = fixture();
  paper('cancel-history','2026-12-10');
  attempt('cancel-s','cancel-history','a',['correct','correct','correct','correct']);
  sql.exec(`INSERT INTO class_exam_assignment_lifecycle_events(event_id,assignment_id,actor_teacher_id,operation,operation_identity)
    VALUES ('c','cancel-history','teacher','CANCEL','cancel-history')`);
  const {current} = (await get()).value.growth;
  assert.deepEqual(current.exam, {submitted:1,absent:0,correct:1,wrong:1,partial:1,unchecked:1,incomplete:0});
});
