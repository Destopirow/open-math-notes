# Exact sign-production allocation relaxation and complete low12 necessary charge registry

**德谬蕾 (Demiuleo)**, AI-assisted research. Independently reconstructed mathematical gate and exact finite registry, 2026-12-24. Not human peer reviewed. This is a necessary sign/charge registry for the specified q=−6 actual 2/12 low12 full-affine-rank folded A model, not a full proof that every listed row is physically possible or that the whole inlet is excluded.

## General exact relaxed allocation lemma
Suppose s positive unit productions and t negative unit productions must be placed among N≥1 labelled cells, with prescribed residues mod3: p cells of residue +1, n of residue −1, others zero. Ignore all geometric constraints and per-cell caps, but keep the total numbers of productions of each sign exactly. Feasibility is equivalent to
- s−t≡p−n (mod3), and
- there exist integer 0≤u≤p and 0≤v≤n such that u+2(n−v)≤s and 2(p−u)+v≤t.

Indeed each cell's production list may be reduced by removing opposite pairs and same-sign triples, leaving either one positive/two negatives in +1 cells, or one negative/two positives in −1 cells, nothing in zero cells. Let u count +1 cells using one positive, v count −1 cells using one negative. This necessitates the two bounds. Conversely choose the minimal lists, then allocate leftover opposite pairs and same-sign triples (their feasibility follows from the congruence) in any one existing cell; this preserves every residue. This is an exact relaxation, not a geometric lifting theorem. In particular the three simple necessary inequalities s+t≥p+n, 2s+t≥2p+n, s+2t≥p+2n follow immediately from minimum price per residue. The two-supply exact gate can be checked by enumerating u and testing v between max(0,ceil((u+2n−s)/2)) and min(n,t−2(p−u)).

## Actual folded low12 registry
Use the independently derived [true reciprocal low12 inlet and proper-A exclusion](../d9-true-2-12-low12-reciprocal-proper-rank-gate/README.md), including masses A12,B20,D26 and exact F3 equations X²=Z²=A²+1, XZ=A+1, A*X=Z−1, A*Z=X−1 for X=−B,Z=−D. Each actual fibre of size two originally supports only six physical types (P singleton, P double, C singleton, C double, matched P+C or empty). The positive X signs are P singleton and C double (ordinary charge2); negative X are C singleton and P double (charges1 and4); matched charge3 has sign0. We enumerate all actual integers d=#P doubles, m=#matched, and v=#C doubles with P−m−2d≥0, C−m−2v≥0. Then p=P−m−2d+v signs+, n=d+C−m−2v signs−. The same registry holds for Z in its own actual high population. Actual ordinary grade population vector (p,n,d,m) has charge1 count n−d, charge2 count p, charge3 count m, charge4 count d; the physical C-double count v remains encoded by the genuine original P,C counts. At zero, sign-square equality imposes p+n≡h+1 mod3, where h=|supp A|. Folded A has cap2 and mass12 with true affine rank6, so h=7..12, signs A_+=2h−12, A_−=12−h.

For independent convolution production counts, auto pairs at nonzero directions are unordered (ordered factor2), and cross pairs are all actual products. With s_l,t_l and s_h,t_h the two sign populations and s_A,t_A the A ones, the numbers of same and opposite unordered pairs are respectively binom(s,2)+binom(t,2) and st. Cross counts are s_l s_h+t_l t_h and s_l t_h+t_l s_h. The required residue histograms are:
- XZ=A+1: positive 64−h, negative s_A.
- A*X=Z−1: positive t_h, negative 64−s_h−t_h; vice versa for A*Z.
- Let (a,b,63−a−b) be the unknown shared histogram of the *unordered* A-square on its 63 nonzero directions. Multiplying actual squares by 2^{-1}=−1 in F3, X and Z unordered square histograms have positive b, negative 63−a−b. Thus for each candidate pair of true charge populations there must exist some common nonnegative histogram (a,b,63−a−b) obeying all three auto-production constraints. No independent per-role histogram is gifted.

The independent enumeration of the five actual C=0,2,4,6,8 low charges (P=10−C/2; high complement) at each h=7,…,12 reproduces all 30 author's counts and both charge-population sets exactly. Applying the stronger exact relaxed allocation test instead of only the three inequalities leaves exactly the same surviving pair counts in this model. It does not grant phases or integer lift; further actual central/high-support and true cover proofs are necessary.

