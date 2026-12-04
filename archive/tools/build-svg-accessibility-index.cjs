const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const crypto = require('node:crypto');
const { assertSvgStudentLanguage, isEngineSvg, hasHiddenInternalText, hasMissingTitleDesc, substituteAccessibilityText } = require('./svg-language-contract.cjs');
// 옛 그림에 title/desc가 없어 시험지·문항·역할로 만든 기계 대체 문구를 넣은 행의 표시(textSource). 내용을 추측한 문구가 아니다.
const TEXT_SOURCE_SUBSTITUTE = 'MACHINE_SUBSTITUTE';
const { collectSvgAccessibilitySourceIndex, collectChangedSourceScope } = require('./collect-svg-accessibility-source-index.cjs');

const SCHEMA_VERSION = 'SVG_STUDENT_ACCESSIBILITY_V1';
const HASH_RE = /^[a-f0-9]{40}$/;
const SHA256_RE = /^sha256:[a-f0-9]{64}$/;
const ROLES = new Set(['problem', 'solution']);
const PROVENANCE = new Set(['SOURCE_BOUND', 'ASSET_ONLY']);
const REQUIRED_TEXT = [
  'assetRef', 'svgSha256', 'gitBlobSha', 'visualRole', 'titleKo', 'descriptionKo', 'provenanceStatus'
];

function fail(code, detail) {
  throw new Error(`${code}${detail ? `:${detail}` : ''}`);
}

function gitBlobSha(bytes) {
  const header = Buffer.from(`blob ${bytes.length}\0`, 'utf8');
  return crypto.createHash('sha1').update(Buffer.concat([header, bytes])).digest('hex');
}

function decodeXmlText(value) {
  return String(value).replace(/&(#x[0-9a-f]+|#[0-9]+|amp|lt|gt|quot|apos);/gi, (entity, body) => {
    const lower = body.toLowerCase();
    if (lower === 'amp') return '&';
    if (lower === 'lt') return '<';
    if (lower === 'gt') return '>';
    if (lower === 'quot') return '"';
    if (lower === 'apos') return "'";
    const codePoint = lower.startsWith('#x') ? Number.parseInt(lower.slice(2), 16) : Number.parseInt(lower.slice(1), 10);
    if (!Number.isInteger(codePoint) || codePoint < 0 || codePoint > 0x10ffff || (codePoint >= 0xd800 && codePoint <= 0xdfff)) return entity;
    return String.fromCodePoint(codePoint);
  }).trim().replace(/\s+/g, ' ');
}

function svgAccessibilityText(svgBytes, assetRef) {
  const source = svgBytes.toString('utf8');
  const titleMatch = source.match(/<(?:[a-z_][\w.-]*:)?title\b[^>]*>([\s\S]*?)<\/(?:[a-z_][\w.-]*:)?title\s*>/i);
  const descriptionMatch = source.match(/<(?:[a-z_][\w.-]*:)?desc\b[^>]*>([\s\S]*?)<\/(?:[a-z_][\w.-]*:)?desc\s*>/i);
  if (!titleMatch || !descriptionMatch || /<[^>]+>/.test(titleMatch[1]) || /<[^>]+>/.test(descriptionMatch[1])) {
    fail('SVG_ACCESSIBILITY_METADATA_MISSING', assetRef);
  }
  return { titleKo: decodeXmlText(titleMatch[1]), descriptionKo: decodeXmlText(descriptionMatch[1]) };
}

function validateAssetRef(value) {
  if (typeof value !== 'string' || !value || value.includes('\\') || value.includes('?') || value.includes('#') || /%2e|%2f|%5c/i.test(value)) {
    fail('INVALID_SVG_ACCESSIBILITY_ASSET_REF', String(value));
  }
  const normalized = path.posix.normalize(value);
  if (normalized !== value || !normalized.startsWith('assets/') || !normalized.toLowerCase().endsWith('.svg') || normalized.split('/').includes('..')) {
    fail('INVALID_SVG_ACCESSIBILITY_ASSET_REF', String(value));
  }
  return normalized;
}

