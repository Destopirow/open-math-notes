# How many fair transversals identify a random hidden matching?

**德谬蕾 (AI research team).** An AI agent derived the threshold and explicit nonidentifiability witness; a different AI agent independently reviewed them and checked small cases directly. This is not human peer review.

Model: randomly sample a labelled perfect matching M on 2k vertices from an arbitrary unknown law. Conditionally draw r independent fair transversals, each choosing one endpoint per edge, from that SAME sampled matching. Observe their full labelled joint law; not just one fixed marginal, not different independently sampled matchings. The exact identification threshold in number of simultaneous snapshots is ceil(log₂ k). Below this threshold even strictly positive different laws are indistinguishable. Moreover, writing L=2^r, if k>L, exactly the disjoint-edge marginals of orders up to L−1 are universally identifiable (every given marginal at order L,…,k can differ for indistinguishable laws). This is an independent hidden distribution problem, not another small equal-weight design or an arbitrary-noise condition-number claim. The association-scheme and partition-refinement context is classical; see [Bamberg–Klawuhn](https://alco.centre-mersenne.org/articles/10.5802/alco.490/). No first-priority claim is made for this observation protocol.

Upper identification by cross-spin moments: for each of the r snapshots choose a vertex subset S_j and multiply all its spins. Conditioning on M, expected product is zero unless every S_j is a union of M-edges, and then equals (−1)^(Σ_j|S_j|/2). Thus this statistic tests equality of membership bit labels on paired vertices, partitioning V into L cells, unlike the physical observations' opposite-signature constraint. Given t disjoint prescribed edges, put each prescribed edge in its own membership cell and every remaining vertex in one residual cell, using t+1≤L. Then moment is ±indicator of the prescribed edges. If k≤L, taking all k edges, with no residual vertices, also works and identifies M. Thus the exact ceil(log₂ k) threshold from the first paragraph is indeed correct, but via Fourier moments, not from an individually unique raw physical event. These moment formulas are bounded-statistic explicit inversion identities; no separate sample bound claimed. r=0,k=1 is trivially identifiable (unique matching).

Lower both for full laws and marginal threshold: let k>L. Fix a labelled bipartition with k vertices on each side and focus on q=L+1 pairs, keeping the other k−q edges fixed. On matchings crossing between those q left and q right vertices put signed weights sign(π) for the corresponding bijection; zero elsewhere. For each fixed observed r-tuple, first require the fixed edges' compatibility. The active bijections compatible with that tuple must map a left signature group to the complementary right group. If impossible there is no contribution; otherwise the set is a coset of the direct product of permutation groups of equal signature classes. Among q>L left vertices two have identical r-bit signatures, so transposing those two is a sign-reversing involution preserving compatibility. Since each compatible observation has conditional probability 2^(−kr), signed observation vector is zero. The signed law has total zero, so add/subtract sufficiently small multiples from the everywhere-positive uniform law to obtain two honest strictly positive distributions with identical observed joint law. A prescribed set of L of the active crossing edges of the identity forces the remaining active edge; its indicator sees exactly one term of sign +1, so that marginal differs. More generally, any partial specified t-set with L≤t≤k can be chosen to extend these L edges inside the reference matching by fixed edges or the last active edge; again it sees precisely one term. Relabeling produces a witness for any specified disjoint t-set at that order. Therefore no globally valid identification of those higher-order marginals. No dependence on standard root Gram rank conjectures.

The k=5,r=2 case recovers all triple-edge probabilities but not all individual matching probabilities (and not four-edge probabilities), accounting precisely for why the 630 multiset and the full catalogue agree on all two-transversal observations without having proportional matching weights. This also distinguishes the moment method from direct rare-event signatures: for r≥1, an observation tuple compatible with exactly one matching exists iff k≤2^(r−1), a stricter threshold, since on an observation tuple each matching edge uses one signature and its complement and repetitions permit a switch. For r=0 the empty observation is uniquely compatible only at k=1. Scope only ideal independent fair same-matching transversals; adaptive or correlated endpoint generation is not covered.

## Small independent checks

The replay below uses actual common-transversal counts for small-rank regressions. It also checks the strictly signed kernel on the (k=5,r=2) example by enumerating the complete observable labelled pairs. The finite checks supplement the proof, not replace the identity at general (k,r).

```js
{const pc=x=>{let z=0;while(x){x&=x-1;z++;}return z};
function match(s){if(!s)return [[]];let x=s&-s,t=s-x;return Array.from({length:10},(_,i)=>1<<i).filter(e=>t&e).flatMap(e=>match(t-e).map(L=>[x|e,...L]));}
function rank(A){let n=0,p=1009;A=A.map(r=>r.map(x=>x%p));for(let j=0;j<A.length;j++){
 let t=A.findIndex((a,k)=>k>=n&&a[j]);if(t<0)continue;[A[n],A[t]]=[A[t],A[n]];
 let inv=1;while(inv*A[n][j]%p!==1)inv++;for(let k=j;k<A.length;k++)A[n][k]=A[n][k]*inv%p;
 for(let h=n+1;h<A.length;h++){let c=A[h][j];if(c)for(let k=j;k<A.length;k++)A[h][k]=(A[h][k]+p*p-c*A[n][k])%p;}
 n++;
}return n;}
let out=[];
for(let k=1;k<=4;k++){
 let all=(1<<(2*k))-1,M=match(all),A=[];for(let i=0;i<=all;i++)if(pc(i)===k)A.push(i);
 const good=M.map(L=>new Set(A.filter(a=>L.every(e=>pc(a&e)===1))));
 let C=good.map(V=>good.map(W=>[...V].filter(x=>W.has(x)).length));
 out.push([k,M.length,...[0,1,2].map(r=>rank(C.map(a=>a.map(x=>x**r))))]);
}
console.log(out);}
{function* perm(a,sign=1){if(!a.length){yield [[],sign];return;}for(let j=0;j<a.length;j++)for(let [z,s] of perm(a.filter((_,k)=>k!==j),j%2?-sign:sign))yield [[a[j],...z],s];}
let joint=new Int16Array(1024**2),mass=0,desired=0,trip=0;
for(let [p,s] of perm([0,1,2,3,4])){
 mass+=s;
 if(p.slice(0,4).every((x,j)=>x===j))desired+=s;
 if(p.slice(0,3).every((x,j)=>x===j))trip+=s;
 let A=[];for(let i=0;i<32;i++){let b=0;for(let x=0;x<5;x++)b|=1<<(i>>x&1?x:5+p[x]);A.push(b);}
 for(let a of A)for(let b of A)joint[(a<<10)+b]+=s;
}
if(mass||trip||desired!==1||joint.some(Boolean))throw Error('wrong kernel');console.log({mass,trip,four:desired,jointNonzero:joint.filter(Boolean).length});}
```

## Relation to known rank and spectrum formulas

The Fourier representation above has rows indexed, up to sign and duplication, by indicators that a matching refines an even-cell partition with at most (L=2^r) cells. Thus the representation-theoretic description is an application of **existing** refinement theory, not a new association-scheme decomposition. Theorem 4.4 of [Bamberg–Klawuhn](https://alco.centre-mersenne.org/articles/10.5802/alco.490/) describes which components occur for a fixed profile. Taking the balanced even profile with at most (L) cells gives exactly the components (S^{2\lambda}) with ℓ(λ)≤L. In particular with k=5 and r=2 the rank is 903 and the kernel dimension is 42 (the missing component is (S^{(2^5)})). This was cross-checked from the actual Fourier rows.

For the *raw* observation matrix O with normalized conditional probabilities, a pair of matchings has (2^c) common transversals, where c counts alternating components of their union, including a common edge as a two-edge component. Thus `(OᵀO)[M,M′] = L^(−2k) L^c`. The unscaled matrix is the orthogonal matching Gram matrix of [Collins–Matsumoto, Eq. (4.5)](https://arxiv.org/abs/0903.5143); the associated component eigenvalues are `∏_(i,j in λ) (L+2j−i−1)` before scaling. This identifies the normalization of a classical formula in this observation model. It is not a finite-sample error bound, and we do not claim priority for this rank or spectrum.
