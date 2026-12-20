'use strict';
// Hosted Sol exact, standalone. No contestant/evaluator code, packages or data inputs.
// Node argument: all, compiler, weave, disjoint, oriented.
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
 return Math.max(k>=5?m+1:z+1,G,R[m]);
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
'use strict';
const D0='0123456789';
function orders(A,cb){A=[...A];const q=[];function go(u){if(q.length===A.length){cb(q.join(''));return;}for(let i=0;i<A.length;i++)if(!(u>>i&1)){q.push(A[i]);go(u|1<<i);q.pop();}}go(0);}
function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let j=1;j<=k;j++)a=a*(n+1-j)/j;return a;}
function directL(t,q){const a=[...q].map(x=>t.indexOf(x)).filter(x=>x>=0), L=a.map(()=>1);let top=0;
 for(let i=0;i<a.length;i++){for(let j=0;j<i;j++)if(a[i]>a[j])L[i]=Math.max(L[i],L[j]+1);top=Math.max(top,L[i]);}return top;}
function compL(t,q){let old=Array(t.length+1).fill(0);
 for(const x of q){const now=[0];for(let j=1;j<=t.length;j++)now[j]=x===t[j-1]?old[j-1]+1:Math.max(now[j-1],old[j]);old=now;}return old[t.length];}
function directR(t,q){const out=[];for(let m=2;m<=q.length;m++){let n=0;for(let j=0;j+m<=q.length;j++)n+=Number(t.includes(q.slice(j,j+m)));out.push(n);}return out.join(',');}
function active(S,q){return [...new Set(q)].filter(x=>S.includes(x));}
function mass(H){return [...H.values()].reduce((a,b)=>a+b,0);}
function bin(H,l,v,n){const key=l+':'+v;H.set(key,(H.get(key)??0)+n);}
function eq(A,B){return A.size===B.size&&[...A].every(([k,n])=>B.get(k)===n);}
const rawSupports=I(1<<10).map(i=>[...D0].filter((d,j)=>i>>j&1).join('')).filter(t=>t.length<=9&&!t.includes(String(t.length)));
const Y=(s,q)=>[...q].reduce((z,x)=>z+Number(s.includes(x)),0), root='023456789';
const real=r=>rawSupports.filter(s=>Y(s,root)===r);
const fct=(S,k)=>F[S.length]/F[k];
function LL(S,q,p){
 const A=active(S,q),B=active(S,p),J=A.filter(x=>B.includes(x)), fill=fct(S,A.length+B.length-J.length);
 const h=new Map(), bags=new Map();
 function split(t){let z='',a=[0];for(const x of t){if(J.includes(x)){z+=x;a.push(0);}else a[a.length-1]++;}return [z,a];}
 orders(A,t=>{const [z,a]=split(t), l=compL(t,q);if(!bags.has(z))bags.set(z,[]);bags.get(z).push([a,l]);});
 orders(B,t=>{const [z,b]=split(t), l=compL(t,p);for(const [a,r] of bags.get(z)){const n=a.reduce((n,x,i)=>n*choose(x+b[i],x),fill);bin(h,r,l,n);}});
 return h;
}
function LR(S,l,q){
 const arcs=[], at=[];
 for(let i=0;i<q.length-1;i++){
  const a=q[i],b=q[i+1], e=a+b;
  if(a===b||!S.includes(a)||!S.includes(b)){at.push(-1);continue;}
  if(!arcs.includes(e))arcs.push(e);at.push(arcs.indexOf(e));
 }
 const L=active(S,l),T=[];
 for(let mask=0;mask<1<<arcs.length;mask++){
  const row=Array(L.length+1).fill(0);T.push(row);
  let b=[...S], ok=true;
  // Joining contiguous endpoint blocks detects conflicts and cycles at the same time.
  for(let i=0;i<arcs.length;i++)if(mask>>i&1){
   const [u,v]=arcs[i],x=b.findIndex(s=>s.endsWith(u)),y=b.findIndex(s=>s.startsWith(v));
   if(x<0||y<0||x===y){ok=false;break;}const z=b[x]+b[y];b=b.filter((_,k)=>k!==x&&k!==y).concat(z);
  }
  if(!ok)continue;
  const m=b.map(w=>[...w].filter(x=>L.includes(x)).join('')).filter(Boolean);
  orders(D0.slice(0,m.length),v=>{const z=[...v].map(x=>m[+x]).join('');row[compL(z,l)]+=F[b.length]/F[m.length];});
 }
 const H=new Map(),full=T.length-1;
 for(let m=0;m<T.length;m++){
  const a=T[m].slice(),left=full^m;
  for(let x=left;x;x=(x-1)&left)for(let j=0;j<a.length;j++)a[j]+=(1-2*(pcs(x)%2))*T[x|m][j];
  const r=Array(q.length-1).fill(0);
  for(let i=0;i<at.length;i++)for(let j=i;j<at.length&&at[j]>=0&&(m>>at[j]&1);j++)r[j-i]++;
  for(let j=0;j<a.length;j++){if(a[j]<0)throw Error('negative exact Boolean inverse');if(a[j])bin(H,j,r.join(','),a[j]);}
 }
 return H;
}
function tests(){
 const cases=[['012345','0120','2345'],['0123456','02620','3478'],['123456','021015','55421319'],['0123','0123210','001231010'],['0124567','0161','3478'],['01234567','02620','34783478'],['01234567','01230','23261329'],['013456789','0130','146789'],['012456789','045490','14678698'],['0235678','02320','771027'],['012345678','1111190','22551001'],['01234567','01320','23126'],['012345678','0283020','04716472']];
 const out=[];
 for(const [S,q,v] of cases){
  const A=new Map(),B=new Map();orders(S,t=>{const l=directL(t,q);bin(A,l,directL(t,v),1);bin(B,l,directR(t,v),1);});
  const a=LL(S,q,v),b=LR(S,q,v);
  if(!eq(a,A)||!eq(b,B))throw Error('independent LL/LR mismatch '+[S,q,v]);
  out.push([S.length,a.size,b.size,mass(a)]);
 }
 const supports=[5,6,7].map(r=>{const a=real(r);for(let s of a)if(mass(LL(s,'02','3478'))!==F[s.length]||mass(LR(s,'02','3478'))!==F[s.length])throw Error('wrong true support order mass');return [r,a.length,a.reduce((z,s)=>z+F[s.length],0)];});
 if(supports.map(x=>x.join()).join(';')!=='5,112,47040;6,56,161280;7,16,362880')throw Error('support totals');
 return {cases:out,supports};
}

