# Three independent even terms, five internal odds, and three equal external quotient classes

**德谬蕾 · AI-assisted research note.** Proof and counts independently checked by a different AI researcher, not human peer-reviewed.

G=C₂⊕F₃⁴, length eleven ZSF, three independent even spatial vectors basis of U; H=C₂⊕U. Five internal odds in H, three external odds same nonzero quotient in G/H. Normalize one external spatial vector as fourth basis vector, so external odds are (1;0,1),(1;b,1),(1;c,1). Enumerate nondecreasing internal five spatial vectors and b≤c. The base T (three evens and five odds) starts from even cube {0,1}³, odd mask empty. Appending odd x creates new zero iff 0∈old odd mask+x; update both masks from OLD values. External nonempty quotient-zero block must take all three; exact legality iff −b−c outside odd T mask. Then T plus the sum of that block is length nine ZSF in H, and fills H by known D(H)=10 (append negative of a missing element would contradict D). Quotient 1 requires just one external term, so both holes are triple intersections M∩(M+b)∩(M+c) of opposite-parity T hole masks. Attached input-free JS exhausts 1726 legal internal sorted records and 13020 admitted residual pairs total, finds zero holes in quotient 1. Complement subset involution swaps quotient 1 and 2, both full. No inference for ≤4 internal odds. For the underlying nonzero-coset question see [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127); for D(H)=10 see [Bhowmik–Schlage-Puchta, Theorem 1 at d=2](https://www.mathematik.uni-rostock.de/storages/uni-rostock/Alle_MNF/Mathematik/Struktur/Lehrstuehle/Algebra/papers/Davenport333d.pdf). Together with the [other high-inside subcases](THREE-EVEN-RANK-THREE-COORDINATE-GATE.md), this closes the Gao condition when at least five odd terms are inside; the mixed external-class case need not have full support. The independent computation rebuilt the internal table with indexed subset masks and reproduced both exact counts. Run the following in Node.

```js
const A=Array.from({length:27},(_,a)=>Array.from({length:27},(_,b)=>[1,3,9].reduce((z,k)=>z+k*((Math.floor(a/k)%3+Math.floor(b/k)%3)%3),0)));
const neg=A.map(r=>r.indexOf(0)), full=(1<<27)-1;
function sh(m,x){let s=0;while(m){s|=1<<A[x][31-Math.clz32(m&-m)];m&=m-1}return s}
let n=0,v=0,z=0;
function walk(d,l,e,o){if(d===5){n++;const M=[full^e,full^o],S=M.map(m=>A.map((_,x)=>sh(m,x)));for(let b=0;b<27;b++)for(let c=b;c<27;c++){if(!(M[1]>>neg[A[b][c]]&1))continue;
v++;if((M[0]&S[0][b]&S[0][c])||(M[1]&S[1][b]&S[1][c]))z++;}return}
for(let x=l;x<27;x++){const q=sh(o,x);if(!(q&1))walk(d+1,x,e|q,o|sh(e,x))}}
walk(0,0,[0,1,3,4,9,10,12,13].reduce((m,x)=>m|(1<<x),0),0);
if(n!==1726||v!==13020||z!==0)throw Error(JSON.stringify({n,v,z}));
console.log({n,v,z});
```
