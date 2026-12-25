// Independent fixtures for synchronized sparse-gain theorem. Node or standard JS.
let seed=20261225;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n},assert=(x,m)=>{if(!x)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a,mod=(x,n)=>((x%n)+n)%n;
const sum=a=>a.reduce((x,y)=>x+y,0),L1=a=>sum(a.map(Math.abs)),shift=(a,r)=>a.map((_,i)=>a[mod(i-r,a.length)]),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,c)=>a.map(x=>x*c),diff=(a,r)=>sub(a,shift(a,r)),med=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
let counts={physical:0,blocks:0,orbit:0,cuts:0,coarea:0,primitive:0,order:0,mixing:0,pigeonhole:0};
// Physical rows: each independent increment has at most two distinct positive chunk lengths.
for(let p=1;p<=4;p++)for(let trial=0;trial<120;trial++){
 let n=23,B=p+rnd(40),D=Math.floor(B/p),shifts=Array.from({length:p+1},()=>rnd(n)),rows=shifts.map(()=>Array.from({length:n},()=>rnd(17)-8)),g=rnd(p+1),ls=shifts.map((_,i)=>i).filter(i=>i!==g),h=ls.map(()=>rnd(5*D+1));
 let menu=new Set([0]);for(let v of h){let prev=[...menu];for(let x of prev){menu.add(x+D);menu.add(x+v%D)}}assert(menu.size<=3**p&&[...menu].every(i=>i<=B),'menu');counts.physical++;
 let res=rows[g];for(let l=0;l<p;l++)res=diff(res,h[l]*(shifts[g]-shifts[ls[l]]));
 let choices=h.map(v=>Array.from({length:Math.ceil(v/D)},(_,j)=>[j*D,Math.min(D,v-j*D)])),acc=Array(n).fill(0);
 const row=b=>rows.reduce((s,a,i)=>add(s,shift(a,b*shifts[i])),Array(n).fill(0));
 function rec(a){if(a.length<p){for(let v of choices[a.length])rec([...a,v]);return}
  // Independently expand subset of lifted row combinations on the physical menu.
  let out=Array(n).fill(0);
  for(let mask=0;mask<2**p;mask++){
   let b=0,trans=0,sgn=1;for(let j=0;j<p;j++){let u=a[j][1];if(mask>>j&1){b+=u;sgn=-sgn;trans-=u*shifts[g]}else trans+=u*(shifts[ls[j]]-shifts[g])}
   assert(menu.has(b),'unobserved row');out=add(out,mul(shift(row(b),trans),sgn));
  }
  // Difference orientation adjustment: expand product (T_l - row advance) after true target translation.
  let intended=rows[g];for(let j=0;j<p;j++)intended=diff(intended,a[j][1]*(shifts[g]-shifts[ls[j]]));
  // out = T_(sum u*(s_l-s_g)) intended
  let off=a.reduce((s,v,j)=>s+v[1]*(shifts[ls[j]]-shifts[g]),0);
  assert(out.every((x,i)=>x===shift(intended,off)[i]),'rectangular');
  let z=a.reduce((s,v,j)=>s+v[0]*(shifts[g]-shifts[ls[j]]),0);acc=add(acc,shift(intended,z));
 }
 rec([]);assert(acc.every((x,i)=>x===res[i]),'chunk telescope');counts.blocks++;
}
// Rational convergent shadows and synchronized common generator grid. Exact rational coordinate denominators q^2*n.
for(let q=2;q<=43;q++)for(let u=1;u<q;u++)if(gcd(q,u)===1)for(let a of [-5,-3,-1,1,2,4]){
 let seen=new Map();for(let h=0;h<q;h++)seen.set(mod(h*a*u,q),h);
 assert(seen.size===q/gcd(q,Math.abs(a)),'rational grid multiplicity');
 for(let r=0;r<17;r++){
  let best=Infinity;for(let h of seen.values()){let L=q*q*17,z=mod(h*a*(u*q+1)*17-r*q*q,L);best=Math.min(best,Math.min(z,L-z))}
  assert(best<=q*17*(Math.abs(a)+gcd(q,Math.abs(a))),'same generator approx');counts.orbit++;
 }
}
// Generate independent symmetric lists, exact cut and mean-vs-median coarea bound.
for(let n of [7,9,11,13,15]){
 let d=32,gs;while(true){gs=Array.from({length:d},()=>rnd(n));if(Array.from({length:n-1},(_,k)=>Math.abs(sum(gs.map(g=>Math.cos(2*Math.PI*(k+1)*g/n)))/d)).every(a=>a<=.5))break}
 for(let mask=1;mask<2**n-1;mask++){
  let a=Array.from({length:n},(_,i)=>mask>>i&1),small=Math.min(sum(a),n-sum(a));
  assert(2*sum(gs.map(g=>L1(diff(a,g))))>=small*d,'cut');counts.cuts++;
 }
 for(let i=0;i<160;i++){
  let f=Array.from({length:n},()=>rnd(101)-50),mn=sum(f)/n,dev=sum(f.map(x=>Math.abs(x-mn))),budget=sum(gs.map(g=>L1(diff(f,g))))/d;
  assert(dev<=4*budget+1e-7,'coarea');counts.coarea++;
  // discrete circle primitive equivalence via exact dual sign with zero-sum slope at median.
  let c=med(f),sg=f.map(x=>Math.sign(x-c)),ss=sum(sg),zeros=sg.filter(x=>x===0).length;
  let test=sg.map(x=>x||(-ss/zeros));assert(Math.abs(sum(test))<1e-7&&test.every(x=>Math.abs(x)<=1),'dual slope');
  assert(Math.abs(sum(test.map((x,i)=>x*f[i]))-sum(f.map(x=>Math.abs(x-c))))<1e-7,'KR primitive');counts.primitive++;
 }
 // normalized finite convolution: spectral mixing bound
 let trans=Array(n).fill(0);for(let g of gs){trans[g]+=1/(2*d);trans[mod(-g,n)]+=1/(2*d)}
 let cur=Array(n).fill(0);cur[0]=1;for(let t=1;t<=12;t++){cur=Array.from({length:n},(_,i)=>sum(trans.map((a,k)=>a*cur[mod(i-k,n)])));assert(sum(cur.map(a=>Math.abs(a-1/n)))<=Math.sqrt(n-1)*2**(-t)+1e-9,'mix');counts.mixing++}
}
// Exact algebra of high-order difference reduction with isometric translations.
for(let p=1;p<=5;p++)for(let n of [11,19,29])for(let trial=0;trial<100;trial++){
 let f=Array.from({length:n},()=>rnd(21)-10),r=rnd(n),N=2+rnd(7),A=a=>Array.from({length:n},(_,i)=>sum(Array.from({length:N},(_,j)=>a[mod(i-j*r,n)]))),G=a=>Array.from({length:n},(_,i)=>sum(Array.from({length:N-1},(_,j)=>(N-1-j)*a[mod(i-j*r,n)])));
 assert(diff(G(f),r).every((v,i)=>v===N*f[i]-A(f)[i]),'Abel identity');
 let comp=f;for(let j=1;j<p;j++)comp=sub(mul(comp,N),A(comp));comp=diff(comp,r);let rhs=f;for(let j=1;j<p;j++)rhs=G(rhs);for(let j=0;j<p;j++)rhs=diff(rhs,r);assert(comp.every((x,i)=>x===rhs[i]),'order factor');counts.order++;
}
// Simultaneous recurrence pigeonhole for arbitrary gain ceilings; rational version exact.
for(let d=1;d<=4;d++)for(let Q=2;Q<=5;Q++)for(let tr=0;tr<20;tr++){
 let den=1009,num=1+rnd(den-1),b=Array.from({length:d},()=>1+rnd(1000000)),hist=new Map(),found=0;
 for(let t=0;t<=Q**d;t++){let key=b.map(x=>Math.floor(mod(t*mod(x*num,den),den)*Q/den)).join(',');if(hist.has(key)){found=t-hist.get(key);break}hist.set(key,t)}
 assert(found>0&&found<=Q**d,'pigeonhole');assert(b.every(x=>{let a=mod(found*mod(x*num,den),den);return Math.min(a,den-a)*Q<=den}),'recurrence');counts.pigeonhole++;
}
console.log(JSON.stringify(counts));
