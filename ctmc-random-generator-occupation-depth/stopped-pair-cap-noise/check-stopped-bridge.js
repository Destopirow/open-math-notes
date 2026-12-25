// Exact finite checks of the two shared stopped paths and parity priors.
const z=(a,b=0)=>[BigInt(a),BigInt(b)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],conj=a=>[a[0],-a[1]],sc=(a,t)=>[a[0]*t,a[1]*t];
function C(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a}
let moments=0,tails=0,cdf=0,scores=0;
for(let K=2;K<=32;K++){let mass=0n,S=0n;for(let j=0;j<K;j++){S+=(j%2?-1n:1n)*C(K,j);mass+=S<0n?-S:S}if(mass!==2n**BigInt(K-1))throw 'W1 mismatch';cdf++;
for(let n=0;n<K;n++)for(let a=0;a<=n;a++){let total=0n;for(let j=0;j<=K;j++)total+=(j%2?-1n:1n)*C(K,j)*BigInt(j)**BigInt(a)*BigInt(K-j)**BigInt(n-a);if(total!==0n)throw 'Bernoulli word mismatch';moments++}
let T=2n**BigInt(K+1);for(let n=0;n<K;n++)T-=BigInt(n+1)*2n**BigInt(K-n-1);if(T!==BigInt(K+2))throw 'two physical stop lengths';tails++}
let Z=[z(40,-20),z(-20,40),z(-20,-20)]; // readout score times 3
function prs(x,y,d){return [20n*d+3n*x,20n*d+3n*y,20n*d-3n*x-3n*y]} // denominator 60d
for(let [a,b,c] of [[3,4,5],[5,12,13],[8,15,17],[7,24,25]])for(let sx of [-1,1])for(let sy of [-1,1])for(let g of [0,1]){let x=BigInt(sx*a),y=BigInt(sy*b),d=BigInt(c),phase=g?z(3,4):z(5,0),w=mul([x,y],phase);let A=prs(x,y,d),B=prs(w[0],w[1],5n*d),q=z(0);for(let i=0;i<3;i++)for(let j=0;j<3;j++)q=add(q,sc(mul(conj(Z[i]),Z[j]),A[i]*B[j]));if(q+''!==sc(phase,9n*60n*60n*d*d)+'')throw 'actual bridge projection';scores++}
let phase=z(1),checks=0;for(let k=1;k<=80;k++){phase=mul(phase,z(3,4));let v=[phase[0]-5n**BigInt(k),phase[1]];if(v[0]*v[0]+v[1]*v[1]<1n)throw 'phase numerator';checks++}
console.log(JSON.stringify({mixedReadoutProjections:scores,binomialPrefixMomentChecks:moments,exactParityW1:cdf,exactNegativeBinomialTails:tails,phaseNumeratorChecks:checks}));