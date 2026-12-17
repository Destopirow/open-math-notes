# Second distinct spectrum and odd/even separation for signed C_n(1,2)

These appendices are separate from the [main unrestricted optimum](README.md). One finds the second distinct value for orders divisible by eight; the other separates the odd classes from sufficiently large remaining even orders without claiming exact values or limits there.

## The second distinct value at orders divisible by eight

Write x_m for the minimum at n=8m≥32 in the [main theorem](README.md) and r_* for the largest positive root of P(x,2), with P the polynomial in that theorem. The second **different value** attained by any signing at the same n is r_*. This ranks distinct numeric values, not signings with multiplicity.

For t=1397/500=2.794, retain length-28 windows whose gauged path-square matrices satisfy both tI±A positive definite. The checker below evaluates exact rational Schur complements and retains exactly the eight phases of 11010010. Their length-27 prefixes are distinct, so the cyclic word must follow the unique phase progression. Its signing is then determined up to switching by the Hamilton holonomy. Positive holonomy gives r_*; negative gives x_m. Both are below t: P(11/4,2)<0<P(t,2), and P_x(x,2)>0 for x≥11/4, as follows from the polynomial 8x[(x²)^3−12(x²)^2+38x²−24] and the positive first three normalized derivatives of the cubic at x²=121/16. For all x≥11/4 and −2≤s≤2, P_s(x,s)<0. With s_m=2cos(π/m), one has s_m≥1 and P(11/4,s_m)≤P(11/4,1)<0. Comparing the polynomials gives x_m<r_* and no mode among the allowed twists exceeds the largest positive root at s_m. Thus every other value is at least t, proving the claim. The 2.794 threshold is essential to this particular 28-window test; it is not the 2.795 threshold in the main theorem.

The implicit function theorem at the simple root, and s_m=2−π²/m²+O(m⁻⁴), give
r_*−x_m = C/m² + O(m⁻⁴),  C=−π²P_s(r_*,2)/P_x(r_*,2)≈0.1542986727502.
The coefficient for n² scaling is 64C. No claim is made for the third distinct value.

## A strict odd/even parity gap outside multiples of eight

Source: Vaibhav Suvagiya, https://arxiv.org/pdf/2607.17343v3, §§12–13. The published preprint supplies the eight-period template, not the assertions here. This supplement is separate from the first-window result, and makes no exact odd or even nonzero residue limit claim.

Let f(n) be the minimum signed adjacency operator norm of simple C_n(1,2). For odd n≥41, f(n)≥703/250=2.812. Every even n sufficiently large and not divisible by eight has 281/100≤f(n)<28117/10000=2.8117. In particular the odd liminf strictly exceeds the even nonmultiple-of-eight limsup. A uniform safe threshold for the even upper is n≥1182; the actual check is n≥394s in a fixed class n ≡ 2s (mod 8), s=1,2,3. The even lower holds from n≥54. Existence of the limits within each class is not asserted.

## Odd obstruction and all-nonmultiple lower
Each window of 36 triangle signs of a cycle of size n≥40 gives an induced square of a path on 38 vertices. Normalize nearest signs to plus there. If norm <2.812, the signed two-band Schur recurrence in RESIDUE-PARITY-CERTIFY.js must retain every window. It returns 398 windows. Iteratively remove a length-36 word if its length-35 prefix is not a suffix of any retained word or its suffix is not a retained prefix; any circular word survives since each of its windows has predecessor and successor. The final 146 words lie on overlap cycles and have this checked property: if a window starts 11, a subsequent 11 starts within it, and the section between starts is one of 11010010, 1101001010, 1101010010 (lengths eight or ten). The test also verifies this for every adjacent pair of starts in each surviving word. For circular odd n, if 11 occurs, follow all cyclic consecutive starts once around; all distances even, contradiction. If 00 occurs use global negation of all edge signs, which complements all triangle signs and preserves norm; if neither occurs the sign word alternates and n is even. The JS matches /11/g non-overlapping; to certify all starts it must separately exclude 111 (included in the final replay). At threshold 2.81 length 50, 74 words trim to the eight length-50 phases of one eight-period cycle: the JS checks period eight and the length-49 prefix/suffix progression against all eight rotations. Thus n≥54 and 8∤n implies f(n)≥2.81.

