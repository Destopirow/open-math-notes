'use strict';
const text=x=>console.log(JSON.stringify(x));
const F=[1,1,2,6,24,120,720,5040,40320,362880],pct=Array.from({length:1024},(_,i)=>i?i.toString(2).replaceAll("0","").length:0),labels=[0,1,2,3,4,5,6,7,8,9];
const choices=labels.filter(x=>x!==1), special=[2,3,4,5], ordinary=[0,6,7,8,9];
let combos=[];for(let M=0;M<16;M++){let k=pct[M];if(k<=3)combos.push(special.filter((_,i)=>M>>i&1).concat(ordinary.slice(0,3-k)));} 
const coeff=[];function all(A,left){if(A.length===10){coeff.push(A);return}for(let x=0;x<=left;x++)all([...A,x],left-x);}all([],9);
let best=Infinity,scanned=0,witness;for(let B of combos){let bm=B.reduce((s,j)=>s|1<<j,0),P=choices.filter(x=>!(bm>>x&1)),family=[];
for(let s=0;s<1024;s++){let k=pct[s],r=pct[s&~bm];if(k>=2&&k<=5&&r&&!(s>>k&1))family.push([s,F[k]*F[9-k]/F[r]]);}
family.sort((a,b)=>b[1]-a[1]);
for(let a of coeff){let L=[...new Set(P.map(j=>a[j]))].sort((a,b)=>a-b);if(L.length<4)continue;let H=Array(10).fill(0);
for(let [s,w] of family){let v=0;for(let q=s;q;q&=q-1)v+=a[31-Math.clz32(q&-q)];H[v]+=w;}
const l=L.map(x=>[H[x],x]).sort((a,b)=>a[0]-b[0]).slice(0,4);let e=l.reduce((s,x)=>s+x[0],0);scanned++;if(e<best){best=e;witness={B,a,L:l}}}
}
if(best!==330912)throw Error('wrong '+best);text({best,scanned,fullVectors:coeff.length,classes:combos.length,witness});