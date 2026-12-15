'use strict';
const start=Date.now();
function ck(x,m='assertion'){if(!x)throw Error(m)}
const range=n=>Array.from({length:n},(_,i)=>i),mod=(x,m)=>(x%m+m)%m, gcd=(a,b)=>b?gcd(b,a%b):a;
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
let seed=0x83a93f37;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return ((seed^(seed>>>16))>>>0)%n}
function gcdFree(d){
  let rows=d.map(x=>x===1?[]:[x]),steps=0;
  while(1){
    const u=[...new Set(rows.flat())];
    let x,y,g;
    outer: for(const a of u)for(const b of u)if(a!==b&&gcd(a,b)>1){x=a;y=b;g=gcd(a,b);break outer;}
    if(!g) return {u,rows,steps};
    rows=rows.map(R=>R.flatMap(a=>a===x||a===y?[g,a/g].filter(x=>x>1):[a]));
    steps++;
  }
}
function layers(d,E){
  const ans=[],B=gcdFree(d.concat(E.map(e=>e.m)));
  for(const b of B.u)for(let q=b;d.some(x=>x%q===0);q*=b){
    const V=range(d.length).filter(i=>d[i]%q===0);
    ans.push({b,q,V,F:E.filter(e=>e.m%q===0)});
  }
  return ans;
}
function mincut(V,E){
  if(V.length<2)return Infinity;
  const ix=new Map(V.map((v,i)=>[v,i])); let d=Infinity;
  for(let U=1;U<(1<<V.length)-1;++U)if(U&1){
    const other=e=>((U>>ix.get(e.u))^(U>>ix.get(e.v)))&1;
    d=Math.min(d,E.reduce((n,e)=>n+other(e),0));
  }
  return d;
}
function space(d){
  let ans=[[]];for(const m of d)ans=ans.flatMap(x=>range(m).map(a=>x.concat(a)));return ans;
}
function obs(x,E){return E.map(e=>mod(x[e.v]-x[e.u],e.m))}
const gauge=(x,y,d)=>range(d.length).every(i=>range(i).every(j=>mod(x[i]-y[i]-x[j]+y[j],gcd(d[i],d[j]))===0));
function paths(V,E,s,t,h){
  const adj=new Map(V.map(v=>[v,[]]));
  E.forEach((e,i)=>{adj.get(e.u).push({i,v:e.v,d:1});adj.get(e.v).push({i,v:e.u,d:-1});});
  const f=E.map(()=>0);
  function bfs(ok){
    const pred=new Map([[s,null]]),q=[s];
    for(let i=0;i<q.length&&!pred.has(t);++i){
      for(const e of adj.get(q[i]))if(!pred.has(e.v)&&ok(e)){
        pred.set(e.v,{...e,last:q[i]});q.push(e.v);
      }
    }
    if(!pred.has(t))return undefined;
    const P=[];for(let x=t;x!==s;){const e=pred.get(x);P.push(e);x=e.last}
    return P.reverse();
  }
  for(let i=0;i<h;++i){
    const P=bfs(e=>e.d*f[e.i]<1);ck(P,'insufficient edge-disjoint paths');
    P.forEach(e=>{f[e.i]+=e.d;});
  }
  const ans=[];
  for(let i=0;i<h;++i){
    const P=bfs(e=>e.d*f[e.i]>0);ck(P,'flow decomposition failed');
    P.forEach(e=>{f[e.i]-=e.d;});ans.push(P.map(e=>({index:E[e.i].index,sign:e.d})));
  }
  ck(new Set(ans.flat().map(e=>e.index)).size===ans.flat().length);
  return ans;
}
function decode(d,E,y,t){
  const avail=E.map((e,i)=>({...e,index:i})).filter(e=>y[e.index]!==null),L=layers(d,avail),R=d.map(()=>[]);
  for(const {b,q,V,F} of L){
    const root=V.find(i=>d[i]%(q*b)!==0&& !V.some(j=>d[j]%(q*b)===0))??
      V.reduce((u,v)=>{function exp(x){let c=0;for(;x%b===0;x/=b)c++;return c;}return exp(d[u])>=exp(d[v])?u:v;});
    for(const i of V)if(d[i]%(b*q)!==0){
      if(i===root){R[i].push([q,0]);continue;}
      const P=paths(V,F,root,i,2*t+1),H=new Map();
      for(const C of P){
        const r=mod(C.reduce((s,e)=>s+e.sign*y[e.index],0),q);
        H.set(r,(H.get(r)||0)+1);
      }
      const m=[...H].find(([r,c])=>c>t);ck(m,'no majority');R[i].push([q,m[0]]);
    }
  }
  return R.map((v,i)=>range(d[i]).find(x=>v.every(([q,r])=>x%q===r)));
}
function Eof(P){return P.map(([u,v,m])=>({u,v,m}))}
let distanceCases=0,labelsChecked=0,gcdChecks=0,erasures=0;
for(let trial=0;trial<143;++trial){
  const d=range(2+rand(4)).map(()=>[1,2,3,4,6,9,12][rand(7)]),E=[];
  for(let i=0;i<d.length;++i)for(let j=i+1;j<d.length;++j)if(rand(4)){
    const z=gcd(d[i],d[j]),m=range(z).map(t=>1+t).filter(t=>z%t===0);
    E.push({u:i,v:j,m:m[rand(m.length)]});
  }
  if(trial%3===0&&E.length)E.push({...E[rand(E.length)]});
  const I=d.concat(E.map(e=>e.m)),G=gcdFree(I);
  G.rows.forEach((R,i)=>ck(R.reduce((a,b)=>a*b,1)===I[i]));
  G.u.forEach((x,i)=>G.u.slice(0,i).forEach(y=>ck(gcd(x,y)===1)));gcdChecks++;
  const delta=Math.min(...layers(d,E).map(L=>mincut(L.V,L.F)));
  let direct=Infinity;const zero=d.map(()=>0);
  for(const x of space(d))if(!gauge(x,zero,d)){
    direct=Math.min(direct,obs(x,E).filter(Boolean).length);labelsChecked++;
  }
  ck(direct===delta,'layer cut distance');distanceCases++;
  for(const s of [0,1])if(delta>s&&delta<Infinity&&s<=E.length){
    const t=Math.floor((delta-1-s)/2),x=d.map(b=>rand(b)),Y=obs(x,E);
    if(s)Y[0]=null;
    let left=t;
    for(let i=s;i<E.length&&left;++i)if(E[i].m>1){Y[i]=(Y[i]+1)%E[i].m;--left}
    ck(gauge(x,decode(d,E,Y,t),d));erasures++;
  }
}
const prism=Eof([[0,1,2],[0,2,2],[1,2,2],[3,4,2],[3,5,2],[4,5,2],[0,3,2],[1,4,2],[2,5,2]]);
const ds=range(6).map(()=>2);ck(mincut(range(6),prism)===3);
let prismTrials=0;
for(const x of space(ds)){
  const w=obs(x,prism);ck(gauge(x,decode(ds,prism,w,1),ds));prismTrials++;
  w.forEach((_,i)=>{const u=w.slice();u[i]^=1;ck(gauge(x,decode(ds,prism,u,1),ds));prismTrials++;});
}
const p0=ds.map(()=>0),p1=p0.slice();p1[0]=1;
const w1=obs(p1,prism),half=w1.slice();half[w1.indexOf(1)]=0;
ck(half.filter(Boolean).length===2&&half.filter((x,i)=>x!==w1[i]).length===1&&!gauge(p0,p1,ds));
// Check that the scalar measurements are actually mixed order-2 deck reports of the C14 masks.
for(const x of space(ds))for(const e of prism){
  const A=range(14).find(t=>t%7===e.u&&t%2===x[e.u]),B=range(14).find(t=>t%7===e.v&&t%2===x[e.v]);
  const m=range(14).map(t=>range(14).filter(u=>u===A&&(u+t)%14===B).length);
  ck(m.reduce((z,a)=>z+a,0)===1&&m.indexOf(1)%2===mod(x[e.v]-x[e.u],2));
}
const clocks=[12,12,12,12,18,18],clockEdges=[];
for(let i=0;i<6;++i)for(let j=i+1;j<6;++j)clockEdges.push({u:i,v:j,m:gcd(clocks[i],clocks[j])});
const delta=(d,E)=>Math.min(...layers(d,E).map(L=>mincut(L.V,L.F)));
ck(delta(clocks,clockEdges)===1);
clockEdges.push({u:4,v:5,m:18});ck(delta(clocks,clockEdges)===2);
clockEdges.push({u:4,v:5,m:18});ck(delta(clocks,clockEdges)===3);
const time=[1,4,8,11,7,16], good=obs(time,clockEdges);
let clocksChecks=0;
for(let i=0;i<clockEdges.length;++i)for(let j=0;j<clockEdges[i].m;++j)if(j!==good[i]){
  const y=good.slice();y[i]=j;ck(gauge(time,decode(clocks,clockEdges,y,1),clocks));clocksChecks++;
}
const pop32=(x)=>{let r=0;for(;x;x&=x-1)r++;return r;};
const par=x=>pop32(x)&1;
function dot(t,x){return par(t&x)}
const type={a:1,b:2,c:3};
function compile(rows,k){
  const L=rows.length,E=[],F=[[0,0]];
  const add=(u,v,t,w=L+1)=>E.push({u,v,t:type[t],w}),
        node=(x,y)=>{F.push([x,y]);return F.length-1;};
  function Awire(x,source=undefined){
    const a=node(x,0);add(0,a,'b');
    if(source!==undefined)add(source,a,'c');
    return a;
  }
  function Bcopy(a){const b=node(0,F[a][0]);add(0,b,'a');add(a,b,'c');return b;}
  const ins=range(k).map(i=>Awire(1<<i)),insB=ins.map(Bcopy);
  const O=[];
  for(const row of rows){
    let u;
    for(let i=0;i<k;++i)if(row>>i&1){
      if(u===undefined)u=ins[i];
      else {const v=node(F[u][0],1<<i);add(u,v,'a');add(insB[i],v,'b');u=Awire(F[v][0]^F[v][1],v);}
    }
    let a;if(u===undefined){a=Awire(0);add(0,a,'a');}else a=Awire(F[u][0],u);
    O.push(E.length);add(0,a,'a',1);
  }
  return {E,F,O,L};
}
function rank(rows){
  const D=new Map();
  for(let u of rows)while(u){const r=u&-u;if(D.has(r))u^=D.get(r);else{D.set(r,u);break;}}
  return D.size;
}
function expr(e){return [e.u,e.v].reduce((r,i)=>{
  if(e.t&1)r^=1n<<BigInt(2*i);
  if(e.t&2)r^=1n<<BigInt(2*i+1);
  return r;
},0n);}
function evalE(l,e){return dot(e.t,l[e.u]^l[e.v]);}
function simple(G){
  let R=G.L+3;
  const per=new Map();
  for(const e of G.E){const u=Math.min(e.u,e.v),v=Math.max(e.u,e.v),id=u+','+v;per.set(id,e.w+(per.get(id)||0));}
  while([...per.values()].some(t=>t>4*R*R))R++;
  const off=(a,b)=>2*R*a+b,ES=[];
  for(let u=0;u<G.F.length;++u)for(let a=0;a<2*R;++a)for(let b=a+1;b<2*R;++b){
    const same=(a<R)===(b<R),match=a%R===b%R;
    ES.push({u:off(u,a),v:off(u,b),t:same||match?2:1,w:1,weak:false});
  }
  const seen=new Map(),cnt=2*R;
  for(const e of G.E){
    const u=Math.min(e.u,e.v),v=Math.max(e.u,e.v),id=u+','+v;
    let t=seen.get(id)||0;
    for(let z=0;z<e.w;++z,++t)ES.push({u:off(u,Math.floor(t/cnt)),v:off(v,t%cnt),t:e.t,w:1,weak:e.w===1});
    seen.set(id,t);
  }
  return {R,ES,n:2*R*G.F.length};
}
let builders=0,wires=0,exhaustive=0,unweighted=0,maxSimple=[0,0];
for(let step=0;step<57;++step){
  const k=1+rand(4),rows=range(k).map(i=>1<<i).concat(range(rand(4)).map(()=>rand(1<<k)));
  if(step%5===0)rows.push(0); // repeated/empty rows intentional
  const G=compile(rows,k),r=G.F.length;
  ck(rank(G.E.filter(e=>e.w>1).map(expr))===2*r-2-k);
  ck(rank(G.E.map(expr))===2*r-2);
  for(let x=0;x<1<<k;++x){
    const l=G.F.map(([a,b])=>par(a&x)+2*par(b&x)),u=G.E.map(e=>evalE(l,e));
    ck(eq(G.O.map(i=>u[i]),rows.map(a=>par(a&x))));
    ck(u.every((a,i)=>!a||G.E[i].w===1));wires++;
  }
  if(r<=7){
    const mins=Math.min(...range(1<<k).slice(1).map(x=>rows.filter(a=>par(a&x)).length));
    let want=Infinity;
    for(const a of space(range(r-1).map(()=>4))){
      if(!a.some(Boolean))continue;
      const l=[0].concat(a),w=G.E.reduce((z,e)=>z+evalE(l,e)*e.w,0);
      want=Math.min(want,w);exhaustive++;
    }
    ck(want===mins);
  }
  if(step<9){
    const P=simple(G),S=new Set(P.ES.map(e=>e.u+','+e.v));ck(S.size===P.ES.length);
    ck(rank(P.ES.filter(e=>!e.weak).map(expr))===2*P.n-2-k);
    ck(rank(P.ES.map(expr))===2*P.n-2);
    const V=range(2*P.R),I=P.ES.filter(e=>e.v<2*P.R);
    if(P.R<=9){ck(mincut(V,I.filter(e=>e.t===1))===P.R-1);ck(mincut(V,I.filter(e=>e.t===2))>=P.R-1);}
    for(let x=0;x<1<<k;++x){
      const l=G.F.flatMap(([a,b])=>range(2*P.R).map(()=>par(a&x)+2*par(b&x)));
      ck(eq(P.ES.filter(e=>e.weak).map(e=>evalE(l,e)),rows.map(a=>par(a&x))));
      ck(P.ES.every(e=>e.weak||evalE(l,e)===0));
    }
    unweighted++;maxSimple=[Math.max(maxSimple[0],P.n),Math.max(maxSimple[1],P.ES.length)];
  }
  builders++;
}
console.log(JSON.stringify({distanceCases,labelsChecked,gcdChecks,erasures,prismTrials,clocksChecks,builders,wires,exhaustive,unweighted,maxSimple,ms:Date.now()-start}));
