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
  const stop=x=>{let v=as(W[k]*(10-d-x))*SCALE-penalty;if(d<=1){if(k<=1)v-=TAX*as(W[k]);if(k>=2&&k<=5)v+=REFUND*as(W[k]*(x-1));}return v<0n?0n:v;};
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
 return e[k].reduce((z,x,j)=>z+valueRec(k,m,pr[j],x*F[k]),0n);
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

const shapeMemo=new Map;
function shapes(k,a){
 let key=k+':'+a;if(shapeMemo.has(key))return shapeMemo.get(key);
 const n=N[k],ret=new Map;
 function push(A){let p=A.filter(x=>x>0).sort((a,b)=>a-b);ret.set(p.join(','),p);}
 for(let sum=0;sum<=a;sum++)for(let p0 of parts(sum,1,9)){
   let p=[...p0,...Array(9-p0.length).fill(0)],e=Array.from({length:k+1},()=>Array(a+1).fill(0));e[0][0]=1;
   for(let v of p)for(let i=k;i>=1;i--)for(let j=a;j>=v;j--)e[i][j]+=e[i-1][j-v];push(e[k].map(x=>x*F[k]));
 }
 for(let cut=1;cut<=Math.max(1,a-1);cut++){
  let x=Math.min(k,cut),y=Math.max(0,Math.min(k,a)-cut),pairs=[];
  for(let u=0;u<=x;u++)for(let v=0;v<=y;v++)if(u+v)pairs.push([u,v]);
  function run(p){const e=Array.from({length:x+1},()=>Array(y+1).fill(0));e[0][0]=1;
    for(let [u,v] of p)for(let i=x;i>=0;i--)for(let j=y;j>=0;j--)e[i][j]+=(i?u*e[i-1][j]:0)+(j?v*e[i][j-1]:0);
    let z=[];for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){let H=0;for(let u=i;u<=x;u++)for(let v=j;v<=y;v++)H+=(-1)**(u+v-i-j)*ch(u,i)*ch(v,j)*e[u][v]*(F[9-u-v]/F[9-k]);z.push(H);}push(z);}
  function rec(u,v,i,p){run(p);if(p.length===9)return;for(let t=i;t<pairs.length;t++){let [h,l]=pairs[t];if(h<=u&&l<=v)rec(u-h,v-l,t,[...p,pairs[t]]);}}rec(x,y,0,[]);
 }
 const lmax=Math.min(k,a), ts=[Array.from({length:lmax+1},(_,j)=>Math.min(n,Number(B(n*ch(a,j)*ch(k,j))*B(F[9-j])/B(F[9]))))];
 let R=[n];for(let j=1;j<a;j++)R.push(Math.min(n,Number(B(n*(a-j)*Math.max(0,k-j))*B(F[8-j])/B(F[9]))));
 R=R.map((x,j)=>Math.min(x,[[[1],[1,0],[1,0,0],[1,0,0,0],[1,0,0,0,0],[1,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0,0],[1,0,0,0,0,0,0,0,0]],[[9],[9,0],[9,0,0],[9,0,0,0],[9,0,0,0,0],[9,0,0,0,0,0],[9,0,0,0,0,0,0],[9,0,0,0,0,0,0,0],[9,0,0,0,0,0,0,0,0]],[[72],[72,1],[72,2,0],[72,3,0,0],[72,4,0,0,0],[72,5,0,0,0,0],[72,6,0,0,0,0,0],[72,7,0,0,0,0,0,0],[72,8,0,0,0,0,0,0,0]],[[504],[504,14],[504,28,1],[504,41,2,0],[504,54,3,0,0],[504,68,4,0,0,0],[504,81,5,0,0,0,0],[504,94,6,0,0,0,0,0],[504,107,7,0,0,0,0,0,0]],[[3024],[3024,126],[3024,252,12],[3024,366,24,1],[3024,480,36,2,0],[3024,599,47,3,0,0],[3024,706,59,4,0,0,0],[3024,816,70,5,0,0,0,0],[3024,920,82,6,0,0,0,0,0]],[[15120],[15120,840],[15120,1680,90],[15120,2430,180,10],[15120,3180,270,20,1],[15120,3910,350,30,2,0],[15120,4580,440,40,3,0,0],[15120,5251,520,49,4,0,0,0],[15120,5874,610,59,5,0,0,0,0]],[[60480],[60480,4200],[60480,8400,480],[60480,12120,960,60],[60480,15840,1440,120,8],[60480,19140,1860,180,16,1],[60480,22440,2340,240,24,2,0],[60480,25380,2760,292,32,3,0,0],[60480,28320,3240,352,40,4,0,0,0]],[[181440],[181440,15120],[181440,30240,1800],[181440,43560,3600,240],[181440,56880,5400,480,36],[181440,68400,6960,720,72,6],[181440,79920,8760,960,108,12,1],[181440,89640,10320,1164,144,18,2,0],[181440,99360,12120,1404,180,24,3,0,0]],[[362880],[362880,35280],[362880,70560,4320],[362880,101520,8640,600],[362880,132480,12960,1200,96],[362880,159120,16680,1800,192,18],[362880,185760,21000,2400,288,36,4],[362880,208080,24720,2904,384,54,8,1],[362880,230400,29040,3504,480,72,12,2,0]],[[362880],[362880,40320],[362880,80640,5040],[362880,115920,10080,720],[362880,151200,15120,1440,120],[362880,181440,19440,2160,240,24],[362880,211680,24480,2880,360,48,6],[362880,236880,28800,3480,480,72,12,2],[362880,262080,33840,4200,600,96,18,4,1]]][k][a-1][j]));
