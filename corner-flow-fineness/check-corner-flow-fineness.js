"use strict";
const edges={1:["A","A"],2:["A","B"],3:["B","C"],4:["C","A"],5:["B","B"]};
const curves=[[1],[2,3,4],[2,5,-2],[2,-2],[1,1,-1,2,3,4,-1]];
const inv=w=>w.slice().reverse().map(e=>-e);
const ds=curves.flatMap(w=>[w,inv(w)]);
const start=e=>edges[Math.abs(e)][e>0?0:1],end=e=>edges[Math.abs(e)][e>0?1:0];
const out=e=>e>0?e+"_0":(-e)+"_1",enter=e=>e>0?e+"_1":(-e)+"_0";
function inc(m,k,n){const a=(m.get(k)??0)+n;if(a)m.set(k,a);else m.delete(k);}
let checks=0;
for(const a of ds)for(const b of ds)for(const c of ds){
 const w=[...a,...b,...c,...a], corners=new Map(), bdy=new Map();
 for(let i=0;i<w.length;i++){
  const e=w[i],f=w[(i+1)%w.length];if(end(e)!==start(f))throw Error("word");
  inc(bdy,out(e),1);inc(bdy,enter(e),-1);
  if(enter(e)!==out(f))inc(corners,enter(e)+"|"+out(f),1);
 }
 const cb=new Map();for(const [ab,n] of corners){const [a,b]=ab.split("|");inc(cb,a,-n);inc(cb,b,n);}
 if(bdy.size!==cb.size||Array.from(bdy).some(([k,v])=>cb.get(k)!==v))throw Error("corner bdy");
 checks++;
}
let theta=0;
for(let i=0;i<32;i++){
 const n=2n**BigInt(i+1);if(n*(-1n)+(n+1n)!==1n)throw Error("int upper");
 for(const [x,y] of [[0n,0n],[1n,0n],[-1n,0n],[0n,1n],[0n,-1n]])if(n*x+(n+1n)*y===1n)throw Error("int lower");theta++;
}
console.log(JSON.stringify({checks,theta}));
