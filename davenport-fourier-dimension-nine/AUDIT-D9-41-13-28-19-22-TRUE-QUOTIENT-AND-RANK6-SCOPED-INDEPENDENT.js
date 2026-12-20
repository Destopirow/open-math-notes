
'use strict';
const I=n=>Array.from({length:n},(_,i)=>i);
const sum=x=>x.reduce((s,n)=>s+n,0), parity=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return 0x6996>>>(x&15)&1;};
const sign=(h,x)=>1-2*parity(h&x), orbitId=(x,y)=>x.join(',')+':'+y.join(',');
const C=(n,m)=>m>n||m<0?0:m===2?n*(n-1)/2:0;
const eq=(a,b)=>a.length===b.length&&a.every((x,j)=>x===b[j]);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function trans(A){
 const B=A.slice();for(let j=1;j<A.length;j*=2)for(let k=0;k<A.length;k+=2*j)for(let x=0;x<j;x++){
  const u=B[k+x],v=B[k+x+j];B[k+x]=u+v;B[k+x+j]=u-v;
 }return B;
}
function inv(A){
 const B=trans(A),n=A.length;
 if(B.some(x=>x<0||x%n))return null;
 return B.map(x=>x/n);
}
function profile(m,n){
 const L=(m*n-202)/3, pairs=[], Z=[[],[]], fixed=(a,b)=>pairs.filter(x=>x.p===a);
 for(let p=-m;p<=m;p+=2)for(let q=-n;q<=n;q+=2){
  const k=(p*p+4*p*q+q*q-37)/6,w=(L-k)/2;
  if(Number.isInteger(w)&&w>=0&&w<=L)pairs.push({p,q,k,w});
 }
 const zero=pairs.filter(r=>r.w===0);
 function groups(rows,moved,key){
  const t=[[],[]];
  for(let r of rows)t[((moved-r[key])/2)%2].push([r[key],r.k]);
  return t;
 }
 const byP=groups(fixed(m),n,'q'),byQ=groups(pairs.filter(x=>x.q===n),m,'p');
 return {m,n,L,all:pairs.length,zero,byP,byQ};
}
function signedCube(d,w, M,L, R){
 const n=1<<d, A=Array(n).fill(0),H=Array(n).fill(0),out=[];
 const sigA=Array(n).fill(M),sigH=Array(n).fill(L);
 function go(j){
  if(j===n){
   if(sigA.some(x=>x<0||x%n)||sigH.some(x=>x<0||x%n))return;
   const B=sigA.map(x=>x/n),K=sigH.map(x=>x/n);
   if(sum(B)!==M||sum(K)!==L||!eq(trans(B),A)||!eq(trans(K),H))throw Error('wrong actual inverse');
   const x=B.reduce((s,k,j)=>s^(k%2?j:0),0);if(x!==w)throw Error('wrong true projected XOR');
   out.push({B,K,q:A.slice(),k:H.slice()});return;
  }
  for(const [a,b] of R[parity(j&w)]){
   A[j]=a;H[j]=b;
   for(let x=0;x<n;x++){const z=sign(j,x);sigA[x]+=z*a;sigH[x]+=z*b;}
   go(j+1);
   for(let x=0;x<n;x++){const z=sign(j,x);sigA[x]-=z*a;sigH[x]-=z*b;}
  }
 }
 A[0]=M;H[0]=L;go(1);return out;
}
function allLinear(d){
 const n=1<<d,A=[];
 function go(v){
  if(v.length===n){A.push(v);return;}
  for(let x=1;x<n;x++)if(!v.includes(x))go(v.concat(v.map(y=>y^x)));
 }
 go([0]);return A;
}
function quotientOrbits(V,d,w){
 const G=allLinear(d).filter(x=>x[w]===w),C=new Set(V.map(x=>orbitId(x.B,x.K))),seen=new Set(),out=[];
 for(const a of V){
  const k=orbitId(a.B,a.K);if(seen.has(k))continue;
  const u=new Set(G.map(g=>orbitId(g.map(x=>a.B[x]),g.map(x=>a.K[x]))));
  if([...u].some(x=>!C.has(x)||seen.has(x)))throw Error('lost true common orbit');
  u.forEach(x=>seen.add(x));out.push({...a,orbit:u.size});
 }
 if(seen.size!==C.size||C.size!==V.length)throw Error('not a partition of actual complete labelled pool');
 return {group:G.length,out};
}
function pairMass(P,Q,L){
 const n=P.length,k=512/n,A=[];
 for(let t=0;t<n;t++){
  let v=0;
  if(t===0){for(let i=0;i<n;i++)v+=C(P[i],2)+C(Q[i],2);}
  else for(let i=0;i<n;i++)if(i<(i^t))v+=P[i]*P[i^t]+Q[i]*Q[i^t];
  for(let i=0;i<n;i++)v+=2*P[i]*Q[i^t];
  A.push((v-2*(k-Number(t===0)))/3);
 }
 if(A.some(x=>x<0||!Number.isInteger(x))||sum(A)!==L)return null;
 const check=trans(P).map((v,i)=>{const a=trans(Q)[i];return (v*v+4*v*a+a*a-37-2048*Number(i===0))/6;});
 if(!eq(trans(A),check))throw Error('aggregate DC or mixed ordering');
 return A;
}
function inlet(){
 const a=profile(13,28),b=profile(19,22);
 const low=[signedCube(4,8,a.n,a.L,a.byP),signedCube(3,4,b.m,b.L,b.byQ)];
 const correctedP19=[{d:4,w:8},{d:3,w:0},{d:3,w:4},{d:2,w:0},{d:2,w:2}].map(z=>({...z,rows:signedCube(z.d,z.w,b.n,b.L,b.byP)}));
 const wrongP19=signedCube(2,2,b.n,b.L,[b.byP[1],b.byP[0]]);
 if(a.zero.length||b.zero.length||low.some(x=>x.length)||wrongP19.length||correctedP19.at(-1).rows.length!==2)throw Error('low-rank and parity audit');

 function case88({m,n,L,byP,byQ}){
  const o=[];
  for(const x of byQ.flat())for(const y of byP.flat()){
   const p=(m-x[0])/2,q=(n-y[0])/2;
   const K=pairMass([m-p,p,0,0],[n-q,0,q,0],L);
   if(K)o.push([p,q,K]);
  }
  return o.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 }
 const flat=[case88(a),case88(b)];
 if(!same(flat,[[[10,14,[20,18,8,8]],[11,16,[12,10,0,32]]],[[11,13,[29,10,23,10]],[13,14,[18,10,8,36]]]]))throw Error('wrong true axial mass table '+JSON.stringify(flat));
 const rank7=signedCube(2,0,b.m,b.L,b.byQ).concat(signedCube(2,2,b.m,b.L,b.byQ)), r7={q:rank7.length,checks:0,out:[]};
 for(const A of rank7)for(const y of b.byP.flat()){
  const m=(b.n-y[0])/2,K=pairMass(A.B.concat([0,0,0,0]),[b.n-m,0,0,0,m,0,0,0],b.L);r7.checks++;
  if(K)r7.out.push([A.B,m,K]);
 }
 if(r7.out.length)throw Error('19/22 rank(P,Q)=(8,7) survivors');
 const z=signedCube(3,0,a.n,a.L,a.byP),nz=signedCube(3,4,a.n,a.L,a.byP);
 const v0=quotientOrbits(z,3,0),v1=quotientOrbits(nz,3,4);
 const expectations=[
  [[1,4,3,4,3,4,5,4],[6,8,0,8,0,8,16,8]],
  [[2,3,3,4,3,4,4,5],[14,0,0,8,0,8,8,16]],
  [[3,4,3,4,3,4,3,4],[22,8,0,8,0,8,0,8]]
 ];
 function matches(a,t,w){
  return allLinear(3).filter(g=>g[w]===w).some(g=>eq(g.map(x=>a.B[x]),t[0])&&eq(g.map(x=>a.K[x]),t[1]));
 }
 if(v0.out.length!==3||!expectations.every(t=>v0.out.some(x=>matches(x,t,0)))||v1.out.length!==1||!matches(v1.out[0],[[0,3,3,3,7,4,4,4],[0,1,1,1,30,7,7,7]],4))throw Error('actual true rank6 mass types');
 return {a,b,low:low.map(a=>a.length),correctedP19,wrongP19:wrongP19.length,flats:flat,r7,v0,v1,counts:[z.length,nz.length],expectations};
}

