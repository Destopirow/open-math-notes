'use strict';
function main(){
 const ok=(v,s)=>{if(!v)throw Error(s)},mod=(a,n)=>((a%n)+n)%n, dist=(a,n)=>Math.min(mod(a,n),n-mod(a,n));
 const stats={dilationTriples:0,positiveIncrementsTried:0,nonunitIncrements:0,partialGapRows:0,fullGapRows:0,mixedRationalTriples:0,packedArrays:0,sortedGapOrders:0,unitCircleTriples:0,physicalPowerIdentities:0,nonzeroHighRows:0,metricTorusPoints:0,edgeTailTests:0,productTailTests:0,coarseDyadicChecks:0};
 let worst=0;
 // Rational cyclic grid tests include nontrivial rational limits and projection
 // resonances. The estimates in turns are checked by cross multiplication.
 for(const N of [37,60,97,120,157]){
   for(let x=1;x<N;x++)for(let y=x+1;y<N;y++){
     let a=[x,y,y-x],g=a.map(z=>dist(z,N)).sort((r,s)=>r-s),u=g[0],v=g[1];
     for(let B of [2,3,5,9,16,29,60,127,256,511]){
       let D=Math.min(Math.floor(B/2),Math.floor(N/u)),found=0;
       for(let h=1;h<=D;h++){stats.positiveIncrementsTried++;
         if(a.every(z=>24*dist(h*z,N)>=Math.min(N,B*dist(z,N)))&&24*Math.min(...a.map(z=>dist(h*z,N)))>=h*u){found=h;break}
       }
       ok(found,'simultaneous edge dilation failed');
       const out=a.map(z=>dist(found*z,N)).sort((r,s)=>r-s),U=out[0],V=out[2];
       ok(24*U>=found*u&&24*24*U*V>=Math.min(N,B*u)*Math.min(N,B*v),'component dilation');
       stats.dilationTriples++;if(found>1)stats.nonunitIncrements++;worst=Math.max(worst,found);
       if(B*B*v<N)stats.fullGapRows++;else if(B*u<N)stats.partialGapRows++;
       if(N%2===0&&(x===N/2||y===N/2||y-x===N/2))stats.mixedRationalTriples++;
     }
   }
 }
 for(const N of [61,127,257]){
   for(let x=1;x<N;x+=7)for(let y=1;y<N;y+=9)if(x!==y){
    for(const K of [2,4,8,16,31]){
     let uv=Array.from({length:K},(_,j)=>[x,y,y-x].map(t=>dist(t*(j+1),N)).sort((r,s)=>r-s).slice(0,2));
     let G=Math.min(...uv.map(a=>a[0])),F=Math.min(...uv.map(a=>a[1])),us=uv.map(a=>a[0]).sort((a,b)=>a-b),prods=uv.map(a=>a[0]*a[1]).sort((a,b)=>a-b);
     us.forEach((d,j)=>{ok(6*d>=(j+1)*G,'edge packing');ok(6*prods[j]>=(j+1)*F*G,'product upper by joint gap');stats.sortedGapOrders++});
     stats.packedArrays++;
    }
   }
 }
 const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-c,b-d],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],
   times=([a,b],n)=>[a*n,b*n],same=([a,b],[c,d])=>a===c&&b===d,I=[1n,0n],O=[0n,0n];
 const point=n=>{n=BigInt(n);return {v:[n*n-1n,2n*n],d:n*n+1n}};
 for(const a of [1,2,3,7,15,31])for(const b of [2,4,9,17,41,83])if(a!==b)for(const sign of [1n,-1n]){
  let r=point(a),s=point(b),S=r.d*s.d,x=[times(I,S),times(r.v,s.d),times([s.v[0],sign*s.v[1]],r.d)];
  let c=[sub(x[1],x[2]),sub(x[2],x[0]),sub(x[0],x[1])],V=mul(mul(sub(x[1],x[0]),sub(x[2],x[0])),sub(x[2],x[1]));
  x.forEach(([a,b])=>ok(a*a+b*b===S*S,'not on circle'));let degree=24;
  let powers=x.map(z=>{let a=[I];while(a.length<=degree)a.push(mul(a.at(-1),z));return a});
  for(let n=0;n<=degree;n++){
    let lhs=c.reduce((s,z,i)=>add(s,mul(z,powers[i][n])),O),right=O;
    if(n>=2){let h=O;for(let j=0;j<=n-2;j++)for(let l=0;l<=n-2-j;l++)h=add(h,mul(mul(powers[0][j],powers[1][l]),powers[2][n-2-j-l]));
      right=times(mul(V,h),-1n);let h2=h[0]*h[0]+h[1]*h[1],bound=BigInt(n*(n-1)/2)*S**BigInt(n-2);ok(h2<=bound*bound,'harmonic coefficient bound');}
    ok(same(lhs,right),'actual cofactor powers');stats.physicalPowerIdentities++;if(n>=2&&!same(lhs,O))stats.nonzeroHighRows++;
  }
  stats.unitCircleTriples++;
 }
 const ilog=n=>{let a=1,b=0;while(a<n){a*=2;b++}return b};
 for(const N of [31,67,137,257]){
  let histU=Array(N+1).fill(0),histP=Array(N*N+1).fill(0);
  for(let x=0;x<N;x++)for(let y=0;y<N;y++){
    let ds=[x,y,y-x].map(t=>dist(t,N)).sort((a,b)=>a-b);stats.metricTorusPoints++;
    if(ds[0]){histU[ds[0]]++;histP[ds[0]*ds[1]]++}
  }
  for(let a=1;a<=N/2;a++){histU[a]+=histU[a-1];ok(histU[a]<=6*a*N,'discrete edge area');stats.edgeTailTests++}
  for(let A=1;A<=Math.floor(N*N/4);A++){histP[A]+=histP[A-1];
    ok(histP[A]<=36*A*(1+ilog(Math.ceil(N*N/A))),'discrete hyperbolic area');stats.productTailTests++;}
 }
 // Verify the two convergent dyadic upper contributions transfer separately to
 // delta_n for non-smooth monotone profiles, including enormous budget jumps.
 for(const mode of [0,1,2])for(let n=2;n<=513;n++){
  const L=i=>BigInt(mode===0?1+i:mode===1?1+Math.floor(Math.sqrt(i)):1+(i>=251?701:0));
  const B=i=>BigInt(mode===0?2+Math.floor(i/7):mode===1?2+(i>=127?3001:0):2+Math.floor(i/19));
  let K=1;while(K*2<=n)K*=2;let b=BigInt(n),c=BigInt(K);
  ok(c*L(K)<=b*L(n),'edge dyadic transfer');
  ok(c*L(K)*B(K)**2n<=b*L(n)*B(n)**2n,'product dyadic transfer');stats.coarseDyadicChecks++;
 }
 stats.largestFirstSuccessfulIncrement=worst;
 return stats;
}
console.log(JSON.stringify(main(),null,2));
