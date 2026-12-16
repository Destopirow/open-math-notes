// Exact diagnostic, no packages. The proof does not depend on these tests.
"use strict";
const A=(ok,msg)=>{if(!ok) throw Error(msg);};
const bit=(x)=>1<<x, low=(x)=>x&-x, ix=(x)=>31-Math.clz32(x), full=(n)=>bit(n)-1;
function pc(x){let c=0; for(;x;x&=x-1)c++; return c;}
function* items(x){for(;x;x&=x-1)yield ix(low(x));}
function *sets(mask,k){if(k===0){yield 0;return;}for(let t=mask;t;t&=t-1){const b=low(t); if(pc(t)<k)break; for(const u of sets(t^b,k-1))yield b|u;}}
function components(g,s){const C=[];while(s){let c=0,f=low(s); while(f){const b=low(f);f^=b;if(c&b)continue;c|=b;f|=g[ix(b)]&s&~c;} C.push(c);s^=c;}return C;}
function connected(g,k){let F=full(g.length);for(let t=0;t<k;t++)for(const d of sets(F,t))if(components(g,F^d).length!==1)return false;return true;}
function relations(g){let F=full(g.length), R=g.map(()=>F);for(let t=0;t<=3;t++)for(const d of sets(F,t))for(const c of components(g,F^d))for(const v of items(c))R[v]&=c|d;return R;}
function witness(R,M,k=4){for(const S of sets(M,k)){if([...items(S)].every(i=>(R[i]&S)===S))return S;}return 0;}
function graph(n,edges=[]){let g=Array(n).fill(0);for(const [i,j] of edges){g[i]|=bit(j);g[j]|=bit(i);}return g;}
const clique=(xs)=>xs.flatMap((u,i)=>xs.slice(i+1).map(v=>[u,v]));
function restrict(g,V,add=[]){const ids=[...items(V)], lookup=new Map(ids.map((v,i)=>[v,i]));return {ids,g:graph(ids.length,[...ids.flatMap((u,i)=>ids.slice(i+1).filter(v=>g[u]&bit(v)).map(v=>[i,lookup.get(v)])),...add.map(([u,v])=>[lookup.get(u),lookup.get(v)])])};}
function contract(g,u,v){const E=[];for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++)if(g[i]&bit(j)){const I=i===v?u:i,J=j===v?u:j;if(I!==J)E.push([I-(I>v),J-(J>v)]);}return graph(g.length-1,E);}
function minimalSide(g,bad=-1){const F=full(g.length);let ans;for(const D of sets(F,2)){const cs=components(g,F^D);if(cs.length<2)continue;for(const C of cs)if((bad<0||!(C&bit(bad)))&&(!ans||pc(C)<pc(ans.C)))ans={D,C};}return ans;}
function checkSide(g,bad=-1){const z=minimalSide(g,bad);if(!z)return false;const {D,C}=z, ports=[...items(D)], {ids,g:t}=restrict(g,D|C,[ports]);A(connected(t,3),"torso not 3-connected");const a=ids.indexOf(ports[0]),b=ids.indexOf(ports[1]);const R=relations(g),T=relations(t);let pairs=0;for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++)if(!(i===a&&j===b)){A(Boolean(T[i]&bit(j))===Boolean(R[ids[i]]&bit(ids[j])),"non-port relation disagrees");pairs++;}return {interior:pc(C),pairs};}
const rows=[];
for(let n=5;n<=7;n++){
 const E=clique(Array.from({length:n},(_,i)=>i)),F=full(n), g=Array(n).fill(0);
 let row={n,total:2**E.length,min4:0,twoCuts:0,oneTriangle:0,oneNoTriangle:0,twoTriangle:0,twoContract:0,twoNonContract:0};
 for(let s=0;s<row.total;s++){
  g.fill(0);for(let t=s;t;t&=t-1){const [u,v]=E[ix(low(t))];g[u]|=bit(v);g[v]|=bit(u);}
  let lowDegree=0, failed=false;for(let i=0;i<n;i++){const d=pc(g[i]);if(d<3){failed=true;break;}if(d===3)lowDegree|=bit(i);}
  const c=pc(lowDegree);if(failed||c>2)continue;
  if(c===0){row.min4++;A(witness(relations(g),F),"global counterexample");if(connected(g,2)&&!connected(g,3)){row.twoCuts++;A(checkSide(g),"missing min side");}continue;}
  const [u,v]=[...items(lowDegree)];if(c===2&&!(g[u]&bit(v)))continue;
  if(!connected(g,3))continue;
  A(witness(relations(g),F^lowDegree),"local counterexample");
  if(c===1){const triangle=[...items(g[u])].some(w=>g[u]&g[w]);if(triangle)row.oneTriangle++;else{row.oneNoTriangle++;A([...items(g[u])].some(w=>!(g[u]&g[w])&&connected(contract(g,u,w),3)),"Halin special case");}}
  else if(g[u]&g[v])row.twoTriangle++;
  else if(connected(contract(g,u,v),3))row.twoContract++;
  else row.twoNonContract++;
 }
 rows.push(row);
}
function hard(a,b,aa,bb) {
 const C=Array.from({length:a},(_,i)=>3+i),D=Array.from({length:b},(_,i)=>3+a+i);
 const g=graph(a+b+3,[...clique(C),...clique(D),[0,1],[0,C[0]],[1,C[1]],[0,D[0]],[1,D[1]],...aa.map(i=>[2,C[i]]),...bb.map(i=>[2,D[i]])]);
 A(connected(g,3)&&!connected(contract(g,0,1),3),"hard case connectivity");
 A(g.slice(2).every(m=>pc(m)>=4)&&!(g[0]&g[1]),"hard case degrees");
 const {ids,g:t}=restrict(g,full(a+3),[[0,2],[1,2]]);
 const Mid=relations(t),Orig=relations(g);
 A(witness(Mid,full(t.length)^3,5),"no five-point local witness");
 let innerPairs=0;for(const i of C)for(const j of C)if(i<j){A(!(Mid[i]&bit(j))||(Orig[ids[i]]&bit(ids[j])),"bad inner lift");innerPairs++;}
 return {n:g.length,cubicInnerW:pc(t[2])===3,innerPairs};
}
const hardBranches=[hard(4,4,[2,3],[2,3]),hard(5,4,[2],[0,2,3])];
// R--P--R plus an S-leaf whose interior x is the single bad vertex.
const edges=[];
for(const C of [[2,3,4,5,6],[7,8,9,10,11]])edges.push(...clique(C),[0,C[0]],[0,C[1]],[1,C[2]],[1,C[3]]);
edges.push([0,12],[12,1]);
const H=graph(13,edges), G=graph(17,[...edges,...clique([12,13,14,15,16])]);
A(H.slice(0,12).every(m=>pc(m)>=4)&&pc(H[12])===2,"bad leaf example");
const badLeaf=checkSide(H,12);A(badLeaf.interior===5,"chose bad leaf");
A(G.every(m=>pc(m)>=4)&&!connected(G,2)&&witness(relations(G),full(G.length)),"leaf block transfer");
const theta=graph(5,Array.from({length:3},(_,i)=>[[0,i+2],[1,i+2]]).flat());
const thetaTorso=restrict(theta,15,[[0,1]]).g;
A(!(relations(theta)[0]&2)&&Boolean(relations(thetaTorso)[0]&2),"the port-pair exception should occur");
const cubic=graph(6,[0,1,2].flatMap(u=>[3,4,5].map(v=>[u,v])));
A(!witness(relations(cubic),63),"invalid sharp example");
console.log({rows,hardBranches,badLeaf,portPairException:true,cubicSharp:true});
