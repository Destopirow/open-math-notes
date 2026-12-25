'use strict';
function main(){
 const ok=(v,s)=>{if(!v)throw Error(s)},mod=(a,n)=>((a%n)+n)%n,md=(a,n)=>Math.min(mod(a,n),n-mod(a,n)),gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const st={rationalHardware:0,nonpacketModes:0,nonpacketGapChecks:0,packetModes:0,refocusedTrueNodes:0,compressionModels:0,compressionCells:0,nonproductCompression:0,affineFiberCells:0,quadraticFiberCells:0,negativeAndWrappingTranslations:0,simultaneousTranslationCells:0,liouvilleBudgetFixtures:0};
 for(const slopes of [[0,1,2],[0,-2,3],[0,3,6],[0,-3,5],[0,4,9]]){
  const dif=[Math.abs(slopes[0]-slopes[1]),Math.abs(slopes[0]-slopes[2]),Math.abs(slopes[1]-slopes[2])],A=Math.max(...dif),L=dif.reduce((x,y)=>x/gcd(x,y)*y,1);
  for(const K of [9,27,50,83])for(let q=1;q<=Math.min(A*K,45);q++)for(let a=0;a<q;a++)if(gcd(a,q)===1){
   let Q=100*A*K*K+11,d0=gcd(q,L),q0=q/d0,den=q*Q,nom=a*Q+1;
   st.rationalHardware++;
   for(let k=1;k<=K;k++){
    if(k%q0){for(const b of dif){
      ok((b*k)%q!==0,'packet omits rational collision');
      ok(2*md(b*k*nom,den)>=Q,'nonpacket rational separation');st.nonpacketGapChecks++;
     }st.nonpacketModes++}
    else {st.packetModes++;
     const l=k/q0;for(const d of [d0,2*d0])for(const ai of slopes){
      ok(mod(d*ai*k*nom-d*ai*l*q0,den)===0,'rational slope refocusing');st.refocusedTrueNodes++;
     }
    }
   }
  }
 }
 let seed=123456;const rnd=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)%n};
 // Compression and centering at each fiber. Normalize f by N if we want
 // unit phase Lipschitz constant. Use exact integer numerators throughout.
 for(let q0=1;q0<=9;q0++)for(let M=2;M<=18;M++)for(let rep=0;rep<3;rep++){
   const N=q0*M,F=3,mu=Array.from({length:F},()=>Array.from({length:N},()=>rnd(13))),
     nu=Array.from({length:F},()=>Array.from({length:N},()=>rnd(13)));
   const f=Array.from({length:F},(_,h)=>Array.from({length:N},(_,a)=>Math.min(md(a-(1+h)*(rep+1),N),Math.floor((N+2*h)/3))+3*h));
   let lhs=0,rhs=0,det=mu[0][0]*mu[1][1]-mu[1][0]*mu[0][1];if(det)st.nonproductCompression++;
   for(let h=0;h<F;h++){
     let d=mu[h].map((x,j)=>x-nu[h][j]),compressed=Array(M).fill(0),groupTest=Array(M).fill(0),all=d.reduce((a,b)=>a+b,0),whole=f[h].reduce((a,b)=>a+b,0);
     for(let a=0;a<N;a++){compressed[a%M]+=d[a];groupTest[a%M]+=f[h][a]}
     for(let a=0;a<N;a++){lhs+=(M*compressed[a%M]-all)*f[h][a];st.compressionCells++}
     for(let b=0;b<M;b++){
       rhs+=compressed[b]*(M*groupTest[b]-whole);
       ok(Math.abs(groupTest[b]-groupTest[(b+1)%M])<=q0,'phase Lipschitz compression');
       ok(Math.abs(M*groupTest[b]-whole)<=N*M,'1/q0 phase oscillation after normalization');
     }
   }
   ok(lhs===rhs,'joint compression identity');st.compressionModels++;
 }
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);
 function shift(a,h){return a.map((_,i)=>a[mod(i-h,a.length)])}const diff=(a,h1,h2)=>sub(shift(a,h1),shift(a,h2));
 const eq=(a,b)=>a.every((v,i)=>v===b[i]);
 for(const N of [11,23,47])for(let rep=0;rep<30;rep++)for(let fiber=0;fiber<4;fiber++){
   const x=[0,2,5].map(v=>v*(1+rep%4)), xp=x.map((v,i)=>i===0?v:v+((rep+i*3)%7-3)*(i===2?N+1:1));
   const mu=x.map((v,i)=>Array.from({length:N},(_,j)=>(rnd(9)+(i+fiber)*(j+2))%13)),
         nu=x.map((v,i)=>Array.from({length:N},(_,j)=>(rnd(11)+(i+2*fiber)*(j+1))%17));
   const zero=Array(N).fill(0),delta=mu.map((v,i)=>sub(v,nu[i]));
   const rows=[0,1,2].map(b=>x.reduce((s,v,i)=>add(s,sub(shift(mu[i],b*v),shift(nu[i],b*xp[i]))),zero));
   for(let g=0;g<3;g++){
      const j=(g+1)%3,l=(g+2)%3;
      let al=sub(rows[1],shift(rows[0],x[j]));
      let ar=add(diff(delta[g],x[g],x[j]),diff(delta[l],x[l],x[j]));
      for(let i=0;i<3;i++)ar=sub(ar,diff(nu[i],xp[i],x[i]));
      ok(eq(al,ar),'affine joint packet signed rows');st.affineFiberCells+=N;
      let ql=add(sub(sub(rows[2],shift(rows[1],x[j])),shift(rows[1],x[l])),shift(rows[0],x[j]+x[l]));
      const pol=(v,y)=>diff(diff(v,y,x[j]),y,x[l]);let qr=pol(delta[g],x[g]);
      for(let i=0;i<3;i++)qr=sub(qr,sub(pol(nu[i],xp[i]),pol(nu[i],x[i])));
      ok(eq(ql,qr),'quadratic joint packet signed rows');st.quadraticFiberCells+=N;
   }
   const sample=nu[1],base=2+rep%4;
   for(const m of [-2*N-1,-7,-1,0,1,5,2*N+3]){
     let kernel=Array(N).fill(0);
     if(m>=0)for(let h=0;h<m;h++)kernel[mod(h*base,N)]++;
     else for(let h=m;h<0;h++)kernel[mod(h*base,N)]--;
     ok(kernel.reduce((a,b)=>a+Math.abs(b),0)===Math.abs(m),'translation-average variation');
     let cv=kernel.reduce((s,v,i)=>v?add(s,shift(sample,i).map(t=>v*t)):s,zero);
     ok(eq(diff(cv,base,0),diff(sample,m*base,0)),'all-frequency difference quotient');st.simultaneousTranslationCells+=N;
     if(m<0||Math.abs(m*base)>N)st.negativeAndWrappingTranslations++;
   }
 }
 for(const z of [3,5,7,11,13,17]){
   const q=BigInt(z),m=z**3,Q=1n<<BigInt(4*m),B=q*(1n<<BigInt(m)),den=1n<<BigInt(6*m);
   ok(q*q<den&&Q*Q>den,'E1 bracket');ok(q**3n<B*B*den&&Q**3n>B*B*den,'E2 bracket');
   ok(den/Q===1n<<BigInt(2*m),'one-gap scale');
   ok(B*B*den===q*q*Q*Q,'intermediate E2 scale');
   ok(4n*den<q*Q*Q,'fixed-budget E2 equals first branch');
   ok(2*m>z*z,'holding floor below intermediate scale');
   st.liouvilleBudgetFixtures++;
 }
 return st;
}
console.log(JSON.stringify(main(),null,2));