const signed=m=>I(m+1).map(i=>2*i-m);
const widthP=signed(13);
function signedRows(Q,K,a, keep=null){
 const c=Array(8).fill(0), C=Q.map(signed);C[0]=[a];
 if(keep)for(const [i,t] of Object.entries(keep))C[i]=t.filter(x=>C[i].includes(x));
 const out=[];
 function go(j,S){
  if(j===8){
   const b=trans(c),sq=b.map(x=>x*x);
   for(const p of widthP){
    const val=p*p+4*p*a+S-37;
    if(val%6||Math.abs(val/6)>K[0]||((val/6-K[0])%2))continue;
    const k=b.map((x,i)=>p*p+4*p*x+sq[i]-37);
    if(k.some(x=>x%6))continue;
    const z=trans(k.map(x=>x/6));
    if(z.some((x,i)=>x%8||Math.abs(x/8)>K[i]||((x/8-K[i])%2)))continue;
    const v=z.map(x=>x/8);
    if(v[0]!==val/6)throw Error('central sign table does not match true character average');
    for(let i=1;i<8;i++){
     let u=(2*p+a)*c[i];for(let j=1;j<8;j++)if((j^i)>j)u+=c[j]*c[j^i];
     if(u!==3*v[i])throw Error('common exterior source signs differ after true inversion');
    }
    out.push({p,c:c.slice(),v});
   }
   return;
  }
  for(const x of C[j]){c[j]=x;go(j+1,S+x*x);}
 }
 go(0,0);return out;
}
function inspect(){
 const Q=[1,4,3,4,3,4,5,4],K=[6,8,0,8,0,8,16,8], A=signedRows(Q,K,1),
 B=signedRows([2,3,3,4,3,4,4,5],[14,0,0,8,0,8,8,16],2),
 Z=signedRows([0,3,3,3,7,4,4,4],[0,1,1,1,30,7,7,7],0);
 function bins(H){
  const o={};for(const r of H){o[r.p]=(o[r.p]??0)+1;}
  return Object.entries(o).sort((a,b)=>a[0]-b[0]).map(([p,n])=>[+p,n]);
 }
 function vals(rows,key){return [...new Set(rows.map(key))].sort((a,b)=>a-b);}
 const init=[2,4].map(i=>A.filter(x=>x.p===-3&&x.c[i]===3)), some=init.map(x=>x.length);
 const s0=A.filter(x=>Math.abs(x.c[6])===5), v0=vals(s0,x=>x.p), equal=A.filter(x=>x.p===-3&&x.c[2]===3&&x.c[4]===3&&x.c[6]===5);
 if(some.join()!=='16,16'||init.some(x=>x.some(r=>Math.abs(r.c[6])!==5))||v0.join()!=='-3,-1,1'||equal.length!==8||equal.some(({c,v})=>c[1]!==c[7]||c[3]!==c[5]||Number(c[1]!==0)+Number(c[3]!==0)!==1||v[0]!==2*(Math.abs(c[1]+c[3])-1)))throw Error('one-central shared-carrier finite signs');
 const table={};for(const r of A){const z=[r.v[0],Math.abs(r.c[6])].join(':');(table[z]??=new Set()).add(r.p);}
 const show=Object.fromEntries(Object.entries(table).sort().map(([k,v])=>[k,[...v].sort((a,b)=>a-b)]));
 const tt={'6:3':[5],'2:3':[1],'-2:1':[-5,-1],'-6:1':[-1],'2:1':[-1,3]};
 if(!Object.entries(tt).every(([k,x])=>eq(show[k]??[],x)))throw Error('wrong terminal low-row table');
 const peaks={};
 for(let p of [-5,5])peaks[p]=[...new Set(A.filter(r=>r.p===p).map(r=>[r.v[0],Math.abs(r.c[6])].join(':')))];
 if(peaks[-5].join()!=='-2:1'||peaks[5].join()!=='6:3'||vals(A,x=>x.p).join()!=='-5,-3,-1,1,3,5'||vals(B,x=>x.p).join()!=='-3,-1,1'||Z.some(x=>Math.abs(x.p)>3))throw Error('wrong complete sign peaks');
 const phase=inv([13,-3,-3,-3,-3,-3,1,1]);
 if(!eq(phase,[0,2,1,2,1,2,3,2]))throw Error('distinct carriers odd overlap quotient');
 const coarse=[];
 for(const a of [2,6])for(const b of [2,6])for(const c of [2,6]){
  const n=Number(a===6)+Number(b===6)+Number(c===6),k=inv([6,a,b,c]);
  if(k&&n>0)coarse.push({k,signs:[a,b,c]});
 }
 if(!same(coarse.map(x=>x.k),[[4,0,0,2],[4,2,0,0],[4,0,2,0],[6,0,0,0]]))throw Error('coarse K0 patterns');
 const extension={scans:0,negative:0,positive:0,negativeSums:{},cases:[]};
 for(const [u,v] of [[6,0],[4,2]])for(const x of signed(u))for(const y of signed(v))for(const b of [1,3,5]){
  const H=[x+y,x+y,x-y,x-y], allowed=H.map(x=>show[x+':'+b]??[]);let signs=Array(4).fill(0), n=0,neg=0,pos=0;
  function go(i,s){
   if(i===4){
    if(Math.abs(s)!==4)return;extension.scans++;n++;
    if(signs.includes(5)){extension.positive++;pos++;}
    if(signs.includes(-5)){extension.negative++;neg++;extension.negativeSums[s]=(extension.negativeSums[s]??0)+1;}
    return;
   }
   for(let p of allowed[i]){signs[i]=p;go(i+1,s+p);}
  }
  go(0,0);if(n)extension.cases.push({u,v,x,y,b,n,neg,pos});
 }
 if(extension.positive!==0||Object.keys(extension.negativeSums).join()!=='-4'||!extension.negative)throw Error('terminal true shared extension sign bound');
 let parityTest={sets:0,evenCompatible:0};
 for(let i=1;i<32;i++)for(let j=i+1;j<32;j++)for(let k=j+1;k<32;k++)for(let l=k+1;l<32;l++){
  parityTest.sets++;if(I(31).every(h=>(20-[i,j,k,l].reduce((z,v)=>z+sign(v,h+1),0))%8===0))parityTest.evenCompatible++;
 }
 if(parityTest.evenCompatible)throw Error('even real autocorrelation incompatibility');
 return {one:{count:A.length,bins:bins(A),first:some,magnitudeFive:v0,equal,table:show,peaks,phase,coarse,extension},two:{count:B.length,bins:bins(B)},nonzero:{count:Z.length,bins:bins(Z)},parityTest};
}

function correctedProof(){
 const R=profile(19,22);
 if(!R.byP[0].every(([q,k])=>k===10*q+44)||!R.byP[1].every(([q,k])=>k===12*q+54))throw Error('wrong physical parity class affine relations');
 const Q=inverseSigned([22,-6,-6,-6]),K=inverseSigned([72,-16,-16,-16]);
 const antiAt0=Array.from({length:Q[0]+1},(_,x)=>12*(2*x-Q[0])+54);
 if(K[0]!==6||!same(antiAt0,[42,66])||antiAt0.some(x=>Math.abs(x)<=K[0]))throw Error('the actual omega cut should fail at order four parent');
 return {plusRelation:[10,44],minusRelation:[12,54],largestFixedQuotient:{Q,K,antiAt0},wrongGate:"FAIL",necessaryRankP:7,necessaryRankQ:7};
}
function inverseSigned(A){const B=inv(A);if(B===null)throw Error('bad exact verified inverse');return B;}
console.log(JSON.stringify({inlet:inlet(),correction:correctedProof(),physicalRank6:inspect()}));