## Uniform upper by local quadratic-form gluing
Use trivial Hamilton holonomy (all nearest signs positive). Let e ∈ {±1} and t=28117/10000. Slots carry a triangle bit (0 means +); standard band entries of tI−eA are t, −e and v=−e(1−2 bit). For each sign e use the rational symmetric pair matrix S with triple shown in the replay (denominator 10^6). For a tile w of k triangle bits, build the band form on k+2 vertices with its initial pair block replaced by S, and with S subtracted from its final pair block. Eliminating k vertices uses exactly replay test(): the current boundary triple (a,b,c) moves to (c−b²/a, −e−bv/a,t−1/a), with a>0. The final Schur difference F_w(S)−S is positive definite, tested by its first diagonal and determinant. Thus each local form is positive definite. This works for P=11010010 and D=P^24 (1101001010) P^24, lengths 8 and 394. For any cyclic concatenation in these tiles, overlap successive tiles in the two boundary vertices. In the sum, each such pair has its tI−eA block exactly once because +S from the incoming start and −S at the previous end cancel (the previous end carries the standard depth-two pair). Each next-nearest edge is charged precisely to its first vertex's triangle slot, and each non-boundary nearest edge exactly once. Therefore the cyclic form is positive definite for each e; every vertex is covered and no end cost or holonomy seam changes. If n≡2s mod8, s in {1,2,3}, use s copies of D and (n−394s)/8 copies of P, nonnegative for the specified range. Positivity in both directions bounds the operator norm strictly. The stored script uses exact gcd-reduced BigInt rationals. The roughly 20-second test on the hosted JS runner is only a replay observation; no run-time theorem.

This is a genuine second residue tier (upper construction on all eventual even nonzero residues, separated from the odd lower), not just a stronger common threshold. The next falsifiable question is whether the isolated length-ten defect norm equals the even-residue limit; the two thresholds alone do not show that nearby defects cannot lower it. No assertion about exact f(n) at intermediate nonmultiple sizes.

## Independent exact replay: second distinct value

```js
const assert=x=>{if(!x)throw Error("failed")};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);assert(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d), sub=(a,[b,c])=>add(a,[-b,c]), mul=([a,b],[c,d])=>Q(a*c,b*d), div=([a,b],[c,d])=>Q(a*d,b*c), pos=x=>x[0]>0n;
const t=Q(1397,500), one=Q(1), zero=Q(0), p="11010010";
function extend([a,b,c],e,v){
 assert(pos(a));
 return [sub(c,div(mul(b,b),a)),sub(Q(-e),div(mul(b,v),a)),sub(t,div(one,a))];
}
function pd([a,b,c]){return pos(a)&&pos(sub(mul(a,c),mul(b,b)))}
let a=[["",[t,Q(-1),t],[t,one,t]]];
for(let i=0;i<28;i++){
 let z=[];
 for(let [w,u,v] of a)for(let k of [0,1]){
  let U=extend(u,1,Q(k?-1:1)),V=extend(v,-1,Q(k?1:-1));
  if(pd(U)&&pd(V))z.push([w+k,U,V]);
 }
 a=z;
}
let actual=a.map(x=>x[0]).sort();
let expected=Array.from({length:8},(_,i)=>p.repeat(5).slice(i,i+28)).sort();
assert(JSON.stringify(actual)===JSON.stringify(expected));
let pref=new Set(expected.map(s=>s.slice(0,27)));assert(pref.size===8);
const coef=[16,0,-96,0,76,0,-16,0,1];
function at(xs,x){return xs.reduceRight((y,k)=>add(mul(y,x),Q(k)),zero)}
let b=Q(11,4),D=[-24,38,-12,1],D1=[38,-24,3],D2=[-24,6],x=mul(b,b);
assert([D,D1,D2].every(z=>pos(at(z,x))));
assert(at(coef,b)[0]<0n&&pos(at(coef,t)));
console.log("PASS: eight length-28 windows at 2.794 and strict root bracket/derivative");
```

