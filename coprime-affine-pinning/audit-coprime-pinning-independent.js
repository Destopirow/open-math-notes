/* Small independent exact replay, no packages. */
"use strict";
function ck(x,m){if(!x)throw Error(m);}
const rr=n=>Array.from({length:n},(_,i)=>i);
const F=(n,poly)=>{
 function m(a,b){let z=0;for(;b;b>>=1){if(b&1)z^=a;a<<=1;if(a&n)a^=poly;}return z;}
 const inv=a=>rr(n).find(b=>m(a,b)===1);
 return {m,inv,n};
};
function rank(rows,f){
 rows=rows.map(a=>a.slice());let r=0;if(!rows.length)return r;
 for(let j=0;j<rows[0].length;j++){
  const i=rows.findIndex((a,k)=>k>=r&&a[j]);if(i<0)continue;
  [rows[r],rows[i]]=[rows[i],rows[r]];
  rows[r]=rows[r].map(x=>f.m(x,f.inv(rows[r][j])));
  for(let k=r+1;k<rows.length;k++){const z=rows[k][j];rows[k]=rows[k].map((x,l)=>x^f.m(z,rows[r][l]));}
  ++r;
 }
 return r;
}
function closure(e,L,mul,key){
 const G=[e],seen=new Set([key(e)]);
 for(let i=0;i<G.length;i++)for(const g of L){const v=mul(G[i],g),k=key(v);if(!seen.has(k)){seen.add(k);G.push(v);}}
 return G;
}
const key=z=>z.join();
function aff(f,d){
 const one=rr(d).map(()=>1),zero=rr(d).map(()=>0),e=[...one,...zero];
 function mul(a,b){return [...one.map((_,i)=>f.m(a[i],b[i])),...one.map((_,i)=>a[d+i]^f.m(a[i],b[d+i]))];}
 function inv(g){const a=one.map((_,i)=>f.inv(g[i]));return [...a,...a.map((x,i)=>f.m(x,g[d+i]))];}
 function data(L){const G=closure(e,L.map(x=>mul(x,inv(L[0]))),mul,key);
  return {G,C:Array.from(new Set(G.map(g=>key(g.slice(0,d))))).map(x=>x.split(",").map(Number)),U:G.filter(g=>g.slice(0,d).every(x=>x===1)).map(g=>g.slice(d))};
 }
 function check(S,T){
  const a=data(S),b=data(T),parts=new Map();
  for(let i=0;i<d;i++){const k=a.C.map(x=>x[i]).join();if(!parts.has(k))parts.set(k,[]);parts.get(k).push(i);}
  let deficit=0;
  for(const J of parts.values()){
   const i=J[0],actual=L=>rank(L.map(g=>mul(g,inv(S[0]))).map(x=>[1,x[i],...J.map(j=>x[d+j])]),f);
   const expected=Z=>1+Number(Z.C.some(v=>v[i]!==1))+rank(Z.U.map(v=>J.map(j=>v[j])),f);
   ck(actual(S)===expected(a)&&actual(T)===expected(b),"rank identity");
   deficit+=actual(S)-actual(T);
  }
  return [a.G.length,b.G.length,deficit,a.C.length,b.C.length,a.U.length,b.U.length];
 }
 return {e,mul,inv,check};
}
const f16=F(16,19),s=aff(f16,1),p=(x,j)=>j?f16.m(x,p(x,j-1)):1;
const a=p(2,5),b=p(2,3),S=[[1,0],[2,0],[1,1],[1,a],[a,0],[b,0]];
ck(new Set(rr(15).map(i=>p(2,i))).size===15,"primitive F16");
const scalar=[s.check(S,[S[0],S[2],S[3],S[4]]),s.check(S,[S[0],S[2],S[5]])];
ck(key(scalar[0])==="240,12,0,15,3,16,4"&&key(scalar[1])==="240,80,0,15,5,16,16","F16 restricted scalar fields");
const f4=F(4,7),nsc=aff(f4,2);
const L=[[1,1,0,0],[2,1,0,0],[1,2,0,0],[1,1,1,0],[1,1,0,1],[2,2,0,0],[1,1,1,1]];
const nonscalar=nsc.check(L,[L[0],L[5],L[6]]);
ck(key(nonscalar)==="144,12,0,9,3,16,4","diagonal F4 kernel");

