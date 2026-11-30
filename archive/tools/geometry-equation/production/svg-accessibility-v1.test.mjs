import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {replaceSvgAccessibility,upgradeSvgAccessibility,verifySvgAccessibilityUpgrade} from './svg-accessibility-v1.mjs';
import {upgradeBatch} from '../ops/svg-m1/upgrade-svg-accessibility.mjs';

const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const title='직사각형과 대각선의 관계';
const description='직사각형의 대각선과 같은 길이 표시를 비교하는 그림이다.';
const fixture=()=>Buffer.from('\uFEFF<?xml version="1.0" encoding="UTF-8"?>\r\n<!-- engine bytes -->\r\n<svg xmlns="http://www.w3.org/2000/svg" width="720" height="600" viewBox="0 0 720 600" role=\'presentation\' aria-labelledby=\'old\' style=\'stroke-linecap:round\'  >\r\n<g transform="translate(1.2 3.4)"><path id="segment" data-role="line" d="M0 0L24.500 42" stroke="#111" stroke-width="1.60"/><image href="data:image/svg+xml;base64,PHN2Zy8+" x="10" width="30" height="40"/></g>\r\n</svg>\r\n');
const convert=(before,extra={})=>upgradeSvgAccessibility(before,{expectedSha256:sha(before),title,description,...extra});

test('only root accessibility attributes and non-drawing text are serialized; visible bytes stay exact',()=>{
  const before=fixture(),original=Buffer.from(before),result=convert(before);
  assert.deepEqual(before,original,'input buffer must not be mutated');
  const body=before.subarray(before.indexOf(Buffer.from('>\r\n<g'))+1);
  assert.ok(result.svg.subarray(result.svg.length-body.length).equals(body));
  for(const bytes of ['width="720" height="600" viewBox="0 0 720 600"',"style='stroke-linecap:round'",'d="M0 0L24.500 42"','data:image/svg+xml;base64,PHN2Zy8+'])assert.ok(result.svg.includes(Buffer.from(bytes)));
  assert.equal(result.certificate.preservation.bodySha256,sha(body));
  assert.equal(result.certificate.beforeSvgSha256,sha(before));
  assert.equal(result.certificate.afterSvgSha256,sha(result.svg));
  assert.equal(result.certificate.actualRenderRun,false);
  assert.equal(result.certificate.reviewCarryForward.priorReviewAndRenderResultsModified,false);
  assert.equal(verifySvgAccessibilityUpgrade(before,result.svg,result.certificate).status,'METADATA_ONLY_VERIFIED');
  assert.deepEqual(convert(before),result,'serialization is deterministic');
});

test('metadata is plain escaped Korean text and cannot inject visible elements',()=>{
  const result=convert(fixture(),{title:'직사각형의 <대각선> & 같은 길이',description:'대각선과 같은 길이의 관계를 "비교"하는 도형이다.'});
  assert.ok(result.svg.includes(Buffer.from('&lt;대각선&gt; &amp;')));
  assert.ok(result.svg.includes(Buffer.from('&quot;비교&quot;')));
  assert.equal((result.svg.toString().match(/<title\b/g)||[]).length,1);
  assert.equal((result.svg.toString().match(/<desc\b/g)||[]).length,1);
});

test('stale hashes, existing metadata, dynamic styling and changed output fail closed',()=>{
  const before=fixture(),result=convert(before);
  assert.throws(()=>convert(before,{expectedSha256:'0'.repeat(64)}),/INPUT_SHA_MISMATCH/);
  assert.throws(()=>convert(result.svg),/METADATA_ALREADY_PRESENT/);
  for(const injection of ['<style>svg>:first-child{display:none}</style>','<script/>']){
    const dynamic=Buffer.from(before.toString().replace('<g transform=',injection+'<g transform='));
    assert.throws(()=>convert(dynamic),/DYNAMIC_RENDERING/);
  }
  assert.throws(()=>convert(Buffer.from('<!DOCTYPE svg><svg></svg>')),/DECLARATION_UNSUPPORTED/);
  assert.throws(()=>convert(Buffer.from([0xff,0x3c,0x3e])),/INVALID_UTF8/);
  const changed=Buffer.from(result.svg.toString().replace('M0 0L24.500 42','M0 0L24.500 43'));
  assert.throws(()=>verifySvgAccessibilityUpgrade(before,changed,result.certificate),/CERTIFICATE_MISMATCH/);
  const forged=structuredClone(result.certificate);forged.preservation.bodySha256='0'.repeat(64);
  assert.throws(()=>verifySvgAccessibilityUpgrade(before,result.svg,forged),/CERTIFICATE_MISMATCH/);
});

