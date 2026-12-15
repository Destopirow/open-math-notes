"use strict";
const assert=(x,m)=>{if(!x)throw Error(m);};
const range=n=>Array.from({length:n},(_,i)=>i);
const product=xs=>xs.reduce((a,b)=>a.flatMap(x=>b.map(y=>x.concat([y]))),[[]]);
const pc=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const bit=(x,i)=>(x>>i)&1;
const P=101,mod=x=>((x%P)+P)%P,pow=(a,k)=>{let b=1;for(;k;k>>=1,a=a*a%P)if(k&1)b=b*a%P;return b;};
function pushBasis(b,v){
  v=v.map(mod);
  for(const [j,w] of b)if(v[j]){const k=v[j];v=v.map((x,t)=>mod(x-k*w[t]));}
  const j=v.findIndex(x=>x); if(j<0)return false;
  const r=pow(v[j],P-2); b.push([j,v.map(x=>x*r%P)]);return true;
}
function choose(n,k){if(k<0)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n+1-i)/i;return Math.round(x);}
function disjoint(n,j,b=0,used=0,ps=[]){
  if(ps.length===j)return [ps];
  const a=[];
  for(let i=b;i<n;i++)if(!(used>>i&1))for(let k=i+1;k<n;k++)if(!(used>>k&1))
    a.push(...disjoint(n,j,i+1,used|(1<<i)|(1<<k),ps.concat([[i,k]])));
  return a;
}
const ev=(ps,x)=>ps.reduce((a,[i,k])=>a*(bit(x,i)-bit(x,k)),1);
function harmonics(n,j){
  const words=range(1<<n).filter(x=>pc(x)===j),B=[],ans=[];
  for(const ps of disjoint(n,j))if(pushBasis(B,words.map(x=>ev(ps,x))))ans.push(ps);
  assert(ans.length===choose(n,j)-choose(n,j-1),"harmonic dimension");
  return ans;
}
let checkedCases=0,basisColumns=0,integerRows=0,forbidden=0,zeroEdges=0;
for(const ns of [[4,2],[3,3],[6],[2,2,2],[5],[2,3,1]]) {
  const starts=ns.map((n,i)=>ns.slice(0,i).reduce((a,b)=>a+b,0)),N=ns.reduce((a,b)=>a+b,0),
    block=Array.from({length:N},(_,i)=>starts.findLastIndex(t=>t<=i)),
    mask=ns.map(n=>(1<<n)-1),loc=x=>starts.map((s,i)=>(x>>s)&mask[i]),ranks=x=>loc(x).map(pc),
    tag=xs=>xs.join(","),all=product(ns.map(n=>range(n+1))),
    id=new Map(all.map((r,i)=>[tag(r),i])),sector=product(ns.map(n=>range(1+Math.floor(n/2)))),
    hs=ns.map(n=>range(1+Math.floor(n/2)).map(j=>harmonics(n,j)));
  for(let phase=0;phase<7;phase++){
    const A=r=>phase===0||((1+phase*13+id.get(tag(r))*19)%7)>=2,
      rates=(r,s)=>{if(!A(s)){forbidden++;return 0;}
        const i=id.get(tag(r)),j=id.get(tag(s)),a=Math.min(i,j),b=Math.max(i,j);
        const c=(13*phase+3*a+7*b+11*a*b)%7;
        if(!c)zeroEdges++;
        return c*(1+(j*17+2*phase)%11);
      };
    const ws=range(1<<N).filter(x=>A(ranks(x))), rs=ws.map(ranks),
      L=ws.map((x,w)=>range(N).map(i=>{const y=x^(1<<i); return [y,rates(rs[w],ranks(y))];}).filter(t=>t[1]));
    const allBasis=[];
    for(const j of sector) {
      const domain=all.filter(r=>A(r)&&r.every((x,i)=>j[i]<=x&&x<=ns[i]-j[i]));
      for(const ps of product(hs.map((h,i)=>h[j[i]])))for(const t of domain) {
        const val=x=>loc(x).reduce((a,v,i)=>a*ev(ps[i],v),1), isTarget=r=>tag(r)===tag(t),
              f=x=>isTarget(ranks(x))?val(x):0, col=ws.map(f);
        assert(pushBasis(allBasis,col),"combined basis not independent");
        for(let w=0;w<ws.length;w++){
          const r=rs[w],actual=L[w].reduce((z,[y,rate])=>z+rate*(col[w]-f(y)),0);
          let target=0;
          for(let i=0;i<ns.length;i++)for(const d of [-1,1]){
            const s=r.slice();s[i]+=d;const count=d===1?ns[i]-r[i]:r[i];
            if(!count)continue;const rate=rates(r,s);
            target+=rate*(isTarget(r)?count:0)-(isTarget(s)?(count-j[i])*rate:0);
          }
          assert(actual===val(ws[w])*target,"integer intertwiner");
          integerRows++;
        }
        basisColumns++;
      }
    }
    assert(allBasis.length===ws.length,"combined basis not complete");checkedCases++;
  }
}
// Exact rational shifted leading-minor signs for folded positive parity blocks.
function detSigns(m,odd,B,l,L){
  function logistic(e){const z=B**BigInt(Math.abs(e));return [e<0?z:1n,z+1n];}
  let D1=1n,D2=0n,prevUpper=0n; const signs=[];
  for(let s=0;s<m;s++){
    const r=m+odd+s,N=2*m+odd,conv=odd+1;
    const [p,pden]=logistic((2*r-N+1)/conv),[q,qden]=logistic((N-2*r+1)/conv);
    const cp=BigInt((N-r-1)*(s===0&&!odd?2:1)), cq=s===0?0n:BigInt(r-1),den=pden*qden*L;
    const pp=p*qden*L,qq=q*pden*L,diag=(cp+1n)*pp+(cq+1n)*qq-l*(den/L);
    const cur=diag*D1-prevUpper*cq*qq*D2;
    signs.push(cur===0n?0:cur>0n?1:-1);
    [D1,D2]=[cur,D1];prevUpper=cp*pp;
  }
  return signs;
}
let parityBrackets=0;
for(const m of [1,2,3,7,17,31])for(const odd of [0,1])for(const B of [100n,1000n,10000n]){
  let L,l;
  if(odd===0){L=BigInt(m+1)*B*B;l=BigInt(4*m)*B;}
  else{L=2n*BigInt(2*m+3)*B*B;l=BigInt(2*m+3)*B*B+2n*BigInt(3*m+2)*B;}
  const slack=16n*L/(B*B);
  assert(detSigns(m,odd,B,l-slack,L).every(x=>x===1),"parity strict lower");
  assert(detSigns(m,odd,B,l+slack,L).some(x=>x===-1),"parity strict upper");parityBrackets++;
}
// Puzzle independently walk the vertex-occupant graph, not the site-color word.
const puzzles=[];
function factorial(n){return n<2?1:n*factorial(n-1);}
for(let n=3;n<=6;n++){
  function strong(s){const ans=[],b=s.indexOf(0);
    for(let i=0;i<=n;i++)if((i<2)!==(b<2)){const t=s.slice();[t[b],t[i]]=[t[i],t[b]];ans.push(t);}return ans;
  }
  function walk(seed){const keys=new Set([seed.join(",")]),Q=[seed];
    for(let i=0;i<Q.length;i++)for(const s of strong(Q[i])){const k=s.join(",");if(!keys.has(k)){keys.add(k);Q.push(s);}}
    return [keys,Q];
  }
  const seed=range(n+1),other=seed.slice();[other[1],other[2]]=[other[2],other[1]];
  const [Ak,A]=walk(seed),[Bk,B]=walk(other);
  assert(A.length===factorial(n+1)/2&&A.length===B.length&&[...Ak].every(k=>!Bk.has(k)),"strong components");
  let tags=0;
  for(let z=0;z<1<<n;z++)if(pc(z)<=n-2){
    const R=range(n).filter(i=>bit(z,i)).map(i=>i+1),sig=s=>[s.indexOf(0),...R.map(k=>s.indexOf(k))].join(",");
    assert(new Set(A.map(sig)).size===factorial(n+1)/factorial(n-R.length),"all tagged quotient vertices from one component");
    if(n===3&&z===1){
      const neighbors=new Map();
      for(const s of A){const u=sig(s),v=neighbors.get(u)||new Set();for(const t of strong(s))v.add(sig(t));neighbors.set(u,v);}
      assert(neighbors.size===12&&[...neighbors].every(([u,v])=>v.size===2&&!v.has(u)),"one-tag C12");
    }
    tags++;
  }
  puzzles.push([n,A.length,B.length,tags]);
}
console.log(JSON.stringify({checkedCases,basisColumns,integerRows,forbidden,zeroEdges,parityBrackets,puzzles}));