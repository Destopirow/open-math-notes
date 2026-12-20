'use strict';
// Free support-known order-cap relaxation; price kernel reused from separate Sol audit.
const I=n=>Array.from({length:n},(_,i)=>i);
const inc=(M,k,v)=>M.set(k,(M.get(k)??0)+v);
const pcs=x=>{let z=0;for(;x;x&=x-1)z++;return z};
const F=[1];for(let i=1;i<=9;i++)F.push(F[i-1]*i);
const R=I(10).map(m=>{
 if(m<=1)return 1;
 const P=new Set;
 for(let b=0;b<1<<(m-1);b++){
  let runs=[],p=0;
  for(let i=0;i<m;i++){if(b>>i&1)p++;else if(p){runs.push(p);p=0;}}
  P.add(runs.sort((a,b)=>a-b).join(','));
 }return P.size;
});
function arity(k,m){
 const z=Math.min(k,m),G=Math.floor((z+2)**2/4);
 return Math.max(z+1,G,R[m]);
}
const A=I(10).slice(1).map(m=>arity(9,m));
if(A.join()!=='2,4,6,9,12,16,20,25,30'||R.slice(2).join()!=='2,3,5,7,11,15,22,30')throw Error('wrong mode upper');
const Ucache=new Map();
function U(k,p,d){
 if(d===0)return 1;
 const key=(k<<14)|(p<<4)|d;
 if(Ucache.has(key))return Ucache.get(key);
 let v=1;
 for(let m=1;m<=9;m++){
  const bit=1<<m, f=p&bit?2:1;
  if(f<=d)v=Math.max(v,arity(k,m)*U(k,p|bit,d-f));
 }
 Ucache.set(key,v);return v;
}
const frac=(n,d=1n)=>{if(d<0n){n=-n;d=-d;}return [n,d];};
const fsub=(a,b)=>frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const fadd=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mult=(a,n)=>frac(a[0]*BigInt(n),a[1]);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const zero=[0n,1n];
function pareto(A){
 let m=new Map;for(const [v,u] of A)m.set(u,Math.max(m.get(u)??0,v));
 let z=-1,out=[];
 for(const [u,v] of [...m].sort((a,b)=>b[0]-a[0]))if(v>z){out.push([v,u]);z=v;}
 return out;
}
function dual(V){
 const lines=V.map(({n,L})=>[n,pareto(L).map(([v,u])=>[BigInt(v),BigInt(u)])]);
 const crossings=[zero];
 for(const [,rows] of lines){
  for(const [v,u] of rows)crossings.push([v*u,1n]); // each clip line crosses the zero floor
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
   const [a,u]=rows[i],[b,v]=rows[j], f=frac((a-b)*u*v,v-u);
   if(f[0]>=0n)crossings.push(f);
  }
 }
 let best,bestZ,bestP;
 for(const z of crossings){
  let x=z, prices=[];
  for(const [n,rows] of lines){
   let p=zero;
   for(const [v,u] of rows){
    const t=fsub([v,1n],[z[0],z[1]*u]);if(cmp(t,p)>0n)p=t;
   }
   prices.push(p);
   x=fadd(x,mult(p,n));
  }
  if(best===undefined||cmp(x,best)<0n){best=x;bestZ=z;bestP=prices;}
 }
 return {bound:Number(best[0]/best[1]),majorant:bestZ.map(String),prices:bestP.map(p=>p.map(String))};
}

