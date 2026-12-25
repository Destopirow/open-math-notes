'use strict';
function run(){
 const ok=(v,s)=>{if(!v)throw Error(s)},ab=x=>x<0n?-x:x,mx=(a,b)=>a>b?a:b,mn=(a,b)=>a<b?a:b,
 mod=(x,n)=>((x%n)+n)%n,md=(x,n)=>Math.min(mod(x,n),n-mod(x,n));
 const st={fiberTestModels:0,fiberTestCells:0,nonslicedPositiveMeasures:0,hardwareFixtures:0,branchOffsetBounds:0,omittedTargets:0,switchedRoots:0,completeAveragedResponses:0,rivalAveragedResponses:0,cappedGainWindows:0,packingOrderChecks:0,commonStepCutoffs:0};
 let seed=27027;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
 // Exact cyclic version of the prior-value bound. H is a primitive kernel;
 // summation by parts transfers a difference onto each test, never onto
 // conditional observations. The prior can concentrate on (x,h) arbitrarily.
 for(const N of [7,13,24,41])for(let rep=0;rep<55;rep++){
   let h=Array.from({length:N},()=>BigInt(rnd(21)-10)),sh=h.reduce((a,b)=>a+b,0n);h=h.map(v=>BigInt(N)*v-sh);
   const dh=h.map((v,i)=>v-h[mod(i-1,N)]),E=h.reduce((a,b)=>a+b*b,0n);
   let L2=0n,mass=0n,integral=0n,pair=[];
   for(let z=0;z<5;z++){
     let f=Array.from({length:N},(_,x)=>BigInt(Math.min(md(x-(z+1)*(rep+1),N),Math.floor(N/(2+z%2)))+z)); // discrete Lipschitz <=1
     let df=f.map((v,x)=>v-f[mod(x-1,N)]),ef=df.reduce((a,b)=>a+b*b,0n);L2=mx(L2,ef);
     let mu=Array.from({length:N},(_,x)=>BigInt((x+z+rep)%4===0?rnd(31):rnd(2)));
     if(z<2)pair.push(mu.slice(0,2));
     for(let x=0;x<N;x++){
       let a=0n,b=0n;for(let y=0;y<N;y++){a+=dh[y]*f[mod(x-y,N)];b+=h[y]*df[mod(x-y,N)];}
       ok(a===b&&a*a<=E*ef,'fiber value Cauchy bound');integral+=a*mu[x];mass+=mu[x];st.fiberTestCells++;
     }
   }
   ok(integral*integral<=mass*mass*E*L2,'positive prior transfer');st.fiberTestModels++;
   if(pair[0][0]*pair[1][1]!==pair[0][1]*pair[1][0])st.nonslicedPositiveMeasures++;
 }
 const O=[0n,0n],I=[1n,0n],add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-c,b-d],
 mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],sc=([a,b],n)=>[a*n,b*n],conj=([a,b])=>[a,-b],
 sq=([a,b])=>a*a+b*b,mag=([a,b])=>mx(ab(a),ab(b)),pow=(a,n)=>{let v=I;while(n--)v=mul(a,v);return v};
 for(const P0 of [19n,43n])for(const t of [[0,1,2],[0,2,13],[0,-8,15]])for(let pattern=0;pattern<5;pattern++){
   const Y=t.map((v,i)=>i===0?0:i===pattern%3?Number(P0)*(pattern%2?2:-2):v+(pattern%2?1:0)),T=t.concat(Y).map(BigInt);
   let den=T.map(n=>P0*P0+n*n),S=den.reduce((a,b)=>a*b,1n),all=T.map((n,i)=>sc([P0*P0-n*n,2n*P0*n],S/den[i])),X=all.slice(0,3),Xp=all.slice(3);
   let wp=[60n,120n,90n].map((w,i)=>Y[i]!==t[i]&&Math.abs(Y[i]-t[i])>3?1n:w),w=wp.map((v,i)=>v+(i===pattern%3?1n:0n));
   let eta=0n;for(let i=0;i<3;i++)eta=mx(eta,ab(w[i]-wp[i])*S+wp[i]*mag(sub(X[i],Xp[i])));
   for(const d of [1,2,3])for(const B of [8,12]){
     const L=B-2*d+1,sd=S**BigInt(d),z=X.map(v=>pow(v,d)),zp=Xp.map(v=>pow(v,d));
     let u=2n*sd,V2=0n;for(let i=0;i<3;i++)for(let j=0;j<i;j++){u=mn(u,mag(sub(z[i],z[j])));V2=mx(V2,sq(sub(z[i],z[j])))}
     ok(u!==0n,'true nodes distinct');let out=z.map((v,i)=>sq(sub(v,zp[i]))>16n*V2);
     for(let g=0;g<3;g++){
       if(out[g]){ok((w[g]+wp[g])*S*u<=64n*eta*BigInt(d)*sd,'omitted target bounds');st.omittedTargets++;continue;}
       let roots=[],D=I,coeff=[I];for(let j=0;j<3;j++)if(j!==g){
         let r=out[j]?zp[j]:z[j];if(out[j])st.switchedRoots++;roots.push(r);D=mul(D,sub(z[g],r));
         let next=Array.from({length:coeff.length+1},()=>O);for(let k=0;k<coeff.length;k++){next[k]=sub(next[k],mul(coeff[k],r));next[k+1]=add(next[k+1],coeff[k]);}coeff=next;
       }
       const evalP=v=>roots.reduce((a,r)=>mul(a,sub(v,r)),I);
       const c=Array.from({length:B+1},()=>O);for(let a=0;a<L;a++)for(let j=0;j<=2;j++)c[a+j*d]=add(c[a+j*d],sc(mul(coeff[j],pow(conj(X[g]),a)),S**BigInt(d*j+L-1-a)));
       for(const side of [0,1])for(let i=0;i<3;i++){
         const node=side?Xp[i]:X[i],ww=side?wp[i]:w[i],pv=evalP(side?zp[i]:z[i]);let avg=O;
         for(let a=0;a<L;a++){
           let resp=mul(mul(pow(conj(X[g]),a),pow(node,a)),pv),num=i===g?sub(resp,sc(D,S**BigInt(2*a))):resp;
           let bound=96n*eta*(BigInt(d)*sd+BigInt(a)*u)*S**BigInt(2*a);
           ok(ww*ww*sq(num)*S*S*u*u<=bound*bound*sq(D),'per-input translated stencil residual');
           avg=add(avg,sc(resp,S**BigInt(L-1+B-2*a)));st.branchOffsetBounds++;
         }
         let direct=c.reduce((s,cb,b)=>add(s,sc(mul(cb,pow(node,b)),S**BigInt(B-b))),O);
         ok(sq(sub(avg,direct))===0n,'averaged response versus actual rows');
         st.completeAveragedResponses++;if(side)st.rivalAveragedResponses++;
       }
     }
     st.hardwareFixtures++;
   }
 }
 // Verify the cap absorption against sorted finite angular gap profiles.
 for(const N of [53,97,151])for(let x=1;x<N;x+=5)for(let y=2;y<N;y+=7)if(x!==y){
   for(let K of [2,5,11,23]){
     const ds=Array.from({length:K},(_,j)=>[x,y,x-y].map(s=>md((j+1)*s,N)).sort((a,b)=>a-b));
     const G=Math.min(...ds.map(v=>v[0])),cap=Math.max(2,Math.ceil(Math.sqrt(N/G)));
     ok(cap*cap*K*G*G<=16*N*N,'shift penalty budget absorption');
     let prods=ds.map(v=>v[0]*v[1]).sort((a,b)=>a-b);
     prods.forEach((v,i)=>{ok(6*v>=(i+1)*G*G,'product packing');st.packingOrderChecks++});
     ok(cap*cap*G>=N,'product saturation');st.cappedGainWindows++;
   }
 }
 // Common-step Young cap exponents; use integer dyadic exponents.
 for(let p=1;p<=7;p++)for(let g=1;g<=125;g++)for(let k=1;k<=32;k++){
   // x=log2(1/G)=g, y=log2 K=k: cap plus sqrt(K) dominated by max(G^-1,K^(p/2)).
   ok(2*(p-1)*g+p*k<=Math.max(2*p*g,p*p*k),'Young cap');
   st.commonStepCutoffs++;
 }
 return st;
}
console.log(JSON.stringify(run(),null,2));