const expectedTitle = '도수분포다각형';
const expectedDescription = '계급별 도수를 이은 점 & 선으로 나타낸 그래프이다.';
const replacement = {
  expectedTitle,
  expectedDescription,
  title: '상대도수 분포 다각형',
  description: '계급별 상대도수의 점 <연결>과 두 집단의 비교를 나타낸다.',
};
const metadataText = {
  title: expectedTitle,
  description: expectedDescription.replace('&', '&amp;'),
};
const existing = () => Buffer.from(fixture().toString('utf8')
  .replace("role='presentation' aria-labelledby='old'", 'role="img" aria-labelledby="visual-title visual-desc"')
  .replace('<g transform=', '<desc id="visual-desc">' + metadataText.description +
    '</desc>\r\n<!-- preserve inter-tag bytes -->\r\n<title id="visual-title">' + metadataText.title + '</title>\r\n<g transform='));
const replace = (before, options = {}) =>
  replaceSvgAccessibility(before, { expectedSha256: sha(before), ...replacement, ...options });

test('replacement preserves every original byte outside the two existing text ranges', () => {
  const before = existing();
  const original = Buffer.from(before);
  const { svg, certificate } = replace(before);
  const expected = Buffer.from(original.toString('utf8')
    .replace(metadataText.title, replacement.title)
    .replace(metadataText.description, replacement.description.replace('<연결>', '&lt;연결&gt;')));
  assert.deepEqual(before, original);
  assert.deepEqual(svg, expected);
  assert.equal(certificate.transformation, 'REPLACE_ROOT_ACCESSIBILITY_TEXT_ONLY');
  assert.equal(certificate.preservation.outsideMetadataText.length, 3);
  assert.equal(certificate.preservation.outsideMetadataTextBytesUnchanged, true);
  assert.equal(certificate.actualRenderRun, false);
  assert.equal(verifySvgAccessibilityUpgrade(before, svg, certificate).status, 'METADATA_ONLY_VERIFIED');
  assert.throws(() => convert(before), /METADATA_ALREADY_PRESENT/);

  const changed = Buffer.from(svg.toString('utf8').replace('L24.500 42', 'L24.500 43'));
  assert.throws(() => verifySvgAccessibilityUpgrade(before, changed, certificate), /CERTIFICATE_MISMATCH/);
  const forged = structuredClone(certificate);
  forged.preservation.outsideMetadataText[1].sha256 = '0'.repeat(64);
  assert.throws(() => verifySvgAccessibilityUpgrade(before, svg, forged), /CERTIFICATE_MISMATCH/);
});

test('replacement rejects mismatched input and noncanonical accessibility structure', () => {
  const before = existing();
  assert.throws(() => replace(before, { expectedSha256: '0'.repeat(64) }), /INPUT_SHA_MISMATCH/);
  assert.throws(() => replace(before, { expectedDescription: '다른 설명' }), /EXISTING_TEXT_MISMATCH/);
  assert.throws(() => replace(before, { expectedTitle: undefined }), /INVALID_TEXT/);
  assert.throws(() => replace(before, { title: replacement.title + '\uFFFF' }), /INVALID_TEXT/);
  assert.throws(() => replace(before, { description: 'debug 그래프를 비교하는 그림이다.' }), /SVG_INTERNAL_STUDENT_TEXT_FORBIDDEN/);
  const invalid = [
    ['role="img"', 'role="presentation"', /ROOT_ACCESSIBILITY_MISMATCH/],
    ['visual-title visual-desc', 'visual-desc visual-title', /ROOT_ACCESSIBILITY_MISMATCH/],
    ['aria-labelledby=', 'aria-label="별도 제목" aria-labelledby=', /CONFLICTING_ROOT_ARIA/],
    ['xmlns="http://www.w3.org/2000/svg"', 'xmlns="urn:other"', /ROOT_ACCESSIBILITY_MISMATCH/],
    ['<title id="visual-title">', '<title id="visual-title" class="extra">', /METADATA_STRUCTURE_UNSUPPORTED/],
    ['<title id="visual-title">', '<title id="visual-title"><g/>', /EXISTING_TEXT_MISMATCH/],
    ['<title id="visual-title">', '<title id="visual-title"><!-- hidden -->', /EXISTING_TEXT_MISMATCH/],
    ['<title id="visual-title">', '<title id="visual-title"><![CDATA[숨김]]>', /EXISTING_TEXT_MISMATCH/],
    ['<title id="visual-title">', '<title id="visual-title"></title><title id="visual-title">', /METADATA_STRUCTURE_UNSUPPORTED/],
    ['<title id="visual-title">', '<g><title id="visual-title">', /METADATA_STRUCTURE_UNSUPPORTED/],
    ['id="segment"', 'id="visual-title"', /DUPLICATE_ID/],
    ['id="segment"', 'id="visual&#45;title"', /ID_ENCODING_UNSUPPORTED/],
    ['<g transform=', '<style>svg{visibility:hidden}</style><g transform=', /DYNAMIC_RENDERING_UNSUPPORTED/],
  ];
  for (const [original, changed, error] of invalid) {
    assert.throws(() => replace(Buffer.from(before.toString('utf8').replace(original, changed))), error, changed);
  }
});

