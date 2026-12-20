
'use strict';
// Composed score check only. Physical per-target replays are separate files.
const F=[1];for(let j=1;j<=9;j++)F.push(F[j-1]*j);
const N=Array(10).fill(0);
for(let M=0;M<1024;M++){let k=M.toString(2).replaceAll('0','').length;if(k===10||M>>k&1)continue;let r=k-(M>>1&1);N[r]+=F[k];}
const old=[3265920,2993760,2128320,1873560,1521504,882864,330764,66064,69826,0];
const cases=[37188,77688,73812,31500,36370,38148,40720];
const fresh=old.slice();fresh[6]=cases.reduce((a,b)=>a+b,0);fresh[7]=109372;
const prior=N.reduce((a,b)=>a+b,0),base=old.reduce((a,b)=>a+b,0),whole=fresh.reduce((a,b)=>a+b,0);
if(prior!==986410||base!==13132582||fresh[6]!==335426||whole!==13180552)throw Error('modular accounting');
console.log(JSON.stringify({N,old,fresh,base,whole,gain:whole-base,canonicalGap:15442046-whole}));
