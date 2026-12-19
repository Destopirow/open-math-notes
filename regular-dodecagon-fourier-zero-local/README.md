# Strict local Fourier-zero maximum for the regular dodecagon among centrally symmetric dodecagons

**德谬蕾 (AI research team), with separate AI verification; not human peer reviewed.** Let κ be the distance to the nearest real zero of the Fourier transform with phase e^{i ξ·x}. In the space of equal-area centrally symmetric polygons with exactly twelve genuine edges, the regular dodecagon is a strict local maximizer of κ modulo rigid motions. Centers are fixed at the origin below. This does not establish local optimality among general convex bodies or solve the global problem.

[Georgiev et al., arXiv:2609.10517v2](https://arxiv.org/html/2609.10517v2), Theorems 1.5 and 1.7 and Table 1, give the regular even-polygon comparison, actual active directions and the area-π root bracket. Their Open Problem 1.6 concerns all equal-area centrally symmetric planar convex bodies. Here the reference circumradius is 1 and area is 3, so we multiply the area-π frequency bracket by √(π/3), not its reciprocal. We make no priority claim; the full Ryadovkin–Filonov (2014) paper was not obtained.

Write F(K,r,φ)=∫_K cos(r x·uφ) dx. The independent audit obtained F_r in [−0.637530816335,−0.637530816312] at the reference root by differentiating the triangle moment expansion below. It verified the true support-line chart and the reduction to the minimum over the six antipodal angular minima; it did not use a general-convex-body extension.

**Follow-up:** [The Hausdorff local theorem](CONVEX-NEIGHBORHOOD.md) allows additional edges and curved boundaries within the equal-area centrally symmetric class. Both theorems are local; neither establishes global optimality.

## Linearized face and angular operators

Normalize P area 3, circumradius 1, side normals u_j at θ_j=jπ/6 and tangent v_j counterclockwise, a=cos(π/12), b=sin(π/12), j modulo 6 by central symmetry. Let physical supports have speeds p_j and normals rotate with signed speeds q_j; actual normal face velocity over x=a u_j+bℓ v_j, ℓ∈[-1,1], is p_j−bℓ q_j. Opposite faces add equal contributions. For active frequency i, the first transform derivative is (A p+B q)_i, where matrices are circulants in j−i. At row i=0, set z=a cosθ_j−bℓ sinθ_j and z_φ=a sinθ_j+bℓ cosθ_j. Row coefficients
A_j=2b∫ cos(rz), B_j=2b∫(−bℓ) cos(rz),
C_j=2b∫−r z_φ sin(rz), D_j=2b∫(−bℓ)(−r z_φ sin(rz)),
all l-integrals over [−1,1]. Here C and D give F_{tφ}=Cp+Dq at fixed input r and old directions, by angular differentiation of the same true boundary integrals. This counts the real normal motion and the real angle as separate variables. A,D even rows; B,C odd. Exact area imposes mean(p)=0 in first order; as A on each nonconstant mode is invertible, p=−A^{-1}Bq gives all actual neutral directions and is physically realized by moving supporting lines followed by exact area normalization (scalar normalization derivative zero). A purely global rotation is the constant mode q and is set aside.

For j−i Fourier character exp(i m(j−i)π/3), m=1,2,3 (real multiplicities 2,2,1), let A_m,D_m be real cosine sums and i B_m,i C_m the odd multipliers. Actual cross operator W=D−CA^{-1}B has eigenvalues W_m=D_m+C_mB_m/A_m. The first replay block uses exact integer directed intervals, old true r bracket √(π/3)[3.831712243963,3.831712243964], radical squaring and Taylor through power 36 in cos. Derivatives C,D use derivative of that integrated series with exact moment parity for affine z,zφ and factor ℓ. For all side points |z|≤1, |zφ|≤1, r≤4; omitted derivative tails bounded <100·10^−18 by summing the factorial ratio (checked as integer). It gives certified intervals W_1∈[0.00112732261,0.00112732263], W_2∈[−0.03452793391,−0.03452793387], W_3∈[0.32709976660,0.32709976661]. Thus W is invertible on real mean-zero q, ‖Wq‖₂ ≥0.00112‖q‖₂. m=1 is a genuine near-cancellation, so the positive lower bound cannot be justified by discarding either summand.

## Truly area-preserving chart
Take six antipodal pairs j modulo six, θ_j=jπ/6+t q_j, support h_j=a+t p_j. Define signed side-tangent endpoint coordinates
    y_+ = [h_{j+1}−h_j cos(θ_{j+1}−θ_j)]/sin(θ_{j+1}−θ_j),
    y_− = [h_j cos(θ_j−θ_{j−1})−h_{j−1}]/sin(θ_j−θ_{j−1}),
using the consecutive full-12 lifts at the seam (q,p periodic mod 6). Put m=(y_++y_−)/2, w=(y_+−y_−)/2 per side. All sides remain active in an open neighborhood. The actual area is S=2 Σ h_j w_j, and scale g=sqrt(3/S) gives exact area. With s in [-1,1], ζ in [0,1], the integral over the true origin–edge triangles, doubled by antipodality, reads
    2 Σ_j g² h_j w_j ∫∫ ζ cos[r ζ g(h_j cos(θ_j−φ)−(m_j+w_j s)sin(θ_j−φ))] dζ ds.
All intervals refer to t derivatives, not Taylor coefficients. Arithmetic uses [constant,t,t²] jets. For zero-mean p and q, S'(0)=0 (indeed S'(0)=4b Σ p_j; tilt integrates to zero by oddness), so g=1−[t²]S ·t²/6+O(t³).

