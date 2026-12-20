const F=[1,1,2,6,24,120,720,5040,40320,362880], T=[];for(let s of ['0123456','01234567','012345678','01234569']){function g(z,r){if(!r.length){T.push(z);return;}for(let i=0;i<r.length;i++)g(z+r[i],r.slice(0,i)+r.slice(i+1));}g('',s);}
const W=T.map(t=>F[9-t.length]); const weight=ids=>ids.reduce((s,i)=>s+W[i],0);
const label=(t,q,c)=>{let r=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])r+=i<c?10:1;return r;};
let seed=71, nodes=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function plan(ids,b,p){nodes++;let mass=weight(ids),idx=ids[0];for(let i of ids)if(W[i]>W[idx])idx=i;
let best=[Math.max(0,(b+1)*W[idx]-mass),null,idx];if(!best[0])best[2]=-1;
if(ids.length===1||b<=1)return best;
let S=ids.length<=150?ids:Array.from({length:150},()=>ids[rnd(ids.length)]), Q=new Map;
for(let w=2;w<=9;w++){let fee=1+(p>>w&1);if(fee>=b)continue;for(let j=0;j<Math.min(16,ids.length);j++){let t=T[ids[ids.length<=16?j:rnd(ids.length)]],q=t.slice(0,w).padEnd(w,'0'),c=Math.floor(w/2);Q.set(q,[q,c,fee]);}}
let ranking=[];
for(let [q,c,fee] of Q.values()){let H=new Map;for(let i of S){let r=label(T[i],q,c);H.set(r,(H.get(r)||0)+1);}if(H.size<=1)continue;
let metric=S.length<=30 ? -[...H.values()].reduce((v,n)=>v+Math.max(0,b-fee+1-n),0) : [...H.values()].reduce((v,n)=>v+n*n,0)*Math.pow(1.33,fee-1);
ranking.push([metric,q,c,fee]);}
ranking.sort((a,b)=>a[0]-b[0]);for(let [_,q,c,fee] of ranking.slice(0,ids.length<=12?2:1)){let H=new Map;for(let i of ids){let r=label(T[i],q,c);if(!H.has(r))H.set(r,[]);H.get(r).push(i);}if(H.size<=1)continue;let U=[...H].map(([r,A])=>[r,plan(A,b-fee,p|1<<q.length)]),v=U.reduce((s,[r,x])=>s+x[0],0);if(v>best[0])best=[v,[q,c,new Map(U)],-1];}
return best;}
const P=plan(T.map((_,i)=>i),8,(1<<7)|(1<<8));let score=0,win=0,wrong=0,zero=0,goodmass=0;for(let i=0;i<T.length;i++){let x=P,b=8,p=(1<<7)|(1<<8);while(x[1]){let [q,c,H]=x[1],w=q.length;b-=1+(p>>w&1);p|=1<<w;x=H.get(label(T[i],q,c));}if(x[2]<0)zero++;else if(x[2]===i){score+=b*W[i];win++;goodmass+=W[i];}else{score-=W[i];wrong++;}}
if(score!==P[0])throw Error("replay discrepancy");console.log({worlds:T.length,mass:weight(T.map((_,i)=>i)),score,win,wrong,zero,goodmass,nodes,first:P[1]?.slice(0,2)});