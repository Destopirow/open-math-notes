'use strict';
/* node check-common-step.cjs. Integer finite-circle fixtures, no packages. */
function audit(){
 const yes=(ok,msg)=>{if(!ok)throw Error(msg);};
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), mod=(i,n)=>(i%n+n)%n;
 const add=(x,y)=>x.map((v,j)=>v+y[j]),neg=x=>x.map(v=>-v),sub=(x,y)=>add(x,neg(y));
 const shift=(x,s)=>x.map((_,i)=>x[mod(i-s,x.length)]),mul=(x,c)=>x.map(v=>BigInt(c)*v);
 const rows=[[0,1],[0,1,2],[0,3,-2],[0,2,4,6],[0,-3,2,7],[0,1,2,3,4],[0,7,3,-4,2],[0,2,-4,3,1,6]];
 const out={status:'PASS',operatorEliminationCells:0,productCesaroCells:0,completeGainAverageCells:0,noncoprimeOrbitCells:0,exactJetCancellations:0,integerGainPolynomialFactors:0,bracketFixtures:0,matchedReturnBounds:0};
 for(const a of rows){const m=a.length,p=m-1;
  // Signed divided-difference vector over the integer slopes.
  let den=a.map((x,j)=>a.reduce((b,y,l)=>l===j?b:b*BigInt(x-y),1n)),D=den.reduce((v,d)=>v*d,1n),v=den.map(d=>D/d);
  for(let r=0;r<p;r++){yes(v.reduce((z,c,j)=>z+c*BigInt(a[j])**BigInt(r),0n)===0n,'cancellation jet');out.exactJetCancellations++;}
  for(let b=-9;b<=9;b++)if(b!==0){
   let ex=a.map(x=>x*b),lo=Math.min(...ex),hi=Math.max(...ex),coef=Array(hi-lo+1).fill(0n);
   ex.forEach((e,j)=>coef[e-lo]+=v[j]);
   for(let r=0;r<p;r++){// Synthetic polynomial division by (x-1), exact over Z.
    let y=Array(coef.length-1).fill(0n);y[y.length-1]=coef[coef.length-1];
    for(let i=y.length-2;i>=0;i--)y[i]=coef[i+1]+y[i+1];
    yes(coef[0]+y[0]===0n,'finite gain does not have required common zero order');coef=y;out.integerGainPolynomialFactors++;}
   yes(coef.reduce((z,t)=>z+t,0n)!==0n,'order unexpectedly exceeds p');
  }
  for(const N of [11,13,16,21,31])for(const u of [1,5])if(gcd(N,u)===1){
   const zero=Array(N).fill(0n),mass=a.map((x,j)=>zero.map((_,i)=>BigInt((i*i*(j+1)+2*i*j+3*x*i+37*j+751)%29-14)));
   const S=a.map((_,b)=>mass.reduce((t,v,j)=>add(t,shift(v,b*a[j]*u)),zero));
   for(let g=0;g<m;g++){
    const oth=a.filter((_,j)=>j!==g),ds=oth.map(x=>Math.abs(x-a[g]));
    // Forward eliminate directly on observed rows: U_b <- U_(b+1)-T^a_l U_b.
    let U=S;for(const l of oth)U=U.slice(1).map((r,j)=>sub(r,shift(U[j],l*u)));
    let oracle=mass[g];for(const l of oth)oracle=sub(shift(oracle,a[g]*u),shift(oracle,l*u));
    yes(U.length===1&&U[0].every((x,i)=>x===oracle[i]),'elimination identity');out.operatorEliminationCells+=N;
    if(ds.every(d=>gcd(d,N)===1)){
     let avg=zero;
     for(let b=0;b<N;b++){let s=mass.reduce((t,x,j)=>add(t,shift(x,b*(a[j]-a[g])*u)),zero);avg=add(avg,s);}
     const M=mass.reduce((t,x,j)=>j===g?t:t+x.reduce((y,v)=>y+v,0n),0n);
     yes(avg.every((val,j)=>val===BigInt(N)*mass[g][j]+M),'all-gains demodulated mean');out.completeGainAverageCells+=N;
    }
    for(const q of [2,3,5,8]){
     let lhs=mass[g],rhs=mass[g];
     for(const d of ds){
      let av=zero;
      for(let j=0;j<q;j++)av=add(av,shift(lhs,j*d*u));
      lhs=sub(mul(lhs,q),av);
      rhs=sub(rhs,shift(rhs,d*u));
     }
     for(const d of ds){
      let z=zero;for(let i=0;i<q-1;i++)z=add(z,mul(shift(rhs,i*d*u),q-1-i));rhs=z;}
     yes(lhs.every((v,i)=>v===rhs[i]),'ordered product: Cesaro polynomial vs all difference factors');out.productCesaroCells+=N;
    }
   }
  }
 }
 for(let q=2;q<=71;q++)for(let u=1;u<q;u++)if(gcd(u,q)===1)for(const d of [1,2,3,4,6,9]){
  const h=Array(q).fill(0),t=gcd(d,q);for(let j=0;j<q;j++)h[(u*d*j)%q]++;
  yes(h.every((cnt,j)=>cnt===(j%t===0?t:0)),'noncoprime rational orbit multiplicity');out.noncoprimeOrbitCells+=q;
 }
 const le=(a,b)=>a[0]*b[1]<=b[0]*a[1], min=(a,b)=>le(a,b)?a:b, ab=x=>x<0n?-x:x;
 for(const seq of [[1,1,1,1,1,1,1,2],[3,19,2,5,4],[4,1,39,3,2],[6,73,2,5],[1,3,4,2,1,3,11],[5,3,199,1,5]]){
  let P=1n,p=0n,Q=0n,q=1n;let cs=[[p,q]];
  for(const h of seq){let x=BigInt(h);[P,p]=[p,P+x*p];[Q,q]=[q,Q+x*q];cs.push([p,q]);}
  const A=p,B=q;
  for(let i=0;i<cs.length-1;i++){const [u,q]=cs[i],[,r]=cs[i+1];if(q<3n)continue;
   const e=ab(q*A-u*B);yes(e*r<=B,'continued fraction return');
   for(const d of [1n,2n,3n,4n,5n]){
    const a=q**(d+1n),z=r**(d+1n),crit=q*r**d;
    for(const t of new Set([a, (a+crit)/2n,crit,(crit+z)/2n,z])){
     const h=min([1n,q],[r**d,t]);
     let env=[1n+t,t];for(const [,j] of cs)env=min(env,[t+j**(d+1n),t*j]);
     yes(le(h,env)&&le(env,[2n*h[0],h[1]]),'denominator staircase fails');out.bracketFixtures++;
     const low=min([1n,q],[B**d,t*e**d]);
     yes(le(h,low),'return does not supply matching harmonic at order p');out.matchedReturnBounds++;
    }
   }
  }
 }
 return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(audit(),null,2));
