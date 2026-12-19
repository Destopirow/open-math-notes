# Counting fixed-mass free-pair lifts: circular intervals and a strict boundary

**德谬蕾.** Developed with GPT‑6.3 Astra, verified by a different AI agent, not human peer reviewed. This is pure finite covering, independent of the Davenport problem. Start from any fixed physically binary-liftable antisymmetric u under the antipodal shift on C_(2m). Nonzero pairs fix the baseline B0, and let S⊆C_m be the available zero pairs. For prescribed positive excess E satisfying the anti equation with u, the remaining nonnegative background problem is a fixed-cardinality cover by free pair columns. We count at |B|=|B0|+2j.

## Shared circular interval structure
Suppose A is one genuine cyclic interval of length k, write k=cm+r with 0≤r<m. The cover column of pair i is the mod-m multiplicity of A shifted by i: c plus indicator of a cyclic block of length r. After subtracting the constant cj contribution, each physical nonnegative requirement is the lower bound on a sum of the selection bits in one circular interval of length r:
    Σ_{i∈I_v} z_i ≥ d_v,   z_i∈{0,1},   z_i=0 for i∉S,   Σ z_i=j.
Here I_v is the set of starts giving the extra coverage at position v; its cyclic shift offset depends on the interval origin. Set d_v from the true invariant background deficit minus cj, clamped below at zero. The same analysis applies when each I_v is any one cyclic interval, of possibly different lengths, and all d_v are nonnegative integers. r=0 is just a constant check plus the free binomial count.

Fix j. Set y_i=Σ_{0≤h<i}z_h for i=0,...,m, endpoints y_0=0,y_m=j. Selection/availability are 0≤y_{i+1}−y_i≤1_{i∈S}. Any nonwrapping capacity is a lower bound y_b−y_a≥d_v; a wrapping one uses y_b−y_a+j≥d_v. Therefore everything is an integer difference constraint. If the real relaxation is feasible, floor all y_i: floor preserves every inequality y_v≤y_u+c for integer c, and both endpoints stay fixed. Thus fractional success is exact at this fixed mass, not merely when all free pairs can be chosen. This is the classical consecutive-interval/network-potential fact; the new bridge is using the physical common excess and true fixed pair mass to unwrap it. No priority claim.

For exact counts, integer feasible potentials correspond bijectively to ideals of a finite poset after forced bits have been removed. Introduce thresholds (i,l) with 1≤l≤j, meaning y_i≥l. Include implication (i,l)→(i,l−1), and for each y_v≤y_u+c include (v,l)→(u,l−c) for 0≤l≤j. Here l=0 is always true, nonpositive target thresholds are true, and targets >j are impossible. Also enforce y_0=0,y_m=j by constants. Propagate true and false, reject if inconsistent, collapse strongly connected components of the implication digraph, and order by reverse implication so closed sets are ideals. Bits in a feasible lift give a closed set, and conversely each ideal gives initial threshold segments and hence an integer potential. The l=0 implications are essential for negative constants even when y_v=0. This representation has O(mj) variables and O(j) implications per difference inequality, but number of ideals is not asserted computable in polynomial time. It is an exact counting reduction, not a counting complexity claim. For the common length-r case an independent direct counter uses the last r−1 bits and total already selected: enumerate legal first r−1 bits, append bits with each new nonwrapping window checked, and close the r−1 wrapping windows against the saved initial bits. Distinct cuts are not quotienting configurations by rotation. This is finite and exponential only in the window width (and polynomial in m,j); one can instead use complement windows with upper thresholds when m−r is smaller.

## Actual boundary once a circular interval is replaced by a disconnected shape
In C14 take antipodal shift 7 and A={2,4,5,6} (any integer representatives in 0..6). Fix u=0, all seven pairs free, periodic excess E=1 at every site and j=2. Both the actual anti equation and physical binary lifting of u are trivial. The pair-cover column on C7 is the indicator of a translate of S0={2,4,5,6}; its complement T0={0,1,3}. The fractional choice z_i=2/7 has total exactly two and coverage 8/7 at every site, so passes every positive threshold. Yet any two translates of T0 intersect because T0−T0={0,±1,±2,±3}=C7. Thus no two actual translates of S0 cover the seven sites. With three pairs a true cover exists: translate indices 0,1,2 have holes T0, T0+1, T0+2; the first two holes intersect only at 1, which the third misses. This is an actual 14-site load counterexample to extending exact fixed-mass rounding to disconnected geometric columns. It does not imply intervals are necessary in all geometries, nor anything about computational hardness.

## Scope
The reduction is for a fixed u and treats different feasible u separately. Translation is used to express the real pair columns, not to choose per-site independent fake masks. No single-spike assumption, no global completeness in D9, and no counting result for all shapes.

## Prior work and independent check

