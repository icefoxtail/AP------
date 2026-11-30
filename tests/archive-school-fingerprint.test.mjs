import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { buildSchoolFingerprints, fingerprintToMixerPreset, validatePresetDistribution, SAMPLE_POLICY } from '../archive/tools/build-school-fingerprints.mjs';

test('school fingerprints are deterministic and use either sample threshold', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'school-fingerprint-fixture-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const exam = (title, count) => {
    const file = path.join(directory, title + '.js');
    const questions = Array.from({ length: count }, (_, index) => ({
      id: index + 1,
      standardCourse: '중1 수학',
      standardUnitKey: 'M1-01',
      subUnitKey: 'M1-01-BASE',
      problemTypeKey: 'PT_FIXTURE',
      difficultyBucket: 3,
    }));
    fs.writeFileSync(file, 'window.questionBank = ' + JSON.stringify(questions));
    return file;
  };

  const files = [
    ...Array.from({ length: SAMPLE_POLICY.minExamCount }, (_, index) =>
      exam(`${23 + index}_${index === 0 ? '별칭중' : '한빛중'}_1학기_중간_중1_기출`, 1)),
    exam('25_한울중_1학기_기말_중1_기출', SAMPLE_POLICY.minQuestionCount),
    exam('25_누리중_1학기_기말_중1_기출', 1),
  ];
  const aliasMaster = { aliases: { 한빛중: ['별칭중'] } };
  const options = { files, aliasMaster };
  const document = buildSchoolFingerprints(options);
  assert.deepEqual(document, buildSchoolFingerprints(options));
  assert.equal(document.schemaVersion, 'school-fingerprint.v1');
  assert.equal(document.source.root, 'archive/exams/original');
  assert.equal(document.source.parseErrorCount, 0);
  assert.equal(document.source.fileCount, files.length);
  assert.equal(document.source.questionCount, SAMPLE_POLICY.minExamCount + SAMPLE_POLICY.minQuestionCount + 1);
  assert.equal(document.aliasAudit.collisionCount, 1);
  assert.equal(document.aliasAudit.collisions[0].canonical, '한빛중');
  assert.deepEqual(new Set(document.aliasAudit.collisions[0].sourceNames), new Set(['한빛중', '별칭중']));
  assert.equal(document.aliasAudit.sourceSchoolCount, document.aliasAudit.canonicalSchoolCount + 1);
  assert.equal(SAMPLE_POLICY.operator, 'OR');

  const schools = new Map(document.schools.map(school => [school.schoolName, school]));
  assert.equal(schools.get('한빛중').sampleEligible, true, 'exam count qualifies independently');
  assert.equal(schools.get('한울중').sampleEligible, true, 'question count qualifies independently');
  assert.equal(schools.get('누리중').sampleEligible, false);
  assert.equal(schools.has('별칭중'), false, 'the alias is aggregated with its canonical school');
  for (const school of schools.values()) {
    assert.ok(school.exams.length > 0);
    assert.equal(school.examCount, school.exams.length);
    assert.equal(school.questionCount, school.metrics.questionCount);
    assert.ok(school.axes.length > 0);
    const preset = fingerprintToMixerPreset(school);
    assert.equal(preset.sourceScope, 'archive');
    assert.deepEqual(preset.schoolInclude, [school.schoolName]);
    assert.equal(preset.constraints.canonicalUidRequired, true);
    assert.equal(preset.sample.eligible, school.sampleEligible);
    assert.equal(validatePresetDistribution(preset, school.metrics).ok, true);
  }
});
