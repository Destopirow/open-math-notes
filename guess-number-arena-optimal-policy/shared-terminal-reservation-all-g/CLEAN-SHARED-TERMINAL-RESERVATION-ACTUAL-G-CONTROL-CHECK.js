const LMT=[[1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1],[1,2,2,2,2,2,2,2,2,2],[1,2,4,5,5,5,5,5,5,6],[1,2,4,6,8,8,8,8,9,11],[1,2,4,6,9,11,11,11,13,15]];

function Rh(mat){
 const p=new Map, words=[];
 function q(d,m){
  if(d===mat){
   let arc=[];
   for(let i=0;i+1<d;i++){const a=words[i],b=words[i+1];if(a===b){arc.push(-1);continue;}arc.push(10*a+b);}
   const E=[...new Set(arc.filter(x=>x>=0))], J=arc.map(x=>E.indexOf(x)), z=new Map;
   for(let mask=0;mask<1<<E.length;mask++){
    let out=Array(10).fill(-1),inc=Array(10).fill(-1),seen=0,okay=true;
    for(let j=0;j<E.length;j++)if(mask>>j&1){
      const a=Math.floor(E[j]/10),b=E[j]%10;
      if(out[a]>=0||inc[b]>=0){okay=false;break;}out[a]=b;inc[b]=a;seen|=(1<<a)|(1<<b);
    }
    if(!okay)continue;
    let F=0;for(let a=0;a<10;a++)if((seen>>a&1)&&inc[a]<0)for(let b=a;b>=0;b=out[b])F|=1<<b;
    if(F!==seen)continue;
    let runs=[],r=0;for(const j of J.concat(-1))if(j>=0&&(mask>>j&1))r++;else if(r){runs.push(r);r=0;}
    const k=seen.toString(2).replaceAll("0","").length, key=runs.sort().join("");
    if(!z.has(key)||z.get(key)>k)z.set(key,k);
   }
   const a=[...z.values()].sort((a,b)=>a-b);
   p.set(a.join(),a);return;
  }
  for(let a=0;a<=m+1;a++){words.push(a);q(d+1,Math.max(a,m));words.pop()}
 }
 q(0,-1);
 let p2=[...p.values()];
 return p2.filter((a,i,p)=>!p.some((b,j)=>i!==j&&b.length>=a.length&&a.every((x,k)=>b[k]<=x)));
}
"use strict";
const w=[362880,40320,5040,720,120,24,6,2,1,1],N=w.map(v=>362880/v);
const P=Array.from({length:10},()=>[]);
function parts(rem,m,t,F){if(!rem){F(t);return;}for(let i=1;i<=Math.min(rem,m);i++)parts(rem-i,i,t.concat(i),F);}
function runparts(rem,m,t,F){F(t);for(let i=2;i<=Math.min(rem,m);i++)runparts(rem-i,i,t.concat(i),F);}
function reg(m,A){if(!P[m].some(x=>x.join()===A.join()))P[m].push(A);}
for(let m=1;m<=9;m++){
 if(m===1)reg(m,[0,1]);
 else for(let c=1;c<m;c++){let A=[];for(let i=0;i<=c;i++)for(let j=0;j<=m-c;j++)A.push(j?c+j:i);reg(m,A.sort((a,b)=>a-b));}
 parts(m,m,[],a=>{let V=Array(m+1).fill(100);for(let i=0;i<2**a.length;i++){let h=0,s=0;a.forEach((x,j)=>{if(i>>j&1){h++;s+=x;}});V[s]=Math.min(V[s],h);}reg(m,V.filter(x=>x<=9).sort((a,b)=>a-b));});
 for(const a of Rh(m))reg(m,a);
}
for(let m=1;m<=9;m++)P[m]=P[m].filter((a,i,p)=>!p.some((b,j)=>i!==j&&b.length>=a.length&&a.every((x,k)=>b[k]<=x)));
const FF=n=>n<=0?1:n*FF(n-1);
const Nmask=new Map;
function fan(k,d,M){let i=(k*1024+M)*12+d;if(Nmask.has(i))return Nmask.get(i);let v=1;
for(let m=1;m<=9;m++){let C=1+(M>>m&1);if(C>d)continue;
const A=Math.min(LMT[k]?.[m]??Infinity,Math.max(...P[m].map(a=>a.filter(x=>x<=k).length)));v=Math.max(v,A*fan(k,d-C,M|1<<m));}
Nmask.set(i,v);return v;}

