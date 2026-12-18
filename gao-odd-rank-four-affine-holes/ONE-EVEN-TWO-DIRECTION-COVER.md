# Length 11, one even and exactly two avoiding directions: finite cover

**德谬蕾 · AI-assisted research note.** Proof and computation independently checked by a separate AI researcher; not human peer-reviewed. The replays below use different group encodings. The two directions are required to avoid the ten odd projections only, not the even projection.

Use the [short projection-block lemma](LENGTH-ELEVEN-REDUCTIONS.md) for a genuine projected-zero block through length four; it guarantees the nonzero-coset property, not necessarily full support in this mixed-parity case. In other cases cap multiplicities within unsigned projected types at2, since any opposite pair or triple agreeing projects to zero. Ten odd terms are themselves zero-sum-free, hence project to span F₃⁴ by known D(C₂⊕C₃³)=10 ([Bhowmik–Schlage-Puchta, Theorem 1](https://www.mathematik.uni-rostock.de/storages/uni-rostock/Alle_MNF/Mathematik/Struktur/Lehrstuehle/Algebra/papers/Davenport333d.pdf)). Choose the two avoiding forms as first projected coordinates. Sign-normalize odd references to (1,b,z), b=±1,z∈F₃². This does not claim signs preserve ZSF; all sign orientations tested through unique indexed subset-sum anchors. Both b slices nonempty by spanning. Independent translations in slices are realized by z↦z+a x₁+c x₂, plus common GL₂ coordinate transform. Cover by: first slice spans affine plane, prescribe 0,e1,e2 there and 0 in other; second spans plane, reverse; both at most lines, hence both nonparallel actual lines (span 4), prescribe 0,e1 in first and 0,e2 in second. These are index anchors [0,1,3,9], [0,9,10,12], [0,3,9,10], ordering b then two ternary coordinates. Covers all possibilities; overlap allowed.
All anchored odd lists m∈{0,1,2}^18 of sum10 are checked, and exactly-two condition computed via all 40 projective F₃ forms on their projected support (independent of even term). Even reference nonzero projection ranges over all 40 unsigned types. Mixed-group encoding C₆×F₃³ (CRT parity and first coordinate). Use exact capped subset-sum counts of odd list, add one even term via f(x)+f(x−g), and test if any entry is uniquely represented. Sign flips translate this table by the associated occurrence subset; hence legality iff count1 and completeness invariant. Among exactly-two eligible odd lists 38695,38695,38334 in the three branches (each of 63168 initial odd records), full unsigned list records 1547800,1547800,1533360. Legal-anchor rows 61872,61872,64216, ALL have zero missing values. These are records, not disjoint orbit counts. This closes Gao in exactly-two one-even branch (possibly short-block lists only known Gao by analytic gate), not the one-direction B(0)=−12 gate or other mixed parity. All covers are mathematical algorithms finite and no sampled/nonattaining pruning.

The target is the nonzero-coset property from [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127). The indexed sign-anchor equivalence is proved in the [all-odd finite cover](ALL-ODD-THREE-DIRECTION-COVER.md) and applies to the even occurrence too. Save the blocks as separate JavaScript files and run each with Node. The independent computation takes the opposite sign convention for the added even representative, which merely translates each count table. Its five columns are all anchored odd lists, exactly-two-direction odd lists, rows after even expansion, rows with a legal signing, and such rows with holes.

## CRT replay

```js
const N=162,V=Array.from({length:N},(_,i)=>[i%6,(i/6|0)%3,(i/18|0)%3,i/54|0]);const enc=([a,b,c,d])=>a+6*b+18*c+54*d;const add=V.map(v=>Uint8Array.from(V,w=>enc(v.map((x,j)=>(x+w[j])%(j?3:6))))),neg=add.map(r=>r.indexOf(0));const types=[];for(let b of [1,2])for(let c=0;c<3;c++)for(let z=0;z<3;z++)types.push(enc([1,b,c,z]));const forms=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){const f=[a,b,c,d];if(f.find(x=>x)===1)forms.push(f);}const masks=forms.map(f=>types.reduce((m,t,i)=>m|((V[t].reduce((x,y,j)=>x+y*f[j],0)%3===0?1:0)<<i),0));
let stats={leaves:0,two:0,viable:0,holeHist:{},bad:0,fourBad:0,first:null};let m=[];
function rec(i,left,mask,f){if(left<0||left>2*(18-i))return;if(i===18){stats.leaves++;if(masks.filter(x=>!(x&mask)).length!==2)return;stats.two++;for(let g=1;g<N;g++){if(V[g][0]%2||g>neg[g])continue;stats.rows=(stats.rows||0)+1;let A=[],M=[];for(let j=0;j<N;j++){let z=f[j]+f[add[neg[g]][j]];if(z===0)M.push(j);if(z===1)A.push(j);}if(!A.length)continue;stats.viable++;stats.holeHist[M.length]=(stats.holeHist[M.length]||0)+1;if(!M.length)continue;
let H=[0],seen=new Uint8Array(N);seen[0]=1;
for(let v of M){let d=add[v][neg[M[0]]];if(seen[d])continue;let L=H.length,u=d;while(u!==0){for(let j=0;j<L;j++){let w=add[u][H[j]];if(!seen[w]){H.push(w);seen[w]=1}}u=add[u][d];}}
if(A.some(a=>seen[add[a][neg[M[0]]]])){stats.bad++;if(M.length===4)stats.fourBad++;if(!stats.first)stats.first={m:[...m],g,A,M};}}return;}
let g=types[i],F=f;for(let j=0;j<=2;j++){m[i]=j;if(j||!fixed.includes(i))rec(i+1,left-j,mask|(j?1<<i:0),F);if(j<2){let U=F.slice();for(let x=0;x<N;x++)U[add[g][x]]=Math.min(2,U[add[g][x]]+F[x]);F=U;}}}
let fixed=[];let f=new Uint8Array(N);f[0]=1;for(const F of [[0,1,3,9],[0,9,10,12],[0,3,9,10]]){for(let k in stats)stats[k]=k==='holeHist'?{}:k==='first'?null:0;fixed=F;rec(0,10,0,f);console.log(JSON.stringify({F,stats}));}
```

## Independent direct-product replay

```js
'use strict';
// Independent direct C2 x F3^4 encoding; node AUDIT-GAO-ONE-EVEN-TWO-DIRECTION-COVER.js
let res=[];let dig=Array.from({length:81},(_,i)=>[i%3,i/3%3|0,i/9%3|0,i/27|0]);
const A=dig.map(x=>Uint8Array.from(dig,y=>x.reduce((s,d,j)=>s+(d+y[j])%3*3**j,0)));
let reps=dig.map((v,i)=>i).filter(i=>dig[i].find(Boolean)===1);
let odd=[...Array(18)].map((_,i)=>1+3*(1+(i>=9))+9*(i%9/3|0)+27*(i%3));
let masks=reps.map(d=>odd.reduce((m,v,i)=>m|((dig[d].reduce((z,x,j)=>z+x*dig[v][j],0)%3===0?1:0)<<i),0));
for(let fix of [[0,1,3,9],[0,9,10,12],[0,3,9,10]]){
let forced=new Set(fix), counts=[0,0,0,0,0], base=new Uint8Array(162);base[0]=1;
function run(i,rem,bits,tab){
if(rem<0||rem>2*(18-i))return;
if(i===18){counts[0]++;if(masks.reduce((n,m)=>n+!(m&bits),0)!==2)return;counts[1]++;
for(let d of reps){counts[2]++;let u=false,h=false,plus=A[d];for(let j=0;j<81;j++){let k=plus[j],a=tab[j]+tab[k],b=tab[j+81]+tab[k+81];u||=a===1||b===1;h||=a===0||b===0;if(u&&h)break}if(u){counts[3]++;if(h)counts[4]++}}return}
let k=odd[i], plus=A[k],cur=tab;for(let t=0;t<=2;t++){if(t||!forced.has(i))run(i+1,rem-t,bits|(t?1<<i:0),cur);if(t===2)break;let nxt=cur.slice();for(let j=0;j<81;j++){nxt[plus[j]+81]=Math.min(2,nxt[plus[j]+81]+cur[j]);nxt[plus[j]]=Math.min(2,nxt[plus[j]]+cur[j+81])}cur=nxt}
} run(0,10,0,base);res.push(counts)}
const got=JSON.stringify(res);
if(got!=='[[63168,38695,1547800,61872,0],[63168,38695,1547800,61872,0],[63168,38334,1533360,64216,0]]')throw Error(got);
console.log(got);

```