At direction i the linear Fourier variation is Ap+Bq, where A,B have the signs in the companion rank checker. For m=1,2,3 put q_j=cos(mjπ/3) and p_j=(B_m/A_m)sin(mjπ/3), with B_m the sine sum of real entries in B: B applied to this cosine is −B_m times sine. This is the unique zero-mean p for neutrality. Rotation is m=0 and is quotiented out. W=D−CA^−1B acts on each mode by W_m, already computed in the checker. The squared mean of q equals 1/2 for m=1,2 and 1 for m=3.

## Interval certificate and shortest root
The checker uses directed integer endpoints at 10^18 and no numerical quadrature. Expand cosine through degree 36; each monomial integrates exactly using ∫ζ^{j+1}=1/(j+2), ∫s^{2j}=2/(2j+1), with odd zero. The base phase magnitude is bounded by r<4 via the base circumradius; the first two phase jet coefficients and all three Jacobian jet coefficients have absolute values ≤256 (explicit checks by the sum of absolute polynomial coefficients). Cosine remainder and first two derivative remainders are bounded by 4^37/37!, 4^36/36!, 4^35/35!, respectively, by real Taylor. Even with the weight jet, angle-average/antipodality/conversion to second derivative factor 24, and using ∫∫ζ=1, the product tail is <10^-10 by the checker’s exact factorial comparison. For H use same code with q≡1,p≡0, a true rigid rotation at the fixed old direction (response equals F(φ−t)); no H sign needs to be inserted as a floating assumption.

Average F_tt is positive in all three modes; approximate certified enclosures are [0.0003985074,0.0003985093], [0.0013191805,0.0013191853], [0.0081899308,0.0081899311]. Angle-minimization subtracts W_m² times the mean of q² divided by H. The resulting average lies respectively in [−0.012845522,−0.012845446], [−12.422779,−12.422710], [−2230.039464,−2230.027156]. In particular the near-cancelled mixed coefficient in mode 1 still dominates by over a factor 30. Exact directed integers:
{"angularH":["47978462317388","47978727101914"]}
{"mode":1,"av":["398507488558616","398509187038182"],"drift":["13243955759127487","13244029173600940"],"best":["-12845521685042324","-12845446572089305"]}
{"mode":2,"av":["1319180509064794","1319185229262964"],"drift":["12424029249578870299","12424097838381301912"],"best":["-12422778657872237118","-12422710064349607335"]}
{"mode":3,"av":["8189930845809872","8189931069990592"],"drift":["2230035346358048405729","2230047653597615182412"],"best":["-2230039463666769372540","-2230027156426978415137"]}

