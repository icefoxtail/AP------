import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import vm from 'node:vm';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  appendDbExamRow,
  assertCandidateStatusIsRegistryOnly,
  buildAuthorizedDbRow,
  canonicalSourceFingerprint,
  makeTargetIdentityRows,
  makeTargetMetadataRows,
  parseAuthorizedDisplayIdentity,
  verifyBoundLegacyDisplayAliasAdmission,
  serializeR1MetaProofSummary,
  verifyR1MetaCoreDebtAdmission,
  verifyR1EvidenceBinding,
  verifyBoundR1MetaBindingPendingAdmission,
  verifyR1ReuseBinding,
} from './prepare-target-registration-candidate.mjs';
import core from '../archive2-core.js';

const sourcePath = 'archive/exams/original/high/h2/2final/19_금당고_2학기_기말_고2_수학II.js';
const examUid = '19_금당고_2학기_기말_고2_수학II';
const course = 'math2';

test('uses only locked display aliases and roster grade/course for target DB identity', () => {
  const identity = parseAuthorizedDisplayIdentity({ examUid, productionRelativePath: sourcePath, grade: 'h2', course });
  assert.equal(identity.sourceFile, 'original/high/h2/2final/19_금당고_2학기_기말_고2_수학II.js');
  assert.deepEqual(identity.displayAlias, { school: '금당고', year: 2019, semester: '2', examType: 'final', grade: '고2', subject: '수학II', contentType: '기출' });
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid, productionRelativePath: sourcePath, grade: 'h1', course }), /ROSTER_GRADE_ALIAS_MISMATCH/);
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid, productionRelativePath: sourcePath, grade: 'h2', course: 'geometry' }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);
});

test('accepts the locked H1 math-upper display alias and rejects grade, path, or course contradictions', () => {
  const h1ExamUid = '21_금당고_1학기_기말_고1_기출';
  const h1Path = 'archive/exams/original/high/h1/1final/21_금당고_1학기_기말_고1_기출.js';
  const identity = parseAuthorizedDisplayIdentity({ examUid: h1ExamUid, productionRelativePath: h1Path, grade: 'h1', course: '수학(상)' });
  assert.equal(identity.sourceFile, 'original/high/h1/1final/21_금당고_1학기_기말_고1_기출.js');
  assert.deepEqual(identity.displayAlias, { school: '금당고', year: 2021, semester: '1', examType: 'final', grade: '고1', subject: '수학(상)', contentType: '기출' });
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: h1ExamUid, productionRelativePath: h1Path, grade: 'h2', course: '수학(상)' }), /ROSTER_GRADE_ALIAS_MISMATCH/);
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: h1ExamUid, productionRelativePath: `archive/exams/original/high/h2/1final/${h1ExamUid}.js`, grade: 'h1', course: '수학(상)' }), /ROSTER_GRADE_SOURCE_PATH_MISMATCH/);
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: h1ExamUid, productionRelativePath: h1Path, grade: 'h1', course: 'math2' }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: '21_금당고_1학기_기말_고2_수학(상)', productionRelativePath: 'archive/exams/original/high/h2/1final/21_금당고_1학기_기말_고2_수학(상).js', grade: 'h2', course: '수학(상)' }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);
  const row = buildAuthorizedDbRow({
    examUid: h1ExamUid, productionRelativePath: h1Path, grade: 'h1', course: '수학(상)',
    bank: [{ id: 1, standardCourse: '수학(상)', standardUnitKey: 'H15-SA-01', standardUnit: '다항식의 연산', standardUnitOrder: 1 }],
  });
  assert.equal(row.grade, '고1');
  assert.equal(row.subject, '수학(상)');
  assert.equal(row.courseRanges[0].courseCode, 'H15-SA');
  assert.deepEqual(core.Canonical.resolveSourceGrade({
    registeredGrade: '고1', sourceFile: 'original/high/h1/1final/21_금당고_1학기_기말_고1_기출.js',
    identitySourceFile: 'original/high/h1/1final/21_금당고_1학기_기말_고1_기출.js',
  }), { status: 'VALID', grade: '고1', reason: '' });
});

test('accepts only the canonical H2 probability-statistics identity from existing DB authority', () => {
  const existingDbContext = { window: {} };
  vm.runInNewContext(fs.readFileSync('archive/db.js', 'utf8'), existingDbContext);
  const existingPsRow = existingDbContext.window.mainDB.exams.find(row => row.file === 'original/high/h2/1mid/26_효천고_1학기_중간_고2_확률과통계.js');
  assert.equal(existingPsRow.primaryStandardCourse, '확률과 통계');
  assert.equal(existingPsRow.courseRanges[0].courseCode, 'H15-PS');
  assert.equal(existingPsRow.subject, '확률과통계');
  const psExamUid = '23_강남여고_1학기_중간_고2_확률과통계';
  const psPath = `archive/exams/original/high/h2/1mid/${psExamUid}.js`;
  const identity = parseAuthorizedDisplayIdentity({ examUid: psExamUid, productionRelativePath: psPath, grade: 'h2', course: 'H15-PS' });
  assert.equal(identity.sourceFile, `original/high/h2/1mid/${psExamUid}.js`);
  assert.deepEqual(identity.displayAlias, { school: '강남여고', year: 2023, semester: '1', examType: 'mid', grade: '고2', subject: '확률과통계', contentType: '기출' });
  assert.equal(identity.displayAlias.subject, existingPsRow.subject);
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: psExamUid, productionRelativePath: psPath, grade: 'h1', course: 'H15-PS' }), /ROSTER_GRADE_ALIAS_MISMATCH/);
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: psExamUid, productionRelativePath: psPath, grade: 'h2', course: 'H15-M2' }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: '23_강남여고_1학기_중간_고2_수학II', productionRelativePath: 'archive/exams/original/high/h2/1mid/23_강남여고_1학기_중간_고2_수학II.js', grade: 'h2', course: 'H15-PS' }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: '23_강남여고_1학기_중간_고2_확률통계', productionRelativePath: 'archive/exams/original/high/h2/1mid/23_강남여고_1학기_중간_고2_확률통계.js', grade: 'h2', course: 'H15-PS' }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);
});

test('accepts only the canonical H2 H15-M1 to 수학I display alias verified by course master and existing DB', () => {
  const masterText = fs.readFileSync('docs/rules/01_CANONICAL/JS아카이브_표준단원키_마스터테이블.md', 'utf8');
  assert.match(masterText, /###\s*수학I\s*\(H15-M1\)/);
  const existingDbContext = { window: {} };
  vm.runInNewContext(fs.readFileSync('archive/db.js', 'utf8'), existingDbContext);
  const existingMathIRow = existingDbContext.window.mainDB.exams.find(row => row.file === 'original/high/h2/1final/25_금당고_1학기_기말_고2_수학I.js');
  assert.ok(existingMathIRow);
  assert.equal(existingMathIRow.subject, '수학I');
  assert.equal(existingMathIRow.primaryStandardCourse, '수학I');
  assert.equal(existingMathIRow.courseRanges[0].courseCode, 'H15-M1');

  const targetUid = '23_매산고_1학기_중간_고2_수학I';
  const targetPath = `archive/exams/original/high/h2/1mid/${targetUid}.js`;
  const identity = parseAuthorizedDisplayIdentity({ examUid: targetUid, productionRelativePath: targetPath, grade: 'h2', course: 'H15-M1' });
  assert.deepEqual(identity.displayAlias, { school: '매산고', year: 2023, semester: '1', examType: 'mid', grade: '고2', subject: '수학I', contentType: '기출' });
  const row = buildAuthorizedDbRow({
    examUid: targetUid, productionRelativePath: targetPath, grade: 'h2', course: 'H15-M1',
    bank: [{ id: 1, standardCourse: '수학I', standardUnitKey: 'H15-M1-03', standardUnit: '지수함수', standardUnitOrder: 3 }],
  });
  assert.equal(row.subject, existingMathIRow.subject);
  assert.equal(row.primaryStandardCourse, existingMathIRow.primaryStandardCourse);
  assert.equal(row.courseRanges[0].courseCode, existingMathIRow.courseRanges[0].courseCode);

  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: targetUid, productionRelativePath: targetPath, grade: 'h1', course: 'H15-M1' }), /ROSTER_GRADE_ALIAS_MISMATCH/);
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: targetUid, productionRelativePath: targetPath, grade: 'h2', course: 'H15-M2' }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);
  const wrongSubjectUid = '23_매산고_1학기_중간_고2_수학II';
  assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: wrongSubjectUid, productionRelativePath: `archive/exams/original/high/h2/1mid/${wrongSubjectUid}.js`, grade: 'h2', course: 'H15-M1' }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);
});