const tails=[[Array.from({length:lmax+1},(_,j)=>j),ts[0]],[rs[k][a],R]];
 const ans=[[...ret.values()],tails];shapeMemo.set(key,ans);return ans;
}

const desc=new Map;
function descriptors(k,a){
 let key=k+':'+a;if(desc.has(key))return desc.get(key);
 let [cols,tails]=shapes(k,a), A=Math.max(...cols.map(p=>p.length)),labels=Array.from({length:A},(_,i)=>i), lim=Array(A).fill(0);
 for(let p0 of cols){let p=[...Array(A-p0.length).fill(0),...p0],sum=0;for(let i=0;i<A;i++){sum+=p[i];lim[A-1-i]=Math.max(lim[A-1-i],sum);}}
 let ret=[[labels,lim],...tails];desc.set(key,ret);return ret;
}
// All arithmetic in exact integer subpoints; ceil each (nonnegative) slope before
// multiplying by an integer truncated piece length.
const HM=new Map;
let stats=[0,0];
function allHull(k,m,p,M,d){
 const key=[k,p,p?m:0,M,d].join(':');if(HM.has(key))return HM.get(key);
 let n=N[k],stop=d<9?B(W[k]*(9-d))*D-B(p)*D/B(cap(-1,1<<m,d))-(d<=1&&k<=1?B(W[k])*TAX:0n):0n;
 if(stop<0n)stop=0n;
 if(d>=8){let h=[[0,0n],[1,stop]];if(n>1)h.push([n,stop]);HM.set(key,h);return h;}
 // all action graph upper vertices; keep largest ordinate at each abscissa.
 const points=new Map([[0,0n],[1,stop],[n,stop]]);
 for(let a=1;a<=9;a++){
   let c=1+(M>>a&1);if(d+c>8)continue;
   const C=allHull(k,m,p,M|1<<a,d+c);
   let segments=[];for(let i=1;i<C.length;i++){let [u,x]=C[i-1],[v,y]=C[i];if(y<=x)break;let l=B(v-u);segments.push([v-u,(y-x+l-1n)/l]);}
   for(let [labs,lim0] of descriptors(k,a)){
     let lim=lim0.slice(),x=0,v=0n;
     for(let [width,slope] of segments){let count=0;for(let r of labs){let d=Math.min(width,...lim.slice(0,r+1));count+=d;for(let j=0;j<=r;j++)lim[j]-=d;}
       count=Math.min(count,n-x);if(!count)continue;x+=count;v+=B(count)*slope;if(v>(points.get(x)??-1n))points.set(x,v);if(x===n)break;
     }if(v>(points.get(n)??-1n))points.set(n,v);
   }
 }
 const h=[];for(let [x,v] of [...points.entries()].sort((a,b)=>a[0]-b[0])){
  while(h.length>=2){let [u,y]=h.at(-2),[w,z]=h.at(-1);if((z-y)*B(x-w)>(v-z)*B(w-u))break;h.pop();}h.push([x,v]);
 }
 stats[0]++;stats[1]=Math.max(stats[1],h.length);
 HM.set(key,h);return h;
}
function valueRec(k,m,p,n){
 if(!n)return 0n;const h=allHull(k,m,p,1<<m,0);
 for(let i=1;i<h.length;i++){let [u,v]=h[i-1],[w,z]=h[i];if(n<=w){let q=B(w-u);return v+((z-v)*B(n-u)+q-1n)/q;}}
 throw Error('bad census');
}

