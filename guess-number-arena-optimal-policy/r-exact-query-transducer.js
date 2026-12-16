'use strict';
function pfo(V){let a=[];return V.map(x=>{let i=a.indexOf(x);if(i<0){i=a.length;a.push(x);}return i;}).join(',');}
function Rcompile(C,maxM=9,useQuot=true,early=true){
 const A=10,T=C.length,L=maxM-1;if(T>30)throw Error('bitset range');
 let E=Array.from({length:A},(_,u)=>Array.from({length:A},(_,v)=>C.reduce((t,s,j)=>t+(s.includes(''+u+v)?2**j:0),0)));
 let P=Array.from({length:A},(_,i)=>useQuot?0:i);
 if(useQuot)for(;;){let cls=[],newP=[];
   for(let u=0;u<A;u++){let S=[...new Set(E[u].map((e,v)=>e+':'+P[v]))].sort().join(';'),K=P[u]+'|'+S;let i=cls.indexOf(K);if(i<0){i=cls.length;cls.push(K);}newP[u]=i;}
   if(newP.every((x,j)=>x===P[j]))break;P=newP;
 }
 const next=E.map(R=>{const M=new Map;R.forEach((mask,v)=>M.set(mask+':'+P[v],[mask,v]));return [...M.values()];});
 const outputs=[],size=[];
 const K=new Set(C.map(s=>[...s].slice(1).map((x,i)=>s[i]+x).sort().join(','))).size;
 const Bell=[1,1,2,5,15,52,203,877,4140];
 // Histograms use one slot per run length, excluding current run which is explicit.
 let S=new Map;
 for(let u=0;u<A;u++)S.set(''+P[u],[u,Array(T).fill(0),Array(T*L).fill(0),''+u]);
 for(let m=1;m<=maxM;m++){
  size.push(S.size);let H=new Map;
  for(let [u,R,G,q] of S.values()){
   const labels=R.map((r,j)=>{let g=G.slice(j*L,j*L+L);if(r)g[r-1]++;return g.join(',');});
   const key=pfo(labels);if(!H.has(key))H.set(key,q);
  }
  outputs.push(H);if(m===maxM)break;
  if(early&&Bell[K]===H.size){let last=H;for(let len=m+1;len<=maxM;len++){last=new Map([...last].map(([key,q])=>[key,q+q.at(-1)]));outputs.push(last);}break;}
  let Z=new Map;
  for(let [u,R,G,q] of S.values())for(let [mask,v] of next[u]){
   let r=R.slice(),g=G.slice();
   for(let j=0;j<T;j++)if(mask>>j&1)r[j]++;else{if(r[j])g[j*L+r[j]-1]++;r[j]=0;}
   for(let a=0;a<L;a++){let w=Infinity;for(let j=0;j<T;j++)w=Math.min(w,g[j*L+a]);if(w)for(let j=0;j<T;j++)g[j*L+a]-=w;}
   const key=[P[v],r.join(','),g.join(',')].join('|');if(!Z.has(key))Z.set(key,[v,r,g,q+v]);
  }
  S=Z;
 }
 return {outputs,size,classes:1+Math.max(...P)};
}
function direct(C,q){
 const vec=C.map(s=>Array.from({length:q.length-1},(_,w)=>{w+=2;let n=0;for(let i=0;i+w<=q.length;i++)n+=Number(s.includes(q.slice(i,i+w)));return n;}).join(','));
 return pfo(vec);
}
function brute(C,m){
 let S=new Set;for(let i=0;i<10**m;i++)S.add(direct(C,(''+i).padStart(m,'0')));return S;
}
const tests=[['01','10',''],['012345678','012345687','012345768'],['01234567','012345678','012345687'],['317502486','285706413','184352067']];
const report=tests.map(C=>{
 let X=Rcompile(C),Y=Rcompile(C,9,false,false);
 let data=X.outputs.map((T,m)=>{
  for(let [k,q] of T)if(k!==direct(C,q))throw Error('witness disagreement');
  let A=[...T.keys()].sort().join(';'),B=[...Y.outputs[m].keys()].sort().join(';');
  if(A!==B)throw Error('bisimulation disagreement');if(m<4&&A!==[...brute(C,m+1)].sort().join(';'))throw Error('brute disagreement');return T.size;
 });
 return {C,quot:X.size,long:Y.size,classes:X.classes,partitionCounts:data};
});
console.log(JSON.stringify(report));