function batchFixture(t){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'svg metadata 한글 '));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const assetPath='archive/assets/images/example/q1-solution.svg',sourcePath='archive/exams/original/example.js',sourceRun='.tmp/svg-m1/runs/example/q1';
  const write=(relative,bytes)=>{const file=path.join(root,relative);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,bytes);return file;};
  const before=fixture();write(assetPath,before);write(sourcePath,'window.questionBank=[];');
  write(sourceRun+'/plan.json',JSON.stringify({caption:title}));
  const publishBytes=Buffer.from(JSON.stringify({alt:description,caption:'정답은 바깥 캡션에만 기록한다.'}));write(sourceRun+'/publish.json',publishBytes);
  const oldRender='{"status":"ARCHIVE_BOUND","oldSha":"unchanged"}\n';write(sourceRun+'/out/figure-result.json',oldRender);
  const manifestPath='manifest.json',row={key:'example-q1',ord:1,assetPath,expectedSha256:sha(before),titleKo:title,descriptionKo:description,sourcePath,sourceRun,sourceReviewedPublishSha256:sha(publishBytes)};
  write(manifestPath,JSON.stringify([row]));
  return {root,row,before,write,oldRender,manifestPath,auditDir:'.tmp/svg-m1/runs/audit'};
}

test('batch preserves original SVG and provenance, changes no old render result, and verifies readback',t=>{
  const x=batchFixture(t),sourceBefore=fs.readFileSync(path.join(x.root,x.row.sourcePath));
  const report=upgradeBatch({...x,repoRoot:x.root});assert.equal(report.status,'METADATA_ONLY_UPGRADED');assert.equal(report.rows.length,1);
  const row=report.rows[0],evidence=JSON.parse(fs.readFileSync(row.certificatePath,'utf8'));
  assert.deepEqual(fs.readFileSync(row.beforePath),x.before);
  assert.deepEqual(fs.readFileSync(row.afterPath),fs.readFileSync(path.join(x.root,x.row.assetPath)));
  assert.equal(verifySvgAccessibilityUpgrade(x.before,fs.readFileSync(row.afterPath),evidence.certificate).status,'METADATA_ONLY_VERIFIED');
  assert.equal(evidence.provenance.publishSha256,x.row.sourceReviewedPublishSha256);
  assert.equal(fs.readFileSync(path.join(x.root,x.row.sourceRun,'out/figure-result.json'),'utf8'),x.oldRender);
  assert.deepEqual(fs.readFileSync(path.join(x.root,x.row.sourcePath)),sourceBefore);
  assert.throws(()=>upgradeBatch({...x,repoRoot:x.root}),/Audit directory must be new/);
});

test('batch preflight refuses stale publish evidence or any bad row before mutation',t=>{
  const x=batchFixture(t),bad={...x.row,key:'bad',expectedSha256:'0'.repeat(64)};
  x.write(x.manifestPath,JSON.stringify([x.row,bad]));
  assert.throws(()=>upgradeBatch({...x,repoRoot:x.root}));
  assert.deepEqual(fs.readFileSync(path.join(x.root,x.row.assetPath)),x.before);
  assert.ok(!fs.existsSync(path.join(x.root,x.auditDir)));
  x.write(x.manifestPath,JSON.stringify([{...x.row,sourceReviewedPublishSha256:'0'.repeat(64)}]));
  assert.throws(()=>upgradeBatch({...x,repoRoot:x.root}),/Reviewed publish SHA mismatch/);
  assert.deepEqual(fs.readFileSync(path.join(x.root,x.row.assetPath)),x.before);
});
