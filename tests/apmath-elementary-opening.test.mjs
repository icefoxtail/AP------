import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { classMembershipSql } from '../apmath/worker-backup/worker/helpers/elementary.js';
import { resolveApmathWorkspaceTeacher } from '../apmath/worker-backup/worker/helpers/apmath-permissions.js';
import { handleTimetableVersions, runScheduledTimetableActivation } from '../apmath/worker-backup/worker/routes/timetable-versions.js';
import { handleStudents } from '../apmath/worker-backup/worker/routes/students.js';
import { handleClasses } from '../apmath/worker-backup/worker/routes/classes.js';
import { handleAttendanceHomework } from '../apmath/worker-backup/worker/routes/attendance-homework.js';
import { handleClassTimeSlots } from '../apmath/worker-backup/worker/routes/class-time-slots.js';
import { handleEnrollments } from '../apmath/worker-backup/worker/routes/enrollments.js';
import { handleStudentPortal } from '../apmath/worker-backup/worker/routes/student-portal.js';

const root = new URL('../apmath/worker-backup/worker/', import.meta.url);
const migrations = ['20260506_attendance_meta','20260518_timetable_versions_foundation',
  '20260520_timetable_version_student_assignments','20260520_timetable_version_classes_foundation',
  '20261209_rollover_cohorts','20261209_timetable_editable_year','20261211_rollover_roster_teachers'];
const actor = {id:'t01',name:'박준성',role:'teacher'};
const other = {id:'t02',name:'담당가',role:'teacher'};
const ops = {headers: new Headers({Authorization:'Bearer local-test', 'X-APMS-Workspace':'operations'})};
const schedule = (room, start='15:10', end='16:40') => ['mon','wed','fri'].map(day_of_week =>
  ({day_of_week, start_time:start, end_time:end, room_name:room}));
const lesson = (teacher_name='담당가',room='101') => ({name:'초6'+room,grade:'초6',subject:'수학',
  teacher_name,slots:schedule(room),timetable_cell_create:true});
const student = class_id => ({name:'가상학생',grade:'초6',school_name:'가상초',class_id,onboarding_started_at:'2027-01-11'});

async function setup(t) {
  t.mock?.timers.enable({apis:['Date'],now:Date.parse('2026-12-18T09:00Z')});
  const db = new DatabaseSync(':memory:');
  t.after(()=>db.close());
  const sql = file => db.exec(readFileSync(new URL(file,root),'utf8'));
  sql('schema.sql');
  for (const name of migrations) sql('migrations/'+name+'.sql');
  db.exec(`
    INSERT INTO teachers(id,name,login_id,password_hash,role) VALUES
      ('t01','박준성','fixture1','stub','teacher'),('t02','담당가','fixture2','stub','teacher'),
      ('t03','담당나','fixture3','stub','teacher'),('t04','박준성','fixture4','stub','teacher');
    INSERT INTO timetable_versions(id,school_year,title,status) VALUES('current',2026,'운영','active');
  `);
  db.exec("INSERT INTO staff_permissions(id,teacher_id,branch,permission_key,allowed) VALUES('fixture_ops','t01','apmath','apms.all_master',1);");
  const get = (s,...v)=>db.prepare(s).get(...v);
  const execute = ({query,args})=>{
    const stmt = db.prepare(query);
    if (stmt.columns().length) return {results:stmt.all(...args)};
    return {success:true,meta:{changes:stmt.run(...args).changes}};
  };
  const prepare = (query,args=[])=>({
    query,args, bind:(...v)=>prepare(query,v.map(x=>x??null)),
    async first(){return get(query,...args) || null;},
    async all(){return execute(this);},async run(){return execute(this);}
  });
  const env = {DB:{prepare,async batch(statements){
    db.exec('BEGIN');
    try {
      const result=statements.map(execute);
      db.exec('COMMIT');
      return result;
    } catch(err){db.exec('ROLLBACK');throw err;}
  }}};
  const manager = await resolveApmathWorkspaceTeacher(ops,env,actor);
  const routes = {students:handleStudents, classes:handleClasses, enrollments:handleEnrollments,
    'timetable-versions':handleTimetableVersions,'class-time-slots':handleClassTimeSlots};
  const call = async(method,resource,data={},who=manager)=>{
    const url=new URL('https://local.test/api/'+resource);
    const parts=url.pathname.split('/').slice(1);
    const result=await (routes[parts[1]] || handleAttendanceHomework)({method},env,who,parts,url,data);
    const content=await result.json();
    return {...content,code:result.status};
  };
  async function draft(year=2027){
    const result=await call('POST','timetable-versions/create-next-draft',{school_year:year,effective_from:year+'-01-11'});
    assert.equal(result.code,200);
    return 'timetable-versions/'+result.timetable_version.id;
  }
  return {db,get,env,call,draft,manager};
}