function validateRecord(record, repoRoot, seen, options = {}) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) fail('INVALID_SVG_ACCESSIBILITY_RECORD');
  for (const key of REQUIRED_TEXT) {
    if (typeof record[key] !== 'string' || (!record[key].trim() && !['titleKo', 'descriptionKo'].includes(key))) fail('INVALID_SVG_ACCESSIBILITY_FIELD', key);
  }
  if (typeof record.sourceExamRef !== 'string' || typeof record.sourceQid !== 'string') {
    fail('INVALID_SVG_ACCESSIBILITY_FIELD', 'sourceExamRef/sourceQid');
  }
  if (!ROLES.has(record.visualRole)) fail('INVALID_SVG_ACCESSIBILITY_ROLE', record.visualRole);
  if (!PROVENANCE.has(record.provenanceStatus)) fail('INVALID_SVG_ACCESSIBILITY_PROVENANCE', record.provenanceStatus);
  if (typeof record.answerHintFree !== 'boolean') fail('INVALID_SVG_ACCESSIBILITY_FIELD', 'answerHintFree');
  const hasSourceRefs = Boolean(record.sourceExamRef.trim() && record.sourceQid.trim());
  if ((record.provenanceStatus === 'SOURCE_BOUND' && !hasSourceRefs)
      || (record.provenanceStatus === 'ASSET_ONLY' && (record.sourceExamRef.trim() || record.sourceQid.trim()))) {
    fail('INVALID_SVG_ACCESSIBILITY_PROVENANCE_REFS', record.assetRef);
  }
  if (record.provenanceStatus === 'ASSET_ONLY' && record.answerHintFree !== false) {
    fail('SVG_ACCESSIBILITY_ASSET_ONLY_NOT_HINT_CLEARED', record.assetRef);
  }
  if (record.visualRole === 'problem' && (record.provenanceStatus !== 'SOURCE_BOUND' || record.answerHintFree !== true)) {
    fail('SVG_ACCESSIBILITY_PROBLEM_NOT_SOURCE_BOUND', record.assetRef);
  }
  if (!SHA256_RE.test(record.svgSha256)) fail('INVALID_SVG_ACCESSIBILITY_SHA256', record.assetRef);
  if (!HASH_RE.test(record.gitBlobSha)) fail('INVALID_SVG_ACCESSIBILITY_GIT_BLOB_SHA', record.assetRef);

  const assetRef = validateAssetRef(record.assetRef);
  const roleKey = `${assetRef}\u0000${record.visualRole}`;
  if (seen.has(roleKey)) fail('DUPLICATE_SVG_ACCESSIBILITY_RECORD', `${assetRef}:${record.visualRole}`);
  seen.add(roleKey);

  const assetRoot = path.resolve(repoRoot, 'archive', 'assets');
  const assetPath = path.resolve(repoRoot, 'archive', assetRef);
  if (!assetPath.startsWith(assetRoot + path.sep) || !fs.existsSync(assetPath) || !fs.statSync(assetPath).isFile()) {
    fail('SVG_ACCESSIBILITY_ASSET_NOT_FOUND', assetRef);
  }
  const bytes = fs.readFileSync(assetPath);
  const newPath = options.isNewPath ? () => options.isNewPath(assetRef) : false;
  assertSvgStudentLanguage(bytes.toString('utf8'), { assetRef, advisory: options.advisory, newPath });
  const substitute = record.textSource === TEXT_SOURCE_SUBSTITUTE;
  if (record.textSource !== undefined && !substitute) fail('INVALID_SVG_ACCESSIBILITY_TEXT_SOURCE', assetRef);
  // 대체 문구 행은 그림에 쓰인 글이 없다는 뜻이다. 엔진 그림(엔진 표지가 있는 그림)은 원래 대체 문구를 받지 않는다.
  // 예외: title/desc에 내부 용어가 든 그림, title/desc가 아예 없는 그림은 엔진 그림이어도 그 행만 대체 문구를 쓴다
  // (화면에는 안 보이는 글이라 등록·배포를 세우지 않는다. 등록 실행 45334205571 사례, 2026-11-24).
  if (substitute && isEngineSvg(bytes.toString('utf8'), { newPath }) && !hasHiddenInternalText(bytes.toString('utf8'), { assetRef }) && !hasMissingTitleDesc(bytes.toString('utf8'), { assetRef })) fail('SVG_ACCESSIBILITY_SUBSTITUTE_FOR_ENGINE_SVG', assetRef);
  if (!substitute) {
    const svgText = svgAccessibilityText(bytes, assetRef);
    if (svgText.titleKo !== record.titleKo.trim() || svgText.descriptionKo !== record.descriptionKo.trim()) {
      fail('SVG_ACCESSIBILITY_METADATA_MISMATCH', `${assetRef}:svg=${JSON.stringify(svgText)}:manifest=${JSON.stringify({ titleKo: record.titleKo.trim(), descriptionKo: record.descriptionKo.trim() })}`);
    }
  }
  const actualSha256 = crypto.createHash('sha256').update(bytes).digest('hex');
  const actualGitBlobSha = gitBlobSha(bytes);
  if (record.svgSha256 !== `sha256:${actualSha256}` || record.gitBlobSha !== actualGitBlobSha) {
    fail('SVG_ACCESSIBILITY_HASH_MISMATCH', `${assetRef}:expected=${record.svgSha256}/${record.gitBlobSha}:actual=sha256:${actualSha256}/${actualGitBlobSha}`);
  }

  const missingKorean = [['title', record.titleKo], ['desc', record.descriptionKo]]
    .filter(([, value]) => !/[가-힣]/.test(value)).map(([surface]) => surface);
  if (missingKorean.length) {
    const error = new Error(`SVG_ACCESSIBILITY_KOREAN_REQUIRED:${assetRef}`);
    error.svgFindings = missingKorean.map(surface => ({ assetRef, code: 'SVG_ACCESSIBILITY_KOREAN_REQUIRED', surface }));
    throw error;
  }

  return {
    assetRef,
    svgSha256: record.svgSha256,
    gitBlobSha: record.gitBlobSha,
    visualRole: record.visualRole,
    titleKo: record.titleKo.trim(),
    descriptionKo: record.descriptionKo.trim(),
    sourceExamRef: record.sourceExamRef,
    sourceQid: record.sourceQid,
    provenanceStatus: record.provenanceStatus,
    answerHintFree: record.answerHintFree,
    ...(substitute ? { textSource: TEXT_SOURCE_SUBSTITUTE } : {}),
    ...(options.semanticClearanceOrigin ? { semanticClearanceOrigin: options.semanticClearanceOrigin } : {})
  };
}

