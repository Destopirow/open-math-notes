'use strict';
// Independent literal cell indexing, arbitrary-arity signed trees and kernel tests.
const N=8,K=4, assert=(t,m)=>{if(!t)throw Error(m)};
const leaf={n:1,s:0,c:[],p:[0]}, by=Array.from({length:N+1},()=>[[],[],[]]);
by[1][1].push(leaf);
function* comps(n,sign,acc=[]){
  if(n===0){if(acc.length>=2)yield acc;return;}
  for(let j=1;j<=n;j++){
    if(!acc.length&&j===n)continue;
    for(const T of [...by[j][1],...by[j][1-sign]])yield* comps(n-j,sign,[...acc,T]);
  }
}
function tree(c,s){
 const n=c.reduce((a,T)=>a+T.n,0),p=[];
 let z=0;
 for(const T of c){
   const shift=s<0?n-z-T.n:z;
   for(const x of T.p)p.push(x+shift);
   z+=T.n
 }
 return {n,s,c,p};
}
for(let n=2;n<=N;n++)for(const s of [-1,1])for(const c of comps(n,s))by[n][s+1].push(tree(c,s));
const masks=[[0,2,4,6,8],[1,3,5,7],[0,2,6,8],[4]].map(js=>js.reduce((a,j)=>a|(1<<j),0));
function* subsets(n,k,i=0,a=[]){
 if(!k){yield a;return}
 for(let j=i;j<=n-k;j++)yield*subsets(n,k-1,j+1,[...a,j]);
}
const rank=(A,z)=>A.reduce((t,y)=>t+(y<z),0), bit=(k,x,y)=>1<<(x+(k+1)*y);
function literal(p,S){
 const R=S.map(i=>p[i]),k=S.length, o=R.map(x=>rank(R,x));let m=0;
 for(let i=0;i<p.length;i++)if(!S.includes(i))m|=bit(k,rank(S,i),rank(R,p[i]));
 return {k,o,m};
}
function rec(p){
 if(!p.c.length)return [0,0,0,0,1,1,1];
 const M=p.c.map(rec),f=M[0],l=M.at(-1), sum=j=>M.reduce((a,t)=>a+t[j],0);
 if(p.s<0)return [0,sum(1),0,sum(3),sum(4),sum(5),sum(6)];
 const z=p.c.filter(x=>x.n===1).length;let c7=sum(3);
 for(let i=1;i<M.length;i++)c7+=M[i-1][5]*M[i][4]; 
 return [M.length===2?f[6]*l[6]:0,sum(1)+z*(z-1)/2,f[4]*l[5],c7,f[4],l[5],0];
}
const key=u=>u.k+':'+u.o.join('')+':'+u.m;
function add(A,u,v){const t=key(u);const g=A.get(t);A.set(t,{u,w:(g?.w??0)+v});}
const zero={k:0,o:[],m:1},one={k:1,o:[0],m:0};
function join(a,b,s){
 const k=a.k+b.k, dax=s>0?0:b.k, dbx=s>0?a.k:0;
 const o=[...a.o.map(x=>x+dax),...b.o.map(x=>x+dbx)];let m=0;
 for(const [v,px,py] of [[a,0,dax],[b,a.k,dbx]])
  for(let y=0;y<=v.k;y++)for(let x=0;x<=v.k;x++)if(v.m&bit(v.k,x,y))m|=bit(k,x+px,y+py);
 return {k,o,m}
}
function prof(T){
 if(T.n===1)return new Map([[key(zero),{u:zero,w:1}],[key(one),{u:one,w:1}]]);
 let a=prof(T.c[0]);
 for(const Q of T.c.slice(1)){
   const b=prof(Q),r=new Map;
   for(const {u,w} of a.values())for(const {u:v,w:t} of b.values())
     if(u.k+v.k<=K)add(r,join(u,v,T.s),w*t);
   a=r;
 }
 return a;
}
function proj(U,J){
 const r=J.map(i=>U.o[i]),o=r.map(x=>rank(r,x)),k=J.length;let m=0;
 const cell=(x,y)=>bit(k,rank(J,x),rank(r,y));
 for(let y=0;y<=U.k;y++)for(let x=0;x<=U.k;x++)if(U.m&bit(U.k,x,y))m|=cell(x,y);
 for(let i=0;i<U.k;i++)if(!J.includes(i))m|=cell(i,U.o[i]);
 return {k,o,m}
}
const accept=(u,m)=>u.o.join('')==='01'&&!(u.m&m);
const H=Array.from({length:4},()=>new Map());
const n8AuthorRows=[
 '0:6418,1:1118,2:630,3:174,4:129,5:16,6:42,7:2,8:16,9:8,12:2,15:2,16:1',
 '0:1363,1:2840,2:1790,3:1104,4:787,5:132,6:260,7:146,8:14,9:28,10:44,11:28,12:1,13:2,15:14,16:2,21:2,28:1',
 '0:4279,1:394,2:1008,3:922,4:945,5:240,6:454,7:2,8:170,9:75,10:34,12:32,15:2,16:1',
 '0:1,1:7,2:33,3:115,4:321,5:726,6:1325,7:1834,8:1510,9:1255,10:708,11:414,12:167,13:99,14:26,15:13,16:4'
];
const Ns=[1,1,2,6,22,90,394,1806,8558], za=[0,0,0,0];
let perms=1,masksChecked=0,profileHosts=0,profileTerms=0,projectionTests=0,overlapTests=0;
for(let n=1;n<=N;n++){
 const X=by[n].flat();assert(new Set(X.map(T=>T.p.join(','))).size===X.length&&X.length===Ns[n],'Schroeder');
 for(const T of X){
   const Y=[...subsets(n,2)], L=Y.map(J=>literal(T.p,J));
   const t=masks.map(m=>L.filter(u=>accept(u,m)).length);
   assert(rec(T).slice(0,4).join()===t.join(),'pointwise root rules');
   perms++;masksChecked+=4;
   if(n===N)t.forEach((e,i)=>H[i].set(e,(H[i].get(e)??0)+1));
   if(n<=6){
     profileHosts++;
     const P=prof(T), B=new Map;
     for(let k=0;k<=K;k++)for(const J of subsets(n,k)){
       add(B,literal(T.p,J),1);profileTerms++;
     }
     assert(P.size===B.size&&[...P].every(([key,{w}])=>B.get(key)?.w===w),'k4 profile exact');
     let ordinary=0,falling=0;
     for(let i=0;i<Y.length;i++)for(let j=0;j<Y.length;j++){
       const U=[...new Set([...Y[i],...Y[j]])].sort((a,b)=>a-b), W=literal(T.p,U);
       const am=proj(W,Y[i].map(u=>U.indexOf(u))),bm=proj(W,Y[j].map(u=>U.indexOf(u)));
       assert(key(am)===key(L[i])&&key(bm)===key(L[j]),'projected occupancy including other marks');
       projectionTests+=2;if(U.length<4)overlapTests++;
       ordinary+=accept(am,masks[0])&&accept(bm,masks[3])?1:0;
       falling+=i!==j&&accept(am,masks[3])&&accept(bm,masks[3])?1:0;
     }
     assert(ordinary===t[0]*t[3]&&falling===t[3]*(t[3]-1),'labelled joint/factorial moments');
   }
 }
}
for(let i=0;i<H.length;i++){
 const str=[...H[i]].sort((x,y)=>x[0]-y[0]).map(([k,v])=>k+':'+v).join();
 assert(str===n8AuthorRows[i],'author n8 histogram')
}
console.log(JSON.stringify({perms,masksChecked,profileHosts,profileTerms,projectionTests,overlapTests,n8zero:H.map(M=>M.get(0))}));
