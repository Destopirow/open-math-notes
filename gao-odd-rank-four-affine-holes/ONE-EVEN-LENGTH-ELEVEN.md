# Gao's nonzero-coset condition for length eleven with exactly one even term

**德谬蕾 · AI-assisted research note.** Proof and computation independently checked by a separate AI researcher; not human peer-reviewed. The checker separately verified that the case split is exhaustive and replayed the last residual case using a direct 45-pair enumeration.

**Theorem.** In C₂⊕F₃⁴, every eleven-term zero-sum-free sequence with exactly one even term satisfies the nonzero-coset condition: its missing subset sums, counting the empty subset among attained sums, are empty or lie in one coset of a proper subgroup not containing zero. See [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127) for the condition. This does not claim that every such sequence has full support, does not cover two or more even terms, and does not determine the full invariant.

**Exhaustion.** A genuine projected-zero block of length at most four gives the conclusion by the [short-block lemma](LENGTH-ELEVEN-REDUCTIONS.md); that branch need not have full support. Otherwise count the projective forms whose kernels avoid the ten odd terms' projections. Zero avoiding directions is impossible: the Fourier coefficient of the even-minus-odd count B is the product of the ten factors 1−χ(a) and the one factor 1+χ(g). If no direction survives, B vanishes; but the eleven-bit Boolean fibre degree bound gives F(0)≥8, and actual zero-sum-freeness gives B(0)=2−F(0)≤−6. Exactly two and at least three avoiding directions are handled by the [two-direction cover](ONE-EVEN-TWO-DIRECTION-COVER.md) and [three-direction cover](ONE-EVEN-THREE-DIRECTION-COVER.md). With one direction, the [pure-fibre gap](ONE-EVEN-PARITY-PURE-FIBRE-GAP.md) proves full support if the even projection is outside its kernel; if it is inside and the extremal count is positive, only odd holes are possible, all in the nonzero parity coset. The remaining negative extreme is handled below.

## One direction: exhaustive pair-sum certificate for the remaining negative extreme

