
'use strict';
const F=[1];for(let i=1;i<=10;i++)F.push(F[i-1]*i);
function perms(a,fn){function go(q,u){if(q.length===a.length){fn(q);return;}for(let j=0;j<a.length;j++)if(!(u>>j&1))go(q+a[j],u|1<<j);}go('',0);}
function ls(t,q){let H=Array(t.length+1).fill(0);for(let x of q){let p=0;for(let i=1;i<=t.length;i++){let v=H[i];H[i]=t[i-1]===x?p+1:Math.max(H[i-1],H[i]);p=v;}}return H[t.length];}
function rr(t,q){let z=0;for(let l=2;l<=q.length;l++)for(let j=0;j+l<=q.length;j++)if(t.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}
function inc(H,a,b,n){const z=a+'/'+b;H.set(z,(H.get(z)??0)+n);}
function active(S,q){return [...new Set(q)].filter(x=>S.includes(x));}
function twoL(S,q1,q2){
 let A=active(S,q1),B=active(S,q2),J=A.filter(x=>B.includes(x)),K=new Map,H=new Map,free=F[S.length]/F[A.length+B.length-J.length];
 function split(s){let z='',v=[0];for(let d of s)if(J.includes(d)){z+=d;v.push(0);}else v[v.length-1]++;return [z,v];}
 perms(B,t=>{let [a,b]=split(t),r=ls(t,q2);if(!K.has(a))K.set(a,new Map());let C=K.get(a),key=b.join('.')+'/'+r;if(!C.has(key))C.set(key,{b,r,n:0});C.get(key).n++;});
 perms(A,t=>{let a=ls(t,q1),[z,x]=split(t);for(let {b,r,n} of K.get(z).values()){
   let N=free*n;for(let i=0;i<x.length;i++)N*=F[x[i]+b[i]]/F[x[i]]/F[b[i]];
   inc(H,a,r,N);
 }});
 return H;
}
function LR(S,lq,rq){
 const arc=[],pos=[],P=active(S,lq);
 for(let i=0;i<rq.length-1;i++){
   let x=rq[i],y=rq[i+1];if(x===y||!S.includes(x)||!S.includes(y)){pos.push(-1);continue;}
   let e=x+y,j=arc.indexOf(e);if(j<0){j=arc.length;arc.push(e);}pos.push(j);
 }
 let N=1<<arc.length,T=Array.from({length:N},()=>Array(P.length+1).fill(0));
 for(let d=0;d<N;d++){
   let succ={},pred={},bad=false,k=S.length,j=0;
   for(let i=0;i<arc.length;i++)if(d>>i&1){
    const [x,y]=arc[i];if(succ[x]!==undefined||pred[y]!==undefined){bad=true;break;}succ[x]=y;pred[y]=x;j++;
   }
   if(bad)continue;
   let A=[],seen=0;
   for(let x of S)if(pred[x]===undefined){let p=x,v='';while(p!==undefined){v+=p;p=succ[p];seen++;}A.push(v);}
   if(seen!==k)continue;
   let C=A.map(s=>[...s].filter(x=>P.includes(x)).join('')).filter(Boolean),w=F[A.length]/F[C.length];
   perms(C.map((_,i)=>String(i)),q=>{let a=[...q].map(i=>C[+i]).join(''),l=ls(a,lq);T[d][l]+=w;});
 }
 for(let i=0;i<arc.length;i++)for(let d=0;d<N;d++)if(!(d>>i&1))for(let l=0;l<=P.length;l++)T[d][l]-=T[d|1<<i][l];
 let H=new Map;
 for(let d=0;d<N;d++){
  let h=0;
  for(let i=0;i<pos.length;i++){
    for(let j=i;j<pos.length&&pos[j]>=0&&(d>>pos[j]&1);j++)h+=1<<(4*(j-i));
  }
  for(let l=0;l<=P.length;l++){if(T[d][l]<0)throw Error('negative exact mask');if(T[d][l])inc(H,l,h,T[d][l]);}
 }
 return H;
}
function brute(S,q,p,f){let H=new Map;perms([...S],t=>inc(H,ls(t,q),f(t,p),1));return H;}
function eq(a,b){if(a.size!==b.size)return false;for(let [z,x] of a)if(b.get(z)!==x)return false;return true;}
const tests=[['012345','0120','2345'],['0123456','02620','3478'],['123456','021015','55421319'],['0123','0123210','001231010'],['0124567','0161','3478'],['01234567','02620','34783478'],['01234567','01230','23261329'],['013456789','0130','146789'],['012456789','045490','14678698'],['0235678','02320','771027'],['012345678','1111190','22551001'],['01234567','01320','23126'],['012345678','0283020','04716472']];
for(let [S,q,r] of tests){if(!eq(twoL(S,q,r),brute(S,q,r,ls)))throw Error('twoL '+[S,q,r]);if(!eq(LR(S,q,r),brute(S,q,r,rr)))throw Error('LR '+[S,q,r]);}
const Q=[];
for(let n of [5,6,7]){
 let x=0,passed=0;
 for(let M=0;M<1024;M++){
  let S=[...Array(10).keys()].filter(j=>M>>j&1).join(''),k=S.length;
  if((k!==n&&k!==n+1)||(M>>k&1)||k-(M>>1&1)!==n)continue;
  const H=LR(S,'02','3478'),G=twoL(S,'02','3478'),f=F[k];
  if([...H.values()].reduce((a,b)=>a+b,0)!==f||[...G.values()].reduce((a,b)=>a+b,0)!==f)throw Error('mass');
  x+=f;passed++;
 }
 Q.push({n,x,passed});
}
console.log(JSON.stringify({tests:tests.length,Q}));