const FC=new Map;function fixed(k,m,p,n,a){
 if(!n)return 0n;let sk=[k,m,p,a].join(','),h=FC.get(sk);if(!h){let c=1+(m===a),C=allHull(k,m,p,(1<<m)|(1<<a),c),segments=[],points=new Map([[0,0n],[N[k],0n]]);
 for(let i=1;i<C.length;i++){let [u,x]=C[i-1],[v,y]=C[i];if(y<=x)break;let l=B(v-u);segments.push([v-u,(y-x+l-1n)/l]);}
 for(let [labs,lim0]of descriptors(k,a)){let lim=lim0.slice(),x=0,v=0n;
 for(let [width,slope] of segments){let count=0;for(let r of labs){let d=Math.min(width,...lim.slice(0,r+1));count+=d;for(let j=0;j<=r;j++)lim[j]-=d;}
  count=Math.min(count,N[k]-x);if(!count)continue;x+=count;v+=B(count)*slope;if(v>(points.get(x)??-1n))points.set(x,v);if(x===N[k])break;}
 if(v>(points.get(N[k])??-1n))points.set(N[k],v);}
 h=[];for(let [x,v] of [...points.entries()].sort((a,b)=>a[0]-b[0])){while(h.length>=2){let [u,y]=h.at(-2),[w,z]=h.at(-1);if((z-y)*B(x-w)>(v-z)*B(w-u))break;h.pop();}h.push([x,v]);}FC.set(sk,h);}
 for(let i=1;i<h.length;i++){let [u,v]=h[i-1],[w,z]=h[i];if(n<=w){let q=B(w-u);return v+((z-v)*B(n-u)+q-1n)/q;}}
 throw Error('interp');
}
const pop=m=>m.toString(2).replaceAll('0','').length;
function nz(M){const d=pop(M);return N.map((_,k)=>ch(9-d+(M>>k&1),k)*F[k]);}
function refine(M,m,raw=false){
 const p=Lprice[m][0],N0=nz(M), K=N0.findLastIndex(i=>i>0), OLD=N0.reduce((s,n,k)=>s+valueRec(k,m,p,n),B(p)*D);
 const Wtot=N0.reduce((s,n,k)=>s+n*W[k],0),Wmid=N0.reduce((s,n,k)=>s+(k>=2&&k<=5?n*W[k]:0),0);let now=0n;for(let k=0;k<=9;k++)if(N0[k]){let z=B(10*W[k]-Wtot)*D-(k<=1?B(W[k])*TAX:0n)+(4n*TAX/11n)*B(Wmid-(k>=2&&k<=5?W[k]:0));if(z>now)now=z;}let best=now,rows=[];
 for(let a=1;a<=9;a++){
  let g=a===1?Math.min(K,1)+1:Math.max(...Array.from({length:a-1},(_,i)=>(Math.min(K,i+1)+1)*(1+Math.max(0,Math.min(a,K)-i-1))));
  let fan=Math.max(g,a+1,Math.min(a,K)+1,rs[K][a].length),price=(B(p)*D*B(Math.min(fan,Gl[a]))+B(Gl[a])-1n)/B(Gl[a]);
  let v=N0.reduce((s,n,k)=>s+fixed(k,m,p,n,a),price);
  if(v>best)best=v;rows.push([a,fan,Gl[a],String(v)]);
 }return raw?{K,N0,old:String(OLD),now:String(now),best:String(best),gain:String(OLD-best),rows}:OLD>best?OLD-best:0n;
}
const letters=(v)=>v.split('').map(x=>+x);
const canon=a=>{
 const M=new Map;return a.map(x=>{if(!M.has(x))M.set(x,M.size);return M.get(x);}).join('');
};
function enumerateLiterals(m,visit){
 // Build set partitions by choosing the block of the least free position.
 const z=Array(m);function part(rem,j){
  if(!rem){visit(z.join(''),j);return;}
  const low=rem&-rem,tail=rem-low;
  for(let s=tail;;s=(s-1)&tail){
   for(let b=s|low;b;b&=b-1)z[31-Math.clz32(b&-b)]=j;
   part(tail^s,j+1);if(!s)break;
  }
 }
 part((1<<m)-1,0);
}
const LH=new Map, visibleLists=new Map;let examined=0;
function visits(r){
 if(visibleLists.has(r))return visibleLists.get(r);
 const hist=[],rank=Array(r).fill(-1);
 function gen(left,k){
  hist.push([k,rank.slice()]);
  for(let M=left;M;M&=M-1){const bit=M&-M,j=31-Math.clz32(bit);
   rank[j]=k;gen(left^bit,k+1);rank[j]=-1;
  }
 }
 gen((1<<r)-1,0);visibleLists.set(r,hist);return hist;
}
function histL(q){
 if(LH.has(q))return LH.get(q);
 const Q=letters(q),r=Q.length?1+Math.max(...Q):0;
 const level=Array.from({length:r+1},()=>Array(q.length+1).fill(0)),pile=[];
 for(const [s,P] of visits(r)){
  let k=0;for(const l of Q)if(P[l]>=0){let j=0;while(j<k&&pile[j]<P[l])j++;pile[j]=P[l];if(j===k)k++;}
  level[s][k]++;examined++;
 }
 const H=N.map((n,k)=>Array.from({length:q.length+1},(_,i)=>{
  let v=0;for(let s=0;s<=Math.min(k,r);s++)v+=level[s][i]*ch(9-r,k-s)*F[k]/F[s];
  if(!Number.isSafeInteger(v))throw Error('not exact mass');return v;
 }));
 if(H.some((row,k)=>row.reduce((a,b)=>a+b,0)!==N[k]))throw Error('bad L mass');
 LH.set(q,H);return H;
}
function allNewL(m){
 const pr=Lprice[m],rest=pr.reduce((a,b)=>a+BigInt(b)*D,0n)+TAX*645120n-(4n*TAX/11n)*30240n,V=new Map;
 function score(s){if(V.has(s))return V.get(s);
  const v=histL(s).map((H,k)=>H.reduce((x,n,j)=>x+valueRec(k,m,pr[j],n),0n));V.set(s,v);return v;
 }
 let best=-1n,w,mc=0,profiles=0;
 const group=[];
 enumerateLiterals(m,(q,r)=>{
  profiles++;
  const FQ=letters(q), E=[q];for(let j=0;j<r;j++)E.push(canon(FQ.filter(x=>x!==j)));
  const X=E.map(score), end=(1<<r)-1,cache=new Map;
  function solve(k,available){
   if(k===10){if(available)throw Error('unfinished injection in feasible path');return [0n,[]];}
   const key=(k<<r)|available;if(cache.has(key))return cache.get(key);
   let z=-1n,place;
   function improve(a,b,tail){if(a>z){z=a;place=[b,...tail];}}
   let s=0;for(let b=available;b;b&=b-1)s++;
   if(10-k>s){const [a,path]=solve(k+1,available);improve(a+X[0][k],0,path);}
   for(let b=available;b;b&=b-1){
    const t0=b&-b,j=32-Math.clz32(t0),[a,path]=solve(k+1,available^t0);
    improve(a+X[j][k],j,path);
   }
   const ans=[z,place];cache.set(key,ans);return ans;
  }
  const [z,A]=solve(0,end), v=z+rest-(GAIN[r]??0n);if(v>best){
   const word=FQ.map(x=>A.indexOf(x+1)).join('');
   best=v;w={pattern:q,word,byDigit:A,hist:A.map((j,k)=>histL(E[j])[k]),subpoints:String(v)};
  }
  group.push([q,Number(v/D)]);
 });
 return {m,profiles,bound:Number(best/D),w};
}

