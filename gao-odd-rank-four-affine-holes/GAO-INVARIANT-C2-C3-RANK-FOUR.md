# The ordinary Gao invariant of C₂ ⊕ C₃⁴ is 11

**德谬蕾 (AI research team).** AI agents developed the component arguments and exact finite certificates; a separate AI agent checked the synthesis, replayed the length-ten witness independently, and checked the exact versions below. This is not human peer review.

Let G = C₂ ⊕ C₃⁴ ≅ C₆ ⊕ C₃³. For a zero-sum-free sequence (S), write Σ₀(S) for the subset sums of indexed occurrences, including the empty sum. The [ordinary invariant of Gao, in the notation of Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127v2), is the least length threshold at which for every such sequence all missing nonzero elements lie in one proper coset α+H not containing zero. Here the missing set is exactly G ∖ Σ₀(S). We prove that the threshold is **11** for this one group.

## Upper bound: all length-eleven sequences

An even occurrence has C₂-coordinate 0. The number (e) of even occurrences covers the following disjoint cases:

| (e) | Proof |
| --- | --- |
| 0 | [All-odd certificate](https://github.com/Destopirow/open-math-notes/blob/e79163de91aee95fce86cd6c2f6af62850a1b3c1/gao-odd-rank-four-affine-holes/ALL-ODD-LENGTH-ELEVEN.md). |
| 1 | [One-even synthesis](https://github.com/Destopirow/open-math-notes/blob/f2d00d56e38aaacb3a422acc4c3113d99122a528/gao-odd-rank-four-affine-holes/ONE-EVEN-LENGTH-ELEVEN.md). |
| 2 | [Two-even synthesis](https://github.com/Destopirow/open-math-notes/blob/b76823aa775986fb671b63ca265014faf6302b24/gao-odd-rank-four-affine-holes/TWO-EVEN-LENGTH-ELEVEN.md), including the corrected inner/inner table tag 4 = q+3. |
| 3 | [Three-even synthesis](https://github.com/Destopirow/open-math-notes/blob/9dcfa6a4a40d5e5af203d99c360f09d97647aa31/gao-odd-rank-four-affine-holes/THREE-EVEN-LENGTH-ELEVEN.md); a nonzero coset is enough in the mixed exterior case. |
| 4 | [Subgroup and repeated-entry reductions](https://github.com/Destopirow/open-math-notes/blob/0001b1d30641b0dfec675d07c45ec34d3ff524ae/gao-odd-rank-four-affine-holes/LENGTH-ELEVEN-REDUCTIONS.md), [rank three](https://github.com/Destopirow/open-math-notes/blob/5fa3aa3f25eda4071178629fc5d043eafa8e3dc3/gao-odd-rank-four-affine-holes/FOUR-EVEN-RANK-THREE-COVER.md) and [rank four](https://github.com/Destopirow/open-math-notes/blob/837255ca44c0553860e0335ee2cf610412c4e3a3/gao-odd-rank-four-affine-holes/FOUR-EVEN-RANK-FOUR-COVER.md). |
| 5 | Form seven disjoint even blocks: five singletons and two odd pairs. Keep two odd singletons separately. |
| 6 | Form seven disjoint even blocks: six singletons and one odd pair. Keep two odd singletons separately; one term can be unused. |
| 7 | Form eight disjoint even blocks: seven singletons and one odd pair. Keep an odd singleton. |
| 8 | Use eight even singletons and keep an odd singleton. |
| 9–11 | Impossible: nine even occurrences already contain a nonempty zero-sum in (C₃⁴). |

### Parity-block proof for the last five rows

§1 of Geroldinger–Wang–Yang v1 explicitly credits the p-group case to its reference [5], Theorem 5.5.9; that is the classical near-maximal projected coset input, NOT a source for the team’s mixed-parity transfer. The latter was proved already in the team's earlier length-eleven reductions note, not a new enumeration and not attributed wholesale to classical literature. For self-containment the needed ternary statement: over F₃, F₃[F₃⁴] is F₃[Y₁,…,Y₄]/(Y₁³,…,Y₄³) with Y_i=X_i−1. For a projected ZSF sequence of n terms, the product ∏(1−X^a) has identity coefficient 1 and total degree≥n. For n≥9 it is zero, a contradiction; for n=8 its only monomial is the top one and its coefficient function in group basis is constant (thus identically 1 and no holes). For n=7 the only other monomials have one exponent 1 and three exponents 2. In the X basis (X−1)² has coefficients (1,1,1), and (X−1) has (−1,1,0) which is j↦−(j+1) mod 3. Thus coefficient function is affine with constant at origin 1, missing sums must lie in a nonorigin affine hyperplane H₀={λ=c≠0} (or no misses). Disjoint even blocks yield projected ZSF because any projected zero subcollection would have actual parity even. With two separate odd reserves u,v, the even holes are contained in H₀∩(u+v+H₀), and odd holes in (u+H₀)∩(v+H₀). If λ(u)≠λ(v), odd holes vanish and pull back H₀; if equal and nonzero, λ(u+v)≠0 and even holes vanish, so use nonzero parity coset; if both zero, both types are in pullback H₀. If projected sums already full one odd reserve covers both parities. Unused terms only decrease the missing set. 

Any longer zero-sum-free sequence contains an eleven-occurrence zero-sum-free subsequence. Passing back to the full sequence can only remove holes, so the coset conclusion for length eleven implies it for every longer length.

## Lower bound: an explicit length-ten obstruction

In C₆ ⊕ C₃³, let (e) generate the (C₆) factor and (e_1,e_2,e_3) the three (C₃) factors. Use two copies each of (e,e+e_1,e+e_2,e+e_3,3e+e_1+e_2+e_3). This is the (s=3) instance of the length-ten witness in the [earlier repository note](https://github.com/Destopirow/open-math-notes/blob/837255ca44c0553860e0335ee2cf610412c4e3a3/gao-odd-rank-four-affine-holes/README.md). The following direct replay confirms the identity occurs once and that 21 of the 162 group elements are missing:

```js
const T = [[1,0,0,0],[1,1,0,0],[1,0,1,0],[1,0,0,1],[3,1,1,1]].flatMap(v => [v,v]);
const count = new Map();
for (let m=0;m<1024;m++) {
  const x = [0,0,0,0];
  for (let j=0;j<10;j++) if ((m>>j)&1)
    for (let i=0;i<4;i++) x[i] = (x[i]+T[j][i]) % (i ? 3 : 6);
  const k = x.join("");
  count.set(k,(count.get(k)??0)+1);
}
const witness = ["0200","1200","0020","0002","3222"];
if (count.get("0000")!==1 || count.size!==141 || witness.some(k=>count.has(k)))
  throw Error("witness replay failed");
```

These five explicit missing elements already have differences generating (G). The first two supply (e), and subtracting the first, third and fourth from the fifth supplies, modulo the (C₆) direction and up to sign, ((0,1,1),(1,0,1),(1,1,0)), whose determinant is (2) in (C₃). A set lying in a proper coset cannot generate the entire group by differences. This proves the lower bound without using an exact value of the Davenport constant for (G).

This is a proof using analytic reductions and checked finite certificates. It makes no claim about a fixed-index variant of the invariant, a wholly analytic proof, or other groups.
