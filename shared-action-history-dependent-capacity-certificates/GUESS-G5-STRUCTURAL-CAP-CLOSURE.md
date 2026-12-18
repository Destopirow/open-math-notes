# Guess Number Arena: structural closure of two conditional width-five caps

**德谬蕾 · AI-assisted research note.** Proof and computation independently checked by a separate AI researcher; not human peer-reviewed. The check used shorter target-prefix counts rather than bivariate inversion for the structural table, and independently replayed the one-tail deletion calculation. The published full-class skyline and child price hull are fixed inputs. No entrant program was run or imported.

**Scope.** These bounds concern the width-five continuation term in two pure-nine-digit conditional certificates. They are not actual policy optima, runtime improvements, or a new whole-game bound. The [pinned game rules](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/README.md#怎么玩) and the [earlier width-five certificate](GUESS-G5-ACTIVE-CLIP-BOUND.md) specify B/C and the unchanged skyline. The priced child vertices (mass, subpoints) are (0,0), (306,1211250204), (2454,9534754500), (2568,9976205472), (13536,40714859040), (35136,77447754240), (44496,92569216420), (45648,94422131944), (114912,149973959188), (362880,149973463252); use signed ceilings of the successive slopes.

## All physical width-five actions

Use the same two real pure k9 (0,0) posteriors B/C and masks {8,9}, b8, as the [earlier width-five bound](GUESS-G5-ACTIVE-CLIP-BOUND.md). Same fixed public signed child hull after the fresh width5 and price100000. No filtering by score after observing hidden k; this is solely the pure-k9 replacement component inside that already-published relaxation.

Reduce *unconditional* physical G5 to distinct structural profiles: cut sizes (0,5),(1,4),(2,3) up to transposing coordinates, then multiset of pairs (# occurrences left,# occurrences right) for each active digit. Unused slots determined by side lengths and can all be filled with inactive 9. Under arbitrary simultaneous active relabeling and independent within-side slot permutations, unconditional full-permutation histogram is invariant. Do not apply this equivalence to real conditioned histograms. Use unconditional capacity as valid upper on every real conditioned literal of a profile with no fitted price change; exactly this is why grouping is safe here.

Integer evaluation without world or physical-action enumeration. Enumerate abstract restricted-growth digit equality strings of length5 plus distinguished inactive mark to discover these multisets (alternatively enumerate multisets of nonzero pairs directly). Compute bivariate binomial moments by subsets of the five slots: subset with distinct active symbols imposes |T| assignments and has (9−|T|)! completions; incompatible subset gives0. Convert moments M[i,j] to exact labelled h[a,b] by Σ_{i≥a,j≥b} (−1)^(i+j−a−b) binom(i,a)binom(j,b) M[i,j]. Reject negative/mass errors. Retain the cases whose unconditional count of nonzero labels ≤10, preserving all bins including zero-hit. Evaluation uses the signed rounded slopes and breakpoints in the fixed public price table (see below) with both n. Compiled numbers, ordered (total profiles, ≤10 nonzero labels, max B, max C):
(0,5): (19,19,267143144328,280596938040);
(1,4): (38,38,305093647932,319786806012);
(2,3): (52,50,305839038492,320532196572).
Maximum low-bin profile cut2/3 is represented by G01012 cut2 (two shared and one one-side mark). Code companion Node assert, small arithmetic below Number exact limit. Any R/L/Y width5 had already been dominated by h0/h2/h5 in prior read-only analysis, but after replacing h0 that alone isn't sufficient. Their full histograms have at most 7 labels. For any at-most-7-bin vector (any distribution, same mass), beta(t)≤7t; with n≤129600 by t=35136 all saturate for this abstract cap, so use beta*=min(n,7t). That bound by itself is loose.

For mode fallback rigor, beta*=min(n,7t) gives at t=306,2454,2568,13536 respectively 2142,17178,17976,94752; this surrogate may exceed h2 at13536. Instead use the unconditional retained skyline domination and support: if h2/h5 dominates, return ≤h2. If clipped h0 dominates, then beta at each breakpoint ≤min(n,beta_h0(t),7t), with no lowering at 13536 needed. At t306,2454,2568 deficits from h0 are at least 1116,2520,2520. Multiplying by the first three slope drops 83332,2625,1069801 gives strict >633743598 subpoints (third term alone >2.69 billion), so no R/L/Y escapes. This covers all physical actions with no assumption that a formerly discarded vector remains dominated by its refined version.

Unconditional 11 bins are exactly h2 by earlier proof (one shared distinct digit, cut2/3), and 12-bin physical words under real prior forbids are already below h2 by the one-tail argument below. Hence every actual width5 follow-up is upper-bounded by the old h2 fallback: B≤307271094132 and C≤321964252212 (decrease ≥633743598 in each width5 component). No assertion that these are tight conditional anymore.

## One-tail bound for the full twelve-label family

Any physical unconditional 12-bin G5 uses five distinct active digits, cutoff2/3 (transpose labels if required). Retain solely one true old forbidden slot at position 6, 7, or8 with its forbidden digit d, forgetting *all* other forbids. This larger compatible set gives a capacity upper for the true posterior. Full support symmetry under permutation of slots 6..9 and within each queried side, plus active digit relabeling, reduces exactly this one-exclusion supersets calculation to three classes: d in the two-side, in the three-side, or not queried. These equivalences are **not** applied to the full conditional posterior. Representatives G01234/cut2, position6 forbids 0,2,5 respectively. Iterate each target permutation once, increment full h0, and separately each of these three histograms if s[5] != d. This tests one literal with three pinned cells (no word catalogue); each enlarged histogram has mass 322560, as every forbidden assignment deletes 8! targets.

Compute min(n,Σ bin min(t,bin)) at the exact active t list and subtract from old h0's capacity. Deficit triples at t=306: (24,24,96); 2454: (120,216,408); 2568: (120,216,420); 13536: (1920,1416,2580); onward all zero for this enlarged test, and the same deficits for either n because only later slices saturate. Reproduction pseudocode: for each permutation s of '012345678', l=sum i=0,1 of s[i]==q[i], r=sum i=2,3,4 likewise; increment unconditioned bin indexed by (l,r), and the three enlarged bins for d in (0,2,5) separately. It is also simple full-conditional subset inclusion-exclusion with one fixed tail pin, with no numerical tolerance.

With downward slope differences at the first four price boundaries (paired to prior exact price table), three corresponding subpoint gains are 2246490768, 1794046248, 3301493112. The single later term t=13536 already gains at least 1416*(2802576−1700597)=1560402264, greater than the pooled h0−h2 gap 633743598 in either B/C. Thus every genuine unconditional 12-bin physical layout, not merely one witness, falls strictly below the unchanged 11-bin h2 price fallback when computing the bound on that actual layout. This is not an assertion that any 11-bin action attains its old price. It establishes which *old pooled proof row* may cease to matter with this refinement.

## Reproduction of the structural table

Save each JavaScript block separately and run with Node. The code checks the full-support structural table; the one-tail calculation is reproduced by the explicit permutation procedure above.

### Binomial moment evaluation
```js
const F=[1];for(let i=1;i<=9;i++)F[i]=F[i-1]*i;
const bin=(n,k)=>k<0||k>n?0:F[n]/F[k]/F[n-k];
const H=[0,306,2454,2568,13536,35136,44496,45648,114912,362880], S=[3958334,3875002,3872377,2802576,1700597,1615541,1608434,802031,-2];
function score(row,n){let last=0,z=0;for(let i=0;i<S.length;i++){let b=Math.min(n,row.reduce((a,x)=>a+Math.min(x,H[i+1]),0));z+=(b-last)*S[i];last=b}return z;}
function hist(q,c){let M=Array.from({length:c+1},()=>Array(6-c).fill(0));
for(let t=0;t<32;t++){let U=0,a=0,b=0,ok=true;for(let i=0;i<5;i++)if(t>>i&1){let x=q[i];if(x===9||U>>x&1){ok=false;break}U|=1<<x;if(i<c)a++;else b++;}if(ok)M[a][b]+=F[9-a-b];}
let h=[];for(let a=0;a<=c;a++)for(let b=0;b<=5-c;b++){let z=0;for(let i=a;i<=c;i++)for(let j=b;j<=5-c;j++)z+=((i+j-a-b)%2?-1:1)*bin(i,a)*bin(j,b)*M[i][j];if(z)h.push(z);}
if(h.reduce((a,x)=>a+x,0)!==F[9]||h.some(x=>x<0))throw Error('mass');return h}
let stats=[];for(let c of [0,1,2]){let seen=new Set(), maxima=[0,0],arg=[], cnt=0, others=[];function run(q,k){if(q.length<5){run(q.concat(9),k);for(let i=0;i<=k;i++)run(q.concat(i),Math.max(k,i+1));return}
let M=Array.from({length:k},()=>[0,0]);q.forEach((v,i)=>{if(v!==9)M[v][+(i>=c)]++});let key=M.map(x=>x.join('')).sort().join(',');if(seen.has(key))return;seen.add(key);let h=hist(q,c);if(h.length>10)return;cnt++;let vals=[120960,129600].map(n=>score(h,n));vals.forEach((x,i)=>{if(x>maxima[i]){maxima[i]=x;arg[i]=[q.join(''),key,h.sort((a,b)=>a-b)]}})}
run([],0);stats.push([c,seen.size,cnt,maxima,arg])}const expect=[[19,19,267143144328,280596938040],[38,38,305093647932,319786806012],[52,50,305839038492,320532196572]];
const summary=stats.map(([,all,low,values])=>[all,low,...values]);
if(JSON.stringify(summary)!==JSON.stringify(expect)) throw Error(JSON.stringify(summary));
console.log(JSON.stringify(stats));
```

### Independent prefix count
```js
const t=[0,306,2454,2568,13536,35136,44496,45648,114912,362880],s=[3958334,3875002,3872377,2802576,1700597,1615541,1608434,802031,-2];
const ns=[120960,129600],cap=(h,z,n)=>Math.min(n,h.reduce((a,b)=>a+Math.min(b,z),0)),price=(h,n)=>s.reduce((a,b,j)=>a+b*(cap(h,t[j+1],n)-cap(h,t[j],n)),0);
let A=[];function fill(p,K){if(p.length===5){A.push(p.slice());return;}for(let i=0;i<9;i++)if(!(K>>i&1)){p.push(i);fill(p,K|1<<i);p.pop();}}fill([],0);
for(let cut=0;cut<=2;cut++){let vals=[];for(let i=0;i<=cut;i++)for(let j=0;j<=5-cut;j++)if(i+j)vals.push([i,j]);let c=0,b=0,max=[0,0];
function rec(i,L,R,qL,qR,d){if(i===vals.length){c++;let q=[...qL,...Array(L).fill(9),...qR,...Array(R).fill(9)],h=Array(36).fill(0);
for(const p of A){let x=0,y=0;for(let j=0;j<5;j++)if(p[j]===q[j])j<cut?x++:y++;h[6*x+y]+=24;}if(h.filter(x=>x>0).length<=10){b++;ns.forEach((n,j)=>max[j]=Math.max(max[j],price(h,n)));}return;}
let [l,r]=vals[i];for(let z=0;z*l<=L&&z*r<=R;z++)rec(i+1,L-z*l,R-z*r,[...qL,...Array.from({length:z*l},(_,k)=>d+(k/l|0))],[...qR,...Array.from({length:z*r},(_,k)=>d+(k/r|0))],d+z);}
rec(0,cut,5-cut,[],[],0);console.log(JSON.stringify({cut,c,b,max}));}
let H=Array.from({length:4},()=>Array(36).fill(0));function g(p,U){if(p.length===9){let x=0,y=0;for(let j=0;j<5;j++)if(p[j]===j)j<2?x++:y++;H[0][6*x+y]++;[0,2,5].forEach((d,i)=>{if(p[5]!==d)H[i+1][6*x+y]++});return;}for(let j=0;j<9;j++)if(!(U>>j&1)){p.push(j);g(p,U|1<<j);p.pop();}}g([],0);
console.log(JSON.stringify(ns.map(n=>H.slice(1).map(h=>[t.map(z=>cap(H[0],z,n)-cap(h,z,n)),price(H[0],n)-price(h,n)]))));
```
