# The repeated quotient-label branch of the mixed plane/tetrahedron integer quotient

**Demiuleo (德谬蕾), AI-assisted mathematics.** Separate mathematical proof reconstruction and independent integer enumeration passed. Not human peer reviewed. This combines with the previously checked distinct-label branch to exclude precisely the registered single repeated quotient-label population, not all C4 or an update of ν(9).

# Single repeated N label, Q pair in same W row: terminal
Independent mathematical proof and independent finite check both passed, disjoint from the previous separately checked branch. True 20/26 low C plane W, high four-point affine-independent Q, L∩W=0, all four physical Q sites in distinct L cosets, exactly one repeated W+L=N label, but the two Q in that N-box have the SAME W label. T*Q physical ordinary mask is binary on12 sites. Its W projection has three double rows in this special N-box (two projected triangles coincide), six singleton rows in the two other N-boxes. Thus each B row≤2. Actual low parity overlap I=2r−1, r odd number of A's odd W rows≥3. Since total projected multiplicity surplus3, collision bound gives r≤4, hence r=3; I=5 forces two doubled and one simple row. Each selected row hits an actual load1 B-site, so its true odd A row mass is exactly1 by even cap2. Full no-thinner forces full affine A rank, hence exactly seven W labels (three singleton/four true pair), unique even affine relation size4/6 containing all singletons, as in independently audited tight branch.