function setupRaw(src,m=8){
const from="u===9),M=(1<<9)",to=`u===${m}),M=(1<<${m})`;if(src.split(from).length!==2)throw Error("mask patch");
let {T,F}=new Function(src.replace(from,to).replace("module.exports=CUT;","return {T,F};"))();
let slots=T.map((_,i)=>i).filter(i=>!T.some((X,j)=>{if(i===j||X.b!==T[i].b)return false;let strict=false;for(let k=0;k<10;k++)for(let a of ["A","B","L"])for(let x=0;x<X[a][k].length;x++){let d=X[a][k][x]-T[i][a][k][x];if(d<0)return false;if(d>0)strict=true;}return strict||j<i;}));
let memo=new Map;function U(h){let key=h.join(),z=memo.get(key);if(z!==undefined)return z;let n=h.reduce((a,b)=>a+b);if(!n)return 0;
let W=h.reduce((a,x,i)=>a+x*F[9-i],0),best=Math.max(0,10*F[9-h.findIndex(x=>x)]-W);
for(let si of slots){let {A,B,L,b}=T[si],v=0,z0=0,N=0;for(let k=0;k<=7;k++){N+=h[k];let diff=F[9-k]-F[8-k],a=Infinity,t=Infinity;
for(let x=0;x<A[k].length;x++){a=Math.min(a,x*N+A[k][x]);t=Math.min(t,x*(N-(N===n?1:0))+B[k][x]);}v+=diff*a;z0+=diff*t;}
let ue=Infinity,ve=Infinity;for(let x=0;x<A[7].length;x++){ve=Math.min(ve,x*n+A[9][x]);ue=Math.min(ue,x*(n-1)+B[9][x]);}
let z1=0,v1=0;for(let t=0;t<=b;t++){let z=0,j=0;for(let k=0;k<=9;k++){let a=Math.min(h[k],Math.max(0,Math.min(n,L[k][t])-z)),c=Math.min(h[k],Math.max(0,Math.min(n-1,L[k][t])-j));z+=a;j+=c;v1+=a*F[9-k];if(t)z1+=c*F[9-k];}}
best=Math.max(best,Math.min(z0+ue,z1),Math.min(v+ve,v1)-W);}
memo.set(key,best);return best;}return {U,slots,memo,T,F};}

