function checkCircle(){
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function G(a,b=0n,d=1n){a=BigInt(a);b=BigInt(b);d=BigInt(d);if(d<0n){a=-a;b=-b;d=-d}let g=gcd(gcd(a,b),d);return [a/g,b/g,d/g]}
const add=(a,b)=>G(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]),neg=a=>G(-a[0],-a[1],a[2]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>G(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0],a[2]*b[2]),inv=a=>G(a[0]*a[2],-a[1]*a[2],a[0]**2n+a[1]**2n),div=(a,b)=>mul(a,inv(b)),one=G(1),zero=G(0);
function pow(a,n){if(n<0)return pow(inv(a),-n);let z=one;for(let i=0;i<n;i++)z=mul(z,a);return z}
function vp(n,p){if(n===0n)return Infinity;let v=0;while(n%BigInt(p)===0n){n/=BigInt(p);v++}return v}
function valuation(z,p){return p===2?vp(z[0]**2n+z[1]**2n,2)-2*vp(z[2],2):Math.min(vp(z[0],p),vp(z[1],p))-vp(z[2],p)}
function vf(n,p){let s=0;for(let i=1;i<=n;i++)s+=vp(BigInt(i),p);return s}
function circle(t){return G(1n-BigInt(t)**2n,2n*BigInt(t),1n+BigInt(t)**2n)}
function getInert(p){for(let t=1;t<3*p;t++){let g=circle(t),h=p+1;if(valuation(sub(pow(g,h),one),p)!==1)continue;let ok=true;for(let j=1;j<h;j++)if(valuation(sub(pow(g,j),one),p)>0){ok=false;break}if(ok)return {g,t}}throw Error("generator")}
function coeff(nodes){let f=[one];for(let z of nodes){let n=Array(f.length+1).fill(zero);for(let i=0;i<f.length;i++){n[i]=sub(n[i],mul(f[i],z));n[i+1]=add(n[i+1],f[i])}f=n}return f}
function formula2(k){let q=k>>2,r=k%4,D=[0,1,3,4],best=0;for(let j=k;j<=2*k;j++){let m=j>>2,s=j%4;if(s<r)continue;let v=8*m+2*vf(q,2)+2*vf(m-q,2)+D[s]-(s===2&&r===1?1:0);best=Math.max(best,v)}return Math.ceil(best/2)}
const ps=[2,3,7,11,19],maxK=12,records=[];
for(let p of ps){let g=p===2?circle(2):getInert(p).g;let nodes=Array.from({length:2*maxK+1},(_,j)=>p===2?mul(pow(G(0,1),j%4),pow(g,j>>2)):pow(g,j));let coeffs=[],D=[];for(let j=0;j<=2*maxK;j++){let z=one;for(let i=0;i<j;i++)z=mul(z,sub(nodes[j],nodes[i]));D[j]=valuation(z,p);coeffs[j]=coeff(nodes.slice(0,j));}
let ex=[];for(let k=1;k<=maxK;k++){let m=0;for(let j=k;j<=2*k;j++){let a=coeffs[j][k],v=valuation(a,p);m=Math.max(m,D[j]-v)}let E=p===2?Math.ceil(m/2):m,a=Math.floor(k/(p+1)),expected=p===2?formula2(k):2*(a+vf(a,p));if(E!==expected)throw Error("valuation mismatch");ex.push(E)}records.push({p,g:g.map(String),ex})}
let split=[];let g=circle(2);for(let k=1;k<=7;k++){let U=Array.from({length:2*k+1},(_,j)=>pow(g,j-k)),W=[];for(let j=-k;j<=k;j++){let x=U[j+k],other=U.filter((z,i)=>i!==j+k),den=one;for(let z of other)den=mul(den,sub(x,z));let w=div(mul(pow(x,k),coeff(other)[k]),den);if(w[1]||vp(w[0],5)-vp(w[2],5)!==Math.abs(j)*(Math.abs(j)+1)/2)throw Error("split weight");W.push(w)}for(let a=-k;a<=k;a++){let x=W.reduce((s,w,j)=>add(s,mul(w,pow(U[j],a))),zero);if(x[0]!==BigInt(a===0?1:0)||x[1]!==0n||x[2]!==1n)throw Error("split identity")}split.push({k,val:W.map(w=>vp(w[0],5)-vp(w[2],5))})}
let periods=[];for(let k=1;k<=maxK;k++){let n=2n**BigInt(formula2(k));for(let p=3;p<=k-1;p+=4){if(Array.from({length:p-2},(_,i)=>i+2).some(d=>d*d<=p&&p%d===0))continue;let a=Math.floor(k/(p+1));n*=BigInt(p)**BigInt(2*(a+vf(a,p)))}periods.push(String(n))}
return {records,split,periods}
}
console.log(JSON.stringify(checkCircle(),null,2));