test('인증된 박준성 운영 탭만 전체 관리, 일반 탭·동명이인·명시적 권한 취소 보호',async t=>{
  const {db,get,env,manager}=await setup(t);
  assert.equal(manager.role,'admin');
  assert.equal(manager.account_role,'teacher');
  assert.equal(get('SELECT count(*) n FROM staff_permissions').n,1);
  assert.equal((await resolveApmathWorkspaceTeacher(ops,env,{...actor,id:'t04'})).role,'teacher');
  assert.equal((await resolveApmathWorkspaceTeacher({headers:new Headers()},env,actor)).role,'teacher');
  for (const headers of [{Authorization:'Bearer local-test'},{'X-APMS-Workspace':'operations'}]) {
    assert.equal((await resolveApmathWorkspaceTeacher({headers:new Headers(headers)},env,actor)).role,'teacher');
  }
  db.exec("UPDATE staff_permissions SET allowed=0 WHERE teacher_id='t01'");
  assert.equal(get("SELECT allowed FROM staff_permissions WHERE teacher_id='t01'").allowed,0);
  assert.equal((await resolveApmathWorkspaceTeacher(ops,env,actor)).role,'teacher');
});

test('두 초6 빈 반을 1/11에 한 번 적용하고 당일 등록, 포털, 출결, 2028 승급을 연결한다',async t=>{
  const {db,get,env,call,draft}=await setup(t);
  const v=await draft();
  for(const [name,room] of [['담당가','101'],['담당나','102']]){
    const c=await call('POST',v+'/classes/draft-create',lesson(name,room));
    assert.equal(c.code,200,JSON.stringify(c));
    assert.equal(c.timetable_version_slots.length,3);
    assert.equal(c.class.schedule_days,'1,3,5');
    assert.equal((await call('POST',v+'/students/draft-create',student(c.class.id))).code,409);
  }
  assert.equal((await call('GET',v)).timetable_classes.length,2);
  assert.equal((await call('PATCH',v,{status:'scheduled'})).code,200);
  assert.equal((await runScheduledTimetableActivation(env,new Date('2027-01-10T14:59Z'))).due_count,0);
  assert.equal(get('SELECT count(*) n FROM classes').n,0);
  const go=()=>runScheduledTimetableActivation(env,new Date('2027-01-10T15:05Z'));
  assert.equal((await go()).results[0].success,true);
  assert.equal((await go()).due_count,0);
  assert.equal(get('SELECT COUNT(*) n FROM teacher_classes').n,2);
  assert.equal(get('SELECT COUNT(*) n FROM class_students').n,0);
  assert.equal(get("SELECT COUNT(*) n FROM class_time_slots WHERE start_time='15:10' AND end_time='16:40'").n,6);
  const a=get("SELECT class_id FROM teacher_classes WHERE teacher_id='t02'").class_id;
  t.mock.timers.setTime(Date.parse('2027-01-11T02:00:00Z'));
  const payload=student(a);
  assert.equal((await call('POST','students',payload,actor)).code,403);
  assert.equal((await call('POST','students',{...payload,grade:''})).code,400);
  assert.equal((await call('POST','students',{...payload,grade:'중1'})).code,400);
  assert.equal((await call('POST','students',{...payload,onboarding_started_at:'2027-01-12'})).code,400);
  const st=await call('POST','students',{...payload,middle_entry_year:2027});
  assert.equal(st.code,200,JSON.stringify(st));
  assert.equal(st.student.grade,'초6');
  assert.match(st.student.student_pin,/^8\d{3}$/);
  assert.equal((await call('POST','students',payload,other)).duplicate_ignored,true);
  assert.equal(get('SELECT count(*) n FROM student_entry_cohorts').n,0);
  assert.equal(get("SELECT count(*) n FROM student_enrollments WHERE start_date='2027-01-11' AND status='active'").n,1);
  const signIn=()=>handleStudentPortal({method:'POST',json:async()=>({name:payload.name,pin:st.student.student_pin})},env,null,
    ['api','student-portal','auth'],new URL('https://local.test'));
  assert.equal((await (await signIn()).json()).student.grade,'초6');
  const record={studentId:st.id,date:'2027-01-11',status:'등원'};
  assert.equal((await call('PATCH','attendance',{...record,date:'2027-01-08'})).code,409);
  assert.equal((await call('PATCH','attendance',{...record,date:'2027-01-08'},actor)).code,403);
  assert.equal((await call('PATCH','attendance',record,actor)).code,403);
  assert.equal((await call('PATCH','attendance',{...record,status:'결석'},other)).code,200);
  const confirm=(resource,entry)=>call('POST',resource+'-batch',{class_id:a,date:entry.date,entries:[entry],only_unrecorded:true});
  assert.equal((await confirm('attendance',record)).confirmed,0);
  assert.equal(get('SELECT status FROM attendance').status,'결석');
  assert.equal((await confirm('homework',{...record,status:'완료'})).confirmed,1);
  await call('PATCH','homework',{...record,status:'미완료'});
  assert.equal((await confirm('homework',{...record,status:'완료'})).confirmed,0);
  assert.equal(get('SELECT status FROM homework').status,'미완료');
  const wed={...record,date:'2027-01-13'};
  t.mock.timers.tick(2*86400000);
  await call('PATCH','attendance',{studentId:st.id,date:wed.date,tags:'지각'});
  assert.equal((await confirm('attendance',wed)).confirmed,0);
  assert.equal((await call('PATCH','students/'+st.id,{onboarding_started_at:'2027-01-13'})).code,409);
  const next=await draft(2028);
  const prev=await call('GET',next+'/rollover-preview');
  assert.equal(prev.students[0].next_grade,'중1');
  assert.match(prev.issues.join(' '),/중1 수업 시간/);
  for(const c of prev.classes){
    assert.equal((await call('POST',next+'/slots/replace-class-slots',
      {class_id:c.id,slots:schedule(c.name,'16:50','18:20')})).code,200);
  }
  const act=await call('POST',next+'/activate');
  assert.equal(act.code,200,JSON.stringify(act));
  assert.equal(get('SELECT grade FROM students WHERE id=?',st.id).grade,'중1');
  assert.equal(get('SELECT middle_entry_year FROM student_entry_cohorts WHERE student_id=?',st.id).middle_entry_year,2028);
  assert.equal((await (await signIn()).json()).student.grade,'중1');
  const latest=get('SELECT class_id FROM class_students WHERE student_id=?',st.id);
  const another=await call('POST','students',{...student(latest.class_id),name:'신입',grade:'중1',middle_entry_year:2028});
  assert.match(another.student.student_pin,/^8\d{3}$/);
  assert.notEqual(another.student.student_pin,st.student.student_pin);
});

