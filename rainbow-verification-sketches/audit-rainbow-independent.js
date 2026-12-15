// Independent exact finite regressions, not an asymptotic proof.
"use strict";
const R=n=>Array.from({length:n},(_,i)=>i), assert=x=>{if(!x)throw Error("check failed")};
const pop=x=>{let w=0;for(;x;x&=x-1)w++;return w;};
function allParity(mod){
  const n=mod.reduce((a,b)=>a*b);
  function dec(x){return mod.map(m=>{const t=x%m;x=(x-t)/m;return t;});}
  const E=R(n).map(dec);
  const F=R(1<<n).map(()=>new Set()); F[0].add(0);
  function mult(x,y){
    let out=0,h=1;for(let i=0;i<mod.length;i++){out+=h*((E[x][i]+E[y][i])%mod[i]);h*=mod[i];}
    return out;
  }
  for(let U=0;U<(1<<n)-1;U++)for(let y=0;y<n;y++)if((U&(1<<y))===0){
    const W=F[U|(1<<y)],flip=1<<mult(pop(U),y);
    for(const z of F[U])W.add(z^flip);
  }
  const imb2=new Set(E.map((_,x)=>mult(x,x))), profiles=F.at(-1);
  let target=0;
  for(let mask=0;mask<1<<n;mask++){
    let g=0;for(let x=0;x<n;x++)if(mask&(1<<x))g=mult(g,x);
    const w=pop(mask),can=(n-w)%2===0&&(w===n?g===0:imb2.has(g));
    assert(profiles.has(mask)===can);target+=can;
  }
  return target;
}
function inField(dim,reducer){
  // K=multiplication by X for an alternate irreducible polynomial.
  const n=1<<dim, K=x=>x&n/2?(x<<1)^reducer:(x<<1);
  const Kp=R(n).map(x=>x^K(x)),h=R(n).map(i=>Kp.indexOf(i)),mu=R(n).map(x=>x^h[x]);
  assert(new Set(mu).size===n);
  function pair(y,z){
    // Construct increment by recomputing actual affected colours;
    // no manuscript-normalized incidence formula.
    const a=R(n).map((i)=>0);
    for(const b of [y^mu[y],z^mu[z],y^mu[z],z^mu[y]])a[b]^=1;
    return a.reduce((r,b,i)=>r|(b<<i),0);
  }
  function search(lst,span,pairs){
    if(lst.length===0)return pairs;
    let [i,...rest]=lst;
    for(const j of rest){
      const d=pair(i,j);
      if(!span.has(d)){
        const sp=new Set([...span,...[...span].map(x=>x^d)]);
        const sol=search(rest.filter(x=>x!==j),sp,[...pairs,[i,j]]);
        if(sol)return sol;
      }
    }
    return null;
  }
  const pairs=search(R(n),new Set([0]),[]);
  assert(pairs!==null&&pairs.length*2===n);
  for(let i=0;i<1<<pairs.length;i++){
    const P=mu.slice();
    pairs.forEach(([a,b],j)=>{if((i>>j)&1)[P[a],P[b]]=[P[b],P[a]];});
    assert(new Set(P).size===n);
    assert((new Set(P.map((v,x)=>x^v)).size===n)===(i===0));
  }
  return pairs;
}
function cross(n,prod){
  // Independently enumerate partial transversals, not complete permutations.
  const m=n>>1, whole=(1<<n)-1;
  const half=R(1<<n).filter(x=>pop(x)===m);
  function partial(A,B){
    const as=R(n).filter(x=>A&(1<<x)),out=new Map();
    function go(U,V,p){
      if(p.length===as.length){out.set(V,p.slice());return;}
      const a=as[p.length];
      for(let y=0;y<n;y++)if((B&(1<<y))&&!(U&(1<<y))){
        const g=1<<prod(a,y);
        if(!(V&g)){p.push([a,y]);go(U|(1<<y),V|g,p);p.pop();}
      }
    }
    go(0,0,[]);return out;
  }
  let best=[];
  for(const A of half)for(const B of half){
    const p=partial(A,B),q=partial(A^whole,B^whole);
    const f=[...p.keys()].filter(x=>q.has(x^whole)).map(x=>[x,p.get(x),q.get(x^whole)]);
    if(f.length>best.length)best=f;
  }
  for(const [x,p] of best)for(const [y,,q] of best){
    const c=p.concat(q);
    assert(new Set(c.map(([a])=>a)).size===n&&new Set(c.map(([,b])=>b)).size===n);
    assert((new Set(c.map(([a,b])=>prod(a,b))).size===n)===(x===y));
  }
  return [best.length,best.length**2];
}
const D8=(x,y)=>(x^y)&4 | (((x&3)+(x&4?-(y&3):(y&3))+4)%4);
console.log(JSON.stringify({profiles:[[10],[2,4],[3,3]].map(allParity),
  alternativeTemplates:[inField(3,0b1101),inField(4,0b10011)],
  crossedC5:cross(5,(a,b)=>(a+b)%5),crossedD8:cross(8,D8)}));