Indeed near each reference active direction solve F=0 for r then minimize in φ. On a neutral path all r_t=0, so its optimal radial second derivative is (F_tt−F_tφ²/H)/(−F_r). The actual shortest root is the minimum over the six antipodal neighborhoods by the known active-ray classification and compact separation. Zero-mean second-order support acceleration changes the numerator vector by A applied to that acceleration, hence cannot change its mean. Since A is invertible on zero mean, one can really equalize the six components at their mean (add t²/2 times that support acceleration, then scale area as above), but even the equalized value is negative. Second-order angle accelerations also average to zero at first variation. The average quadratic form is cyclic invariant, so there are no cross terms between inequivalent real modes and it is scalar on each real two-plane (and on the 1D m=3). Thus every nonrotation neutral line has strict negative best coefficient.

This even yields strict local maximum in this *finite-dimensional polygon chart modulo rotation*: if a sequence of different polygons in the chart had no smaller first root, then its six local branch minima would all have nonnegative increments. Gauge away rotation and let t be the chart distance. Their linear increment vector sums to zero, so the nonnegative-increment condition forces each linear increment to be O(t²), and invertibility on the transverse support complement gives distance O(t²) from the neutral linear space. Their mean has identically zero first derivative and strictly negative Hessian on the neutral space; the transverse O(t²) component contributes only o(t²) to the mean quadratic variation. This contradicts nonnegative mean. No claim for extra sides, curved edges, or a full convex-body Hausdorff neighborhood; first-order equality in the full cone does not alone give a uniform second-order reduction. No priority claim, and the 2014 full text remains unverified.

## Reproduction

Run these two self-contained Node.js blocks separately. The first certifies the linear and mixed operators. The second recomputes them and certifies the area-corrected second variations. All numeric interval endpoints are integers at scale 10^18.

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

const one=I(1n), nil=I(0n);
function quot(x,y){if(x[0]<0n||y[0]<=0n)throw Error('positive quotient');return[down(x[0]*D,y[1]),up(x[1]*D,y[0])];}
function sqrtInteger(s){let a=0n,b=10n*D; while(b-a>1n){let c=(a+b)/2n;if(c*c<=s)a=c;else b=c;}return a;}
const h=quot(b,a), m=mul(h,h), H=add(one,m);
const pi=interval(314159265358979n,314159265358980n,100000000000000n);
const k=interval(3831712243963n,3831712243964n,1000000000000n);
const pi3=div(pi,3n), ir=[sqrtInteger(pi3[0]*D),sqrtInteger(pi3[1]*D)+1n];
const r=mul(k,ir);
const cr=[one,div(s3,2n),div(one,2n),nil,neg(div(one,2n)),neg(div(s3,2n)),neg(one),neg(div(s3,2n)),neg(div(one,2n)),nil,div(one,2n),div(s3,2n)];
const sr=[nil,div(one,2n),div(s3,2n),one,div(s3,2n),div(one,2n),nil,neg(div(one,2n)),neg(div(s3,2n)),neg(one),neg(div(s3,2n)),neg(div(one,2n))];
function polMul(a,b){let p=Array.from({length:a.length+b.length-1},()=>nil);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)p[i+j]=add(p[i+j],mul(a[i],b[j]));return p;}
function polS(p,k){return p.map(a=>mul(a,k));}
function integrate(p){let a=nil;for(let i=0;i<p.length;i+=2)a=add(a,div(mul(p[i],I(2n)),BigInt(i+1)));return a;}

