'use strict';
const SEED="0102010201030102210302233333333233312041102110411041104110411041104110411042204330433043304440422044404440444044404440444044404440224044403340334033402240114011401140114011401140114011221140223333333333322203", FAR="0102010201020103210302233333333333322031102110411041104110411041104110411041133133323343324330432044404240444024404442444044404440224044224440334033332330334011401122114022401140114011221140113012332333332233", ORDER=[204,196,192,156,166,12,96,155,32,36,76,80,195,84,90,92,93,172,191,207,194,39,140,16,139,77,104,118,152,199];
const start=Date.now();
function ck(x,m='assertion'){if(!x)throw Error(m)}
const range=n=>Array.from({length:n},(_,i)=>i);
const diff=(a,b)=>a.split('').map((x,i)=>x===b[i]?0:i+1).filter(Boolean);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
ck(SEED.length===208&&FAR.length===208);
const D=diff(SEED,FAR),where=new Map(D.map((v,i)=>[v,i]));ck(D.length===43);
const triples=[];for(let x=1;x<=208;++x)for(let y=x+1;x+y<=208;++y)triples.push([x,y,x+y]);
const motifs=[];
for(const T of triples)for(let c=0;c<5;++c){
  const A=[],B=[];
  let yes=true;
  for(const z of T){
    const a=SEED[z-1]===String(c),b=FAR[z-1]===String(c);
    if(!a&&!b){yes=false;break}
    if(!a&&b)A.push(z);else if(a&&!b)B.push(z);
  }
  if(yes)motifs.push({A,B,T,c});
}
ck(motifs.length===45); const active=D.filter(j=>motifs.some(M=>M.A.includes(j)||M.B.includes(j))),quiet=D.filter(j=>!active.includes(j));
ck(active.length===30&&quiet.length===13&&eq(active.slice().sort((a,b)=>a-b),ORDER.slice().sort((a,b)=>a-b)));
const defect=w=>triples.filter(T=>T.every(i=>w[i-1]===w[T[0]-1]));
ck(eq(defect(SEED),[[12,196,208]])&&eq(defect(FAR),[[4,8,12]]));
const W=SEED.split(''), path=quiet.concat(ORDER), height=[];
for(const i of path){W[i-1]=FAR[i-1];height.push(defect(W).length);}
ck(W.join('')===FAR&&Math.max(...height)===2);
ck(height.filter(x=>x===1).length===24&&height.filter(x=>x===2).length===19);
const index=new Map(active.map((z,i)=>[z,i]));
const bits=A=>A.reduce((s,j)=>s|1<<index.get(j),0),
      M=motifs.map(({A,B})=>[bits(A),bits(B)]), energy=x=>M.reduce((c,[a,b])=>c+Number((x&a)===a&&(x&b)===0),0);
function wsComponent(K,root){
  const q=[root],S=new Set(q);let edges=0;
  for(let i=0;i<q.length;i++)for(let j=0;j<active.length;j++){
    const y=q[i]^(1<<j);if(energy(y)>K)continue;edges++;
    if(!S.has(y)){S.add(y);q.push(y);}
  }
  return {q,edges:edges/2};
}
const small=wsComponent(1,0);ck(small.q.length===10&&!small.q.includes((1<<active.length)-1));
const source=small.q.map(u=>active.filter((_,i)=>u>>i&1)); 
// Check the ordered-interval certificate independently of the direct objective.
const p=new Map(path.map((x,j)=>[x,j+1])),counts=range(44).map(t=>motifs.filter(({A,B})=>
  Math.max(0,...A.map(x=>p.get(x)))<=t&&t<Math.min(44,...B.map(x=>p.get(x)))).length);
