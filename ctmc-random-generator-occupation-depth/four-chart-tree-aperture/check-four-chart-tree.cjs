'use strict';
function run(){
 const ok=(x,s)=>{if(!x)throw Error(s)},md=(a,n)=>{a=((a%n)+n)%n;return Math.min(a,n-a)};
 const stats={treeMenus:0,anchoredOutside:0,freeOutside:0,cardinalProducts:0,crossDilationSearches:0,positiveDilationTrials:0,nonunitSelected:0,zeroHighAliasesRejected:0,anchorTests:0,unbalancedNearTests:0,nearSegmentSamples:0,unitCircleSubtractions:0,resolvedBoundChecks:0,dyadicScaleChecks:0,resolvedScales:0,unresolvedScales:0,fractionalCapChecks:0,torusPoints:0,noncollisionTorusPoints:0,foldedTailBounds:0};
 const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
 function tree(x,N){
  let ed=pairs.map(([i,j])=>md(x[i]-x[j],N)),idx=ed.indexOf(Math.min(...ed)),[i,j]=pairs[idx],other=[0,1,2,3].filter(l=>l!==i&&l!==j);
  const dsp=l=>Math.min(md(x[l]-x[i],N),md(x[l]-x[j],N));
  other.sort((l,r)=>dsp(l)-dsp(r)||l-r);const [l,f]=other;return {ed,i,j,l,f,u:ed[idx],w:dsp(l),v:dsp(f)}
 }
 for(const N of [24,37,60,97]){
  for(let x1=1;x1<N;x1+=N>40?4:2)for(let x2=x1+1;x2<N;x2+=N>40?5:2)for(let x3=x2+1;x3<N;x3+=N>40?5:2){
    const x=[0,x1,x2,x3],{ed,i,j,l,f,u,w,v}=tree(x,N);
    for(let B of [4,7,13,24,49,97,255]){
      const cap=t=>Math.min(N,B*t),nom=cap(u)*cap(w)*cap(v);
      const ds=x.map((_,g)=>pairs.reduce((d,[a,b],z)=>g===a||g===b?d*cap(ed[z]):d,1));
      ok(Math.min(...ds)*8>=nom&&Math.min(...ds)<=8*nom,'tree-star product');stats.cardinalProducts+=4;
      stats.treeMenus++;if(f===0)stats.anchoredOutside++;else stats.freeOutside++;
      const yp=(13*x[l]+7*x[f]+B)%N,extended=[...ed,...[i,j,l].map(g=>md(yp-x[g],N))];
      let D=Math.min(Math.floor(B/4),Math.floor(N/u)),yes=0;
      let oldWouldAlias=false;
      for(let d=1;d<=D;d++){stats.positiveDilationTrials++;
        const good=z=>96*md(d*z,N)>=cap(z);
        if(ed.every(good)&&extended.slice(6).some(z=>z>0&&md(d*z,N)===0))oldWouldAlias=true;
        if(!yes&&extended.every(good))yes=d;
      }
      ok(yes>0,'nine-coordinate dilation');stats.crossDilationSearches++;if(yes!==1)stats.nonunitSelected++;
      if(oldWouldAlias)stats.zeroHighAliasesRejected++;
    }
  }
 }
 // A fixed isolated anchor is annihilated on both sides by one far root. Cubic
 // cardinal tests on a line check the W/U leverage and the local 1/U derivative.
 const ab=x=>x<0n?-x:x;for(let U of [1,2,3,4])for(let W of [5,9,17,25])for(let V of [100,200])for(let g=0;g<3;g++)for(let q=0;q<4;q++){
   let x=[0,U,W],y=x.map((z,i)=>i===g?z+W:q&(1<<(i<g?i:i-1))?z+12*W:z+W);
   let roots=x.filter((z,i)=>i!==g).map(z=>{let i=x.indexOf(z);return Math.abs(y[i]-z)>8*W?y[i]:z});
   roots.push(V);let P=t=>roots.reduce((s,a)=>s*BigInt(t-a),1n),den=P(x[g]);ok(den!==0n&&P(V)===0n,'fixed far root');
   let der=t=>roots.reduce((s,_,i)=>s+roots.reduce((v,z,j)=>i===j?v:v*BigInt(t-z),1n),0n);
   for(let i=0;i<3;i++)if(Math.abs(y[i]-x[i])<=8*W)for(let t=x[i];t<=y[i];t++){
      ok(ab(P(t))*BigInt(U)<=128n*BigInt(W)*ab(den),'near amplitude leverage');
      ok(ab(der(t))*BigInt(U)<=128n*ab(den),'near derivative');stats.nearSegmentSamples++;
   }
   stats.anchorTests++;if(W>4*U)stats.unbalancedNearTests++;
 }
 // Gaussian integer divided-difference saving, with a physically separated
 // distant node. All points have common modulus S. No floating arithmetic.
 const O=[0n,0n],I=[1n,0n],add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-c,b-d],
 mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],sc=([a,b],n)=>[a*n,b*n],sq=([a,b])=>a*a+b*b;
 function hom(nodes,k){let h=[I,...Array(k).fill(O)];for(const z of nodes)for(let j=1;j<=k;j++)h[j]=add(h[j],mul(z,h[j-1]));return h}
 for(let t of [7n,15n,32n,61n])for(let b of [9n,21n,47n])for(let sg of [1n,-1n]){
   let R=t*t+1n,S0=b*b+1n,S=R*S0,x=sc(I,S),y=sc([-1n,0n],S),z=[sc([t*t-1n,2n*t],S0),sc([b*b-1n,2n*b*sg],R),sc([0n,1n],S)];
   let h=hom([x,y,...z],44),hx=hom([x,...z],45),hy=hom([y,...z],45);
   for(let j=0;j<=44;j++){
     const val=mul(sub(y,x),h[j]),diff=sub(hy[j+1],hx[j+1]);ok(sq(sub(val,diff))===0n,'complete homogeneous subtraction');
     const B=BigInt(j+4),bound=2n*(B*(B-1n)*(B-2n)/6n)*S**BigInt(j+1);
     ok(sq(val)<=bound*bound,'four-variable separated bound');stats.unitCircleSubtractions++;stats.resolvedBoundChecks++;
   }
 }
 // Exponents in base two: B=2^(3j), v=2^(-3a). Negative exponents
 // hereafter refer to small quantities via their reciprocal-log exponents.
 for(let j=1;j<=18;j++)for(let a=1;a<=4*j+2;a++)for(let w=3*a;w<=3*a+14;w+=2)for(let u=w;u<=w+12;u+=3){
   const b=3*j,v=3*a,cap=Math.max(0,v-b),r=Math.max(v,(v+3*b-cap)/3);
   // r^3 B^3 bar(v) <= v. The optimized r is either v or equality.
   ok(3*r>=v+3*b-cap-1e-8,'balance');
   ok(r===v||Math.abs(3*r-v-3*b+cap)<1e-8,'active radius');
   const jl=u+w+v-2*r;
   ok(jl<=u+w-4*j+1e-8&&jl<=u+w+v/2-2*b+1e-8,'fractional metric envelopes');
   if(v>=b){ok(Math.abs(r-Math.max(v,4*j))<1e-8,'unresolved radius');stats.unresolvedScales++}
   else{ok(Math.abs(r-(b+v/3))<1e-8,'resolved radius');stats.resolvedScales++}
   if(w<=r){ok(jl<=u+1e-8,'no order beyond one gap when w_dist >= r_dist');}
   stats.dyadicScaleChecks++;stats.fractionalCapChecks+=2;
 }
 for(const N of [17,29,41]){
   let counts=Array.from({length:12},()=>[0,0,0]);
   for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++){stats.torusPoints++;
     if(!a||!b||!c||a===b||a===c||b===c)continue;let{u,w,v}=tree([0,a,b,c],N);stats.noncollisionTorusPoints++;
     for(let m=0;m<counts.length;m++){let M=2**m;
       if(u*M<N)counts[m][0]++;
       if(u*u*w*w*v*M*M<N**5)counts[m][1]++;
       if(u*w*v*M<N**3)counts[m][2]++;
     }
   }
   for(let j=0;j<counts.length;j++)for(let l=0;l<3;l++){ok(counts[j][l]*2**j<=128*N**3*(1+j)**l,'finite tree tail');stats.foldedTailBounds++;}
 }
 return stats;
}
console.log(JSON.stringify(run(),null,2));
