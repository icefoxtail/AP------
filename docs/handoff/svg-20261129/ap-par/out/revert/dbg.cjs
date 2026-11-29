const fs=require('fs'),vm=require('vm'),assert=require('assert');
const f='archive/exams/original/middle/m2/2mid/24_매산중_2학기_중간_중2_수학.js';
const plan=require('./plan.json').filter(x=>x.f===f);console.log(plan.map(x=>[x.id,x.kind,x.field,x.old,x.oldSize,x.curSize].join(' ')).join('\n'));
