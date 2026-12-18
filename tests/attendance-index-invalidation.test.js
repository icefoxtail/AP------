const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const classroomSource = fs.readFileSync(path.join(root, 'apmath', 'js', 'classroom.js'), 'utf8');
const cumulativeSource = fs.readFileSync(path.join(root, 'apmath', 'js', 'cumulative.js'), 'utf8');

function extractFunction(source, name) {
  const start = source.indexOf(`function ${name}(`);
  assert.notStrictEqual(start, -1, `${name} should exist`);
  const nextFunction = source.indexOf('\nfunction ', start + 1);
  return source.slice(start, nextFunction === -1 ? source.length : nextFunction);
}

const classroomMerge = extractFunction(classroomSource, 'mergeClassroomDateRecords');
assert.match(
  classroomMerge,
  /apmsInvalidateDataIndexes\(\)/,
  'classroom date attendance merges must invalidate indexed attendance lookups'
);

const ledgerMerge = extractFunction(cumulativeSource, 'mergeAttendanceLedgerDateRecords');
assert.match(
  ledgerMerge,
  /apmsInvalidateDataIndexes\(\)/,
  'monthly ledger date merges must invalidate indexed attendance lookups'
);

const monthlySync = extractFunction(cumulativeSource, 'syncMonthlyAttendanceMetaToState');
assert.match(
  monthlySync,
  /apmsInvalidateDataIndexes\(\)/,
  'monthly ledger cell edits must invalidate indexed attendance lookups'
);

console.log('Attendance index invalidation contract passed');

const test = require('node:test');
const vm = require('node:vm');

for (const hadRecord of [true, false]) {
  test(`failed monthly attendance update restores ${hadRecord ? 'saved' : 'unrecorded'} state and rendered index`, async () => {
    const date = '2026-11-09';
    const month = date.slice(0, 7);
    const key = 's__' + date;
    const rows = () => hadRecord ? [{student_id:'s',date,status:'등원',memo:'원래 메모'}] : [];
    const data = {month, attendance:rows()};
    const state = {ui:{attendanceLedgerMonth:month,monthlyAttendanceCache:{[month]:data}},db:{attendance:rows()}};
    const cells = [{innerHTML:''}, {innerHTML:''}];
    let canceledStatus;
    let invalidations = 0;
    const notices = [];
    const context = vm.createContext({
      state, CSS:{escape:value=>value}, document:{querySelectorAll:()=>cells},
      normalizeAttendanceLedgerDate:value=>value,
      getAttendanceLedgerTodayStr:()=>date,
      isAttendanceBeforeStudentStart:()=>false,
      getMonthlyScheduleBadges:()=>({}),
      isAttendanceClassDay:()=>!hadRecord,
      apmsInvalidateDataIndexes:()=>{ invalidations++; },
      renderAttendanceCellContent:()=>context.getMonthlyAttendanceRenderIndex(month).attendanceByStudentDate[key]?.status || '',
      toast:message=>notices.push(message),
      api:{patch:async()=>{ canceledStatus=cells[0].innerHTML; return {success:false,error:'Forbidden'}; }}
    });
    for (const name of ['getCumulativeStudent','attendanceRolloverRoster','isElementaryLedgerStudent','getMonthlyAttendanceData','attendanceLedgerIndexKey','attendanceLedgerMetaIndexKey',
      'buildMonthlyAttendanceRenderIndex','getMonthlyAttendanceRenderIndex','getMonthlyAttendanceRecord','syncMonthlyAttendanceMetaToState','toggleAttendanceCellStatus']) {
      const match = cumulativeSource.match(new RegExp('^(?:async )?function '+name+'[(]', 'm'));
      assert.ok(match, name);
      const end = cumulativeSource.indexOf('\n}',match.index);
      vm.runInContext(cumulativeSource.slice(match.index,end+2),context);
    }
    await context.toggleAttendanceCellStatus('s',date);
    assert.equal(canceledStatus,'결석');
    assert.deepEqual(data.attendance,rows());
    assert.deepEqual(state.db.attendance,rows());
    assert.equal(context.getMonthlyAttendanceRenderIndex(month).attendanceByStudentDate[key]?.status,hadRecord?'등원':undefined);
    assert.deepEqual(cells.map(cell=>cell.innerHTML),hadRecord?['등원','등원']:['','']);
    assert.equal(invalidations,2);
    assert.deepEqual(notices,['출석 저장에 실패했습니다.']);
  });
}

test('the daily ledger honors an academy holiday before using historical class days', () => {
  const plannerSource = fs.readFileSync(path.join(root, 'apmath/js/classroom-planner.js'), 'utf8');
  const holiday = '2026-12-07';
  const regularMonday = '2026-12-14';
  const context = vm.createContext({
    state: { db: { classes: [{ id: 'current', schedule_days: '1' }], class_students: [{ student_id: 's', class_id: 'current' }] } },
    ledgerState: {classId: 'past', roster:[{id:'s',class_id:'past',schedule_days:'1'}]},
    isApmsAcademyDayOff: date => date === holiday,
  });
  for (const name of ['classroomIsElementary','isClassroomHoliday', 'isClassScheduledOnDate', 'getAttendanceDisplayStatus',
    'getAttendanceStatusLabel', 'getNextAttendanceStatus', 'getHomeworkDisplayStatus', 'getHomeworkStatusLabel', 'getNextHomeworkStatus']) {
    vm.runInContext(extractFunction(classroomSource, name), context);
  }
  vm.runInContext(extractFunction(plannerSource, 'isLedgerStudentScheduled'), context);
  for (const historical of [true, false]) {
    const scheduled = context.isLedgerStudentScheduled('s', holiday, historical);
    assert.equal(scheduled, false);
    assert.equal(context.isLedgerStudentScheduled('s', regularMonday, historical), true);
    assert.equal(context.getAttendanceStatusLabel(undefined, scheduled).trim(), '-');
    assert.equal(context.getHomeworkStatusLabel(undefined, scheduled).trim(), '-');
    assert.equal(context.getNextAttendanceStatus(undefined, scheduled), '등원');
    assert.equal(context.getNextHomeworkStatus(undefined, scheduled), '완료');
  }
  context.state.db.classes[0].grade = '초6';
  const elementary = context.isLedgerStudentScheduled('s',regularMonday,false);
  assert.equal(context.getAttendanceStatusLabel(undefined,elementary),'미기록');
  assert.equal(context.getHomeworkStatusLabel(undefined,elementary),'미기록');
  assert.equal(context.getNextAttendanceStatus(undefined,elementary),'등원');
  assert.equal(context.getNextHomeworkStatus(undefined,elementary),'완료');
  assert.equal(context.isLedgerStudentScheduled('s',holiday,false),false);
});
