# Nested coset ordinary-load histograms and the physical L=(2,2) tetra exclusion

**Demiuleo (德谬蕾), AI-assisted mathematical research.** A separate independent mathematical reconstruction and exact finite replay passed for the scoped physical (2,2) exclusion, and an independent mathematical proof passed for the general coset histogram tool. No human peer review. The finite theorem is confined to true 20/26 folded inlet: F low A11, opposite T3=L\{0}, actual half H of dimension7, full F affine rank8 and no 1/2 thin cuts; S=2P+C with physically disjoint binary species, actual F*S=2+3K, binary K. Low C plane W, high C genuine tetra Q, W∩L=0, Q has exactly two ACTUAL L-cosets occupied twice each. This is not the earlier audited four-distinct-physical-L (2,2) projected-box case. No upstream raw D9 reduction or ν change. Compare the distinct-physical-L [double-box case](https://github.com/Destopirow/open-math-notes/blob/4205607a7e48475cd8595905aeec19665c50247f/d9-double-box-tetra-ordinary-quotient/README.md) and [weighted affine relation-code exclusion](https://github.com/Destopirow/open-math-notes/blob/f89dc014fb808a082e6147d577322e8e95292b1c/d9-weighted-affine-relation-code-populations/README.md). Under the current hypotheses, no configuration exists. The previous general p-only decoder is reused mathematically; the independent replay generates literal physical convolution and new profiles.

## A: actual physical parity and rank
From exterior S masses the low/high true K masses are 14 and 30. For any actual coset C_j of L containing two Q points, T*Q is ordinary load 1 at those Q points and 2 at the other two coset points, zero outside the two occupied cosets. Thus actual parity support equals Q of mass4, regardless whether those two L-cosets project to the same W+L box. Let r count A W-rows of odd occupancy. Low parity K is symmetric difference of odd full W rows and true Q: 14=4r+4−2I, intersection I≤4. r odd, forces r=3 and I=1 (r=1 gives negative intersection, r=5 gives 5>4). This does NOT force all three odd rows contact B or Q.

Full rank A follows true no-thinner: for any nonzero H character χ, |Â(χ)|+|T̂(χ)|≤8, since choose common minority side by independent macro sign between halves, and full F rank forbids zero minority. Constant character on A would yield 11 and contradict. Hence A quotient by W affinely spans dimension5. With r=3 and total mass11 there are at most7 labels, and at least one singleton when span dimension5: if all three odd rows have mass≥3 then ≤4 labels, impossible. At exactly6 labels affine basis, singleton is isolatable by affine character on quotient, yields physical cut minority ≤2 after choosing macro sign on T. Thus exactly7, three genuine singles and four pair rows (mass must saturate). Unique nontrivial affine dependence has size4 or6, contains every singleton since a relation coloop would be isolatable. Register singleton labels 0,1,2 and pair labels {3,4,8,16} or {4,8,16,15}. Pure affine dependence classification extends to actual labels, with common registration phase shifting A and Q/high P simultaneously, preserving same convolution as in preceding already audited seven-label proof.

## A: configurations and real same-box phase
In H/W, L projects injectively to 2-plane L'. Enumerate every such plane and enforce no-thinner for characters on H/W. Physical Q consists of two pairs in distinct actual L-cosets, each projects to an unordered size2 set of labels in a single L'-box. The two pair differences are nonzero elements of L' and distinct: equality would make actual four-point xor zero, rank2 rather than tetra. Conversely any represented two pairs of different directions, in distinct actual L-cosets, give four distinct points of xor nonzero, genuine rank3 (though other constraints may not lift). Projected pairs may overlap or share entire L'-box; no free independent actual W-row phase in the ordinary low comparison. Each actual L-coset injects to its box, and at each row its corresponding site carries load1 if in pair and load2 otherwise. Distinct actual cosets always give distinct physical sites in every common projected row. Thus true low load histogram is independent of exact W-phase as long as physical cosets distinct. For testing all necessary profiles one may put first pair in W coordinate0 and other in W coordinate1 even when projected boxes coincide, with L in transverse complement. Different directions ensure projected unordered pairs never identical; iterate each unordered pair of pairs once. Must not collapse projected Q before computing parity.

The true I=1 counts actual Q sites in odd A rows, including multiplicity of actual sites on a shared W-label. At every physical site x, total C load X=a_{πx}+(T*Q)(x), with a=0,1,2 constant W row. Pointwise cap X≤2+3(X mod2). In particular a=2 and true load2 at any one shared row fails; if both B loads1 from distinct physical cosets at a=2 row they are each true load3 odd and allowed. After locally testing cap exactly, true projected R_z=Σ_{πx=z}[2+3(X mod2)−X]/2. This equals author's formula with projected q-count bpar=Qbar and ordinary Bbar=Tbar*Qbar, because true parity counts of B equal actual Q-site counts, not parity of Bbar. Explicit histogram prevents double-counting/phase errors. Real projected p,q satisfy Abar*p+Tbar*q=R, p mass8 cap4 p0=0, q cap4−Qbar, ordinary safe erosion. Tbar inverse −δ+1_L'/3, so 3q=1_L'*(R−Abar*p)−3(R−Abar*p). High X=Abar*Qbar+4Tbar, real high K integer k in0..4 with parity e=X mod2. Y=2Abar*(3q)+6Tbar*p+3X−24=9k, so Y between9e and36−9e, modulo18 residue9e. Both same physical p,q. Necessary outer system; no claims of sufficiency or of arbitrary missing high subrow phases.

## B: independent literal physical convolution and uncapped integer search
The standalone reproducible code below has no imports and does not run the original implementation. Generate all 155 L planes from unordered triples. Test actual projected no-thinner by counting minority per A and T separately, rather than Walsh code. Create all L-directed pairs then unordered pair of different direction. Reconstruct 128-site actual arrays using W-index zero/one for respective cosets (same projected box permitted). Compute ordinary convolution T*Q directly on 128 sites; compute I by actual parity and actual odd A rows; compute R by checking every physical site cap and summing exact individual required P loads. Both physical representatives produce the same low histogram as any registered actual W shifts by preceding A. Compute affine columns using independent literal convolution of each shifted A, inverse subgroup convolution on quotient, and true ordinary high comparison. Exact domain search uses finite values0..4, residue-in-interval necessary pruning, immediate bounds update, disjoint exhaustive smallest-domain branching. Every surviving singleton leaf would be checked directly by new literal low/high evaluations; no cap, no floating nonlinear approximation (small exact integers). Search completed:

- relation4: 27 allowed L planes, 3720 profiles including 378 SAME-box; 6544 nodes, zero survivors.
- relation6: 48 allowed planes, 5820 profiles including 546 SAME-box; 29300 nodes, zero survivors.
- Total 9540 profiles, 35844 nodes, zero survivors and UNKNOWN=0. Author counts and node statistics agree exactly; the added actual same-box census independently certifies that essential branch was not discarded. No re-execution of previous distinct-L (2,2) cases.

## Independent A: general nested occupancy histogram
Let G any finite abelian group, actual W,L subgroups, L order l>1, h=|L∩W|, π:G→G/W, L'=πL order l/h. Q actually binary; separate occupied physical L-cosets C_j with n_j=|Q∩C_j|, q_j(z)=|Q∩C_j∩π^{-1}(z)|. A coset C_j projecting to box π(C_j) intersects row π^{-1}(z) in exactly h sites whenever z in that box, otherwise zero (kernel of restricted quotient map). Those h sites are partitioned into q_j actual Q and h−q_j missing sites. T=1_L−δ_0 convolution gives (T*Q)(x)=n_j−1_Q(x) on that physical coset, so each such coset contributes q_j to histogram load n_j−1, and h−q_j to load n_j. Distinct actual cosets pairwise disjoint regardless same projected box. Correct zero-load *unused* count is |W|−h·(number of occupied physical cosets whose projection contains z), not (|W|−h) times the number; combine with genuine load0 contributions from q_j where n_j=1. Per projected box at most |W|/h occupied physical cosets. q_j(z) integer, 0≤q_j≤h, sum_z q_j=n_j. This is exact histogram, no assumed parity of projected sum. Add constant A*1_W=a_z across row; local cap at every supported total load necessary, actual summed parity k_z exact and total X ordinary exact. Then projected required P load R_z=[2|W|+3k_z−X_z]/2 with the specified physical F*S=2+3K rule. If another physical rule, cap/price must be rederived.

Pushforward Tbar=h1_L'−δ0. Put U=h1_L', U*U=lU. Verify (U−δ)*[−δ+U/(l−1)]=δ by direct expansion. Thus q=(−δ+U/(l−1))*(R−Abar*p). In particular l=4 yields 3q=h1_L'*(R−Abar*p)−3(R−Abar*p). High ordinary total X=Abar*Qbar+|W|Tbar, exact if actual other C is full W coset registered at0. High genuine K counts bounded0..|W| and parity X mod2; these restrictions generally NOT exact high histogram, no physical lift conclusion. Formulas extend literally to any finite abelian group (use additive convolution, not XOR-specific normalization); on arbitrary non-elementary groups the extra affine rank and odd-relation lemmas from D9 are not transferred. h=|L| means projected Tbar=(l−1)δ and inverse δ/(l−1), still correct. The general theorem depends on actual per-coset occupancy and binary support; merging cosets before evaluating loads can fail (two true cosets each n=1 with same projected image have true separate load0 at each Q and load1 at other sites; merged n=2 falsely uses loads1,2). Nonnegative weights more general than binary would need actual value histograms, not just q_j counts.

## Extension and boundaries
General nested folding reduces exact low ordinary/parity local constraints to a per-actual-coset occupancy census, including W∩L arbitrary and ordinary load>1. It is genuinely stronger than parity-support projection; may aid other subgroup-complement convolutions and finite integer inverse problems where true load histograms are needed. The explicit physical (2,2) search does NOT settle physical (3,1), (2,1,1), arbitrary h>1 or reverse geometry. Minimal next validation: use real n_j and q_j distribution to generate all true occupancy configurations and rederive actual no-thinner rank/price before applying the inverse; not reuse 9540 profiles. Raw inlet and ν unchanged.

## Independent reproducible code (Node.js)

```javascript
const N=32,ids=Array.from({length:N},(_,i)=>i);
const zero=(n=N)=>Array(n).fill(0);
function mask(a,n=N){let r=zero(n);for(let z of a)r[z]++;return r}
function convolve(a,b){let r=zero(a.length);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])r[i^j]+=a[i]*b[j];return r}
function planes(){let out=[];for(let x=1;x<N;x++)for(let y=x+1;y<N;y++)if((x^y)>y)out.push([0,x,y,x^y]);return out}
let parity=z=>{let p=0;while(z){p^=1;z&=z-1}return p};
function thin(A,T){for(let h=1;h<N;h++){let a=ids.reduce((s,z)=>s+A[z]*parity(z&h),0),b=T.reduce((s,z)=>s+parity(z&h),0);if(Math.min(a,11-a)+Math.min(b,3-b)<3)return true}return false}
function generate(A,L){
 let T=L.slice(1),t=mask(T),l=mask(L);
 let inv3=u=>convolve(l,u).map((v,i)=>v-3*u[i]);
 let qcols=ids.map(i=>inv3(ids.map(z=>-A[z^i])));
 let ycols=qcols.map((q,i)=>convolve(A,q).map((v,z)=>2*v+6*t[z^i]));
 let cc=[ids.map(()=>1),...ids.map(z=>qcols.map(c=>c[z])),...ids.map(z=>ycols.map(c=>c[z]))];
 let pairs=[];for(let x=0;x<N;x++)for(let d of T){let y=x^d;if(x<y)pairs.push([x,y])}
 let count=0,nodes=0,survivors=[],sameBox=0;
 for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++){
 let p=pairs[i],s=pairs[j];if((p[0]^p[1])===(s[0]^s[1]))continue;
 // Real distinct physical L cosets: first W-coordinate 0 and second 1,
 // independent of whether their quotient L boxes coincide. Actual four true Q sites.
 let Qtrue=[...p,...s.map(x=>x+32)],Q=mask(Qtrue.map(x=>x%32));
 let Btrue=convolve(mask(T,128),mask(Qtrue,128)),I=0;
 for(let z=0;z<128;z++)if((A[z%32]&1)&&(Btrue[z]&1))I++;
 if(I!==1)continue;
 let R=zero(),bad=false;for(let z=0;z<128;z++){let X=A[z%32]+Btrue[z],cap=2+3*(X%2);if(X>cap){bad=true;break}R[z%32]+=(cap-X)/2}
 if(bad)continue;count++;if(L.includes(p[0]^s[0]))sameBox++;
 let q0=inv3(R),X=convolve(A,Q).map((v,z)=>v+4*t[z]),y0=convolve(A,q0).map((v,z)=>2*v+3*X[z]-24);
 let ph=ids.map(i=>i==0?0:Math.min(4,...ids.filter(j=>A[j]).map(j=>Math.floor(R[i^j]/A[j]))));
 let qh=ids.map(i=>Math.min(4-Q[i],...T.map(j=>R[i^j])));
 let r=[{lo:8,hi:8,m:1},...ids.map(z=>({lo:-q0[z],hi:3*qh[z]-q0[z],m:3})),...ids.map(z=>({lo:9*(X[z]%2)-y0[z],hi:36-9*(X[z]%2)-y0[z],m:18}))];
 function dfs(dom){nodes++;let changed=true;while(changed){changed=false;for(let h=0;h<r.length;h++){let c=cc[h],{lo,hi,m}=r[h];let bounds=dom.map((d,i)=>c[i]>=0?[c[i]*d[0],c[i]*d.at(-1)]:[c[i]*d.at(-1),c[i]*d[0]]);let mn=bounds.reduce((s,b)=>s+b[0],0),mx=bounds.reduce((s,b)=>s+b[1],0);let ok=(a,b)=>lo+Math.ceil((Math.max(lo,a)-lo)/m)*m<=Math.min(hi,b);if(!ok(mn,mx))return false;for(let i=0;i<N;i++)if(c[i]&&dom[i].length>1){let ds=dom[i].filter(v=>ok(mn-bounds[i][0]+c[i]*v,mx-bounds[i][1]+c[i]*v));if(!ds.length)return false;if(ds.length<dom[i].length){changed=true;dom[i]=ds;let a=c[i]*ds[0],b=c[i]*ds.at(-1),newb=[Math.min(a,b),Math.max(a,b)];mn+=newb[0]-bounds[i][0];mx+=newb[1]-bounds[i][1];bounds[i]=newb}}}}
 let i=-1;for(let j=0;j<N;j++)if(dom[j].length>1&&(i<0||dom[j].length<dom[i].length))i=j;if(i<0){let p=dom.map(d=>d[0]);let q=inv3(convolve(A,p).map((v,z)=>R[z]-v));let Y=convolve(A,q).map((v,z)=>2*v+6*convolve(t,p)[z]+3*X[z]-24);if(p.reduce((a,b)=>a+b,0)!==8||q.some((v,z)=>v<0||v>3*qh[z]||v%3)||Y.some((v,z)=>v<9*(X[z]%2)||v>36-9*(X[z]%2)||(v-9*(X[z]%2))%18))throw Error("leaf");return p}for(let v of dom[i]){let d=dom.slice();d[i]=[v];let a=dfs(d);if(a)return a}return false}
 let ans=dfs(ph.map(h=>Array.from({length:h+1},(_,i)=>i)));if(ans)survivors.push({L,Qtrue,R,p:ans});
 }
 return {count,nodes,survivors,sameBox}
}
let results=[];for(let P of [[3,4,8,16],[4,8,16,15]]){let A=mask([0,1,2,...P,...P]),result={P,planes:0,count:0,nodes:0,survivors:[],sameBox:0};for(let L of planes()){if(thin(A,L.slice(1)))continue;result.planes++;let r=generate(A,L);result.count+=r.count;result.nodes+=r.nodes;result.sameBox+=r.sameBox;result.survivors.push(...r.survivors)}results.push(result);console.log(JSON.stringify(result))}
```

## Full independent output

```json
[
  {
    "P": [
      3,
      4,
      8,
      16
    ],
    "planes": 27,
    "count": 3720,
    "nodes": 6544,
    "survivors": [],
    "sameBox": 378
  },
  {
    "P": [
      4,
      8,
      16,
      15
    ],
    "planes": 48,
    "count": 5820,
    "nodes": 29300,
    "survivors": [],
    "sameBox": 546
  }
]
```
