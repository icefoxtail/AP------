import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
const read = file=>fs.readFileSync(new URL('../.github/workflows/'+file+'.yml',import.meta.url),'utf8');
test('dedicated destinations retain fallback labels and main only deployment',()=>{
  const pages=read('archive-pages-release'),writer=read('archive-main-auto-meta');
  assert.ok(pages.includes("runs-on: ${{ vars.PAGES_BUILD_RUNNER || 'ubuntu-latest' }}"));
  assert.ok(pages.includes("runs-on: ${{ vars.PAGES_DEPLOY_RUNNER || vars.MAIN_RUNNER || 'ubuntu-latest' }}"));
  assert.ok(writer.slice(writer.indexOf('  register:\n')).includes("runs-on: ${{ vars.ARCHIVE_REGISTRATION_RUNNER || vars.MAIN_RUNNER || 'ubuntu-latest' }}"));
  const worker=read('apms-worker-deploy'), images=read('r2-archive-assets-copy');
  assert.match(worker,/if: github.ref == 'refs\/heads\/main'\s+runs-on: \$\{\{ vars.APMS_DEPLOY_RUNNER \|\| 'ubuntu-latest' \}\}/);
  assert.ok(images.includes("runs-on: ${{ github.ref == 'refs/heads/main' && vars.R2_COPY_RUNNER || 'ubuntu-latest' }}"));
  for (const text of [pages,worker,images,writer]) assert.doesNotMatch(text,/cancel-in-progress: true/);
});