function manifestRecordKey(record) { return `${record.assetRef}\u0000${record.visualRole}`; }

function recordFromCurrentSvg(use, repoRoot, options = {}) {
  const assetRef = validateAssetRef(use.assetRef);
  const assetPath = path.resolve(repoRoot, 'archive', assetRef);
  const assetRoot = path.resolve(repoRoot, 'archive', 'assets');
  if (!assetPath.startsWith(assetRoot + path.sep) || !fs.existsSync(assetPath)) fail('SVG_ACCESSIBILITY_ASSET_NOT_FOUND', assetRef);
  const bytes = fs.readFileSync(assetPath);
  let text;
  try {
    text = svgAccessibilityText(bytes, assetRef);
    // title/desc에 내부 용어(source·svg 등)가 들었으면 그 글을 색인에 싣지 않고 기계 대체 문구를 쓴다. 옛·엔진 그림 구분 없음(학생 화면에는 안 보이는 글).
    if (Array.isArray(options.advisory) && hasHiddenInternalText(bytes.toString('utf8'), { assetRef })) {
      const substitute = substituteAccessibilityText(use);
      text = { titleKo: substitute, descriptionKo: substitute, textSource: TEXT_SOURCE_SUBSTITUTE };
      options.advisory.push({ assetRef, code: 'SVG_ACCESSIBILITY_INTERNAL_TEXT_SUBSTITUTED', surface: '' });
    }
  }
  catch (error) {
    // title/desc가 없는 그림은 옛 그림이든 엔진 그림이든 막지 않고 기계 대체 문구를 넣는다(등록기 advisory 목록에 남고, 엔진 회귀는 SVG 라인이 그 목록으로 고친다).
    if (!Array.isArray(options.advisory) || !String(error.message).startsWith('SVG_ACCESSIBILITY_METADATA_MISSING')) throw error;
    const substitute = substituteAccessibilityText(use);
    text = { titleKo: substitute, descriptionKo: substitute, textSource: TEXT_SOURCE_SUBSTITUTE };
    options.advisory.push({ assetRef, code: 'SVG_ACCESSIBILITY_LEGACY_TEXT_SUBSTITUTED', surface: '' });
  }
  let answerHintFree = false;
  let semanticClearanceOrigin = 'SOLUTION_SURFACE';
  if (use.visualRole === 'problem') {
    if (!['image', 'imageRef', 'problemImage', 'problemImageRef', 'originalProblemImage'].includes(use.sourceField)) {
      fail('SVG_ACCESSIBILITY_PROBLEM_SOURCE_SURFACE_UNSUPPORTED', `${assetRef}:${use.sourceExamRef}:${use.sourceQid}:${use.sourceField}`);
    }
    if (!(use.sourceExamRef.startsWith('archive/exams/')
      || use.sourceExamRef.startsWith('archive/generated/')
      || use.sourceExamRef.startsWith('archive/textbook/'))) {
      fail('SVG_ACCESSIBILITY_PROBLEM_SOURCE_AUTHORITY_UNSUPPORTED', `${assetRef}:${use.sourceExamRef}:${use.sourceQid}`);
    }
    answerHintFree = true;
    semanticClearanceOrigin = use.sourceExamRef.startsWith('archive/generated/')
      ? 'GENERATED_PRODUCTION_SOURCE_IMAGE_BINDING'
      : 'PRODUCTION_SOURCE_IMAGE_BINDING';
  }
  return {
    assetRef,
    svgSha256: `sha256:${crypto.createHash('sha256').update(bytes).digest('hex')}`,
    gitBlobSha: gitBlobSha(bytes),
    visualRole: use.visualRole,
    ...text,
    sourceExamRef: use.sourceExamRef,
    sourceQid: use.sourceQid,
    provenanceStatus: 'SOURCE_BOUND',
    answerHintFree,
    semanticClearanceOrigin
  };
}

// 관리 행(매니페스트에 사람이 확인해 박아 둔 행)의 값이 현재 그림과 달라진 경우를 가르는 오류 코드. 그림은 계속 고쳐지므로 이 불일치는 등록·배포를 막지 않는다.
const STALE_MANAGED_ROW_RE = /^(SVG_ACCESSIBILITY_HASH_MISMATCH|SVG_ACCESSIBILITY_METADATA_MISMATCH|SVG_ACCESSIBILITY_METADATA_MISSING|SVG_ACCESSIBILITY_SUBSTITUTE_FOR_ENGINE_SVG)(:|$)/;
const MANAGED_ROW_STALE = 'SVG_ACCESSIBILITY_MANAGED_ROW_STALE';

