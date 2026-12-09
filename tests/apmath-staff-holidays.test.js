const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const frontend = ['core', 'schedule', 'cumulative', 'classroom', 'dashboard'].map(name => {
    const filename = path.resolve(__dirname, `../apmath/js/${name}.js`);
    return new vm.Script(fs.readFileSync(filename, 'utf8'), { filename });
});

function makeStaffContext(role, initialData, monthlyData) {
    class TestDate extends Date {
        constructor(...args) {
            super(...(args.length ? args : ['2031-01-10T12:00:00Z']));
        }
    }
    const requests = [];
    const context = vm.createContext({
        Date: TestDate,
        console,
        localStorage: { getItem: key => key === 'APMATH_SESSION' ? JSON.stringify({ role, name: 'Test teacher' }) : null },
        document: {
            getElementById: () => null,
            querySelector: () => null,
            createElement: () => ({ style: {} }),
            head: { appendChild() {} }
        },
        getTestData: async endpoint => {
            requests.push(endpoint);
            if (endpoint === 'initial-data') return initialData;
            return typeof monthlyData === 'function' ? monthlyData() : monthlyData;
        }
    });
    context.window = context;
    for (const script of frontend) script.runInContext(context);
    vm.runInContext('api.get = getTestData; renderDashboard = () => {}', context);
    return { context, requests };
}

const classes = [{ id: 'class', schedule_days: '0,1,2,3,4,5,6', teacher_name: 'Test teacher' }];
const students = [{ id: 'attended' }, { id: 'unrecorded' }, { id: 'tagged' }];
const attendance = [
    { student_id: 'attended', date: '2027-01-01', status: '등원' },
    { student_id: 'tagged', date: '2027-01-01', status: '미기록', tags: '보강' },
    { student_id: 'attended', date: '2027-01-03', status: '보강' }
];
const academySchedules = [
    { id: 'break', title: '학원 방학', schedule_type: 'closed', target_scope: 'global', schedule_date: '2027-01-04' },
    { id: 'deleted', title: '취소된 일정', schedule_type: 'closed', target_scope: 'global', schedule_date: '2027-01-05', is_deleted: 1 },
    { id: 'student', schedule_type: 'closed', target_scope: 'student', student_id: 'attended', schedule_date: '2027-01-06' }
];
const initial = {
    classes,
    students,
    attendance,
    class_students: students.map(student => ({ class_id: 'class', student_id: student.id })),
    consultations: [],
    academy_schedules: academySchedules,
    public_holidays: ['2026-12-25', '2027-01-01', '2027-07-17']
};

test('staff bootstrap handles both years, Sundays and scoped closures in dashboard and calendar', async () => {
    for (const role of ['admin', 'teacher']) {
        const { context } = makeStaffContext(role, initial);
        await context.loadData();
        for (const date of ['2026-12-25', '2027-01-01', '2027-01-03', '2027-01-04', '2027-07-17']) {
            assert.equal(context.isClassScheduledOnDateForDashboard('class', date), false, date);
            assert.equal(context.isClassScheduledOnDate('class', date), false, date);
        }
        for (const date of ['2026-12-31', '2027-01-02', '2027-01-05', '2027-01-06']) {
            assert.equal(context.isClassScheduledOnDateForDashboard('class', date), true, date);
        }
        const calendar = context.renderUnifiedScheduleCalendar('2026-12-31', 2027, 0, 5, 31, '2026-12-01', '2027-02-01');
        assert.match(calendar, /aria-label="2027-01-01 공휴일"/);
        assert.match(calendar, /aria-label="2027-01-03 휴무"/);
        assert.match(calendar, /aria-label="2027-01-04 휴무"/);
        assert.match(calendar, /aria-label="2027-01-05"/);
        assert.match(calendar, /학원 방학/);
        assert.match(context.renderUnifiedScheduleWeek('2026-12-31'), /공휴일/);
    }
});

