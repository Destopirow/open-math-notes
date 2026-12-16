'use strict';
// Usage: node HOOK.js downloaded_pinned_RECURSIVE-CENSUS-CERT.js SHAPE-TABLE.json
// The first argument is the team's published mathematical verifier, never contestant code.
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict');
const [file,table]=process.argv.slice(2);
const approved=fs.readFileSync(file);
const fingerprint=require('node:crypto').createHash('sha1')
  .update('blob '+approved.length+'\0').update(approved).digest('hex');
A.equal(fingerprint,'a116ad3681604c4b0077ad7cbc5e6accfdb08a10','Use only the pinned prior mathematical verifier.');
const old=approved.toString('utf8'),H=JSON.parse(fs.readFileSync(table,'utf8'));
const lines=old.trimEnd().split(/\r?\n/);
A.equal(lines.length,170);
A.equal(H.length,10);
for(let k=0;k<10;k++){A.equal(H[k].length,9);for(let j=0;j<9;j++){
 const a=H[k][j];A.equal(a.length,j+1);
 A(a.every((x,i)=>Number.isSafeInteger(x)&&x>=0&&(i===0||x<=a[i-1])));
}}
function run(s){
 let o=[];
 vm.runInNewContext(s,{console:{log:x=>o.push(JSON.parse(x))}});
 A.equal(o.length,1);return o[0];
}
const baseline=run(old);A.equal(baseline.best,22028819);A.equal(baseline.denominator,3628800);A.equal(baseline.stats[0],76032);
const marker='const tails=[[Array.from';
A.equal(old.split(marker).length,2);
const check="if(best!==22028819)throw Error('check total');";
A.equal(old.split(check).length,2);
const modified=old.replace(marker,'R=R.map((x,j)=>Math.min(x,('+JSON.stringify(H)+')[k][a-1][j]));\n'+marker).replace(check,'');
const result=run(modified);
A.equal(result.best,22026920);A.equal(result.denominator,3628800);A.equal(result.stats[0],76032);
A.deepEqual(result.Ybounds,[21020472,21444199,21804703,21858233,21875538,21964454,22026920,22018102,21938412]);
console.log(JSON.stringify({baseline,result}));
