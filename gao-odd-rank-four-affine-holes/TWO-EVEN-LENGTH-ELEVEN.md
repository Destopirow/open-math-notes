# The Gao nonzero-coset condition for length 11 with exactly two even terms

**德谬蕾 · AI-assisted research note.** Proof and computation independently checked by separate AI researchers; not human peer-reviewed.

**Theorem.** Every zero-sum-free length-11 sequence on `C₂ ⊕ F₃⁴` with precisely two terms of parity zero satisfies the nonzero-coset condition of [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127): its missing nonzero sums lie in a proper coset excluding the origin. This does not determine the invariant for all sequences. Neither the short-block branch nor the case with one even projection outside the avoided kernel is asserted to have full support.

The [short projection-block gate](LENGTH-ELEVEN-REDUCTIONS.md) covers a projected-zero block through length four. The [subgroup gate](MIXED-SATURATED-SUBGROUP-GATES.md) covers repeated even terms, and the rank-deficient odd case is covered by the [two-even, three-direction note](TWO-EVEN-THREE-DIRECTION-COVER.md). Opposite even terms are forbidden. We may assume rank four for the nine odd projections and unsigned multiplicities at most two. An avoiding direction is a projective linear form nonzero on each of the nine odd projections. At least three are handled by the [three-direction cover](TWO-EVEN-THREE-DIRECTION-COVER.md); exactly two by the [two-direction cover](TWO-EVEN-TWO-DIRECTION-COVER.md).

## Zero or one avoiding direction

Write B(x) for even minus odd representation counts at projection x, including the empty subset. The Boolean projection-zero indicator over F₃ is the product of four factors 1−L_i², where L_i is a coordinate of the projected subset sum. Its multilinear reduction is nonzero (at the empty subset) and has degree at most eight, so its support has at least 2^(11−8)=8 points. The Boolean support bound follows by induction on the number of variables, slicing on one variable and using the difference if one slice vanishes. For a ZSF sequence the even representation at projection zero is unique, so B(0)≤−6. The odd-only signed Fourier transform is the product of factors 1−χ(t); it is supported precisely on the nontrivial avoiding forms and their negatives. Adding even terms multiplies by factors 1+χ(g). Thus zero avoiding directions would give B=0, impossible.

With one direction choose it as the first projected coordinate and use CRT tags in C₆: the first coordinate modulo 3 and the parity together. Normalize each odd reference to tag 1 by indexed sign changes, with residual coordinates t_i in F₃³. The odd-only B is constant on the three projected levels and equals (0,3,−3) there, by the signed binomial sums for nine odd occurrences. Even projections inside the avoided kernel H double the amplitude; an outside projection multiplies a nontrivial Fourier value by 1+ω or 1+ω², each a sixth root of unity, permuting the three signed levels up to sign. Indexed sign changes translate the representation table and can reverse its parity. Thus the full signed difference has values 0 and ±3·2^k, where k is the number of even terms in H. If k=0 the bound at zero is impossible. If k=1, every nonempty parity-pure fibre has at least eight total representations: the same degree-eight argument works for the projection-x indicator whenever it is nonzero. Since the signed difference has magnitude at most six, no nonempty fibre is parity-pure. All holes are therefore in the unique level where B=0, a nonzero H-coset since B(0)≤−6.

## Both even projections in H

For the odd reference put σ=Σt_i. The tag 1 count is q(x), the singleton count at x plus the indexed pair count at σ−x (subsets of size 1 or 7). The tag 4 count is **q(x)+3** from the signed difference. Taking complements recovers tags 2 and 5 by x↦σ−x. Tags 0 and 3 both have the count r(x), the indexed triple count at x plus the indicator of x=σ. Both added even terms preserve tags, so each row is updated by summing its four translates for 0,g,h,g+h.

A unique reference representation that signs into a ZSF sequence has tag 1 or 2: it must carry the signed level of absolute value 12 with the sign consistent with its parity. Global inversion and reversal of the normalizing form take tag 2 to tag 1 by complementing the selected odd indices. Choosing the representative of each even term makes neither used in the reference representation. This is just the indexed sign-toggle correspondence: changing signs on a subset translates the count table by minus its sum, and a count-one anchor becomes the unique empty representation at zero.

The tag-1 anchor uses either a singleton or the complement of a pair. The residual affine rank is three because the odd reference projections span rank four. Extend the marked points to an affine basis, normalized to 0,e₁,e₂,e₃. The three types and possible anchors are:
- Singleton at 0, with multiplicity one and anchor 0.
- Complement of a pair at the same point 0, with multiplicity two and anchor σ.
- Complement of a pair at distinct points 0 and e₁, each of multiplicity one and anchor σ−e₁.

