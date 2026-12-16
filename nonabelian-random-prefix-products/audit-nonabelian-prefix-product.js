'use strict';
// Independent finite check: node audit-nonabelian-prefix-product.js
const assert=(p,s)=>{if(!p)throw Error(s)};
const mod=(x,m)=>(x%m+m)%m;
function dih(m){
  const n=2*m, mul=(a,b)=>mod((a%m)+(a>=m?-1:1)*(b%m),m)+m*((a>=m)^(b>=m));
  return {name:'D'+m,n,mul};
}
function quat(){
  // index sign*4 + (1,i,j,k); i*j=k, j*k=i, k*i=j.
  const mul=(a,b)=>{
    let i=a&3,j=b&3,z=(a>>2)^(b>>2);
    if(i&&j&&(i===j || ((i%3)+1)!==j))z^=1;
    return (z<<2)|(i^j);
  };
  return {name:'Q8',n:8,mul};
}
function build({name,n,mul}){
  const inv=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>b).find(b=>mul(a,b)===0&&mul(b,a)===0));
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++)
    assert(mul(mul(a,b),c)===mul(a,mul(b,c)),name+' associativity');
  const gens=new Set();
  for(let a=0;a<n;a++)for(let b=0;b<n;b++)gens.add(mul(mul(mul(a,b),inv[a]),inv[b]));
  const D=[0]; for(let h=0;h<D.length;h++)for(const g of gens){
    const x=mul(D[h],g);if(!D.includes(x))D.push(x);
  }
  const coset=a=>Math.min(...D.map(d=>mul(a,d)));
  let tau=0;for(let a=0;a<n;a++)tau=mul(tau,a);
  const endpoint=new Array(n).fill(0), perm=[], profiles=[];
  for(let r=1;r<=Math.min(n-1,3);r++){
    const cut=[];
    function add(start){
      if(cut.length===r){
        const ends=[...cut,n], len=ends.map((t,j)=>t-(ends[j-1]||0));
        const b=Math.max(...len), J=len.indexOf(b);
        profiles.push({ends,len,J,b,m:Math.floor(b/2),tab:new Map(),S:new Map()});
        return;
      }
      for(let t=start;t<=n-r+cut.length;t++){cut.push(t);add(t+1);cut.pop();}
    }
    add(1);
  }
  let permCount=0, distinctTotal=0;
  function visit(mask,last){
    if(perm.length<n){
      for(let a=0;a<n;a++)if(!(mask>>a&1)){
        perm.push(a);visit(mask|1<<a,mul(last,a));perm.pop();
      }
      return;
    }
    endpoint[last]++;permCount++;
    let x=0; const pref=[0];for(const a of perm){x=mul(x,a);pref.push(x);}
    assert(x===last&&coset(last)===coset(tau),name+' endpoint coset');
    distinctTotal+=new Set(pref.slice(1)).size;
    for(const P of profiles){
      const {ends,len,J,m}=P,r=ends.length-1;
      const all=ends.map((t,i)=>mul(inv[pref[ends[i-1]||0]],pref[t]));
      assert(all.reduce(mul,0)===last,name+' ordered factorization');
      const key=all.join(',');P.tab.set(key,(P.tab.get(key)||0)+1);
      if(J<r&&m){
        const offset=ends[J-1]||0, digits=perm.slice();
        for(let j=0;j<m;j++){
          const k=offset+2*j;
          if(digits[k]>digits[k+1])[digits[k],digits[k+1]]=[digits[k+1],digits[k]];
        }
        const sk=digits.join(',');
        let rec=P.S.get(sk);
        const type=coset(all[J]);
        if(!rec){rec={outside:all.filter((_,j)=>j!==J).join(','),type,total:0,g:new Map()};P.S.set(sk,rec);}
        assert(rec.outside===all.filter((_,j)=>j!==J).join(',')&&rec.type===type,name+' measurable skeleton');
        rec.total++;rec.g.set(all[J],(rec.g.get(all[J])||0)+1);
      }
    }
  }
  visit(0,0);
  const id0=Array(n).fill(0);id0[0]=1;
  const dp=Array.from({length:1<<n},()=>Array(n).fill(0));dp[0]=id0;
  for(let mask=0;mask<1<<n;mask++)for(let g=0;g<n;g++)if(dp[mask][g])
    for(let a=0;a<n;a++)if(!(mask>>a&1))dp[mask|1<<a][mul(g,a)]+=dp[mask][g];
  assert(endpoint.every((v,i)=>v===dp[(1<<n)-1][i]),name+' endpoint DP');
  let targets=0,internal=0,tail=0,orbits=0,biasedOrbitSeen=false;
  for(const P of profiles){
    const {ends,J,b,tab,S,m}=P,r=ends.length-1;
    const constrained=new Map(), compressed=new Map();
    for(const [key,count] of tab){
      const a=key.split(',').map(Number);
      const k=a.slice(0,r).join(',');
      constrained.set(k,(constrained.get(k)||0)+count);
      if(J<r){const h=a.slice(0,r).map((x,j)=>j===J?coset(x):x).join(',');
        compressed.set(h,(compressed.get(h)||0)+count);}
    }
    for(const [key,v] of constrained){
      const a=key.split(',').map(Number);targets++;
      if(J===r){
        tail++;
        assert(v*(b+1)**r<=permCount,name+' tail reveal bound');
      }else{
        internal++;
        const h=a.map((x,j)=>j===J?coset(x):x).join(',');
        const exactEF=compressed.get(h);
        // EF via actual tail-quotient test; unlike H, Q makes the factor order irrelevant.
        const [p,q]=[a.slice(0,J),a.slice(J+1)], t=coset(mul(mul(inv[p.reduce(mul,0)],tau),inv[mul(a[J],q.reduce(mul,0))]));
        // For a given target, determine EF as the aggregate of outside-skeleton records.
        // Prefix hist already gives a sum by J's quotient; verify that the two projections
        // are pathwise equivalent on the support in the loop below.
        assert(exactEF*(b+1)**r<=D.length*permCount,name+' d0 compensated reveal bound');
        assert(v<=exactEF&&coset(mul(a.reduce(mul,0),t))===coset(tau),name+' H-tuple projection');
      }
    }
    for(const [key] of tab){
      const a=key.split(',').map(Number), U=a.slice(0,r);
      if(J<r)for(let g=0;g<n;g++){
        const T=U.map((x,j)=>j===J?g:x);
        const required=coset(mul(inv[T.reduce(mul,0)],tau));
        assert((coset(a[r])===required)===(coset(U[J])===coset(g)),name+' tail-quotient equivalence');
      }
    }
    for(const rec of S.values()){
      orbits++;assert(rec.total===2**m,name+' independent orientations');
      if(rec.g.size<D.length||new Set(rec.g.values()).size>1)biasedOrbitSeen=true;
    }
  }
  assert(biasedOrbitSeen,name+' needs averaged, not pointwise conditional mixing');
  return {name,permCount,profiles:profiles.length,targets,internal,tail,orbits,
     D,endpoint,distinctTotal};
}
const result=[dih(3),dih(4),quat()].map(build);