ck(eq(counts,[1].concat(height)));
// Base ordered betweenness and equivalent two-body terms.
const Q=[[0,1,4],[2,0,3],[0,2,1],[1,4,3]],P=[0,8,9,13,5,7,23,31],Mono=[0,1,5,7,15,31];
const bit=(x,j)=>x>>j&1,spin=(x,j)=>2*bit(x,j)-1;
function violation([a,b,c],x){return Number(bit(x,a)===bit(x,c)&&bit(x,b)!==bit(x,a))}
function twoBody([a,b,c],x){const A=spin(x,a),B=spin(x,b),C=spin(x,c);return(1+A*C-A*B-B*C)/4;}
const baseE=x=>Q.reduce((z,q)=>z+violation(q,x),0);
range(32).forEach(x=>Q.forEach(q=>ck(violation(q,x)===twoBody(q,x))));
ck(P.every((x,j)=>!baseE(x)&&(j===0||[1,2,4,8,16].includes(P[j]^P[j-1]))));
ck(Math.max(...Mono.map(baseE))===1);
function barrier(n,E,mon){
  const end=(1<<n)-1,dist=new Int32Array(end+1).fill(1<<24);dist[0]=E[0];
  if(mon){for(let x=0;x<=end;++x)for(let j=0;j<n;++j)if(!(x>>j&1)){const y=x|1<<j;dist[y]=Math.min(dist[y],Math.max(dist[x],E[y]));}return dist[end];}
  for(let c=Math.max(E[0],E[end]);c<=Math.max(...E);++c){
    const q=[0],s=new Uint8Array(end+1);s[0]=1;
    for(let i=0;i<q.length;++i){const x=q[i];if(x===end)return c;
      for(let j=0;j<n;++j){const y=x^1<<j;if(!s[y]&&E[y]<=c){s[y]=1;q.push(y)}}
    }
  }
  throw Error('unreachable at the absolute bound');
}
ck(barrier(5,range(32).map(baseE),true)===1&&barrier(5,range(32).map(baseE),false)===0);
// Minimality among systems of pure betweenness on up to four variables, exhaustive.
let smaller=0;
for(let n=1;n<5;++n){
  const Q=[];for(let a=0;a<n;++a)for(let c=a+1;c<n;++c)for(let b=0;b<n;++b)if(b!==a&&b!==c)Q.push([a,b,c]);
  const U=range(1<<n).map(x=>Q.reduce((z,q,i)=>z|(violation(q,x)<<i),0));
  for(let s=0;s<(1<<Q.length);++s){
    const V=U.map(b=>Number((s&b)!==0));
    const a=barrier(n,V,false),m=barrier(n,V,true);
    ck(a!==0||m===0);smaller++;
  }
}
function lift(r,M){
  const Z=(1<<(5*r))-1,sp=[];
  for(const [a,b,c] of Q)for(const [i,j,k] of M)sp.push([a*r+i,b*r+j,c*r+k]);
  const chain=[3,0,2,1,4].flatMap(a=>range(r).map(t=>a*r+t));
  const E=x=>{
    let h=0;for(let j=1;j<5*r;++j)h+=Number(bit(x,chain[j-1])!==bit(x,chain[j]));
    return h+sp.reduce((s,q)=>s+violation(q,x),0);
  };
  const path=[0];for(let j=1;j<P.length;++j){
    const a=Math.log2(P[j]^P[j-1]);
    for(let t=0;t<r;++t)path.push(path[path.length-1]^(1<<(a*r+(j===7?r-1-t:t))));
  }
  ck(path[path.length-1]===Z&&Math.max(...path.map(E))===2);
  ck(path.every(x=>sp.every(q=>!violation(q,x))));
  return {n:5*r,h:path.map(E).reduce((a,b)=>Math.max(a,b)),e:E};
}
const energyTests=[];
for(const m of [1,2,3]){
  const M=range(m).flatMap(i=>range(m).flatMap(j=>range(m).map(k=>[i,j,k])));
  const {n,h,e}=lift(m,M),E=range(1<<n).map(e),g=E.filter(x=>x===0).length,
        b=barrier(n,E,false),a=barrier(n,E,true);ck(g===2&&b===h&&h===2&&a>=Math.ceil(m/2)**3);
  energyTests.push({m,n,h,ground:g,arbitrary:b,monotone:a,configs:E.length});
}
// Exact bounded-size check of the powered Margulis sampler's half-set property.
const mod=(a,m)=>(a%m+m)%m, walk=(x,y,n)=>[[x+2*y,y],[x-2*y,y],[x+2*y+1,y],[x-2*y-1,y],
  [x,y+2*x],[x,y-2*x],[x,y+2*x+1],[x,y-2*x-1],[x,y]].map(([a,b])=>mod(a,n)*n+mod(b,n));
let samplerChecks=0;
for(const n of [2,3,4]){
  const V=range(n*n),S=V.map(i=>{let s=new Set([i]);for(let t=0;t<32;++t)s=new Set([...s].flatMap(j=>walk(Math.floor(j/n),j%n,n)));return [...s];});
  S.forEach((s,i)=>s.forEach(j=>ck(S[j].includes(i))));
  const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
  for(let U=0;U<1<<V.length;++U)if(pop(U)*2>=V.length){
    const bad=V.filter(b=>!S[b].some(a=>U>>a&1)).length;
    ck(bad<=V.length/8);samplerChecks++;
  }
}
console.log(JSON.stringify({ws:{triples:triples.length,motifs:motifs.length,active:active.length,quiet,
  length:path.length,peak:Math.max(...height),height,source,sourceEdges:small.edges,
  factorizedSourceSize:small.q.length*2**quiet.length},base:{smallerSystems:smaller,energyTests,samplerChecks},ms:Date.now()-start}));
