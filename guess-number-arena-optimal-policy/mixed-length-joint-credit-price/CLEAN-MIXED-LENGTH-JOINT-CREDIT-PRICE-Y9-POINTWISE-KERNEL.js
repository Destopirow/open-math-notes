"use strict";
const R=Array.from({length:10},()=>Array(10).fill(1));let total=0;
function test(q){total++;let arcs=[],ix=new Map;
 for(let i=1;i<q.length;i++) if(q[i]!==q[i-1]) {let p=q[i-1]*10+q[i];if(!ix.has(p)){ix.set(p,arcs.length);arcs.push([q[i-1],q[i]]);}}
 let win=[];for(let n=2;n<=q.length;n++){win[n]=[];for(let j=0;j+n<=q.length;j++){let v=q.slice(j,j+n);if(new Set(v).size!==n)continue;let M=0;for(let l=1;l<n;l++)M|=1<<ix.get(v[l-1]*10+v[l]);win[n].push(M);}}
 let sig=new Map;
 for(let M=0;M<(1<<arcs.length);M++){let a=Array(10).fill(-1),b=Array(10).fill(-1),V=0,ok=true;
 for(let j=0;j<arcs.length;j++)if(M>>j&1){let [u,v]=arcs[j];if(a[u]>=0||b[v]>=0){ok=false;break;}a[u]=v;b[v]=u;V|=(1<<u)|(1<<v);}
 if(!ok)continue;for(let j=0;j<10&&ok;j++){let t=a[j],n=0;while(t>=0&&n++<10)t=a[t];if(t>=0)ok=false;}if(!ok)continue;
 let v=V.toString(2).replaceAll('0','').length,S='';for(let n=2;n<=q.length;n++)S+=win[n].filter(i=>(i&M)===i).length;
 sig.set(S,Math.min(v,sig.get(S)??10));}
 for(let k=0;k<=9;k++)R[q.length][k]=Math.max(R[q.length][k],[...sig.values()].filter(v=>v<=k).length);}
for(let w=1;w<=9;w++){let q=[];function go(d){if(q.length===w){test(q);return;}for(let v=0;v<=d;v++){q.push(v);go(Math.max(d,v+1));q.pop();}}go(0);}

const F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];
const Y=R.map(x=>x.map(()=>1));
for(let w=1;w<=9;w++){function go(A,l,j){if(l){for(let i=j;i<=l;i++)go([...A,i],l-i,i);return;}let B=Array.from({length:10},()=>new Set);for(let m=0;m<1<<A.length;m++){let n=0,v=0;for(let i=0;i<A.length;i++)if(m>>i&1){n++;v+=A[i];}for(let k=n;k<=9;k++)B[k].add(v);}for(let k=0;k<=9;k++)Y[w][k]=Math.max(Y[w][k],B[k].size);}go([],w,1);}
function arity(k,w){let G=1;for(let c=1;c<w;c++)G=Math.max(G,(Math.min(k,c)+1)*(Math.min(k,w)-Math.min(k,c)+1));return Math.max(Y[w][k],R[w][k],Math.min(k,w)+1,G);}

const Q=[["000009879",4],["019923",3],["081723945",4],["012345678",4]];
function hist(q,c){let H=Array.from({length:100},()=>Array(10).fill(0));
for(let k=0;k<=9;k++){function go(t,m){if(t.length!==k){for(let j=0;j<10;j++)if(!(m>>j&1))go(t+j,m|1<<j);return;}let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<c)a++;else b++;}H[10*a+b][k]++;}go("",1<<k);}return H;}
function cap(h,w0){let N=h.reduce((a,b)=>a+b),k=h.findLastIndex(x=>x);if(!N)return 0;
const W=h.reduce((a,x,i)=>a+x*F[9-i],0),S=[0];for(let i=0;i<=k;i++)for(let j=0;j<h[i]&&S.length<=900;j++)S.push(S.at(-1)+F[9-i]);const p=n=>S[Math.min(n,N)];
let v=Math.max(0,10*S[1]-W);
for(let w=1;w<=9;w++){let b=8- +(w===w0),A=arity(k,w);
 let C=[0,0];for(let u=1;u<=9;u++){let e=+(u===w||u===w0);C[e]=Math.max(C[e],arity(k,u));}
 for(let i=0;i<=A;i++)for(let j=0;i+j<=A;j++){
  const n=[i,j*C[0],(A-i-j)*C[1]],z=n.reduce((a,b)=>a+b);
  function val(L,c){let a=0,V=0;for(let t=0;t<3;t++){let d=Math.min(L,a+n[t]);V+=(b-t+c)*(p(d)-p(a));a=d;}return V;}
  v=Math.max(v,val(Math.min(z,N),1)-W,val(Math.min(z-1,N-1),0));
 }
}return v;}

