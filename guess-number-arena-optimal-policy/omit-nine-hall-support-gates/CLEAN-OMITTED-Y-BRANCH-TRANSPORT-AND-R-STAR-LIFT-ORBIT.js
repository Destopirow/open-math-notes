
'use strict';
const F=[1];for(let j=1;j<=9;j++)F.push(F[j-1]*j);
const P=new Uint8Array(1024);
for(let m=1;m<1024;m++)P[m]=P[m>>1]+(m&1);
const S=[];for(let m=0;m<1024;m++){let k=P[m];if(k<10&&!(m>>k&1))S.push(m);}
const score=Array.from({length:10},()=>Array(10).fill(0));
let checked=0;
for(let d=0;d<10;d++)for(let m of S){
 const k=P[m],r=k-(m>>d&1);score[d][r]+=F[k]*F[9-k];
 for(let e=0;e<10;e++)if(r!==d&&r+1!==d&&r!==e&&r+1!==e){
  let z=((m>>d&1)!==(m>>e&1))?m^(1<<d)^(1<<e):m;
  if(P[m]!==P[z]||(z>>k&1)||P[z]-(z>>e&1)!==r)throw Error('wrong support transport');checked++;
 }
}
for(let r=0;r<10;r++){let M=score.filter((_,d)=>d!==r&&d!==r+1).map(z=>z[r]);if(new Set(M).size!==1)throw Error('orbit');}
if(S.length!==512)throw Error('support count');
console.log(JSON.stringify({supports:S.length,checked,omit1:score[1],omit9:score[9]}));