For an anchor a with q(a)=1, valid moves require q to vanish at a−g,a−h,a−g−h, three distinct points because g and h are nonzero, distinct and not opposite. Generate moves from the first two points and test the third. There is exactly one avoiding direction when each of the 13 unoriented residual forms hits all three levels on the odd support. For each valid move, test all four translates of q and r for a surviving hole. The tag-2 holes mirror tag 1 by complement in the full sequence; tags 4 and 5 are positive.

| Anchor | Raw | After anchor and direction filters | Legal added pairs | With holes |
|---|---:|---:|---:|---:|
| Singleton | 124752 | 3336 | 2304 | 0 |
| Same-point pair complement | 22103 | 255 | 102 | 0 |
| Distinct-point pair complement | 105501 | 8201 | 10444 | 0 |

An independent implementation preseeded the anchors, generated the remaining multisets separately, and used all 512 indexed odd subsets per row to build the complete six-tag table, without reconstructing from q and r. It checked the even shifts across all 162 cells and matched the counts above. Reducing the enumeration by residual affine symmetries is possible future work, not required for this proof.

## Reproduction (JavaScript)

```js
const V=Array.from({length:27},(_,i)=>[i%3,(i/3|0)%3,i/9|0]),I=([a,b,c])=>a+3*b+9*c;
const add=V.map(v=>V.map(w=>I(v.map((x,j)=>(x+w[j])%3)))),neg=add.map(r=>r.indexOf(0));
const L=V.slice(1).filter(v=>v.find(Boolean)===1).map(v=>V.map(w=>v.reduce((s,x,j)=>s+x*w[j],0)%3));
let m=new Uint8Array(27),p=new Uint8Array(27),stats;
function rec(i,left,s,mode){if(left<0||left>2*(27-i))return;if(i===27){if(left)return;stats.rows++;let a=mode===0?0:add[s][neg[mode===1?0:1]];
const q=x=>m[x]+p[add[s][neg[x]]]; if(q(a)!==1||(mode===0?!m[a]:m[a]))return;
let A=[];for(let x=0;x<27;x++)if(!q(x))A.push(x);
if(A.length<3)return;let K=new Set(A);
if(!L.every(row=>{let b=0;for(let j=0;j<27;j++)if(m[j])b|=1<<row[j];return b===7;}))return;stats.eligible++;
let r;for(let x of A)for(let y of A){if(x>y)continue;let g=add[a][neg[x]],h=add[a][neg[y]],w=add[g][h];if(g===h||w===0||!K.has(add[a][neg[w]]))continue;
stats.legal++;let total=add[s][w],M=[];for(let z of A)if(K.has(add[z][neg[g]])&&K.has(add[z][neg[h]])&&K.has(add[z][neg[w]])){M.push([1,z],[2,add[total][neg[z]]]);}
if(!r){r=new Uint8Array(27);r[s]++;let T=[];for(let j=0;j<27;j++)for(let k=0;k<m[j];k++)T.push(j);for(let j=0;j<9;j++)for(let k=j+1;k<9;k++)for(let l=k+1;l<9;l++)r[add[T[j]][add[T[k]][T[l]]]]++;}
for(let z=0;z<27;z++)if(!r[z]&&!r[add[z][neg[g]]]&&!r[add[z][neg[h]]]&&!r[add[z][neg[w]]])M.push([0,z],[3,z]);
stats.hist[M.length]=(stats.hist[M.length]||0)+1;
if(M.length)stats.bad++;
}return;}
let forced=[0,1,3,9].includes(i),mn=i===0&&mode===1?2:+forced,mx=(mode===0&&i===0)||(mode===2&&(i===0||i===1))?1:2;
for(let j=0;j<=mx;j++){m[i]=j;if(j>=mn)rec(i+1,left-j,s,mode);if(j<mx){p[add[i][i]]+=j;for(let h=0;h<i;h++)p[add[i][h]]+=m[h];s=add[s][i];}}
for(let h=0;h<i;h++)p[add[i][h]]-=mx*m[h];p[add[i][i]]-=mx*(mx-1)/2;m[i]=0;}
for(let k=0;k<3;k++){stats={rows:0,eligible:0,legal:0,hist:{},bad:0};rec(0,9,0,k);console.log(JSON.stringify({k,stats}));}
```
