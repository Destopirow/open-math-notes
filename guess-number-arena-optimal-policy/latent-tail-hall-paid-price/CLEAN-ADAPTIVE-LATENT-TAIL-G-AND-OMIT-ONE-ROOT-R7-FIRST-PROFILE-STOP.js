
'use strict';
const A=[0,2,4,6,9,12,16,20,25,30],F=[1],Memo=new Map;
for(let k=1;k<=9;k++)F.push(F[k-1]*k);
function U(d,p){const key=d+':'+p;if(Memo.has(key))return Memo.get(key);let z=1;for(let m=1;m<=9;m++){const c=1+(p>>m&1);if(c<=d) z=Math.max(z,A[m]*U(d-c,p|1<<m));}Memo.set(key,z);return z;}
function bin(n,r){return n<r||r<0?0:F[n]/F[r]/F[n-r];}
let countk=[0,0,0,0,0,0,0,0,0,0];
const r=7;
for(let S=0;S<1024;S++){let k=S.toString(2).replaceAll('0','').length;if(k===10||S>>k&1||k-(S>>1&1)!==r)continue;countk[k]++}
const K=[r,r+1],WK=K.map(k=>F[9-k]),NK=K.map(k=>F[k]*countk[k]);
function allPrices(b,p){
 let R=[],Den=16;
 for(let i=0;i<=b*Den*WK[0];i+=4)for(let j=0;j<=b*Den*WK[1];j+=4){
  const pp=[i,j],z=Math.max(...Array.from({length:b},(_,d)=>U(d,p)*Math.max(0,...WK.map((w,k)=>(b-d)*w*Den-pp[k])))),price=pp.reduce((s,x,k)=>s+x*NK[k],0),end=WK.map((w,k)=>Math.max(0,b*w*Den-pp[k]));
  if(price>=2290000*Den)continue;R.push({pp,z,price,end,Den});
 }
 return R;
}
function sig(m,mask){let S=0,a=1;for(let j=0;j<m-1;j++)if(mask>>j&1)for(let k=j;k<m-1&&(mask>>k&1);k++)S+=1<<(4*(k-j));return S;}
function rprofiles(m){
 const Sh=[];
 function f(q,n){if(q.length===m){let H=new Map,ed=[],jmap=[];
    for(let i=0;i<m-1;i++){let a=q[i],b=q[i+1],x=a*16+b;if(a===b){jmap.push(-1);continue;}let j=ed.indexOf(x);if(j<0){j=ed.length;ed.push(x);}jmap.push(j);}
    for(let B=0;B<1<<ed.length;B++){let nx=Array(n).fill(-1),pi=Array(n).fill(-1),V=0,ok=true;
     for(let i=0;i<ed.length;i++)if(B>>i&1){let e=ed[i],a=e>>4,b=e&15;if(nx[a]>=0||pi[b]>=0){ok=false;break;}nx[a]=b;pi[b]=a;V|=1<<a|1<<b;}
     if(!ok)continue;
     let j=0;for(let i=0;i<n;i++)if((V>>i&1)&&pi[i]<0)for(let s=i;s>=0;s=nx[s])j++;
     let v=V.toString(2).replaceAll('0','').length;if(j!==v)continue;
     let len=B.toString(2).replaceAll('0','').length,code=0;for(let i=0;i<jmap.length;i++)if(jmap[i]>=0&&(B>>jmap[i]&1))code|=1<<i;
     let z=sig(m,code);if(!H.has(z))H.set(z,[0,0]);let T=H.get(z);
     for(let a=0;a<2;a++)if(v<=K[a])T[a]+=F[K[a]-len]*countk[K[a]];
    }
    Sh.push([q.join(''),[...H.values()].map(T=>T.map((x,a)=>Math.min(x,NK[a])))]);
    return;
 } for(let d=0;d<=n;d++)f([...q,d],Math.max(n,d+1));}
 f([],0);return Sh;
}
function gprofiles(m){let Q=[];for(let c=1;c<m;c++){let T=[];
 for(let x=0;x<=c;x++)for(let y=0;y<=m-c;y++){let V=K.map((k,a)=>{let n=Math.min(k,m),l=Math.min(n,c);if(x>l||y>n-l)return 0;return Math.min(NK[a],countk[k]*bin(l,x)*bin(n-l,y)*F[k-x-y]);});if(V.some(Boolean))T.push(V);}
 Q.push([c,T]);}return Q;
}
let out=[];
for(let m=1;m<=9;m++){
 const b=9-(m===9?2:1),p=512|1<<m,prices=allPrices(b,p);
 function value(H,keep=0){let best=Infinity,proof=null;
   for(let {pp,z,price,end,Den} of prices){if(price>=best)continue;let v=price+keep*z;for(let [n0,n1] of H)v+=Math.min(z,n0*end[0]+n1*end[1]);if(v<best){best=v;proof=pp;}}
   return [Math.floor(best/16),proof];
 }
 const YL=value([],m+1),GP=gprofiles(m).map(([c,P])=>[c,...value(P)]).sort((a,b)=>b[1]-a[1]);
 const RP=rprofiles(m).map(([q,P])=>[q,...value(P)]).sort((a,b)=>b[1]-a[1]);
 out.push({m,YL,G:GP[0],R:RP[0],Rcount:RP.length});
}
console.log(JSON.stringify({r,K,WK,NK,out,cap:Math.max(...out.flatMap(o=>[o.YL[0],o.G?.[1]??0,o.R[1]]))}));
