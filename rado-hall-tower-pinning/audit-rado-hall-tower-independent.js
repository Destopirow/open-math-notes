/* Independent rank, one-colour selection and action replay, no packages. */
"use strict";
const A=(f,m)=>{if(!f)throw Error(m)}, R=n=>Array.from({length:n},(_,i)=>i), key=x=>x.join();
const f=(x,p=5)=>(x%p+p)%p;
function rank(rows,p=5){
 rows=rows.map(v=>v.map(x=>f(x,p)));let r=0;if(!rows.length)return r;
 for(let j=0;j<rows[0].length;j++){
  const i=rows.findIndex((v,h)=>h>=r&&v[j]);if(i<0)continue;
  [rows[r],rows[i]]=[rows[i],rows[r]];const inv=R(p).find(x=>f(x*rows[r][j],p)===1);
  rows[r]=rows[r].map(x=>f(x*inv,p));
  for(let h=r+1;h<rows.length;h++){const c=rows[h][j];rows[h]=rows[h].map((x,z)=>f(x-c*rows[r][z],p));}
  r++;
 }
 return r;
}
function close(e,L,mul,k){
 const out=[e],seen=new Set([k(e)]);
 for(let i=0;i<out.length;i++)for(const g of L){const h=mul(out[i],g),s=k(h);if(!seen.has(s)){seen.add(s);out.push(h);}}
 return out;
}
const I=[1,0,0,1], c=[0,4,1,4], u=[0,1,1,0];
const mul=(a,b)=>[f(a[0]*b[0]+a[1]*b[2]),f(a[0]*b[1]+a[1]*b[3]),f(a[2]*b[0]+a[3]*b[2]),f(a[2]*b[1]+a[3]*b[3])];
const C=close(I,[c,u],mul,key), idx=x=>C.findIndex(y=>key(x)===key(y));
A(C.length===6&&R(25).filter(i=>{const x=i/5|0,y=i%5;return f(-y)===x&&f(x-y)===y;}).length===1,"S3/C3 standard simple module");
const rot=idx(c),flip=idx(u), E=R(150), e=0;
const enc=(a,x,y)=>25*a+5*x+y, dec=g=>[g/25|0,(g%25)/5|0,g%5];
const M=E.map(g=>E.map(h=>{const [a,x,y]=dec(g),[b,v,w]=dec(h),[r,s,t,z]=C[a];return enc(idx(mul(C[a],C[b])),f(x+r*v+s*w),f(y+t*v+z*w));}));
const gt=(a,b)=>M[a][b], inv=E.map(a=>E.find(b=>gt(a,b)===0&&gt(b,a)===0));
A(inv.every(i=>i!==undefined),"affine inverses");
const H=L=>close(e,L.map(g=>gt(g,inv[L[0]])),gt,String);
const rows=g=>{const [a,x,y]=dec(g),[r,s,t,z]=C[a];return [[1,0,r,s,x],[0,1,t,z,y]];};
const rotG=enc(rot,0,0),flipG=enc(flip,0,0),t=enc(0,1,0);
const anchors=[e,rotG,flipG,t]; A(H(anchors).length===150,"four affine colours generate G");
let seed=713, next=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)%n;};