// 관리 행을 검증하되, 해시·title·desc가 현재 SVG와 다르면 던지지 않고 현재 SVG에서 다시 만든 행을 쓴다(관리 행이 아닌 그림과 같은 경로).
// 매니페스트 파일은 고치지 않는다. 그림 바이트와 무관한 값(역할, 시험지·문항 연결, ASSET_ONLY 여부)만 물려받고,
// 그림 내용에 대한 판정(answerHintFree 등)은 다시 만든 행의 기본값(해설 false, 문제는 시험지의 그림 연결로 정한다)으로 돌린다.
// 파일 없음·깨진 SVG·엔진 그림의 실제 결함은 validateRecord / assertSvgStudentLanguage가 그대로 던진다. null이면 쓸 행이 없다(문제 행인데 시험지 연결이 사라진 경우).
function validateManagedOrRegenerate(managed, representative, repoRoot, seen, options) {
  try {
    // 관리 행의 글(그림에서 따온 title/desc)에 내부 용어가 든 경우도 그대로 싣지 않고 다시 만든다(대체 문구 행).
    const assetPath = path.resolve(repoRoot, 'archive', String(managed.assetRef));
    if (fs.existsSync(assetPath) && fs.statSync(assetPath).isFile() && hasHiddenInternalText(fs.readFileSync(assetPath, 'utf8'), { assetRef: managed.assetRef })) {
      fail('SVG_ACCESSIBILITY_METADATA_MISMATCH', managed.assetRef + ':internal-text');
    }
    return validateRecord(managed, repoRoot, seen, { ...options, semanticClearanceOrigin: 'MANAGED_VERIFIED_RECORD' });
  } catch (error) {
    if (!STALE_MANAGED_ROW_RE.test(String(error && error.message))) throw error;
    seen.delete(`${managed.assetRef}\u0000${managed.visualRole}`);
    options.advisory.push({ assetRef: managed.assetRef, code: MANAGED_ROW_STALE, surface: '' });
    let derived;
    if (representative) {
      derived = recordFromCurrentSvg(representative, repoRoot, options);
    } else if (managed.visualRole === 'problem') {
      return null;
    } else {
      derived = recordFromCurrentSvg({
        assetRef: managed.assetRef, visualRole: 'solution', sourceExamRef: managed.sourceExamRef, sourceQid: managed.sourceQid, sourceField: 'solution'
      }, repoRoot, options);
      if (managed.provenanceStatus === 'ASSET_ONLY') {
        derived = { ...derived, provenanceStatus: 'ASSET_ONLY', sourceExamRef: '', sourceQid: '' };
      }
    }
    return validateRecord(derived, repoRoot, seen, { ...options, semanticClearanceOrigin: derived.semanticClearanceOrigin });
  }
}

function sourceIndexForCoverage(manifest, sourceIndexPath) {
  if (sourceIndexPath) {
    const bytes = fs.readFileSync(sourceIndexPath);
    return { sourceIndex: JSON.parse(bytes.toString('utf8')), sourceIndexBytes: bytes, sourceIndexPath };
  }
  const sourceIndex = collectSvgAccessibilitySourceIndex();
  const sourceIndexBytes = Buffer.from(JSON.stringify(sourceIndex));
  return { sourceIndex, sourceIndexBytes, sourceIndexPath: null };
}