function weave(k){const a=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let p=2,t='';for(let d=0;d<k;d++)t+=d===i?'0':d===j?'1':String(p++);a.push(t);}return a;}
function glit(t,q,c){let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i]){if(i<c)a++;else b++;}return 10*a+b;}
function gHist(T,q,c){const a=Array(100).fill(0);for(let t of T)a[glit(t,q,c)]++;return a.filter(n=>n>0);}
function weaveChecks(){
 const aligned=[], narrow=[];
 for(let k=4;k<=9;k++){
  const T=weave(k),c=Math.floor(k/2),q=I(k).map(i=>String(i<c?i+2:i)).join(''), h=gHist(T,q,c);
  if(h.length!==Math.floor(k*k/4)+k-2||h.filter(x=>x===1).length!==Math.floor(k*k/4)+2)throw Error('constructive weave formula');
  for(const t of T){const i=t.indexOf('0'),j=t.indexOf('1');if(glit(t,q,c)!==10*Math.min(i,c)+k-Math.max(j+1,c))throw Error('aligned G response');}
  aligned.push({k,c,q,n:T.length,labels:h.length,singles:h.filter(x=>x===1).length});
 }
 // Enumerate actual live symbols or one absent symbol in each physical slot.
 // Dedupe nowhere; evaluate every literal full-width query on all true weaves.
 for(let k=4;k<=6;k++){
  const T=weave(k), n=T.length, z=I(k).map(i=>[...new Set(T.map(t=>t[i]))].concat('9'));
  const B=I(8).map(()=>0), H=new Uint8Array(100), C=new Uint8Array(9), first=Array(n).fill(0), cutStats=[];
  let maxL=0,maxS=0,number=0;
  for(let c=1;c<k;c++){
   let l=0,s=0,checked=0;
   function rec(i){
    if(i===k){checked++;number++;H.fill(0);C.fill(0);for(let x of first)H[x]++;
      let ll=0,ss=0;for(let h of H)if(h){ll++;if(h===1)ss++;if(h<=8)C[h]++;}
      if(ll>l)l=ll;if(ss>s)s=ss;
      let y=0,pts=0;for(let b=1;b<=8;b++){y+=C[b];pts+=y;if(pts>B[b-1])B[b-1]=pts;}
      return;
    }
    const v=i<c?10:1;
    for(let d of z[i]){
     for(let j=0;j<T.length;j++)if(T[j][i]===d)first[j]+=v;
     rec(i+1);
     for(let j=0;j<T.length;j++)if(T[j][i]===d)first[j]-=v;
    }
   }
   rec(0);cutStats.push([c,checked,l,s]);maxL=Math.max(maxL,l);maxS=Math.max(maxS,s);
  }
  if(maxL!==aligned[k-4].labels||maxS!==aligned[k-4].singles)throw Error('literal upper violated');
  narrow.push({k,number,cutStats,maxL,maxS,B});
 }
 if(narrow[1].B[3]!==35||narrow[2].B[3]!==50)throw Error('wrong b4 optimum');
 return {aligned,narrow};
}