test('class summary, monthly screen and print preserve recorded attendance and makeup on days off', async () => {
    const { context, requests } = makeStaffContext('teacher', initial, {
        success: true, attendance, public_holidays: ['2027-01-01'], academy_schedules: academySchedules
    });
    await context.loadData();
    const summary = context.computeClassTodaySummary('class', '2027-01-01');
    assert.equal(summary.att, 1);
    assert.equal(summary.hw, 0);
    assert.equal(summary.total, 3);
    vm.runInContext(`state.ui.attendanceLedgerMonth = '2027-01'; state.ui.monthlyAttendanceCache = { '2027-01': { attendance: [] } }`, context);
    await context.loadMonthlyAttendance('2027-01');
    assert.ok(requests.includes('attendance-month?month=2027-01'), 'a partial cache must still fetch the month');
    const cell = (student, date) => context.getAttendanceLedgerPrintCell(student, date);
    assert.equal(cell('unrecorded', '2027-01-01').counted, '');
    assert.equal(cell('attended', '2027-01-01').counted, 'present');
    assert.match(context.renderAttendanceCellContent('attended', '2027-01-01'), /○/);
    assert.doesNotMatch(context.renderAttendanceCellContent('unrecorded', '2027-01-01'), /○/);
    assert.deepEqual(Array.from(cell('tagged', '2027-01-01').marks), ['보']);
    assert.equal(cell('tagged', '2027-01-01').counted, '');
    assert.equal(cell('attended', '2027-01-03').counted, 'present');
    assert.equal(cell('unrecorded', '2027-01-04').counted, '');
    assert.equal(cell('attended', '2027-01-06').counted, '');
    assert.equal(cell('unrecorded', '2027-01-06').counted, 'present');
    assert.equal(cell('unrecorded', '2027-01-02').counted, 'present');
    assert.equal(context.getMonthlyAttendanceStatus('unrecorded', '2027-01-01').attendance, '');
});

test('missing holiday metadata preserves Sunday and academy schedules, and later months hydrate from the API', async () => {
    const { context } = makeStaffContext('teacher', { ...initial, public_holidays: undefined }, {
        success: true, public_holidays: ['2030-01-01']
    });
    await context.loadData();
    assert.equal(context.isDashboardHoliday('2027-01-03'), true);
    assert.equal(context.isDashboardHoliday('2027-01-04'), true);
    assert.equal(context.isDashboardHoliday('2027-01-05'), false);
    assert.equal(context.isDashboardHoliday('2030-01-01'), false);
    await context.loadMonthlyAttendance('2030-01');
    assert.equal(context.isDashboardHoliday('2030-01-01'), true);
    assert.match(context.renderUnifiedScheduleList({ selectedDate: '2030-01-01', items: [] }), /공휴일/);
});

test('refresh applies updated holidays and academy closures ahead of cached or pending month data', async () => {
    const data = { ...initial };
    const oldMonth = { success: true, public_holidays: ['2027-01-01'], academy_schedules: academySchedules };
    let monthResponse = oldMonth;
    const { context } = makeStaffContext('teacher', data, () => monthResponse);
    await context.loadData();
    await context.loadMonthlyAttendance('2027-01');
    assert.equal(context.isDashboardHoliday('2027-01-04'), true);
    assert.equal(context.isDashboardHoliday('2027-01-07'), false);

    let finishOldResponse;
    monthResponse = new Promise(resolve => { finishOldResponse = resolve; });
    const pendingMonth = context.loadMonthlyAttendance('2027-01', true);
    data.public_holidays = [...data.public_holidays, '2027-01-07'];
    data.academy_schedules = [{ ...academySchedules[0], schedule_date: '2027-01-08' }];
    await context.refreshDataOnly();

    assert.equal(context.isDashboardHoliday('2027-01-04'), false);
    assert.equal(context.isDashboardHoliday('2027-01-07'), true);
    assert.equal(context.isDashboardHoliday('2027-01-08'), true);
    finishOldResponse(oldMonth);
    await pendingMonth;
    assert.equal(context.isDashboardHoliday('2027-01-04'), false);
    assert.equal(context.isDashboardHoliday('2027-01-07'), true);
    assert.equal(context.isDashboardHoliday('2027-01-08'), true);
});