test('초등 편성은 다른 부서와도 교사·강의실 충돌을 검사하고 같은 반 중복을 방지한다',async t=>{
  const {get,call,draft}=await setup(t);
  const v=await draft();
  const add=body=>call('POST',v+'/classes/draft-create',body);
  const middle=await add({...lesson('담당가'),name:'중1A',grade:'중1',slots:schedule('101','16:50','18:20')});
  assert.equal(middle.code,200);
  const c=await add(lesson());
  assert.equal(c.code,200);
  assert.equal((await add(lesson())).code,409);
  assert.equal((await add(lesson('담당나',' 101 '))).code,409);
  const high={...lesson('담당나'),name:'고1A',grade:'고1',slots:schedule('101','16:39','18:39')};
  assert.equal((await add(high)).code,409);
  high.slots=schedule('101','16:40','18:40');
  assert.equal((await add(high)).code,200);
  const check=await call('POST',v+'/scan-preview');
  assert.equal(check.adjacent,3);
  assert.equal(check.counts.total,0);
  const save=body=>call('POST',v+'/slots/save-class-slot',{class_id:c.class.id,...body});
  const mon=c.timetable_version_slots.find(s=>s.day_of_week==='mon');
  const wed=c.timetable_version_slots.find(s=>s.day_of_week==='wed');
  assert.equal((await save({...mon,slot_id:mon.id,day_of_week:'wed'})).code,409);
  assert.equal((await save({slot_id:wed.id,remove:true})).code,200);
  assert.equal((await call('PATCH',v,{status:'scheduled'})).code,409);
  const request={...wed,slot_request_id:'opening-primary-request'};
  assert.equal((await save(request)).code,200);
  assert.equal((await save(request)).code,200);
  assert.equal((await save({...request,slot_request_id:'second-distinct-request'})).code,409);
  assert.equal(get('SELECT COUNT(*) n FROM timetable_version_slots WHERE version_class_id=?',c.class.id).n,3);
  assert.equal((await call('PATCH',v,{status:'scheduled'})).code,200);
});

