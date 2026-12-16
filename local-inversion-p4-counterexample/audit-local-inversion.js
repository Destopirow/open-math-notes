'use strict';
function solve(neigh0) {
  const n=neigh0.length, mask=(1<<n)-1;
  const encode=(a,p)=>a.reduceRight((s,row)=>(s<<n)|row,p);
  function step(a,p,v) {
    const near=a[v], b=a.map((row,i)=>near&(1<<i)?row^(near^(1<<i)):row);
    return [b,p^near];
  }
  const queue=[[neigh0,0,0]];
  const seen=new Map([[encode(neigh0,0),0]]);
  const layer=[];
  for(const [a,p,k] of queue){
    layer[k]=(layer[k]??0)+1;
    for(let v=0;v<n;v++){
      const [b,q]=step(a,p,v), key=encode(b,q);
      if(!seen.has(key)){seen.set(key,k+1);queue.push([b,q,k+1]);}
    }
  }
  return {dist:Array.from({length:mask+1},(_,i)=>seen.get(encode(neigh0,i))),layer,states:queue.length,step};
}
const a=[2,5,10,4],z=solve(a);
for (const [w,p] of [['12303012',15],['0102013232',9]]) {
  let b=a,q=0;
  for(const v of w)[b,q]=z.step(b,q,Number(v));
  if(b.some((row,i)=>row!==a[i])||q!==p||z.dist[p]!==w.length)throw Error('wrong witness');
}
if(JSON.stringify(z.dist)!==JSON.stringify([0,5,1,6,1,6,2,7,5,10,6,9,6,9,7,8]))throw Error('wrong table');
const small=[[2,1],[2,5,2],[6,5,3]].map(g=>solve(g).dist);
for(const t of small)if(Math.max(...t)!==t.at(-1))throw Error('smaller counterexample');
console.log(JSON.stringify({dist:z.dist,layer:z.layer,states:z.states,smaller:small}));
