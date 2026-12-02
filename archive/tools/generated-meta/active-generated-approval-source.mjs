import fs from 'node:fs';
import path from 'node:path';

export const APPROVAL_DIRECTORY = 'alive/06_EXECUTION/H1_SCHOOL_EXPANSION/2025/25_팔마고_2학기_중간_고1/';
export const APPROVAL_MANIFEST = APPROVAL_DIRECTORY + 'GPT_QID9_EXAM_MANIFEST.json';

export function readGeneratedApprovalManifest(root) {
  return JSON.parse(fs.readFileSync(path.join(root, APPROVAL_MANIFEST), 'utf8'));
}
