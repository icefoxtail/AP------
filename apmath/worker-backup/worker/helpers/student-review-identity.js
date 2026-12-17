// Student practice identity only. This receipt cannot authorize reading an
// exercise, asset, assignment, or original. AES-GCM authenticates the exact
// verified submission and card while keeping the canonical UID private.
import { sha256hex } from './admin-db.js';

const UID = /^qid_v1_[a-f0-9]{64}$/;
const KEY = /^[a-f0-9]{64}$/;
const DOMAIN = 'student-review-receipt-v1';
export const REVIEW_RECEIPT_TTL_MS = 24 * 60 * 60 * 1000;
export const reviewAlias = value => typeof value === 'string' && /^review:[a-f0-9]{64}$/.test(value);
export const guardedReviewKey = value => typeof value === 'string' && /^guarded:[a-f0-9]{64}$/.test(value);
export const reviewReceipt = value => typeof value === 'string' && /^r1\.[A-Za-z0-9_-]{91}$/.test(value);
const bytes = s => new TextEncoder().encode(s);
const fromHex = s => Uint8Array.from(s.match(/../g), x => Number.parseInt(x,16));
const toHex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
const encode = b => btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const decode = s => Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/') + '='), x => x.charCodeAt(0));
const additionalData = (scope,key,alias) => bytes(JSON.stringify([
  DOMAIN,scope.studentId,scope.assignmentId,scope.sessionId,scope.roundNo ?? null,scope.inputHash ?? null,
  scope.originalNo,scope.kind,key,alias
]));

export function configuredReviewIdentity(env) {
  const s = env.D09_RECOMMENDATIONS_REVIEW_KEY;
  return typeof s === 'string' && KEY.test(s);
}

export function reviewIdentityKey(env) {
  if (!configuredReviewIdentity(env)) return null;
  return crypto.subtle.importKey('raw',fromHex(env.D09_RECOMMENDATIONS_REVIEW_KEY),'AES-GCM',false,['encrypt','decrypt']);
}

export async function sealReviewIdentity(key,uid,scope,ssKey,now=Date.now()) {
  if (!key || !UID.test(uid) || !guardedReviewKey(ssKey)) throw new Error('PRACTICE_IDENTITY_UNAVAILABLE');
  const ssReviewAlias = 'review:' + await sha256hex('student-review-alias-v1|' + uid);
  const payload = new Uint8Array(40);
  payload.set(fromHex(uid.slice(7)));
  new DataView(payload.buffer).setBigUint64(32, BigInt(now)+BigInt(REVIEW_RECEIPT_TTL_MS));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt({ name:'AES-GCM',iv,additionalData:additionalData(scope,ssKey,ssReviewAlias) }, key, payload);
  const out = new Uint8Array(68);
  out.set(iv); out.set(new Uint8Array(encrypted),iv.length);
  return { ssReviewAlias,ssReviewReceipt:'r1.'+encode(out) };
}

export async function openReviewIdentity(key,scope,ssKey,alias,receipt,now=Date.now()) {
  if (!key || !guardedReviewKey(ssKey) || !reviewAlias(alias) || !reviewReceipt(receipt)) return null;
  try {
    const encoded = receipt.slice(3), data = decode(encoded);
    // Map only a single canonical wire representation to a valid receipt.
    if (data.length !== 68 || encode(data) !== encoded) return null;
    const payload = await crypto.subtle.decrypt({
      name:'AES-GCM',iv:data.subarray(0,12),additionalData:additionalData(scope,ssKey,alias)
    },key,data.subarray(12));
    if (payload.byteLength !== 40) return null;
    const expiry = Number(new DataView(payload).getBigUint64(32));
    if (!Number.isSafeInteger(expiry) || expiry > now+REVIEW_RECEIPT_TTL_MS+60_000) return null;
    const uid = 'qid_v1_' + toHex(new Uint8Array(payload,0,32));
    if (alias !== 'review:' + await sha256hex('student-review-alias-v1|' + uid)) return null;
    return { uid,expiry,expired:expiry <= now };
  } catch { return null; }
}
