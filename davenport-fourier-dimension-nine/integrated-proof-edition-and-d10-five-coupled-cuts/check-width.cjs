'use strict';
const assert=require('node:assert/strict');
function run(){
const n=51,N=1024,H=N-1,choose2=k=>k*(k-1)/2;
const profiles=[];for(let P=0;P<=n/2;P+=3){let Q=n-P,L=(2*choose2(n)-P*Q-2*H)/3;if(L>=0)profiles.push([P,Q,L]);}
assert.deepEqual(profiles,[[0,51,168],[3,48,120],[6,45,78],[9,42,42],[12,39,12]]);
let choices={};for(let w=0;w<=12;w++){let P=new Set;for(let p=-12;p<=12;p+=2)for(let q=-39;q<=39;q+=2)if(p*p+p*q+q*q===85-6*w)P.add(Math.abs(p));choices[w]=[...P].sort((a,b)=>a-b)}
for(let [w,a] of [[0,[]],[5,[]],[2,[8]],[4,[4]],[10,[0]]])assert.deepEqual(choices[w],a);
let tbl=[],cases=0;for(let a=0;a<=12;a++)for(let b=0;b<=12-a;b++)for(let c=0;c<=12-a-b;c++){let d=12-a-b-c,B=[a,b,c,d];cases++;
let h=[];for(let j=0;j<4;j++)for(let k=0;k<B[j];k++)h.push(j);
let ranksum=(b>0)+(c>0)+(d>0);if(ranksum<2)continue;
let hist=Array(13).fill(0),rows=[];for(let mask=0;mask<4096;mask++){let w=0,v=0;for(let i=0;i<12;i++)if(mask>>i&1){w++;v^=h[i]}if(!v){hist[w]++;rows.push(mask)}}
if(hist[5]||rows.reduce((a,b)=>a|b,0)!==4095)continue;
assert.equal(a,0);assert.equal(ranksum,2);
let pairs=[];for(let label=1;label<=3;label++){let I=h.flatMap((v,i)=>v===label?[i]:[]);for(let j=1;j<I.length;j+=2)pairs.push(1<<I[j]|1<<I[j-1])}
pairs=pairs.slice(0,5);assert.equal(pairs.length,5);assert(pairs.every(p=>rows.includes(p)));for(let i=0;i<5;i++)for(let j=0;j<i;j++)assert((pairs[i]&pairs[j])===0&&rows.includes(pairs[i]^pairs[j]));assert(rows.includes(pairs.reduce((a,b)=>a^b,0)));
tbl.push([B,hist]);
}
// Enumerate all five-pair matchings of a 12-set, independently of any graph-isometry classification.
let matches=0;function count(next,used,k){if(k===5){let bits=0;for(let i=0;i<12;i++)bits+=used>>i&1;assert.equal(Math.abs(12-2*bits),8);matches++;return}for(let i=next;i<11;i++)if(!(used>>i&1))for(let j=i+1;j<12;j++)if(!(used>>j&1))count(i+1,used|(1<<i)|(1<<j),k+1)}
count(0,0,0);assert.equal(matches,62370);assert.equal(cases,455);assert.equal(tbl.length,27);
let cut19={};for(let m=1;m<=12;m++){let R=[];for(let p=1;p<m;p++){let q=m-p,c=19-p,d=22-q,wt=m*(41-m)+p*d+q*c,e=(wt-512)/3;if(Number.isInteger(e)&&e>=0)R.push([p,e])}cut19[m]=R}
assert.deepEqual(cut19[11],[[8,1],[9,6]]);assert.deepEqual(cut19[12],[[1,15],[2,10],[4,4],[5,3],[7,5],[8,8],[10,18],[11,25]]);for(let m=1;m<=10;m++)assert(!cut19[m].length);
let folds=[];for(let [rp,rq,o] of [[10,12,2],[0,20,3]]){let P=22,Q=55;assert(2*rp+o<=P&&2*rq+o<=Q);let cost=rp+rq+2*o;let p=P-2*rp-o+rq,q=Q-2*rq-o+rp;assert.equal(cost,26);folds.push([rp,rq,o,p,q])}
return {profiles,squaredNormPossibleMinorityWidths:choices,parityCheckBinVectors:cases,fullSupportSurvivorsBeforePhysicalWidth:tbl.length,unlabelledBinSizes:[...new Set(tbl.map(([B])=>B.filter(v=>v).sort((x,y)=>x-y).join('+')))],fiveDisjointEdgeMatchings:matches,scopedFullFull19cut19:cut19,d11FoldExamplesNotGlobalWitnesses:folds};}
console.log(JSON.stringify(run(),null,2));