function obs(t,mode,q,c){
 if(mode==='Y')return [[...q].reduce((z,d)=>z+Number(t.includes(d)),0)];
 if(mode==='L'){let a=Array(q.length+1).fill(0);for(let x of t){let y=0;for(let i=1;i<=q.length;i++){let z=a[i];a[i]=Math.max(z,a[i-1],y+Number(q[i-1]===x));y=z;}}return [a[q.length]];}
 if(mode==='G'){let l=0,r=0;for(let j=0;j<q.length;j++)if(t[j]===q[j])j<c?l++:r++;return [l,r];}
 let v=[];for(let w=q.length;w>=2;w--){let x=0;for(let j=0;j+w<=q.length;j++)x+=Number(t.includes(q.slice(j,j+w)));v.push(x);}return v;
}

const pc=n=>n.toString(2).replaceAll("0","").length;
function stop(X){return Math.max(0,(X.b+1)*X.w-X.W);}
function match(U,N0){
 let N=N0.slice(),s=0;
 for(let i=9;i>=0;i--){
  let a=U[i];for(let k=i;k<=9&&a>0;k++){let z=Math.min(N[k],a);N[k]-=z;a-=z;s+=z*FF(9-k);}
 }
 return s;
}
const CM=new Map;
const AR=Array.from({length:10},(_,k)=>P.map(Q=>Math.max(0,...Q.map(x=>x.filter(y=>y<=k).length))));
function mix(k,d,M){
 const key=(k*1024+M)*12+d;if(CM.has(key))return CM.get(key);let v=1;
 for(let m=1;m<=9;m++){const c=1+(M>>m&1);if(c<=d)v=Math.max(v,AR[k][m]*mix(k,d-c,M|1<<m));}
 CM.set(key,v);return v;
}
function arrival(X){
 let best=stop(X),by=Array.from({length:10},()=>[]);
 for(let [S,n] of X.S)by[pc(S)].push(n);
 const N=by.map(z=>z.reduce((v,n)=>v+n,0));
 for(let w=1;w<=9;w++){
  const cost=1+(X.m>>w&1),J=X.m|1<<w,b=X.b-cost;if(b<=0)continue;
  for(let A of P[w]){
    const T=Array.from({length:10},(_,k)=>A.filter(a=>a<=k).length);
    let s=0;
    for(let d=0;d<b;d++){
     const F=T.map((t,k)=>t*mix(k,d,J));
     const cnt=F.map((f,k)=>f-(k?F[k-1]:0));
     if(cnt.some(x=>x<0))throw Error("nonmonotone");
     let S=Array(10).fill(0);
     for(let k=0;k<=9;k++){
      const z=Math.min(LMT[k]?.[w]??Infinity,T[k])*fan(k,d,J);
      for(let n of by[k])S[k]+=Math.min(n,z);
     }
     s+=match(cnt,S);
    }best=Math.max(best,s);
  }
 }return best;
}


