const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function view() {
  const primary = {id:'a',name:'초6A',grade:'초6',teacher_name:'정겨운',is_active:1,schedule_days:'1,3,5'};
  const peer = {...primary,id:'b',name:'초6B',teacher_name:'정의한'};
  const data = {
    classes:[primary],timetable_classes:[primary,peer],
    students:[{id:'s',grade:'초6',name:'학생가',status:'재원',onboarding_started_at:'2027-01-11'}],
    class_students:[{class_id:'a',student_id:'s'}],
    class_time_slots:['fri','mon','wed'].map(day_of_week=>({class_id:'a',day_of_week,start_time:'15:10',end_time:'16:40',room_name:'101'}))
  };
  const root = {innerHTML:''};
  const ctx=vm.createContext({
    state:{auth:{id:'t02',name:'교사표시명',role:'teacher'},db:data,ui:{timetableSection:'elementary',timetableMyOnly:true}},
    document:{getElementById:id=>id==='timetable-grid-wrapper'?root:null},
    window:{innerWidth:390},apEscapeHtml:s=>String(s??''),normalizeStudentStatus:s=>String(s??""),
    isActiveStudentStatus:s=>s==='재원',setTimeout:()=>0,clearTimeout:()=>{},console
  });
  vm.runInContext(readFileSync(path.join(__dirname,'../apmath/js/timetable.js'),'utf8'),ctx);
  ctx.getTimetableTextbookProgressRows=()=>[];
  return {ctx,root};
}

test('초등 독립 탭은 담당 반에만 학생 추가를 표시하고 실제 학년과 수업 시간을 쓴다',()=>{
  const {ctx,root}=view();
  const students = ctx.state.db.students;
  ctx.renderTimetableGrid('elementary');
  assert.match(root.innerHTML,/초6A · 1명/);
  assert.match(root.innerHTML,/학생가/);
  assert.match(root.innerHTML,/월·수·금 15:10~16:40 · 101/);
  assert.doesNotMatch(root.innerHTML,/초6B|교시 미배정|tt-add-class-cell/);
  ctx.state.ui.timetableMyOnly=false;
  ctx.renderTimetableGrid('elementary');
  assert.match(root.innerHTML,/초6B/);
  assert.equal(root.innerHTML.match(/openAddStudentToClass/g)?.length,1);
  ctx.renderTimetableGrid('middle');
  assert.doesNotMatch(root.innerHTML,/초6A|초6B/);
  ctx.renderTimetableGrid('high');
  assert.doesNotMatch(root.innerHTML,/초6A|초6B/);
  assert.equal(students.length,1);
});

test('월별 초등부 보관본은 여러 요일의 같은 학생을 한 번만 표시하며 운영 반과 섞이지 않는다',()=>{
  const {ctx,root}=view();
  ctx.state.ui.timetableMyOnly=false;
  const archived=ctx.apBuildArchiveVirtualDb({timetable_cells:['mon','wed','fri'].map(day_label=>({
    source_class_id:'old',class_name:'초6보관',grade:'초6',teacher_name:'정의한',day_label,
    start_time:'15:10',end_time:'16:40',
    assigned_students:[{source_student_id:'s',display_name:'보관명',grade:'초6',student_status:'재원'}]
  }))});
  Object.assign(ctx.getTimetableMonthArchiveState(),{active:true,monthKey:'2026-12',virtualDb:archived});
  ctx.renderTimetableGrid('elementary');
  assert.match(root.innerHTML,/초6보관 · 1명/);
  assert.match(root.innerHTML,/보관명/);
  assert.doesNotMatch(root.innerHTML,/학생가|초6A|초6B|tt-add-class-cell|tt-std-empty/);
  const printable = ctx.buildTimetablePrintDocument();
  assert.match(printable,/초등부/);
  assert.match(printable,/보관명/);
  assert.doesNotMatch(printable,/학생가|초6A|초6B/);
});

test('신규 학생 추가에서 초등 학년은 반 이름보다 저장된 학년을 우선한다',()=>{
  const source=readFileSync(path.join(__dirname,'../apmath/js/student-edit.js'),'utf8');
  const ctx=vm.createContext({});
  vm.runInContext(source.slice(source.indexOf('function sortClassesForStudentModal'),source.indexOf('function studentAttr')),ctx);
  assert.equal(ctx.inferGradeFromClass({name:'중1 선행',grade:'초6'}),'초6');
  assert.equal(ctx.inferGradeFromClass({name:'초6 심화',grade:'중1'}),'중1');
  assert.equal(ctx.inferGradeFromClass({name:'초6A'}),'초6');
  assert.equal(ctx.inferGradeFromClass({name:'미정'}),'');
});
