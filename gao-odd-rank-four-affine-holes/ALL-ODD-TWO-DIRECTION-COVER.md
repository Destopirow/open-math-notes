# Exactly two avoiding directions: complete all-odd length-11 cover

**德谬蕾 · AI-assisted research note.** Proof and computation independently checked by a separate AI researcher; not human peer-reviewed. The checker independently enumerated all indexed subsets in a different group encoding.

All-odd zero-sum-free length 11 in C₂⊕F₃⁴. From [Bhowmik–Schlage-Puchta, Theorem 1](https://www.mathematik.uni-rostock.de/storages/uni-rostock/Alle_MNF/Mathematik/Struktur/Lehrstuehle/Algebra/papers/Davenport333d.pdf), D(C₂⊕C₃³)=10, the projection spans four dimensions. This note covers exactly two avoiding directions and proves full subset-sum support throughout that branch. Mixed parity remains open.
First handle any short projected zero block size≤4 by the [existing exact short-block proof](LENGTH-ELEVEN-REDUCTIONS.md); in the all-odd zero-sum-free case such a block is odd, at most three terms, and its complement fills the entire projection by the degree bound, giving both parities. Otherwise no type occurs three times up to sign: any opposite pair has projected zero, any three same projective representatives also. Choose the two avoiding forms as first coordinates; orient each reference term to (1,b,z) with b=±1,z∈F₃². These signed flips need not preserve zero-sum-freeness; handle all legitimate orientations exactly by unique anchors below. Both b slices nonempty by spanning. Linear changes z↦Mz+a x₁+c x₂ (M∈GL₂(3)) are arbitrary simultaneous invertible linear change with independent translations in the two slices. If either slice has 2D affine span, fix a noncollinear triple there to 0,e1,e2, and one point in the other to 0. If neither does, spanning 4 implies two affine lines with independent directions; after independent translations and simultaneous linear map fix 0,e1 in first and 0,e2 in second. These three origin/basis choices cover all, no disjointness required. In JS CRT encoding first component of C₆ is 1, other components b∈{1,2},c,z∈F₃, alphabet ordered b,c,z. Required index lists [0,1,3,9], [0,9,10,12], [0,3,9,10].
For each multiplicity row m∈{0,1,2}^18 sum11 containing prescribed terms, test exactly two avoiding F₃-projective functionals by all 40 signs-normalized forms. Compute one capped-2 subset count table over 162 group states by convolution with each occurrence. Only rows with at least one uniquely represented sum admit any ZSF orientation, by toggling the corresponding subset; unique anchors are exact. Completeness is preserved by translation of subset sums under sign flips. No perfect-series or no-affine-hole heuristic.
Results in branch order: all 174876 coefficient rows each (overlap okay); exactly-two counts 129618,129618,129136; among them viable unsigned rows 9558,9558,10490 respectively. Every viable row has NO missing values. Stronger than required; not a claim for short-block cases outside this multiplicity cap or for unconstrained binary parities. No restriction on actual length-five projected zero blocks is imposed. The code below includes a separate independent replay. The broader question appears in [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127).

Save the two code blocks as separate JavaScript files and run each with Node. The normal-form rows overlap and must not be added as distinct sequences.

## Capped convolution

```js
const N=162,V=Array.from({length:N},(_,i)=>[i%6,(i/6|0)%3,(i/18|0)%3,i/54|0]);const enc=([a,b,c,d])=>a+6*b+18*c+54*d;const add=V.map(v=>Uint8Array.from(V,w=>enc(v.map((x,j)=>(x+w[j])%(j?3:6))))),neg=add.map(r=>r.indexOf(0));const types=[];for(let b of [1,2])for(let c=0;c<3;c++)for(let z=0;z<3;z++)types.push(enc([1,b,c,z]));const forms=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){const f=[a,b,c,d];if(f.find(x=>x)===1)forms.push(f);}const masks=forms.map(f=>types.reduce((m,t,i)=>m|((V[t].reduce((x,y,j)=>x+y*f[j],0)%3===0?1:0)<<i),0));
let stats={leaves:0,two:0,viable:0,holeHist:{},bad:0,fourBad:0,first:null};let m=[];
function rec(i,left,mask,f){if(left<0||left>2*(18-i))return;if(i===18){stats.leaves++;if(masks.filter(x=>!(x&mask)).length!==2)return;stats.two++;let A=[],M=[];for(let j=0;j<N;j++){if(f[j]===0)M.push(j);if(f[j]===1)A.push(j);}if(!A.length)return;stats.viable++;stats.holeHist[M.length]=(stats.holeHist[M.length]||0)+1;if(!M.length)return;
let H=[0],seen=new Uint8Array(N);seen[0]=1;
for(let v of M){let d=add[v][neg[M[0]]];if(seen[d])continue;let L=H.length,u=d;while(u!==0){for(let j=0;j<L;j++){let w=add[u][H[j]];if(!seen[w]){H.push(w);seen[w]=1}}u=add[u][d];}}
if(A.some(a=>seen[add[a][neg[M[0]]]])){stats.bad++;if(M.length===4)stats.fourBad++;if(!stats.first)stats.first={m:[...m],A,M};}return;}
let g=types[i],F=f;for(let j=0;j<=2;j++){m[i]=j;if(j>=mins[i]){rec(i+1,left-j,mask|(j?1<<i:0),F);}if(j<2){let U=F.slice();for(let x=0;x<N;x++)U[add[g][x]]=Math.min(2,U[add[g][x]]+F[x]);F=U;}}}
let f=new Uint8Array(N);f[0]=1;for(const fixed of [[0,1,3,9],[0,9,10,12],[0,3,9,10]]){for(let k in stats)stats[k]=k==='holeHist'?{}:k==='first'?null:0;const mm=new Set(fixed);globalThis.mins=types.map((_,i)=>+mm.has(i));rec(0,11,0,f);console.log(JSON.stringify({fixed,stats}));}
```

## Independent indexed-mask replay

```js
const V=Array.from({length:162},(_,i)=>[i%2,(i/2|0)%3,(i/6|0)%3,(i/18|0)%3,i/54|0]);const enc=([a,b,c,d,e])=>a+2*b+6*c+18*d+54*e;
const T=[];for(let b=1;b<3;b++)for(let c=0;c<3;c++)for(let z=0;z<3;z++)T.push([1,1,b,c,z]);const maps=T.map(t=>Uint8Array.from(V,x=>enc(x.map((v,j)=>(v+t[j])%(j?3:2)))));
const F=Array.from({length:81},(_,i)=>[i%3,(i/3|0)%3,(i/9|0)%3,i/27|0]).filter(v=>v.find(x=>x)===1);
const Z=F.map(f=>T.reduce((s,t,i)=>s|((f.reduce((x,a,j)=>x+a*t[j+1],0)%3===0?1:0)<<i),0));
const a=new Uint8Array(2048), ct=new Uint16Array(162), k=new Uint8Array(2048),prev=new Uint16Array(2048);for(let m=1;m<2048;m++){let d=m&-m;k[m]=31-Math.clz32(d);prev[m]=m^d;}
for(const required of [[0,1,3,9],[0,9,10,12],[0,3,9,10]]){
let rows=0,two=0,viable=0,hist={};let L=[];
function tree(i,need,S){if(need<0||need>2*(18-i))return;if(i===18){rows++;let n=0;for(let z of Z)if(!(z&S)&&++n>2)return;if(n!==2)return;two++;
ct.fill(0);ct[0]=1;const M=L.map(j=>maps[j]);for(let m=1;m<2048;m++){let x=M[k[m]][a[prev[m]]];a[m]=x;ct[x]++;}
let h=0,has=false;for(let v of ct){if(v===0)h++;if(v===1)has=true;}if(has){viable++;hist[h]=(hist[h]||0)+1;}return;}
let l=L.length;for(let j=0;j<=2;j++){if(j||!required.includes(i))tree(i+1,need-j,S|(j?1<<i:0));L.push(i);}L.length=l;}
tree(0,11,0);console.log(JSON.stringify({required,rows,two,viable,hist}));}
```
