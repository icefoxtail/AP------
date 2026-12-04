import path from 'node:path';
import {createHash} from 'node:crypto';
const LEGACY=/^[\p{L}\p{N}_.-]{1,180}$/u;
const HASH_NAMESPACE=/^uid-[0-9a-f]{64}$/i;
const WINDOWS_RESERVED=/^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i;

// This is only an output path component, not a question identity. The source
// path must still pass the existing realpath/source-ref and UID checks.
export function captureExamOutputKey(sourcePath){
  if(typeof sourcePath!=='string'||!sourcePath.startsWith('archive/exams/')||!sourcePath.endsWith('.js')||sourcePath.includes('\\')||sourcePath.includes('\0')||sourcePath.split('/').some(part=>!part||part==='.'||part==='..'))throw Error('CAPTURE_SOURCE_PATH_INVALID');
  const name=path.posix.basename(sourcePath,'.js');
  if(LEGACY.test(name)&&name!=='.'&&name!=='..'&&!name.endsWith('.')&&!WINDOWS_RESERVED.test(name)&&!HASH_NAMESPACE.test(name))return name;
  // uid-<sha256> is reserved case-insensitively: lookalike sources are hashed too, so
  // no unchanged legacy key can collide with the fallback namespace.
  // Hash the exact canonical repo-relative path, not its NFC form: two real
  // paths differing only by Unicode normalization remain distinct.
  return 'uid-'+createHash('sha256').update(sourcePath,'utf8').digest('hex');
}
