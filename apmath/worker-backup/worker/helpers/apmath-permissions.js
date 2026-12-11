export const APMS_WORKSPACE_HEADER = 'X-APMS-Workspace';
export const APMS_OPERATIONS_PERMISSION = 'apms.all_master';
export const STUDENT_RECORD_RESTORE_PERMISSION = 'apms.student_records.restore';

export async function hasApmathPermission(env, teacherId, permission) {
  return !!await env.DB.prepare(`
    SELECT 1 FROM staff_permissions
    WHERE teacher_id = ? AND branch = 'apmath' AND permission_key = ? AND allowed = 1
    LIMIT 1
  `).bind(teacherId, permission).first();
}

export function requestsOperationsWorkspace(request) {
  return request.headers.get(APMS_WORKSPACE_HEADER) === 'operations';
}

export async function resolveApmathWorkspaceTeacher(request, env, teacher) {
  if (teacher?.role !== 'teacher' || !requestsOperationsWorkspace(request) || !request.headers.get('Authorization')?.startsWith('Bearer ')) return teacher;
  if (!(await hasApmathPermission(env, teacher.id, APMS_OPERATIONS_PERMISSION))) return teacher;
  return { ...teacher, account_role: teacher.role, role: 'admin' };
}