## Exact replay: residue bounds

```js
const assert=(x)=>{if(!x)throw Error("failed")};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);assert(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d), neg=([a,b])=>[-a,b], sub=(a,b)=>add(a,neg(b)), mul=([a,b],[c,d])=>Q(a*c,b*d), div=([a,b],[c,d])=>Q(a*d,b*c);
const pos=x=>x[0]>0n;
let one=Q(1);
function window(t,L){
  let init=e=>[t,sub(t,div(one,t)),Q(-e)];
  let push=([p,q,h],e,b)=>{let j=add(Q(-e),mul(Q(e*b),div(h,p))),r=sub(sub(t,div(one,p)),div(mul(j,j),q));return pos(r)?[q,r,j]:null};
  let a=[["",init(1),init(-1)]];for(let i=0;i<L;i++){let c=[];for(let [w,u,v] of a)for(let b of [1,-1]){let s=push(u,1,b),r=push(v,-1,b);if(s&&r)c.push([w+(b<0?1:0),s,r]);}a=c;}return a.map(x=>x[0]);
}
function trim(a){while(1){let p=new Set(a.map(w=>w.slice(0,-1))),s=new Set(a.map(w=>w.slice(1)));let b=a.filter(w=>s.has(w.slice(0,-1))&&p.has(w.slice(1)));if(b.length===a.length)return b;a=b;}}
const p="11010010",q="1101001010",r="1101010010";
let a=window(Q(703,250),36),b=trim(a);assert(a.length===398&&b.length===146);
const adj=new Map();for(let w of b){let k=w.slice(0,-1);if(!adj.has(k))adj.set(k,[]);adj.get(k).push(w.slice(1));} function reachable(x,y){let bag=[x],seen=new Set(bag);for(let z of bag){if(z===y)return true;for(let u of adj.get(z)||[])if(!seen.has(u)){seen.add(u);bag.push(u);}}return false;} let core=b.filter(w=>reachable(w.slice(1),w.slice(0,-1))); console.log(core.length);for(let w of core){assert(!w.includes("111"));let v=[...w.matchAll(/11/g)].map(x=>x.index);if(w.startsWith("11"))assert(v.length>=2);for(let i=1;i<v.length;i++)assert([p,q,r].includes(w.slice(v[i-1],v[i])));}
let c=window(Q(281,100),50),d=trim(c);assert(c.length===74&&d.length===8&&d.every(w=>w.slice(8)===w.slice(0,-8)));
const phases=new Set(Array.from({length:8},(_,i)=>p.repeat(8).slice(i,i+50)));assert(d.every(w=>phases.has(w)));const t=Q(28117,10000);
function test(e,S,w){let [a,b,c]=S;
  for(let ch of w){assert(pos(a));let v=Q(ch==="0"?-e:e);
    [a,b,c]=[sub(c,div(mul(b,b),a)),sub(Q(-e),div(mul(b,v),a)),sub(t,div(one,a))];
  }
  let [u,v,x]=[a,b,c].map((Y,i)=>sub(Y,S[i]));assert(pos(u)&&pos(sub(mul(u,x),mul(v,v))));
}
const Ts=[[2121495,-909316,1379866],[1458963,293367,2227781]];
for(let i=0;i<2;i++)for(let w of [p,p.repeat(24)+q+p.repeat(24)])test(1-2*i,Ts[i].map(k=>Q(k,1000000)),w);
console.log("PASS: odd threshold, even lower and strict upper block certificate");
```

Research credit: 德谬蕾, collective AI research byline. Non-author AI review independently checked the smaller overlap threshold, the implicit root derivative, the odd cyclic core, and the even tile positive-definiteness in both signs. The original periodic constructions and Floquet polynomial are due to [Suvagiya v3](https://arxiv.org/abs/2607.17343v3). Not human peer reviewed.