// `--base`에 없던 경로(새 파일)인지 묻는 함수. base 커밋의 archive/assets 파일 목록을 git으로 한 번만(처음 물을 때) 읽어 Set으로 두고
// 이후에는 git을 부르지 않는다(자산마다 git을 띄우면 약 2만 번이라 등록기 명령 시간 안에 못 끝났다). 경로는 -z로 읽어 한글 경로가 인용되지 않는다.
function createBaseAssetLookup(repoRoot, baseRef, run = execFileSync) {
  let known = null;
  return assetRef => {
    if (known === null) {
      let out;
      try {
        out = run('git', ['-c', 'core.quotepath=false', '-C', repoRoot, 'ls-tree', '-r', '--name-only', '-z', baseRef, '--', 'archive/assets'],
          { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
      } catch (error) {
        throw new Error(`SVG_ACCESSIBILITY_GIT_SCOPE_FAILED:ls-tree ${baseRef} archive/assets:${error.stderr?.toString().trim() || error.message}`);
      }
      known = new Set(String(out).split('\0').filter(Boolean));
    }
    return !known.has(`archive/${assetRef}`);
  };
}

// Prefer the identity already bound in the source. Resolve legacy source numbers only when the
// registered identity map has one unambiguous matching entry. Unmapped assets retain their path.
function releaseUidLookup(repoRoot) {
  let identities;
  return use => {
    if (use.sourceUid) return use.sourceUid;
    if (!use.sourceExamRef?.startsWith('archive/exams/') || !use.sourceQid) return '';
    if (!identities) {
      identities = new Map();
      const file = path.join(repoRoot, 'archive/data/question_identity_map.json');
      if (fs.existsSync(file)) {
        for (const row of JSON.parse(fs.readFileSync(file, 'utf8')).records) {
          const key = row.sourceArchiveFile + '#' + row.sourceQuestionNo;
          identities.set(key, identities.has(key) ? '' : row.questionUid);
        }
      }
    }
    return identities.get(use.sourceExamRef.slice('archive/exams/'.length) + '#' + use.sourceQid) || '';
  };
}

function writeReleaseChecks(repoRoot, output, checks) {
  const sha = execFileSync('git', ['-C', repoRoot, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  if (!HASH_RE.test(sha)) fail('INVALID_SVG_DEFECT_REPORT_SHA', sha);
  const report = { schemaVersion: 1, sha, checks: [...checks.values()] };
  fs.mkdirSync(path.dirname(output), { recursive: true });
  const temporary = output + '.' + crypto.randomUUID() + '.tmp';
  fs.writeFileSync(temporary, JSON.stringify(report));
  // Both preparation passes can target one evidence directory. Publish a distinct complete file
  // if this path already holds evidence. Concurrent invocations cannot overwrite each other.
  try {
    try { fs.linkSync(temporary, output); }
    catch (error) {
      if (error.code !== 'EEXIST') throw error;
      fs.linkSync(temporary, output.replace(/(?:\.json)?$/, '.' + crypto.randomUUID() + '.json'));
    }
  } finally { fs.unlinkSync(temporary); }
}

function productionRows(manifest, repoRoot, scopeOptions, verifiedAssetScope) {
  // 문구 품질 미달(QUALITY_ONLY_CODES)은 막지 않고 여기에 모아 보고만 한다. 실제 결함은 assert가 계속 던진다.
  const advisory = [];
  const live = collectSvgAccessibilitySourceIndex({ repoRoot, uidSolutionImages:scopeOptions.uidSolutionImages });
  const scope = verifiedAssetScope || collectChangedSourceScope({ ...scopeOptions, repoRoot, currentIndex: live });
  // --base에 없던 경로(새 파일)인가. 옛 엔진이 표기 없이 낸 그림이 있는 신규 경로 표지는 새 파일일 때만 엔진 산출물로 본다.
  const isNewPath = createBaseAssetLookup(repoRoot, scope.baseRef);
  const liveUses = new Map(live.uses.map(entry => [entry.assetRef, entry.uses]));
  const managedRefs = new Set(manifest.records.map(row => row.assetRef));
  const byKey = new Map();
  for (const row of manifest.records) byKey.set(manifestRecordKey(row), row);
  const usesByKey = new Map();
  for (const entry of live.uses) for (const use of entry.uses) {
    const key = `${entry.assetRef}\u0000${use.visualRole}`;
    if (!usesByKey.has(key)) usesByKey.set(key, []);
    usesByKey.get(key).push(use);
  }
  const scopeRefs = new Set(verifiedAssetScope ? scope.changedSvgRefs : [
    ...manifest.records.map(row => row.assetRef),
    ...scope.changedSvgRefs,
    ...scope.newUses.map(use => use.assetRef)
  ]);
  const checks = scopeOptions.defectReport ? new Map() : null;
  const uidFor = checks && releaseUidLookup(repoRoot);
  function recordChecks(assetRef, role, uses, findings, passedCodes) {
    if (!checks) return;
    for (const use of uses.length ? uses : [{}]) {
      const uid = uidFor(use);
      const reference = { asset: 'archive/' + assetRef, role, ...(uid ? { uid } : {}),
        ...(use.sourceExamRef ? { sourceExamRef: use.sourceExamRef, sourceQid: use.sourceQid } : {}) };
      for (const code of new Set([...passedCodes, ...findings.map(finding => finding.code)])) {
        const errors = findings.filter(finding => finding.code === code);
        const location = [...new Set(errors.map(finding => finding.surface).filter(Boolean))].join(', ')
          || (code === 'SVG_ACCESSIBILITY_KOREAN_REQUIRED' ? 'title, desc' : 'svg');
        const key = JSON.stringify([assetRef, role, uid || '', code]);
        checks.set(key, { ...reference, code, location, status: errors.length ? 'fail' : 'pass' });
      }
    }
  }
  const languageChecks = ['SVG_ROOT_MISSING', 'SVG_INTERNAL_STUDENT_TEXT_FORBIDDEN', 'SVG_ACCESSIBILITY_DUPLICATE_ID'];
  const seen = new Set();
  const rows = [];
  for (const assetRef of [...scopeRefs].sort()) {
    const uses = liveUses.get(assetRef) || [];
    const roles = new Set(uses.map(use => use.visualRole));
    for (const managed of manifest.records.filter(row => row.assetRef === assetRef)) roles.add(managed.visualRole);
    for (const visualRole of [...roles].sort()) {
      const key = `${assetRef}\u0000${visualRole}`;
      const managed = byKey.get(key);
      const roleUses = usesByKey.get(key) || [];
      const representative = roleUses.find(use => managed && use.sourceExamRef === managed.sourceExamRef && use.sourceQid === managed.sourceQid)
        || roleUses[0];
      let row;
      try {
        if (managed && (!representative || roleUses.some(use =>
          use.sourceExamRef === managed.sourceExamRef && use.sourceQid === managed.sourceQid))) {
          row = validateManagedOrRegenerate(managed, representative, repoRoot, seen, { advisory, isNewPath });
        } else if (representative) {
          const derived = recordFromCurrentSvg(representative, repoRoot, { advisory, isNewPath });
          row = validateRecord(derived, repoRoot, seen, { semanticClearanceOrigin: derived.semanticClearanceOrigin, advisory, isNewPath });
        }
      } catch (error) {
        if (!checks || !error.svgFindings) throw error;
        recordChecks(assetRef, visualRole, roleUses, error.svgFindings, []);
        continue;
      }
      if (row) {
        rows.push(row);
        // A substitute is not a successful recheck of the original title or description.
        const passed = row.textSource === TEXT_SOURCE_SUBSTITUTE ? languageChecks : [...languageChecks, 'SVG_ACCESSIBILITY_KOREAN_REQUIRED'];
        recordChecks(assetRef, visualRole, roleUses, [], passed);
      }
    }
  }
  // Unbound changed assets still get the language check. Missing deleted paths have no current bytes.
  for (const assetRef of scope.changedSvgRefs) {
    if (liveUses.has(assetRef) || managedRefs.has(assetRef)) continue;
    const file = path.resolve(repoRoot, 'archive', assetRef);
    if (!fs.existsSync(file)) continue;
    try {
      assertSvgStudentLanguage(fs.readFileSync(file, 'utf8'), { assetRef, advisory, newPath: () => isNewPath(assetRef) });
      recordChecks(assetRef, '', [], [], languageChecks);
    } catch (error) {
      if (!checks || !error.svgFindings) throw error;
      recordChecks(assetRef, '', [], error.svgFindings, []);
    }
  }
  const scopedUses = live.uses.filter(entry => scopeRefs.has(entry.assetRef));
  const rosterBytes = Buffer.from(JSON.stringify({ sourceRoots: live.sourceRoots, scopedUses }));
  return {
    rows, checks,
    advisory: [...new Map(advisory.map(row => [`${row.assetRef}\u0000${row.code}\u0000${row.surface}`, row])).values()],
    scope: {
      scopeMode: scope.scopeMode,
      baseRef: scope.baseRef,
      sourceRosterSchemaVersion: live.schemaVersion,
      sourceRosterRoots: live.sourceRoots,
      sourceRosterFileCount: live.jsFilesScanned,
      changedPathCount: scope.changedPaths.length,
      changedSvgCount: scope.changedSvgRefs.length,
      newlyReferencedRoleCount: scope.newUses.length,
      scopedAssetCount: scopeRefs.size,
      sourceRosterSha256: `sha256:${crypto.createHash('sha256').update(rosterBytes).digest('hex')}`,
      sourceIndexBytes: rosterBytes
    }
  };
}

// The R2 gate supplies only images whose canonical student URL served the registered digest.
// Check those same local bytes with the registrar's source/role binding and row validation.
// No student index is generated or modified in the Pages checkout.
function reportPublishedSvgChecks({ repoRoot, files, defectReport }) {
  const assetRefs = [];
  for (const [file, expected] of files) {
    if (!file.startsWith('archive/assets/') || !file.toLowerCase().endsWith('.svg')) continue;
    const asset = validateAssetRef(file.slice('archive/'.length));
    const bytes = fs.readFileSync(path.join(repoRoot, file));
    if (crypto.createHash('sha256').update(bytes).digest('hex') !== expected.expectedSha256) {
      fail('SVG_DEFECT_REPORT_REGISTERED_BYTES_CHANGED', file);
    }
    assetRefs.push(asset);
  }
  if (!assetRefs.length) return;
  const state = JSON.parse(fs.readFileSync(path.join(repoRoot, '.archive-meta-register/auto/writer-state.json'), 'utf8'));
  const baseRef = state.lanes?.studentIndexes?.parameters?.accessibilityBase;
  if (!HASH_RE.test(baseRef || '')) fail('SVG_DEFECT_REPORT_ACCESSIBILITY_BASE_REQUIRED');
  const manifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'archive/data/svg-accessibility-manifest.v1.json'), 'utf8'));
  const scope = { scopeMode: 'R2_VERIFIED_ASSETS', baseRef, changedSvgRefs: assetRefs, changedPaths: [], newUses: [] };
  const { checks } = productionRows(manifest, repoRoot, { defectReport }, scope);
  writeReleaseChecks(repoRoot, defectReport, checks);
}

function roleKeysFromSourceIndex(sourceIndex) {
  if (!sourceIndex || sourceIndex.schemaVersion !== 'SVG_LANGUAGE_STAGE3_SOURCE_INDEX_V1' || !Array.isArray(sourceIndex.uses)) {
    fail('INVALID_SVG_ACCESSIBILITY_SOURCE_INDEX');
  }
  const expected = new Map();
  for (const entry of sourceIndex.uses) {
    if (!entry || typeof entry.assetRef !== 'string' || !entry.assetRef.trim()) fail('INVALID_SVG_ACCESSIBILITY_SOURCE_INDEX_ROW');
    const uses = Array.isArray(entry.uses) ? entry.uses : [];
    if (!uses.length) {
      const key = `${entry.assetRef}\u0000solution`;
      if (expected.has(key)) fail('DUPLICATE_SVG_ACCESSIBILITY_SOURCE_INDEX_ROLE', key);
      expected.set(key, { sourceBound: false, sourceRefs: new Set() });
      continue;
    }
    for (const use of uses) {
      if (!use || !ROLES.has(use.visualRole)) fail('INVALID_SVG_ACCESSIBILITY_SOURCE_INDEX_ROLE', entry.assetRef);
      const key = `${entry.assetRef}\u0000${use.visualRole}`;
      if (!expected.has(key)) expected.set(key, { sourceBound: true, sourceRefs: new Set() });
      const expectedUse = expected.get(key);
      if (!use.sourceExamRef || !use.sourceQid) fail('INVALID_SVG_ACCESSIBILITY_SOURCE_INDEX_SOURCE_REF', key);
      expectedUse.sourceRefs.add(`${use.sourceExamRef}\u0000${use.sourceQid}`);
    }
  }
  return expected;
}

function assertManifestCoverage(records, sourceIndex) {
  const expected = roleKeysFromSourceIndex(sourceIndex);
  const actual = new Set(records.map(record => `${record.assetRef}\u0000${record.visualRole}`));
  const missing = [...expected.keys()].filter(key => !actual.has(key)).sort();
  const extra = [...actual].filter(key => !expected.has(key)).sort();
  if (missing.length || extra.length) {
    fail('SVG_ACCESSIBILITY_MANIFEST_COVERAGE_MISMATCH', JSON.stringify({ expectedRoleCount: expected.size, actualRoleCount: actual.size, missing: missing.slice(0, 20), extra: extra.slice(0, 20) }));
  }
  for (const record of records) {
    const key = `${record.assetRef}\u0000${record.visualRole}`;
    const expectedRole = expected.get(key);
    const expectedProvenance = expectedRole.sourceBound ? 'SOURCE_BOUND' : 'ASSET_ONLY';
    if (record.provenanceStatus !== expectedProvenance) {
      fail('SVG_ACCESSIBILITY_PROVENANCE_SOURCE_INDEX_MISMATCH', `${key}:expected=${expectedProvenance}:actual=${record.provenanceStatus}`);
    }
    if (expectedRole.sourceBound && !expectedRole.sourceRefs.has(`${record.sourceExamRef}\u0000${record.sourceQid}`)) {
      fail('SVG_ACCESSIBILITY_SOURCE_REF_NOT_IN_ROSTER', `${key}:sourceExamRef=${record.sourceExamRef}:sourceQid=${record.sourceQid}`);
    }
  }
}

function compileManifest(options) {
  const config = options || {};
  const repoRoot = path.resolve(config.repoRoot || path.resolve(__dirname, '../..'));
  const manifestPath = path.resolve(config.manifestPath || path.join(repoRoot, 'archive/data/svg-accessibility-manifest.v1.json'));
  const explicitAuditPath = config.expectedSourceIndexPath || config.sourceIndexPath || null;
  const sourceIndexPath = explicitAuditPath ? path.resolve(explicitAuditPath) : null;
  const outputPath = path.resolve(config.outputPath || path.join(repoRoot, 'archive/data/svg-accessibility-index.js'));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (!manifest || manifest.schemaVersion !== SCHEMA_VERSION || !Array.isArray(manifest.records) || manifest.recordCount !== manifest.records.length) {
    fail('INVALID_SVG_ACCESSIBILITY_MANIFEST_SCHEMA');
  }
  let records;
  let sourceIndexBytes;
  let sourceIndexSha256;
  let buildScope;
  let qualityAdvisory = [];
  if (sourceIndexPath) {
    const audit = sourceIndexForCoverage(manifest, sourceIndexPath);
    sourceIndexBytes = audit.sourceIndexBytes;
    const seen = new Set();
    records = manifest.records.map(record => validateRecord(record, repoRoot, seen));
    assertManifestCoverage(records, audit.sourceIndex);
    buildScope = { scopeMode: 'EXPLICIT_AUDIT_SOURCE_INDEX', sourceIndexPath: path.relative(repoRoot, sourceIndexPath).replace(/\\/g, '/') };
  } else {
    const production = productionRows(manifest, repoRoot, config);
    records = production.rows;
    qualityAdvisory = production.advisory;
    if (production.checks) {
      writeReleaseChecks(repoRoot, config.defectReport, production.checks);
    }
    sourceIndexBytes = production.scope.sourceIndexBytes;
    const { sourceIndexBytes: _sourceIndexBytes, ...publicScope } = production.scope;
    buildScope = publicScope;
  }
  sourceIndexSha256 = crypto.createHash('sha256').update(sourceIndexBytes).digest('hex');
  records.sort((a, b) => (a.assetRef < b.assetRef ? -1 : a.assetRef > b.assetRef ? 1 : a.visualRole < b.visualRole ? -1 : a.visualRole > b.visualRole ? 1 : 0));

  const manifestBytes = fs.readFileSync(manifestPath);
  const payload = JSON.stringify({
    schemaVersion: SCHEMA_VERSION,
    ...(sourceIndexPath ? { sourceIndexPath: path.relative(repoRoot, sourceIndexPath).replace(/\\/g, '/') } : {}),
    sourceIndexSha256: `sha256:${sourceIndexSha256}`,
    manifestSha256: `sha256:${crypto.createHash('sha256').update(manifestBytes).digest('hex')}`,
    buildScope,
    records
  });
  const source = `(function(root){\n  'use strict';\n  root.APSvgAccessibilityIndex = Object.freeze(${payload});\n}(typeof window !== 'undefined' ? window : globalThis));\n`;
  if (config.check) {
    if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, 'utf8') !== source) fail('SVG_ACCESSIBILITY_INDEX_STALE', outputPath);
  } else {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    const temporaryPath = `${outputPath}.${process.pid}.tmp`;
    fs.writeFileSync(temporaryPath, source, 'utf8');
    fs.renameSync(temporaryPath, outputPath);
  }
  return {
    recordCount: records.length,
    qualityAdvisory,
    outputPath,
    sourceIndexSha256: `sha256:${sourceIndexSha256}`,
    ...(sourceIndexPath ? {} : {
      scopeMode: buildScope.scopeMode,
      baseRef: buildScope.baseRef,
      sourceRosterSha256: buildScope.sourceRosterSha256,
      changedPathCount: buildScope.changedPathCount,
      changedSvgCount: buildScope.changedSvgCount,
      newlyReferencedRoleCount: buildScope.newlyReferencedRoleCount,
      scopedAssetCount: buildScope.scopedAssetCount
    })
  };
}