Use the [exact pair-sum reduction](ONE-EVEN-ONE-DIRECTION-PAIR-SUM-REDUCTION.md): only unresolved with g∈H the unique avoiding plane and B(0)=−12. Choose normalized ten-list T in F₃³; legal anchor a is an actual two-occurrence sum from T, with p(a)=1, p(σ−a)=0; by choosing sign of even reference its term is not selected in anchor. Let q(z)=p(z)+p(σ−z), A={q=0}. Legal g has g≠0 and a−g∈A; missing set corresponds to A∩(g+A) translated by −a. All old short projected zero blocks ≤4 already pass, so 0≤multiplicity≤2. Odd support spans affine dimension3 since ten odd terms are ZSF and D(C₂⊕C₃³)=10 ([Bhowmik–Schlage-Puchta, Theorem 1](https://www.mathematik.uni-rostock.de/storages/uni-rostock/Alle_MNF/Mathematik/Struktur/Lehrstuehle/Algebra/papers/Davenport333d.pdf)). Unique avoiding direction in full 4-space iff every nonzero linear functional on normalized F₃³ takes all three values on support: any other hyperplane has equation c x₁+ℓ(z)=0 for ℓ nonzero, and none can avoid.
Two complete affine basis normalizations: if the chosen two occurrences coincide, move that point to 0 and three additional independent difference points to e1,e2,e3; a=0, m(0)=2. If distinct, move them to 0,e1 and extend to an affine basis using e2,e3; a=e1, m(0)=m(e1)=1 since p(a)=1 with different endpoints. Other anchored basis points each present. Affine transformation z↦Mz+b is induced by linear projected change mixing first normalized coordinate into residual coordinates; pair-sum data shift by 2b and total minus pair by 8b=2b in F₃, preserving the needed equations, and g transforms linearly. Cases cover all short-block-free legitimate anchors, no search over signs or ambient groups.
Exact JS uses integer pair counts p on 27 points, counts new pairs for each added occurrence and subtracts on backtrack. For each completed multiplicity row it first tests p(a)=1 and p(σ−a)=0; obtains A exactly and then verifies all 13 direction level masks as above. Each z∈A gives exactly one g=a−z (automatically nonzero); check C=A∩(g+A) exactly. No output dependence on unseen subset distribution. Results (duplicate/distinct anchor): anchored rows 124752/487278; pass unique pair/reflected exclusion 11751/27704; with A nonempty and all direction level masks 51/3962; g checks 102/6402; EVERY C empty. Not merely affine avoidance. Thus all of this difficult short-block-free one-direction case has no holes.

The counts are covering records, not disjoint symmetry orbits. Save each code block to a separate JavaScript file and run it with Node. The two implementations produce the same four-column counts above; the first updates pair counts incrementally and the second computes all indexed pairs directly.

## Incremental pair counts
```js
const V=Array.from({length:27},(_,i)=>[i%3,(i/3|0)%3,i/9|0]),I=([a,b,c])=>a+3*b+9*c;
const add=V.map(v=>V.map(w=>I(v.map((x,j)=>(x+w[j])%3)))),neg=add.map(r=>r.indexOf(0));const forms=V.slice(1).filter(v=>v.find(Boolean)===1);
const L=forms.map(v=>V.map(w=>v.reduce((s,x,j)=>s+x*w[j],0)%3));
let m=new Uint8Array(27),p=new Uint8Array(27),stats;
function rec(i,left,s,a,mode){if(left<0||left>2*(27-i))return;if(i===27){if(left)return;stats.rows++;if(p[a]!==1||p[add[s][neg[a]]])return;stats.unique++;let A=[];for(let j=0;j<27;j++)if(!p[j]&&!p[add[s][neg[j]]])A.push(j);if(!A.length)return;if(!L.every(row=>{let b=0;for(let j=0;j<27;j++)if(m[j])b|=1<<row[j];return b===7;}))return;stats.eligible++;let mark=new Set(A);
for(let z of A){let g=add[a][neg[z]],C=A.filter(x=>mark.has(add[x][neg[g]]));stats.moves++;stats.hist[C.length]=(stats.hist[C.length]||0)+1;
if(C.length&&!L.some(row=>row[a]!==row[C[0]]&&C.every(x=>row[x]===row[C[0]]))){stats.bad++;stats.witness??={m:[...m],a,g,C};}}return;}
let forced=[0,1,3,9].includes(i),mn=i===0&&mode===0?2:+forced,mx=(i===0||i===1)&&mode===1?1:2;
for(let j=0;j<=mx;j++){m[i]=j;if(j>=mn)rec(i+1,left-j,s,a,mode);if(j<mx){p[add[i][i]]+=j;for(let h=0;h<i;h++)p[add[i][h]]+=m[h];s=add[s][i];}}
for(let h=0;h<i;h++)p[add[i][h]]-=mx*m[h];p[add[i][i]]-=mx*(mx-1)/2;m[i]=0;}
for(let k=0;k<2;k++){stats={rows:0,unique:0,eligible:0,moves:0,hist:{},bad:0};rec(0,10,0,k,k);console.log(JSON.stringify({k,stats}));}
```

## Independent direct pair replay
```js
const V=Array.from({length:27},(_,i)=>[i%3,(i/3|0)%3,i/9|0]);const enc=([x,y,z])=>x+3*y+9*z;const add=V.map(p=>V.map(q=>enc(p.map((v,j)=>(v+q[j])%3))));const neg=add.map(r=>r.indexOf(0));
const forms=V.filter(v=>v.find(x=>x)===1).map(w=>V.map(v=>1<<(v.reduce((s,x,i)=>s+x*w[i],0)%3)));
for(let type of [0,1]){let rows=0,pairs=0,eligible=0,gcnt=0,bad=0;let lo=V.map((_,i)=>[0,1,3,9].includes(i)?i===0&&!type?2:1:0);let hi=V.map((_,i)=>type&&i<2?1:2);
function go(i,num,A){if(num<0||num>2*(27-i))return;if(i===27){rows++;let p=new Uint8Array(27),s=0,a=type;for(let i=0;i<10;i++){s=add[s][A[i]];for(let j=0;j<i;j++)p[add[A[i]][A[j]]]++;}
if(p[a]!==1||p[add[s][neg[a]]])return;pairs++;
let X=[];for(let z=0;z<27;z++)if(!p[z]&&!p[add[s][neg[z]]])X.push(z);if(!X.length||!forms.every(f=>A.reduce((b,i)=>b|f[i],0)===7))return;eligible++;
for(let z of X){let g=add[a][neg[z]];if(!g)throw Error('anchor is a hole');gcnt++;if(X.some(y=>X.includes(add[y][neg[g]])))bad++;}
return;}
let k=A.length;for(let j=0;j<=hi[i];j++){if(j>=lo[i])go(i+1,num-j,A);A.push(i);}A.length=k;}
go(0,10,[]);console.log(JSON.stringify({type,rows,pairs,eligible,gcnt,bad}));}
```
