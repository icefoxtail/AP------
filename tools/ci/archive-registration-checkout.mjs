// Keep commit ancestry for source provenance. Fetch the previous blobs used by
// the native planner in a batch instead of downloading every historical asset.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

function git(args, options = {}) {
  return execFileSync('git', args, {
    encoding: 'utf8', maxBuffer: 128 * 1024 * 1024, ...options
  });
}
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const remotes = '+refs/heads/main:refs/remotes/origin/main';
const history = () => git(['rev-parse', '--is-shallow-repository']).trim() === 'true' ? ['--unshallow'] : [];

function fetchRequiredInputs() {
  git(['fetch', '--no-tags', '--filter=blob:none', ...history(), 'origin', remotes]);
  const writerFile = '.archive-meta-register/auto/writer-state.json';
  const previousWriter = git(['log', '-1', '--first-parent', '--format=%H', '--', writerFile]).trim();
  const accessibilityBase = read(writerFile).lanes.studentIndexes.parameters.accessibilityBase;
  const semanticBase = read('.archive-meta-register/auto/state.json').lastProcessedCommit;
  const previousBlobs = new Set();
  for (const base of new Set([previousWriter, accessibilityBase, semanticBase])) {
    if (!/^[a-f0-9]{40}$/.test(base)) throw new Error('Missing registration evidence commit');
    git(['merge-base', '--is-ancestor', base, 'HEAD']);
    const diff = git(['diff-tree', '-r', '--raw', '--no-abbrev', '--no-renames', '-z',
      base, 'HEAD', '--', 'archive/exams', 'archive/generated', 'archive/textbook',
      'archive/data/question-metadata/v1']);
    const fields = diff.split('\0');
    for (let i = 0; i + 1 < fields.length; i += 2) {
      const old = fields[i].split(' ')[2];
      if (old && !/^0+$/.test(old)) previousBlobs.add(old);
    }
  }
  const input = [...previousBlobs].join('\n') + '\n';
  if (previousBlobs.size) {
    const results = git(['cat-file', '--batch-check=%(objectname) %(objecttype)'], {
      input, env: { ...process.env, GIT_NO_LAZY_FETCH: '1' }
    });
    const missing = results.split('\n').filter(row => row.endsWith(' missing')).map(row => row.split(' ')[0]);
    if (missing.length) git(['fetch', '--no-tags', '--no-write-fetch-head', '--filter=blob:none',
      'origin', '--stdin'], { input: missing.join('\n') + '\n' });
  }
  console.log('Fetched main ancestry and previous registered input objects.');
}

try {
  const mergeEvent = process.env.GITHUB_EVENT_NAME === 'push' ||
    (process.env.GITHUB_EVENT_NAME === 'workflow_run' && process.env.ARCHIVE_REGISTRATION_MODE === 'merge');
  if (!mergeEvent) throw new Error('Scheduled and manual backlog processing use full history');
  fetchRequiredInputs();
} catch (error) {
  console.log('Using full registration history:', error.message.split('\n')[0]);
  git(['fetch', '--refetch', '--no-filter', '--tags', ...history(), 'origin',
    '+refs/heads/*:refs/remotes/origin/*']);
}
