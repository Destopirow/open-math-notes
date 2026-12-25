function audit(){
const assert=(c,m)=>{if(!c)throw Error(m)},mod=(a,n)=>(a%n+n)%n, gcd=(a,b)=>b?gcd(b,a%b):a,dist=(x,n)=>Math.min(mod(x,n),n-mod(x,n));
let orbitChecks=0,projectionChecks=0,invariantChecks=0,weightedChecks=0,harmonicChecks=0,realPureWordChecks=0,pairedChecks=0,holdChecks=0;
for(const n of [9,16,18,25,32])for(let r=0;r<n;r++){
let orbit=[0],v=r;while(v){orbit.push(v);v=mod(v+r,n)}assert(orbit.length===n/gcd(n,r),"order");
let f=Array.from({length:n},(_,j)=>(5*j*j+17*j)%43-21),p=f.map((_,j)=>orbit.reduce((s,a)=>s+f[mod(j+a,n)],0));
for(let j=0;j<n;j++){orbitChecks++;assert(p[j]===p[mod(j+r,n)],"fixed");
projectionChecks++;assert(orbit.reduce((s,a)=>s+p[mod(j+a,n)],0)===orbit.length*p[j],"idempotence");
for(let b=0;b<n;b++){invariantChecks++;assert(p[mod(j-b*7,n)]===p[mod(j-b*(7+r),n)],"common removal")}}
}
function le(a,b,c,d){return a*d<=c*b}
for(const n of [12,21,35,48])for(let g=0;g<n;g++)for(let l=0;l<n;l++)if(g!==l)for(let eg=-2;eg<=2;eg++)for(let el=-3;el<=3;el++){
let gg=mod(g+eg,n),ll=mod(l+el,n);for(let wg of [2,5,9])for(let wl of [1,2])if(wl<=wg){
let D=Math.max(wg*dist(eg,n),wl*dist(el,n)),T=wg+wl+1;
for(const [off,weight] of [[ll-g,wl],[l-gg,wl],[ll-gg,wl]]){
let q=n/gcd(n,mod(off,n)),d=dist(q*(g-l),n);
assert(weight<=T,"mass");if(d){assert(le(weight,T*q,2*D,T*d),"sorted weighted alias")}weightedChecks++;
}}}
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]],conj=x=>[x[0],-x[1]];
// denominator 120; true category affine Fourier coefficients are +/-3 and constants 40.
const a=[[3,0],[0,-3],[-3,3]],zero=[0,0];
function word(w){let p=new Map([[0,[1,0]]]);for(let j of w){let q=new Map;for(let [k,x] of p)for(let [d,y] of [[-1,conj(a[j])],[0,[40,0]],[1,a[j]]])q.set(k+d,add(q.get(k+d)||zero,mul(x,y)));p=q}return p}
for(const k of [3,4,5,6])for(let length=k;length<=k+1;length++)for(let mask=0;mask<3**length;mask++){let x=mask,w=[];for(let j=0;j<length;j++){w.push(x%3);x=Math.floor(x/3)}let p=word(w),z=p.get(k);if(z[0]===0&&z[1]===0)continue;realPureWordChecks++;
for(const n of [k*7,k*11])for(const r of [1,2,3])for(const b of [0,1,3,7,19]){let i=2,j=mod(i+r*n/k,n);assert(mod(k*b*i,n)===mod(k*b*j,n),"same kth phase");harmonicChecks++}}
for(let j=0;j<3;j++)for(let l=0;l<3;l++){let p=word([j,l]);for(let k=3;k<=19;k++){assert(!p.has(k)&&!p.has(-k),"mixed pair frequency bound");pairedChecks++}}
const C=(n,k)=>{let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
for(let K=2;K<=30;K++){
let u=Array.from({length:K+1},(_,j)=>(j%2?-1n:1n)*C(K,j));for(let deg=0;deg<K;deg++){let s=0n;for(let j=0;j<=K;j++)s+=u[j]*BigInt(j)**BigInt(deg);assert(s===0n,"moment vanish");holdChecks++}
let a=0n,tot=0n;for(let j=0;j<K;j++){a+=u[j];tot+=a<0n?-a:a}assert(tot===2n**BigInt(K-1),"exact transport");holdChecks++;
}
return {orbitChecks,projectionChecks,invariantChecks,weightedChecks,realPureWordChecks,harmonicChecks,pairedChecks,holdChecks}}

console.log(JSON.stringify(audit(),null,2));
