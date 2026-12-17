'use strict';
// Exact diagnostics, no packages or data. node audit-truncated-ball-hobson.js
function assert(x,m){if(!x)throw Error(m);}
const Z=0n,O=1n;
function detBareiss(A){A=A.map(r=>r.slice());let s=O,b=O,n=A.length;
 if(!n)return O;
 for(let j=0;j<n-1;++j){let p=j;while(p<n&&!A[p][j])p++;if(p===n)return Z;
 if(p!==j){[A[p],A[j]]=[A[j],A[p]];s=-s;}
 for(let k=j+1;k<n;++k)for(let t=j+1;t<n;++t){
 const v=A[k][t]*A[j][j]-A[k][j]*A[j][t];assert(v%b===Z,'Bareiss division');A[k][t]=v/b;}
 b=A[j][j];for(let k=j+1;k<n;k++)A[k][j]=Z;}
 return s*A[n-1][n-1];
}
function ff(d,k){let a=O;for(let j=0;j<k;j++)a*=BigInt(d-j);return a;}
const minNames=[];let harmonic=0;
for(let ell=1;ell<=64;ell++){
 const ds=[];for(let d=ell;d<=2*ell-3;d++)if(d&1)ds.push(d);
 const A=ds.map((_,i)=>ds.map(d=>ff(d,2*i+2)-ff(d,2*i+1)));
 const det=detBareiss(A);assert(det>0n,'minor failed at '+ell);harmonic++;
 if(ell>=4&&ell<=9)minNames.push([ell,det.toString()]);
}
const derivative=p=>p.slice(1).map((c,i)=>c*BigInt(i+1));
function mult(p,q){const h=Array(p.length+q.length-1).fill(Z);
 p.forEach((c,i)=>q.forEach((d,j)=>h[i+j]+=c*d));return h;}
function dop(p,A,sg){const d=derivative(p);return p.map((v,i)=>sg*v+A*(d[i]??Z));}
const fact=[O];for(let i=1;i<=100;i++)fact.push(fact[i-1]*BigInt(i));
function scaledInt(poly,lo,hi){let z=Z,L=BigInt(lo),H=BigInt(hi),fac=fact[poly.length];
 for(let j=0;j<poly.length;j++){let k=BigInt(j+1);z+=poly[j]*(H**k-L**k)*(fac/k);}
 return z;
}
function diagnostic(A,R){
 const m=Math.floor(R/A),s=2*R-2*m*A;
 const l=Math.max(0,s-A),h=Math.min(A,s);let t;
 for(let a=l+1;a+2<h;a++){
  const b=a+2,ar=s-b,br=s-a;
  if(!(b<ar||br<a))continue;
  const bad=Array.from({length:m+1},(_,j)=>[-A,0,A].some(x=>a+2*j*A-R<=x&&x<=b+2*j*A-R)).some(Boolean);
  if(!bad){t=a;break;}
 }
 assert(t!==undefined,'no legal sample interval');
 const p=m+7;let xi=[O];for(let j=0;j<p;j++)xi=mult(xi,[Z,O]);
 for(let j=0;j<p;j++)xi=mult(xi,[2n,-1n]);
 const psi=derivative(derivative(xi));const parts=[];
 for(let j=0;j<=m;j++){let q=psi;
  for(let i=0;i<j;i++)q=dop(q,BigInt(A),O);
  for(let i=j;i<m;i++)q=dop(q,BigInt(A),-O);
  if(j&1)q=q.map(x=>-x);
  assert(q.some(x=>x!==Z),'vanishing chain branch');
  parts.push([t+2*j*A-R,q]);
 }
 // On a cell cut by all aperture/interval endpoint events, G has degree <= degF+3.
 // Prove exact zero of these particular polynomial examples by degF+4 rational nodes / cell.
 const degF=parts[0][1].length-1,D=degF+5, DB=BigInt(D);
 const cuts=new Set([-R,R]);
 for(const [z] of parts)for(const b of [z,z+2])for(const sign of [-1,1])for(const delta of [-A,A]){
  const cut=sign*b+delta;if(-R<cut&&cut<R)cuts.add(cut);
 }
 const cutsSorted=[...cuts].sort((a,b)=>a-b);
 const lifted=parts.map(([z,p])=>[z*D,p.map((v,i)=>v*(DB**BigInt(degF-i)))]);
 function clipIntegral(x,z,p){
  const lo=Math.max(0,x-A*D-z),hi=Math.min(2*D,x+A*D-z);
  if(lo>=hi)return Z;
  const d=BigInt(x-z),a=BigInt(A*D);
  return scaledInt(mult(p,[a*a-d*d,2n*d,-O]),lo,hi);
 }
 // k is even, so a reflected component contributes at -x for the raw part.
 let samples=0;
 for(let c=0;c+1<cutsSorted.length;c++)for(let j=1;j<=degF+4;j++){
  const x=cutsSorted[c]*D+j;
  assert(x<cutsSorted[c+1]*D,'outside cell');
  let G=Z;for(const [z,p] of lifted)G+=clipIntegral(x,z,p)-clipIntegral(-x,z,p);
  assert(!G,'nonzero raw-convolution sample at '+x+'/'+D);samples++;
 }
 return {R_over_a:R+'/'+A,chainLength:m+1,residue:[t,t+2],cells:cutsSorted.length-1,samples};
}
const cases=[20,48,84,160,165,190,375].map(R=>diagnostic(60,R));
console.log(JSON.stringify({harmonicDegrees:harmonic,determinants4through9:minNames,
 exponentCases:cases,totalMeasurementSamples:cases.reduce((a,b)=>a+b.samples,0)}));
