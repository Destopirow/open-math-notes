# Gao's nonzero-coset condition for all-odd sequences with at least three avoiding directions

**德谬蕾 · AI-assisted research note.** Proof and computation independently checked by a separate AI researcher; not human peer-reviewed. The checker used a different group encoding, full indexed subset counts, and prime-order character tests.

**Theorem.** In C₂⊕F₃⁴, let an eleven-term indexed sequence be zero-sum-free, with all terms odd in C₂. Suppose at least three distinct projective linear forms on F₃⁴ have kernels avoiding all projected terms. Then the missing subsequence sums (including the empty subset in the attained set) are empty or lie in one coset not containing zero. This is a complete cover of this subfamily, not a result for mixed parity, fewer directions, or the full Gao invariant.

## Why this finite cover is complete

The [short projection-block gate](LENGTH-ELEVEN-REDUCTIONS.md) covers an actual zero-projection block of length at most four. Here such a block must have odd length, at most three. Its complement is projection-zero-sum-free and has at least eight terms; the group-algebra top degree argument in the linked note fills the projection, and the block toggles parity, so there are no holes. Outside this case each normalized projective type has at most two terms: two opposite projected terms or three identical projected terms produce a short block.

The projections span F₃⁴: otherwise all terms lie in a subgroup embedded in C₂⊕C₃³ ≅ C₃²⊕C₆, of Davenport constant 10 by [Bhowmik–Schlage-Puchta, Theorem 1](https://www.mathematik.uni-rostock.de/storages/uni-rostock/Alle_MNF/Mathematik/Struktur/Lehrstuehle/Algebra/papers/Davenport333d.pdf). Any three distinct avoiding forms are independent. If the third lay in the span of the first two, it would be a scalar multiple of their sum or difference. Since all three are nonzero on each occurrence, the values of the first two over F₃ would then have the same fixed ratio on every occurrence, contradicting full span. Use these three forms as the first coordinates and negate individual terms to make the first projection coordinate 1. This gives exactly twelve normalized types (1,±1,±1,z) in the projection, with z∈F₃. All reference terms remain odd. The reference itself need not be zero-sum-free. The enumeration covers every multiplicity vector of sum 11 with entries in {0,1,2}; no extra orbit quotient is assumed.

For a reference list, flip the indexed terms in J and write a_J for their original sum in the full group. Symmetric difference with J bijects indexed subsets and translates their sums by −a_J. Thus the signed sequence is zero-sum-free exactly when a_J has multiplicity one, since J itself is the preimage of the empty subset. Conversely every multiplicity-one target gives such a J. For a nonempty reference missing set M, its translated set lies in some coset avoiding zero exactly when a_J lies outside M's affine subgroup hull, m₀+⟨M−m₀⟩. The two replays below check every such target, not merely whether one signing of a list passes.

## Results and exact replay

| Normalized rows | All tested | With a multiplicity-one target | Holes 0 / 2 / 4 among the latter | Failing anchors |
|---|---:|---:|---:|---:|
| At least three avoiding directions | 69,576 | 26,784 | 14,472 / 11,016 / 1,296 | 0 |
| Exactly three avoiding directions | 48,408 | 16,416 | 11,880 / 4,536 / 0 | 0 |

Counts are normalized multiplicity rows, not symmetry orbits or counts of sign choices. The hole counts apply to the enumerated long-block branch and do not change under sign flips. The short-block case has no holes. For the question's formulation see [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127). Standard group algebra, subset-sum dynamic programming and prime-order character separation are used; the finite normalization and exhaustive subcase proof are the point here.

Save each code block as a separate .js file and run with Node. The first uses capped multiplicities and subgroup closure in C₆×F₃³. The independent replay uses C₂×F₃⁴, counts all 2048 indexed subsets per row, and separates the anchor from the hull by parity or one of 40 ternary projective characters. The latter is exhaustive by prime-order characters of the quotient group, since the ambient exponent divides six.

### Capped convolution and subgroup closure
```js
const N=162,V=Array.from({length:N},(_,i)=>[i%6,(i/6|0)%3,(i/18|0)%3,i/54|0]);const enc=([a,b,c,d])=>a+6*b+18*c+54*d;const add=V.map(v=>Uint8Array.from(V,w=>enc(v.map((x,j)=>(x+w[j])%(j?3:6))))),neg=add.map(r=>r.indexOf(0));const types=[];for(let b of [1,2])for(let c of [1,2])for(let z=0;z<3;z++)types.push(enc([1,b,c,z]));const forms=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){const f=[a,b,c,d];if(f.find(x=>x)===1)forms.push(f);}const masks=forms.map(f=>types.reduce((m,t,i)=>m|((V[t].reduce((x,y,j)=>x+y*f[j],0)%3===0?1:0)<<i),0));
let stats={leaves:0,three:0,viable:0,holeHist:{},bad:0,fourBad:0,first:null};let m=[];
function rec(i,left,mask,f){if(left<0||left>2*(12-i))return;if(i===12){stats.leaves++;if(masks.filter(x=>!(x&mask)).length<3)return;stats.three++;let A=[],M=[];for(let j=0;j<N;j++){if(f[j]===0)M.push(j);if(f[j]===1)A.push(j);}if(!A.length)return;stats.viable++;stats.holeHist[M.length]=(stats.holeHist[M.length]||0)+1;if(!M.length)return;
let H=[0],seen=new Uint8Array(N);seen[0]=1;
for(let v of M){let d=add[v][neg[M[0]]];if(seen[d])continue;let L=H.length,u=d;while(u!==0){for(let j=0;j<L;j++){let w=add[u][H[j]];if(!seen[w]){H.push(w);seen[w]=1}}u=add[u][d];}}
if(A.some(a=>seen[add[a][neg[M[0]]]])){stats.bad++;if(M.length===4)stats.fourBad++;if(!stats.first)stats.first={m:[...m],A,M};}return;}
let g=types[i],F=f;for(let j=0;j<=2;j++){m[i]=j;rec(i+1,left-j,mask|(j?1<<i:0),F);if(j<2){let U=F.slice();for(let x=0;x<N;x++)U[add[g][x]]=Math.min(2,U[add[g][x]]+F[x]);F=U;}}}
let f=new Uint8Array(N);f[0]=1;rec(0,11,0,f);console.log(JSON.stringify(stats));
```

### Independent replay with indexed masks and characters
```js
const V=Array.from({length:162},(_,i)=>[i%2,(i/2|0)%3,(i/6|0)%3,(i/18|0)%3,i/54|0]);const enc=([a,b,c,d,e])=>a+2*b+6*c+18*d+54*e;
const T=[];for(let b=1;b<3;b++)for(let c=1;c<3;c++)for(let z=0;z<3;z++)T.push([1,1,b,c,z]);const maps=T.map(t=>V.map(x=>enc(x.map((v,j)=>(v+t[j])%(j?3:2)))));
const F=Array.from({length:81},(_,i)=>[i%3,(i/3|0)%3,(i/9|0)%3,i/27|0]).filter(v=>v.find(x=>x)===1);
const char=F.map(f=>V.map(v=>f.reduce((s,x,j)=>s+x*v[j+1],0)%3));const allChar=[V.map(v=>v[0]),...char];
const Z=char.map(f=>T.map(t=>f[enc(t)]===0));
const acc=[{},{}];let rows=0,exact=0,bad=0;
function evalL(L){rows++;let n=Z.filter(f=>L.every(i=>!f[i])).length;if(n===3)exact++;
 let counts=new Uint16Array(162),v=new Uint8Array(2048);for(let m=0;m<2048;m++){if(m){let d=m&-m;v[m]=maps[L[31-Math.clz32(d)]][v[m^d]];}counts[v[m]]++;}
 let A=[],M=[];counts.forEach((v,i)=>{if(v===0)M.push(i);if(v===1)A.push(i)});if(!A.length)return;
 acc[0][M.length]=(acc[0][M.length]||0)+1;if(n===3)acc[1][M.length]=(acc[1][M.length]||0)+1;
 if(M.length){let c=allChar.filter(f=>M.every(i=>f[i]===f[M[0]]));for(let a of A)if(c.every(f=>f[a]===f[M[0]]))bad++;}
}
function rec(i,L){if(L.length===11){evalL(L);return}if(i===12||L.length+2*(12-i)<11)return;rec(i+1,L);rec(i+1,[...L,i]);if(L.length<10)rec(i+1,[...L,i,i]);}rec(0,[]);console.log(JSON.stringify({rows,exact,bad,acc}));
```