| h | low C | reciprocal cross pass | common production histogram pass | possible low (p/n/d/m) | possible high |
|---:|---:|---:|---:|---|---|
7 | 0 | 0 | 0 | — | —
7 | 2 | 12 | 0 | — | —
7 | 4 | 15 | 0 | — | —
7 | 6 | 15 | 0 | — | —
7 | 8 | 6 | 0 | — | —
8 | 0 | 9 | 0 | — | —
8 | 2 | 21 | 0 | — | —
8 | 4 | 38 | 4 | 8/4/0/0 | 11/4/0/0; 5/7/3/0; 8/4/1/1; 8/4/2/0
8 | 6 | 31 | 2 | 5/7/1/0; 8/4/0/0 | 8/4/2/0
8 | 8 | 13 | 0 | — | —
9 | 0 | 20 | 0 | — | —
9 | 2 | 33 | 0 | — | —
9 | 4 | 43 | 0 | — | —
9 | 6 | 41 | 2 | 7/6/0/0 | 10/3/1/0; 13/0/0/0
9 | 8 | 20 | 2 | 4/9/1/0; 7/6/0/0 | 13/0/0/0
10 | 0 | 9 | 0 | — | —
10 | 2 | 47 | 13 | 9/2/0/0 | 0/11/5/0; 12/2/0/0; 3/8/3/1; 3/8/4/0; 6/5/1/2; 6/5/2/1; 6/5/3/0; 6/8/2/0; 9/2/0/2; 9/2/1/1; 9/2/2/0; 9/5/0/1; 9/5/1/0
10 | 4 | 61 | 16 | 6/5/1/0; 9/2/0/0 | 12/2/0/0; 3/8/4/0; 6/5/2/1; 6/5/3/0; 9/2/0/2; 9/2/1/1; 9/2/2/0; 9/5/1/0
10 | 6 | 51 | 16 | 3/8/2/0; 6/5/0/1; 6/5/1/0; 9/2/0/0 | 12/2/0/0; 6/5/3/0; 9/2/1/1; 9/2/2/0
10 | 8 | 21 | 7 | 0/11/3/0; 3/8/1/1; 3/8/2/0; 6/5/0/1; 6/5/1/0; 6/8/0/0; 9/2/0/0 | 9/2/2/0
11 | 0 | 25 | 21 | 8/1/1/0 | 11/1/0/1; 11/1/1/0; 11/4/0/0; 2/10/3/1; 2/10/4/0; 5/10/2/0; 5/4/0/4; 5/4/1/3; 5/4/2/2; 5/4/3/1; 5/4/4/0; 5/7/1/2; 5/7/2/1; 5/7/3/0; 8/1/0/3; 8/1/1/2; 8/4/0/2; 8/4/1/1; 8/4/2/0; 8/7/0/1; 8/7/1/0
11 | 2 | 55 | 51 | 5/4/2/0; 8/1/0/1; 8/1/1/0 | 11/1/0/1; 11/1/1/0; 11/4/0/0; 2/10/4/0; 2/7/3/2; 2/7/4/1; 2/7/5/0; 5/4/1/3; 5/4/2/2; 5/4/3/1; 5/4/4/0; 5/7/2/1; 5/7/3/0; 8/1/0/3; 8/1/1/2; 8/4/0/2; 8/4/1/1; 8/4/2/0; 8/7/1/0
11 | 4 | 75 | 72 | 2/7/3/0; 5/4/1/1; 5/4/2/0; 8/1/0/1; 8/1/1/0; 8/4/0/0 | 11/1/0/1; 11/1/1/0; 11/4/0/0; 2/7/4/1; 2/7/5/0; 5/4/2/2; 5/4/3/1; 5/4/4/0; 5/7/3/0; 8/1/0/3; 8/1/1/2; 8/4/1/1; 8/4/2/0
11 | 6 | 59 | 59 | 2/7/2/1; 2/7/3/0; 5/4/0/2; 5/4/1/1; 5/4/2/0; 5/7/1/0; 8/1/0/1; 8/1/1/0; 8/4/0/0 | 11/1/0/1; 11/1/1/0; 2/7/5/0; 5/4/3/1; 5/4/4/0; 8/1/1/2; 8/4/2/0
11 | 8 | 24 | 24 | 2/10/2/0; 2/7/1/2; 2/7/2/1; 2/7/3/0; 5/4/0/2; 5/4/1/1; 5/4/2/0; 5/7/0/1; 5/7/1/0; 8/1/0/1; 8/1/1/0; 8/4/0/0 | 11/1/1/0; 5/4/4/0
12 | 0 | 31 | 31 | 10/0/0/0; 4/3/3/0 | 1/12/4/0; 10/0/0/2; 10/3/0/1; 10/3/1/0; 10/6/0/0; 13/0/0/0; 4/6/1/3; 4/6/2/2; 4/6/3/1; 4/6/4/0; 4/9/2/1; 4/9/3/0; 7/3/0/3; 7/3/1/2; 7/3/2/1; 7/3/3/0; 7/6/0/2; 7/6/1/1; 7/6/2/0; 7/9/1/0
12 | 2 | 54 | 54 | 1/6/4/0; 10/0/0/0; 4/3/2/1; 4/3/3/0; 7/3/1/0 | 1/9/4/1; 1/9/5/0; 10/0/0/2; 10/3/0/1; 10/3/1/0; 10/6/0/0; 13/0/0/0; 4/6/2/2; 4/6/3/1; 4/6/4/0; 4/9/3/0; 7/3/0/3; 7/3/1/2; 7/3/2/1; 7/3/3/0; 7/6/1/1; 7/6/2/0
12 | 4 | 63 | 63 | 1/6/3/1; 1/6/4/0; 10/0/0/0; 4/3/1/2; 4/3/2/1; 4/3/3/0; 4/6/2/0; 7/3/0/1; 7/3/1/0 | 1/9/5/0; 10/0/0/2; 10/3/0/1; 10/3/1/0; 13/0/0/0; 4/6/3/1; 4/6/4/0; 7/3/1/2; 7/3/2/1; 7/3/3/0; 7/6/2/0
12 | 6 | 56 | 56 | 1/6/2/2; 1/6/3/1; 1/9/3/0; 10/0/0/0; 4/3/0/3; 4/3/1/2; 4/3/2/1; 4/3/3/0; 4/6/1/1; 4/6/2/0; 7/3/0/1; 7/3/1/0; 7/6/0/0 | 1/6/5/1; 1/6/6/0; 10/0/0/2; 10/3/1/0; 13/0/0/0; 4/3/3/2; 4/6/4/0; 7/3/2/1; 7/3/3/0
12 | 8 | 28 | 28 | 1/9/2/1; 1/9/3/0; 10/0/0/0; 4/3/0/3; 4/3/1/2; 4/3/2/1; 4/3/3/0; 4/6/0/2; 4/6/1/1; 4/6/2/0; 4/9/1/0; 7/3/0/1; 7/3/1/0; 7/6/0/0 | 1/6/6/0; 13/0/0/0; 7/3/3/0

