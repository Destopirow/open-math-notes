
'use strict';
const A=[...Array(10).keys()],S=[];
for(let M=0;M<1024;M++){
 const C=A.filter(d=>M>>d&1),k=C.length;
 if((k!==3&&k!==4)||(M>>k&1)||k-(M>>1&1)!==3)continue;
 const G=Array(k).fill(0);let witnesses=0;
 function gen(w,U){if(w.length===k){if(w.slice(0,3).includes(1))return;witnesses++;for(let i=0;i<k;i++)G[i]|=1<<w[i];return;}
 for(let d of C)if(!(U>>d&1))gen([...w,d],U|1<<d);
 }
 gen([],0);if(!witnesses)continue;
 S.push({M,C,k,G,witnesses});
}
const permitted=Array(4).fill(1023),patterns=new Map;
for(let {M,C,k,G} of S)for(let [query,where] of [[2,[0,1,2]],[1,[3]]]){
 let positive=M>>query&1;
 if(!positive){for(let i of where)permitted[i]&=~(G[i]??0);continue;}
 const H=M^(1<<query),base=G.filter(x=>!(x&~H)).length,target=k-base;
 let edges=Array(4).fill(-1);
 for(let i of where){const t=(G[i]??0)&~H;if(t&&!(t&(t-1)))edges[i]=31-Math.clz32(t);}
 let key=edges.join('.')+':'+target;patterns.set(key,{edges,target});
}
const P=[...patterns.values()],MM=new Map;
function rec(i,counts){
 let key=[i,...counts].join(':');if(MM.has(key))return MM.get(key);
 if(i===4)return P.every((p,j)=>counts[j]>=p.target)?'':null;
 for(let d of A)if(permitted[i]>>d&1){
  const Q=counts.map((v,j)=>Math.min(P[j].target,v+Number(P[j].edges[i]===d))),x=rec(i+1,Q);if(x!==null){MM.set(key,d+x);return d+x;}
 }
 MM.set(key,null);return null;
}
const q=rec(0,P.map(()=>0));if(q!=='2221'||S.length!==112)throw Error('synthesis '+q);
const summary={supports:S.length,worlds:S.map(t=>t.witnesses).reduce((a,b)=>a+b,0),mass:S.reduce((a,t)=>a+t.witnesses*(t.k===3?720:120),0),q,cut:3,patterns:P,permitted:permitted.map(x=>A.filter(d=>x>>d&1).join(''))};
console.log(JSON.stringify(summary));
