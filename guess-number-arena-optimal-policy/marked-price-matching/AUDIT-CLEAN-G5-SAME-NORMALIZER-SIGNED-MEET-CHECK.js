
const assert=require("node:assert/strict"),fs=require("node:fs"),crypto=require("node:crypto");
const expected=["32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf","8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4","e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd"];
assert.equal(process.argv.length,5,"pass only the three pinned public team skyline JSONs");
const sky=process.argv.slice(2).flatMap((f,i)=>{const a=fs.readFileSync(f);assert.equal(crypto.createHash("sha256").update(a).digest("hex"),expected[i]);return JSON.parse(a)});
const out=(function(sky){
'use strict';
// Self-contained root-census certificate; Node >=18, does not read any external files.
const F=[1];for(let z=1;z<=10;z++)F[z]=z*F[z-1];
const N=F.slice(0,10).map((_,k)=>F[9]/F[9-k]);
const W=F.slice(0,10).reverse();
const D=1000000n,B=BigInt;
function ch(n,k){return k>n||k<0?0:F[n]/F[k]/F[n-k]}
function* parts(x,lo=1,n=10){if(!x){yield [];return;}if(n)for(let a=lo;a<=x;a++)for(let p of parts(x-a,a,n-1))yield [a,...p];}
const U=Array.from({length:10},()=>Array(10)),Gl=Array(10);
const rs=Array.from({length:10},()=>Array(10));
for(let m=1;m<=9;m++){
  const y=Array(10).fill(1);
  for(let f=0;f<=m;f++)for(let p of parts(f,1,9)){
    const pol=Array.from({length:10},()=>new Set);pol[0].add(0);
    for(let v of [...p,...Array(9-p.length).fill(0)])for(let k=9;k>0;k--)for(let n of pol[k-1])pol[k].add(n+v);
    for(let k=0;k<10;k++)y[k]=Math.max(y[k],pol[k].size);
  }
  for(let k=0;k<10;k++){
    const profiles=new Map;
    for(let bits=0;bits<2**(m-1);bits++){
      let p=bits.toString(2).split(/0+/).filter(Boolean).map(x=>x.length).sort();
      if(p.every(x=>x<k))profiles.set(p.join(','),Math.max(0,...p));
    }
    const g=m===1?Math.min(k,1)+1:Math.max(...Array.from({length:m-1},(_,i)=>(Math.min(k,i+1)+1)*(1+Math.max(0,Math.min(m,k)-i-1))));
    rs[k][m]=[...profiles.values()];U[k][m]=Math.max(y[k],g,1+Math.min(k,m),profiles.size);
  }
  Gl[m]=Math.max(m+1,U[9][m]);
}
const caps=new Map;
function cap(k,S,b){
  const key=(k+1)*16384+16*S+b;if(caps.has(key))return caps.get(key);
  let u=1;for(let m=1;m<=9;m++){let c=1+(S>>m&1);if(c<=b)u=Math.max(u,(k<0?Gl[m]:U[k][m])*cap(k,S|(1<<m),b-c));}
  caps.set(key,u);return u;
}
const hm=new Map;
function hull(k,m,p,A){
  const key=[k,m,p,A].join(',');if(hm.has(key))return hm.get(key);
  const a=[[0,0n]];
  for(let d=0;d<=8;d++){
    const x=cap(k,1<<m,d),y=B(x)*(B(W[k]*(9-d))*D-B(p)*D/(B(A)*B(cap(-1,1<<m,d))));
    if(x===a.at(-1)[0]){if(y<=a.at(-1)[1])continue;a.pop();}
    while(a.length>=2){let [u,v]=a.at(-2),[w,z]=a.at(-1);if((z-v)*B(x-w)>(y-z)*B(w-u))break;a.pop();}
    a.push([x,y]);
  }
  hm.set(key,a);return a;
}
function value(k,m,p,n,A=1){
  if(!n)return 0n;const a=hull(k,m,p,A);let v=0n;
  for(let i=1;i<a.length;i++){let [u,x]=a[i-1],[w,y]=a[i];if(y<=x||n<=u)break;const l=B(Math.min(w,n)-u),b=B(w-u);v+=((y-x)*l+b-1n)/b;}
  return v;
}
function yprof(k,m,p,pr){
 const e=Array.from({length:k+1},()=>Array(m+1).fill(0));e[0][0]=1;
 for(let v of p)for(let i=k;i>=1;i--)for(let j=m;j>=v;j--)e[i][j]+=e[i-1][j-v];
 return e[k].reduce((z,x,j)=>z+value(k,m,pr[j],x*F[k]),0n);
}
function Y(m,pr){
 let hi=0n;
 for(let p0 of parts(m,1,10)){
   const p=[...p0,...Array(10-p0.length).fill(0)],y=N.map((_,k)=>p.map((_,i)=>yprof(k,m,p.filter((_,t)=>t!==i),pr)));
   const a=Array(1024).fill(-1n);a[0]=0n;
   for(let S=0;S<1023;S++){let k=S.toString(2).replaceAll('0','').length;for(let i=0;i<10;i++)if(!(S>>i&1)){let t=S|1<<i,z=a[S]+y[k][i];if(z>a[t])a[t]=z;}}
   if(a[1023]>hi)hi=a[1023];
 }
 return pr.reduce((a,b)=>a+b,0)+Number(hi/D);
}
function G(m,a,pr){
 let score=0n;
 for(let k=0;k<10;k++){
   let x=Math.min(k,a),y=Math.max(0,Math.min(k,m)-a),hi=0n;
   const pairs=[];for(let u=0;u<=x;u++)for(let v=0;v<=y;v++)if(u+v)pairs.push([u,v]);
   function run(p){
     const e=Array.from({length:x+1},()=>Array(y+1).fill(0));e[0][0]=1;
     for(let [u,v] of p)for(let i=x;i>=0;i--)for(let j=y;j>=0;j--)e[i][j]+=(i?u*e[i-1][j]:0)+(j?v*e[i][j-1]:0);
     let z=0n,tot=0;
     for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){
       let H=0;
       for(let u=i;u<=x;u++)for(let v=j;v<=y;v++)H+=(-1)**(u+v-i-j)*ch(u,i)*ch(v,j)*e[u][v]*(F[9-u-v]/F[9-k]);
       if(H<0||!Number.isInteger(H))throw Error('bad Mobius count');tot+=H;
       z+=value(k,m,pr[i*(m-a+1)+j],H);
     }
     if(tot!==N[k])throw Error('bad census');if(z>hi)hi=z;
   }
   function rec(u,v,i,p){run(p);if(p.length===9)return;for(let t=i;t<pairs.length;t++){let [h,l]=pairs[t];if(h<=u&&l<=v)rec(u-h,v-l,t,[...p,pairs[t]]);}}
   rec(x,y,0,[]);score+=hi;
 }
 return pr.reduce((a,b)=>a+b,0)+Number(score/D);
}
const Lprice=[[],[500000,500000],[400000,400000,265000],[375000,375000,375000,30000],[375000,300000,300000,260000,15000],[375000,300000,300000,300000,30000,0],[375000,300000,300000,300000,205000,15000,0],[375000,300000,300000,300000,300000,25000,0,0],[375000,250000,250000,250000,250000,130000,10000,0,0],[375000,100000,100000,100000,100000,100000,10000,0,0,0]];
function tailGreedy(k,m,labels,pr,limits, A=1){
  let segments=[];
  for(let label of labels){let a=hull(k,m,pr[label],A);
    for(let i=1;i<a.length;i++){let [u,v]=a[i-1],[w,z]=a[i];if(z<=v)break;segments.push([label,w-u,z-v]);}
  }
  segments.sort((a,b)=>{let c=b[2]*B(a[1])-a[2]*B(b[1]);return c>0n?1:c<0n?-1:0;});
  let s=0n;for(let [r,c,w] of segments){let d=Math.min(c,...limits.slice(0,r+1));for(let j=0;j<=r;j++)limits[j]-=d;const x=B(d)*w,b=B(c);s+=(x+b-1n)/b;}return s;
}
function L(m){const pr=Lprice[m],labels=pr.map((_,i)=>i);
 return pr.reduce((a,b)=>a+b,0)+Number(N.reduce((s,n,k)=>s+tailGreedy(k,m,labels.slice(0,Math.min(k,m)+1),pr,labels.map(j=>j<=Math.min(k,m)?Math.min(n,Number(B(n*ch(m,j)*ch(k,j))*B(F[9-j])/B(F[9]))):0)),0n)/D);}
function R(m,pr){
  const labels=rs[9][m];
  return labels.reduce((a,r)=>a+pr[r],0)+Number(N.reduce((s,n,k)=>{
     let lim=Array(m).fill(0);lim[0]=n;
     for(let r=1;r<m;r++){const w=r+1;lim[r]=Math.min(n,Number(B(n*(m-w+1)*Math.max(0,k-w+1))*B(F[9-w])/B(F[9])));}
     return s+tailGreedy(k,m,rs[k][m],pr,lim);
  },0n)/D);}

function makeEngine(sky) {
 const F=[1];for(let i=1;i<=10;i++)F.push(F.at(-1)*i);
 const N=F.slice(0,10).map((_,k)=>F[9]/F[9-k]),W=F.slice(0,10).reverse(),SCALE=1000000n;
 function* partitions(n,min=1){if(!n){yield [];return;}for(let j=min;j<=n;j++)for(let tail of partitions(n-j,j))yield [j,...tail];}
 function runs(b,a){const z=[];let l=0;for(let i=0;i<a-1;i++){if(b>>i&1)l++;else if(l){z.push(l);l=0;}}if(l)z.push(l);return z.sort((a,b)=>a-b);}
 const upper=Array(10).fill(0);
 for(let a=1;a<10;a++){const r=new Set;for(let b=0;b<1<<(a-1);b++)r.add(runs(b,a).join());let g=a===1?2:Math.max(...Array.from({length:a-1},(_,i)=>(i+2)*(a-i)));upper[a]=Math.max(a+1,g,r.size);}
 const CM=new Map;
 function kraft(mask,b){const key=mask*16+b;if(CM.has(key))return CM.get(key);let v=1;
  for(let a=1;a<10;a++){let bit=1<<(a-1),c=(mask&bit)?2:1;if(c<=b)v=Math.max(v,upper[a]*kraft(mask|bit,b-c));}CM.set(key,v);return v;}
 function ceil(a,b){return a<=0n?a/b:(a+b-1n)/b;}
 const as=BigInt,hulls=new Map;
 let hullCount=0;
 function chain(k,m,price,mask,d) {
  const key=[k,price?m:0,price,mask,d].join('/');if(hulls.has(key))return hulls.get(key);
  const n=N[k],penalty=as(price)*SCALE/as(kraft(1<<(m-1),d)),P=new Map([[0,0n]]);
  const fix=(x,y)=>{if(!P.has(x)||P.get(x)<y)P.set(x,y);};
  const stop=x=>{let v=as(W[k]*(10-d-x))*SCALE-penalty;return v<0n?0n:v;};
  fix(1,stop(1));fix(n,stop(n));
  if(d<8)for(let a=1;a<=9;a++){
   const bit=1<<(a-1),dd=d+((mask&bit)?2:1);if(dd>8)continue;
   const C=chain(k,m,price,mask|bit,dd);
   for(const H of sky[k][a-1]){
    let used=0,v=0n;
    for(let i=1;i<C.length;i++){
     let cur=0;for(let bin of H)cur+=bin<C[i][0]?bin:C[i][0];
     let z=ceil(C[i][1]-C[i-1][1],as(C[i][0]-C[i-1][0]));
     v+=z*as(cur-used);if(cur!==used)fix(cur,v);used=cur;if(used===n)break;
    }
    if(used!==n)throw Error('mass');
   }
  }
  const C=[];
  for(const p of [...P.entries()].sort((a,b)=>a[0]-b[0])){
   while(C.length>=2){const [x,v]=C.at(-2),[y,w]=C.at(-1);if((w-v)*as(p[0]-y)>(p[1]-w)*as(y-x))break;C.pop();}
   C.push(p);
  }
  hulls.set(key,C);hullCount++;return C;
 }
 function value(k,m,price,n){if(!n)return 0n;const c=chain(k,m,price,1<<(m-1),0);
  for(let i=1;i<c.length;i++) if(n<=c[i][0])return c[i-1][1]+ceil((c[i][1]-c[i-1][1])*as(n-c[i-1][0]),as(c[i][0]-c[i-1][0]));
  throw Error('bounds');
 }
 function table(mult,e,k,m){
  let j=0,A=Array.from({length:k+1},()=>Array(m+1).fill(0));A[0][0]=1;
  for(const x of mult){if(x===e&&j===0){j++;continue;}for(let i=k;i>=1;i--)for(let y=m;y>=x;y--)A[i][y]+=A[i-1][y-x];}
  return A[k].map(x=>x*F[k]);
 }
 function assignment(M) {
  let n=M.length;const vals=Array(1<<n).fill(null);vals[0]=0n;const pc=[0];for(let i=1;i<1<<n;i++)pc[i]=pc[i>>1]+(i&1);
  for(let mask=1;mask<1<<n;mask++){let row=M[pc[mask]-1];for(let i=0;i<n;i++)if(mask>>i&1){const total=vals[mask^(1<<i)]+row[i];if(vals[mask]===null||vals[mask]<total)vals[mask]=total;}}
  return vals.at(-1);
 }
 function root(m,base,manifest=null,optional=null){
   let best=-1n,win=null,count=0;
   const listing=manifest??[...partitions(m)].map(p=>({p,groups:[{A:[],P:base}]}));
   for(const {p,groups} of listing){
     const x=p.concat(Array(10-p.length).fill(0)),ns=N.map((_,k)=>new Map([...new Set(x)].map(e=>[e,table(x,e,k,m)])));
     for(const {A,P} of groups){count++;let remain=x.slice(),other=[...N.keys()],adjusted=0n;
      const weight=(k,e)=>ns[k].get(e).reduce((sum,n,r)=>{if(!n)return sum;let y=value(k,m,P[r],n);if(optional)y=optional({k,m,p:P[r],n,r,e,prof:p,y});return sum+y;},0n);
      if(A.length){for(let j=0;j<A.length;j++){let i=remain.indexOf(A[j]);if(i<0)throw Error('manifest');remain.splice(i,1);const k=[2,8,9][j];other=other.filter(k0=>k0!==k);adjusted+=weight(k,A[j]);}}
      const v=adjusted+assignment(other.map(k=>remain.map(e=>weight(k,e))))+as(P.reduce((a,b)=>a+b,0))*SCALE;
      if(v>best){best=v;win={p,A,P};}
     }
   }
   return {raw:Number(best/SCALE),exact:String(best),win,count,hullCount};
 }
 return {root,partitions,N,W,F,kraft,value};
}


const E=makeEngine(sky);
const shape=[];function part(q,t){if(q.length===5){shape.push(q);return;}
 if(q.length===0){part([0],1);return;}
 for(let j=0;j<t;j++)part(q.concat(j),t);part(q.concat(t),t+1);
}
part([],0);
const p=(i,j)=>i+j===0?450000:i+j<=2?100000:0;
const C=[1,2,3,4].map(cut=>{
let global=[-1n,-1n],words=[],d=[];
for(let q of shape){
 let r=1+Math.max(...q),total=0n;
 let lab=new Set;
 for(let bits=0;bits<32;bits++){let a=0,b=0,s=new Set,ok=true;for(let i=0;i<5;i++)if(bits>>i&1){if(s.has(q[i])){ok=false;break;}s.add(q[i]);if(i<cut)a++;else b++;}if(ok)lab.add(8*a+b);}
 for(let j of lab)total+=BigInt(p(j>>3,j&7))*D;
 let h=Array.from({length:10},(_,k)=>Array.from({length:r+1},(_,x)=>{
 let n=Math.min(5,k),y=Math.max(0,n-cut),nx=Math.min(cut,n);
 let exact=Array.from({length:nx+1},()=>Array(y+1).fill(0));
 let event=Array(1<<n).fill(0);
 for(let S=(1<<n)-1;S>=0;S--){let a=0,b=0,s=new Set,ok=true;for(let i=0;i<n;i++)if(S>>i&1){if(s.has(q[i])||q[i]===x-1){ok=false;break;}s.add(q[i]);if(i<cut)a++;else b++;}
  if(ok){event[S]=F[9-s.size]/F[9-k];for(let T=(S+1)|S;T<1<<n;T=(T+1)|S)event[S]-=event[T];if(event[S]<0)throw Error('sign');exact[a][b]+=event[S];}}
 if(exact.flat().reduce((s,z)=>s+z,0)!==N[k])throw Error('count');
 return exact;
 }));
 let V=h.map((a,k)=>a.map(b=>b.reduce((tot,row,i)=>row.reduce((tot,n,j)=>{let x=value(k,5,p(i,j),n),y=E.value(k,5,p(i,j),n);tot[0]+=x;tot[1]+=x<y?x:y;return tot;},tot),[0n,0n])));
 for(let mode=0;mode<2;mode++){let prev=[{v:0n,l:[]}];for(let k=0;k<10;k++){let next=Array(1<<r);function add(S,j){let v=prev[S].v+V[k][j][mode],M=S|(j?1<<(j-1):0);if(!next[M]||next[M].v<v)next[M]={v,l:prev[S].l.concat(j)};}
 for(let S=0;S<1<<r;S++){if(!prev[S])continue;add(S,0);for(let j=1;j<=r;j++)if(!(S>>(j-1)&1))add(S,j);}prev=next;}
 let a=prev[(1<<r)-1],u=a.v+total;if(u>global[mode]){global[mode]=u;words[mode]=q.map(i=>a.l.indexOf(i+1)).join('');d[mode]=a.l.map((j,k)=>h[k][j].flat());}}
}
return {cut,v:global.map(String),words,hist:d[1],count:shape.length};});
let norm=Array.from({length:9},(_,d)=>[cap(-1,32,d),E.kraft(16,d)]);
return {C,norm};
})(sky);
const H=[];let total=0;for(let k=0;k<10;k++){let a=Math.min(2,k),b=Math.max(0,Math.min(5,k)-2),q=[0,1,2,0,1],h=Array((a+1)*(b+1)).fill(0);
function f(p,used,l,r){if(p===k){h[l*(b+1)+r]++;total++;return;}for(let z=0;z<10;z++)if(!(used>>z&1))f(p+1,used|1<<z,l+ +(p<2&&q[p]===z),r+ +(p>=2&&q[p]===z));}
f(0,1<<k,0,0);H.push(h);}
assert.equal(total,986410);assert.deepEqual(H,out.C[1].hist);assert.deepEqual(out.C.map(x=>x.count),[52,52,52,52]);assert.deepEqual(out.C.map(x=>x.v),[["21591611878091","21159375539806"],["21641404473146","21299668708880"],["21630943842901","21270510613689"],["21551149973247","21099101171430"]]);assert(out.norm.every(([a,b])=>a===b));console.log(JSON.stringify(out));