function shortTrial(m,pr,gate,style=0){
 const GAM=[0,5765760,6209280,6226560,6410880,6606720,6652800,6900480,6975360,6975360], cache=new Map();
 const normal=setupRaw(RAWSRC,m),CUTS={};
 function base(k,j,n){const p=pr[j],key=[k,p,n].join();if(!cache.has(key)){let a=valueRec(k,m,p,n),b=E.value(k,m,p,n);cache.set(key,Number(a<b?a:b));}return cache.get(key);}
 let old=-1,full=-1,peak=null,all=0,admit=0,observed=0,maxByRank={},oldByRank={},groups=[];
 enumerateLiterals(m,(q,r)=>{
  const L=letters(q),I=[q,...Array.from({length:r},(_,i)=>canon(L.filter(d=>d!==i)))],H=I.map(histL),cap=pr.slice(0,r+1).reduce((a,b)=>a+b,0)*1e6+60000*GAM[r],
   V=H.map(rows=>rows.map((row,k)=>row.slice(0,r+1).reduce((s,n,j)=>s+base(k,j,n),0))),A=[],DP=new Map();
  function suffix(k,mask){if(k===10)return mask?-Infinity:0;let key=(k<<r)|mask;if(DP.has(key))return DP.get(key);let s=mask.toString(2).replaceAll('0','').length,v=-Infinity;if(10-k>s)v=V[0][k]+suffix(k+1,mask);
   for(let b=mask;b;b&=b-1){let u=b&-b,j=32-Math.clz32(u);v=Math.max(v,V[j][k]+suffix(k+1,mask^u));}DP.set(key,v);return v;}
  const size=F[10]/F[10-r],og=cap+suffix(0,(1<<r)-1);
  all+=size;old=Math.max(old,og);oldByRank[r]=Math.max(oldByRank[r]??-1,og);
  let gcount=0,gmax=-1;
  function go(k,mask,v){
   if(cap+v+suffix(k,mask)<gate)return;
   if(k===10){admit++;gcount++;
    let h=Array.from({length:r+1},(_,j)=>A.map((i,k)=>H[i][k][j]??0)),
    row=h.map((hi,j)=>{
     const old=hi.reduce((sum,z,k)=>sum+base(k,j,z),0),
       mid=hi.slice(2,6).reduce((s,n,i)=>s+n*F[7-i],0);
     let raw=normal.U(hi)*1e6+240000*mid;
     return [old,raw,Math.min(old,raw),normal.U(hi)*1e6];
    });
    let alt=Math.min(cap+v,row.reduce((s,x,j)=>s+(j<=1?x[3]:Math.min(x[3],x[0]+pr[j]*1e6)),0));gmax=Math.max(gmax,alt);observed+=row.length;
    if(alt>full){full=alt;peak={q,A:A.slice(),old:cap+v,alt,row,cap};}return;
   }
   let s=mask.toString(2).replaceAll('0','').length;if(10-k>s){A[k]=0;go(k+1,mask,v+V[0][k]);}
   for(let b=mask;b;b&=b-1){let u=b&-b,j=32-Math.clz32(u);A[k]=j;go(k+1,mask^u,v+V[j][k]);}
  }
  if(og>=gate)go(0,(1<<r)-1,0);
  groups.push({q,r,size,og,gcount,gmax});maxByRank[r]=Math.max(maxByRank[r]??-1,gmax);
 });
 return {m,pr,gate,old,full,peak,all,admit,observed,maxByRank,oldByRank,groups,proved:full<gate};
}
const TAX=660000n,REFUND=240000n, RAWSRC=arguments[0], E=makeEngine(arguments[1]);return shortTrial;