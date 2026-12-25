'use strict';
function main(){
 const assert=(v,s)=>{if(!v)throw Error(s)},mod=(a,n)=>((a%n)+n)%n,ab=x=>x<0n?-x:x;
 const md=(a,n)=>{let r=a%n;if(r<0n)r+=n;return r>n-r?n-r:r};
 const stats={cyclicSawtoothOrbits:0,cyclicCoboundaryCells:0,fibonacciLastLp1Numerator:'',fibonacciLastLp1Denominator:'',
  rotationInverseStages:0,allPureGainCells:0,zeroPureGainCells:0,translatedPrimitiveBounds:0,positiveBranchBaselines:0,
  rationalShadowStages:0,gapFrequencyChecks:0,packetChecks:0,offPacketChecks:0,sharpBaseGapChecks:0,fejerCells:0};
 // Exact finite circle analogue of (I-T_p)F=sawtooth at Fibonacci
 // angles. Subtracting the mean makes the total variation norm checkable.
 let pm=1,P=2;
 for(let h=0;h<19;h++){
   if(h>=2){
     let f=Array(P).fill(0),r=0,sum=0;
     for(let m=1;m<P;m++){let j=(r+pm)%P;f[j]=f[r]+(P-1-2*j);sum+=f[j];r=j;}
     let total=0n,mean=0n;
     for(let j=0;j<P;j++){
       assert(f[j]-f[mod(j-pm,P)]===P-1-2*j,'cyclic coboundary equation');
       let z=BigInt(P)*BigInt(f[j])-BigInt(sum);mean+=z;total+=ab(z);stats.cyclicCoboundaryCells++;
     }assert(mean===0n,'zero mean solution');stats.cyclicSawtoothOrbits++;
     stats.fibonacciLastLp1Numerator=String(total);stats.fibonacciLastLp1Denominator=String(2n*BigInt(P)**3n);
   }
   [pm,P]=[P,pm+P];
 }
 const zeros=P=>Array(P).fill(0n),add=(a,b)=>a.map((v,j)=>v+b[j]),shift=(f,b)=>f.map((_,j)=>f[mod(j-b,f.length)]);
 // Return P times the centered inverse of (T_a-T_b) on mean-zero inputs.
 function inverse(y,a,b){
   const P=y.length,d=mod(a-b,P),f=zeros(P);let r=0;
   assert(y.reduce((s,v)=>s+v,0n)===0n,'nonzero source mean');
   for(let m=1;m<P;m++){let j=mod(r+d,P);f[j]=f[r]-y[mod(j+b,P)];r=j}
   const sum=f.reduce((s,v)=>s+v,0n),v=f.map(t=>BigInt(P)*t-sum);
   for(let j=0;j<P;j++)assert(v[mod(j-a,P)]-v[mod(j-b,P)]===BigInt(P)*y[j],'reduced inverse');
   return v;
 }
 for(const P of [11,17,29,53])for(const x1 of [1,2,5])for(const x2 of [3,7,9])for(const width of [2,3,5]){
   let z=[0,x1,x2],K=Array.from({length:P},(_,j)=>BigInt(Math.max(0,width-Math.min(j,P-j)))),
       sigma=K.map((v,j)=>v-K[mod(j-1,P)]),sc=BigInt(P)**2n;
   assert(K.reduce((s,v)=>s+v,0n)===BigInt(width**2),'unit positive after normalization');
   let d=z.map((a,i)=>inverse(inverse(sigma,a,z[(i+1)%3]),a,z[(i+2)%3]));
   let base=1n+d.reduce((w,r)=>w+r.reduce((m,v)=>m>ab(v)?m:ab(v),0n),0n);
   d.forEach(r=>{assert(r.every(v=>base+v>0n&&base-v>0n),'positive priors');stats.positiveBranchBaselines++});
   for(let b=0;b<=14;b++){
     let row=z.reduce((s,x,i)=>add(s,shift(d[i],b*x)),zeros(P)),pred=zeros(P),primitive=zeros(P);
     if(b>=2){
       for(let a=0;a<=b-2;a++)for(let h=0;h<=b-2-a;h++){
         let t=z[0]*a+z[1]*h+z[2]*(b-2-a-h);pred=add(pred,shift(sigma,t));primitive=add(primitive,shift(K,t));
       }
       assert(primitive.reduce((s,v)=>s+v,0n)===BigInt(b*(b-1)/2*width**2),'transport primitive budget');
       for(let j=0;j<P;j++)assert(pred[j]===primitive[j]-primitive[mod(j-1,P)],'all translates together');
       stats.translatedPrimitiveBounds++;
     }
     for(let j=0;j<P;j++){assert(row[j]===sc*pred[j],'physical gain row');stats.allPureGainCells++;if(b<2)stats.zeroPureGainCells++}
   }stats.rotationInverseStages++;
 }
 // Finite-window arithmetic for rational approximants to theta.
 // Here a polynomial-size g suffices to test products; the theorem can
 // decrease g arbitrarily for the independently specified holding floor.
 for(const Q of [3,5,7,11,13])for(const N of [2,3,4])for(const b of [0,1]){
   let q=BigInt(Q),M=BigInt(Q*N**3*5),a=1n;let h0=1n,h1=2n;
   while(h1<100n*M*M){[h0,h1]=[h1,h0+h1]}
   let gden=4096n*q*q*M*M*M,den=q*gden*h1;
   let alpha=(a*gden+1n)*h1,beta=(BigInt(b)*h1+h0)*gden;
   for(let n=1n;n<=M;n++){
     let u=[md(n*alpha,den),md(n*beta,den),md(n*(beta-alpha),den)].sort((x,y)=>x<y?-1:x>y?1:0);
     assert(64n*gden*u[0]*u[1]>=den*den,'joint product >= c*g');
     if(n%q){assert(2n*q*md(n*alpha,den)>=den,'nonpacket first edge');
       assert(8n*q*n*md(n*beta,den)>=den&&8n*q*n*md(n*(beta-alpha),den)>=den,'other two edges');stats.offPacketChecks++;
     }else {let l=n/q;assert(md(n*alpha,den)*gden===l*den,'packet drift');
       assert(8n*l*md(n*beta,den)>=den&&8n*l*md(n*(beta-alpha),den)>=den,'bounded-type packet');
       stats.packetChecks++;}
     if(n===q){assert(u[0]*gden===den,'all-edge lower at q');stats.sharpBaseGapChecks++}
     stats.gapFrequencyChecks++;
   }
   // Fourier Fejer coefficients are exact lag counts in a finite rectangular
   // window, ensuring a nonnegative trigonometric polynomial of unit mass.
   for(let l=-N;l<=N;l++){let c=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(i-j===l)c++;
     assert(c===N-Math.abs(l),'Fejer coefficient');stats.fejerCells++}
   stats.rationalShadowStages++;
 }
 return stats;
}
console.log(JSON.stringify(main(),null,2));