const DIG='0123456789', facts=[1];for(let i=1;i<=9;i++)facts.push(i*facts[i-1]);
function perms(s,remaining,k,fn){
 if(s.length===k){fn(s);return;}
 for(let i=0;i<remaining.length;i++)perms(s+remaining[i],remaining.slice(0,i)+remaining.slice(i+1),k,fn);
}
function lcs(q,t){
 const a=[...q].map(x=>t.indexOf(x)).filter(x=>x>=0);
 const z=a.map(()=>1);let top=0;
 for(let i=0;i<a.length;i++){for(let j=0;j<i;j++)if(a[j]<a[i])z[i]=Math.max(z[i],z[j]+1);top=Math.max(top,z[i]);}
 return top;
}
function y(q,t){return [...q].reduce((z,x)=>z+Number(t.includes(x)),0);}
const F0=facts,[P0,P1,P2,P3,P4,P5]=[0,1,2,3,4,5].map(k=>{const P=[];perms('',DIG.slice(0,k),k,w=>P.push(w));return P;});
const PP=[P0,P1,P2,P3,P4,P5];
const realSupports=(()=>{let out=[];for(let mask=0;mask<1024;mask++){
 const s=[...DIG].filter((x,j)=>mask>>j&1).join(''),k=s.length;if(k<10&&!s.includes(String(k)))out.push({mask,s,k,n:F[k]});
}return out;})();
const HC=new Map();
function hist(q,s){
 const p=[...s],code=[...q].filter(x=>s.includes(x)).map(x=>p.indexOf(x)).join('');
 const a=[], key=[...code].map(x=>{if(!a.includes(x))a.push(x);return a.indexOf(x);}).join('');
 if(HC.has(key))return HC.get(key);
 const n=Array(s.length+1).fill(0);
 for(const t of PP[s.length])n[lcs(key,t)]++;
 HC.set(key,n);return n;
}
function palette(t){
 const b=DIG.slice(0,t), subs=I(1<<t).map(mask=>[...b].filter((x,j)=>mask>>j&1).join('')),
 count=I(10).map(()=>0), ok=I(10).map(()=>0), complete=I(10).map(()=>0), first=[], valid=[];
 function walk(q,used){
   if(used===t){
     count[q.length]++;
     const H=subs.map(s=>hist(q,s));
     if(H.at(-1)[t]===F[t])complete[q.length]++;
     const pass=H.every((a,j)=>a.every((n,ell)=>!n||ell>=subs[j].length-1));
     if(pass!==H.at(-1).every((n,ell)=>!n||ell>=t-1))throw Error('full-order deletion reduction');
     if(pass){ok[q.length]++; if(q.length===7&&t===4)first.push(q);valid.push({q,H});}
   }
   if(q.length===9)return;
   for(let j=0;j<Math.min(t,used+1);j++)walk(q+String(j),Math.max(used,j+1));
 }
 walk('',0);return {t,count,ok,complete,first,valid};
}
const wallets=new Map();
function limit(k,n,b,p){
  const key=[k,n,b,p].join('/');if(wallets.has(key))return wallets.get(key);
  const a=dual([{n,L:I(b).map(d=>[(b-d)*F[9-k],U(k,p,d)])}]).bound;
  wallets.set(key,a);return a;
}
function cap(t,valid,r){
  const B=[...DIG].filter(x=>![1,r,r+1].includes(+x)).slice(0,t).join(''),
  q0=B+'11'+String(r).repeat(2), S=realSupports.filter(x=>y('023456789',x.s)===r), A=new Map();
  for(const x of S){const u=y(q0,x.s);if(!A.has(u))A.set(u,[]);const m=[...B].reduce((m,v,j)=>m|(+x.s.includes(v)<<j),0);A.get(u).push({...x,b:pcs(m),m,h:Number(x.s.includes('1'))+Number(x.s.includes(String(r)))});}
  const p0=(1<<9)|(1<<q0.length), b0=8-Number(q0.length===9), out={};
  for(const [u,S] of A){
    let best=-1;
    if(S.every(x=>x.b===S[0].b&&x.h===S[0].h)){if(!S.every(x=>x.k===S[0].k))throw Error('skip uses hidden length');best=limit(S[0].k,S.reduce((n,x)=>n+x.n,0),b0,p0);}
    const envelope=new Set();
    for(const {q,H} of valid){
      const m=q.length,p=p0|1<<m,bal=b0-1-Number(!!(p0&(1<<m))),L=new Map(), types=new Map();
      for(const x of S)H[x.m].forEach((n,ell)=>{if(n){inc(L,[x.k,ell].join(':'),n*x.n/F[x.b]);const label=[x.b,x.h,x.k].join(':');if(types.has(ell)&&types.get(ell)!==label)throw Error('second reply leaves a different type');types.set(ell,label);}});
      const key=m+';'+[...L].sort().map(x=>x.join('=')).join(',');if(envelope.has(key))continue;envelope.add(key);
      const total=[...L].reduce((s,[z,n])=>s+limit(+z.split(':')[0],n,bal,p),0);
      if(total>best)best=total;
    }
    out[u]=best;
  }
  return {r,t,out,total:Object.values(out).reduce((a,b)=>a+b,0)};
}
const palettes=[],caps=[];
for(let t of [2,3,4,5]){const {valid,...p}=palette(t);palettes.push(p);if(valid.length)for(let r of [5,6,7])caps.push(cap(t,valid,r));}
if(palettes.map(p=>p.ok.findIndex(Boolean)).join()!=='2,4,7,-1')throw Error('min width');
if(palettes[2].first.join()!=='0120310,0123120,0123210')throw Error('width7 profiles');
if(palettes[2].complete.some(Boolean)||palettes[1].complete.findIndex(Boolean)!==7)throw Error('omitted-name minimum');
if(caps.map(x=>x.total).join()!=='1803243,1624114,1419102,1750968,1569902,1387080,1611115,1475384,1357344')throw Error('wrong literal palette caps');