const PA=new Map();
function pay(k,n,b,p){
 if(!n||b<=0)return 0;
 const key=[k,n,b,p].join('/');if(PA.has(key))return PA.get(key);
 const z=dual([{n,L:I(b).map(d=>[(b-d)*F[9-k],U(k,p,d)])}]).bound;PA.set(key,z);return z;
}
function profile(p){
 const P=I(10).map(i=>new Map());
 const stream=I(p+1).map(j=>{const out=[];orders(D0.slice(0,j),q=>out.push(q));return out;});
 function push(m,a){P[m].set(a.join(),a);}
 function g(q,d){
  if(q.length){
   const H=Array(d+1).fill(0);
   for(const t of stream[d])H[compL(t,q)]+=F[p]/F[d];
   const a=H.filter(Boolean).sort((a,b)=>a-b);
   for(let m=q.length;m<=9;m++)push(m,a);
  }
  if(q.length===9)return;
  for(let i=0;i<Math.min(p,d+1);i++)g(q+String(i),Math.max(d,i+1));
 }
 g('',0);for(let m=1;m<=9;m++)push(m,[F[p]]);
 return P.map(v=>[...v.values()]);
}
function disjoint(){
 const P=[null,...[1,2,3,4].map(profile)], out=[];
 for(let k=5;k<=8;k++){
  const widths=[];
  for(let t=1;t<=9;t++){
   const b0=8-Number(t===9), p0=(1<<9)|(1<<t);
   let max=-1,W=null;
   for(let a=1;a<=4;a++){
    const q=k-a;if(q<1||q>4)continue;const z=choose(k,a);
    for(let i=1;i<=9;i++){
     if(p0&(1<<i))continue;
     const p=p0|(1<<i), b=b0-2, cache=new Map();
     function opt(n){
      if(cache.has(n))return cache.get(n);
      let v=-1;
      for(let j=1;j<=9;j++)if(!(p&(1<<j)))for(let h of P[q][j]){
       if(h.reduce((n,x)=>n+x,0)!==F[q])throw Error('short L partition');
       const f=h.reduce((f,m)=>f+pay(k,m*n*z,b,p|(1<<j)),0);
       if(f>v)v=f;
      }
      cache.set(n,v);return v;
     }
     for(const a0 of P[a][i]){
      const f=a0.reduce((m,n)=>m+opt(n),0);
      if(f>max){max=f;W=[a,q,i,a0];}
     }
    }
   }
   widths.push([t,max,W]);
  }
  out.push({k,widths,bound:Math.max(...widths.map(x=>x[1]))});
 }
 const count=[5,6].map(r=>[r,...[r,r+1].map(k=>real(r).filter(x=>x.length===k).length)]),
 caps=count.map(([r,a,b])=>a*out[r-5].bound+b*out[r-4].bound);
 if(out.map(x=>x.bound).join()!=='13576,18204,36170,120497'||caps.join()!=='1779680,1522472')throw Error('disjoint upper mismatch '+JSON.stringify([out,caps]));
 return {profileCounts:P.slice(1).map(a=>a.map(x=>x.length).slice(1)),out,count,caps,combined:caps[0]+caps[1],gap:3479784-caps[0]-caps[1]};
}
function rg(q,u,v,a,b,kind){
 const xa=Number(q[u]===a), ay=Number(q[a]===v), xb=Number(q[u]===b), by=Number(q[b]===v);
 return kind===7?[xa+ay+xb+by,xa*ay+xb*by]:[2*(xa+ay)+xb,2*xa*ay];
}
function toes(t){
 const s=new Uint8Array(10).fill(255);for(let i=0;i<t.length-1;i++)s[+t[i]]=+t[i+1];return s;
}
function templ(x,y,a,b,w){return w===7?''+x+a+y+x+b+y+y:''+x+a+y+x+a+y+x+b;}
function orientationFixture(){
 const out=[];
 for(let S of ['02345','012346','0123457','0234567'])for(let [x,y,a,b] of [[0,2,1,7],[2,0,3,4]]){
  let seen=0;orders(S,t=>{if(t.indexOf(String(x))>t.indexOf(String(y)))return;seen++;const next=toes(t);
   for(let k of [7,8]){
    const v=rg(next,x,y,a,b,k), q=templ(x,y,a,b,k);
    if(v.concat(Array(k-3).fill(0)).join()!==directR(t,q))throw Error('physical R template mismatch');
   }
  });
  out.push([S,x,y,a,b,seen]);
 }
 return out;
}
function oriented(){
 const results=[];
 for(let r of [5,6]){
  const T=real(r), q0='0211'+r+r, u=new Map();
  for(let S of T){const j=Y(S,q0);if(!u.has(j))u.set(j,[]);u.get(j).push(S);}
  let mandatory=0,optional=0;const details=[];
  for(const [u0,S] of u){
   const A=S.map(s=>Y(s,'02')), doL=new Set(A).size>1||A[0]===2;
   for(const l of (doL?[0,1,2]:[-1])){
    const worlds=[],supported=[];
    let n=0,k0,bA;
    for(const s of S){
     const x=Y(s,'02'), k=s.length;
     let matches=!doL||x===2&&(l===1||l===2)||x<2&&x===l;
     if(!matches)continue;
     if(k0!==undefined&&(k0!==k||bA!==x))throw Error('actual L prefix has mixed type');
     k0=k;bA=x;n+=F[k]/(doL&&x===2?2:1);supported.push(s);
     if(doL&&x===2)orders(s,t=>{if(directL(t,'02')===l)worlds.push(toes(t));});
    }
    if(!n)continue;
    const mask=(1<<9)|(1<<6)|(doL?1<<2:0),bal=8-Number(doL),skip=pay(k0,n,bal,mask);
    let best=null,tryN=0;
    if(doL&&bA===2){
     if(worlds.length!==n)throw Error('wrong oriented cell n');
     const [x,y]=l===2?[0,2]:[2,0];
     for(let a=0;a<10;a++)for(let b=0;b<10;b++)if(a!==b&&![0,2].includes(a)&&![0,2].includes(b))for(const m of [7,8]){
      if(mask&(1<<m))throw Error('nonfresh R');
      const h=Array(64).fill(0);
      for(const q of worlds){
       const [p,z]=rg(q,x,y,a,b,m);h[10*p+z]++;
      }
      tryN++;
      const v=h.reduce((f,z)=>f+pay(k0,z,bal-1,mask|(1<<m)),0);
      if(best===null||v>best.v)best={v,q:templ(x,y,a,b,m),N:h.filter(Boolean).length};
     }
    }
    const a=best?.v??skip, b=Math.max(skip,a);mandatory+=a;optional+=b;
    details.push({u:u0,l,k:k0,bA,n,nSupport:supported.length,tryN,skip,best});
   }
  }
  if(details.reduce((s,x)=>s+x.n,0)!==(r===5?47040:161280))throw Error('missing actual prior');
  results.push({r,mandatory,optional,details});
 }
 if(results.map(x=>[x.mandatory,x.optional].join()).join(';')!=='1666521,1780811;1307384,1505098')throw Error('oriented upper mismatch '+JSON.stringify(results));
 return results;
}

function main(mode='all'){
 if(!['all','compiler','weave','disjoint','oriented'].includes(mode))throw Error('wrong mode');
 const z={}, run=k=>mode==='all'||mode===k;
 if(run('compiler'))z.compiler=tests();
 if(run('weave'))z.weave=weaveChecks();
 if(run('disjoint'))z.disjoint=disjoint();
 if(run('oriented')){z.orientationFixture=orientationFixture();z.oriented=oriented();}
 return z;
}
console.log(JSON.stringify(main(typeof process==='undefined'?undefined:process.argv[2])));
