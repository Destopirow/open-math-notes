'use strict';
/* Run with node check-orbit-envelope.cjs. Exact integer comparisons throughout. */
function audit(){
const need=(z,m)=>{if(!z)throw Error(m)};
const abs=n=>n<0n?-n:n;
function conv(as){let P=1n,p=0n,Q=0n,q=1n;const arr=[[p,q]];
  for(const a0 of as){let a=BigInt(a0);[P,p]=[p,a*p+P];[Q,q]=[q,a*q+Q];arr.push([p,q]);}return arr;}
const le=(x,y)=>x[0]*y[1]<=y[0]*x[1], min=(x,y)=>le(x,y)?x:y, mult=(x,n)=>[x[0]*n,x[1]];
const seqs=[[1,1,1,1,1,1,1,1,1,2,3],[3,3,2,3,2,6,7],[4,1,17,1,9,4],[6,47,2,3,4],[4,2,499,2,3],[1,4,1,2,1,3,1,48,3],[3,1103,1,2,5],[2,1,1,3,4,2,6]];
const count={rationalFixtures:0,convergentBounds:0,orbitMatches:0,bracketNoises:0,allHarmonicChecks:0,correlatedFiberCells:0,physicalPairModes:0,aggregateReadoutCoefficients:0};
for (const as of seqs){
 count.rationalFixtures++;const cs=conv(as),[a,b]=cs[cs.length-1];
 for(let i=0;i<cs.length-1;i++){
  const [p,q]=cs[i], [p2,Q]=cs[i+1], err=abs(q*a-p*b);
  need(abs(q*p2-Q*p)===1n,'adjacent determinant');need(err*Q<=b&&err*(Q+q)>=b,'gap sandwich');count.convergentBounds++;
  if(q<=5000n){const seen=new Set();
   for(let t=0n;t<q;t++){let pos=t*p%q;need(!seen.has(pos),'grid permutation');seen.add(pos);
    // Match t*a/b to t*p/q, before reducing modulo one (an upper bound).
    need(t*err*Q<=b*q,'orbit displacement at most 1/Q');count.orbitMatches++;}}
  if(q<3n)continue;
  const tset=new Set([q*q,q*q+1n,(q*q+q*Q)/2n,q*Q-1n,q*Q,q*Q+1n,(q*Q+Q*Q)/2n,Q*Q-1n,Q*Q]);
  for(const t of tset){
   if(t<q*q||t>Q*Q)continue; // delta=1/t
   const m=min([1n,q],[Q,t]);let env=[1n+t,t];
   for(const [,v] of cs)env=min(env,[t+v*v,t*v]);
   need(le(m,env)&&le(env,mult(m,2n)),'two-scale envelope disagrees with exhaustive search');count.bracketNoises++;
   // Exact lower mode at q, and upper supremum bound using ||k alpha|| not its chord.
   const gap=(k)=>{const s=(a*k)%b;return s<b-s?s:b-s;};
   const harm=(k)=>min([1n,k],[b,t*gap(k)]);
   need(le(m,harm(q)),'physical lower mode does not span two-scale bracket');
   for(let k=3n;k<b&&k<=450n;k++){need(le(harm(k),mult(env,2n)),'off-convergent violation');count.allHarmonicChecks++;}
  }
 }
}
// Two non-product signed fibers on an actual cyclic grid. This tests (I-T) telescope and
// unchanged holding marginal exactly; it does not compare a product-fiber norm to joint W1.
for(const b of [7,11,19,29])for(const a of [1,3,5])for(const d of [0,1]){
 const mass=Array.from({length:b},(_,t)=>((t*t+(a+2)*t+7*d*t+2*d)%17)-8);
 const get=t=>mass[(t%b+b)%b], tot=mass.reduce((u,v)=>u+v,0);
 for(let q=1;q<=b;q++)for(let i=0;i<b;i++){
  let orb=0,weighted=0,all=0;for(let j=0;j<b;j++){all+=get(i-j*a);if(j<q){orb+=get(i-j*a);
     if(j<q-1)weighted+=(q-1-j)*(get(i-j*a)-get(i-(j+1)*a));}}
  need(q*get(i)-orb===weighted&&all===tot,'correlated-fiber telescope or marginal');count.correlatedFiberCells++;
 }
}
// Laurent variables z=exp(2pi i t), u=exp(2pi i alpha). Conditional 120*registered probabilities.
const rows=[[[3,0],[40,0],[3,0]],[[0,3],[40,0],[0,-3]],[[-3,-3],[40,0],[-3,3]]];
const add=(map,key,re,im)=>{const [a,b]=map.get(key)||[0,0];map.set(key,[a+re,b+im]);};
for(const g of [0,1]){
 const sum=new Map();
 for(const left of rows)for(const right of rows){
  const spec=new Map();
  for(let e=-1;e<=1;e++)for(let f=-1;f<=1;f++){
    const [a,b]=left[e+1],[c,d]=right[f+1], key=[e+f,g*f].join(',');
    add(spec,key,a*c-b*d,a*d+b*c);add(sum,key,a*c-b*d,a*d+b*c);}
  for(let k=3;k<=75;k++)for(let u=-1;u<=1;u++){
   const [a,b]=spec.get(k+','+u)||[0,0],[c,d]=spec.get(-k+','+u)||[0,0];
   need(a+c===0&&b+d===0,'pair sees a forbidden cos mode');count.physicalPairModes++;}
 }
 for(const [key,[re,im]] of sum){need(re===(key==='0,0'?14400:0)&&im===0,'pair normalization');count.aggregateReadoutCoefficients++;}
}
return {status:'PASS',arithmetic:'exact integers; linear readout parts scaled by 120',...count};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(audit(),null,2));
