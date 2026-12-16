'use strict';
// Node >=16. Independent exact check with eta as a sextic generator:
// eta^6 = 3 eta^4 + 81 eta^2 + 243; lambda^2=2; z^2 computed below.
function ck(x,s){if(!x)throw Error(s);}
const baseEta=Array.from({length:11},(_,e)=>{
  const c=Array(11).fill(0n);c[e]=1n;
  for(let j=e;j>=6;j--){
    const a=c[j];c[j]=0n;c[j-2]+=3n*a;c[j-4]+=81n*a;c[j-6]+=243n*a;
  }
  return c.slice(0,6);
});
const mono=(e,l=0,z=0,c=1n)=>new Map(c?[[e+8*l+16*z,c]]:[]);
const k=x=>mono(0,0,0,BigInt(x)), I=k(1), O=k(0);
function bump(M,j,v){v+=(M.get(j)||0n);if(v)M.set(j,v);else M.delete(j);}
function add(...words){const z=new Map();for(const x of words)for(const [i,v] of x)bump(z,i,v);return z;}
function neg(a){return new Map([...a].map(([i,x])=>[i,-x]));}
const sub=(a,b)=>add(a,neg(b));
let Z2=null;
function mul(a,b){
  const r=new Map(),hi=new Map();
  for(const [i,x] of a)for(const [j,y] of b){
    const l=(i>>3&1)+(j>>3&1),z=(i>>4)+(j>>4),e=(i&7)+(j&7);
    const c=x*y*(l===2?2n:1n);
    for(let d=0;d<6;d++){
      const w=baseEta[e][d]*c;
      if(w)bump(z===2?hi:r,d+8*(l&1)+(z===1?16:0),w);
    }
  }
  if(hi.size){ck(Z2!==null,'extra radical not installed');return add(r,mul(hi,Z2));}
  return r;
}
const zero=a=>a.size===0, eq=(a,b)=>zero(sub(a,b));
const sc=(s,x)=>x.map(y=>mul(s,y)),vsum=(x,y)=>x.map((v,i)=>add(v,y[i])),
      vsub=(x,y)=>x.map((v,i)=>sub(v,y[i])),
      dot=(x,y)=>add(...x.map((v,i)=>mul(v,y[i]))),
      cross=(x,y)=>[0,1,2].map(j=>sub(mul(x[(j+1)%3],y[(j+2)%3]),mul(x[(j+2)%3],y[(j+1)%3]))),
      vzero=v=>v.every(zero);
const eta=mono(1),lambda=mono(0,1), x=neg(mul(eta,lambda));
function positive(v,s){ck(v.size&&[...v].every(([j,c])=>j<6&&c>0n),s+' exact eta-sign certificate');}
const rays={a:[I,O,O],b:[O,I,O],c:[O,O,I],d:[x,k(3),O],f:[O,k(3),eta]};
// Definitions transcribed in topological order from §3 of Voracek--Navara.
for(const s of ['ecd','gaf','heg','igh','jeh','kbi','lik','mbk','nmf','omn','pfn','qdp','rpq','sdq','tsl','ujt']){
  const [t,a,b]=s;rays[t]=cross(rays[a],rays[b]);
}
const rows=['abc','afg','bkm','cde','dqs','ehj','fnp','ghi','ikl','jtu','lst','mno','pqr'];
const N0=cross(rays.u,rays.o), r=rays.r;
const norm=v=>dot(v,v), D=dot(N0,r),N=norm(N0),R=norm(r),M=mul(N,R),
      D2=mul(D,D),Q=sub(M,D2),P=sub(mul(k(3),M),mul(k(4),D2)),twoQ=mul(k(2),Q);
for(const [j,n] of Object.entries(rays))positive(norm(n),'base norm '+j);
for(const [s,u] of Object.entries({D,N,R,Q,P}))positive(u,s);
Z2=mul(N,P);positive(Z2,'radical square');
const z=mono(0,0,1), V=vsum(vsum(sc(mul(D,N),r),sc(sub(M,mul(k(2),D2)),N0)),sc(z,cross(r,N0)));
const W=vsub(V,sc(twoQ,N0));
ck(eq(dot(V,N0),mul(Q,N))&&eq(dot(V,r),mul(twoQ,D)),'state linear constraints');
ck(eq(norm(V),mul(mul(twoQ,twoQ),N)),'state norm');
ck(eq(norm(W),norm(V))&&zero(dot(W,r)),'normal 2 nonzero and fixes r');
function applyScaled(w,v){
  const g=norm(w),t=mul(k(2),dot(w,v));
  return vsub(sc(g,v),sc(t,w));
}
ck(vzero(cross(applyScaled(W,N0),V)),'the second reflection takes normal to state ray');
const terms=new Map(), seen={},deg=Array(39).fill(0), graph=Array.from({length:39},()=>[]);let drops=0,orth=0;
for(let b=0;b<3;b++)for(let i=0;i<13;i++){
  const a=13*b+i, raw=rows[i];
  const data=[...raw].map(j=>[j,b===0?rays[j]:applyScaled(b===1?N0:W,rays[j])]);
  for(let l=0;l<3;l++)for(let h=0;h<l;h++){
    ck(zero(dot(data[l][1],data[h][1])),'every full basis exact');
    orth++;
  }
  const termsA=[];
  for(const [j,v] of data){
    ck(!vzero(v),'nonzero transformed vector');
    if(b===1&&j==='r'||b===2&&(j==='u'||j==='o')){
      ck(zero(dot(v,V)),'omitted occurrence perpendicular');drops++;continue;
    }
    let label=b+'-'+j;
    if(b<2&&(j==='u'||j==='o')||b!==1&&j==='r')label=j;
    if(!terms.has(label))terms.set(label,[]);
    terms.get(label).push([a,v]);termsA.push(v);
  }
  deg[a]=termsA.length;
  const coeff=termsA.reduce((z,v)=>mul(z,norm(v)),I);
  const output=termsA.reduce((v,w)=>applyScaled(w,v),V);
  ck(vzero(vsum(output,sc(coeff,V))),'actual local product eigenvalue');
}
for(const [j,Vs] of terms){
  ck(Vs.length===2,'exactly two incidences '+j);
  const [[a,v],[b,w]]=Vs, key=[Math.min(a,b),Math.max(a,b)].join(',');
  ck(a!==b&&!Object.hasOwn(seen,key),'simple graph');
  seen[key]=true;graph[a].push(b);graph[b].push(a);
  ck(vzero(cross(v,w)),'common edge ray');
}
const connected=new Set([0]);for(const a of connected)for(const b of graph[a])connected.add(b);
ck(connected.size===39&&terms.size===57&&drops===3&&deg.filter(d=>d===2).length===3&&deg.filter(d=>d===3).length===36,'graph counts');
// Positive exact dot certifies noncommuting C-products; N>0 already shows nonparallel.
const uv=dot(rays.u,rays.o);
ck(uv.size&&[...uv].every(([j,x])=>j>=8&&j<16&&x>0n),'nonzero u dot o');
console.log(JSON.stringify({V:connected.size,E:terms.size,drops,fullTriadOrthogonalityPairs:orth,contextEigenproducts:deg.length,degreeTwo:deg.flatMap((d,i)=>d===2?[i]:[]),signProduct:-1}));
