"use strict";
const D="0123456789",P="0123",Yroot="023456789",Q="01203120",Lword="0123210",Yword="0001123",Gword="012303";
const check=(x,s)=>{if(!x)throw Error(s);};
const f=Array(10).fill(1);for(let n=1;n<10;n++)f[n]=f[n-1]*n;
const choose=(n,k)=>k<0||k>n?0:f[n]/f[k]/f[n-k];
function comb(S,h,v,head=[],start=0){
  if(h===0){v(head);return;}
  for(let i=start;i<=S.length-h;i++)comb(S,h-1,v,head.concat(S[i]),i+1);
}
function perm(S,v){
  const A=S.slice();
  function step(x){if(x===A.length){v(A.join(""));return;}
    for(let i=x;i<A.length;i++){[A[x],A[i]]=[A[i],A[x]];step(x+1);[A[x],A[i]]=[A[i],A[x]];}
  }
  step(0);
}
function add(M,x,n,wt){const r=M.get(x)??[0,0];r[0]+=n;r[1]+=wt;M.set(x,r);}
function Y(t,w){let z=0;for(let i=0;i<w.length;i++)z+=+t.includes(w[i]);return z;}
function G(t,w,j){let a=0,b=0;for(let i=0;i<w.length;i++)if(w[i]===t[i]){if(i<j)a++;else b++;}return j===0?b:a+","+b;}
function L(t,w){
  // Literal side uses a fresh LCS array. Compiled side below independently
  // evaluates the order on actual selected positions by a chain algorithm.
  let a=new Int8Array(t.length+1),b=new Int8Array(t.length+1);
  for(const d of w){for(let i=1;i<=t.length;i++)b[i]=t[i-1]===d?a[i-1]+1:Math.max(b[i-1],a[i]);
    [a,b]=[b,a];}
  return a[t.length];
}
const W=Array.from({length:Q.length-1},(_,x)=>{
  const l=Q.length-x;return Array.from({length:x+1},(_,i)=>Q.slice(i,i+l));
});
const iszero=r=>r.every(z=>z===0);
function Rd(t){return W.map(l=>l.reduce((z,w)=>z+ +t.includes(w),0));}
const shape=new Map,direct=[new Map,new Map],compiled=[new Map,new Map],
  directByK=[new Map,new Map],compiledByK=[new Map,new Map];
let exact=0;
for(const k of [5,6]){
  const pool=[...D].filter(x=>+x!==k&&x!=="1");
  comb(pool,5,s0=>{
    const s=k===5?s0:s0.concat("1"), p=s.filter(x=>P.includes(x)).sort().join(""),key=k+":"+p;
    const a=shape.get(key)??{k,p,c:0};a.c++;shape.set(key,a);
    perm(s,t=>{
      check(Y(t,Yroot)===5&&t.length===k&&!t.includes(String(k)),"actual mixed root");
      const R=Rd(t), brief=R.join(",")+"|"+(iszero(R)?"L"+L(t,Lword):"Y"+Y(t,Yword));
      const full=brief+"|G"+G(t,Gword,3),w=f[9-k];
      add(direct[0],brief,1,w);add(direct[1],full,1,w);
      add(directByK[0],k+"/"+brief,1,w);add(directByK[1],k+"/"+full,1,w);exact++;
    });
  });
}
let records=0,placements=0,dummies=0;
const runHist={};
for(const {k,p,c} of shape.values()){
  const out=k-p.length,symbols=[...p],scale=c*f[out];
  perm(symbols,ord=>{
    const Rmap=new Map;
    comb(Array.from({length:k},(_,i)=>i),ord.length,z=>{
      const pos=Object.fromEntries([...ord].map((x,i)=>[x,z[i]]));
      const palMatch=(w)=>{const a=pos[w[0]];if(a===undefined)return false;
        for(let i=1;i<w.length;i++)if(pos[w[i]]!==a+i)return false;
        return true;};
      const r=W.map(l=>l.reduce((x,w)=>x+ +palMatch(w),0));
      let v="Y"+Y(p,Yword);
      if(iszero(r)){
        // Longest increasing subsequence of letter positions in the literal L.
        const tail=[];
        for(const x of Lword){const i=pos[x];if(i===undefined)continue;
          let j=0;while(j<tail.length&&tail[j]<i)j++;tail[j]=i;}
        v="L"+tail.length;
      }
      const brief=r.join(",")+"|"+v;
      let g0=0,g1=0,bits=0,g=0;
      for(let j=0;j<Gword.length;j++)if(pos[Gword[j]]===j){if(j<3)g0++;else g1++;}
      for(let j=1;j<z.length;j++)if(z[j]>z[j-1]+1){g++;bits|=1<<(j-1);}
      const full=brief+"|G"+g0+","+g1;
      const slot=Rmap.get(bits)??{brief,ct:0,g};
      check(slot.brief===brief,"every realized filling of this run has same actual first two labels");
      slot.ct++;Rmap.set(bits,slot);
      if(ord.length)placements++;else dummies++;
      add(compiled[1],full,scale,scale*f[9-k]);
      add(compiledByK[1],k+"/"+full,scale,scale*f[9-k]);
    });
    for(const {brief,ct,g} of Rmap.values()){
      records++;
      const expansion=ord.length?choose(out+1,g+1):1;
      check(ct===expansion,"independent placements match exact run multiplicity");
      runHist[g]=(runHist[g]??0)+1;
      add(compiled[0],brief,ct*scale,ct*scale*f[9-k]);
      add(compiledByK[0],k+"/"+brief,ct*scale,ct*scale*f[9-k]);
    }
  });
}
function verify(A,B){check(A.size===B.size&&[...A].every(([k,r])=>{const s=B.get(k);return s&&r[0]===s[0]&&r[1]===s[1];}),"counts and weights per exact actual receipt");}
for(let j=0;j<2;j++){verify(direct[j],compiled[j]);verify(directByK[j],compiledByK[j]);}
const weights=[...compiled[1].values()].reduce((s,p)=>s+p[1],0);
const w=[9,8,7,6];let balance=10,paid=new Set,fees=[];
for(const q of w){const fee=1+ +paid.has(q);balance-=fee;paid.add(q);fees.push(fee);}
check(balance===6&&fees.every(x=>x===1),"all actual physical widths fresh");
check(exact===47040&&records===293&&placements===951&&dummies===1&&weights===403200&&shape.size===16&&direct[0].size===27&&direct[1].size===121,"specified compiler outcomes");
const unary=[];
for(const d of D){
  const misses=[],hits=[];
  for(const t of ["",...[...D].filter(x=>x!=="1")]){let g=G(t,d,0);check(g=== +t.startsWith(d),"legal unary real scalar");(g?hits:misses).push(t);}
  check(d==="1"?hits.length===0:hits.length===1,"real singleton unary");
  unary.push({d,hit:hits.length,miss:misses.length,missWeight:misses.reduce((z,s)=>z+(s?1:9),0)});
}
console.log(JSON.stringify({exact,records,placements,dummies,supportTypes:shape.size,runHist,
  jointLabels:direct.map(M=>M.size),jointLabelsByLength:directByK.map(M=>M.size),weights,fees,balance,unary,
  hist2:Object.fromEntries([...direct[0]].sort()),hist3:Object.fromEntries([...direct[1]].sort())},null,2));
