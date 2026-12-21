// Standalone exact 16-point quotient replay. No input or dependencies.
const V=Array.from({length:16},(_,t)=>t), A=Array(16).fill(0);
const self=(a,t)=>a.reduce((z,v,x)=>z+v*a[x^t],0);
const add=(a,b)=>a.map((v,t)=>v+b[t]);
const sub=(a,b)=>a.map((v,t)=>v-b[t]);
const nonneg=a=>a.every(x=>x>=0);
A[0]=1;
const B=[], rows=[];
for(let i=0;i<16;i++)for(let j=i;j<16;j++)for(let k=j;k<16;k++){
 const b=Array(16).fill(0); b[i]++; b[j]++; b[k]++;
 const BB=V.map(t=>self(b,t));
 B.push([add(BB,b),add(BB,V.map(t=>b[t^1]))]);
}
let generated=0;
function gen(t,m){
 if(t===16){if(m)return; generated++;
   const R=V.map(x=>8+17*(x===0)-(x===1)-A[x^1]-2*A[x]-self(A,x));
   if(nonneg(R))rows.push(R);return;
 }
 for(let a=0;a<=Math.min(m,t===1?1:2);a++){A[t]=a;gen(t+1,m-a);}
}
gen(1,8);
let candidates=0,hits=0;
for(let R of rows){
 const C=B.map(x=>x[0]).filter(x=>nonneg(sub(R,x)));
 const D=B.map(x=>x[1]).filter(x=>nonneg(sub(R,x)));
 const T=new Set(C.map(x=>x.join(',')));
 for(let c of C)for(let d of D){candidates++;const q=sub(sub(R,c),d);if(nonneg(q)&&T.has(q.join(',')))hits++;}
}
if(B.length!==816||rows.length!==560||hits!==0)throw Error('wrong counts');
console.log(JSON.stringify({generated,positiveA:rows.length,B:B.length,candidates,hits}));