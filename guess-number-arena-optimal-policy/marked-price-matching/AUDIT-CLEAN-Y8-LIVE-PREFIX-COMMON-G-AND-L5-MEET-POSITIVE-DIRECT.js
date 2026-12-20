const root=[4,0,0,0,0,0,1,0,2,1],words=[['55',1],['442',1],['4422',1],['44222',1],['444555',3]];
const F=[1];for(let x=1;x<10;x++)F.push(F[x-1]*x);let out={};
for(let r of [1,2,7]){
 let ret=words.map(()=>Array.from({length:10},()=>({}))),tot=0;
 for(let k=0;k<10;k++)for(let m=0;m<1024;m++){
 if(m>>k&1)continue;let S=[];for(let i=0;i<10;i++)if(m>>i&1)S.push(i);if(S.length!==k||S.reduce((a,b)=>a+root[b],0)!==r)continue;tot+=F[k];
 for(let j=0;j<words.length;j++){let [q,a]=words[j],l=Math.min(k,q.length),H=ret[j][k];
 function assign(pos,free,x,y){if(pos===l){let t=x+','+y;H[t]=(H[t]??0)+F[k-l];return;}for(let i=0;i<free.length;i++){let b= +(Number(q[pos])===free[i]);assign(pos+1,free.filter((_,t)=>t!==i),x+(pos<a?b:0),y+(pos<a?0:b));}}
 assign(0,S,0,0);}
 }out[r]={tot,ret};}
for(let r of [1,2,7])console.log(JSON.stringify({r,tot:out[r].tot,shapes:out[r].ret.map(z=>z.map(x=>Object.keys(x).length)),checks:out[r].ret.map(z=>z.reduce((s,x)=>s+Object.values(x).reduce((a,b)=>a+b,0),0))}));
