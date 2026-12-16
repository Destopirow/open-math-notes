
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
const bounds=[];for(let m=4;m<=9;m++){let yp=m===4?[375000,220000,220000,230000,220000]:Array(m+1).fill(100000);yp[0]=375000;if(m===6)yp[5]=115000;bounds[m]=Y(m,yp);}
const prior=[21020472,21444199,21804703];const best=Math.max(22008612,21745702,21191303,...prior,...bounds.slice(4));if(best!==22028819)throw Error('check total');console.log(JSON.stringify({Ybounds:[...prior,...bounds.slice(4)],best,denominator:F[10],stats}));