const M=new Map;
function leaves(k,b,S,d,t){
 if(b<t)return 0;let key=[k,b,S,d,t].join(',');if(M.has(key))return M.get(key);let v=1;
 if(d)for(let w=1;w<=9;w++){let B=Math.max(0,b-1- +(!!(S>>w&1)));if(B<b)v=Math.max(v,arity(k,w)*leaves(k,B,S|1<<w,d-1,t));}
 M.set(key,v);return v;
}
function ma(mode,k,u){if(mode===0)return Y[u][k];if(mode===1)return R[u][k];if(mode===2)return Math.min(u,k)+1;if(u===1)return k?2:1;return Math.max(...Array.from({length:u-1},(_,i)=>(Math.min(k,i+1)+1)*(Math.min(k,u)-Math.min(k,i+1)+1)));}
function layer(h,w,d){
 let n=h.reduce((a,b)=>a+b);if(!n)return 0;
 let W=h.reduce((a,x,i)=>a+x*F[9-i],0),best=0;
 for(let u=1;u<=9;u++)for(let mode=0;mode<4;mode++){
  let b=8- +(u===w),M=(1<<w)|(1<<u),v=0,z0=0;
  function step(t,N){let raw=0,z=0;for(let k=0;k<=9;k++){let x=Math.min(h[k],Math.max(0,Math.min(N,ma(mode,k,u)*leaves(k,b,M,d-1,t))-z));z+=x;raw+=x*F[9-k];}return raw;}
  for(let t=0;t<=b;t++){v+=step(t,n);if(t)z0+=step(t,n-1);}
  best=Math.max(best,z0,v-W);
 }return best;
}

let PM=new Map;
function credit(k,b,M,d,x){
 let key=[k,b,M,d,x].join(','),p=PM.get(key);if(p!==undefined)return p;
 let v=Math.max(0,b-x);
 if(d&&b)for(let w=1;w<=9;w++){let B=Math.max(0,b-1- +!!(M>>w&1));v=Math.max(v,arity(k,w)*credit(k,B,M|1<<w,d-1,x));}
 PM.set(key,v);return v;
}

const T=[];for(let u=1;u<=9;u++)for(let mode=0;mode<4;mode++){
 let b=8- +(u===9),M=(1<<9)|(1<<u),A=[],B=[],L=[];
 for(let k=0;k<=9;k++){A.push([]);B.push([]);L.push([]);for(let x=0;x<=b+1;x++){let q=ma(mode,k,u);A[k].push(q*credit(k,b,M,8,x-1));B[k].push(q*credit(k,b,M,8,x));L[k].push(q*leaves(k,b,M,8,x));}}
 T.push({A,B,L,b});
}
let K=new Map;
const Cache=new Map;function CUT(h,u,j){
const idx=(u-1)*4+[0,3,2,1][j],key=idx+':'+h.join(',');if(Cache.has(key))return Cache.get(key);let n=h.reduce((a,b)=>a+b);if(!n)return 0;
 let W=h.reduce((a,x,i)=>a+x*F[9-i],0),best=Math.max(0,10*F[9-h.findIndex(x=>x)]-W);
 for(let {A,B,L,b}of [T[idx]]){let v=0,z0=0,N=0;for(let k=0;k<=7;k++){N+=h[k];let diff=F[9-k]-F[8-k],a=Infinity,t=Infinity;
   for(let x=0;x<A[k].length;x++){a=Math.min(a,x*N+A[k][x]);t=Math.min(t,x*(N-(N===n?1:0))+B[k][x]);}v+=diff*a;z0+=diff*t;
 }
 // Equal unit weight of lengths 8,9: single final cumulative window.
 let ue=Infinity,ve=Infinity;for(let x=0;x<A[7].length;x++){ve=Math.min(ve,x*n+A[9][x]);ue=Math.min(ue,x*(n-1)+B[9][x]);}
 let z1=0,v1=0;for(let t=0;t<=b;t++){let z=0,j=0;for(let k=0;k<=9;k++){let a=Math.min(h[k],Math.max(0,Math.min(n,L[k][t])-z)),c=Math.min(h[k],Math.max(0,Math.min(n-1,L[k][t])-j));z+=a;j+=c;v1+=a*F[9-k];if(t)z1+=c*F[9-k];}}
 best=Math.max(best,Math.min(z0+ue,z1),Math.min(v+ve,v1)-W);}
 Cache.set(key,best);return best;
}

module.exports=CUT;
