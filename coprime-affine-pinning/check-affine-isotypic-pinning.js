// Exact F_p regressions for scalar and nonscalar affine co-rank budgets.
const A=x=>{if(!x)throw Error("assert")};
const m=(x,p)=>((x%p)+p)%p;
function omega(n){let u=0,v=0;for(let p=2;p<=n;p++)if(n%p===0){v++;while(n%p===0){u++;n/=p}}return [u,v]}
function ilog(x,p){let n=0;while(x>1){A(x%p===0);n++;x/=p}return n}
function rank(R,p){if(!R.length)return 0;R=R.map(z=>z.slice());let n=0;for(let j=0;j<R[0].length;j++){let i=n;while(i<R.length&&!R[i][j])i++;if(i===R.length)continue;[R[i],R[n]]=[R[n],R[i]];let iv=1;while(m(iv*R[n][j],p)!==1)iv++;
for(let i=n+1;i<R.length;i++){const q=m(iv*R[i][j],p);if(q)for(let k=j;k<R[i].length;k++)R[i][k]=m(R[i][k]-q*R[n][k],p)}n++;}return n}
function create(p,d){
 const one=Array(d).fill(1),zero=Array(d).fill(0),I=[...one,...zero],a=g=>g.slice(0,d),b=g=>g.slice(d),key=g=>g.join(",");
 const times=(g,h)=>[...a(g).map((x,i)=>m(x*h[i],p)),...b(g).map((x,i)=>m(x+g[i]*h[d+i],p))];
 const inv=g=>{const u=a(g).map(x=>{for(let j=1;j<p;j++)if(m(x*j,p)===1)return j;throw Error("unit")});return [...u,...b(g).map((x,i)=>m(-x*u[i],p))]};
 function datum(S){
  const G=S.map(g=>times(g,inv(S[0]))),pts=[I],seen=new Set([key(I)]);
  for(let i=0;i<pts.length;i++)for(const g of G){const z=times(pts[i],g),s=key(z);if(!seen.has(s)){seen.add(s);pts.push(z)}}
  const C=new Map(),U=[];for(const g of pts){C.set(key(a(g)),a(g));if(a(g).every(x=>x===1))U.push(b(g))}
  const cs=[...C.values()];A(pts.length===U.length*cs.length);
  return {cs,U,size:pts.length,id:pts.map(key).sort().join(";"),coset:pts.map(g=>key(times(g,S[0]))).sort().join(";")};
 }
 function check(S,T){
  const H=datum(S),J=datum(T),types=new Map(),an=inv(S[0]);for(let i=0;i<d;i++){const ky=H.cs.map(v=>v[i]).join(",");if(!types.has(ky))types.set(ky,[]);types.get(ky).push(i);}
  let co=0;for(const F of types.values()){const i=F[0],cols=L=>L.map(g=>{let h=times(g,an);return [1,h[i],...F.map(j=>h[d+j])]});
   const rh=rank(cols(S),p),rt=rank(cols(T),p),ph=rank(H.U.map(v=>F.map(j=>v[j])),p),pt=rank(J.U.map(v=>F.map(j=>v[j])),p);
   A(rh===1+Number(H.cs.some(v=>v[i]!==1))+ph);A(rt===1+Number(J.cs.some(v=>v[i]!==1))+pt);co+=rh-rt;
  }
  const move=C=>a(I).map((_,j)=>C.some(x=>x[j]!==1)?1:0).reduce((x,y)=>x+y,0);
  const q=ilog(H.U.length/J.U.length,p)+move(H.cs)-move(J.cs);
  A(co<=q);if(co===0&&H.cs.length===J.cs.length)A(H.size===J.size);return {H,J,co};
 }
 function pin(L,k){
  const m=L.length,sz=1<<m,G=[],K=[];let best=sz-1,b=m;
  for(let i=1;i<sz;i++){let S=[];for(let j=0;j<m;j++)if(i>>j&1)S.push(L[j]);let h=datum(S);G[i]=h;K[i]=1+ilog(h.U.length,p)+Number(h.cs.length>1);if(S.length>=k*K[i]&&S.length<b){b=S.length;best=i}}
  A(b>=k*K[best]);let c=[];for(let j=best;j;j=(j-1)&best)if(G[j].id===G[best].id&&G[j].coset===G[best].coset)c.push(j);
  const go=(pos,mask,k)=>{if(!k)return true;for(let i=pos;i<c.length;i++)if(!(c[i]&mask)&&go(i+1,mask|c[i],k-1))return true;return false};A(go(0,0,k));
 }
 return {datum,check,pin};
}
let state=124329;const R=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%n};
const g=create(3,2), id=[1,1,0,0],gx=[1,1,1,0],gy=[1,1,0,1],ax=[2,1,0,0],ay=[1,2,0,0],diag=[2,2,0,0],gd=[1,1,1,1];
const S=[id,gx,gy,ax,ay,diag,gd],T=[id,diag,gd],v=g.check(S,T);
A(v.H.size===36&&v.J.size===6&&v.co===0);A(g.check(S,[id,ax,ay,gy]).co===1);
let n=2;for(const [p,d] of [[3,1],[5,1],[7,1],[3,2],[5,2],[3,3]]){
 const g=create(p,d), rg=()=>[...Array.from({length:d},()=>1+R(p-1)),...Array.from({length:d},()=>R(p))];
 for(let j=0;j<250;j++){const S=Array.from({length:3+R(5)},rg),T=S.filter(()=>R(2));g.check(S,T.length?T:[S[0]]);n++;}
}
const h=create(3,1),e=[];for(let a=1;a<=2;a++)for(let b=0;b<3;b++)e.push([a,b]);
function* lists(n,m,lo=0,x=[]){if(!m)yield x;else for(let i=lo;i<n;i++)yield* lists(n,m-1,i,[...x,i])}
let packs=0;for(const L of lists(6,6)){h.pin(L.map(i=>e[i]),2);packs++}
console.log(n+" exact rank/co-rank checks; "+packs+" exhaustive sharpened AGL(1,3) multiset packs.");
