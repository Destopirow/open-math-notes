'use strict';
// All labelled stub pairings for n=6,d=2, compared with independent counts.
const n=6,d=2,H=n*d,M=(1<<n)-1;
const ok=(q,m)=>{if(!q)throw Error(m);};
const pop=x=>x.toString(2).replace(/0/g,'').length;
const fac=k=>{let s=1;for(let i=2;i<=k;i++)s*=i;return s;};
const df=k=>{let s=1;for(let i=k;i>0;i-=2)s*=i;return s;};
const falling=(a,k)=>{let s=1;for(let j=0;j<k;j++)s*=a-j;return s;};
const v=j=>Math.floor(j/d);
function allPairings(S,edges,fn){
  if(!S.length){fn(edges);return;}
  const a=S[0];for(let j=1;j<S.length;j++)
    allPairings(S.slice(1,j).concat(S.slice(j+1)),[...edges,[a,S[j]]],fn);
}
function simpleMult(res){
  let ans=0;
  const range=Array.from({length:n},(_,i)=>i);
  const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
  function dfs(k){
    if(k===E.length){if(res.every(j=>j===0))ans++;return;}
    const i=E[k][0],j=E[k][1];
    dfs(k+1);
    if(res[i]>0&&res[j]>0){res[i]--;res[j]--;dfs(k+1);res[i]++;res[j]++;}
  }
  dfs(0);return ans*res.reduce((a,r)=>a*fac(r),1);
}
const scenarios=[
  {S:3,D:60,cap:[60,60],h:Array(3).fill(0)}, // one mask, ordinary tuple
  {S:3,D:0,cap:[14,21],h:Array(3).fill(0)}, // two masks with admissible internal pair
  {S:1,D:0,cap:[12],h:Array(2).fill(0)}, // one vertex requested by both masks
  {S:7,D:56,cap:[56,56,56],h:Array(4).fill(0)}, // wider no-cross event
];
const part=new Map(), sg=new Set();
let total=0,totalSimple=0;
allPairings(Array.from({length:H},(_,i)=>i),[],edges=>{
  total++;
  const es=edges.map(([a,b])=>[v(a),v(b)]);
  const code=es.map(([a,b])=>a*n+b).sort((a,b)=>a-b);
  const isSimple=es.every(([a,b])=>a!==b)&&new Set(code).size===es.length;
  if(isSimple){totalSimple++;sg.add(code.join(','));}
  const partial=edges.filter(([a,b])=>v(a)<2||v(b)<2);
  const key=JSON.stringify(partial);
  if(!part.has(key))part.set(key,{partial,done:0,all:0});
  const R=part.get(key);R.all++;if(isSimple)R.done++;
  for(const t of scenarios){
    let h=0,accept=true;
    for(const [a,b] of es){
      const ia=(t.S>>a)&1,ib=(t.S>>b)&1;
      if(ia&&ib)h++;
      if(t.D){
        if(ia!==ib){
          const outside=ia?b:a;
          if(!((t.D>>outside)&1))accept=false;
        }
      }else{
        if(ia&&!((t.cap[a]>>b)&1))accept=false;
        if(ib&&!((t.cap[b]>>a)&1))accept=false;
      }
    }
    if(accept)t.h[h]++;
  }
});
ok(total===df(H-1)&&totalSimple===sg.size*fac(d)**n,'pairing count or regular multiplicity');
let good=0,bad=0;
for(const {partial,done,all} of part.values()){
  const r=Array(n).fill(d),es=[];
  for(const [a,b] of partial){r[v(a)]--;r[v(b)]--;es.push(v(a)*n+v(b));}
  const simple=new Set(es).size===es.length&&es.every(k=>Math.floor(k/n)!==k%n);
  ok(all===df(r.reduce((a,b)=>a+b)-1),'residual total');
  if(simple){ok(done===simpleMult(r),'simple residual count');good++;}
  else {ok(done===0,'nonsimple exposure completed simply');bad++;}
}
for(const t of scenarios)if(t.D){
  const A=d*pop(t.S),C=d*pop(t.D);
  for(let h=0;h<=A/2;h++){
    const expected=fac(A)/fac(A-2*h)/2**h/fac(h)*falling(C,A-2*h)*df(H-2*(A-h)-1);
    ok(t.h[h]===expected,'exact cross-free grouping');
  }
}
// Recompute the two colored events by enumerating each source-partial matching
// once, then multiplying by the unrestricted residual pairing count.
for(const t of scenarios)if(!t.D){
  const result=Array(t.h.length).fill(0);
  function trace(free,k,h){
    let j=free.findIndex(a=>(t.S>>v(a))&1);
    if(j<0){result[h]+=df(free.length-1);return;}
    let a=free[j],v1=v(a);
    for(let i=0;i<free.length;i++)if(i!==j){
      const b=free[i],v2=v(b), internal=(t.S>>v2)&1;
      if(!((t.cap[v1]>>v2)&1)||internal&&!((t.cap[v2]>>v1)&1))continue;
      trace(free.filter((_,z)=>z!==i&&z!==j),k+1,h+internal);
    }
  }
  trace(Array.from({length:H},(_,i)=>i),0,0);
  ok(result.every((x,j)=>x===t.h[j]),'exact mixed-mask exposure');
}
ok(scenarios[1].h[1]>0,'internal edge between sources in replicas was silently excluded');

// Direct immutable-graph Bernoulli(1/2) masks, including exact joint probability
// on disjoint tuples, and codegree-bound rare intersections on overlapping tuples.
let graphMaskChecks=0,tupleChecks=0,maxCodegree=0;
for(const code of sg){
  const N=Array(n).fill(0);
  for(const k of code.split(',').map(Number)){
    const a=Math.floor(k/n),b=k%n;N[a]|=1<<b;N[b]|=1<<a;
  }
  let Xsum=0;
  for(let m=0;m<=M;m++){
    for(let i=0;i<n;i++)if((m>>i)&1)if(!(N[i]&m))Xsum++;
    graphMaskChecks++;
  }
  ok(Xsum===n*2**(n-d-1),'same regular isolate mean on every graph');
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    maxCodegree=Math.max(maxCodegree,pop(N[i]&N[j]));
    let ct=0;
    for(let m=0;m<=M;m++)if(((m>>i)&1)&&((m>>j)&1)&&!(N[i]&m)&&!(N[j]&m))ct++;
    ok(ct===((N[i]>>j)&1?0:2**(n-2-pop(N[i]|N[j]))),'exact codegree moment identity');
    tupleChecks++;
  }
}
console.log({total,totalSimple,simpleGraphs:sg.size,goodExposures:good,badExposures:bad,
  exactConfigurationGroups:scenarios.map(t=>t.h),graphMaskChecks,tupleChecks,maxCodegree});