test('운영 반 생성·수정은 담당과 요일 요약을 함께 변경하며 실패하면 전부 되돌린다',async t=>{
  const {db,get,call}=await setup(t);
  assert.equal((await call('POST','classes',lesson(),actor)).code,403);
  assert.equal((await call('POST','classes',lesson('박준성'))).code,409,'동명이인 담당 자동 연결 금지');
  const add=await call('POST','classes',lesson());
  assert.equal(add.code,200);
  assert.equal((await call('POST','classes',lesson('담당나'))).code,409);
  db.exec("INSERT INTO classes(id,name,grade,teacher_name,is_active) VALUES('secondary','중2수학','중2','담당가',1)");
  assert.equal((await call('POST','class-time-slots',{class_id:'secondary',day_of_week:'1,3,5',
    start_time:'15:15',end_time:'16:45',room_name:'별관'})).code,409);
  const edit=changes=>call('PATCH','classes/'+add.id,{...lesson(),...changes});
  assert.equal((await edit({slots:schedule('101').slice(1)})).code,409);
  const slots=schedule('102');slots[1].end_time='16:35';
  const changed=await edit({teacher_name:'담당나',slots});
  assert.equal(changed.code,200);
  assert.match(changed.class.time_label,/수 15:10~16:35/);
  assert.equal(get('SELECT teacher_id FROM teacher_classes').teacher_id,'t03');
  assert.equal((await call('POST','class-time-slots/replace-class-slots',{class_id:add.id,slots})).code,409);
  db.exec("CREATE TRIGGER test_fail BEFORE INSERT ON class_time_slots WHEN new.day_of_week='fri' BEGIN SELECT RAISE(ABORT,'test fail'); END");
  await assert.rejects(edit({teacher_name:'담당가'}),/test fail/);
  assert.equal(get('SELECT teacher_id FROM teacher_classes').teacher_id,'t03');
  assert.equal(get('SELECT count(*) n FROM class_time_slots WHERE room_name=?','102').n,3);
});

test('서로 다른 계정의 동시 생성 요청이 같은 초등 시간을 중복 생성하지 않는다',async t=>{
  const {get,call,draft}=await setup(t);
  const v=await draft();
  const create=who=>call('POST',v+'/classes/draft-create',lesson(),who);
  assert.deepEqual((await Promise.all([create(actor),create(other)])).map(r=>r.code).sort(),[200,409]);
  assert.equal(get('SELECT count(*) n FROM timetable_version_classes').n,1);
  assert.equal(get('SELECT count(*) n FROM timetable_version_slots').n,3);
  const add=()=>call('POST','classes',lesson());
  assert.deepEqual((await Promise.all([add(),add()])).map(r=>r.code).sort(),[200,409]);
  assert.equal(get('SELECT count(*) n FROM classes').n,1);
  assert.equal(get('SELECT count(*) n FROM class_time_slots').n,3);
});

test('박준성 운영 계정에서 적용일을 예약 후 변경하면 최신 날짜에만 적용한다',async t=>{
  const {get,call,draft,env}=await setup(t);
  const v=await draft();
  const c=await call('POST',v+'/classes/draft-create',lesson());
  assert.equal(c.code,200);
  assert.equal((await call('PATCH',v,{effective_from:'2027-01-06'})).code,200);
  assert.equal((await call('PATCH',v,{status:'scheduled'})).code,200);
  assert.equal((await call('PATCH',v,{effective_from:'2027-01-08'})).code,200);
  assert.equal((await call('GET',v)).timetable_version.effective_from,'2027-01-08');
  assert.equal((await runScheduledTimetableActivation(env,new Date('2027-01-05T15:05Z'))).due_count,0);
  assert.equal((await runScheduledTimetableActivation(env,new Date('2027-01-07T15:05Z'))).results[0].success,true);
  t.mock.timers.setTime(Date.parse('2027-01-11T03:00Z'));
  const st=await call('POST','students',student(get('SELECT id FROM classes').id));
  assert.equal(st.code,200);
  assert.equal(get('SELECT start_date FROM student_enrollments').start_date,'2027-01-11');
  assert.equal((await call('PATCH','attendance',{studentId:st.id,date:'2027-01-08',status:'등원'})).code,409);
});

