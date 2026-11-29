// 충돌 구간을 "저쪽(main) 줄 다음에 이쪽 줄" 합집합으로 푼다. usage: node resolve-union.cjs <file> <기대 충돌 수>
const fs = require('node:fs');
const [file, expected] = process.argv.slice(2);
const lines = fs.readFileSync(file, 'utf8').split('\n');
const out = [];
let i = 0, count = 0;
while (i < lines.length) {
    if (lines[i].startsWith('<<<<<<< ')) {
        const ours = [], theirs = [];
        i += 1;
        while (!lines[i].startsWith('=======')) ours.push(lines[i++]);
        i += 1;
        while (!lines[i].startsWith('>>>>>>> ')) theirs.push(lines[i++]);
        i += 1;
        out.push(...theirs, ...ours);
        count += 1;
    } else out.push(lines[i++]);
}
if (count !== Number(expected)) throw new Error(`expected ${expected} conflicts, got ${count}`);
fs.writeFileSync(file, out.join('\n'));
console.log(file, 'resolved', count);