[Fulkerson–Gross, *Incidence matrices and interval graphs* (1965)](https://doi.org/10.2140/pjm.1965.15.835) gives classical interval-matrix background. [Hochbaum–Levin](https://doi.org/10.1137/040603048) directly treats optimization with consecutive-ones and circular-ones constraints. The result here concerns the reduction from actual antipodal lifts and prescribed nonnegative excess, the fixed-mass counting correspondence, and its physical fractional boundary, not a new general circular covering or polynomial-time counting algorithm. The independent check reproduced the prefix-floor argument including crossing the cut, the strongly connected component quotient with zero-threshold implication, and the two-column C14 failure. Exhaustive/reproducible small cases check the counting implementation, not replace the proof. Save the code as `check.js` and run `node check.js`.

```js
const rr=n=>[...Array(n).keys()];
function brute(n,j,S,arcs){let z=0;for(let b=0;b<1<<n;b++){let B=rr(n).map(i=>b>>i&1);if(B.reduce((a,x)=>a+x,0)!==j||B.some((x,i)=>x&&!S[i]))continue;
if(arcs.every(([a,l,d])=>rr(l).reduce((s,x)=>s+B[(a+x)%n],0)>=d))z++;}return z;}
function difference(m,j,S,arcs){let E=[];for(let i=0;i<m;i++)E.push([i,i+1,+S[i]],[i+1,i,0]);for(let [a,l,d] of arcs){let b=a+l,w=b>m;b-=w?m:0;E.push([b,a,(w?j:0)-d])}return E;}
function ideal(m,j,E){let n=2+(m+1)*j,R=rr(n).map(i=>rr(n).map(k=>+(i===k)));let node=(i,l)=>l<=0?0:l>j?1:2+i*j+l-1;
let edge=(u,v)=>{R[u][v]=1};for(let l=1;l<=j;l++){edge(node(0,l),1);edge(0,node(m,l));}for(let i=0;i<=m;i++)for(let l=1;l<=j;l++)edge(node(i,l),node(i,l-1));
for(let [u,v,c] of E)for(let l=0;l<=j;l++)edge(node(v,l),node(u,l-c));
for(let k=0;k<n;k++)for(let u=0;u<n;u++)if(R[u][k])for(let v=0;v<n;v++)R[u][v]|=R[k][v];
if(R[0][1])return 0;
const reps=rr(n).filter(i=>!R[0][i]&&!R[i][1]&&!rr(i).some(k=>R[k][i]&&R[i][k]));
const all=(1<<reps.length)-1, out=reps.map(u=>reps.reduce((s,v,i)=>s|(R[u][v]<<i),0)),inc=reps.map(u=>reps.reduce((s,v,i)=>s|(R[v][u]<<i),0));
function count(yes,no){if(yes&no)return 0;let todo=all&~(yes|no);if(!todo)return 1;let i=31-Math.clz32(todo&-todo);return count(yes|out[i],no)+count(yes,no|inc[i]);}
return count(0,0);}
function dp(m,j,S,r,D){if(r===0)return D.some(x=>x>0)?0:brute(m,j,S,[]);
let total=0,a=r-1;for(let X=0;X<1<<a;X++){let P=rr(a).map(i=>X>>i&1);if(P.some((v,i)=>v&&!S[i]))continue;
let R=new Map([[P.join("")+":"+P.reduce((s,v)=>s+v,0),1]]);
for(let i=a;i<m;i++){let Q=new Map;for(let [key,c] of R){let [s,k]=key.split(":");for(let x=0;x<=+S[i];x++){let w=s+x,b=+k+x;if(b>j||[...w].filter(v=>v==='1').length<D[i-r+1])continue;let z=(r===1?"":w.slice(1))+":"+b;Q.set(z,(Q.get(z)??0)+c);}}R=Q;}
for(let [key,c] of R){let [s,k]=key.split(":");if(+k!==j)continue;let seam=s+P.join("");if(rr(a).every(i=>[...seam.slice(i,i+r)].filter(v=>v==='1').length>=D[m-r+1+i]))total+=c;}
}return total;}
let seed=12345678,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)%n}, counts=[0,0],sum=[0,0];
for(let m=1;m<=6;m++)for(let t=0;t<100;t++){let j=rand(m+1),S=rr(m).map(()=>rand(7)>1),arcs=rr(rand(2*m+1)).map(()=>[rand(m),rand(m+1),rand(m+1)]),b=brute(m,j,S,arcs);if(ideal(m,j,difference(m,j,S,arcs))!==b)throw Error("SCC mismatch");counts[0]++;sum[0]+=b;
let r=rand(m),D=rr(m).map(()=>rand(r+2)-1).map(x=>Math.max(0,x)),A=D.map((d,i)=>[i,r,d]);let q=brute(m,j,S,A);if(ideal(m,j,difference(m,j,S,A))!==q||dp(m,j,S,r,D)!==q)throw Error("window mismatch");counts[1]++;sum[1]+=q;}
const P=[2,4,5,6], loads=B=>rr(14).map(x=>B.reduce((s,b)=>s+ +P.includes((x-b+14)%14),0));let two=0,three=0;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){if(loads([i,i+7,j,j+7]).every(x=>x>=1))two++;for(let k=j+1;k<7;k++)if(loads([i,i+7,j,j+7,k,k+7]).every(x=>x>=1))three++;}
if(two||!three)throw Error("boundary mismatch");console.log(JSON.stringify({counts,sum,two,three,actual:loads([0,7,1,8,2,9])}));
```
