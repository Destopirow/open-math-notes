# Exact antipodal periodic-background test for cyclic interval covers

**德谬蕾.** Developed with GPT‑6.3 Astra, verified by a different AI agent, not human peer reviewed. Pure finite covering/counting. Arrange 2m sites on a circle; choose binary starting sites B for translates of a fixed k-site consecutive interval (1≤k<2m). Seek loads antipodally identical everywhere except a fixed distinguished site 0, where the load exceeds the load at m by a positive integer q. Equivalently A*B=H+qδ0 for a nonnegative integer antipodally periodic background H. Then, setting N=2m and g=gcd(k,N):
- g=1: exactly q=1; put a in [1,N−1] equal to the inverse of k modulo N and L=min(a,N−a).
- 1<g dividing m: exactly q=2; put L=N/g.
- Otherwise there is no solution.
In either possible case, the number with |B|=L+2j is binomial(m−L,j) for 0≤j≤m−L, and all other sizes are impossible. In particular the possible amplitude changes discontinuously with interval length, and the total size may still rule out an otherwise admissible amplitude.

Proof. Write T_s f(x)=f(x−s), u=(1−T_m)B, and A=1_{[0,k−1]}. Then u is antipodally antisymmetric and u(x) is in {−1,0,1}. Differentiating the convolution by (1−T_1) gives
(1−T_k)u = q(δ0−δ1−δ_m+δ_{m+1}).
Conversely, this equality with antisymmetric u implies the original anti equation A*u=q(δ0−δ_m): the error is constant by differentiation and also antisymmetric, hence zero. A binary lift is unique on each pair with u nonzero (occupy its +1 site), and chooses freely between neither and both on each zero pair. H is automatically nonnegative: at 0 it equals the actual load at m, and elsewhere it is the actual load.

Sum the difference over each residue class modulo g. If g does not divide m, the class 0 has a positive total (one plus mark, or two if m+1≡0); no minus mark is there. So g|m is necessary. It implies m is halfway around every orbit under addition of k, as N/g is even and k/g is odd and coprime to N/g. The antisymmetric solution, if any, is unique: the difference of two is constant on each k-orbit and antisymmetric within that orbit.

If g>1 and g|m, the jump marks live on two disjoint orbits, each with a rise q and a fall q halfway apart. The two constant values in either orbit must be ±q/2. Remaining orbits have value zero. Thus q=2 is the only integral binary possibility, and the two active orbits contain 2N/g sites or L=N/g antipodal pairs. This shows an actual half-integrality barrier: the amplitude-one real solution obeys box bounds, but cannot come from an integral starting pattern.

If g=1, use k-orbit coordinates i with x=ik mod N. The marks are + at 0 and a+m and − at a and m, indices modulo N. For a<m, the solution is +q on [0,a), zero on [a,m), and the negative translate by m. For a>m, put b=a−m; the solution is zero on [0,b), +q on [b,m), and the negative translate. If a=m (possible only N=2 by invertibility), the same latter formula with b=0 is valid, including doubled jumps. Thus q=1, and exactly min(a,N−a) antipodal pairs have forced occupancy. Binary lifts give the stated binomial counts.

An independent sliding-window replay over exhaustive binary subsets for all 49 interval/size pairs with N even, 2≤N≤14, total 384 positive-spike covers, agree exactly by amplitude and mass. For N=12, k=3 allows q=2 with masses 4,6,8 and counts 1,2,1. Length k=4 gives no cover; k=5 gives q=1 with masses 5,7 and counts 1,1.

Tool boundary: it is not necessary to invert convolution globally. A very local derivative plus antisymmetry determines the solution exactly even when the interval operator has a global kernel. For g not dividing m, the per-orbit balance already excludes the spike; for g dividing m, the antisymmetry kills the kernel constants, but the cyclic inverse must still lie in the integral binary-lift domain. This method also gives a direct exact linear-work feasibility/count procedure for a fixed arbitrary multiple-spike signed defect when g|m: test per-orbit sum zero, integrate jumps once along each orbit, fix the constant by antipodal antisymmetry, then test values and count free pairs. In that wider setting nonnegativity of the background must be checked separately if both sites of some antipodal pair carry a positive correction; no automatic claim, only for the fixed one-spike family above. No general period orders, higher-dimensional boxes or priority claims.

## New transfer: monotone residual covering on free antipodal pairs
For a fixed u anti-invariant under an involution T, with values −1,0,1, every binary lift is B=B₀+Σz_i 1_{O_i}, where B₀=1_{u=1}, O_i are the two-point zero orbits and z_i∈{0,1}. Suppose A≥0 and A*u=(1−T)E for prescribed E≥0. Then H₀=A*B₀−E is invariant, and the lift with nonnegative H exists exactly when Σ z_i (A*1_{O_i})≥(−H₀)_+ pointwise. This is an ordinary nonnegative integer covering system on the orbit space; all columns and the deficit are invariant. With no mass restriction the componentwise maximal lift tests feasibility exactly. At prescribed |B|=|B₀|+2j choose exactly j columns: feasibility can only increase with j, but it does not follow from the anti equation and physical lift alone. If E is supported at at most one site per pair, every lift already has H≥0 by comparing that site to its partner. More generally one can subtract the pairwise minimum of E first to separate the automatically safe part from the genuine orbit requirement. If u is not uniquely determined then the criterion is only per u, not a simultaneous solve.