test('일괄 PIN·재발급도 진학연도 카운터를 공유하며 소진 시 부분 등록을 남기지 않는다',async t=>{
  const {db,call,get}=await setup(t);
  t.mock.timers.setTime(Date.parse('2027-01-11T01:00Z'));
  db.exec("UPDATE timetable_versions SET school_year=2027");
  const a=await call('POST','classes',lesson());
  const b=await call('POST','classes',lesson('담당나','102'));
  const first=await call('POST','students',{...student(a.id),parent_phone:'fixture-contact'});
  assert.equal(first.code,200);
  assert.equal((await call('POST','students',{...student(b.id),parent_phone:'fixture-contact'})).code,409);
  const reset=await call('POST','students/'+first.id+'/auto-pin',{reset:true});
  assert.match(reset.pin,/^8\d{3}$/);
  assert.notEqual(reset.pin,first.student.student_pin);
  db.exec("UPDATE students SET student_pin=NULL");
  const batch=await call('POST','students/batch-pins',{class_id:a.id});
  assert.equal(batch.count,1);
  const issued=get('SELECT student_pin FROM students').student_pin;
  assert.match(issued,/^8\d{3}$/);
  assert.notEqual(issued,reset.pin);
  db.exec("UPDATE student_pin_counters SET last_pin=8999 WHERE prefix='8'");
  assert.equal((await call('POST','students/'+first.id+'/auto-pin',{reset:true})).code,409);
  assert.equal(get('SELECT student_pin FROM students').student_pin,issued);
  assert.equal((await call('POST','students',{...student(a.id),name:'다른학생'})).code,409);
  for(const table of ['students','class_students','student_enrollments']) {
    assert.equal(get('SELECT count(*) n FROM '+table).n,1);
  }
});

test('실제 등원일 정정, 담당 간 전반과 다른 수강 충돌 검증',async t=>{
  const {db,call,get}=await setup(t);
  t.mock.timers.setTime(Date.parse('2027-01-13T02:00Z'));
  db.exec("UPDATE timetable_versions SET school_year=2027");
  const a=await call('POST','classes',lesson());
  const b=await call('POST','classes',lesson('담당나','102'));
  const st=await call('POST','students',student(a.id));
  const membership=()=>get(classMembershipSql+' WHERE cs.student_id=? AND cs.class_id=?',st.id,a.id);
  assert.equal(membership().start_date,'2027-01-11');
  const r=await call('PATCH','students/'+st.id,{onboarding_started_at:'2027-01-13'});
  assert.equal(membership().start_date,'2027-01-13');
  assert.equal(r.code,200);
  assert.equal(r.class_student.start_date,'2027-01-13');
  assert.equal(get('SELECT start_date FROM student_enrollments').start_date,'2027-01-13');
  db.exec("INSERT INTO classes(id,name,grade,is_active) VALUES('other','개별 수업','초6',1)");
  db.prepare("INSERT INTO class_students(class_id,student_id) VALUES('other',?)").run(st.id);
  db.exec("INSERT INTO class_time_slots(id,class_id,day_of_week,start_time,end_time) VALUES('other-slot','other','mon','16:39','17:39')");
  const transfer=()=>call('POST','enrollments/transfer',{student_id:st.id,source_class_id:a.id,target_class_id:b.id});
  assert.equal((await transfer()).code,409);
  db.exec("UPDATE class_time_slots SET day_of_week='1,3,5' WHERE id='other-slot'");
  assert.equal((await transfer()).code,409);
  db.exec("UPDATE class_time_slots SET start_time='16:40' WHERE id='other-slot'");
  assert.equal((await transfer()).code,200);
  assert.equal(get("SELECT COUNT(*) n FROM class_students WHERE class_id='other'").n,1);
  assert.equal(get("SELECT class_id FROM student_enrollments WHERE status='active'").class_id,b.id);
  assert.equal(get("SELECT COUNT(*) n FROM class_transfer_history").n,1);
});

test('운영 대시보드에서 본인 반도 만들고 초등 전용 등원일만 내려보낸다',async t=>{
  const {db,get,call}=await setup(t);
  t.mock.timers.setTime(Date.parse('2027-01-11T02:00Z'));
  db.exec("UPDATE timetable_versions SET school_year=2027; DELETE FROM teachers WHERE id='t04'");
  const a=await call('POST','classes',lesson('선생님1'));
  assert.equal(a.code,200);
  assert.equal(get('SELECT teacher_id FROM teacher_classes WHERE class_id=?',a.id).teacher_id,'t01');
  const st=await call('POST','students',student(a.id));
  assert.equal(st.code,200);
  const scoped=classMembershipSql+' WHERE cs.class_id IN (SELECT value FROM json_each(?))';
  assert.equal(get(scoped,JSON.stringify([a.id])).start_date,'2027-01-11');
  assert.equal(get(scoped,'["unrelated"]'),undefined);
  db.prepare("UPDATE classes SET grade='중1' WHERE id=?").run(a.id);
  assert.equal(get(scoped,JSON.stringify([a.id])).start_date,null);
});
