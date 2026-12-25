'use strict';
function main() {
 const assert=(x,s)=>{if(!x)throw Error(s)},ab=x=>x<0n?-x:x, max=(a,b)=>a>b?a:b;
 const O=[0n,0n],I=[1n,0n],add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-c,b-d],
 mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],sc=([a,b],k)=>[a*k,b*k],mag=([a,b])=>a*a+b*b,eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const stat={circleGeometries:0,annihilatedRows:0,certifiedHigherPowers:0,nonzeroHigherPowers:0,positiveEnvelopes:0,degreeFourRows:0,degreeThreeRows:0,nearMotionSegments:0,substitutionRoots:0,missingSmallMassTerms:0,retainedLightRows:0,ignoredLightLeverage:0,scaleSwitches:0,apertureNoiseDominates:0,farMotionDominates:0,balancedRivalRadius:0,asymptoticWitnessScales:0};
 function point(t){ // stereographic parameter +/-1/t, t signed
  let a=t*t-1n,b=2n*t,d=t*t+1n;return [[a,b],d];}
 function complexCase(B,un,vn,rn){ // t1=1/un,t2=2/un,tfar=1/vn,trival=-1/rn
  let fs=[[I,1n],point(un),point(un/2n),point(vn),point(-rn)],S=fs.reduce((a,v)=>a*v[1],1n),x=fs.map(([v,q])=>sc(v,S/q));
  for(const v of x)assert(mag(v)===S*S,'unit circle');
  let vand=I;for(let i=1;i<5;i++)for(let j=0;j<i;j++)vand=mul(vand,sub(x[i],x[j]));
  assert(mag(vand)>0n,'distinct');
  let c=x.map((_,skip)=>{let v=skip%2?[-1n,0n]:I;for(let i=1;i<5;i++)if(i!==skip)for(let j=0;j<i;j++)if(j!==skip)v=mul(v,sub(x[i],x[j]));return v});
  let homogeneous=[I,...Array(B-4).fill(O)];for(const xi of x)for(let j=1;j<=B-4;j++)homogeneous[j]=add(homogeneous[j],mul(xi,homogeneous[j-1]));
  let powers=x.map(()=>I);
  for(let b=0;b<=B;b++){let z=c.reduce((v,cj,i)=>add(v,mul(cj,powers[i])),O);
    if(b<4){assert(eq(z,O),'not annihilated');stat.annihilatedRows++}else{
      assert(eq(z,mul(vand,homogeneous[b-4])),'five-node polynomial identity');
      let bin=BigInt(b)*BigInt(b-1)*BigInt(b-2)*BigInt(b-3)/24n;
      let limit=bin*S**BigInt(b-4);assert(mag(z)<=mag(vand)*limit*limit,'higher harmonic exceeds budget');
      stat.certifiedHigherPowers++;if(mag(z))stat.nonzeroHigherPowers++;
    }powers=powers.map((v,i)=>mul(v,x[i]));
  }
  // With a common denominator W this explicitly specifies a real positive
  // chart mass vector in both worlds, keeping each harmonic <= mass/2.
  let norm=v=>ab(v[0])+ab(v[1]),w=c.slice(0,4).map(v=>2n*norm(v));w[3]=max(w[3],2n*norm(c[4]));
  let W=w.reduce((a,b)=>a+b,0n);assert(W>0n&&w.slice(0,3).every((t,i)=>t>=2n*norm(c[i]))&&w[3]>=2n*norm(c[4]),'common positive baseline');
  // The predicted remote/heavy amplitude ratio is (u/r)^2, up to constants.
  const lo=w[3]*un*un,hi=norm(c[0])*rn*rn;assert(lo<=1000n*hi&&hi<=1000n*lo,'light scale');
  stat.positiveEnvelopes++;stat.circleGeometries++;
 }
 for(let B of [4,6,12,25,48,77])for(let vn of [12n,31n,64n])for(let mult of [1n,2n,4n]){let rn=vn*mult,un=rn*16n;complexCase(B,un,vn,rn);}
 // Exact real rational cardinal tests on an embedded line. Values of roots
 // below are integer scaled (the common denominator cancels in their ratios).
 for(let U of [1,2,4,7])for(let V of [48,81,128])for(let s of [8,16,25,38])
 for(let gi=0;gi<3;gi++)for(let typ of [0,1,2,3])for(let xf of [-50,-12,0,6,27,100]){
   if(s<2*U||3*s>2*V)continue;
   let near=[-U,0,U],g=near[gi],f=g+V,remote=g+xf;
   let yy=near.map((z,i)=>i===gi?z+U:(typ&(1<<(i<gi?i:i-1)))?z+15*U:z+U);
   let roots=[];near.forEach((z,i)=>{if(i!==gi){let big=Math.abs(yy[i]-z)>8*U;roots.push(big?yy[i]:z);if(big)stat.substitutionRoots++;}});
   roots.push(f);let fourth=Math.abs(remote-g)>=s;if(fourth)roots.push(remote);
   if(fourth)stat.degreeFourRows++;else stat.degreeThreeRows++;
   let den=roots.reduce((v,z)=>v*BigInt(g-z),1n),nAt=x=>roots.reduce((v,z)=>v*BigInt(x-z),1n);
   assert(den!==0n,'cardinal denominator');
   let der=x=>roots.reduce((v,_,i)=>v+roots.reduce((t,z,j)=>j===i?t:t*BigInt(x-z),1n),0n);
   for(let i=0;i<3;i++){
     if(Math.abs(yy[i]-near[i])>8*U){assert(nAt(yy[i])===0n,'missed rival replacement');stat.missingSmallMassTerms++;continue}
     for(let x=Math.min(near[i],yy[i]);x<=Math.max(near[i],yy[i]);x++){
       assert(ab(nAt(x))<=300n*ab(den),'local near range');
       assert(BigInt(U)*ab(der(x))<=300n*ab(den),'local near slope');stat.nearMotionSegments++;
     }
   }
   assert(nAt(f)===0n,'far truth not killed');
   if(fourth){assert(nAt(remote)===0n,'fourth root not used');stat.retainedLightRows++;}
   else {assert(BigInt(U*U)*ab(nAt(remote))<=32n*BigInt((s+U)**2)*ab(den),'light leverage');stat.ignoredLightLeverage++;}
 }
 // Exact dyadic scales, no floating exponents. B=2^(3j) makes B^(-4/3)
 // exactly rational; test both switch directions across genuinely growing B.
 for(let j=1;j<=12;j++){
   let B=1n<<BigInt(3*j),bal=1n<<BigInt(4*j);
   for(let ve=3*j+1;ve<=8*j+4;ve++)for(const e of [1,3,7,12]){
     let vn=1n<<BigInt(ve),rn=max(vn,bal),un=rn<<BigInt(e);
     assert(B**4n<=rn**3n,'fourth-power tail > pilot');stat.scaleSwitches++;
     // With v=1/vn and r=1/rn, J/A=B^3/(rn^2).
     // J=(u^-2) v^-1 r^2 and A=(u^-2) v^-1 B^-3, hence this is exact.
     if(B**3n>rn**2n)stat.farMotionDominates++;else stat.apertureNoiseDominates++;
     if(vn<bal)stat.balancedRivalRadius++;
     // risk delta = u^2*v/(k*r^2), k omitted; exactly invertible amplitude.
     assert(un>=rn&&rn>=vn,'nested distances');
   }
   // Special trajectory: v=B^-4/3, u=v². At delta*k=u²/v,
   // known/extra=B^-1/3 and one-gap/extra=v.
   assert(B**3n===((1n<<BigInt(j))*bal*bal),'aperture-vs-extra ratio');
   stat.asymptoticWitnessScales++;
 }
 return stat;
}
console.log(JSON.stringify(main(),null,2));