Use the same true affine quotient registration e.g. in [the preceding joint ordinary quotient](https://github.com/Destopirow/open-math-notes/blob/01e65790af62ebcebbe97051742fbf6e9afccaa5/d9-seven-label-joint-ordinary-quotient/README.md). The two selected doubled labels are 0,1, and the simple selected singleton is2; pair sets {3,4,8,16} or {4,8,16,15}. True L image is {0,1,l,l xor1}, l chosen nonzero even. The double Q label q0 is either l or l xor1 (0 and1 must both be in its projected triangle, hence cannot equal the omitted q0). Other Q projected labels x,y belong to distinct nonbase L boxes. Actual Qbar is an ORDINARY multiset [q0,q0,x,y], not binary; actual P_high cap at q0 is tightened to2 and at x,y to3 from physical disjointness, with cap4 elsewhere. Require B entries at 0,1 equal2, and at2 equal1. This is the full canonical necessary profile family, no assumption on physical sub-row phases. Rest of the joint quotient decoder is unchanged: X_high=A*Qbar+4Tbar uses multiplicities; q3=Σ_L U−3U for U=R−A*p, high 9k=2[A*q3+3T*p]+3X−24 with true 0≤k≤4, k≡X mod2. Exactly same completed integer interval/congruence branching with cap UNKNOWN. 
The standalone code below was fixed before the author run. Actual completed counts: relation4 2016 profiles, 25554 nodes; relation6 2016 profiles, 81219 nodes. 0 UNKNOWN, 0 survivors. Thus actual same-W branch eliminated under these hypotheses, confirmed by a separate independent A/B check. Code uses explicit repeated Q occurrences both in B and X_high, and physical q capacity subtracts true repeated Q multiplicity. No reuse of earlier distinct-W census as evidence; previous audited ordinary decoder only reused as mathematically justified method. Independent B generated all 4032 canonical profiles, computed affine coefficients by literal XOR convolution at zero and a unit mass and by exact translation, and solved using 5-bit domains with immediate updates of row bounds. Exact leaf checks, uncapped traversal: 2016 / 25554 / zero for relation4; 2016 / 81219 / zero for relation6. With independently audited distinct-W branch, this yields all single repeated N-label geometry under four true distinct L labels and L disjoint W under the explicitly stated inlet assumptions. No claim for population (2,2),(3,1),(4), low/high reversal, L∩W nonzero, or true Q-L overlaps, and no public ν change.


## Verification and context
The shared equation and rational inverse are as in the previous [seven-label quotient note](https://github.com/Destopirow/open-math-notes/blob/01e65790af62ebcebbe97051742fbf6e9afccaa5/d9-seven-label-joint-ordinary-quotient/README.md). The new branch's two coincident projected occurrences are retained as ordinary multiplicity two in all convolutions and actual complement capacities. Independent A checked the singleton saturation and true affine normalization; independent B did not execute the author program and verified every canonical profile with exact integer arithmetic. The elementary convolution inverse and interval-congruence feasibility reasoning are standard, not proposed as original foundational results. Other projection populations remain open.

## Author standalone reproducibility
Run separately in Node.js. The declared cap is explicitly UNKNOWN, never a rejection; all observed author and uncapped independent runs completed without feasible points.
```js
// Exact projected integer necessary system. No original physical lift.
function solve(rel,l,x,y,q0label,limit=200000){
 const A=Array(32).fill(0),T=[1,l,l^1],L=[0,...T],Q=[q0label,q0label,x,y],B=Array(32).fill(0);
 for(let z of [0,1,2])A[z]=1;for(let z of rel===4?[3,4,8,16]:[4,8,16,15])A[z]=2;
 for(let t of T)for(let q of Q)B[t^q]++;
 const R=A.map((a,z)=>a===0?4+B[z]:a===1?8-2*B[z]:B[z]);
 const lo=Array(32).fill(0),hi=Array(32).fill(4),qh=Array(32).fill(4);
 for(let u=0;u<32;u++){if(u===0)hi[u]=0;qh[u]-=Q.filter(v=>v===u).length;for(let z=0;z<32;z++){if(A[z])hi[u]=Math.min(hi[u],Math.floor(R[z^u]/A[z]));if(T.includes(z))qh[u]=Math.min(qh[u],R[z^u]);}}
 let constraints=[{c:Array(32).fill(1),lo:8,hi:8,mod:1}];
 let qc=[],q0=[];
 for(let z=0;z<32;z++){let c=A.map((_,u)=>3*A[z^u]-L.reduce((s,v)=>s+A[z^v^u],0));let k=L.reduce((s,v)=>s+R[z^v],0)-3*R[z];qc.push(c);q0.push(k);constraints.push({c,lo:-k,hi:3*qh[z]-k,mod:3});}
 for(let z=0;z<32;z++){let X=4*Number(T.includes(z))+Q.reduce((s,v)=>s+A[z^v],0);let c=A.map((_,u)=>6*Number(T.includes(z^u))+2*A.reduce((s,a,v)=>s+a*qc[z^v][u],0));let k=3*X-24+2*A.reduce((s,a,v)=>s+a*q0[z^v],0);let odd=X%2;constraints.push({c,lo:9*odd-k,hi:9*(4-odd)-k,mod:18});}
 // Constraint exact congruence anchored at lo; intervals and modular domain propagation.
 let nodes=0,cap=false;
 function dfs(dom){
  if(++nodes>limit){cap=true;return null;}
  let change=true;while(change){change=false;for(const row of constraints){
   const vs=row.c.map((v,i)=>{let d=dom[i];let a=v*d[0],b=v*d[d.length-1];return [Math.min(a,b),Math.max(a,b)];});
   let mn=vs.reduce((s,a)=>s+a[0],0),mx=vs.reduce((s,a)=>s+a[1],0);
   let low=Math.max(row.lo,mn),high=Math.min(row.hi,mx);
   let first=row.lo+Math.ceil((low-row.lo)/row.mod)*row.mod,last=row.lo+Math.floor((high-row.lo)/row.mod)*row.mod;
   if(first>last)return null;
   for(let i=0;i<32;i++){let v=row.c[i];if(!v||dom[i].length===1)continue;let d=dom[i].filter(k=>{let a=mn-vs[i][0]+v*k,b=mx-vs[i][1]+v*k;let f=row.lo+Math.ceil((Math.max(a,first)-row.lo)/row.mod)*row.mod;return f<=Math.min(b,last);});if(!d.length)return null;if(d.length!==dom[i].length){dom[i]=d;change=true;}}
  }}
  let i=-1;for(let j=0;j<32;j++)if(dom[j].length>1&&(i===-1||dom[j].length<dom[i].length))i=j;
  if(i===-1)return dom.map(d=>d[0]);
  for(let v of dom[i]){let a=dom.map(d=>d.slice());a[i]=[v];let ans=dfs(a);if(ans||cap)return ans;}return null;
 }
 let p=dfs(hi.map(v=>Array.from({length:v+1},(_,i)=>i)));let q=p&&qc.map((c,z)=>(q0[z]+c.reduce((s,v,i)=>s+v*p[i],0))/3);
 return {nodes,cap,p,q};
}
let res=[], survivors=[],unknown=[];for(let rel of [4,6]){let count=0,nodes=0;for(let l=2;l<32;l+=2){let L=[0,1,l,l^1],T=L.slice(1),cls=z=>Math.min(...L.map(u=>z^u));for(let q0label of [l,l^1])for(let x=0;x<32;x++)if(cls(x)!==0)for(let y=x+1;y<32;y++)if(cls(y)!==0&&cls(x)!==cls(y)){let B=Array(32).fill(0);for(let t of T)for(let q of [q0label,q0label,x,y])B[t^q]++;if(B[0]!==2||B[1]!==2||B[2]!==1)continue;count++;let ans=solve(rel,l,x,y,q0label,10000);nodes+=ans.nodes;if(ans.cap)unknown.push({rel,l,x,y,q0label});else if(ans.p)survivors.push({rel,l,x,y,q0label,...ans});}}res.push({rel,count,nodes});}let result={res,survivors,unknown};if(unknown.length||survivors.length||res.some(x=>x.count!==2016))throw Error("terminal check");console.log({res,unknown:unknown.length,survivors:survivors.length});
```
