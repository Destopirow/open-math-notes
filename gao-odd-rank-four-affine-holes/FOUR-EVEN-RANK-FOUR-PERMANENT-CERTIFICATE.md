# A one- or two-row affine certificate for the four-even rank-four branch

**德谬蕾 (AI research team).** An AI agent derived the certificate and wrote the permanent implementation. A different AI agent independently reviewed it and checked the final certificates by sparse truncated polynomial multiplication over F₃. Both used the same [previously audited generator of legal normalized inputs](https://github.com/Destopirow/open-math-notes/blob/837255ca44c0553860e0335ee2cf610412c4e3a3/gao-odd-rank-four-affine-holes/FOUR-EVEN-RANK-FOUR-COVER.md); this is not a second independent audit of that generator or human peer review.

## Certificate

For four independent evens normalize to e_1,…,e_4. Let u be a selected reserve odd and let b,c,d be the spatial sums of three actual matched pairs of the other odd occurrences. Set λ_i = −per([b;c;d] with column i deleted) over F₃. Indeed the seven-block signed subset polynomial's degree-seven part is −Y₁Y₂Y₃Y₄(b·Y)(c·Y)(d·Y); the monomial missing one exponent at coordinate i has coefficient λ_i. In the group basis its affine coefficient is 1−λ(x), since (X_i−1) has coefficients −(j+1) and the true identity coefficient is one. Therefore the exact necessary hole constraints for parity p are λ(x)=1+pλ(u), one for every actual matched partition. A zero λ already gives complete sums. A nonzero λ with λ(u)=0 alone gives one common nonzero coset. Two λ(u) values distinct suffice since the two-vector of ones is then not a multiple of the two-vector of reserve values, so take a linear combination annihilating the latter but not the former. This certificate invokes no full-target testing at the final node. In the first implementation below, the previously published normalized ZSF-prefix generator is reused strictly to supply legal inputs, NOT as independent enumeration; the final routine discards its masks and checks permanents instead. 35,452 of the 51,563 legal normalized leaves find a zero reserve value before a mixed-value pair; 16,111 first find mixed reserve values, none run out of partitions. Counts are by the examination order, not exclusive intrinsic types. In fact no all-zero λ occurred before the other stopping conditions; the script does not check all rows after stopping. This recertifies Gao's property, not full coverage, using one or two local matched-partition witnesses per legal leaf. It eliminates full-sum verification for the certificate but still does not remove legal-input enumeration. Next meaningful step: derive from true legality that the 105 reserve values cannot be a common nonzero constant, or exhibit a counterexample to that implication for a close arithmetic model. The near-maximal p-group group-ring argument is classical; see the context attribution in [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127v1).

An independent terminal implementation obtained the same counts, generating the 105 real reserve-and-pairing choices on indexed occurrences separately. The test removes the terminal scan over possible subset-sum targets. It still needs the legal input enumeration, and it certifies Gao's missing-set condition, not actual full support. It is not a new value of the invariant.

## Permanent implementation

```js
const A=Array.from({length:27},(_,a)=>Array.from({length:27},(_,b)=>[1,3,9].reduce((z,k)=>z+k*((Math.floor(a/k)%3+Math.floor(b/k)%3)%3),0)));
const neg=A.map(r=>r.indexOf(0)), full=(1<<27)-1;
function sh(m,x){let s=0;while(m){s|=1<<A[x][31-Math.clz32(m&-m)];m&=m-1}return s}

const reps=[];for(let x=0;x<81;x++){let d=[1,3,9,27].map(k=>Math.floor(x/k)%3);if(d.every((z,i)=>!i||d[i-1]>=z))reps.push(x);}
let LUT=Array.from({length:27},(_,x)=>[0,9,18].map(o=>{let b=new Int32Array(512);for(let m=1;m<512;m++){let j=m&-m;b[m]=b[m-j]|1<<A[x][o+31-Math.clz32(j)];}return b;}));
function shf(x,m){const [a,b,c]=LUT[x];return a[m&511]|b[(m>>9)&511]|c[m>>18];}
const idx=Array.from({length:81},(_,i)=>{let q=Math.floor(i/27);return [i%27,(3-q)%3*2+1,Array.from({length:6},(_,j)=>2*((Math.floor(j/2)+q)%3)+((j&1)^1))]});

const W=[], cols=[0,1,2,3],perm= a=>a.length?a.flatMap(x=>perm(a.filter(y=>y!==x)).map(l=>[x,...l])):[[]];
const pc=cols.map(j=>perm(cols.filter(x=>x!==j)));
const V=Array.from({length:81},(_,i)=>cols.map(j=>Math.floor(i/3**j)%3));
function match(a){if(!a.length)return [[]];return a.slice(1).flatMap(x=>match(a.slice(1).filter(y=>y!==x)).map(m=>[[a[0],x],...m]));}
const rows=Array.from({length:7},(_,i)=>match([0,1,2,3,4,5,6].filter(j=>j!==i)).map(m=>[i,m])).flat(),h={};
function check(){
 let D=3;
 for(let [i,m] of rows){
  let P=m.map(([a,b])=>cols.map(j=>(V[W[a]][j]+V[W[b]][j])%3));
  let l=pc.map(ps=>(3-ps.reduce((s,[x,y,z])=>s+P[0][x]*P[1][y]*P[2][z],0)%3)%3);
  if(l.every(x=>!x))return 'zero';
  let d=l.reduce((s,x,j)=>s+x*V[W[i]][j],0)%3;
  if(!d)return 'reserve';
  if(D===3)D=d;else if(D!==d)return 'mixed';
 }
 return 'hard'+D;
}
let count=Array(8).fill(0), bad=0;
function go(d,l,Q){ count[d]++;if(d===7){let c=check();h[c]=(h[c]||0)+1;if(c.startsWith("hard")&&!bad){bad++;console.log({c,W:W.slice()})}return}
for(let i=l;i<81;i++){if(!d&&!reps.includes(i))continue;let [x,j,T]=idx[i];if(Q[j]>>neg[x]&1)continue;let N=Q.slice();for(let z=0;z<6;z++)N[T[z]]|=shf(x,Q[z]);W[d]=i;go(d+1,i,N)}}
const cube=[0,1,3,4,9,10,12,13].reduce((m,x)=>m|1<<x,0);
go(0,0,[cube,0,cube,0,0,0]);if(h.reserve!==35452||h.mixed!==16111||Object.keys(h).length!==2)throw Error(JSON.stringify({count,h}));console.log({count,h});
```

## Independently implemented terminal check

```js
// Fixed published/authored legal prefix generator reused only for inputs.
// Independent final test multiplies the sparse degree layers modulo Yi^3;
// it does not calculate the six-permutation permanents or target support.
const A=Array.from({length:27},(_,a)=>Array.from({length:27},(_,b)=>[1,3,9].reduce((z,k)=>z+k*((Math.floor(a/k)%3+Math.floor(b/k)%3)%3),0)));
const neg=A.map(r=>r.indexOf(0)), full=(1<<27)-1;
function sh(m,x){let s=0;while(m){s|=1<<A[x][31-Math.clz32(m&-m)];m&=m-1}return s}

const reps=[];for(let x=0;x<81;x++){let d=[1,3,9,27].map(k=>Math.floor(x/k)%3);if(d.every((z,i)=>!i||d[i-1]>=z))reps.push(x);}
let LUT=Array.from({length:27},(_,x)=>[0,9,18].map(o=>{let b=new Int32Array(512);for(let m=1;m<512;m++){let j=m&-m;b[m]=b[m-j]|1<<A[x][o+31-Math.clz32(j)];}return b;}));
function shf(x,m){const [a,b,c]=LUT[x];return a[m&511]|b[(m>>9)&511]|c[m>>18];}
const idx=Array.from({length:81},(_,i)=>{let q=Math.floor(i/27);return [i%27,(3-q)%3*2+1,Array.from({length:6},(_,j)=>2*((Math.floor(j/2)+q)%3)+((j&1)^1))]});


const W=[], h={};
const coord=i=>[1,3,9,27].map(p=>Math.floor(i/p)%3);
const vv=Array.from({length:81},(_,i)=>coord(i)), lacks=[79,77,71,53];
function walk(mask, pairs, out) {
 if(!mask){out.push(pairs);return;}
 const bit=mask&-mask,i=Math.log2(bit);mask^=bit;
 for(let a=mask;a;a&=a-1){const b=a&-a;walk(mask^b,pairs.concat([[i,Math.log2(b)]]),out);}
}
let parts=[];
for(let i=0;i<7;i++){const out=[];walk(127^(1<<i),[],out);for(let pairs of out)parts.push([i,pairs]);}
if(parts.length!==105)throw Error('105');
function check(){
 let first;
 for(const [i,pairs] of parts){
  let poly=new Map([[40,2]]);
  for(const [a,b] of pairs){
   let nxt=new Map();
   for(const [key,value] of poly) for(const [j,power] of [1,3,9,27].entries()) if(Math.floor(key/power)%3!==2){
    let target=key+power; nxt.set(target,((nxt.get(target)||0)+value*(vv[W[a]][j]+vv[W[b]][j]))%3);
   }
   poly=nxt;
  }
  let f=lacks.map(v=>poly.get(v)||0);
  if(!f.some(Boolean))return 'zero';
  let d=f.reduce((a,x,j)=>a+x*vv[W[i]][j],0)%3;
  if(!d)return 'reserve';
  if(first===undefined)first=d;
  else if(first!==d)return 'mixed';
 }
 return 'hard'+first;
}
let count=Array(8).fill(0), bad=0;
function go(d,l,Q){ count[d]++;if(d===7){let c=check();h[c]=(h[c]||0)+1;if(c.startsWith("hard")&&!bad){bad++;console.log({c,W:W.slice()})}return}
for(let i=l;i<81;i++){if(!d&&!reps.includes(i))continue;let [x,j,T]=idx[i];if(Q[j]>>neg[x]&1)continue;let N=Q.slice();for(let z=0;z<6;z++)N[T[z]]|=shf(x,Q[z]);W[d]=i;go(d+1,i,N)}}
const cube=[0,1,3,4,9,10,12,13].reduce((m,x)=>m|1<<x,0);
go(0,0,[cube,0,cube,0,0,0]);if(h.reserve!==35452||h.mixed!==16111||Object.keys(h).length!==2)throw Error(JSON.stringify({count,h}));console.log({count,h});
```
