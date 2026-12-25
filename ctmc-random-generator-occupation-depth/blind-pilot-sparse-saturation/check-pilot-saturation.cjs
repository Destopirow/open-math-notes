'use strict';
function run(){const ok=(v,msg)=>{if(!v)throw Error(msg);},mod=(x,n)=>(x%n+n)%n;
 const le=(a,b)=>a[0]*b[1]<=b[0]*a[1],min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a;
 const out={status:'PASS',rationalRegistrations:0,coverageLevels:0,allEdgeTargetChecks:0,selectedSubsetSums:0,commonPilotReports:0,pilotCompatibleCandidates:0,unoccupiedNodeAmbiguities:0,positiveMassToleratedAlternatives:0,cyclicConvolutionCells:0,strongMixingCertificates:0};
 function cover(s,M,G,t,solutions){ // r=1/G, D=ceil(r/delta); grid n=G. Actual rational orbit exhaustive to period M.
  const D=Math.ceil(t/G);
  for(let g=0;g<s.length;g++)for(let l=0;l<s.length;l++)if(g!==l){let a=s[g]-s[l];
   for(let j=0;j<G;j++){let h=-1;for(let k=0;k<=Math.min(M,D);k++){let v=mod((k*a)*G-j*M,G*M);
     if(Math.min(v,G*M-v)<=M){h=k;break;}}
    if(h<0)return false;if(solutions)solutions[g+':'+l+':'+j]=h;}}
  return true;
 }
 for(const M of [37,53,67,97,127])for(const s of [[0,3,17],[0,2,9],[0,7,15],[0,3,7,11]])for(const d of [3,4,5,6,7]){
  let t=2**(2*d),G=2**d,R=[1,t];
  for(let i=0;i<s.length;i++)for(let j=0;j<i;j++)for(let k=1;k<=M;k++){let v=mod(k*(s[j]-s[i]),M);v=Math.min(v,M-v);
   R=max(R,v?min([1,k],[M,t*v]):[1,k]);}
  let sol={};
  for(;;){out.coverageLevels++;sol={};if(cover(s,M,G,t,sol))break;G/=2;ok(G>=1,'missing trivial cover');}
  ok(le([1,G],[8*R[0],R[1]]),'selected level exceeds oracle multiple');const D=Math.ceil(t/G);
  for(let g=0;g<s.length;g++)for(let j=0;j<G;j++){
   const inc=[];for(let l=0;l<s.length;l++)if(g!==l){let h=sol[g+':'+l+':'+j];inc.push(h);let v=mod(h*(s[g]-s[l])*G-j*M,G*M);
    ok(h<=D&&Math.min(v,G*M-v)<=M,'reference certificate');out.allEdgeTargetChecks++;}
   for(let mask=0;mask<2**inc.length;mask++){let b=inc.reduce((v,h,l)=>v+((mask>>l)&1)*h,0);
    ok(b<=(s.length-1)*D&&b/t<=(s.length-1)*(1/G+1/t),'gain or noise inflation');out.selectedSubsetSums++;}
  }out.rationalRegistrations++;
 }
 // Toy pilot catalogue: exact cyclotomic coefficient representations on Z/64.
 // Coefficient l1 tolerance is a SUFFICIENT complex-score bound, not an identity for its norm.
 const M=64,candidates=[];
 function sig(s,w){let result=[];for(const b of [1,2]){let v=Array(32).fill(0);for(let g=0;g<3;g++){
    let r=mod(s[g]*b,64);v[r%32]+=(r<32?1:-1)*w[g];}result.push(v);}return result;}
 for(const a of [5,6,7])for(const b of [14,15,16,17])for(const w2 of [0,1,2,3]){let w=[40-w2,24,w2],s=[0,a,b];candidates.push({w,s,Y:sig(s,w)});}
 function fit(A,B){return A.every((v,b)=>v.reduce((z,u,j)=>z+Math.abs(u-B[b][j]),0)<=2);}
 function select(Y){const pass=candidates.filter(c=>fit(c.Y,Y));let G=8;
   while(G>=1){const ref=pass.find(c=>cover(c.s,64,G,64));if(ref)return [ref,G,pass];G/=2;}throw Error('pilot lost all candidates');}
 for(const c of candidates){const [ref,G,pass]=select(c.Y);ok(fit(ref.Y,c.Y)&&cover(ref.s,64,G,64),'invalid pilot reference');
  for(const w of pass){out.pilotCompatibleCandidates++;
   if(w.s[2]!==c.s[2]&&c.w[2]===0&&w.w[2]===0){out.unoccupiedNodeAmbiguities++;ok(select(w.Y)[0]===ref,'identical report selected different reference');}
   if(w.s[2]!==c.s[2]&&c.w[2]>0&&w.w[2]>0)out.positiveMassToleratedAlternatives++;}
  out.commonPilotReports++;}
 ok(out.unoccupiedNodeAmbiguities&&out.positiveMassToleratedAlternatives,'absent pilot ambiguity controls');
 // Certify finite power mixing directly by integer path-count convolution. This does not assume the graph is random after selection.
 for(const n of [67,101,193,257,509]){let x=137+n,d=Math.ceil(4*Math.sqrt(n)),S=[];
  for(let j=0;j<d;j++){x=(16807*x)%2147483647;let a=x%n;S.push(a,mod(-a,n));}
  let cnt=Array(n).fill(0n);cnt[0]=1n;for(let t=0;t<4;t++){let next=Array(n).fill(0n);
   for(let j=0;j<n;j++)for(const a of S)next[mod(a+j,n)]+=cnt[j];cnt=next;out.cyclicConvolutionCells+=n;}
  const den=BigInt(S.length)**4n,err=cnt.reduce((s,a)=>{let z=BigInt(n)*a-den;return s+(z<0n?-z:z);},0n);
  ok(2n*err<=BigInt(n)*den,'four-step signed l1 kernel error over 1/2');out.strongMixingCertificates++;}
 return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
