import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { hashJSON } from './ledger.mjs';
import { readGitRegistration, scopeOf, stageNativeBatch } from './registration.mjs';
import { digest } from '../../lib/archive-public-data.mjs';

// Pages run 49798633573. The pinned digest covers ordered UIDs, file names,
// ordinals and source bytes. A dispatch can select only one of eight slices.
const source = '8be6b3dc202c9a9efee105586f8ed0b0f938b301';
const selection = '91b9ec41827d34b6b2454ba5441d36f5389b917da8bfbc6f117c6da4e7123fd0';
const files = [
  ["similar/middle/m1/1final/19_왕운중_1학기_기말_중1_유사2.js", 24, "e1bc10929eaa830db625c06dac11be2027f3afda2aadf1df106f0581665ac0fa"],
  ["types/middle/m1/중1_1학기_중간_AP_유형확장.js", 100, "e6624d0c6833a890e73f7f34b745252fdcd7eeaa67c1876e2e41544c40cab0c9"],
  ["types/middle/m1/중1_1학기_기말_AP_유형확장.js", 150, "978703f51f26569b646fe2575835e6e53bb5d5e9e3c30f1487e143afba373cee"],
  ["types/middle/m1/중1_2학기_중간_AP_유형확장.js", 100, "b71007d51770ec9eaffd0112edcc536099ad92bb58021297adef22510e932357"],
  ["types/middle/m1/중1_2학기_기말_AP_유형확장.js", 100, "300747625aaa94aa2ef47e708d6e6c0f8a1ea3890b4a8a62073e2cfb63bba3ed"],
  ["similar/middle/m1/1mid/19_연향중_1학기_중간_중1_유사2.js", 23, "5c59af364208fada03c711869626de072ef5b29b3f79b665dc21a8bf3a0634de"],
  ["similar/middle/m1/1mid/19_왕운중_1학기_중간_중1_유사2.js", 24, "34c3ae3accf3b0cd103c7584ba6622790a8bc6babd2fd208bf1f5352c1758c8a"],
  ["similar/middle/m1/1mid/19_팔마중_1학기_중간_중1_유사2.js", 23, "75093d9748c4f419273ff8df42326fd73e4566033420443bd06945035df6b539"],
  ["similar/middle/m1/1mid/17_금당중_1학기_중간_중1_유사2.js", 25, "ea1e4dc8445dbb61cd76f656efa5bd9df7c21f27abb46b9e628fb22ecb578b97"],
  ["similar/middle/m1/1mid/17_매산중_1학기_중간_중1_유사2.js", 24, "45638ea73c4c35f6bff1663f29f89ae428df7e783061153d20008037be2d3448"],
  ["similar/middle/m1/1mid/17_삼산중_1학기_중간_중1_유사2.js", 24, "be21fe13c202496d9bd839a642b4ceca0cdf5343e3f60d5e14763a7c1fd60120"],
  ["similar/middle/m1/1mid/16_연향중_1학기_중간_중1_유사2.js", 24, "1cb415e3444b19be65778c52f45ebdf74c126daddf3652c30dcc6cda1eae1b28"],
  ["similar/middle/m1/1final/19_금당중_1학기_기말_중1_유사2.js", 24, "3c218d25c6f6047851932994e546dfc37ac0b3a5f2317bc8e8a4b860b34cbf3a"],
  ["similar/middle/m1/1final/19_동산중_1학기_기말_중1_유사2.js", 25, "acd4c935eea5942289322621de47c56051fc48d362e0ae717f2433d497ced197"],
  ["similar/middle/m1/1final/19_연향중_1학기_기말_중1_유사2.js", 23, "1e0d826f3614fb0ca7378940086965823135972a7bf923af725552ecf47d193e"],
  ["similar/middle/m1/2final/25_동산중_2학기_기말_중1_유사2.js", 24, "1ebef6f3eb73f502764058a757f55cb0d431a718e4da393219fa24dd00c881ae"],
  ["similar/middle/m1/2final/25_왕운중_2학기_기말_중1_유사2.js", 24, "1f9a5a128882123b2db98e5cc6631299ae5521f1f6c2e6e5c15f32d81946d529"],
  ["similar/middle/m1/2final/24_연향중_2학기_기말_중1_유사2.js", 23, "4332c1f87057f8ce77058927a45dfe50daf8529eeee76814c76f46ce46b6ce81"],
  ["similar/middle/m1/2final/24_왕운중_2학기_기말_중1_유사2.js", 24, "65d85b773d9b59cf63f930bf35cf13cdf2eb373089268113e7741a35afbcd6a5"],
  ["similar/middle/m1/2final/24_율촌중_2학기_기말_중1_유사2.js", 22, "50e736e0fd9d88d1a82eba619ceb64588db893310183ef80f58a21ddffb3cd96"],
  ["similar/middle/m1/2final/24_향림중_2학기_기말_중1_유사2.js", 24, "86fe360f575be4e28fd1359e08edaf12d90f76054904e2e889985d1d4854caf8"],
  ["similar/middle/m1/2final/23_금당중_2학기_기말_중1_유사2.js", 24, "4c7c0188778e94ce696fc413c26e77cb2558bf66b6c3f4dc5fe5d4505903a1d9"],
  ["similar/middle/m1/2final/23_연향중_2학기_기말_중1_유사2.js", 24, "2eec4bc8fce02abc5b5c1dce439bc2d539278cd4d63a5234ba02d576a5d8211e"],
  ["similar/middle/m1/2final/23_왕운중_2학기_기말_중1_유사2.js", 24, "0469ae36ae6b45e24455ecbe635c97b039202c19af285a8dda45c8f0df72abc1"],
  ["types/middle/m1/중1_1학기_AP_공백보강.js", 50, "1910175b155ad84099e1475e141af4fa4cc8173f3a01c15dd5a5d4b6c8cc4f1f"],
  ["types/middle/m1/중1_2학기_중간_AP_공백보강.js", 40, "1636900bb5060c0e6e858f15486265ba3d0f7cac7835b8d890ffc8cd211cf0fa"],
  ["types/middle/m1/중1_2학기_기말_AP_공백보강.js", 40, "22e8419d5a422f868a75880641acc40b57256f90eb308e9299ee132af548d6bf"],
  ["types/middle/m1/중1_2학기_AP_공백보강.js", 10, "7414b6d1f63ae7aa6feb1bb2ec7992dcbe1a2f91741f0fef26737dea7b5ac09b"],
  ["types/middle/m1/중1_1학기_AP_높이와변화.js", 5, "d63b31ee8ed6f4c5b9f9e3f7965bc17f2fa4065d6137dc6c0538940f6784009b"],
  ["types/middle/m1/중1_1학기_중간_AP_조건변형.js", 175, "fbe0710e19ad4afc0c36fbaa204190603d70e5c7d4a219755923e3783a4467ba"],
  ["types/middle/m1/중1_1학기_기말_AP_조건변형.js", 335, "2cd5dd82375cdf6eea6a978c14a455de7a62f0fdccf742d133b63f3954b4aacf"],
  ["types/middle/m1/중1_2학기_중간_AP_조건변형.js", 240, "293dfa8fd29dfa84cd733df8ac81b79d1befdd381ddb52463543aed1f269f07c"],
  ["types/middle/m1/중1_2학기_기말_AP_조건변형.js", 282, "78abfe2bb71e8a0222b6c68d51452e022d7a74274dcd97abce7c72c3ed765854"]
];

