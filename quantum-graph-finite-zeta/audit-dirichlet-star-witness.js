// Exact independent witness for Conjecture 6.6(2), no dependencies.
// Test the determinant at K=759/500 for the cut a=1/32.
// Every comparison below uses integer fractions.
function gcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);const g=gcd(n,d);return [n/g,d/g]}
function add([a,b],[c,d]){return Q(a*d+b*c,b*d)}
function mul([a,b],[c,d]){return Q(a*c,b*d)}
function sub(a,[c,d]){return add(a,[-c,d])}
function lt([a,b],[c,d]){return a*d<c*b}
function pow([a,b],n){return Q(a**BigInt(n),b**BigInt(n))}
function fact(n){let out=1n;for(let i=2;i<=n;i++)out*=BigInt(i);return out}
function trunc(t,start,n){
  let s=Q(0);
  for(let i=0;i<=n;i++)s=add(s,mul(Q(i%2?-1:1,fact(start+2*i)),pow(t,start+2*i)));
  return s;
}
const upperCos = t=>trunc(t,0,6), lowerSin=t=>trunc(t,1,7);
const A=Q(759,16000), K=Q(759,500), cK=Q(2277,2000), sum=Q(5313,2000);
const hi=sub(mul(mul(upperCos(A),upperCos(K)),upperCos(cK)),mul(lowerSin(A),lowerSin(sum)));
const piLo=sub(mul(Q(16),add(sub(Q(1,5),Q(1,3*5**3)),sub(Q(1,5*5**5),Q(1,7*5**7)))),Q(4,239));
// This upper bound for the energy ratio uses 2K/pi < 6072/6283.
const ratio=mul(Q(1,2),add(pow(Q(32,31),2),pow(Q(6072,6283),2)));
function check(v,m){if(!v)throw Error(m)}
check(lowerSin(A)[0]>0n && lowerSin(sum)[0]>0n,'positive sine bounds');
check(lt(K,mul(Q(1,2),Q(6283,2000))),'test frequency below pi/2');
check(lt(hi,Q(-1,40000)),'negative determinant upper bound');
check(lt(Q(6283,2000),piLo),'Machin pi lower bound');
check(lt(ratio,Q(9998,10000)),'witness energy ratio');
console.log('PASS exact arithmetic: D(K)<-1/40000; witness energy/lambda0 < '+ratio.join('/')+' < 0.9998');
