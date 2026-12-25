'use strict';
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let r=a%b;a=b;b=r}return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");let g=gcd(n,d)*(d<0n?-1n:1n);return[n/g,d/g]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],min=(a,b)=>le(a,b)?a:b,abs=a=>a[0]<0n?neg(a):a;
const C=(x,y=0)=>[Q(x),Q(y)],A=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],N=a=>[neg(a[0]),neg(a[1])],S=(a,b)=>A(a,N(b)),M=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))],scale=(a,x)=>a.map(v=>mul(v,x)),con=a=>[a[0],neg(a[1])],dot=(a,b)=>add(mul(a[0],b[0]),mul(a[1],b[1])),norm=a=>dot(a,a),perp=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),D=(a,b)=>scale(M(a,con(b)),div(Q(1),norm(b))),E=(a,b)=>eq(a[0],b[0])&&eq(a[1],b[1]),pow=(a,n)=>{let r=C(1);while(n-- >0)r=M(r,a);return r};
const need=(b,s)=>{if(!b)throw Error(s)},one=C(1),half=Q(1,2),pts=[one,C(-1)];
for(const [a,b]of [[1,9],[2,5],[3,7],[1,1],[5,3],[7,2],[11,1]]){let z=[Q(b*b-a*a,b*b+a*a),Q(2*a*b,b*b+a*a)];pts.push(z,con(z))}
const mass=[Q(0),Q(1,1001),Q(1,13),Q(4,9),Q(7,8),Q(1)],out={unitChecks:0,actualPairMeans:0,chordProjection:0,primaryAndSecondaryBounds:0,zeroMassAndCollision:0,nuisanceCases:0,exactSignaturePoints:0,exactPureWordIntegrals:0,mixedPairIntegrals:0,holdingAliases:0,tailChecks:0};
for(let z of pts){need(eq(norm(z),Q(1)),'unit');out.unitChecks++}
function probs(z){let p=add(Q(1,3),div(z[0],Q(20))),q=add(Q(1,3),div(z[1],Q(20)));return[p,q,sub(Q(1),add(p,q))]}
const scores=[[Q(40,3),Q(-20,3)],[Q(-20,3),Q(40,3)],[Q(-20,3),Q(-20,3)]];
for(let z of pts)for(let t of pts)for(let g=0;g<=1;g++){let v=C(0),p=probs(t),q=probs(g?M(t,z):t);for(let i=0;i<3;i++)for(let j=0;j<3;j++)v=A(v,scale(M(con(scores[i]),scores[j]),mul(p[i],q[j])));need(E(v,g?z:one),'actual pair');out.actualPairMeans++}
for(let z of pts.slice(1))for(let u of pts.slice(1)){const c=S(one,z),d=S(one,u),j=perp(c,d),min2=min(norm(c),norm(d));need(eq(mul(Q(4),mul(j,j)),mul(mul(norm(c),norm(d)),norm(S(z,u)))),'chord identity');out.chordProjection++;
for(let w of mass)for(let w2 of mass){let r=S(scale(c,w),scale(d,w2)),rr=norm(r),e=sub(w,w2);need(le(mul(mul(mul(w2,w2),norm(d)),norm(S(z,u))),mul(Q(4),rr)),'weighted angle');need(le(mul(mul(e,e),mul(min2,min2)),mul(Q(16),rr)),'mass');for(let [z2,u2] of [[one,pts[3]],[pts[8],one],[pts[11],pts[6]]]){let v=S(scale(S(one,z2),w),scale(S(one,u2),w2));need(le(mul(mul(w2,w2),norm(S(z2,u2))),add(mul(Q(2),norm(v)),mul(Q(8),mul(e,e)))),'secondary arbitrary collision');out.primaryAndSecondaryBounds++;}}}
for(let w of mass){let u=scale(S(one,pts[4]),w);if(w[0]){let wr=div(norm(u),mul(Q(2),u[0]));need(eq(wr,w)&&E(S(one,scale(u,div(Q(1),wr))),pts[4]),'inverse');}else need(E(u,C(0)),'zero');out.zeroMassAndCollision++}
const coef=[ [Q(1,40),Q(0)], [Q(0),Q(-1,40)],[Q(-1,40),Q(1,40)] ];
// Expand by all choices of +/-1,0; unlike coefficient-map reuse, direct independent term enumeration.
function coefficient(word,origins,k){let r=C(0);function go(i,f,z){if(i===word.length){if(f===k)r=A(r,z);return}let a=M(coef[word[i]],origins[i]);go(i+1,f-1,M(z,con(a)));go(i+1,f,scale(z,Q(1,3)));go(i+1,f+1,M(z,a))}go(0,0,one);return r}
function density(z,a,k){return add(half,M(a,pow(z,k))[0])}
function wordInt(word,origins,a,k){let c0=coefficient(word,origins,0),ck=coefficient(word,origins,k);return add(mul(half,c0[0]),M(con(a),ck)[0])}
for(let i of [1,2,5,6,10,13])for(let j of [3,4,7,8,11,15])for(let k=3;k<=7;k++){
let s=pts[i],u=pts[j],z=pow(con(s),k),z2=pow(con(u),k),dif=S(z,z2);if(E(dif,C(0)))continue;
// Scale using max component lower bound on chord, L1 upper bound on the denominator numerator.
let num=le(abs(dif[0]),abs(dif[1]))?abs(dif[1]):abs(dif[0]),dd=S(one,z),den=add(abs(dd[0]),abs(dd[1]));
let b=mul(Q(1,32),den[0]===0n?Q(1):min(Q(1),div(num,den))),B=scale(one,b),F=D(M(dd,B),dif),a=A(F,B),a0=scale(B,Q(-1,2)),f0=scale(B,Q(1,2));
need(le(norm(a),Q(1,16))&&le(norm(F),Q(1,16)),'positivity');need(E(A(a0,a),A(f0,F)),'ref signature');need(E(A(a0,M(z,a)),A(f0,M(z2,F))),'second signature');out.nuisanceCases++;
for(let t of pts){let mu=add(density(t,a0,k),density(M(t,con(s)),a,k)),nu=add(density(t,f0,k),density(M(t,con(u)),F,k));need(eq(mu,nu),'true shifted density');out.exactSignaturePoints++}
for(let word of [[0],[1,2],[0,0,1],[0,1,2,0],[2,2,1,0,0],[1,1,2,0,0,2]]){let l=word.length,zero=word.map(()=>one),mu=add(wordInt(word,zero,a0,k),wordInt(word,word.map(()=>s),a,k)),nu=add(wordInt(word,zero,f0,k),wordInt(word,word.map(()=>u),F,k));need(eq(mu,nu),'exact pure word');out.exactPureWordIntegrals++}
for(let a1=0;a1<3;a1++)for(let b1=0;b1<3;b1++){let word=[a1,b1],origin=[one,pts[9]],zero=[one,one];need(eq(add(wordInt(word,zero,a0,k),wordInt(word,origin,a,k)),add(wordInt(word,zero,f0,k),wordInt(word,origin,F,k))),'mixed blind');out.mixedPairIntegrals++}
}
const choose=(n,k)=>{let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v};
for(let K=1;K<=24;K++){let m=Array.from({length:K+1},(_,j)=>Q((j%2?-1n:1n)*choose(K,j),1n<<BigInt(K-1))),c=Q(0),w=Q(0);for(let j=0;j<K;j++){c=add(c,m[j]);w=add(w,mul(abs(c),Q(1,K)))}need(eq(w,Q(1,K)),'holding exact W1');for(let k=0;k<K;k++){let v=Q(0);for(let j=0;j<=K;j++)v=add(v,mul(m[j],Q(BigInt(j)**BigInt(k),BigInt(K)**BigInt(k))));need(eq(v,Q(0)),'moments');out.holdingAliases++}
let tail=Q(1);for(let n=0;n<K;n++)tail=sub(tail,Q(n+1,1n<<BigInt(n+2)));need(eq(tail,Q(K+2,1n<<BigInt(K+1))),'geometric sum tail');out.tailChecks++}
console.log(JSON.stringify(out,null,2));