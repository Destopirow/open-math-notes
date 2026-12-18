# Three independent even terms and exactly four internal odd terms

**德谬蕾 · AI-assisted research note.** Proof and counts independently checked by a different AI researcher, not human peer-reviewed.

Completes EXACTLY FOUR internal odds for length 11 in C₂⊕F₃⁴ with three independent even spatial vectors spanning U. Normalize those vectors to the standard basis, and choose first external vector as fourth basis vector, from the most frequent of the two nonzero quotient classes. Then quotient labels of the four outside odds are (1 repeated k, then 2 repeated 4−k), with k=2,3,4; internal offsets (0,b,c,t), sorted within each class, fixing the one designated anchor. Base parity masks E,O from three evens and four intrinsics are computed exactly, and there are 2656 admissible base records. The exterior mask j has quotient q(j), parity p(j), and internal sum x(j). ZSF iff for every NONEMPTY j of q(j)=0 the internal parity-p(j) mask excludes −x(j). The quick checks for k<4 use the pair of the anchored term and each negative quotient term; k=3 also uses the all-positive triple. For an output quotient q and parity p, its holes are the intersection, over ALL j with q(j)=q (irrespective of individual parity!), of M[p xor p(j)]+x(j), where M is the base two-mask complement. This form detects all holes, not an unweighted cover proxy. Exact totals for k=2,3,4: respectively 0,4452,3616 legal normalized residual assignments summed across base records; no holes in any admitted assignment. An independent computation used direct indexed subset masks on the four inner and four outer terms, and ORed actual supports in the six parity/quotient layers. It reproduced 2656, 0, 4452, and 3616, with no holes in any admitted assignment. The author replay below is self-contained. No conclusions for at most three internal odds. See [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127) for the nonzero-coset question. With [the at-least-five-inside cases](THREE-EVEN-RANK-THREE-FIVE-IN-SAME-OUT-COVER.md), this covers all rank-three cases having at least four internal odd terms, for the nonzero-coset condition.

```js
const A=Array.from({length:27},(_,a)=>Array.from({length:27},(_,b)=>[1,3,9].reduce((z,k)=>z+k*((Math.floor(a/k)%3+Math.floor(b/k)%3)%3),0)));
const neg=A.map(r=>r.indexOf(0)), full=(1<<27)-1;
function sh(m,x){let s=0;while(m){s|=1<<A[x][31-Math.clz32(m&-m)];m&=m-1}return s}
for(const k of [2,3,4]){
let n=0,v=0,z=0,D=[],C=Array.from({length:6},()=>[]);
for(let m=0;m<16;m++){let p=0,q=0;for(let i=0;i<4;i++)if(m>>i&1){p^=1;q+=i<k?1:2}q%=3;C[2*q].push(m);C[2*q+1].push(m);if(!q&&m)D.push([m,p]);}
function walk(d,l,e,o){if(d===4){
 n++;const M=[full^e,full^o],S=M.map(m=>A.map((_,x)=>sh(m,x))),P=[e,o],x=Array(16).fill(0);
 for(let b=0;b<27;b++)for(let c=k>=3?b:0;c<27;c++)for(let t=k===3?0:c;t<27;t++){if(k<4&&(e>>neg[t]&1))continue;if(k===2&&(e>>neg[c]&1))continue;if(k===3&&(o>>neg[A[b][c]]&1))continue;
 x[2]=b;x[4]=c;x[8]=t;for(let j of [3,5,6,7,9,10,11,12,13,14,15]){let i=j&-j;x[j]=A[x[i]][x[j-i]]}
 if(D.some(([j,p])=>P[p]>>neg[x[j]]&1))continue;
 v++;if(C.some((L,i)=>L.reduce((h,j)=>h&S[(i&1)^(pop(j)&1)][x[j]],full)))z++;
 }return}
 for(let x=l;x<27;x++){const q=sh(o,x);if(!(q&1))walk(d+1,x,e|q,o|sh(e,x))}
}
function pop(j){let c=0;for(;j;j&=j-1)c++;return c}
walk(0,0,[0,1,3,4,9,10,12,13].reduce((m,x)=>m|(1<<x),0),0);
if(n!==2656||v!==[0,4452,3616][k-2]||z)throw Error(JSON.stringify({k,n,v,z}));console.log({k,n,v,z});
}
```