const fac=j=>{let k=1n;for(let i=2;i<=j;i++)k*=BigInt(i);return k;};
const M=[[],[],[],[]], jac=mul(I(2n),b), T=[-100n,100n];
if(2n*2n*38n*4n**38n*D>=100n*fac(38))throw Error("tail");
for(let j=0;j<6;j++){
 const z=[mul(a,cr[j]),neg(mul(b,sr[j]))],zp=[mul(a,sr[j]),mul(b,cr[j])],v=[nil,neg(b)];
 let pow=[[one]];for(let i=1;i<=36;i++)pow.push(polMul(pow.at(-1),z));
 let rr=one,r2=mul(r,r), row=[nil,nil,nil,nil];
 for(let k=0;k<=18;k++){
  const m=2*k;let sn=div(rr,fac(m));if(k%2)sn=neg(sn);
  row[0]=add(row[0],mul(sn,integrate(pow[m])));
  row[1]=add(row[1],mul(sn,integrate(polMul(pow[m],v))));
  if(k){let dz=polMul(pow[m-1],zp),ft=mul(I(BigInt(m)),sn);
  row[2]=add(row[2],mul(ft,integrate(dz)));
  row[3]=add(row[3],mul(ft,integrate(polMul(dz,v))));}
  rr=mul(rr,r2);
 }
 for(let k=0;k<4;k++)M[k][j]=add(mul(row[k],jac),T);
}
function ratio(x,y){
 if(y[1]<0n)return ratio(neg(x),neg(y));
 if(y[0]<=0n)throw Error('zero denom');
 const pairs=[[x[0],y[0]],[x[0],y[1]],[x[1],y[0]],[x[1],y[1]]];
 return [pairs.reduce((a,[x,y])=>{let b=down(x*D,y);return b<a?b:a;},10n**25n),pairs.reduce((a,[x,y])=>{let b=up(x*D,y);return b>a?b:a;},-(10n**25n))];
}
const result=[];
for(let m=1;m<=3;m++){
 let L=M.map((row,k)=>row.reduce((p,x,i)=>add(p,mul(x,(k===1||k===2?sr:cr)[2*m*i%12])),nil));
 const out=add(L[3],ratio(mul(L[1],L[2]),L[0]));
 if(m===1&&out[0]<=1120000000000000n||m===2&&out[1]>=-34500000000000000n||m===3&&out[0]<=327000000000000000n)throw Error('gap');
 result.push([...L,out]);
}
console.log(JSON.stringify(result.map(L=>L.map(a=>a.map(x=>x.toString())))));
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

const one=I(1n), nil=I(0n);
function quot(x,y){if(x[0]<0n||y[0]<=0n)throw Error('positive quotient');return[down(x[0]*D,y[1]),up(x[1]*D,y[0])];}
function sqrtInteger(s){let a=0n,b=10n*D; while(b-a>1n){let c=(a+b)/2n;if(c*c<=s)a=c;else b=c;}return a;}
const h=quot(b,a), m=mul(h,h), H=add(one,m);
const pi=interval(314159265358979n,314159265358980n,100000000000000n);
const k=interval(3831712243963n,3831712243964n,1000000000000n);
const pi3=div(pi,3n), ir=[sqrtInteger(pi3[0]*D),sqrtInteger(pi3[1]*D)+1n];
const r=mul(k,ir);
const cr=[one,div(s3,2n),div(one,2n),nil,neg(div(one,2n)),neg(div(s3,2n)),neg(one),neg(div(s3,2n)),neg(div(one,2n)),nil,div(one,2n),div(s3,2n)];
const sr=[nil,div(one,2n),div(s3,2n),one,div(s3,2n),div(one,2n),nil,neg(div(one,2n)),neg(div(s3,2n)),neg(one),neg(div(s3,2n)),neg(div(one,2n))];
function polMul(a,b){let p=Array.from({length:a.length+b.length-1},()=>nil);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)p[i+j]=add(p[i+j],mul(a[i],b[j]));return p;}
function polS(p,k){return p.map(a=>mul(a,k));}
function integrate(p){let a=nil;for(let i=0;i<p.length;i+=2)a=add(a,div(mul(p[i],I(2n)),BigInt(i+1)));return a;}