function arrivalStop(X,T=3){
 let ans=stop(X),by=Array.from({length:10},()=>[]);
 for(let [S,n] of X.S)by[pc(S)].push(n);
 const N=by.map(z=>z.reduce((v,n)=>v+n,0)),N0=N.map((x,k)=>k<=T?x:0),N1=N.map((x,k)=>k>T?x:0);
 for(let k=0;k<=9;k++)by[k].sort((a,b)=>a-b);
 const pref=by.map(g=>{let P=[0];for(let x of g)P.push(P.at(-1)+x);return P;});
 function cS(k,z){let A=by[k],i=0,j=A.length;while(i<j){let m=(i+j)>>1;if(A[m]<=z)i=m+1;else j=m;}return pref[k][i]+(A.length-i)*z;}
 for(let w=1;w<=9;w++){
  const cost=1+(X.m>>w&1),J=X.m|1<<w,b=X.b-cost;if(b<=0)continue;
  const MF=Array.from({length:b},(_,e)=>Array.from({length:10},(_,k)=>mix(k,e,J)));
  const PF=Array.from({length:b},(_,e)=>Array.from({length:10},(_,k)=>fan(k,e,J)));
  for(let q of P[w]){
   const A=Array(10).fill(0),C=Array(10).fill(0), Z=Array(10).fill(0);
   for(let t of q)A[t]++;
   function g(j){
    if(j<=T){let a=A.slice(0,j+1).reduce((s,x)=>s+x,0)-Z.slice(0,j).reduce((s,x)=>s+x,0);
     for(let i=0;i<=Math.min(a,N[j]);i++){Z[j]=i;g(j+1);}return;}
    for(let i=0;i<10;i++)C[i]=A[i];let short=0;
    for(let k=0;k<=T;k++){
     let n=Z[k];short+=n*FF(9-k);
     for(let l=k;l>=0;l--){let v=Math.min(n,C[l]);C[l]-=v;n-=v;}
     if(n)throw Error("wrong cumulative matching");
    }
    const cum=C.map((_,i)=>C.slice(0,i+1).reduce((s,x)=>s+x,0));
    let v=b*(short+match(C,N1));
    for(let e=1;e<b;e++){
     let F=cum.map((n,k)=>n*MF[e][k]),U=F.map((n,k)=>n-(k?F[k-1]:0));
     let B=cum.map((n,k)=>Math.min(N[k]-Z[k],cS(k,Math.min(n,LMT[k]?.[w]??Infinity)*PF[e][k])));
     v+=match(U,B);
    }
    if(v>ans)ans=v;
   }
   g(0);
  }
 }
 return ans;
}

function GROOT(q,c=2){
 const A=Array.from({length:12},()=>({b:9,m:32,w:0,W:0,S:new Map}));
 for(let S=0;S<1024;S++){
  const k=pc(S);if(k>=10||S>>k&1)continue;let len=Math.min(k,q.length),N=1<<len;
  let n=Array(N).fill(0);
  for(let m=0;m<N;m++){
   let a=0,ok=true;for(let i=0;i<len;i++)if(m>>i&1){let u=1<<q[i];if(!(S&u)||a&u){ok=false;break;}a|=u;}
   if(ok)n[m]=FF(k-pc(m));
  }
  for(let j=0;j<len;j++)for(let m=0;m<N;m++)if(!(m>>j&1))n[m]-=n[m|1<<j];
  for(let m=0;m<N;m++)if(n[m]){
   const j=4*pc(m&3)+pc(m>>2),X=A[j],w=FF(9-k);X.S.set(S,(X.S.get(S)||0)+n[m]);X.W+=w*n[m];X.w=Math.max(X.w,w);
  }
 }
 return A;
}

const input=[
 ["00102", "001"],
 ["00012", "000"]
];
const gate=21314555635709n;
const files=process.argv.slice(2);
if(files.length!==2)throw Error("provide the two published G role JSONs in 00102,00012 order");
const fs=require("node:fs");
const out=[];
for(let i=0;i<2;i++){
 const shape=input[i][0], data=JSON.parse(fs.readFileSync(files[i],"utf8"));
 const trueKeys=new Set;
 for(let x=0;x<10;x++)for(let y=0;y<10;y++)for(let z=0;z<10;z++)if(x!==y&&x!==z&&y!==z)trueKeys.add([...shape].map(j=>[x,y,z][+j]).join(""));
 if(data.length!==720||data.some(r=>!trueKeys.delete(r[0]))||trueKeys.size)throw Error("actual key coverage");
 let oldMax=0n, selected=0, newMax=0;
 for(const [q,,,old] of data){
   const a=BigInt(old);
   if(a<=gate){oldMax=a>oldMax?a:oldMax;continue;}
   const X=GROOT(q), rows=X.map(Y=>Y.W?[Y.W,arrival(Y),arrivalStop(Y)]:[0,0,0]);
   const tot=rows.reduce((s,a)=>s+Math.min(a[1],a[2]),0);
   if(rows.reduce((s,a)=>s+a[0],0)!==3628800||BigInt(tot)*1000000n>gate)throw Error("whole genuine root or cut");
   newMax=Math.max(newMax,tot);selected++;console.log(JSON.stringify({q,rows,tot}));
 }
 if(selected!==[6,9][i]||newMax!==[21145716,21141836][i])throw Error("selected domain/score");
 out.push({shape,inheritedMax:String(oldMax),selected,newMax});
}
console.log(JSON.stringify({out,otherGScaled:String(gate),allG:21314555}));