const bas=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]],Q=bas.concat(bas.map(v=>v.map(x=>-x)));
const qmap=new Map(Q.map((v,i)=>[key(v),i]));
const qt=Q.map(([a,b,c,d])=>Q.map(([w,x,y,z])=>qmap.get(key([a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w]))));
const qa=rr(3).map(k=>Q.map(([a,b,c,d])=>{for(let j=0;j<k;j++)[b,c,d]=[d,b,c];return qmap.get(key([a,b,c,d]));}));
const E=rr(168),g=(q,z,c)=>q+8*z+56*c,D=i=>[i%8,Math.floor(i/8)%7,Math.floor(i/56)];
const M=E.map(u=>E.map(v=>{const [q,z,c]=D(u),[qb,zb,cb]=D(v);return g(qt[q][qa[c][qb]],(z+(1<<c)*zb)%7,(c+cb)%3);}));
const mul=(u,v)=>M[u][v], inv=E.map(u=>E.find(v=>M[u][v]===0&&M[v][u]===0));
ck(inv.every(x=>x!==undefined),"mixed group inverses");
const ic=(x,y)=>mul(mul(mul(x,y),inv[x]),inv[y]),cl=L=>closure(0,L,mul,String);
const z=g(4,0,0),t=g(0,1,0),a3=g(0,0,1),i=g(1,0,0),j=g(2,0,0);
const lists=[[],[z],[t],[a3],[i],[i,j],[z,t],[i,t],[i,a3],[t,a3],[z,a3],[z,t,a3],[i,j,t],[i,t,a3],[j,t,a3],[mul(i,a3),t],[mul(t,i),j,a3]];
const Gs=lists.map(cl).filter((H,i,all)=>all.findIndex(T=>T.length===H.length&&T.every(x=>H.includes(x)))===i);
const Q2=H=>H.filter(x=>x<8),Q7=H=>H.filter(x=>x<56&&x%8===0);
const phi=H=>cl(H.flatMap(x=>[mul(x,x),...H.map(y=>ic(x,y))]));
let n=0, deep=false, two=false;
for(const H of Gs){
 const P=Q2(H),P7=Q7(H),R=phi(P),u=Math.log2(P.length/R.length),v=Number(P7.length>1),c3=H.some(x=>x>=56);
 const c=c3?H.find(x=>D(x)[2]===1&&mul(mul(x,x),x)===0):0;
 ck(c!==undefined,"local complement");
 const moved2=u-Math.log2(P.filter(x=>R.includes(ic(c,x))).length/R.length);
 const moved7=v-Number(P7.filter(x=>ic(c,x)===0).length>1);
 if(H.length===42){ck(P.includes(z)&&R.length===1&&moved2===0&&moved7===1,"deep fixed center");deep=true;}
 if(moved2===2&&moved7===1)two=true;
 for(const T of Gs)if(T.every(x=>H.includes(x))){
  const p2=Q2(T),p7=Q7(T),m2=p2.length/p2.filter(x=>R.includes(x)).length, lost=c3&&!T.some(x=>x>=56);
  ck((lost?moved2:0)<=2*Number(lost)&&(lost?moved7:0)<=Number(lost),"ambient movement");
  ck(Math.log2(P.length/R.length/m2)<=Math.log2(P.length/p2.length),"p2 index");
  if(!lost&&m2===P.length/R.length&&p7.length===P7.length)ck(T.length===H.length,"full lift");
  n++;
 }
}
ck(deep&&two&&cl([a3,t,i]).length===168&&cl([a3,t,j]).length===168,"two Hall packs");
function components(perms,indices,n){
 const graph=rr(2*n).map(()=>[]);for(const k of indices)for(let i=0;i<n;i++){const j=n+perms[k][i];graph[i].push(j);graph[j].push(i);}
 const seen=new Set([0]),path=[0];for(let k=0;k<path.length;k++)for(const x of graph[path[k]])if(!seen.has(x)){seen.add(x);path.push(x);}return path.length;
}
const C=cl([a3]), coset=x=>Math.min(...C.map(c=>mul(c,x))), reps=E.filter(x=>coset(x)===x);
const X=[0,a3,t,i,0,a3,t,j].map(x=>mul(x,g(3,3,2)));
const perms=X.map(g0=>reps.map(x=>reps.indexOf(coset(mul(x,g0)))));
const mixedGraph=[components(perms,[0,1,2,3],reps.length),components(perms,[4,5,6,7],reps.length)];
ck(key(mixedGraph)==="112,112","actual nonregular mixed-prime graph");
console.log({scalar,nonscalar,explicitMixedSubgroups:Gs.length,nestedPairs:n,mixedGraph});