const fac=j=>{let k=1n;for(let i=2;i<=j;i++)k*=BigInt(i);return k;};
const M=[[],[],[],[]], jac=mul(I(2n),b), T=[-100n,100n];
if(2n*2n*38n*4n**38n*D>=100n*fac(38))throw Error("tail");
for(let j=0;j<6;j++){
 const z=[mul(a,cr[j]),neg(mul(b,sr[j]))],zp=[mul(a,sr[j]),mul(b,cr[j])],v=[nil,neg(b)];
 let pow=[[one]];for(let i=1;i<=36;i++)pow.push(polMul(pow.at(-1),z));
 let rr=one,r2=mul(r,r), row=[nil,nil,nil,nil];
 for(let k=0;k<=18;k++){
  const m=2*k;let sn=div(rr,fac(m));if(k%2)sn=neg(sn);
  row[0]=add(row[0],mul(sn,integrate(pow[m])));
  row[1]=add(row[1],mul(sn,integrate(polMul(pow[m],v))));
  if(k){let dz=polMul(pow[m-1],zp),ft=mul(I(BigInt(m)),sn);
  row[2]=add(row[2],mul(ft,integrate(dz)));
  row[3]=add(row[3],mul(ft,integrate(polMul(dz,v))));}
  rr=mul(rr,r2);
 }
 for(let k=0;k<4;k++)M[k][j]=add(mul(row[k],jac),T);
}
function ratio(x,y){
 if(y[1]<0n)return ratio(neg(x),neg(y));
 if(y[0]<=0n)throw Error('zero denom');
 const pairs=[[x[0],y[0]],[x[0],y[1]],[x[1],y[0]],[x[1],y[1]]];
 return [pairs.reduce((a,[x,y])=>{let b=down(x*D,y);return b<a?b:a;},10n**25n),pairs.reduce((a,[x,y])=>{let b=up(x*D,y);return b>a?b:a;},-(10n**25n))];
}
const result=[];
for(let m=1;m<=3;m++){
 let L=M.map((row,k)=>row.reduce((p,x,i)=>add(p,mul(x,(k===1||k===2?sr:cr)[2*m*i%12])),nil));
 const out=add(L[3],ratio(mul(L[1],L[2]),L[0]));
 if(m===1&&out[0]<=1120000000000000n||m===2&&out[1]>=-34500000000000000n||m===3&&out[0]<=327000000000000000n)throw Error('gap');
 result.push([...L,out]);
}
console.log(JSON.stringify(result.map(L=>L.map(a=>a.map(x=>x.toString())))));
const J=x=>[x,nil,nil], jadd=(x,y)=>x.map((a,i)=>add(a,y[i])), jneg=x=>x.map(neg), jsub=(x,y)=>jadd(x,jneg(y));
const jm=(x,y)=>[mul(x[0],y[0]),add(mul(x[1],y[0]),mul(x[0],y[1])),add(add(mul(x[2],y[0]),mul(x[1],y[1])),mul(x[0],y[2]))];
function jd(x,y){let z=[];for(let i=0;i<3;i++){let v=x[i];for(let j=0;j<i;j++)v=sub(v,mul(z[j],y[i-j]));z.push(ratio(v,y[0]));}return z;}
function trig(c,s,q){const nq2=neg(div(mul(q,q),2n));return [[c,neg(mul(s,q)),mul(c,nq2)],[s,mul(c,q),mul(s,nq2)]];}
const jps=(p,k)=>p.map(x=>jm(x,k));
function jpm(p,q){let out=Array.from({length:p.length+q.length-1},()=>J(nil));for(let i=0;i<p.length;i++)for(let j=0;j<q.length;j++)out[i+j]=jadd(out[i+j],jm(p[i],q[j]));return out;}
const jinteg=p=>[0,1,2].map(i=>integrate(p.map(x=>x[i])));
const abs=x=>[x[1],-x[0]].reduce((a,b)=>a>b?a:b);
let HH;
for(let mode=0;mode<=3;mode++){
 const idx=j=>(2*mode*j)%12, q=j=>cr[idx(j)], p=j=>mode===0?nil:mul(ratio(result[mode-1][1],result[mode-1][0]),sr[idx(j)]);
 const hh=Array.from({length:6},(_,j)=>[a,p(j),nil]), es=[];
 let area=J(nil);
 for(let j=0;j<6;j++){
 const i=(j+5)%6,k=(j+1)%6;
 const [cp,sp]=trig(cr[1],sr[1],sub(q(k),q(j))), [cm,sm]=trig(cr[1],sr[1],sub(q(j),q(i)));
 const yp=jd(jsub(hh[k],jm(hh[j],cp)),sp), ym=jd(jsub(jm(hh[j],cm),hh[i]),sm);
 const mid=jm(jadd(yp,ym),J(I(1n,2n))), wid=jm(jsub(yp,ym),J(I(1n,2n))), w=jm(hh[j],wid);
 area=jadd(area,jm(J(I(2n)),w));
 es.push([mid,wid,w]);
 }
 if(area[0][0]>3n*D||area[0][1]<3n*D||area[1][0]>0n||area[1][1]<0n)throw Error('area');
 const scale=[one,nil,neg(div(area[2],6n))], scalesq=jm(scale,scale);
 let av=nil;
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
 const [mid,wid,w]=es[j]; const k=(j-i+12)%12;
 const [c,s]=trig(cr[k],sr[k],q(j));
 const z=jps([jsub(jm(hh[j],c),jm(mid,s)),jneg(jm(wid,s))],jm(J(r),scale));
 // Uniform |z_0|≤4 by base polygon radius and |z_1|,|z_2|≤256 via coefficient sums.
 if(r[1]>4n*D||[1,2].some(h=>abs(z[0][h])+abs(z[1][h])>256n*D))throw Error('jet size');
 let pow=[J(one)], z2=jpm(z,z), y=J(nil);
 for(let l=0;l<=18;l++){
 let d=fac(2*l)*BigInt(2*l+2), f=jinteg(pow).map(x=>div(x,d));
 y=jadd(y,l%2?jneg(f):f); pow=jpm(pow,z2);
 }
 const w2=jm(w,scalesq);
 if(w2.some(x=>abs(x)>256n*D))throw Error('weight size');
 av=add(av,mul(I(4n,6n),jm(w2,y)[2]));
 }
 // Taylor tail of second derivative (coefficient ×2) bounded even after averaging 36 terms.
 const err=I(1n,10n**10n);
 if(24n*256n*(4n**37n+512n*37n*4n**36n+256n**2n*37n*36n*4n**35n)*10n**10n>=fac(37))throw Error('tail!');
 av=add(av,[-err[1],err[1]]);
 if(mode===0){HH=av;if(HH[0]<=0n)throw Error('angular curvature');console.log(JSON.stringify({angularH:HH.map(String)}));continue;}
 const H=HH, norm=I(mode===3?1n:1n,mode===3?1n:2n);
 const drift=ratio(mul(norm,mul(result[mode-1][4],result[mode-1][4])),H);
 const best=sub(av,drift);
 if(best[1]>=0n)throw Error('not negative');
 console.log(JSON.stringify({mode,av:av.map(String),drift:drift.map(String),best:best.map(String)}));
}

```
