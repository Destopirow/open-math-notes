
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
 let n=N[k],stop=d<9?B(W[k]*(9-d))*D-B(p)*D/B(cap(-1,1<<m,d)):0n;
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
 let now=(10n*B(W[0])-N0.reduce((s,n,k)=>s+B(n*W[k]),0n))*D, best=now, rows=[];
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
 const pr=Lprice[m],rest=pr.reduce((a,b)=>a+BigInt(b)*D,0n),V=new Map;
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
  let [z,A]=solve(0,end),v=z+rest-(GAIN[r]??0n);if(v>=21652000000000n){let zBest=-1n, ABest=null;for(let mask=1;mask<1024;mask++)if(pop(mask)===r){let ds=Array.from({length:10},(_,i)=>i).filter(i=>mask>>i&1),base=10===X[0].length?X[0].reduce((s,x)=>s+x,0n):0n,T=new Map;function state(S){let i=pop(S);if(i===r)return [0n,[]];if(T.has(S))return T.get(S);let q=-(10n**18n),w0;for(let j=0;j<r;j++)if(!(S>>j&1)){let [v,a]=state(S|1<<j),z=v+X[j+1][ds[i]]-X[0][ds[i]];if(z>q){q=z;w0=[j+1,...a];}}let x=[q,w0];T.set(S,x);return x;}let [s0,B0]=state(0),j=base+s0+rest-SAVE[mask];if(j>zBest){zBest=j;ABest=Array(10).fill(0);ds.forEach((d,i)=>ABest[d]=B0[i]);}}if(zBest>v)throw Error('subset');v=zBest;A=ABest;EXACT.push([q,r,String(v)]);}if(v>best){
   const word=FQ.map(x=>A.indexOf(x+1)).join('');
   best=v;w={pattern:q,word,byDigit:A,hist:A.map((j,k)=>histL(E[j])[k]),subpoints:String(v)};
  }
  group.push([q,Number(v/D)]);
 });
 return {m,profiles,bound:Number(best/D),w};
}

const saves=[],mins=Array(8).fill(null),pr=Lprice[7],rest=BigInt(pr.reduce((x,y)=>x+y,0))*D;
function rCount(a,K){let n=0;function choose(cost,lo){n++;for(let j=lo;j<K&&cost+j+1<=a;j++)choose(cost+j+1,j)}choose(0,1);return n;}
for(let S=1;S<1024;S++){let h=pop(S);if(h>7)continue;let ns=Array.from({length:10},(_,k)=>ch(9-h+((S>>k)&1),k)*F[k]);let K=ns.findLastIndex(n=>n>0),p=375000,old=BigInt(p)*D+ns.reduce((x,n,k)=>x+valueRec(k,7,p,n),0n);
let best=(10n*BigInt(W[0])-ns.reduce((x,n,k)=>x+BigInt(n*W[k]),0n))*D;
for(let a=1;a<=9;a++){let maxG=2;for(let cut=1;cut<a;cut++){let t=Math.min(a,K);maxG=Math.max(maxG,(1+Math.min(t,cut))*(1+Math.max(0,t-cut)));}
let fan=Math.max(a+1,maxG,rCount(a,K)),f=BigInt(Gl[a]);let v=(BigInt(p)*D*BigInt(fan)+f-1n)/f+ns.reduce((x,n,k)=>x+fixed(k,7,p,n,a),0n);if(v>best)best=v;}
let save=old>best?old-best:0n;if(save!==refine(S,7))throw Error('save '+S+' got '+save+' expected '+refine(S,7));saves[S]=save;if(mins[h]===null||save<mins[h])mins[h]=save;
}
let count=0,live=[],arg,hi=-1n,oldhi=-1n;
function pattern(xs,r){if(xs.length<7){for(let j=0;j<=r;j++)pattern([...xs,j],Math.max(r,j+1));return;}
 count++;let H=[histL(xs.join('')),...Array.from({length:r},(_,j)=>histL(canon(xs.filter(x=>x!==j))))];
 let A=H.map(h=>h.map((row,k)=>row.reduce((x,n,l)=>x+valueRec(k,7,pr[l],n),0n)));
 let best=[0n];for(let k=0;k<10;k++){let next=Array(1<<r);function add(S,y){if(next[S]===undefined||y>next[S])next[S]=y;}for(let S=0;S<(1<<r);S++){if(best[S]===undefined)continue;add(S,best[S]+A[0][k]);for(let j=0;j<r;j++)if(!(S>>j&1))add(S|1<<j,best[S]+A[j+1][k]);}best=next;}
 let upper=best[(1<<r)-1]+rest-mins[r];if(upper>oldhi)oldhi=upper;
 if(upper>=21652000000000n){let worst=-1n;
 function inject(j,S,z){if(j===r){let v=z-saves[S];if(v>worst)worst=v;return;}for(let d=0;d<10;d++)if(!(S>>d&1))inject(j+1,S|1<<d,z+A[j+1][d]-A[0][d]);}
 inject(0,0,rest+A[0].reduce((x,y)=>x+y,0n));live.push([xs.join(''),String(upper),String(worst)]);upper=worst;
 }if(upper>hi){hi=upper;arg=xs.join('');}
}
pattern([0],1);console.log({count,live,arg,hi:String(hi),oldhi:String(oldhi)});
