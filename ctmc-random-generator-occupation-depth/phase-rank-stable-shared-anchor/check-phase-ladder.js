// Node: exact complex-integer arithmetic for a physical unit-circle phase (3+4i)/5.
// Conjugation handles negative exponents. Its angle/2pi is irrational: a root
// of unity would have 2Re(z)=6/5 an algebraic integer, impossible.
const Z=(a=0,b=0)=>[BigInt(a),BigInt(b)],one=Z(1),zero=Z(),nz=x=>x[0]!==0n||x[1]!==0n;
function plus(a,b){return [a[0]+b[0],a[1]+b[1]]}function neg(a){return [-a[0],-a[1]]}
function mul(a,b){return [a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]]}
function sc(a,k){return [a[0]*k,a[1]*k]}function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a}
function red(row){let g=0n;for(const [x,y] of row)g=gcd(g,gcd(x,y));return g?row.map(([x,y])=>[x/g,y/g]):row}
function ipow(a,n){let v=one;while(n){if(n%2)v=mul(v,a);a=mul(a,a);n=Math.floor(n/2)}return v}
function phaseRow(k,m){let T=Math.abs(k)*(m-1);return Array.from({length:m},(_,g)=>{let n=Math.abs(k)*g;return sc(ipow(Z(3,Math.sign(k)*4),n),5n**BigInt(T-n))})}
function rank(rows,m){let a=rows.map(red),r=0;for(let c=0;c<m;c++){let j=a.findIndex((v,i)=>i>=r&&nz(v[c]));if(j<0)continue;[a[j],a[r]]=[a[r],a[j]];for(let i=r+1;i<a.length;i++){let p=a[r][c],u=a[i][c];if(nz(u))a[i]=red(a[i].map((v,t)=>plus(mul(v,p),neg(mul(a[r][t],u)))))}r++}return r}
function rng(n){return Array.from({length:n},(_,j)=>j)}
let all=0;function check(m,ds,expected){let rr=rank(ds.map(x=>phaseRow(x,m)),m);if(rr!==expected)throw Error([m,ds,expected,rr]);all++}
for(let m=2;m<=7;m++){let origins=rng(m),p=Math.ceil((m-1)/2);for(let k of [-2,-1,0,1,2]){check(m,origins.map(b=>b*k),k?m:1);check(m,origins.slice(0,-1).map(b=>b*k),k?m-1:1)}
for(let j=0;j<=p;j++){let ds=[0];for(let i=1;i<=j;i++)ds.push(i,-i);check(m,ds,Math.min(m,2*j+1))}
for(let k of [-2,-1,0,1,2])for(let r=0;r<=p;r++){let s=rng(2*r+1).map(x=>x-r);let ds=origins.map(b=>b*k).concat(s);check(m,ds,Math.min(new Set(ds).size,m))}}
// Check the *actual* three-way sampling vector's Fourier transform:
// probabilities(120-scaled) are (40+6 cos,40+6 sin,40-6cos-6sin),
// so random readout 20*1_{j=1}+20i*1_{j=2}-(20/3)*(1+i) has expectation exp(i*x).
// Laurent coefficients at exponent -1,0,+1; integers after common scale 360:
let cos=[Z(3),Z(40),Z(3)],sin=[Z(0,3),Z(40),Z(0,-3)],third=[Z(-3,-3),Z(40),Z(-3,3)];
for(let j=0;j<3;j++){let sum=plus(plus(cos[j],sin[j]),third[j]);let ans=plus(sc(plus(cos[j],mul(Z(0,1),sin[j])),60n),neg(mul(Z(20,20),sum)));if(ans+''!==(j===2?Z(360):zero)+'')throw Error('emission')}
console.log(JSON.stringify({mFrom:2,mTo:7,rankChecks:all,exactUnitPhase:'(3+4i)/5',registeredEmissionFourierCheck:true}));