export function m1Batch(root, number) {
  if (typeof number !== 'string' || !/^[1-8]$/.test(number)) throw Error('M1_BATCH_NUMBER');
  const byFile = new Map(files.map(([name]) => [name, []]));
  const identity = JSON.parse(fs.readFileSync(path.join(root, 'archive/data/question_identity_map.json'), 'utf8'));
  for (const row of identity.records) byFile.get(row.sourceArchiveFile)?.push(row);
  const targets = [];
  for (const [name, count, expected] of files) {
    const rows = byFile.get(name).sort((a,b) => a.sourceOrdinal - b.sourceOrdinal);
    if (rows.length !== count || digest(fs.readFileSync(path.join(root,'archive/exams',name))) !== expected)
      throw Error('M1_SOURCE_CHANGED:' + name);
    for (const {questionUid, sourceArchiveFile, sourceOrdinal} of rows)
      targets.push({questionUid, sourceArchiveFile, sourceOrdinal, sourceSha256:expected, assets:[]});
  }
  if (targets.length !== 2103 || new Set(targets.map(t => t.questionUid)).size !== 2103 ||
      hashJSON({source,targets}) !== selection) throw Error('M1_SELECTION_CHANGED');
  const job = {id:selection,source,targets:targets.slice((Number(number)-1)*300,Number(number)*300)};
  return {...job,scope:scopeOf(job)};
}

export function checkM1Report(job, report) {
  const expected = new Map(job.targets.map(t => [t.questionUid,t]));
  if (report.publicationScope !== job.scope || report.targetCount !== expected.size ||
      report.applied !== expected.size || report.studentFilesChanged !== 0 ||
      report.unrelatedMetadataChanged !== 0) throw Error('M1_SCOPE_MISMATCH');
  for (const r of report.results) {
    const t = expected.get(r.questionUid);
    if (!t || r.status !== 'APPLY' || t.sourceArchiveFile !== r.sourceArchiveFile ||
        t.sourceOrdinal !== r.sourceOrdinal || report.sourceHashes['archive/exams/'+t.sourceArchiveFile] !== t.sourceSha256)
      throw Error('M1_TARGET_MISMATCH');
    expected.delete(r.questionUid);
  }
  if (expected.size) throw Error('M1_MISSING_TARGET');
}

async function main() {
  const root = process.cwd(), number = process.env.ARCHIVE_M1_BATCH;
  const [action,reportPath] = process.argv.slice(2);
  const job = m1Batch(root,number);
  if (action === 'verify') {
    const result = readGitRegistration(root,job,'HEAD');
    if (!result) throw Error('M1_RECEIPT_MISSING');
    console.log('M1_REMOTE_REGISTERED',number,result.commit,result.receipts.length,job.scope);
    return;
  }
  if (!['inspect','stage'].includes(action) || (action === 'stage' && !reportPath) || process.env.ARCHIVE_REGISTRATION_MODE !== 'digest')
    throw Error('M1_INVALID_INVOCATION');
  const state = JSON.parse(fs.readFileSync('.archive-meta-register/auto/state.json','utf8'));
  const prior = job.targets.filter(t => state.latestReceipts?.[t.questionUid]);
  if (prior.length) {
    const previous = {id:job.id,source,targets:prior};
    if (!readGitRegistration(root,{...previous,scope:scopeOf(previous)},'HEAD')) throw Error('M1_PRIOR_RECEIPT_DRIFT');
    if (prior.length === job.targets.length) {
      if (action === 'inspect') return console.log('M1_ALREADY_REGISTERED');
      throw Error('M1_ALREADY_REGISTERED');
    }
    const known = new Set(prior.map(t => t.questionUid));
    job.targets = job.targets.filter(t => !known.has(t.questionUid));
    job.scope = scopeOf(job);
  }
  if (action === 'inspect') return console.log('M1_PENDING');
  const report = await stageNativeBatch({root,job,batch:job.targets,reportPath,write:true});
  checkM1Report(job,report);
  console.log('M1_STAGED',number,report.applied,job.scope);
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await main();
