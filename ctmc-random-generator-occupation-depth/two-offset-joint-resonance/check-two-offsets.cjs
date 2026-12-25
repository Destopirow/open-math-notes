'use strict';
/* node check-two-offsets.cjs -- all checks exact. Small graph computations use safe integers. */
function check(){
 const need=(v,w)=>{if(!v)throw Error(w);};
 const min=(x,y)=>x[0]*y[1]<=y[0]*x[1]?x:y;
 const le=(x,y)=>x[0]*y[1]<=x[1]*y[0];
 const eq=(x,y)=>le(x,y)&&le(y,x);
 const max=(x,y)=>le(x,y)?y:x;
 const mul=(x,c)=>[c*x[0],x[1]];
 const out={status:'PASS',wordEnvelopes:0,arcCells:0,highModeReductions:0,extraOriginInactive:0,redundantBounds:0,strictCommonGains:0,cubicNormCertificates:0};
 function d(k,a,n){let o=k*a%n;return Math.min(o,n-o);}
 // Frequency k on N-grid rational shifts; k=N exact so larger k cannot improve.
 function harm(k,a,N,D,fee,extra,fee2){
   let h=[1,k],j=d(k,a,N);if(j)h=min(h,[fee*N,D*j]);
   j=d(k,extra,N);if(j)h=min(h,[fee2*N,D*j]);
   return h;
 }
 for(const N of [13,17,24,35,47])for(const a of [1,3,7])for(const b of [0,1,3,5,7,11,2*a%N]){
  for(const B of [4,16,64])for(const f of [1,3])for(const g of [f,3*f,11*f,55*f]){
   let A=[0,1],S=[0,1],T=[0,1];const D=N*B;
   for(let k=1;k<=N;k++){
     let h=harm(k,a,N,D,f,b,g);A=max(A,h);
     S=max(S,harm(k,a,N,D,f,0,0));T=max(T,harm(k,b,N,D,g,0,0));
     need(le(h,mul(harm(3*k,a,N,D,f,b,g),3)),'mixed-readout high-mode reduction');out.highModeReductions++;
   }
   if(le(S,[2*g,D])){need(eq(S,A),'costly source should drop');out.extraOriginInactive++;}
   if(b===2*a%N){need(le(S,mul(A,2))&&le(A,S),'redundant doubled shift');out.redundantBounds++;}
   if(!eq(A,min(S,T)))out.strictCommonGains++;
   // Shortest word+displacement on rational angular grid: integer weights in units 1/D.
   const ds=Array(N).fill(100000000),done=Array(N).fill(false);ds[0]=0;
   for(let count=0;count<N;count++){
    let ix=-1;for(let j=0;j<N;j++)if(!done[j]&&(ix<0||ds[j]<ds[ix]))ix=j;
    done[ix]=true;for(const [dx,w] of [[1,B],[-1,B],[a,f],[-a,f],[b,g],[-b,g]]){
       const j=(ix+dx+2*N)%N;ds[j]=Math.min(ds[j],ds[ix]+w);}
   }
   let W=[0,1];
   for(let j=0;j<N;j++){
     const l=ds[j],r=ds[(j+1)%N];
     need(Math.abs(l-r)<=B,'grid Lipschitz');W=max(W,[l+r+B,2*D]);
     // Absolute continuous arc-cost maximum, independently brute-forced on all half ticks.
     let peak=0;for(let t=0;t<=2*B;t++)peak=Math.max(peak,Math.min(2*l+t,2*r+2*B-t));
     need(peak===l+r+B,'weighted circle covering peak');out.arcCells++;
   }
   need(le(A,mul(W,2))&&le(W,mul(A,300)),'dual vs weighted-cover bound');out.wordEnvelopes++;
  }
 }
 // θ=∛2 belongs to [lo/D,(lo+1)/D]. Find nearest integers with certificates.
 const D=10n**22n;let l=D,u=2n*D;
 while(u-l>1n){const z=(u+l)/2n;if(z*z*z<2n*D*D*D)l=z;else u=z;}
 const ab=x=>x<0n?-x:x;
 const near=(z,d)=>(2n*z+d)/(2n*d);
 const distLower=(lo,hi,target)=>lo>target?lo-target:(hi<target?target-hi:0n);
 for(let k=1n;k<=12288n;k++){
  const p=near(k*l,D),q=near(k*l*l,D*D);
  need(p===near(k*u,D)&&q===near(k*u*u,D*D),'roundoff ambiguity');
  const det=q*q*q+2n*p*p*p+4n*k*k*k-6n*q*p*k;
  // Independent multiplication-by-u determinant in basis 1,θ,θ².
  const mat=[[q,2n*k,2n*p],[p,q,2n*k],[k,p,q]];
  const [[a,b,c],[d,e,f],[g,h,i]]=mat;
  need(det===a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)&&det>=1n,'algebraic norm');
  const near1=D*distLower(k*l,k*u,p*D);
  const near2=distLower(k*l*l,k*u*u,q*D*D),M=near1>near2?near1:near2;
  need(126n*k*M*M>=D**4n,'joint spacing via certified root enclosure');out.cubicNormCertificates++;
 }
 need(out.strictCommonGains>0&&out.extraOriginInactive>0,'missing gain/inactivity controls');
 return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(check(),null,2));
