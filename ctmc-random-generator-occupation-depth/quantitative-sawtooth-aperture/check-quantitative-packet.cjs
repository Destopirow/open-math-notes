'use strict';
function run(){
 const ok=(v,s)=>{if(!v)throw Error(s)},abs=x=>x<0n?-x:x,mod=(x,n)=>((x%n)+n)%n,
 md=(x,n)=>{let r=mod(x,n);return r<n-r?r:n-r};
 const st={blockOrders:0,convergentLowerFixtures:0,momentIdentityCells:0,positiveSpectrumOverlapTests:0,cardinalSystems:0,averagedCoefficients:0,aggregateCardinalRows:0,amplitudeBounds:0,windowFrequencies:0,packetFrequencies:0,aperturePairs:0,finiteSawtoothOrbits:0,finiteSawtoothCells:0};
 let f0=1n,f1=2n,fs=[1n,2n];while(f1<1000000000n){[f0,f1]=[f1,f0+f1];fs.push(f1)}
 for(let a=0;a<=12;a++){
   const M=2**a,ds=[];for(let l=M;l<2*M;l++)ds.push(md(BigInt(l)*f0,f1));
   ds.sort((x,y)=>x<y?-1:x>y?1:0);
   ds.forEach((x,r)=>{ok(16n*BigInt(M)*x>=BigInt(r+1)*f1,'dyadic coefficient rank');st.blockOrders++});
 }
 for(const n of fs)if(n>=2n&&n<4096n){
   ok(n*md(n*f0,f1)<=2n*f1,'persistent convergent coefficient');st.convergentLowerFixtures++;
 }
 // Positive-frequency block-square decomposition with signed integer
 // surrogates having reciprocally ranked coefficient size.
 for(const n of [15,33,77,128,211,360]){
   const a=[0n];for(let l=1;l<=n;l++){
     let r=md(BigInt(l)*f0,f1),sign=mod(BigInt(l)*f0,f1)>f1/2n?-1n:1n;
     a.push(sign*128n*f1/(BigInt(l)*r));
   }
   const z=Array(2*n+1).fill(0n),blocks=Array.from({length:Math.floor(Math.log2(n))+1},()=>[...z]),full=[...z];
   for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){
      const v=a[i]*a[j];full[i+j]+=v;blocks[Math.floor(Math.log2(Math.max(i,j)))][i+j]+=v;
   }
   let sumsq=0n,norm=0n;for(let k=0;k<=2*n;k++){
     let entries=blocks.map(b=>b[k]),s=entries.reduce((t,v)=>t+v,0n);
     ok(s===full[k],'positive block square identity');
     const active=entries.filter(v=>v!==0n).length;ok(active<=3,'band overlap');
     st.momentIdentityCells++;st.positiveSpectrumOverlapTests++;
     norm+=s*s;sumsq+=entries.reduce((t,v)=>t+v*v,0n);
   }
   ok(norm<=3n*sumsq,'Plancherel overlap');
 }
 const I=[1n,0n],O=[0n,0n],add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-c,b-d],
 mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],scale=([a,b],k)=>[k*a,k*b],conj=([a,b])=>[a,-b],
 mag=([a,b])=>a*a+b*b,pow=(a,n)=>{let z=I;while(n--)z=mul(z,a);return z};
 for(const m of [2,3,4,5])for(const B of [9,16,27])for(const d of [1,2,3]){
    const p=m-1;if(2*p*d>B)continue;
    const pars=[2n,3n,5n,9n,13n].slice(0,m),S=pars.reduce((t,n)=>t*(1n+n*n),1n);
    const nodes=pars.map((n,i)=>scale([n*n-1n,(i%2?-2n:2n)*n],S/(1n+n*n)));
    let L=B-p*d+1;for(let target=0;target<m;target++){
      let coeff=[I],den=I;for(let l=0;l<m;l++)if(l!==target){
        const root=pow(nodes[l],d);let next=Array.from({length:coeff.length+1},()=>O);
        for(let j=0;j<coeff.length;j++){next[j]=sub(next[j],mul(root,coeff[j]));next[j+1]=add(next[j+1],coeff[j])}
        coeff=next;den=mul(den,sub(pow(nodes[target],d),root));
      }
      ok(mag(den)>0n,'cardinal denominator');
      let c=Array.from({length:B+1},()=>O),count=Array(B+1).fill(0);
      for(let a=0;a<L;a++)for(let j=0;j<=p;j++){
        const v=scale(mul(coeff[j],pow(conj(nodes[target]),a)),S**BigInt(d*j+L-1-a));
        c[a+j*d]=add(c[a+j*d],v);count[a+j*d]++;
      }
      for(let b=0;b<=B;b++){
        ok(count[b]<=p+1,'aggregate row count');let upper=(2n**BigInt(p))*BigInt(p+1)*S**BigInt(d*p+L-1);
        ok(mag(c[b])<=upper*upper,'aggregate coefficient cap');st.averagedCoefficients++;st.amplitudeBounds++;
      }
      for(let l=0;l<m;l++){
        let response=O;for(let b=0;b<=B;b++)response=add(response,scale(mul(c[b],pow(nodes[l],b)),S**BigInt(B-b)));
        let expected=l===target?scale(den,BigInt(L)*S**BigInt(L-1+B)):O;
        ok(mag(sub(response,expected))===0n,'complete averaged extraction');st.aggregateCardinalRows++;
      }
      st.cardinalSystems++;
    }
 }
 // Direct finite-window exact gaps. The polynomially small g here already
 // tests the arithmetic; the proof sets g exponentially smaller for L_H.
 for(const qn of [3,5,7])for(const N of [qn,qn+3]){
   let q=BigInt(qn),M=q*BigInt(N)**3n,gden=257n*q*q*M**4n,f=1n,F=2n;
   while(F<128n*M*M){[f,F]=[F,f+F]}
   const D=q*gden*F,alpha=(gden+1n)*F,beta=(F+f)*gden;
   for(let k=1n;k<=M;k++){
     let ds=[alpha,beta,beta-alpha].map(x=>md(k*x,D)).sort((a,b)=>a<b?-1:a>b?1:0);
     if(k%q!==0n)ok(32n*q*q*M*M*ds[0]*ds[1]>=D*D,'offpacket product floor');
     else {
       let l=k/q,dtheta=md(l*f,F);
       ok(ds[0]*gden===l*D,'packet edge');
       ok(2n*ds[1]*F>=D*dtheta&&ds[1]*F<=2n*D*dtheta,'bounded-type second gap');st.packetFrequencies++;
     }
     for(const B of [2n,5n,31n,991n]){
       const capped=x=>B*x<D?B*x:D,U=capped(ds[0]),V=capped(ds[1]);
       if(k%q===0n){
         // 1/(U/D V/D)<=C[1+1/(B*l*g)+1/(B^2*l*g*||l theta||)].
         const l=k/q,t=md(l*f,F),z=B*B*l*t;
         ok(D*D*z<=8n*U*V*(z+B*gden*t+gden*F),'capped packet inverse');
       }else ok(U*V>=ds[0]*ds[1],'offpacket caps');st.aperturePairs++;
     }
     st.windowFrequencies++;
   }
 }
 // Exact finite cyclic counterpart: centered primitive of the sawtooth at a
 // consecutive-Fibonacci rotation. Compare its actual L1, L2 and L4 costs.
 let p=3,Q=5;
 for(let j=0;j<17;j++){
   const A=Array(Q).fill(0);let r=0,S=0;
   for(let h=1;h<Q;h++){let s=(r+p)%Q;A[s]=A[r]+Q-1-2*s;S+=A[s];r=s}
   let a=0n,b=0n,d=0n;const q=BigInt(Q);
   for(let s=0;s<Q;s++){let v=q*BigInt(A[s])-BigInt(S);a+=abs(v);b+=v*v;d+=v**4n;
     ok(A[s]-A[(s-p+Q)%Q]===Q-1-2*s,'finite sawtooth primitive');st.finiteSawtoothCells++}
   const L=BigInt(Math.floor(Math.log2(Q)));
   ok(16n*a*a>=q*b&&q*d<=16n*b*b,'finite L1-L2-L4 comparison');
   ok(2048n*a*a>=L*4n*q**6n&&a*a<=4n*L*q**6n,'finite logarithmic bracket');
   st.finiteSawtoothOrbits++;[p,Q]=[Q,p+Q];
 }
 return st;
}
console.log(JSON.stringify(run(),null,2));