// Exact commutator matrix average. D3=S3: use the ambient permutation
// representation, where the two-dimensional standard plane's projector is I-J/3.
// D4: use the faithful 2D signed rotation/reflection model.
const times=(a,b)=>a.map((row,i)=>row.map((_,j)=>row.reduce((s,x,k)=>s+x*b[k][j],0)));
const transpose=a=>a.map((row,i)=>row.map((_,j)=>a[j][i]));
for(const m of [3,4]){
  const {n,mul}=dih(m);
  const rho=a=>{
    const j=a%m, e=a>=m?-1:1;
    if(m===3)return Array.from({length:3},(_,x)=>Array.from({length:3},(_,y)=>+(x===mod(j+e*y,3))));
    const rotations=[[[1,0],[0,1]],[[0,-1],[1,0]],[[-1,0],[0,-1]],[[0,1],[-1,0]]];
    return times(rotations[j],[[1,0],[0,e]]);
  };
  let S=rho(0).map(row=>row.map(()=>0));
  for(let a=0;a<n;a++)for(let b=0;b<n;b++){
    assert(JSON.stringify(times(rho(a),rho(b)))===JSON.stringify(rho(mul(a,b))),'independent representation');
    const x=rho(mul(a,b)),y=rho(mul(b,a));
    const M=x.map((row,i)=>row.map((v,j)=>v+y[i][j])), T=times(M,transpose(M));
    S=S.map((row,i)=>row.map((v,j)=>v+T[i][j]));
  }
  // S/(4n^2) = 5I/8 in D4; 5I/8+J/8 in ambient D3.
  for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++)
    assert(2*S[i][j]===n*n*(5*(i===j)+(m===3)), 'iid matrix contraction exact');
}
console.log(JSON.stringify(result,null,2));