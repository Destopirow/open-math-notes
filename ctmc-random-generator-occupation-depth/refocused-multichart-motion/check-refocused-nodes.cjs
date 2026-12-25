'use strict';
function verify() {
 const chk=(x,s)=>{if(!x)throw Error(s)}, abs=x=>x<0n?-x:x,
 mx=(a,b)=>a>=b?a:b, mn=(a,b)=>a<=b?a:b;
 const add=([a,b],[c,d])=>[a+c,b+d], sub=([a,b],[c,d])=>[a-c,b-d],
 mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],sca=([a,b],s)=>[a*s,b*s],
 mag=([a,b])=>mx(abs(a),abs(b)), dist=(a,b)=>mag(sub(a,b)), I=[1n,0n],O=[0n,0n];
 const pow=(a,n)=>{let r=I;while(n--)r=mul(r,a);return r};
 let seed=19;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
 let stats={generalMixtures:0,componentInequalities:0,zeroMomentMixtures:0,shiftedRootTargets:0,outlierTargets:0,balancedWandering:0,unitCircleKernels:0,vanishedMomentRows:0,nextNonvanishingRows:0,sharpGapComparisons:0,dilationInstances:0,singleGainUsed:0,partialToFull:0,allChartGapsChecked:0,budgetWindows:0,windowSatisfied:0,windowNotSatisfied:0};
 function moment(z,c,j){return z.reduce((s,x,i)=>add(s,mul(c[i],pow(x,j))),O)}
 function lump(z,y,c,cp,w,wp,S) {
   const m=z.length,p=m-1;let V=0n,u=4n*S;
   for(let i=0;i<m;i++)for(let j=0;j<i;j++){const d=dist(z[i],z[j]);chk(d>0n,'repeated true');V=mx(V,d);u=mn(u,d)}
   const actualV=(a,b)=>{const [x,t]=sub(a,b);return x*x+t*t};
   // Squared distances classify outliers in the proof's actual Euclidean geometry.
   const V2=z.reduce((v,a)=>z.reduce((t,b)=>mx(t,actualV(a,b)),v),0n);
   let e=0n,eta=0n;for(let j=0;j<=p;j++){
     e=mx(e,mag(sub(moment(z,c,j),moment(y,cp,j)))*S**BigInt(p-j));
     eta=mx(eta,abs(w[j]-wp[j])*S+wp[j]*dist(z[j],y[j]));
     chk(abs(c[j][0])+abs(c[j][1])<=w[j]&&abs(cp[j][0])+abs(cp[j][1])<=wp[j],'envelopes');
   }
   let L=z.map((a,j)=>actualV(a,y[j])>16n*V2);
   if(4n*u>=V&&L.some(Boolean))stats.balancedWandering++;
   for(let g=0;g<m;g++) {
      let D=z.reduce((v,t,i)=>i===g?v:v*dist(t,z[g]),1n);
      chk(mag(sub(c[g],cp[g]))*D <= 32n**BigInt(m)*(e+eta*V**BigInt(p-1)),'component geometric bound');
      if(L[g])stats.outlierTargets++;else if(L.some(Boolean))stats.shiftedRootTargets++;
      stats.componentInequalities++;
   }
   stats.generalMixtures++;if(e===0n)stats.zeroMomentMixtures++;
 }
 for(let m=3;m<=7;m++)for(let rep=0;rep<320;rep++) {
   let S=256n;
   const z=Array.from({length:m},(_,i)=>[BigInt(-70+i*(rep%3===0?1:rep%3===1?7:2)+(rep%3===2&&i===m-1?72:0)),BigInt(rep%4?rand(3):0)]);
   const y=z.map(([x,t],i)=>i===rep%m&&rep%3===0?[x+108n,t+7n]:[x+BigInt(rand(5)-2),t+BigInt(rand(5)-2)]);
   const w=Array.from({length:m},(_,i)=>BigInt(i===rep%m&&rep%2===0?1+rand(3):100+rand(20)));
   const wp=w.map((a,i)=>i%2&&a>3n?a-1n:a);
   const amps=t=>[BigInt(rand(2*Math.floor(Number(t)/2)+1)-Math.floor(Number(t)/2)),BigInt(rand(Math.floor(Number(t)/2)+1))];
   lump(z,y,w.map(amps),wp.map(amps),w,wp,S);
 }
 // Varying m+1 physical frequency nodes. v is a rational point on the unit
 // circle; heavy chart powers are v^(2j), remote chart is -v, rival is -i v.
 const key={};
 for(let m=3;m<=7;m++)for(const n of [32n,64n,128n,256n,512n,1024n]) {
   const den=n*n+1n,v=[n*n-1n,2n*n],ex=2*(m-2),S=den**BigInt(ex);
   const x=Array.from({length:m-1},(_,j)=>sca(pow(v,2*j),den**BigInt(ex-2*j)));
   const remote=sca(v,-(den**BigInt(ex-1))),far=mul([0n,1n],remote);x.push(remote,far);
   for(const [a,b] of x)chk(a*a+b*b===S*S,'not on circle');
   // Signed maximal minors of the rectangular Vandermonde; no division.
   const co=x.map((_,skip)=>{let prod=skip%2?[-1n,0n]:I;
     for(let j=0;j<x.length;j++)if(j!==skip)for(let l=0;l<j;l++)if(l!==skip)prod=mul(prod,sub(x[j],x[l]));
     return prod});
   for(let j=0;j<m;j++){chk(mag(moment(x,co,j))===0n,'nonzero kernel row');stats.vanishedMomentRows++;}
   chk(mag(moment(x,co,m))>0n,'next row zero');stats.nextNonvanishingRows++;
   const cs=co.slice(0,m),rival=x.slice(0,m-1).concat([far]),b=cs.map((_,i)=>i===m-1?sca(co[m],-1n):O);
   const w=cs.map(([a,b0],i)=>mx(abs(a)+abs(b0),abs(b[i][0])+abs(b[i][1])));
   lump(x.slice(0,m),rival,cs,b,w,w,S);stats.unitCircleKernels++;
   const heavy=mag(cs[0]),light=w[m-1];let d=dist(x[0],x[1]);const zscale=S**BigInt(m-2);
   // light/heavy grows exactly like the (m-2)-nd power of the heavy gap:
   // finite fixtures with fixed dimension constants independent of n.
   const C=64n**BigInt(m);let num=light*zscale,deno=heavy*d**BigInt(m-2);
   chk(num<=C*deno&&deno<=C*num,'sharp exponent two-sided');stats.sharpGapComparisons++;
   if(n>=128n){let v=key[m];if(v){ // motion/u residual relative to heavy decays with n for m>=4
       if(m>=4)chk(light*S*v[1]<v[0]*heavy*d,'one gap residual did not drop');
     }key[m]=[light*S,heavy*d];}
 }
 const mod=(x,p)=>((x%p)+p)%p,md=(x,p)=>Math.min(mod(x,p),p-mod(x,p));
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 for(const a of [[0,2,4,1],[0,3,6,9,1],[0,2,5,7,9],[0,-3,1,4,7],[0,2,4,6,8,1],[0,-2,1]]) {
   const gaps=[];for(let i=1;i<a.length;i++)for(let j=0;j<i;j++)gaps.push(Math.abs(a[i]-a[j]));
   const A=Math.max(...gaps),p=a.length-1;let points=[];
   for(let q=1;q<=A;q++)for(let t=0;t<q;t++)if(gcd(t,q)===1&&gaps.some(g=>g%q===0))points.push([t,q]);
   for(const N of [4001,12007])for(let x=1;x<N;x+=N===4001?3:5)
    for(const D of [A,2*A,5*A,20*A,80*A]){
     let best=null;
     for(const [t,q] of points){let h=md(x*q-t*N,N*q);if(!best||h*best[1]<best[0]*q)best=[h,q,t];}
     let [dist0,q,t]=best; // exact near predicate: tau=dist0/(N q), c0=1/(12A)
     const near=dist0*24*A*A<=N*q;let d=1;
     if(near){const limit=Math.min(D,Math.floor(N*q/(12*A*dist0)));
       d=q*Math.floor(limit/q);chk(d>=1&&d<=D,'dilation budget');
       let hitNoncollision=false,hitCollision=false;
       for(const g of gaps){chk(md(d*x*g,N)*q===g*d*dist0,'unfocused gap');
         if((g*t)%q!==0)hitNoncollision=true;else hitCollision=true;
         stats.allChartGapsChecked++;
       }
       if(hitNoncollision&&hitCollision)stats.partialToFull++;
     }else { // outside rational collision neighborhoods, all original gaps bounded
       chk(gaps.every(g=>md(x*g,N)*24*A*A>N),'d=1 away');
     }
     stats.dilationInstances++;if(d===1)stats.singleGainUsed++;
    }
 }
 const le=([a,b],[c,d])=>a*d<=c*b; const minimum=r=>r.reduce((x,y)=>le(x,y)?x:y);
 for(const cf of [[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,2,30,1,1,75,2],[0,3,1,107,1,2,4],[0,1,33,1,40,1,2]]) {
   let prev=1n,now=0n,qs=[];for(const a of cf){let q=BigInt(a)*now+prev;prev=now;now=q;if(q&&(!qs.length||q!==qs.at(-1)))qs.push(q)}
   for(let p=2;p<=6;p++)for(let exp=5;exp<=35;exp+=2)for(const B0 of [2,3,6,11,21,41,81,161,321]){
     if(B0<p)continue;let N=1n<<BigInt(exp),B=BigInt(B0),P=BigInt(p),den=N*(B**P);
     let R=minimum(qs.map(q=>[N+q*q,N*q])), E=minimum(qs.map(q=>[den+q**(P+1n),q*den]));
     let yes=qs.some(q=>le([1n,q],R)&&le([q**P,den],R));chk(!le(E,R)||yes,'necessary budget');
     chk(!yes||le(E,[2n*R[0],R[1]]),'sufficient budget');stats.budgetWindows++;
     if(yes)stats.windowSatisfied++;else stats.windowNotSatisfied++;
   }
 }
 return stats;
}
console.log(JSON.stringify(verify(),null,2));