let rr=0;
for(let j=0;j<480;j++){
 const z=next(150),S=[...anchors,...R(3).map(()=>next(150))].map(g=>gt(g,z));
 let T=S.filter(()=>next(3)===0);if(!T.length)T=[S[next(S.length)]];
 const gen=H(T),C0=new Set(gen.map(g=>dec(g)[0])),U=gen.filter(g=>dec(g)[0]===0);
 const fixed=R(25).filter(v=>{const x=v/5|0,y=v%5;return Array.from(C0).every(i=>{const [a,b,c,d]=C[i];return f(a*x+b*y)===x&&f(c*x+d*y)===y;});}).length;
 const fixedDim=fixed===1?0:fixed===5?1:2;
 A([1,5,25].includes(fixed),"fixed point count");
 A(rank(T.flatMap(g=>rows(gt(g,inv[S[0]]))))===4-fixedDim+Number(U.length>1),"independent row rank");
 rr++;
}
const tops=[e,e,rotG,rotG,t], mid=[e,rotG,flipG], bot=[e,flipG], block=[...tops,...mid,...bot];
A(rank(tops.map((g,i)=>rows(g)[i%2]))===5,"top one row per labelled colour");
A(rank([[1,1,0],[1,1,1],[1,2,0]],3)===3&&rank([[1,0],[1,1]],2)===2,"recursive other bases");
const tag=enc(flip,3,2),labels=[...block,...block,...R(8).map(i=>i)].map(g=>gt(g,tag));
function right(g,x){const [a,z,w]=dec(inv[g]),[r,s,t,u]=C[a],v=x/5|0,y=x%5;return 5*f(r*v+s*y+z)+f(t*v+u*y+w);}
const vertices=[0,1].map(j=>{
 const P=R(50).map(()=>[]),l=labels.slice(j*10,j*10+10);
 A(H(l).length===150,"each selected colour pool generates G");
 for(const g of l)for(let x=0;x<25;x++){const y=25+right(g,x);P[x].push(y);P[y].push(x);}
 const q=[0],seen=new Set(q);for(let i=0;i<q.length;i++)for(const y of P[q[i]])if(!seen.has(y)){seen.add(y);q.push(y);}return q.length;
});
A(key(vertices)==="50,50","both real affine graphs connect all vertices");

const pc=x=>x?1+pc(x&(x-1)):0;
const dim=s=>s===0?0:s===7?2:1;
const join=(a,b)=>a===0?b:b===0?a:a===b?a:7;
let cases=0,deficits=0;
for(let q=0;q<72;q++){
 const n=3+next(4),k=1+next(2),nF=2+next(2),all=(1<<n)-1, spp=[0,1,2,4,7];
 const L=R(n).map(()=>R(nF).map(()=>spp[next(5)]));
 const s=(i,B)=>dim(L.reduce((acc,row,j)=>B&(1<<j)?join(acc,row[i]):acc,0));
 let direct=new Map([[key(R(nF*k).map(()=>0)),R(nF*k).map(()=>0)]]);
 for(const row of L){
  const D=new Map(direct);
  for(const span of direct.values())for(let i=0;i<nF*k;i++)for(const b of [1,2,4]){
   if(!(row[i%nF]&b)||(span[i]&b))continue;
   const a=span.slice();a[i]=join(a[i],b);D.set(key(a),a);
  }
  direct=D;
 }
 const assigned=Math.max(...Array.from(direct.values(),s=>s.reduce((z,x)=>z+dim(x),0)));
 const cut=Math.min(...R(1<<n).map(B=>n-pc(B)+k*R(nF).reduce((z,i)=>z+s(i,B),0)));
 A(assigned===cut,"direct actual vector assignment vs direct-sum Rado cut");
 for(let T=0;T<=all;T++){
  const mins=R(nF).map(i=>{let best=[Infinity,0];for(let B=T;;B=(B-1)&T){let x=pc(T^B)+s(i,B);if(x<best[0])best=[x,B];if(!B)break;}return best;});
  const B=mins.reduce((z,[_,y])=>z&y,T);
  A(mins.reduce((z,[ri],i)=>z+s(i,all)-ri,0)<=R(nF).reduce((z,i)=>z+s(i,all)-s(i,B),0)-pc(T^B),"intersection sign");
  deficits++;
 }
 cases++;
}
function permute(v){return v.length?v.flatMap((x,j)=>permute(v.filter((_,l)=>l!==j)).map(t=>[x,...t])):[[]];}
const S4=permute(R(4)),pid=R(4),prod=(a,b)=>b.map(x=>a[x]), pinv=a=>R(4).map(i=>a.indexOf(i));
const conj=(g,H)=>Array.from(new Set(H.map(h=>key(prod(prod(g,h),pinv(g)))))).sort().join(";");
const P2=close(pid,[[1,2,3,0],[2,1,0,3]],prod,key),P3=close(pid,[[1,2,0,3]],prod,key);
const syl=[P2,P3].map(H=>new Set(S4.map(g=>conj(g,H))).size);
A(P2.length===8&&P3.length===3&&key(syl)==="3,4","S4 no normal Sylow");
console.log({nonabelianExactRanks:rr,independentVectorAssignments:cases,intersectionChecks:deficits,explicit28Colours:labels.length,actualCommonVertices:vertices,S4SylowConjugates:syl});