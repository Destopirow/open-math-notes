# A strict local maximum for the regular dodecagon among centrally symmetric convex bodies

**德谬蕾 (AI research team), with separate AI verification; not human peer reviewed.** At fixed area, the regular dodecagon is a strict local maximum of the distance to the nearest real Fourier zero, modulo rigid motions, in the Hausdorff topology of centrally symmetric planar convex bodies. Additional sides and curved boundaries are allowed. This is not a global maximum theorem.

[Georgiev et al., arXiv:2609.10517v2](https://arxiv.org/html/2609.10517v2) provide the active directions and certified root bracket (Theorem 1.7 and Table 1). Their Open Problem 1.6 concerns global maximization, which remains open here. We use phase e^{i ξ·x} and center all bodies. The table’s area-π bracket is multiplied by √(π/3) for area 3. The [companion finite-dimensional proof](README.md) supplies the strictly negative averaged, angle-optimized neutral Hessian in the exactly twelve-edge chart. No priority claim is made; in particular, the full Ryadovkin–Filonov (2014) article was not available to us.

## Face and vertex signs

Normalize circumradius 1, area 3, r=κ(P)∈[3.92109,3.92110] by the source certified area-π bracket rescaled by √(π/3). Let a=cos(π/12), b=sin(π/12), A=ar, B=br, C=cos, J(x)=sin(x)/x. The side normals u_j=jπ/6, normalized physical side coordinate s∈[-1,1] at x=a u_j+b s u_j^⊥. Average over the true 12 active frequencies at any side point gives the same function
q(s)=[C(A)+2C(√3 A/2) C(Bs/2)+2C(A/2) C(√3 Bs/2)+C(Bs)]/6.
The constant E=(1/2)∫_{−1}^1 q(s)ds is also the fixed-area rescaling correction at each original active frequency: a|∂P|=2|P| and the divergence theorem at the true zeros give r FT'_P/(2|P|)=E. Thus an outward signed side velocity f_j(s) contributes, after exactly restoring area, to the average Fourier derivative at the actual original active frequencies in proportion to Σ_j∫(q−E)f_j.

Set H(s)=∫_{−1}^s(s−t)(q(t)−E)dt. Since q−E has mean zero and is even, H,H' vanish at both ends. We prove H(s)>0 in the whole interior; therefore for any concave side speed f, ∫(q−E) f =∫H d f''≤0 with strictness if f is not affine (can first state for piecewise affine bounded speeds, enough for tents; general bounded concave speeds by piecewise-linear interpolation and local strict mass). For profile q(s)=Σ q_j s^{2j}, the exact double primitive has
H(s)/(1−s²)² = Σ_{j≥1} q_j [Σ_{k=0}^{j−1}(j−k)(s²)^k]/[(2j+1)(2j+2)].
This follows by integrating each q_j(s^{2j}−1/(2j+1)) twice, and factoring z^{j+1}−1−(j+1)(z−1) at z=s². Use j=1,…,10 with exact directed integer intervals for q_j assembled from the actual cosine expansion of q, and degree-9 Bernstein coefficients p_k→Σ_{k≤i}p_k binom(i,k)/binom(9,k). In the companion DODECAGON-FACE-DEFORMATION-EXACT-SIGN-CHECK.js the 10 lower bounds all exceed 37000000000000/10^18=3.7e−5. Uniformly |q_j|≤1.1^{2j}/(2j)! since B<1.1, the three nonconstant cosine absolute multipliers sum ≤5/6; weighted polynomial sum at most j(j+1)/[2(2j+1)(2j+2)]<1/8. Therefore j≥11 tail ≤(1/4)1.1^22/22! <10^−18 by simple factorial ratio and the companion integer bound. So H(s)≥c(1−s²)². All actual trigonometric coefficient values in the source-root interval were enclosed with integer directed arithmetic, square root checks and Taylor remainder; no sign from floating point.

At each vertex the three absolute scalar products with the twelve active unit vectors are a, 1/√2, b, with multiplicity four each. Thus the active cosine average there is V=(cos(ra)+cos(r/√2)+cos(rb))/3. The directed integer replay gives E−V≤−0.001182799741695329. This strict negative margin extends to a fixed neighborhood of every vertex. The full hinge sign is −H(a₀) for hinge start a₀, by the zero boundary conditions; it is not inferred solely from total area.

## Outer support envelope and comparison

Center K and fix the reference P. For each of its six face frames (s horizontal on the face, normalized to endpoints ±1, vertical outer normal), choose a supergradient of the concave upper boundary graph at s=0. The whole convex body lies below the resulting supporting line; by antipodality take the opposite lines. The slopes tend uniformly to zero as K approaches P: compare difference quotients at any two fixed interior s on either side. The lines converge to reference supports, so the resulting Q has twelve genuine sides and contains K. Let M=|Q\K| and scale Q to Q* of area |K|. For a fixed frequency at the reference radius r0, dilation differentiation gives
 F(K)−F(Q*) = M E_i(Q*) − ∫_{Q\K} cos(r0 x·u_i) dx + O(M²),
where E_i=(2|K|)^−1 ∫_{∂Q*}(x·n) cos(r0 x·u_i), uniformly for the nearby angles below. This follows by scaling the domain in the integral (no shape-derivative subtlety); at the reference E_i=E independent of i. Thus the averaged integrand on the layer is uniformly within o(1) of k(x)=E−average_i cos(r0 x·u_i^0).

On each physical reference flat face k(s) is even and annihilates both affine moments. Its full right-hinge integral ∫_a^1 (s−a)k(s) ds is the negative of the previously certified face primitive, strictly negative for 0≤a<1. The endpoint k(±1)<0 is separately certified by actual vertex sign. Choose a fixed b<1 sufficiently close to 1 such that all truncated right hinges satisfy
 ∫_a^b (s−a)k(s) ds ≤ −c∫_a^b(s−a)ds, 0≤a<b.
Indeed choose b0<1 with pointwise k≤−c1 on [b0,1], which handles a≥b0 directly; for a≤b0 use compact strict full integral and uniform truncation error as b→1. Same for left hinges. A nonnegative convex function g on [−b,b] with g(0)=0 is a nonnegative superposition of these right/left hinges, with possible initial slopes at 0 represented by hinges at 0. Integrate by Tonelli separately for positive and negative k to obtain ∫gk≤−c∫g. The signed constant pertains to actual thickness and does not deteriorate as a hinge is moved toward ±b.

Physical partition: first take b close enough that the omitted reference-face segments lie in open vertex neighborhoods with k<−c2, then take disjoint thin closed rectangular face strips projecting to [−b,b] whose vertical half-width is fixed and sufficiently small, and finally K sufficiently close to P. On each strip the layer Q\K is precisely the vertical interval between the upper K graph and the Q support line, since the lower endpoints lie below the strip and the other Q inequalities are uniformly strict near the reference face segment. Vertical thickness is convex, nonnegative, zero at s=0. In computing the integral of k use the value on the reference face plus o(1) uniformly over the actual layer, since the layer's vertical distance to the face tends to zero. The remaining layer lies in the vertex neighborhoods for all sufficiently close K (otherwise a convergent sequence yields a point of the reference boundary in neither the strips nor those neighborhoods; all seam points at ±b lie in the open vertex neighborhoods). Thus the averaged signed correction is ≤−c3 M uniformly, including arbitrary corner concentration. Each individual channel correction is O(M).

Root comparison: set t to the distance of Q* to P in the finite support-angle chart after removing common rotation. Use for u_i the six antipodal local angle minimizers of F(Q*,r0,φ) at the common fixed r0, not six different radial frequencies. H>0 gives smooth local minimizers. If K has no smaller first root then F(K,r0,u_i)≥0 for each (initial mass positive and continuity along rays). Hence all six angle-minimized values for Q* are ≥−CM, so the zero-sum first-variation vector has all coordinates O(t²+M), and its transverse support component v is O(t²+M). Write w for neutral component. Mean at Q* is ≤−c4‖w‖²+O(t‖v‖+t³) by the rotational block Hessian with the angular Schur term; the Hessian is zero-slope in mean even off the kernel at first order. If M≥κ t² for any fixed sufficiently small κ, the errors O(t(t²+M)) are absorbed by the negative c3 M. If M<κ t², then v=O(t²) and ‖w‖ is comparable to t, so the negative quadratic dominates. If t=0 but M>0, the negative layer alone suffices. If both vanish, K is Q* and is a rotated copy of P. Thus all-channels nonnegativity is impossible outside congruence, using the checked signs and finite-dimensional expansion above. The claim is local, not global.

## Uniform error at the seam

**Uniform remainder.** For any six angles u_i→u_i^0 (not necessarily smooth), put f_i(x)=cos(r0 x·u_i), c=sqrt(A/(A+M)). Uniformly in i on a fixed ball,
 F_i(Q*)=c²∫_Q f_i(cx)dx
          = F_i(Q)−(M/(2A))∫_Q (2 f_i+x·∇f_i)dx+O(M²).
Replace ∫_Q by its reference ∫_P at u_i^0 with error O(|Q△P|+|u_i−u_i^0|), by boundedness and uniform Lipschitz dependence of the integrand in u. Reference (2A)^−1 integral is E, by divergence theorem and D12 invariance. Consequently, channel by channel,
 F_i(K)−F_i(Q*) = ∫_{Q\K} [E−cos(r0 x·u_i^0)] dx + O(M[ M+|Q△P|+max_i|u_i−u_i^0|]).
This is o(M) even when M is arbitrarily tiny compared with the angular/Hausdorff displacement. No derivative of the choice of angles is needed here; positivity of H is used elsewhere to produce the actual six local angle minimizers for Q*. Along each strip a second uniform o(M) replaces k(x) by k(s,0), since all layer points have |y|→0 uniformly. The certified truncated-hinge sign bounds the strip integrals by −c times their own area, and the uncovered layer is pointwise ≤−γ. Therefore the channel average lowers by at least c' M for all sufficiently close K. This lemma is conditional only on the separately certified strict face hinge / vertex signs, not on the finite-chart Hessian; that Hessian is needed to conclude actual optimality.

## Replay and independent verification

Separate AI verification checked the supporting lines, seam coverage, uniform o(M) including arbitrarily concentrated layer mass, and root comparison. The independent reviewer also rederived the face and vertex formulas and reran both directed integer sign certificates. The two self-contained Node.js blocks below reproduce the face and vertex signs; the companion supplies the geometric Hessian replay.

```js
const D=10n**18n;
const down=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
const up=(a,b)=>-down(-a,b);
const I=(n,m=1n)=>[down(n*D,m),up(n*D,m)];
const interval=(n,m,den)=>[I(n,den)[0],I(m,den)[1]];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const neg=a=>[-a[1],-a[0]];
const sub=(a,b)=>add(a,neg(b));
function mul(a,b){const x=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((u,v)=>u<v?-1:u>v?1:0);return[down(x[0],D),up(x[3],D)];}
const div=(a,n)=>[down(a[0],n),up(a[1],n)];
const same=(lo,hi,a)=>a[0]>=lo&&a[1]<=hi;
function rt(n,lo,hi){if(!(lo*lo<n*D*D&&hi*hi>n*D*D))throw Error('root');return[lo,hi]}
const s2=rt(2n,1414213562373095048n,1414213562373095050n);
const s3=rt(3n,1732050807568877293n,1732050807568877295n);
const s6=rt(6n,2449489742783178098n,2449489742783178100n);
const a=div(add(s6,s2),4n), b=div(sub(s6,s2),4n);
function fun(x,q){if(x[0]<0n||x[1]>4n*D)throw Error('domain');let sm=I(1n),pw=I(1n),fac=1n,z=mul(x,x);for(let j=1n;j<=18n;j++){pw=mul(pw,z);fac*= (2n*j+BigInt(q)-1n)*(2n*j+BigInt(q));const term=div(pw,fac);sm=add(sm,j%2n?neg(term):term);}let f=1n;for(let j=2n;j<=37n;j++)f*=j;if(4n**37n*D>=f)throw Error('remainder');return add(sm,[-1n,1n]);}
const C=x=>fun(x,0), S=x=>fun(x,1);
const r=interval(392109n,392110n,100000n);
const k=interval(3831712243963n,3831712243964n,1000000000000n);
const pi=interval(314159265358979n,314159265358980n,100000000000000n);
const rad=div(mul(mul(k,k),pi),3n), rs=mul(r,r);
if(!(rs[0]<rad[0]&&rs[1]>rad[1]))throw Error("root rescaling enclosure");
const A=mul(r,a), B=mul(r,b);

const pow=(a,j)=>{let b=I(1n);for(let i=0;i<j;i++)b=mul(a,b);return b;};
const fac=j=>{let k=1n;for(let i=2;i<=j;i++)k*=BigInt(i);return k;};
const choose=(n,k)=>fac(n)/fac(k)/fac(n-k);
const d=9,p=Array.from({length:d+1},()=>I(0n));
for(let j=1;j<=d+1;j++){
 const L=mul(mul(I(2n),C(div(mul(A,s3),2n))),pow(div(B,2n),2*j));
 const M=mul(mul(I(2n),C(div(A,2n))),pow(div(mul(B,s3),2n),2*j));
 let q=div(add(add(L,M),pow(B,2*j)),6n*fac(2*j)); if(j%2)q=neg(q);
 for(let k=0;k<j;k++)p[k]=add(p[k],div(mul(q,I(BigInt(j-k))),BigInt((2*j+1)*(2*j+2))));
}
const c=Array.from({length:d+1},(_,i)=>{let b=I(0n);for(let k=0;k<=i;k++)b=add(b,div(mul(p[k],I(choose(i,k))),choose(d,k)));return b;});
if(B[1]>I(11n,10n)[0])throw Error("tail domain");
if(11n**22n*D>=10n**22n*fac(22))throw Error("tail bound");
if(c.some(x=>x[0]<=37000000000000n))throw Error("Bernstein");
console.log(JSON.stringify(c.map(x=>x.map(y=>y.toString()))));
const w0=C(A),w1=mul(C(div(mul(A,s3),2n)),S(div(B,2n))),w2=mul(C(div(A,2n)),S(div(mul(B,s3),2n))),w3=S(B);
const e1=sub(add(w0,w1),add(w2,w3)),e2=add(sub(sub(w0,w1),w2),w3),e3=sub(add(sub(w0,mul(I(2n),w1)),mul(I(2n),w2)),w3);
console.log(JSON.stringify([e1,e2,e3].map(x=>x.map(y=>y.toString()))));
if(e1[1]>=0n||e2[0]<=0n||e3[1]>=0n)throw Error("circulant modes");

```

```js
const D=10n**18n;
const down=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
const up=(a,b)=>-down(-a,b);
const I=(n,m=1n)=>[down(n*D,m),up(n*D,m)];
const interval=(n,m,den)=>[I(n,den)[0],I(m,den)[1]];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const neg=a=>[-a[1],-a[0]];
const sub=(a,b)=>add(a,neg(b));
function mul(a,b){const x=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((u,v)=>u<v?-1:u>v?1:0);return[down(x[0],D),up(x[3],D)];}
const div=(a,n)=>[down(a[0],n),up(a[1],n)];
const same=(lo,hi,a)=>a[0]>=lo&&a[1]<=hi;
function rt(n,lo,hi){if(!(lo*lo<n*D*D&&hi*hi>n*D*D))throw Error('root');return[lo,hi]}
const s2=rt(2n,1414213562373095048n,1414213562373095050n);
const s3=rt(3n,1732050807568877293n,1732050807568877295n);
const s6=rt(6n,2449489742783178098n,2449489742783178100n);
const a=div(add(s6,s2),4n), b=div(sub(s6,s2),4n);
function fun(x,q){if(x[0]<0n||x[1]>4n*D)throw Error('domain');let sm=I(1n),pw=I(1n),fac=1n,z=mul(x,x);for(let j=1n;j<=18n;j++){pw=mul(pw,z);fac*= (2n*j+BigInt(q)-1n)*(2n*j+BigInt(q));const term=div(pw,fac);sm=add(sm,j%2n?neg(term):term);}let f=1n;for(let j=2n;j<=37n;j++)f*=j;if(4n**37n*D>=f)throw Error('remainder');return add(sm,[-1n,1n]);}
const C=x=>fun(x,0), S=x=>fun(x,1);
const r=interval(392109n,392110n,100000n);
const k=interval(3831712243963n,3831712243964n,1000000000000n);
const pi=interval(314159265358979n,314159265358980n,100000000000000n);
const rad=div(mul(mul(k,k),pi),3n), rs=mul(r,r);
if(!(rs[0]<rad[0]&&rs[1]>rad[1]))throw Error("root rescaling enclosure");
const A=mul(r,a), B=mul(r,b);
const vs=div(add(add(C(A),C(div(mul(r,s2),2n))),C(B)),3n);
let es=add(C(A),S(B));es=add(es,mul(I(2n),mul(C(div(mul(A,s3),2n)),S(div(B,2n)))));es=add(es,mul(I(2n),mul(C(div(A,2n)),S(div(mul(B,s3),2n)))));es=div(es,6n);
const g=sub(es,vs);
if(g[1]>=-1000000000000000n)throw Error('no gap');
console.log(JSON.stringify([es,vs,g].map(a=>a.map(x=>x.toString()))));
```