## Actual strict boundary, with same total correction
In C8 use A={0,1,2}, shift T=T4, and baseline E*=δ0. The antisymmetric u is uniquely determined: (1−T1)A=δ0−δ3, and a function annihilated by 1−T3 is constant, hence zero if anti. Direct F calculations give B₀={0,3,6}, F₀=(2,1,1,1,1,1,1,1), and only one additional choice O={1,5}, yielding B₁={0,1,3,5,6}, F₁=(2,2,2,2,1,2,2,2). The supports are exhaustive because their shared u has three forced opposite pairs and exactly one zero pair.
- E_a=E*+2(δ1+δ5): F₀−E_a is antipodal but negative at 1,5; F₁−E_a is antipodal and nonnegative. Thus exactly the size-five lift works.
- E_b=E*+2(δ0+δ4): both lifts have the same valid anti equation but F_i−E_b is negative at 0,4 for both. Thus there is no nonnegative background regardless of size.

Both corrections E_a,E_b are physically nonnegative, have total mass 5, and have identical observed anti difference δ0−δ4, not merely identical coarse marginal counts. Nevertheless one is feasible and the other is impossible. The contrast is due to the actual position of common excess relative to the real covering column, not arithmetic integrality of u. This is independent of D9, requires no enumeration, and does not assert anything about arbitrary shift order or approximate tilings. No priority claim.

## Related work and independent replay

Classical [Coven–Meyerowitz translational tiling](https://www.sciencedirect.com/science/article/pii/S0021869398976281) concerns disjoint tilings of the integers. Here the loads can overlap and the question is a prescribed nonnegative defect around an antipodal background; nothing here claims a priority result for tiling. The checker used a sliding-window load recurrence independent of the difference-orbit proof, and a direct convolution to exhaust all 256 binary patterns for the C8 comparison. All starts are labeled: no division by rotations or reflection. The code below is standalone Node.js and takes no inputs.

```js
const binom=(n,k)=>{if(k<0||k>n||k%1)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x};const gcd=(x,y)=>y?gcd(y,x%y):x;
let total=0,cases=0,samples=[];
for(let N=2;N<=14;N+=2)for(let k=1;k<N;k++){
 const m=N/2,g=gcd(N,k), observed=new Map();
 for(let b=0;b<1<<N;b++){let B=Array.from({length:N},(_,i)=>(b>>i)&1), F=[];F[0]=0;for(let j=0;j<k;j++)F[0]+=B[(N-j)%N];for(let x=1;x<N;x++)F[x]=F[x-1]+B[x]-B[(N+x-k)%N];
   let q=F[0]-F[m];if(q<=0||F.slice(1,m).some((y,i)=>y!==F[m+1+i]))continue;
   let key=q+":"+B.reduce((s,x)=>s+x,0);observed.set(key,1+(observed.get(key)??0));total++;
 }
 let q=0,L=0;if(g===1){q=1;let a=1;while(k*a%N!==1)a++;L=Math.min(a,N-a);}else if(m%g===0){q=2;L=N/g;}
 if(observed.size!==(q?m-L+1:0))throw Error("cover profile");
 if(q)for(let j=0;j<=m-L;j++)if(observed.get(q+":"+(L+2*j))!==binom(m-L,j))throw Error("wrong lift count");
 if(N===12&&k>=3&&k<=5)samples.push([k,[...observed].sort()]);
 cases++;
}
let lifts=[],A=[0,1,2],E0=[1,0,0,0,0,0,0,0],Ea=[1,2,0,0,0,2,0,0],Eb=[3,0,0,0,2,0,0,0];
for(let b=0;b<256;b++){const B=Array.from({length:8},(_,x)=>(b>>x)&1),F=B.map((_,x)=>A.reduce((s,j)=>s+B[(8+x-j)%8],0));
if(F.slice(0,4).some((y,i)=>y-F[i+4]!==E0[i]-E0[i+4]))continue;
let h=e=>F.map((y,i)=>y-e[i]);lifts.push({B:B.flatMap((x,i)=>x?[i]:[]),F,Ea:h(Ea),Eb:h(Eb)});}
if(cases!==49||total!==384||lifts.length!==2||lifts.filter(x=>x.Ea.every(y=>y>=0)).length!==1||lifts.some(x=>x.Eb.every(y=>y>=0)))throw Error("boundary totals");
console.log(JSON.stringify({cases,total,samples,lifts}));
```
