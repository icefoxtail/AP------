const { execFileSync } = require('child_process');
const c = require('D:/AP-svg-factory/factory/merge/lcmod/svg-language-contract.cjs');
const sh = (cmd, a) => execFileSync(cmd, a, { encoding: 'utf8', maxBuffer: 1 << 28, cwd: 'C:/Users/USER/Desktop/AP------' });
for (const pr of process.argv.slice(2)) {
  const ref = `refs/remotes/pr/${pr}`;
  sh('git', ['fetch', '-q', 'origin', `pull/${pr}/head:${ref}`]);
  const files = sh('gh', ['api', `repos/icefoxtail/AP------/pulls/${pr}/files`, '--paginate', '-q', '.[]|select(.status!="removed")|.filename']).split('\n').filter(f => f.endsWith('.svg'));
  let bad = [];
  for (const f of files) {
    const svg = sh('git', ['show', `${ref}:${f}`]);
    const r = c.validateSvgStudentLanguage(svg, { assetRef: f.replace(/^archive\//, '') });
    const errs = (r.errors || []).filter(e => !c.isAdvisoryError(e));
    if (errs.length) bad.push(f.split('/').slice(-2).join('/') + ' ' + errs.map(e => e.code + ':' + (e.token || '')).join(','));
  }
  console.log(`#${pr} svg=${files.length} blocking=${bad.length}`); bad.slice(0, 6).forEach(b => console.log('  ' + b));
}
