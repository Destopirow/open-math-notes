'use strict';
function audit(){
 const ok=(v,m)=>{if(!v)throw Error(m);},mod=(i,n)=>(i%n+n)%n;
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),T=(a,k)=>a.map((_,i)=>a[mod(i-k,a.length)]);
 const out={status:'PASS',physicalRectangularCells:0,blockExpansionCells:0,permittedSubsetSums:0,crossoverFixtures:0,edgeWindowNecessityChecks:0,finiteClosureCategories:0};
 const sets=[[0,1],[0,2,3],[0,2,-4],[0,3,7,9],[0,3,6,9],[0,-2,5,4,8]];
 function prod(inputs,fn,rec=[]){if(rec.length===inputs.length){fn(rec);return;}for(const s of inputs[rec.length])prod(inputs,fn,[...rec,s]);}
 const chunks=(j,D)=>{let a=[];for(let l=0;l<j;l+=D)a.push([l,Math.min(D,j-l)]);return a;};
 for(const n of [13,19,31])for(const s of sets){const m=s.length,p=m-1;
  const z=Array(n).fill(0n),sig=s.map((v,i)=>z.map((_,j)=>BigInt((j*j*(i+1)+11*i*j+7*j+53)%29-14)));
  const S=b=>sig.reduce((t,x,i)=>add(t,T(x,b*s[i])),z);
  for(const B of [p,p+1,2*p+1,3*p])for(let g=0;g<m;g++){
   const oth=s.map((_,i)=>i).filter(i=>i!==g),ds=oth.map(i=>s[g]-s[i]),D=Math.floor(B/p);
   for(const J of [ds.map((_,j)=>D+1+j),ds.map((_,j)=>2*D+1+j%2)]){
    let rhs=sig[g];for(let i=0;i<p;i++)rhs=sub(rhs,T(rhs,J[i]*ds[i]));
    let total=z;
    prod(J.map(j=>chunks(j,D)),boxes=>{let inc=boxes.map(x=>x[1]);
     // Apply the rectangular annihilator directly to actual rows, recording each subset gain.
     let obs=z;for(let mask=0;mask<(1<<p);mask++){
      let b=0,a=0,sgn=1n;
      for(let l=0;l<p;l++){if(mask&(1<<l))b+=inc[l];else {a+=inc[l]*s[oth[l]];sgn=-sgn;}}
      ok(b<=B,'required control exceeds budget');out.permittedSubsetSums++;
      let K=T(S(b),a).map(x=>x*sgn);obs=add(obs,K);
     }
     // Product of (T^(h s_g)-T^(h s_l)) is sign times translated product (I-T^(h d)).
     const base=inc.reduce((t,h,l)=>t+h*s[oth[l]],0);
     const v=T(obs,-base).map(x=>p%2?-x:x);let direct=sig[g];
     for(let l=0;l<p;l++)direct=sub(direct,T(direct,inc[l]*ds[l]));
     ok(v.every((x,j)=>x===direct[j]),'real row rectangle differs from independent branch differences');out.physicalRectangularCells+=n;
     total=add(total,T(v,boxes.reduce((t,x,l)=>t+x[0]*ds[l],0)));
    });
    ok(total.every((x,i)=>x===rhs[i]),'budgeted blocks did not recover large independent increments');out.blockExpansionCells+=n;
   }
  }
 }
 const le=(x,y)=>x[0]*y[1]<=x[1]*y[0],min=(x,y)=>le(x,y)?x:y,max=(x,y)=>le(x,y)?y:x;
 for(const a of [[1,1,1,1,1,1,2,4],[3,91,1,7,2],[5,2,499,3],[2,3,5,1,3,13],[3,1,9,2,1,17]]){
  let q=1n,Q=0n,qs=[q];for(const h of a){[Q,q]=[q,Q+BigInt(h)*q];qs.push(q);}
  for(const p of [1n,2n,3n,4n])for(const B of [p,p+4n,19n*p,173n])for(const t of [5n,34n,301n,4031n,90001n]){
   let E=null,U=null;for(const q of qs){
    let den=q*t*(B**p), e=[t*(B**p)+q**(p+1n),den],u=[t*(B**p)+q*(B+q)**p,den];
    E=E?min(E,e):e;U=U?min(U,u):u;}
   const bound=max([1n,t],E);
   ok(le(bound,U)&&le(U,[(1n+2n**p)*bound[0],bound[1]]),'finite-gain crossover algebra');
   out.crossoverFixtures++;
   if(p===1n)for(const C of [2n,7n,37n,121n]){
    if(le(E,[C,t])){ok(qs.some(q=>C*q>=t&&q<=C*B),'edge window forced by linear budget');out.edgeWindowNecessityChecks++;}}
  }
 }
 // Actual J at an anchored rational alias and nearby non-root rational unit phases: compute the
 // mean TV cost for all finite gains in the fixture by exact integer chord inequalities.
 const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
 function comp(x,y,d){let g=gcd(gcd(x,y),d);return[x/g,y/g,d/g];}
 const mul=(x,y)=>comp(x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0],x[2]*y[2]);
 const l1d=(a,b)=>[abs(a[0]*b[2]-b[0]*a[2])+abs(a[1]*b[2]-b[1]*a[2]),a[2]*b[2]];
 for(const n of [35n,71n,101n]){
  const I=[1n,0n,1n],z=[0n,1n,1n],near=mul(z,comp(n*n-1n,2n*n,n*n+1n)),eta=l1d(z,near);let za=I,zb=I;
  for(let b=0;b<=64;b++){
   // First two probability differences scale cos and sin by 1/20; the third cancels their sum.
   const re=za[0]*zb[2]-zb[0]*za[2],im=za[1]*zb[2]-zb[1]*za[2],den=za[2]*zb[2];
   const tv=[abs(re)+abs(im)+abs(re+im),40n*den];
   ok(le(tv,[BigInt(b)*eta[0],eta[1]]),'finite menu may not absorb nearby candidate');out.finiteClosureCategories++;
   za=mul(za,z);zb=mul(zb,near);
  }
 }
 return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(audit(),null,2));