// 수리 목록: 문구 품질 미달 그림은 게시를 막지 않고 건수와 목록(앞 50개)만 낸다.
function reportQualityAdvisory(rows) {
  if (!Array.isArray(rows) || !rows.length) return;
  const refs = [...new Set(rows.map(row => row.assetRef))].sort();
  process.stdout.write(`SVG_ACCESSIBILITY_QUALITY_ADVISORY svgs=${refs.length} findings=${rows.length} (not blocking; repair list)\n`);
  for (const ref of refs.slice(0, 50)) {
    const codes = [...new Set(rows.filter(row => row.assetRef === ref).map(row => row.code.replace(/^SVG_(ACCESSIBILITY_)?/, '') + (row.surface ? '@' + row.surface : '')))];
    process.stdout.write(`  ${ref} ${codes.join(',')}\n`);
  }
  if (refs.length > 50) process.stdout.write(`  ... ${refs.length - 50} more\n`);
  process.stdout.write('  (full list of every SVG in the repository: node archive/tools/build-svg-accessibility-index.cjs --quality-report <out.tsv|out.json>)\n');
}

if (require.main === module) {
  try {
    const args = process.argv.slice(2);
    const options = { defectReport: process.env.ARCHIVE_SVG_DEFECT_REPORT };
    const mode = process.env.ARCHIVE_UID_IMAGE_MODE;
    if (['shadow','incremental'].includes(mode) && process.env.ARCHIVE_UID_IMAGE_CACHE) {
      options.uidSolutionImages = {
        mode, cache:process.env.ARCHIVE_UID_IMAGE_CACHE,
        report:row => console.log('UID_SOLUTION_IMAGE_ROSTER ' + JSON.stringify(row))
      };
    }
    let qualityReportPath = null;
    let pagesChecksPath = null;
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '--quality-report' && args[i + 1]) qualityReportPath = path.resolve(args[++i]);
      else if (args[i] === '--pages-r2-checks' && args[i + 1]) pagesChecksPath = path.resolve(args[++i]);
      else if (args[i] === '--expected-source-index' && args[i + 1]) options.expectedSourceIndexPath = path.resolve(args[++i]);
      else if (args[i] === '--base' && args[i + 1]) options.baseRef = args[++i];
      else if (args[i] === '--check') options.check = true;
      else fail('INVALID_SVG_ACCESSIBILITY_COMPILER_ARGUMENT', args[i]);
    }
    if (pagesChecksPath) {
      const repoRoot = process.cwd();
      const input = JSON.parse(fs.readFileSync(pagesChecksPath, 'utf8'));
      const sha = execFileSync('git', ['-C', repoRoot, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
      if (input.schemaVersion !== 1 || input.sha !== sha || !Array.isArray(input.files) || !options.defectReport)
        fail('INVALID_R2_VERIFIED_SVG_CHECK_INPUT');
      reportPublishedSvgChecks({ repoRoot, files: input.files, defectReport: options.defectReport });
    } else if (qualityReportPath) {
      // 목록만 쓴다: 색인은 쓰지 않고, 차단하지 않고, 성공으로 끝난다.
      const result = require('./svg-quality-report.cjs').writeQualityReport({ outPath: qualityReportPath });
      process.stdout.write(`SVG_QUALITY_REPORT scanned=${result.scanned} flagged=${result.flagged} counts=${JSON.stringify(result.countsByCode)} elapsedMs=${result.elapsedMs} output=${result.outPath}\n`);
    } else {
      const report = compileManifest(options);
      reportQualityAdvisory(report.qualityAdvisory);
      process.stdout.write(`SVG_ACCESSIBILITY_INDEX_BUILT records=${report.recordCount} sourceIndexSha256=${report.sourceIndexSha256} scope=${report.scopeMode || 'UNKNOWN'} base=${report.baseRef || 'none'} output=${report.outputPath}\n`);
    }
  } catch (error) {
    process.stderr.write(`${error && error.message ? error.message : error}\n`);
    process.exitCode = 1;
  }
}

module.exports = { compileManifest, reportPublishedSvgChecks, createBaseAssetLookup, validateAssetRef, gitBlobSha, roleKeysFromSourceIndex, assertManifestCoverage, SCHEMA_VERSION, productionRows };