const m3=[];
for(const [r,root,c] of [[5,'02345789','6'],[6,'02345689','7']]){
 const S=realSupports.filter(x=>y(root,x.s)===r),q='023111'+c.repeat(3), H=new Map(), B='023', data={};
 for(const x of S){
  const u=y(q,x.s), b=y(B,x.s), h=[x.s.includes('1'),x.s.includes(c)].map(Number), z=[x.k,b,...h].join(':');
  if(h[1]>h[0]||x.k!==r+h[0]+h[1]||u!==b+3*h.reduce((a,b)=>a+b,0))throw Error('real mod3 support');
  const q2=hist(B,[...x.s].filter(d=>B.includes(d)).join(''));
  for(let ell=0;ell<q2.length;ell++)if(q2[ell]){
    const label=u+':'+ell;if(H.has(label)&&H.get(label)!==z)throw Error('literal mod3 collision');H.set(label,z);
  }
  const bucket=data[b]??=[0,0];bucket[0]+=x.n;bucket[1]+=x.n*F[9-x.k];
 }
 m3.push({r,root,q,data,n:S.reduce((n,x)=>n+x.n,0),mass:Object.values(data).reduce((n,x)=>n+x[1],0),labels:H.size});
}
if(m3.map(o=>[o.n,o.mass,o.data[2][1]+o.data[3][1]].join()).join(';')!=='148680,514080,406080;428400,594720,564480'||m3[1].data[3][1]!==279360)throw Error('wrong independent mod3 fixture');

const compact=[];
for(const r of [5,6,7]){
 const names=['1',String(r),'0','2'];
 const V=[...new Set(realSupports.filter(x=>y('023456789',x.s)===r).map(x=>names.map(d=>+x.s.includes(d)).join('')))];
 function at(w){
  let q=[];
  function go(C,s){
   if(C.length===3){
    const c=C.concat(s);if(new Set(V.map(v=>c.reduce((x,k,i)=>x+k*Number(v[i]),0))).size===V.length)q.push(c);return;
   }
   for(let d=0;d<=s;d++)go(C.concat(d),s-d);
  }
  go([],w);return q;
 }
 let by=[];for(let w=0;w<=11;w++){const a=at(w);if(a.length){by=[w,a.length,a[0]];break;}}
 compact.push({r,V,by});
}
if(compact.map(o=>o.by[0]).join()!=='11,10,7')throw Error('wrong compact Y minima');
console.log(JSON.stringify({palettes,caps,m3,compact}));
