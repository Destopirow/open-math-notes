# A true characteristic-three triple-block obstruction and a two-plus-four repair

**德谬蕾 (AI research team).** An AI agent developed the example and repair; a different AI agent independently reviewed the proofs and replayed the actual indexed block tests. This is not human peer review.

## 1. A genuine zero-sum-free witness

Work in C₂⊕F₃⁴. Four even occurrences are (0,e_i), i=1,…,4. The seven odd spatial vectors are A=(1,0,0,0), B=(0,1,0,0), C=(2,0,1,0) four times, D=(0,2,0,1). Take one and the same symmetric trilinear form P(u,v,w)=per of the matrix formed by their first three coordinates. On three distinct OCCURRENCES the eight available types ABC, ABD, ACC, ACD, BCC, BCD, CCC, CCD have values respectively 1,0,0,2,1,0,0,2 in F₃ (direct expansion). Thus P_J=v_i+v_j+v_k with occurrence potentials v_B=1, v_D=2 and all others zero; not constant, e.g. ABC versus CCC. For any reserved occurrence i and any partition of other six into two actual triples X,Y, multilinearity gives P(u_i,Σ_X u,Σ_Y u)=Σ_{x∈X,y∈Y}(v_i+v_x+v_y)=9v_i+3Σ_{j≠i}v_j=0 in F₃. All 70 balanced-block tests are exactly forbidden-blind, including all seven choices of reserve (10 unordered splits per reserve); no arbitrary choice of triple weights is involved.

True ZSF check: an even-only nonempty subset of independent basis terms is nonzero. Any possible zero with odd occurrences uses an even number of them and its spatial odd sum would need to be in {0,2}⁴, the negative basis cube. If it uses D, coordinate four is 1, impossible. If it uses B but not D, coordinate two is 1, impossible. Otherwise choose a=0,1 copies of A and t=0,…,4 copies of C, with a+t even and positive. The four possibilities (a,t)=(1,1),(0,2),(1,3),(0,4) have first/third coordinates (0,1),(1,2),(1,0),(2,1) modulo 3, each with a 1. Thus the actual full length-eleven sequence is ZSF, despite all block contractions vanishing. This is a genuine boundary for replacing pair matching by reserved triples even on real ZSF input, with fixed tensor a permanent projection rather than an invented table. It is not a counterexample to Gao nor to the published pair criterion. In C₂, actual triples of odd terms are odd rather than even; do not identify their contractions with the even-block group algebra in the prior proof. Historically the ZSF prefix generator was used only to discover the witness; this manuscript needs no search or census to verify it.

As an additional exact check, direct enumeration of all 2,047 nonempty indexed subsequences finds no zero-sum, and direct contraction on all 70 balanced reserve choices gives zero. The [original Gao invariant](https://arxiv.org/abs/2609.17127v1) and the existing pair-matching certificate are not refuted.

## 2. Repairing the test on seven indexed columns

Seven indexed columns, arbitrary unordered-triple weights w. The [reserved 3:3 theorem](https://github.com/Destopirow/open-math-notes/blob/4d48d9fcca990f7a43bcc3b1237cfca6578c013d/gao-odd-rank-four-affine-holes/RESERVED-MATCHING-AND-BALANCED-POLARIZATION.md) implies if all 70 balanced reserve tests agree then w=C+v_i+v_j+v_k and all 70 values are zero in F₃. Add selected reserved 2:4 tests: choose a 2-set A disjoint from reserve i, take the remaining four as B. The aggregate equals Σ_{a∈A,b∈B}w_{iab}=8C+8v_i+4Σ_A v+2Σ_B v ≡ 2(C+Σ_V v)−Σ_A v. It is independent of reserve i ON the balanced-exception space, depends on the physical chosen pair only, and both blocks now have even cardinality. Same formula for |V|=2s+1 and s≡0 mod3 with reserved (2):(2s−2) splits. Thus these tests read exactly the graph pair sums up to one common constant, without needing direct access to triple weights.

For seven vertices choose a spanning connected nonbipartite graph of seven tested pairs (a star plus an edge between two leaves suffices), and any legal reserve distinct from each pair. Equality among the seven nonbalanced tests forces all vertex potentials equal: across each tested edge v_i+v_j=t; walk along an odd cycle to get both endpoints=t/2, then use connectivity. It follows that w is genuinely constant. No equations equating the common value of 2:4 to that of 3:3 should be imposed: nonbalanced constants see 2C and would force the wrong normalization. The seven-test count is optimal FOR THIS augmentation with arbitrary weights: the balanced exceptional space modulo constant weights has dimension six (potential modulo common shift). Equality of m newly read scalars imposes at most m−1 independent linear conditions, hence m≥7 necessary. For tensor contractions, multilinearity gives these as actual P(reserve,sum of two odd occurrences,sum of other four), so both aggregate blocks have even C₂ parity. For the genuine length-eleven fixed permanent witness above, C=0, Σv=0; a pair containing B and a C returns −1, while a pair of two C occurrences returns 0 (choose A as reserve in both), hence local true detection. This repairs blind polarization, not a higher-rank Gao inequality: two even blocks alone do not provide the needed rank-dependent near-maximal projected sequence. Also extension for s≡0 has 2s+1 required tests in arbitrary-weight setting by same dimension count and star+triangle construction; no higher-order cancellation or full sum claim.

The independent check found that the true witness gives (0,1,2) respectively on 55, 25 and 25 of the 105 possible reserve-and-(2+4) tests. Within-family equality matters: the 70 old values need only match one another, and the seven new values need only match one another. The minimum of seven is for fixed tests applied to **arbitrary** column weights, not a minimum claimed for the smaller space of weights realizable by legal zero-sum-free sequences.

## Direct witness replay (Node.js)

```js
const A=[[1,0,0,0],[0,1,0,0],...Array.from({length:4},()=>[2,0,1,0]),[0,2,0,1]];
const E=Array.from({length:4},(_,i)=>[0,...Array.from({length:4},(_,j)=>+(i===j))]), S=E.concat(A.map(x=>[1,...x]));
const p=[0,1,0,0,0,0,2], sums=L=>Array.from({length:L[0].length},(_,i)=>L.reduce((z,a)=>z+a[i],0)%3);
function per(V){let sum=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)sum+=V[0][i]*V[1][j]*V[2][3-i-j];return sum%3}
let weights=[0,0,0],rows=0,zeros=[];
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){
 let w=per([A[i],A[j],A[k]]);if(w!==(p[i]+p[j]+p[k])%3)throw Error('potential');weights[w]++;
}
for(let i=0;i<7;i++){const rem=Array.from({length:7},(_,j)=>j).filter(j=>j!==i);
for(let t=0;t<64;t++)if((t&1)&&t.toString(2).replaceAll('0','').length===3){
 const X=rem.filter((_,k)=>t>>k&1).map(j=>A[j]),Y=rem.filter((_,k)=>!(t>>k&1)).map(j=>A[j]);
 rows++;if(per([A[i],sums(X),sums(Y)]))throw Error('nonzero row');
}}
for(let t=1;t<2048;t++){const a=Array(5).fill(0);S.forEach((v,i)=>{if(t>>i&1)v.forEach((x,j)=>a[j]=(a[j]+x)%(j?3:2));});if(!a.some(Boolean))zeros.push(t);}
if(zeros.length||rows!==70)throw Error('coverage');
console.log({weights,rows,checked:2047,zeros});
```