test('accepts legacy H15-M1 display alias only with matching ROOT roster scope and current R1 attestation', () => {
  const targetUid = '24_강남여고_1학기_중간_고2_대수';
  const productionRelativePath = `archive/exams/original/high/h2/1mid/${targetUid}.js`;
  const attestationRelativePath = 'archive/analysis/fixture/R1.legacy-display-alias.json';
  const bank = Array.from({ length: 25 }, (_, index) => ({
    id: index + 1, standardCourse: '수학I', standardUnitKey: 'H15-M1-01', standardUnit: '지수', standardUnitOrder: 1,
  }));
  const sourceBytes = Buffer.from('window.questionBank = ' + JSON.stringify(bank) + ';');
  const sourceRawSha256 = crypto.createHash('sha256').update(sourceBytes).digest('hex');
  const sourceGitBlobSha1 = crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${sourceBytes.length}\0`), sourceBytes])).digest('hex');
  // This legacy exception is scoped to one exact identity. The test keeps that
  // scope and uses synthetic questions and a synthetic attestation.
  const attestationBytes = Buffer.from(JSON.stringify({
    schemaVersion: 'JS_ARCHIVE_R1_BOUNDED_LEGACY_DISPLAY_ALIAS_ATTESTATION_V1',
    executionLine: 'CODEX',
    qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006',
    reviewerId: 'r1_10',
    examUid: targetUid,
    decision: 'R1_CONFIRMS_H15_MATH_I_DISPLAY_ALIAS_FOR_THIS_TARGET_ONLY',
    scope: {
      currentSourceRawSha256: sourceRawSha256, currentSourceBufferBlobSha1: sourceGitBlobSha1,
      productionPath: productionRelativePath, questionCount: bank.length, reviewedQids: '1-25',
      sourceField: 'standardCourse', sourceFieldValue: '수학I', sourceCurriculumFamily: 'H15-M1',
      legacyUidSuffix: '대수', approvedDisplaySubject: '수학I', observedStandardUnitKeys: ['H15-M1-01'],
      normalizationScope: 'DISPLAY_ALIAS_ONLY_FOR_THIS_EXAMUID_AND_SOURCE_SHA',
    },
    r1Judgment: { sourceOrMetaMutation: false, finding: 'Synthetic display-alias review for this test' },
    allowedConsumerUse: {
      useDisplayAlias: true, displaySubject: '수학I', preserveExamUidExactly: true,
      preserveSourceFileAndProductionPathExactly: true, preserveStandardCourseAndEveryMetaFieldExactly: true,
      globalAliasOrSuffixRuleCreated: false,
    },
  }));
  const attestationSha256 = crypto.createHash('sha256').update(attestationBytes).digest('hex');
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-legacy-display-alias-'));
  try {
    const writeBound = (relative, bytes) => {
      const target = path.join(tempRoot, relative);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, bytes);
    };
    writeBound(productionRelativePath, sourceBytes);
    writeBound(attestationRelativePath, attestationBytes);
    const admission = {
      schemaVersion: 'ROOT_TARGET_REGISTRATION_LEGACY_DISPLAY_ALIAS_ADMISSION_V1',
      examUid: targetUid,
      productionPath: productionRelativePath,
      grade: 'h2',
      course: 'H15-M1',
      questionCount: 25,
      sourceRawSha256,
      sourceGitBlobSha1,
      sourceField: 'standardCourse',
      sourceFieldValue: '수학I',
      sourceCurriculumFamily: 'H15-M1',
      legacyUidSuffix: '대수',
      displaySubject: '수학I',
      attestation: { path: attestationRelativePath, sha256: attestationSha256 },
    };
    const assignment = {
      examUid: targetUid, productionRelativePath, grade: 'h2', course: 'H15-M1', questionCount: 25,
      artifactRawSha256: sourceRawSha256, validatorRawBufferBlobSha1: sourceGitBlobSha1,
    };
    const verify = (authorityAdmission = admission, rosterAdmission = admission, extra = {}) => {
      const rowFor = legacyDisplayAliasAdmission => ({
        examUid: legacyDisplayAliasAdmission.examUid,
        productionPath: legacyDisplayAliasAdmission.productionPath,
        grade: legacyDisplayAliasAdmission.grade,
        course: legacyDisplayAliasAdmission.course,
        questionCount: legacyDisplayAliasAdmission.questionCount,
        legacyDisplayAliasAdmission,
      });
      return verifyBoundLegacyDisplayAliasAdmission({
        root: tempRoot, authorityAdmission, rosterAdmission,
        authorizedRow: rowFor(authorityAdmission), rosterRow: rowFor(rosterAdmission),
        assignment, examUid: targetUid, productionRelativePath, grade: 'h2', course: 'H15-M1', sourceBytes, bank, ...extra,
      });
    };
    const token = verify();
    const identity = parseAuthorizedDisplayIdentity({
      examUid: targetUid, productionRelativePath, grade: 'h2', course: 'H15-M1', verifiedLegacyDisplayAlias: token,
    });
    assert.deepEqual(identity.displayAlias, { school: '강남여고', year: 2024, semester: '1', examType: 'mid', grade: '고2', subject: '수학I', contentType: '기출' });
    const dbRow = buildAuthorizedDbRow({ examUid: targetUid, productionRelativePath, grade: 'h2', course: 'H15-M1', bank, verifiedLegacyDisplayAlias: token });
    assert.equal(dbRow.file, 'original/high/h2/1mid/24_강남여고_1학기_중간_고2_대수.js');
    assert.equal(dbRow.subject, '수학I');
    assert.equal(dbRow.primaryStandardCourse, '수학I');
    assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: targetUid, productionRelativePath, grade: 'h2', course: 'H15-M1' }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);
    assert.throws(() => parseAuthorizedDisplayIdentity({ examUid: targetUid, productionRelativePath, grade: 'h2', course: 'H15-M1', verifiedLegacyDisplayAlias: { ...token } }), /ROSTER_COURSE_DISPLAY_ALIAS_MISMATCH/);

    const changed = (field, value) => ({ ...admission, [field]: value });
    for (const [label, value] of [
      ['examUid', '24_다른여고_1학기_중간_고2_대수'],
      ['grade', 'h1'],
      ['course', 'math2'],
      ['productionPath', 'archive/exams/original/high/h2/1mid/24_강남여고_1학기_중간_고2_수학I.js'],
      ['questionCount', 24],
      ['legacyUidSuffix', '수학I'],
    ]) {
      const mutatedAdmission = changed(label, value);
      assert.throws(() => verify(mutatedAdmission, mutatedAdmission), /ROOT_LEGACY_DISPLAY_ALIAS_/ , label);
    }
    const missingAttestation = { ...admission };
    delete missingAttestation.attestation;
    assert.throws(() => verify(missingAttestation), /ROOT_LEGACY_DISPLAY_ALIAS_ADMISSION_SCHEMA_REQUIRED/);
    const staleAttestation = changed('attestation', { path: attestationRelativePath, sha256: '0'.repeat(64) });
    assert.throws(() => verify(staleAttestation, staleAttestation), /R1_LEGACY_DISPLAY_ALIAS_ATTESTATION_SHA256_MISMATCH/);
    assert.throws(() => verify(admission, { ...admission, course: 'math2' }), /ROOT_LEGACY_DISPLAY_ALIAS_SCOPE_ROW_MISMATCH/);
    const validAuthorityRow = { ...admission, legacyDisplayAliasAdmission: admission };
    const wrongAuthorityRow = { ...validAuthorityRow, course: 'math2' };
    assert.throws(() => verify(admission, admission, { authorizedRow: wrongAuthorityRow }), /ROOT_LEGACY_DISPLAY_ALIAS_AUTHORITY_ROW_SCOPE_MISMATCH/);
    const wrongRosterRow = { ...validAuthorityRow, grade: 'h1' };
    assert.throws(() => verify(admission, admission, { rosterRow: wrongRosterRow }), /ROOT_LEGACY_DISPLAY_ALIAS_ROSTER_ROW_SCOPE_MISMATCH/);
    const wrongSourceSha = changed('sourceRawSha256', '0'.repeat(64));
    assert.throws(() => verify(wrongSourceSha, wrongSourceSha), /ROOT_LEGACY_DISPLAY_ALIAS_SOURCE_RAW_SHA_MISMATCH/);
    const wrongSourceBlob = changed('sourceGitBlobSha1', '0'.repeat(40));
    assert.throws(() => verify(wrongSourceBlob, wrongSourceBlob), /ROOT_LEGACY_DISPLAY_ALIAS_SOURCE_BLOB_SHA_MISMATCH/);
    assert.throws(() => verify(admission, admission, { sourceBytes: Buffer.concat([sourceBytes, Buffer.from('\n')]) }), /ROOT_LEGACY_DISPLAY_ALIAS_SOURCE_RAW_SHA_MISMATCH/);
    const wrongCourseBank = bank.map(question => ({ ...question }));
    wrongCourseBank[0].standardCourse = '수학II';
    assert.throws(() => verify(admission, admission, { bank: wrongCourseBank }), /ROOT_LEGACY_DISPLAY_ALIAS_SOURCE_COURSE_PARITY_FAIL/);
    const outsideRoot = { ...admission, attestation: { path: '../outside.json', sha256: attestationSha256 } };
    assert.throws(() => verify(outsideRoot, outsideRoot), /R1_LEGACY_DISPLAY_ALIAS_ATTESTATION_PATH_OUTSIDE_ROOT/);
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('preserves ROOT/R1-bound PT/TPL values and rejects changes outside the approved scope', () => {
  // Fixed hashes identify reviewed source scope. Rows and review evidence here are synthetic.
  const cases = [
    {
      examUid: '24_강남여고_1학기_중간_고2_대수',
      sourceRawSha256: '7682d45aa112f60403a32f1333def73d8598dfc12715a17a3726b708d40c469f',
      sourceGitBlobSha1: '829ee06ee6275c5106db0cd5286e0f2db42f8a01',
      questionCount: 25,
      qids: [9, 17, 18, 19, 20, 21, 24],
      axisStatus: 'PASS_WITH_BINDING_PENDING',
      projectionStatus: 'BINDING_PENDING',
    },
    {
      examUid: '23_매산여고_1학기_중간_고2_수학I',
      sourceRawSha256: '339ef62e6a0e163f70a37251d1419c39469c0bf9e8a138242b3fc04448451eb9',
      sourceGitBlobSha1: 'c6d691872f370d518f64d309b7bf27707cbffbc0',
      questionCount: 23,
      qids: [16],
      axisStatus: 'CURRENT_FIELDS_REVIEWED',
      metaField: 'currentFields',
      projectionStatus: 'BINDING_PENDING',
    },
    {
      examUid: '23_순천여고_1학기_중간_고2_수학I',
      sourceRawSha256: '9b0aff68d0d57ad182d0198bd9b5247fb42e8cd5e902954929402fcc9e299757',
      sourceGitBlobSha1: 'ec2da748583fdf29443495c6a9b05fc3319c733c',
      questionCount: 23,
      qids: [7, 13, 16, 19, 20, 22, 23],
      axisStatusesByQid: {
        7: 'REVIEWED_WITH_EXISTING_PROJECTION_STATUS', 13: 'REVIEWED_WITH_EXISTING_PROJECTION_STATUS',
        16: 'REVIEWED_WITH_EXISTING_PROJECTION_STATUS', 19: 'REVIEWED_WITH_EXISTING_PROJECTION_STATUS',
        20: 'REVIEWED_BINDING_PENDING', 22: 'REVIEWED_WITH_EXISTING_PROJECTION_STATUS',
        23: 'REVIEWED_CURRENT_META_DISPOSITION',
      },
      metaField: 'currentMeta',
      projectionStatus: 'PROJECTION_BINDING_PENDING',
    },
  ];
  for (const scope of cases) {
    const r1EvidencePath = `archive/analysis/h2-intake-batch01-20261009/${scope.examUid}/current-r1-proof.json`;
    const r1EvidenceSha256 = 'a'.repeat(64);
    const bank = Array.from({ length: scope.questionCount }, (_, index) => ({
      id: index + 1,
      standardCourse: '수학I', standardUnitKey: 'H15-M1-01', standardUnit: '지수의 뜻과 성질', standardUnitOrder: 1,
      subUnitKey: 'H15-M1-01-EXPONENT', subUnit: '지수의 뜻과 성질', conceptClusterKey: null,
      problemTypeKey: null, templateKey: null, difficultyBucket: 1,
    }));
    for (const qid of scope.qids) {
      bank[qid - 1].problemTypeKey = `PT_SOURCE_${qid}`;
      bank[qid - 1].templateKey = `TPL_SOURCE_${qid}`;
    }
    const rows = bank.map((question, index) => {
      const qid = index + 1;
      const metaValues = {
        problemTypeKey: question.problemTypeKey,
        templateKey: question.templateKey,
        metaDebtFields: [],
        projectionStatus: scope.qids.includes(qid) ? scope.projectionStatus : 'CURRENT_FIELDS',
      };
      const axisMeta = scope.metaField
        ? { status: scope.qids.includes(qid) ? (scope.axisStatusesByQid?.[qid] ?? scope.axisStatus) : 'PASS', [scope.metaField]: metaValues }
        : { status: scope.qids.includes(qid) ? (scope.axisStatusesByQid?.[qid] ?? scope.axisStatus) : 'PASS', ...metaValues };
      return {
        qid, verdict: 'PASS', axisEvidence: { META: axisMeta },
        fourAxisReview: { META: { disposition: 'CURRENT_FIELDS_RETAINED', evidence: `R1 retained current qid ${qid} fields.` } },
      };
    });
    const evidence = { examUid: scope.examUid, artifactRawSha256: scope.sourceRawSha256, rows };
    const assignment = {
      examUid: scope.examUid, artifactRawSha256: scope.sourceRawSha256, validatorRawBufferBlobSha1: scope.sourceGitBlobSha1,
      r1EvidencePath, r1EvidenceSha256,
    };
    const evidenceBinding = { relative: r1EvidencePath, evidenceSha256: r1EvidenceSha256, evidence };
    const admission = {
      schemaVersion: 'ROOT_TARGET_REGISTRATION_META_BINDING_PENDING_ADMISSION_V1',
      examUid: scope.examUid, sourceRawSha256: scope.sourceRawSha256, sourceGitBlobSha1: scope.sourceGitBlobSha1,
      questionCount: scope.questionCount, r1EvidencePath, r1EvidenceSha256,
      qids: scope.qids, fieldNames: ['problemTypeKey', 'templateKey'],
      disposition: 'PRESERVE_CURRENT_VALUES_AS_MANUAL_REVIEW_PENDING',
    };
    const verify = (authorityAdmission = admission, rosterAdmission = admission, extra = {}) => verifyBoundR1MetaBindingPendingAdmission({
      authorityAdmission, rosterAdmission, assignment, examUid: scope.examUid,
      sourceRawSha256: scope.sourceRawSha256, sourceGitBlobSha1: scope.sourceGitBlobSha1,
      r1EvidenceBinding: evidenceBinding, bank, ...extra,
    });
    const admitted = verify();
    assert.deepEqual(admitted.map(row => row.qid), scope.qids);
    const sourceFile = core.normalizeFile(`archive/exams/original/high/h2/1mid/${scope.examUid}.js`.replace(/^archive\/exams\//, ''));
    const identityRows = makeTargetIdentityRows(sourceFile, bank);
    const outputRows = makeTargetMetadataRows({ sourceFile, bank, identityRows, r1EvidencePath, r1MetaBindingPendingRows: admitted });
    for (const qid of scope.qids) {
      const source = bank[qid - 1], output = outputRows[qid - 1];
      assert.equal(output.problemTypeKey, source.problemTypeKey);
      assert.equal(output.templateKey, source.templateKey);
      assert.equal(output.fieldStatus.problemType, 'manual_review_pending');
      assert.equal(output.fieldStatus.template, 'manual_review_pending');
    }
    for (const [index, question] of bank.entries()) {
      const output = outputRows[index];
      for (const field of ['standardCourse', 'standardUnitKey', 'standardUnit', 'subUnitKey', 'subUnit',
        'conceptClusterKey', 'difficultyBucket', 'problemTypeKey', 'templateKey']) {
        assert.equal(output[field], question[field], `${scope.examUid}:q${index + 1}:${field}`);
      }
      if (question.problemTypeKey == null) assert.equal(output.fieldStatus.problemType, 'manual_review_pending');
      if (question.templateKey == null) assert.equal(output.fieldStatus.template, 'manual_review_pending');
    }

    const wrong = (field, value) => ({ ...admission, [field]: value });
    for (const [field, value] of [
      ['examUid', 'wrong-uid'], ['sourceRawSha256', '0'.repeat(64)], ['sourceGitBlobSha1', '0'.repeat(40)],
      ['r1EvidencePath', 'archive/analysis/stale.json'], ['r1EvidenceSha256', '0'.repeat(64)],
      ['qids', [...scope.qids, 1]], ['fieldNames', ['problemTypeKey']],
    ]) {
      const changed = wrong(field, value);
      assert.throws(() => verify(changed, changed), /ROOT_R1_META_BINDING_PENDING_/ , `${scope.examUid}:${field}`);
    }
    assert.throws(() => verify(admission, { ...admission, examUid: 'wrong-uid' }), /ROOT_R1_META_BINDING_PENDING_SCOPE_ROW_MISMATCH/);
    const extraPendingEvidence = {
      ...evidence,
      rows: evidence.rows.map(row => row.qid === 1 ? { ...row, axisEvidence: { META: { status: scope.axisStatus, projectionStatus: scope.projectionStatus } } } : row),
    };
    assert.throws(() => verify(admission, admission, { r1EvidenceBinding: { ...evidenceBinding, evidence: extraPendingEvidence } }), /ROOT_R1_META_BINDING_PENDING_EVIDENCE_SCOPE_MISMATCH/);
    for (const field of ['problemTypeKey', 'templateKey']) {
      const changedBank = structuredClone(bank);
      changedBank[scope.qids[0] - 1][field] = 'MUTATED';
      assert.throws(() => verify(admission, admission, { bank: changedBank }), /ROOT_R1_META_BINDING_PENDING_SOURCE_VALUE_PARITY_FAIL/);
    }
  }
});

test('builds DB course ranges from embedded approved Meta only', () => {
  const bank = [
    { id: 1, standardCourse: '수학II', standardUnitKey: 'H15-M2-01', standardUnit: '함수의 극한', standardUnitOrder: 1 },
    { id: 2, standardCourse: '수학II', standardUnitKey: 'H15-M2-02', standardUnit: '함수의 연속', standardUnitOrder: 2 },
  ];
  const row = buildAuthorizedDbRow({ examUid, productionRelativePath: sourcePath, grade: 'h2', course, bank });
  assert.equal(row.qCount, 2);
  assert.equal(row.rangeStartUnitKey, 'H15-M2-01');
  assert.equal(row.rangeEndUnitKey, 'H15-M2-02');
  assert.deepEqual(row.courseRanges, [{
    standardCourse: '수학II', courseCode: 'H15-M2',
    rangeStartUnitKey: 'H15-M2-01', rangeStartUnit: '함수의 극한', rangeStartUnitOrder: 1,
    rangeEndUnitKey: 'H15-M2-02', rangeEndUnit: '함수의 연속', rangeEndUnitOrder: 2,
  }]);
});

test('derives target identity with the canonical UID and source fingerprint contracts', () => {
  const question = { id: 'q1', content: 'ignored by test output', choices: ['a'], answer: '1', solution: 'x', image: 'assets/images/q1.png' };
  const row = makeTargetIdentityRows('original/high/h2/2final/19_금당고_2학기_기말_고2_수학II.js', [question])[0];
  const expectedUid = 'qid_v1_' + crypto.createHash('sha256').update('original/high/h2/2final/19_금당고_2학기_기말_고2_수학II.js#1').digest('hex');
  assert.equal(row.questionUid, expectedUid);
  assert.equal(row.legacyQKey, 'original/high/h2/2final/19_금당고_2학기_기말_고2_수학II.js_q1');
  assert.equal(row.sourceFingerprint, canonicalSourceFingerprint(question));
});

test('copies embedded metadata values, preserves nullable projection, and marks empty advanced fields pending', () => {
  const sourceFile = 'original/high/h2/1mid/22_매산고_1학기_중간_고2_기하와벡터_기출.js';
  const bank = [{
    id: 1, standardCourse: '기하와 벡터', standardUnitKey: 'H15-GV-01', standardUnit: '포물선', standardUnitOrder: 2,
    subUnitKey: null, subUnit: '초점과 준선', problemTypeKey: null, templateKey: null,
    difficultyBucket: 2, difficultyConfidence: 'medium', difficultyBoundaryFlag: 'NONE', legacyLevelCompatibility: 'NORMAL',
  }];
  const identity = makeTargetIdentityRows(sourceFile, bank);
  const rows = makeTargetMetadataRows({ sourceFile, bank, identityRows: identity, r1EvidencePath: 'archive/analysis/example/R1.stage-evidence.json' });
  assert.equal(rows[0].subUnitKey, null);
  assert.equal(rows[0].subUnit, '초점과 준선');
  assert.equal(rows[0].standardUnitOrder, 2);
  assert.equal(rows[0].problemTypeKey, null);
  assert.equal(rows[0].templateKey, null);
  assert.equal(rows[0].fieldStatus.subUnit, 'approved_source');
  assert.equal(rows[0].fieldStatus.problemType, 'manual_review_pending');
  assert.equal(rows[0].fieldStatus.template, 'manual_review_pending');
  assert.equal(rows[0].metadataStatus, 'approved_partial_with_explicit_holds');
  assert.deepEqual(rows[0].approvalEvidence, ['archive/analysis/example/R1.stage-evidence.json']);
  assert.notEqual(rows[0].metadataStatus, 'approved_semantic_review');
});

test('appends exactly one DB row while preserving all existing DB rows', () => {
  const baseline = { file: 'original/high/h1/1mid/existing.js', school: '기존고', grade: '고1', qCount: 1 };
  const target = { file: 'original/high/h2/2final/target.js', school: '금당고', grade: '고2', qCount: 1 };
  const source = `window.mainDB = {\n  exams: [\n${JSON.stringify(baseline, null, 2).split('\n').map(line => '    ' + line).join('\n')}\n  ]\n};\n`;
  const result = appendDbExamRow(Buffer.from(source, 'utf8'), target).toString('utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(result, sandbox);
  assert.equal(JSON.stringify(sandbox.window.mainDB.exams[0]), JSON.stringify(baseline));
  assert.equal(JSON.stringify(sandbox.window.mainDB.exams[1]), JSON.stringify(target));
});

test('allows candidate drift only in the exact nine registration baseline files', () => {
  assert.equal(assertCandidateStatusIsRegistryOnly(' M archive/db.js\0 M archive/data/archive2-catalog.json\0'), 2);
  assert.throws(() => assertCandidateStatusIsRegistryOnly(' M archive/tools/build-question-index.mjs\0'), /CANDIDATE_NON_BASELINE_DIRTY/);
});

function writeR1Chain(root, { evidencePath, validationPath, examUid, row, rows = [row] }) {
  const evidenceAbs = path.join(root, ...evidencePath.split('/'));
  const validationAbs = path.join(root, ...validationPath.split('/'));
  fs.mkdirSync(path.dirname(evidenceAbs), { recursive: true });
  fs.mkdirSync(path.dirname(validationAbs), { recursive: true });
  const assignment = {
    artifactRawSha256: 'a'.repeat(64),
    validatorRawBufferBlobSha1: 'b'.repeat(40),
    r1EvidencePath: evidencePath,
    r1ValidationPath: validationPath,
  };
  const evidence = {
    schemaVersion: 'JS_ARCHIVE_STAGE_EVIDENCE_v2', stage: 'R1', examUid,
    artifactSha: assignment.validatorRawBufferBlobSha1,
    qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006', executionLine: 'CODEX',
    rows: rows.map((fields, index) => ({
      qid: index + 1, independentAnswer: '1', independentAnswerFrozenBeforeStoredAnswer: true,
      storedAnswer: '1', compareResult: 'MATCH', ...fields,
    })),
  };
  const evidenceBytes = Buffer.from(JSON.stringify(evidence));
  fs.writeFileSync(evidenceAbs, evidenceBytes);
  assignment.r1EvidenceSha256 = crypto.createHash('sha256').update(evidenceBytes).digest('hex');
  const validation = {
    ok: true, validatorMode: 'R1_V2', stage: 'R1', examUid,
    artifactSha: assignment.validatorRawBufferBlobSha1,
    evidenceRef: evidenceAbs,
    denominator: rows.length, rowCount: rows.length, disposition: 'PASS', issues: [],
    qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006', executionLine: 'CODEX',
    artifactContract: { active: true, disposition: 'PASS', qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006', questionCount: rows.length, issues: [] },
  };
  const validationBytes = Buffer.from(JSON.stringify(validation));
  fs.writeFileSync(validationAbs, validationBytes);
  assignment.r1ValidationSha256 = crypto.createHash('sha256').update(validationBytes).digest('hex');
  return { assignment, evidence, validation, evidenceAbs, validationAbs };
}

function writeItemRecoveryR1Chain(root, { q18ItemStatus = 'CLEAR_AFTER_FRESH_SCOPED_R1_R2', q18SourceItemStatusPresent = true, q18MetaStatus = 'PASS', verdict = 'PASS_AFTER_ITEM_RECOVERY' } = {}) {
  const examUid = '21_매산여고_1학기_기말_고1_기출';
  const evidencePath = `archive/analysis/${examUid}/h1-final-five-pilot-20261008/R1.evidence.composed.json`;
  const validationPath = `archive/analysis/${examUid}/h1-final-five-pilot-20261008/R1.raw-generic-report.rev3.json`;
  const evidenceRoot = `archive/analysis/${examUid}/h1-final-five-pilot-20261008`;
  const q18SourceBlobSha1 = 'b'.repeat(40);
  const bank = Array.from({ length: 22 }, (_, index) => ({ id: index + 1, ...(index + 1 === 18 && q18SourceItemStatusPresent ? { itemStatus: q18ItemStatus } : {}) }));
  const currentSourceBytes = Buffer.from(`window.questionBank = ${JSON.stringify(bank)};`);
  const q18SourceRawSha256 = q18SourceItemStatusPresent ? 'a'.repeat(64) : crypto.createHash('sha256').update(currentSourceBytes).digest('hex');
  const priorBank = bank.map(question => ({ ...question }));
  if (!q18SourceItemStatusPresent) priorBank[17].itemStatus = 'HOLD';
  const priorSourceBytes = Buffer.from(`window.questionBank = ${JSON.stringify(priorBank)};`);
  const priorRawSha256 = q18SourceItemStatusPresent ? q18SourceRawSha256 : crypto.createHash('sha256').update(priorSourceBytes).digest('hex');
  const evidenceAbs = path.join(root, ...evidencePath.split('/'));
  const validationAbs = path.join(root, ...validationPath.split('/'));
  fs.mkdirSync(path.dirname(evidenceAbs), { recursive: true });
  const decisionPath = `archive/analysis/${examUid}/h1-final-five-pilot-20261008/ROOT.item-recovery.decision.json`;
  const recoveryEvidencePath = `archive/analysis/${examUid}/h1-final-five-pilot-20261008/ITEM_RECOVERY.q18.closed.evidence.json`;
  const nonTargetPath = `archive/analysis/${examUid}/h1-final-five-pilot-20261008/ITEM_RECOVERY.q18.non-target-invariance.json`;
  const r1ScopePath = `archive/analysis/${examUid}/h1-final-five-pilot-20261008/R1.q18fresh.scoped-review-receipt.json`;
  const r2ScopePath = `archive/analysis/${examUid}/h1-final-five-pilot-20261008/R2.q18fresh.scoped-comparison-receipt.json`;
  const holdClearPath = `.tmp/archive/h1-final-five-pilot-20261008/${examUid}/evidence/ITEM_RECOVERY.q18.hold-clear-change.json`;
  const historicalPath = `${evidenceRoot}/preserved-inputs/history/q18-hold-clear-preimage/${examUid}/${examUid}.js.source-evidence.json`;
  const writeRef = (relative, value) => {
    const file = path.join(root, ...relative.split('/'));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const bytes = Buffer.from(typeof value === 'string' ? value : JSON.stringify(value)); fs.writeFileSync(file, bytes);
    return { path: relative, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
  };
  const r1Receipt = writeRef(r1ScopePath, 'synthetic scoped R1 review receipt bytes');
  const r2Receipt = writeRef(r2ScopePath, 'synthetic scoped R2 comparison receipt bytes');
  const decision = writeRef(decisionPath, {
    schemaVersion: 'ROOT_POST_R2_BOUNDED_ITEM_RECOVERY_DECISION_V1', runId: 'h1-final-five-pilot-20261008', examUid,
    decisionAuthority: 'ROOT_DELEGATED', scopeQids: [18], source: { sha256: '3'.repeat(64) }, remainingAfterR2: true,
    sourceHoldRecordedInEvidence: true, physicalItemStatusNotPresent: true,
  });
  let holdClearRef = null;
  let historicalRef = null;
  if (!q18SourceItemStatusPresent) {
    holdClearRef = writeRef(holdClearPath, {
      schemaVersion: 'JS_ARCHIVE_Q18_HOLD_CLEAR_CHANGE_V1', runId: 'h1-final-five-pilot-20261008', examUid,
      changedQids: [18], changedFields: ['itemStatus'], beforeRawSha256: priorRawSha256, afterRawSha256: q18SourceRawSha256,
      priorItemStatus: 'HOLD', currentItemStatus: 'CLEARED_AFTER_FRESH_SCOPED_R1_R2', studentFieldsUnchanged: true,
      answerSolutionMetaUnchanged: true, nonTargetParsedObjectMutationCount: 0, questionCount: 22,
      r1: { path: path.resolve(root, ...r1ScopePath.split('/')), sha256: r1Receipt.sha256, verdict: 'PASS', scopeQids: [18] },
      r2: { path: path.resolve(root, ...r2ScopePath.split('/')), sha256: r2Receipt.sha256, verdict: 'PASS', scopeQids: [18], answerComparison: 'MATCH' },
    });
    historicalRef = writeRef(historicalPath, {
      schemaVersion: 'JS_ARCHIVE_HISTORICAL_SOURCE_BYTES_V1',
      originalPath: `.tmp/archive/h1-final-five-pilot-20261008/${examUid}/history/q18-hold-clear-preimage/${examUid}/${examUid}.js`,
      rawSha256: priorRawSha256, byteLength: priorSourceBytes.length, base64: priorSourceBytes.toString('base64'), usage: 'PROVENANCE_ONLY_NOT_RUNTIME_SOURCE',
    });
  }
  const nonTargetMap = Object.fromEntries(priorBank.filter(question => question.id !== 18).map(question => [String(question.id), crypto.createHash('sha256').update(JSON.stringify(question)).digest('hex')]));
  const nonTarget = writeRef(nonTargetPath, {
    schemaVersion: 'JS_ARCHIVE_ITEM_RECOVERY_NON_TARGET_INVARIANCE_V1', runId: 'h1-final-five-pilot-20261008', examUid,
    sourceBeforeRecoveryRawSha256: '3'.repeat(64), currentSourceRawSha256: q18SourceItemStatusPresent ? q18SourceRawSha256 : priorRawSha256,
    allowedQids: [18], nonTargetQids: Array.from({ length: 22 }, (_, i) => i + 1).filter(qid => qid !== 18),
    nonTargetQidCount: 21, nonTargetMutationCount: 0, currentQuestionCount: 22, changedQids: [18], nonTargetParsedObjectSha256: nonTargetMap,
  });
  const recovery = writeRef(recoveryEvidencePath, {
    schemaVersion: 'JS_ARCHIVE_ITEM_RECOVERY_CLOSURE_EVIDENCE_V1', status: 'Q18_RECOVERY_CLOSED_SCOPED_REVIEW_COMPLETE',
    runId: 'h1-final-five-pilot-20261008', examUid, allowedQids: [18], sourceMode: 'ALIVE_REPLACEMENT',
    reviewStatus: { physicalItemStatus: 'CLEAR', r1Q18: 'PASS', r2Q18: 'MATCH', scopeQids: [18] },
    closureAuthority: 'ROOT_DELEGATED', sourcePreservation: { originalSourceTextRemainsUnchanged: true },
    technicalHashes: { rawSha256: q18SourceRawSha256, validatorRawBufferBlobSha1: q18SourceBlobSha1 },
    nonTargetInvariant: { sha256: nonTarget.sha256, nonTargetQidCount: 21, nonTargetMutationCount: 0 },
    closure: !q18SourceItemStatusPresent ? {
      changeReport: { path: path.resolve(root, ...holdClearPath.split('/')), sha256: holdClearRef.sha256 },
      studentAndProofBinding: { r1R2InputRawSha256: priorRawSha256, r1R2InputBlobSha1: 'c'.repeat(40), postClearRawSha256: q18SourceRawSha256, studentFieldsUnchanged: true, answerSolutionMetaUnchanged: true, originalR1R2FreezeFilesPreserved: true },
    } : undefined,
  });
  if (!q18SourceItemStatusPresent) void historicalRef;
  const rows = Array.from({ length: 22 }, (_, index) => {
    const qid = index + 1;
    if (qid !== 18) return { qid, independentAnswer: 'x', independentAnswerFrozenBeforeStoredAnswer: true, storedAnswer: 'x', compareResult: 'MATCH', verdict: 'PASS', axisEvidence: { META: { status: 'PASS' } } };
    return {
      qid, independentAnswer: 'q18-fresh-answer', independentAnswerFrozenBeforeStoredAnswer: true, storedAnswer: 'stored-answer', compareResult: 'MATCH',
      verdict, itemStatus: q18ItemStatus, disposition: 'FRESH_Q18_R1_PASS_R2_MATCH_ALIVE_REPLACEMENT', repairApplied: true, sourceMode: 'ALIVE_REPLACEMENT',
      axisEvidence: { META: { status: q18MetaStatus } },
      provenanceEvidence: {
        authorizedReplacement: {
          sourceMode: 'ALIVE_REPLACEMENT',
          rootDecision: { ...decision, authority: 'ROOT_DELEGATED', scopeQids: [18] },
          itemRecoveryEvidence: recovery,
          nonTargetInvariant: { ...nonTarget, nonTargetQidCount: 21, mutationCount: 0 },
        },
        freshScopeReviews: {
          r1: { ...r1Receipt, reviewerIdentity: { role: 'archive_r1', reviewerId: '/root/r1_q18_clean' }, scopeQids: [18], fourAxisReview: { QUESTION_LAYOUT: { verdict: 'PASS' }, SOLUTION_LAYOUT: { verdict: 'PASS' }, META: { verdict: 'PASS' }, VISUAL_SVG: { verdict: 'VISUAL_EXEMPT' } } },
          r2: { ...r2Receipt, reviewerIdentity: { role: 'archive_r2', reviewerId: '/root/r2_q18_clean' }, scopeQids: [18], comparison: { qid: 18, disposition: 'MATCH' } },
        },
      },
    };
  });
  const assignment = {
    artifactRawSha256: q18SourceRawSha256, validatorRawBufferBlobSha1: q18SourceBlobSha1,
    r1EvidencePath: evidencePath, r1ValidationPath: validationPath,
  };
  const evidence = {
    schemaVersion: 'JS_ARCHIVE_STAGE_EVIDENCE_v2', stage: 'R1', examUid, artifactSha: q18SourceBlobSha1,
    artifactRawSha256: assignment.artifactRawSha256, artifactRawBufferBlobSha1: q18SourceBlobSha1,
    qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006', executionLine: 'CODEX', rows,
  };
  const evidenceBytes = Buffer.from(JSON.stringify(evidence)); fs.writeFileSync(evidenceAbs, evidenceBytes);
  assignment.r1EvidenceSha256 = crypto.createHash('sha256').update(evidenceBytes).digest('hex');
  const validation = {
    ok: true, validatorMode: 'R1_V2', stage: 'R1', examUid, artifactSha: q18SourceBlobSha1, evidenceRef: evidenceAbs,
    denominator: 22, rowCount: 22, disposition: 'PASS', issues: [],
    qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006', executionLine: 'CODEX',
    artifactContract: { active: true, disposition: 'PASS', qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006', questionCount: 22, issues: [] },
  };
  const validationBytes = Buffer.from(JSON.stringify(validation)); fs.writeFileSync(validationAbs, validationBytes);
  assignment.r1ValidationSha256 = crypto.createHash('sha256').update(validationBytes).digest('hex');
  return { evidencePath, validationPath, evidence, validation, assignment, bank };
}

test('binds a non-index0 R1 evidence path and the actual shared-validator PASS report', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-binding-'));
  try {
    const evidencePath = 'archive/analysis/15_강남여고_2학기_중간_고2_기하와벡터_기출/audit/final-meta-proof.json';
    const validationPath = 'archive/analysis/15_강남여고_2학기_중간_고2_기하와벡터_기출/audit/R1.validation.json';
    const examUid = '15_강남여고_2학기_중간_고2_기하와벡터_기출';
    const fixture = writeR1Chain(root, { evidencePath, validationPath, examUid, row: { verdict: 'PASS', axisEvidence: { META: { status: 'PASS' } } } });
    const bound = verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: fixture.assignment, examUid, bank: [{ id: 1 }] });
    assert.equal(bound.relative, evidencePath);
    assert.equal(bound.validationRelative, validationPath);
    assert.equal(bound.evidenceSha256, fixture.assignment.r1EvidenceSha256);
    assert.equal(bound.validationSha256, fixture.assignment.r1ValidationSha256);
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: { ...fixture.assignment, r1EvidenceSha256: '0'.repeat(64) }, examUid, bank: [{ id: 1 }] }), /ASSIGNMENT_R1_SHA256_MISMATCH/);
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: { ...fixture.assignment, r1ValidationSha256: '0'.repeat(64) }, examUid, bank: [{ id: 1 }] }), /ASSIGNMENT_R1_VALIDATION_SHA256_MISMATCH/);
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: { ...fixture.assignment, r1EvidencePath: 'archive/analysis/wrong.json' }, examUid, bank: [{ id: 1 }] }), /ASSIGNMENT_R1_PATH_MISMATCH/);
    const mismatchedReport = { ...fixture.validation, evidenceRef: path.join(root, 'archive/analysis/wrong-evidence.json') };
    const mismatchedReportBytes = Buffer.from(JSON.stringify(mismatchedReport));
    fs.writeFileSync(fixture.validationAbs, mismatchedReportBytes);
    fixture.assignment.r1ValidationSha256 = crypto.createHash('sha256').update(mismatchedReportBytes).digest('hex');
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: fixture.assignment, examUid, bank: [{ id: 1 }] }), /R1_VALIDATION_EVIDENCE_REF_MISMATCH/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('normalizes only explicit positive META evidence fields from heterogeneous valid R1 rows', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-meta-shapes-'));
  try {
    const variants = [
      { verdict: 'PASS', metaReview: { status: 'PASS' } },
      { verdict: 'PASS', fourAxisReview: { META: { disposition: 'CURRENT_FIELDS_RETAINED', evidence: 'explicit current-field review proof' } } },
      { verdict: 'PASS', metaAudit: { status: 'PASS' } },
      { verdict: 'PASS', axisEvidence: { META: { verdict: 'PASS' } } },
      { verdict: 'PASS', axisEvidence: { meta: { status: 'PASS' } } },
      { verdict: 'PASS', axisEvidence: { META: { status: 'CURRENT_FIELDS_RECORDED_NO_SEMANTIC_RECLASSIFICATION' } } },
      { verdict: 'PASS_AFTER_ADJUDICATION', metaStatus: 'PASS', axisEvidence: { META: { status: 'PASS_CURRENT_FIELDS_AND_RPM_PROOF' } } },
      { verdict: 'PASS', fourAxisReview: { META: { disposition: 'CURRENT_NULL_DEBT_PRESERVED', evidence: 'Exact recorded evidence debt: [{"fields":["problemTypeKey"],"reason":"Preserve the explicit source null until reviewed."}]' } } },
    ];
    for (let index = 0; index < variants.length; index += 1) {
      const examUid = `22_테스트고_1학기_중간_고2_기하_기출`;
      const evidencePath = `archive/analysis/fixture-${index}/R1.current.json`;
      const validationPath = `archive/analysis/fixture-${index}/R1.validation.json`;
      const fixture = writeR1Chain(root, { evidencePath, validationPath, examUid, row: variants[index] });
      const bound = verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: fixture.assignment, examUid, bank: [{ id: 1 }] });
      assert.equal(bound.validation.disposition, 'PASS');
    }
    const invalidPath = 'archive/analysis/fixture-invalid/R1.current.json';
    const invalidValidationPath = 'archive/analysis/fixture-invalid/R1.validation.json';
    const invalid = writeR1Chain(root, { evidencePath: invalidPath, validationPath: invalidValidationPath, examUid: '22_테스트고_1학기_중간_고2_기하_기출', row: { verdict: 'PASS', metaStatus: 'PENDING' } });
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath: invalidPath, validationPath: invalidValidationPath, assignment: invalid.assignment, examUid: invalid.evidence.examUid, bank: [{ id: 1 }] }), /R1_META_PROOF_META_PASS_REQUIRED/);
    const missingValidation = { ...invalid.assignment, r1EvidenceSha256: invalid.assignment.r1EvidenceSha256, r1ValidationSha256: '0'.repeat(64) };
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath: invalidPath, validationPath: invalidValidationPath, assignment: missingValidation, examUid: invalid.evidence.examUid, bank: [{ id: 1 }] }), /ASSIGNMENT_R1_VALIDATION_SHA256_MISMATCH/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('accepts reviewed recorded projection debts only when the exact source fields remain null', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-recorded-projection-debt-'));
  try {
    const examUid = '22_테스트고_1학기_중간_고2_기하_기출';
    const evidencePath = 'archive/analysis/recorded-debt/R1.evidence.json';
    const validationPath = 'archive/analysis/recorded-debt/R1.validation.json';
    const reason = 'No safe active PT/TPL mapping exists; preserve the explicit null projection.';
    const row = {
      verdict: 'PASS',
      metaDebtFields: ['problemTypeKey', 'templateKey'],
      metaDebtReason: reason,
      axisEvidence: { META: { status: 'REVIEWED_WITH_RECORDED_PROJECTION_DEBT', observation: reason } },
    };
    const fixture = writeR1Chain(root, { evidencePath, validationPath, examUid, row });
    const accepted = verifyR1EvidenceBinding({
      root, evidencePath, validationPath, assignment: fixture.assignment, examUid,
      bank: [{ id: 1, problemTypeKey: null, templateKey: null }],
    });
    assert.equal(accepted.validation.disposition, 'PASS');
    assert.deepEqual(accepted.metaDebtRows, [{
      qid: 1,
      metaDebtFields: ['problemTypeKey', 'templateKey'],
      metaDebtReason: 'problemTypeKey: No safe active PT/TPL mapping exists; preserve the explicit null projection. | templateKey: No safe active PT/TPL mapping exists; preserve the explicit null projection.',
      metaDebtReasons: [
        { field: 'problemTypeKey', reason },
        { field: 'templateKey', reason },
      ],
    }]);
    const invalid = writeR1Chain(root, { evidencePath, validationPath, examUid, row });
    assert.throws(() => verifyR1EvidenceBinding({
      root, evidencePath, validationPath, assignment: invalid.assignment, examUid,
      bank: [{ id: 1, problemTypeKey: 'PT_UNREVIEWED', templateKey: null }],
    }), /R1_META_PROOF_META_PASS_REQUIRED/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test('binds nested current R1 EVIDENCE_DEBT and resolves only registration-generated identity projection fields', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-nested-meta-debt-'));
  try {
    const examUid = '17_효천고_1학기_중간_고2_확률과통계';
    const evidencePath = 'archive/analysis/nested-debt/R1.evidence.json';
    const validationPath = 'archive/analysis/nested-debt/R1.validation.json';
    const identityReason = 'Current JS exposes qid/questionNumber/sourceType but has no qid-level uid, sourceQid, or provenance fields; exact question-identity evidence is absent from the targeted current identity map/catalog/index lookups.';
    const legacyReason = 'legacyLevelCompatibility is UNKNOWN in the current artifact and no current adjudication proves a compatibility value.';
    const boundaryReason = 'Current level 하 with bucket 2 is a B12 compatibility candidate; source field is NONE and legacyLevelCompatibility UNKNOWN, so preserve and request adjudication evidence rather than guess.';
    const rpmReason = 'Multiple distinct current crosswalk RPM paths match; do not select a level path without qid-specific authority.';
    const conditionReason = 'The active condition registry has no exact parity key; current empty conditionKeys cannot be promoted to a fabricated key.';
    const crossConceptReason = 'No exact qid-bound CrossConcept key is evidenced; current empty value is preserved.';
    const integrationReason = 'Current integrationPattern NONE is not supported by a qid-specific integration review.';
    const tagsReason = 'No canonical tags binding was found for this source UID; preserve current tags.';
    const fields = ['uid', 'sourceQid', 'provenance', 'studentConsumerIndexParity', 'legacyLevelCompatibility', 'difficultyBoundaryFlag', 'rpmL1', 'rpmL2', 'rpmL3', 'rpmL4', 'conditionKeys', 'crossConceptKeys', 'integrationPattern', 'tags'];
    const reasons = [identityReason, legacyReason, boundaryReason, rpmReason, conditionReason, crossConceptReason, integrationReason, tagsReason];
    const confirmed = {
      legacyLevelCompatibility: 'UNKNOWN', difficultyBoundaryFlag: 'NONE', conditionKeys: [],
      crossConceptKeys: [], integrationPattern: 'NONE', tags: ['서술형'],
    };
    const row = {
      verdict: 'PASS', metaDebtFields: [], metaDebtReason: 'No unresolved top-level Meta debt was projected.',
      metaReview: { status: 'EVIDENCE_DEBT', confirmed, rpmCrosswalkMatchCount: 2, rpmCrosswalkUniquePathCount: 2, metaDebtFields: fields, metaDebtReason: reasons },
      axisEvidence: { META: { status: 'EVIDENCE_DEBT', confirmed, rpmCrosswalkMatchCount: 2, rpmCrosswalkUniquePathCount: 2, metaDebtFields: fields, metaDebtReason: reasons } },
    };
    const fixture = writeR1Chain(root, { evidencePath, validationPath, examUid, row });
    const bank = [{ id: 1, legacyLevelCompatibility: 'UNKNOWN', difficultyBoundaryFlag: 'NONE', difficultyBucket: 2, conditionKeys: [], crossConceptKeys: [], integrationPattern: 'NONE', tags: ['서술형'] }];
    const accepted = verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: fixture.assignment, examUid, bank });
    assert.equal(accepted.validation.disposition, 'PASS');
    const unresolvedSourceFields = ['legacyLevelCompatibility', 'difficultyBoundaryFlag', 'rpmL1', 'rpmL2', 'rpmL3', 'rpmL4', 'conditionKeys', 'crossConceptKeys', 'integrationPattern', 'tags'];
    assert.deepEqual(accepted.metaDebtRows.map(debt => debt.metaDebtFields), [unresolvedSourceFields]);
    assert.deepEqual(accepted.metaDebtRows[0].metaDebtReasons, [
      { field: 'legacyLevelCompatibility', reason: legacyReason },
      { field: 'difficultyBoundaryFlag', reason: boundaryReason },
      { field: 'rpmL1', reason: rpmReason }, { field: 'rpmL2', reason: rpmReason },
      { field: 'rpmL3', reason: rpmReason }, { field: 'rpmL4', reason: rpmReason },
      { field: 'conditionKeys', reason: conditionReason }, { field: 'crossConceptKeys', reason: crossConceptReason },
      { field: 'integrationPattern', reason: integrationReason }, { field: 'tags', reason: tagsReason },
    ]);
    const sourceFile = 'original/high/h2/1mid/17_효천고_1학기_중간_고2_확률과통계.js';
    const identityRows = makeTargetIdentityRows(sourceFile, bank);
    const projected = makeTargetMetadataRows({ sourceFile, bank, identityRows, r1EvidencePath: evidencePath, r1MetaDebtRows: accepted.metaDebtRows })[0];
    assert.equal(projected.questionUid, identityRows[0].questionUid);
    assert.deepEqual(projected.metaDebtFields, unresolvedSourceFields);
    assert.equal(projected.metaDebtReason, unresolvedSourceFields.map((field, index) => `${field}: ${accepted.metaDebtRows[0].metaDebtReasons[index].reason}`).join(' | '));
    assert.equal(projected.legacyLevelCompatibility, 'UNKNOWN');
    assert.equal(projected.difficultyBoundaryFlag, 'NONE');
    for (const field of ['rpmL1', 'rpmL2', 'rpmL3', 'rpmL4']) assert.equal(projected[field], null);
    assert.deepEqual(projected.conditionKeys, []);
    assert.deepEqual(projected.crossConceptKeys, []);
    assert.equal(projected.integrationPattern, 'NONE');
    assert.deepEqual(projected.tags, ['서술형']);
    assert.equal(projected.metadataStatus, 'approved_partial_with_explicit_holds');
    assert.equal(projected.reviewStatus, 'manual_review');
    assert.equal(projected.defaultSelectable, false);
    const proofSummary = serializeR1MetaProofSummary(accepted, fixture.evidence);
    assert.equal(proofSummary.allMetaAxesPass, false);
    assert.equal(proofSummary.coreMetaFieldsPass, false);
    assert.equal(proofSummary.semanticPassClaim, false);

    const sourceMismatch = { legacyLevelCompatibility: 'NORMAL', difficultyBoundaryFlag: 'NONE', difficultyBucket: 2 };
    const invalid = writeR1Chain(root, { evidencePath, validationPath, examUid, row });
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: invalid.assignment, examUid, bank: [sourceMismatch] }), /R1_META_PROOF_META_PASS_REQUIRED/);
    const malformedIdentity = structuredClone(row);
    malformedIdentity.metaReview.metaDebtFields[0] = 'questionUid';
    malformedIdentity.axisEvidence.META.metaDebtFields[0] = 'questionUid';
    const invalidIdentity = writeR1Chain(root, { evidencePath, validationPath, examUid, row: malformedIdentity });
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: invalidIdentity.assignment, examUid, bank }), /R1_META_PROOF_META_PASS_REQUIRED/);
    const unrelatedAbsent = structuredClone(row);
    unrelatedAbsent.metaReview.metaDebtFields.push('unrelatedMissingField');
    unrelatedAbsent.axisEvidence.META.metaDebtFields.push('unrelatedMissingField');
    const unrelated = writeR1Chain(root, { evidencePath, validationPath, examUid, row: unrelatedAbsent });
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: unrelated.assignment, examUid, bank }), /R1_META_PROOF_META_PASS_REQUIRED/);
    const falselyUniqueRpm = structuredClone(row);
    falselyUniqueRpm.metaReview.rpmCrosswalkUniquePathCount = 1;
    falselyUniqueRpm.axisEvidence.META.rpmCrosswalkUniquePathCount = 1;
    const unique = writeR1Chain(root, { evidencePath, validationPath, examUid, row: falselyUniqueRpm });
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: unique.assignment, examUid, bank }), /R1_META_PROOF_META_PASS_REQUIRED/);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('binds a complete R1 roster without writing registration and rejects a duplicate question', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-roster-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const examUid = '2026_fixture_1학기_중간_고2_확률과통계';
  const evidencePath = 'archive/analysis/fixture/R1.evidence.json';
  const validationPath = 'archive/analysis/fixture/R1.validation.json';
  const bank = [{ id: 1 }, { id: 2 }];
  const pass = { verdict: 'PASS', axisEvidence: { META: { status: 'PASS' } } };
  const fixture = writeR1Chain(root, { evidencePath, validationPath, examUid, rows: [pass, pass] });
  const evidenceBefore = fs.readFileSync(fixture.evidenceAbs);
  const validationBefore = fs.readFileSync(fixture.validationAbs);

  const bound = verifyR1EvidenceBinding({ root, evidencePath, validationPath, examUid, bank, assignment: fixture.assignment });
  assert.deepEqual(bound.evidence.rows.map(({ qid }) => qid), [1, 2]);
  assert.equal(bound.validation.disposition, 'PASS');
  assert.deepEqual(bound.metaDebtRows, []);
  assert.deepEqual(fs.readFileSync(fixture.evidenceAbs), evidenceBefore);
  assert.deepEqual(fs.readFileSync(fixture.validationAbs), validationBefore);
  assert.deepEqual(fs.readdirSync(root), ['archive']);

  const duplicate = writeR1Chain(root, {
    evidencePath, validationPath, examUid, rows: [pass, { ...pass, qid: 1 }],
  });
  assert.throws(() => verifyR1EvidenceBinding({
    root, evidencePath, validationPath, examUid, bank, assignment: duplicate.assignment,
  }), /R1_SHARED_VALIDATOR_REJECTED/);
});

test('accepts PASS_WITH_META_ONLY_DEBT only for an explicit approved template null-debt matching physical null', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-template-null-debt-'));
  try {
    const examUid = '22_테스트고_1학기_중간_고2_기하_기출';
    const evidencePath = 'archive/analysis/template-debt/R1.evidence.json';
    const validationPath = 'archive/analysis/template-debt/R1.validation.json';
    const reason = 'No active template fits this reviewed task; preserve explicit null projection debt.';
    const row = {
      verdict: 'PASS', metaDebtFields: ['templateKey'], metaDebtReason: reason,
      axisEvidence: { META: { status: 'PASS_WITH_META_ONLY_DEBT', physicalFieldCount: 17, templateKey: null, projectionStatus: 'TEMPLATE_UNMATERIALIZED', nullDebt: { fields: ['templateKey'], reason } } },
    };
    const fixture = writeR1Chain(root, { evidencePath, validationPath, examUid, row });
    const accepted = verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: fixture.assignment, examUid, bank: [{ id: 1, templateKey: null }] });
    assert.equal(accepted.validation.disposition, 'PASS');
    assert.equal(accepted.evidence.rows[0].axisEvidence.META.status, 'PASS_WITH_META_ONLY_DEBT');
    for (const { badRow, badQuestion } of [
      { badRow: { ...row, metaDebtReason: '' }, badQuestion: { id: 1, templateKey: null } },
      { badRow: { ...row, axisEvidence: { META: { ...row.axisEvidence.META, nullDebt: { fields: ['templateKey'], reason: '' } } } }, badQuestion: { id: 1, templateKey: null } },
      { badRow: row, badQuestion: { id: 1, templateKey: 'TPL_UNREVIEWED' } },
      { badRow: { ...row, metaDebtFields: ['templateKey', 'problemTypeKey'] }, badQuestion: { id: 1, templateKey: null } },
    ]) {
      const invalid = writeR1Chain(root, { evidencePath, validationPath, examUid, row: badRow });
      assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: invalid.assignment, examUid, bank: [badQuestion] }), /R1_META_PROOF_META_PASS_REQUIRED/);
    }
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('admits only ROOT-bound Maesan q1 and q6-q9 PT/TPL projection debt while keeping source values and manual holds', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-meta-core-debt-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const examUid = '23_매산여고_1학기_중간_고2_확률과통계';
  const allowedQids = [1, 6, 7, 8, 9];
  const metaDebtFields = ['problemTypeKey', 'templateKey'];
  const metaDebtReason = 'Synthetic unmaterialized PT/TPL projection';
  const qualityContractVersion = 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006';
  const coreFieldsMustMatchSource = [
    'standardCourse', 'standardUnitKey', 'standardUnit', 'standardUnitOrder', 'subUnitKey', 'subUnit',
    'difficultyBucket', 'difficultyConfidence', 'difficultyBoundaryFlag', 'legacyLevelCompatibility', 'level',
  ];
  const evidencePath = 'archive/analysis/fixture/R1.evidence.json';
  const validationPath = 'archive/analysis/fixture/R1.validation.json';
  const admissionPath = 'archive/analysis/fixture/root-admission.json';
  const bank = Array.from({ length: 9 }, (_, index) => ({
    id: index + 1, standardCourse: '확률과 통계', standardUnitKey: 'H15-PS-01', standardUnit: '경우의 수', standardUnitOrder: 1,
    subUnitKey: 'H15-PS-01-COMBINATION', subUnit: '조합', difficultyBucket: 2, difficultyConfidence: 'high',
    difficultyBoundaryFlag: 'NONE', legacyLevelCompatibility: 'NORMAL', level: '하', reviewStatus: 'manual_review',
    problemTypeKey: index ? 'PT_FIXTURE' : null, templateKey: index ? 'TPL_FIXTURE' : null,
    projectionStatus: index ? 'PROJECTION_BINDING_PENDING' : 'PROJECTION_UNMATERIALIZED',
  }));
  const rows = bank.map((question, index) => {
    const qid = index + 1;
    return allowedQids.includes(qid)
      ? { verdict: qid === 1 ? 'PASS_WITH_META_DEBT' : 'PASS', metaReview: {
          status: qid === 1 ? 'META_ONLY_UNRESOLVED' : 'PROJECTION_BINDING_PENDING',
          currentFields: question, metaDebtFields, metaDebtReason,
        } }
      : { verdict: 'PASS', metaReview: { status: 'PASS' } };
  });
  const fixture = writeR1Chain(root, { evidencePath, validationPath, examUid, rows });
  const { assignment, evidence, validation } = fixture;
  const scope = {
    examUid, productionPath: `archive/exams/original/high/h2/1mid/${examUid}.js`,
    sourceRawSha256: assignment.artifactRawSha256, sourceGitBlobSha1: assignment.validatorRawBufferBlobSha1,
    lockedRosterSha256: 'c'.repeat(64), questionCount: bank.length, allowedQids, runId: 'fixture',
  };
  evidence.artifactRawSha256 = scope.sourceRawSha256;
  const writeJson = (relative, data) => {
    const target = path.join(root, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const bytes = Buffer.from(JSON.stringify(data));
    fs.writeFileSync(target, bytes);
    return { path: relative, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
  };
  const r1Evidence = writeJson(evidencePath, evidence);
  const r1Validation = { path: validationPath, sha256: assignment.r1ValidationSha256 };
  const rootAuthorityReference = writeJson('archive/analysis/fixture/root-authority.json', {
    decisionAuthority: 'ROOT_DELEGATED', runId: scope.runId, roster: { sha256: scope.lockedRosterSha256 },
    scope: [{ examUid, productionPath: scope.productionPath }],
  });
  const citationFiles = [
    'docs/rules/01_CANONICAL/JS아카이브_표준단원키_마스터테이블.md',
    'docs/rules/01_CANONICAL/JS아카이브_세부단원_운영규칙_v1.md',
    'docs/rules/01_CANONICAL/JS아카이브_문항메타_파운데이션_운영규칙_v1.md',
    'docs/rules/01_CANONICAL/JS아카이브_difficultyBucket_5단계_운영규칙_v1.3.md',
    'archive/data/master_tables/js_archive_tag_master.json',
    'archive/data/meta-foundation/compiled/taxonomy_registry.json',
    'archive/data/meta-foundation/compiled/curriculum_bindings.json',
    'archive/data/meta-foundation/canonical/packs/probability-statistics/taxonomy.json',
  ].map(file => writeJson(file, { fixtureCitation: file }));
  const admissionRows = allowedQids.map(qid => {
    const q = bank[qid - 1];
    return {
      qid, expectedR1Verdict: rows[qid - 1].verdict, expectedR1MetaReviewStatus: rows[qid - 1].metaReview.status,
      expectedProjectionStatus: q.projectionStatus, metaDebtFields, metaDebtReason,
      coreMetaAssessment: {
        standardCourseValid: true, standardUnitValid: true, standardUnitOrderValid: true,
        registeredL2Valid: true, difficultyFieldsValid: true, difficultyLevelMappingValid: true,
        priorR1DifficultyReview: { currentBucket: 2, independentBucket: 2, confidence: 'high', boundaryFlag: 'NONE', legacyLevelCompatibility: 'NORMAL' },
      },
      registeredL2: { status: 'active', key: q.subUnitKey, standardUnitKey: q.standardUnitKey },
      projectionAssessment: {
        disposition: qid === 1 ? 'META_ONLY_UNRESOLVED_NO_SINGLE_PRIMARY; do not claim semantic PASS' : 'PROJECTION_BINDING_PENDING',
        retainedKeysActiveAndSameParent: qid === 1 ? null : true,
        exactCurrentL2BindingCount: qid === 1 ? null : 0,
        currentProblemTypeKey: q.problemTypeKey, currentTemplateKey: q.templateKey,
      },
    };
  });
  const supplement = {
    schemaVersion: 'JS_ARCHIVE_R1_META_CORE_DEBT_SUPPLEMENT_V1', examUid, stage: 'R1_SUPPLEMENTAL_META_ONLY',
    qualityContractVersion, executionLine: 'CODEX', sourceRawSha256: scope.sourceRawSha256,
    sourceRawBufferBlobSha1: scope.sourceGitBlobSha1, fullArtifactDenominator: bank.length, scopeQids: allowedQids,
    priorR1Evidence: r1Evidence, priorR1ValidatorReport: r1Validation, citationFiles,
    rows: admissionRows.map(row => ({
      qid: row.qid, currentMeta: bank[row.qid - 1], coreMetaAssessment: row.coreMetaAssessment,
      registeredMasterRows: { subUnit: { ...row.registeredL2, parentKey: row.registeredL2.standardUnitKey } },
      projectionAssessment: { ...row.projectionAssessment, status: row.expectedProjectionStatus, metaDebtFields, metaDebtReason },
    })),
  };
  const metaCoreDebtSupplement = { ...writeJson('archive/analysis/fixture/R1.supplement.json', supplement), schemaVersion: supplement.schemaVersion };
  const admission = {
    schemaVersion: 'JS_ARCHIVE_ROOT_R1_META_CORE_DEBT_ADMISSION_V1', executionLine: 'CODEX', qualityContractVersion,
    decisionAuthority: 'ROOT_DELEGATED', status: 'ROOT_AUTHORIZED_BOUNDED_ADMISSION',
    scope, rootAuthorityReference, metaCoreDebtSupplement, r1Evidence, r1Validation,
    admissionPolicy: {
      allowedMetaDebtFields: metaDebtFields, coreFieldsMustMatchSource, requireRegisteredL2: true,
      requireDifficultyCurrentEqualsIndependent: true, requireReviewStatusManual: true,
      requireR1V2ActiveArtifactPass: true, requireFullQuestionDenominator: true, rows: admissionRows,
      q6to9ProjectionPending: { r1MetaReviewStatus: 'PROJECTION_BINDING_PENDING' },
    },
    outputConstraints: {
      reviewStatus: 'manual_review', metadataStatus: 'approved_partial_with_explicit_holds',
      fieldStatusForDebtFields: 'manual_review_pending', projectionStatusCopied: true,
      metaDebtFieldsAndReasonCopied: true, semanticPassClaim: false, sourceValuesUnchanged: true, automaticEligibilityPromoted: false,
    },
  };
  Object.assign(assignment, {
    productionRelativePath: scope.productionPath, lockedRosterSha256: scope.lockedRosterSha256,
    producerAuthorityPath: rootAuthorityReference.path, producerAuthoritySha256: rootAuthorityReference.sha256,
    r1EvidenceSha256: r1Evidence.sha256, r1EvidenceReferencePath: validation.evidenceRef,
    r1MetaCoreDebtAdmissionPath: admissionPath, r1MetaCoreDebtAdmissionSha256: writeJson(admissionPath, admission).sha256,
  });
  const bound = verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment, examUid, bank });
  assert.equal(bound.validation.disposition, 'PASS');
  assert.deepEqual(bound.metaDebtRows.map(row => row.qid), [1, 6, 7, 8, 9]);
  assert.equal(bound.metaDebtAdmission.path, admissionPath);

  const identities = bank.map((_, index) => ({ questionUid: `fixture-${index + 1}`, sourceOrdinal: index + 1, sourceQuestionNo: index + 1, sourceFingerprint: `fp-${index + 1}` }));
  const metadataRows = makeTargetMetadataRows({ sourceFile: admission.scope.productionPath.replace(/^archive\/exams\//, ''), bank, identityRows: identities, r1EvidencePath: evidencePath, r1MetaDebtRows: bound.metaDebtRows });
  for (const qid of [1, 6, 7, 8, 9]) {
    const source = bank[qid - 1], projected = metadataRows[qid - 1];
    assert.equal(projected.reviewStatus, 'manual_review');
    assert.equal(projected.metadataStatus, 'approved_partial_with_explicit_holds');
    assert.equal(projected.fieldStatus.problemType, 'manual_review_pending');
    assert.equal(projected.fieldStatus.template, 'manual_review_pending');
    assert.equal(projected.projectionStatus, source.projectionStatus);
    assert.deepEqual(projected.metaDebtFields, ['problemTypeKey', 'templateKey']);
    assert.equal(projected.problemTypeKey, source.problemTypeKey);
    assert.equal(projected.templateKey, source.templateKey);
  }
  assert.equal(metadataRows[0].problemTypeKey, null);
  assert.equal(metadataRows[0].templateKey, null);

  const ordinaryAssignment = { ...assignment };
  delete ordinaryAssignment.r1MetaCoreDebtAdmissionPath;
  delete ordinaryAssignment.r1MetaCoreDebtAdmissionSha256;
  assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath, validationPath, assignment: ordinaryAssignment, examUid, bank }), /R1_META_PROOF_META_PASS_REQUIRED/);

  for (const mutate of [
    copy => { copy.scope.allowedQids = [1, 6, 7, 8]; },
    copy => { copy.r1Evidence.sha256 = '0'.repeat(64); },
    copy => { copy.metaCoreDebtSupplement.sha256 = '0'.repeat(64); },
    copy => { copy.admissionPolicy.rows[0].coreMetaAssessment.registeredL2Valid = false; },
    copy => { copy.admissionPolicy.rows[1].registeredL2.status = 'missing'; },
  ]) {
    const invalid = JSON.parse(JSON.stringify(admission));
    mutate(invalid);
    assert.throws(() => verifyR1MetaCoreDebtAdmission({ admission: invalid, evidence, assignment, examUid, bank, root }));
  }
  const badBank = JSON.parse(JSON.stringify(bank));
  badBank[0].standardUnitKey = 'H15-PS-99';
  assert.throws(() => verifyR1MetaCoreDebtAdmission({ admission, evidence, assignment, examUid, bank: badBank, root }), /R1_META_CORE_ADMISSION_SUPPLEMENT_CORE_MISMATCH/);
  const otherUnresolved = JSON.parse(JSON.stringify(evidence));
  otherUnresolved.rows[1].metaReview.status = 'META_ONLY_UNRESOLVED';
  assert.throws(() => verifyR1MetaCoreDebtAdmission({ admission, evidence: otherUnresolved, assignment, examUid, bank, root }), /R1_META_CORE_ADMISSION_SCOPE_EXPANSION_REJECTED/);
  const wrongContract = JSON.parse(JSON.stringify(evidence));
  wrongContract.qualityContractVersion = 'LEGACY';
  assert.throws(() => verifyR1MetaCoreDebtAdmission({ admission, evidence: wrongContract, assignment, examUid, bank, root }), /R1_META_CORE_ADMISSION_R1_CONTRACT_INVALID/);

  const temporaryAuthorityRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-live-meta-authority-'));
  try {
    const proofReferences = [admission.rootAuthorityReference, admission.metaCoreDebtSupplement, ...supplement.citationFiles];
    for (const ref of proofReferences) {
      const source = path.join(root, ...ref.path.split('/'));
      const target = path.join(temporaryAuthorityRoot, ...ref.path.split('/'));
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(source, target);
    }
    assert.equal(verifyR1MetaCoreDebtAdmission({ admission, evidence, assignment, examUid, bank, root: temporaryAuthorityRoot }).length, 5);
    const changedAuthorityPath = path.join(temporaryAuthorityRoot, ...supplement.citationFiles[5].path.split('/'));
    fs.appendFileSync(changedAuthorityPath, '\nchanged after supplement freeze\n');
    assert.throws(() => verifyR1MetaCoreDebtAdmission({ admission, evidence, assignment, examUid, bank, root: temporaryAuthorityRoot }), /R1_META_CORE_ADMISSION_LIVE_CITATION_SHA256_MISMATCH/);
  } finally { fs.rmSync(temporaryAuthorityRoot, { recursive: true, force: true }); }
});

test('serializes a reuse R1 proof without assuming the optional Meta-debt row list exists', () => {
  const summary = serializeR1MetaProofSummary({
    relative: 'archive/analysis/reuse/R1.evidence.json',
    evidenceSha256: 'a'.repeat(64),
    evidenceCleanLfSha256: 'b'.repeat(64),
    validationRelative: 'archive/analysis/reuse/R1.validation.json',
    validationSha256: 'c'.repeat(64),
    validation: { validatorMode: 'R1_V2', disposition: 'PASS' },
  }, { artifactSha: 'd'.repeat(40), artifactRawSha256: 'e'.repeat(64), artifactRawBufferBlobSha1: 'd'.repeat(40), rows: [{ qid: 1 }] });
  assert.equal(summary.allMetaAxesPass, true);
  assert.equal(Object.hasOwn(summary, 'metaDebtQids'), false);
  assert.doesNotThrow(() => JSON.stringify(summary));
});

test('accepts PASS_AFTER_ITEM_RECOVERY only with cleared source status, fresh scoped R1/R2 proof, and active current artifact PASS', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-item-recovery-'));
  try {
    const fixture = writeItemRecoveryR1Chain(root);
    const bound = verifyR1EvidenceBinding({ root, evidencePath: fixture.evidencePath, validationPath: fixture.validationPath, assignment: fixture.assignment, examUid: fixture.evidence.examUid, bank: fixture.bank });
    assert.equal(bound.validation.disposition, 'PASS');
    assert.equal(bound.validation.artifactContract.active, true);
    assert.equal(bound.evidence.rows[17].verdict, 'PASS_AFTER_ITEM_RECOVERY');
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('accepts a physically cleared q18 whose source marker was removed, only with exact scoped closure proof', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-item-recovery-removed-marker-'));
  try {
    const fixture = writeItemRecoveryR1Chain(root, { q18SourceItemStatusPresent: false });
    const bound = verifyR1EvidenceBinding({ root, evidencePath: fixture.evidencePath, validationPath: fixture.validationPath, assignment: fixture.assignment, examUid: fixture.evidence.examUid, bank: fixture.bank });
    assert.equal(Object.hasOwn(fixture.bank[17], 'itemStatus'), false);
    assert.equal(bound.validation.disposition, 'PASS');
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('requires explicit physical-clear closure evidence when the source itemStatus marker is absent', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-item-recovery-clear-proof-'));
  try {
    const fixture = writeItemRecoveryR1Chain(root, { q18SourceItemStatusPresent: false });
    const row = fixture.evidence.rows[17];
    const recoveryRef = row.provenanceEvidence.authorizedReplacement.itemRecoveryEvidence;
    const recoveryAbs = path.join(root, ...recoveryRef.path.split('/'));
    const recovery = JSON.parse(fs.readFileSync(recoveryAbs, 'utf8'));
    recovery.reviewStatus.physicalItemStatus = 'HOLD';
    const bytes = Buffer.from(JSON.stringify(recovery)); fs.writeFileSync(recoveryAbs, bytes);
    recoveryRef.sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
    const evidenceAbs = path.join(root, ...fixture.evidencePath.split('/'));
    const evidenceBytes = Buffer.from(JSON.stringify(fixture.evidence)); fs.writeFileSync(evidenceAbs, evidenceBytes);
    fixture.assignment.r1EvidenceSha256 = crypto.createHash('sha256').update(evidenceBytes).digest('hex');
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath: fixture.evidencePath, validationPath: fixture.validationPath, assignment: fixture.assignment, examUid: fixture.evidence.examUid, bank: fixture.bank }), /R1_ITEM_RECOVERY_CLOSED_EVIDENCE_CLEAR_PROOF_REQUIRED/);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('rejects a two-step clear chain when any original-map non-target hash differs from current parsed objects', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-item-recovery-two-step-invariant-'));
  try {
    const fixture = writeItemRecoveryR1Chain(root, { q18SourceItemStatusPresent: false });
    const row = fixture.evidence.rows[17];
    const invariantRef = row.provenanceEvidence.authorizedReplacement.nonTargetInvariant;
    const invariantAbs = path.join(root, ...invariantRef.path.split('/'));
    const invariant = JSON.parse(fs.readFileSync(invariantAbs, 'utf8'));
    invariant.nonTargetParsedObjectSha256['1'] = 'f'.repeat(64);
    const invariantBytes = Buffer.from(JSON.stringify(invariant)); fs.writeFileSync(invariantAbs, invariantBytes);
    invariantRef.sha256 = crypto.createHash('sha256').update(invariantBytes).digest('hex');
    const evidenceAbs = path.join(root, ...fixture.evidencePath.split('/'));
    const evidenceBytes = Buffer.from(JSON.stringify(fixture.evidence)); fs.writeFileSync(evidenceAbs, evidenceBytes);
    fixture.assignment.r1EvidenceSha256 = crypto.createHash('sha256').update(evidenceBytes).digest('hex');
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath: fixture.evidencePath, validationPath: fixture.validationPath, assignment: fixture.assignment, examUid: fixture.evidence.examUid, bank: fixture.bank }), /R1_ITEM_RECOVERY_HOLD_CLEAR_NON_TARGET_OBJECTS_CHANGED/);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('rejects item-recovery PASS when q18 still HOLD, META fails, R2 does not MATCH, or artifact PASS is absent', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-item-recovery-reject-'));
  try {
    const reject = ({ q18ItemStatus, q18MetaStatus, verdict, r2Disposition, artifactDisposition, artifactActive }) => {
      const fixture = writeItemRecoveryR1Chain(root, { q18ItemStatus, q18MetaStatus, verdict });
      if (r2Disposition) {
        const q18 = fixture.evidence.rows[17]; q18.provenanceEvidence.freshScopeReviews.r2.comparison.disposition = r2Disposition;
      }
      if (r2Disposition || q18ItemStatus || q18MetaStatus || verdict || artifactDisposition || artifactActive !== undefined) {
        const evidenceFile = path.join(root, ...fixture.evidencePath.split('/'));
        const bytes = Buffer.from(JSON.stringify(fixture.evidence)); fs.writeFileSync(evidenceFile, bytes);
        fixture.assignment.r1EvidenceSha256 = crypto.createHash('sha256').update(bytes).digest('hex');
        const report = JSON.parse(fs.readFileSync(path.join(root, ...fixture.validationPath.split('/')), 'utf8'));
        report.artifactSha = fixture.assignment.validatorRawBufferBlobSha1;
        if (artifactDisposition) report.artifactContract.disposition = artifactDisposition;
        if (artifactActive === false) report.artifactContract.active = false;
        const validationBytes = Buffer.from(JSON.stringify(report)); fs.writeFileSync(path.join(root, ...fixture.validationPath.split('/')), validationBytes);
        fixture.assignment.r1ValidationSha256 = crypto.createHash('sha256').update(validationBytes).digest('hex');
      }
      assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath: fixture.evidencePath, validationPath: fixture.validationPath, assignment: fixture.assignment, examUid: fixture.evidence.examUid, bank: fixture.bank }));
    };
    reject({ q18ItemStatus: 'HOLD' });
    reject({ q18ItemStatus: 'PENDING' });
    reject({ q18MetaStatus: 'HOLD' });
    reject({ r2Disposition: 'MISMATCH' });
    reject({ artifactDisposition: 'FAIL' });
    reject({ artifactActive: false });
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

function writeJson(root, relative, value) {
  const file = path.join(root, ...relative.split('/'));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const bytes = Buffer.from(JSON.stringify(value));
  fs.writeFileSync(file, bytes);
  return { file, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
}

test('accepts an authorized historical R1 proof only through current R3 and MAIN_DONE reuse chain', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-reuse-chain-'));
  try {
    const runId = 'archive2-h2-math2-geometry-20261007';
    const examUid = '20_매산고_2학기_기말_고2_수학II';
    const productionPath = 'archive/exams/original/high/h2/2final/20_매산고_2학기_기말_고2_수학II.js';
    const oldArtifactSha = 'b'.repeat(40);
    const qids = [1];
    const historicalR1Path = `archive/analysis/qualification-20261006/${examUid}/R1.evidence.json`;
    const historicalR1ValidationPath = `archive/analysis/qualification-20261006/${examUid}/R1.validation.json`;
    const currentR3ValidationPath = `archive/analysis/qualification-20261006/${examUid}/R3.validation.json`;
    const currentR3EvidencePath = `archive/analysis/qualification-20261006/${examUid}/R3.evidence.json`;
    const currentR3AdjudicationPath = `archive/analysis/qualification-20261006/${examUid}/R3.render-repair-adjudication.json`;
    const reuseAssessmentPath = `archive/analysis/${examUid}/codex-${runId}/R3-reuse-assessment.json`;
    const mainDonePath = `archive/analysis/${examUid}/codex-${runId}/ROOT.MAIN_DONE.reuse-receipt.current-closeout.json`;
    const mainDoneIntakePath = `archive/analysis/${examUid}/codex-${runId}/ROOT.MAIN_DONE.reuse-intake.json`;
    const renderPath = `archive/analysis/${examUid}/codex-${runId}/ROOT.render-receipt.raw-ref-compat.json`;
    const loadedJsPath = `archive/analysis/${examUid}/codex-${runId}/loaded.js`;
    const renderValidationPath = `archive/analysis/${examUid}/codex-${runId}/R3.render-validation.json`;
    const capturePath = `archive/analysis/${examUid}/codex-${runId}/capture.png`;
    const loadedJs = Buffer.from('window.questionBank = [{id: 1}];');
    const currentArtifactSha = crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${loadedJs.length}\0`), loadedJs])).digest('hex');
    const currentRawSha = crypto.createHash('sha256').update(loadedJs).digest('hex');
    const loadedJsFile = path.join(root, ...loadedJsPath.split('/'));
    fs.mkdirSync(path.dirname(loadedJsFile), { recursive: true }); fs.writeFileSync(loadedJsFile, loadedJs);
    const captureFile = path.join(root, ...capturePath.split('/'));
    fs.writeFileSync(captureFile, Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const r1 = {
      schemaVersion: 'JS_ARCHIVE_STAGE_EVIDENCE_v2', qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006',
      executionLine: 'CODEX', stage: 'R1', examUid, artifactSha: oldArtifactSha, currentArtifact: { fileSha256: 'e'.repeat(64) },
      rows: [{ qid: 1, independentAnswer: 'x', independentAnswerFrozenBeforeStoredAnswer: true, storedAnswer: 'x', compareResult: 'MATCH', verdict: 'PASS_AFTER_REPAIR', axisEvidence: { meta: { status: 'PASS_AFTER_RECHECK' } } }],
    };
    const r1File = writeJson(root, historicalR1Path, r1);
    const r1CleanLfSha = crypto.createHash('sha256').update(Buffer.from(JSON.stringify(r1), 'utf8')).digest('hex');
    const r1Validation = { ok: true, validatorMode: 'R1_V2', stage: 'R1', examUid, artifactSha: oldArtifactSha,
      evidenceRef: path.join(root, ...historicalR1Path.split('/')), evidenceSha256: r1CleanLfSha, denominator: 1, rowCount: 1, disposition: 'PASS', issues: [] };
    const r1ValidationFile = writeJson(root, historicalR1ValidationPath, r1Validation);
    const r3Validation = { ok: true, validatorMode: 'R3_V2', stage: 'R3', examUid, artifactSha: currentArtifactSha,
      questionCount: 1, scopeCount: 1, rowCount: 1, evidenceRef: path.join(root, ...currentR3EvidencePath.split('/')), disposition: 'PASS', issues: [],
      qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006', executionLine: 'CODEX', artifactContract: { active: true } };
    const r3ValidationFile = writeJson(root, currentR3ValidationPath, r3Validation);
    const r3Evidence = { schemaVersion: 'JS_ARCHIVE_STAGE_EVIDENCE_v2', stage: 'R3', examUid, artifactSha: currentArtifactSha,
      upstreamSeals: { r1: { artifactSha: oldArtifactSha, sha256: r1CleanLfSha } },
      artifactDispositions: { artifactSha: currentArtifactSha, rows: [{ qid: 1, artifactSha: currentArtifactSha, metaDisposition: 'PASS_AFTER_RECHECK' }] }, rows: [] };
    const r3EvidenceFile = writeJson(root, currentR3EvidencePath, r3Evidence);
    const r3AdjudicationFile = writeJson(root, currentR3AdjudicationPath, { stage: 'R3', examUid, finalArtifactSha: currentArtifactSha, changedFields: [{ qid: 1, field: 'solution' }] });
    const renderValidationFile = writeJson(root, renderValidationPath, r3Validation);
    const renderReceipt = { qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006', executionLine: 'CODEX', status: 'RENDER_PASS', artifactSha: currentArtifactSha, qids,
      loadedJs: { path: loadedJsPath, sha256: crypto.createHash('sha256').update(loadedJs).digest('hex') },
      r3Validation: { path: renderValidationPath, sha256: renderValidationFile.sha256 }, assets: [],
      cases: ['exam/desktop','exam/mobile','sol/desktop','sol/mobile','ans/desktop','ans/mobile'].map(id => ({ id, status: 'PASS', viewport: { width: id.endsWith('mobile') ? 390 : 1200, height: 800 },
        captures: [{ image: { path: capturePath, sha256: crypto.createHash('sha256').update(fs.readFileSync(captureFile)).digest('hex') }, qids }], loadedAssets: [], mathJaxStatus: 'PASS', layoutReviewStatus: 'PASS', assetDecodeStatus: 'PASS' })) };
    const renderFile = writeJson(root, renderPath, renderReceipt);
    const originalMainDonePath = `archive/analysis/qualification-20261006/${examUid}/MAIN_DONE.receipt.json`;
    const originalMainDoneFile = writeJson(root, originalMainDonePath, { status: 'MAIN_DONE', artifactSha: currentArtifactSha, productionPath });
    const mainDoneFile = writeJson(root, mainDonePath, { qualityContractVersion: 'JS_ARCHIVE_QUALITY_CONTRACT_V2_20261006', executionLine: 'CODEX', status: 'MAIN_DONE',
      artifactSha: currentArtifactSha, productionPath, remoteMainSha: 'f'.repeat(40), renderReceipt: { path: renderPath, sha256: renderFile.sha256 },
      originalMainDoneReceipt: { path: originalMainDonePath, sha256: originalMainDoneFile.sha256 } });
    const intakeFile = writeJson(root, mainDoneIntakePath, { ok: true, disposition: 'PASS', issues: [] });
    const reuseAssessmentFile = writeJson(root, reuseAssessmentPath, { assessment: 'REUSE_ELIGIBLE_EXISTING_MAIN_DONE',
      validatorDisposition: { disposition: 'PASS_REUSED', issues: [] }, currentArtifact: { rawSha256: currentRawSha, gitBlobSha1: currentArtifactSha },
      r3Validation: { ok: true, artifactSha: currentArtifactSha, questionCount: 1 }, mainDone: { status: 'MAIN_DONE', artifactSha: currentArtifactSha } });
    const manifestRow = { index: 3, examUid, productionPath, reuse: true, metaSemanticsUnchangedConfirmed: true,
      historicalR1Evidence: historicalR1Path, historicalR1Validation: historicalR1ValidationPath, currentR3Validation: currentR3ValidationPath,
      currentR3Evidence: currentR3EvidencePath, currentR3Adjudication: currentR3AdjudicationPath, reuseAssessment: reuseAssessmentPath, mainDoneReceipt: mainDonePath };
    const manifestPath = 'archive/analysis/run/ROOT.current-registration-r1-path-manifest.json';
    const manifestFile = writeJson(root, manifestPath, { schemaVersion: 'ROOT_CURRENT_VALID_R1_REGISTRATION_PATHS_V1', status: 'ACTUAL_VALIDATED_PROOFS_REFERENCED_NO_SEMANTIC_PROMOTION', runId, rows: [null,null,null,manifestRow] });
    const proofFiles = [reuseAssessmentFile, mainDoneFile, r1File, r1ValidationFile, r3ValidationFile, r3EvidenceFile, r3AdjudicationFile, originalMainDoneFile, renderFile, intakeFile];
    const proofHashes = Object.fromEntries(proofFiles.map(file => [path.relative(root, file.file).split(path.sep).join('/'), file.sha256]));
    const assignment = { runId, artifactRawSha256: currentRawSha, validatorRawBufferBlobSha1: currentArtifactSha,
      r1ReuseManifestPath: manifestPath, r1ReuseManifestSha256: manifestFile.sha256, r1ReuseProofSha256ByPath: proofHashes };
    const bound = verifyR1ReuseBinding({ root, manifestPath, assignment, examUid, rosterIndex: 3, productionPath, bank: [{ id: 1 }] });
    assert.equal(bound.evidence.artifactSha, oldArtifactSha);
    assert.notEqual(bound.evidence.artifactSha, currentArtifactSha);
    assert.equal(bound.reuse.metaSemanticsUnchangedConfirmed, true);
    assert.equal(bound.reuse.renderDisposition, 'PASS');
    const changedManifest = { schemaVersion: 'ROOT_CURRENT_VALID_R1_REGISTRATION_PATHS_V1', status: 'ACTUAL_VALIDATED_PROOFS_REFERENCED_NO_SEMANTIC_PROMOTION', runId,
      rows: [null,null,null,{ ...manifestRow, metaSemanticsUnchangedConfirmed: false }] };
    const badManifestPath = 'archive/analysis/run/bad-reuse-manifest.json';
    writeJson(root, badManifestPath, changedManifest);
    assert.throws(() => verifyR1ReuseBinding({ root, manifestPath: badManifestPath,
      assignment: { ...assignment, r1ReuseManifestPath: badManifestPath, r1ReuseManifestSha256: crypto.createHash('sha256').update(JSON.stringify(changedManifest)).digest('hex') },
      examUid, rosterIndex: 3, productionPath, bank: [{ id: 1 }] }), /R1_REUSE_SCOPE_OR_META_INVARIANCE_REQUIRED/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('rejects R1 evidence paths that escape the trusted workspace', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-r1-binding-root-'));
  try {
    assert.throws(() => verifyR1EvidenceBinding({ root, evidencePath: '../outside.json', validationPath: 'validation.json', assignment: {}, examUid, bank: [{ id: 1 }] }), /R1_EVIDENCE_PATH_OUTSIDE_ROOT/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
