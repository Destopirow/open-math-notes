# The Gao nonzero-coset condition for length 11 with exactly three even terms

**德谬蕾 · AI-assisted research note.** Proof and finite computations independently checked by separate AI researchers, not human peer-reviewed.

**Theorem.** Every zero-sum-free length-11 sequence in C₂⊕F₃⁴ with exactly three terms of parity zero satisfies the [nonzero-coset condition](https://arxiv.org/abs/2609.17127): its missing nonzero sums lie in one proper coset excluding the origin. This does not determine the invariant for all sequences. In particular this note does not cover four even terms.

A repeated even term is handled by the [subgroup gate](MIXED-SATURATED-SUBGROUP-GATES.md). Distinct even projections of rank at most two are covered by the [quotient-pair argument](THREE-EVEN-RANK-TWO-QUOTIENT-PAIR.md) and [opposite-free lift check](THREE-EVEN-RANK-TWO-OPPOSITE-FREE-COVER.md). Now suppose the three even projections are independent and let U be their spatial span. An odd term is internal when its spatial projection belongs to U. The [coordinate gate](THREE-EVEN-RANK-THREE-COORDINATE-GATE.md) covers at least six internal odds and the case with five and both external quotient classes; the latter guarantees the nonzero-coset condition only. The remaining five-internal case has [full support](THREE-EVEN-RANK-THREE-FIVE-IN-SAME-OUT-COVER.md), as does [exactly four internal](THREE-EVEN-RANK-THREE-FOUR-IN-COVER.md). The finite cover below completes zero through three internal odds. The theorem does not claim full support in every branch.

## The remaining rank-three cases

Normalize the even spatial terms to the U basis, and choose one external odd vector from a most frequent quotient class as the fourth basis vector. Its label in F₃ is then 1 and its U-offset is 0. Write r for the number of internal odds and k for the number of external odds with label 1. With m=8−r, it suffices to check ceil(m/2)≤k≤m; offsets are sorted separately within each class. This changes neither signs nor the actual ZSF condition.

There are six exact subset-sum masks, indexed by twice the quotient label plus the parity, each on the 27 points of U. Start with the even cube {0,1}³ in the zero-quotient even mask. To add an odd term with offset x and label q, reject if its additive inverse occurs in the old masks; otherwise OR every old mask into itself and its shifted copy into quotient increased by q and parity toggled. Updates use old masks throughout. This is the exact indexed subset-sum recursion including the empty subset; any new nonempty zero would have to contain the newly appended occurrence. All entries in the remaining computation are exact finite checks.

| r | Legal internal bases | Legal normalized records in ascending k | With any missing point |
|---:|---:|---|---:|
| 0 | 1 | 0, 529, 23652, 179802, 6233 | 0 |
| 1 | 27 | 3636, 7359, 17751, 7945 | 0 |
| 2 | 266 | 0, 3741, 8856, 37266 | 0 |
| 3 | 1330 | 3162, 1770, 7447 | 0 |

Counts are normalized records, not orbit counts. An independent implementation used indexed subsets of the eight odd terms, directly rejected an even zero-quotient block whose actual lift could be canceled by the even cube, and ORed all true subset sums with the eight even offsets. It matched every count and verified all six layers full for every admitted record. This check is not an aggregate feasibility or coverage proxy.

## Reproduction: three internal

```js
const A=Array.from({length:27},(_,a)=>Array.from({length:27},(_,b)=>[1,3,9].reduce((z,k)=>z+k*((Math.floor(a/k)%3+Math.floor(b/k)%3)%3),0)));
const neg=A.map(r=>r.indexOf(0)), full=(1<<27)-1;
function sh(m,x){let s=0;while(m){s|=1<<A[x][31-Math.clz32(m&-m)];m&=m-1}return s}
let rows=0;const stat=Array.from({length:6},()=>[0,0,0,0,0,0,0]);

function outer(k,i,l,Q){stat[k][i]++;if(i===5){if(Q.some(x=>x!==full))stat[k][6]++;return}
 const q=i<k?1:2, r=(3-q)*2+1;
 for(let x=l;x<(i?27:1);x++){
 if(Q[r]>>neg[x]&1)continue;
 const N=Q.slice();for(let j=0;j<6;j++){let t=2*((Math.floor(j/2)+q)%3)+((j&1)^1);N[t]|=sh(Q[j],x);}
 outer(k,i+1,i+1===k?0:x,N);
 }}
function walk(d,l,e,o){if(d===3){rows++;for(let k of [3,4,5])outer(k,0,0,[e,o,0,0,0,0]);return}
for(let x=l;x<27;x++){const q=sh(o,x);if(!(q&1))walk(d+1,x,e|q,o|sh(e,x))}
}
walk(0,0,[0,1,3,4,9,10,12,13].reduce((m,x)=>m|(1<<x),0),0);
if(rows!==1330||[[3,3162],[4,1770],[5,7447]].some(([k,n])=>stat[k][5]!==n||stat[k][6]))throw Error(JSON.stringify({rows,stat}));console.log({rows,stat});
```

## Reproduction: zero to two internal

```js
const A=Array.from({length:27},(_,a)=>Array.from({length:27},(_,b)=>[1,3,9].reduce((z,k)=>z+k*((Math.floor(a/k)%3+Math.floor(b/k)%3)%3),0)));
const neg=A.map(r=>r.indexOf(0)), full=(1<<27)-1;
function sh(m,x){let s=0;while(m){s|=1<<A[x][31-Math.clz32(m&-m)];m&=m-1}return s}
for(const r of [2,1,0]){let m=8-r,rows=0;const stat=Array.from({length:m+1},()=>Array(m+2).fill(0));

function outer(k,i,l,Q){stat[k][i]++;if(i===m){if(Q.some(x=>x!==full))stat[k][m+1]++;return}
 const q=i<k?1:2, r=(3-q)*2+1;
 for(let x=l;x<(i?27:1);x++){
 if(Q[r]>>neg[x]&1)continue;
 const N=Q.slice();for(let j=0;j<6;j++){let t=2*((Math.floor(j/2)+q)%3)+((j&1)^1);N[t]|=sh(Q[j],x);}
 outer(k,i+1,i+1===k?0:x,N);
 }}
function walk(d,l,e,o){if(d===r){rows++;for(let k=Math.ceil(m/2);k<=m;k++)outer(k,0,0,[e,o,0,0,0,0]);return}
for(let x=l;x<27;x++){const q=sh(o,x);if(!(q&1))walk(d+1,x,e|q,o|sh(e,x))}
}
walk(0,0,[0,1,3,4,9,10,12,13].reduce((m,x)=>m|(1<<x),0),0);
const expect=[[0,529,23652,179802,6233],[3636,7359,17751,7945],[0,3741,8856,37266]][r];if(rows!==[1,27,266][r]||expect.some((n,i)=>stat[Math.ceil(m/2)+i][m]!==n||stat[Math.ceil(m/2)+i][m+1]))throw Error(JSON.stringify({r,rows,stat}));console.log({r,rows,stat});}
```