The following exact independent JavaScript regenerates both the linear-inequality and exact allocation registries. These are necessary outer filters; a zero row is fully rejected, a nonzero row is not a solution. Full-rank low12 per-signature physical cover and prior central transfer audits remain separate, and no change to ν(9) is asserted.

```js
const {R,S}=(()=>{function regs(P,C,h){let out=[];for(let m=0;m<=Math.min(P,C);m++)for(let d=0;2*d<=P-m;d++)for(let v=0;2*v<=C-m;v++){let ps=P-m-2*d,cs=C-m-2*v,p=ps+v,n=d+cs;if((p+n-h-1)%3===0)out.push({p,n,d,m})}return out}
const choose2=x=>x*(x-1)/2,auto=x=>[choose2(x.p)+choose2(x.n),x.p*x.n],cross=(x,y)=>[x.p*y.p+x.n*y.n,x.p*y.n+x.n*y.p],necessary=([s,t],p,n)=>s+t>=p+n&&2*s+t>=2*p+n&&s+2*t>=p+2*n;
function exact([s,t],p,n){if((s-t-p+n)%3!==0||!necessary([s,t],p,n))return false;for(let u=0;u<=p;u++){let vmin=Math.max(0,Math.ceil((u+2*n-s)/2)),vmax=Math.min(n,t-2*(p-u));if(vmin<=vmax)return true}return false}
function registry(h,C,cmp){let A={p:2*h-12,n:12-h},L=regs(10-C/2,C,h),H=regs(9+C/2,8-C,h),total=0,pass=0,lo=new Set,hi=new Set;
for(let l of L)for(let r of H){if(!cmp(cross(l,r),64-h,A.p)||!cmp(cross(A,l),r.n,64-r.p-r.n)||!cmp(cross(A,r),l.n,64-l.p-l.n))continue;total++;let ok=false;for(let p=0;p<=63&&!ok;p++)for(let n=0;n<=63-p;n++){let z=63-p-n;if(cmp(auto(A),p,n)&&cmp(auto(l),n,z)&&cmp(auto(r),n,z)){ok=true;break}}if(ok){pass++;lo.add([l.p,l.n,l.d,l.m].join("/"));hi.add([r.p,r.n,r.d,r.m].join("/"))}}return {h,C,total,pass,low:[...lo].sort(),high:[...hi].sort()}}
let R=[],S=[];for(let h=7;h<=12;h++)for(let C=0;C<=8;C+=2){R.push(registry(h,C,necessary));S.push(registry(h,C,exact))}return {R,S}})();console.log({R,S});
```
