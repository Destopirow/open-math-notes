// Independent exact simultaneous-prime example: target (0,1/3), Omega=(-1,1).
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>F(-x[0],x[1]),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]),div=(x,y)=>F(x[0]*y[1],x[1]*y[0]),str=x=>x[0]+"/"+x[1],zero=F(0),one=F(1),lcm=(a,b)=>a/gcd(a,b)*b;
const base=[F(-2,3),F(0),F(2,3)],target=[one,zero,F(1,3)],loc=[F(1,5),F(41,180),F(23,90)];
function pow(x,n){let a=one;for(let i=0;i<n;i++)a=mul(a,x);return a}
function moments(X,w){return [0,1,2].map(k=>X.reduce((s,x,j)=>add(s,mul(w[j],pow(x,k))),zero))}
function solve(X,Y){let A=Y.map((y,i)=>[...X.map(x=>pow(x,i)),y]);for(let j=0;j<3;j++){let i=A.findIndex((r,k)=>k>=j&&r[j][0]!==0n);[A[j],A[i]]=[A[i],A[j]];let d=A[j][j];A[j]=A[j].map(v=>div(v,d));for(i=0;i<3;i++)if(i!==j){d=A[i][j];A[i]=A[i].map((v,k)=>sub(v,mul(d,A[j][k])))}}return A.map(r=>r[3])}
const old=solve(base,target),lam=F(1,100);let orig=solve(base,target.map((t,i)=>sub(t,moments(loc,[lam,lam,lam])[i])));let res;
for(let den of [1009n,10007n,100003n,1000003n,1000033n,10000019n,100000007n]){if(gcd(den,6n)!==1n)continue;let a=orig.map(x=>F((2n*x[0]*den+x[1])/(2n*x[1]),den));let b=solve(loc,target.map((t,i)=>sub(t,moments(base,a)[i])));let W=[...a,...b],X=[...base,...loc];if(W.some(x=>x[0]<=0n||gcd(x[1],6n)!==1n))continue;let N=W.reduce((d,x)=>lcm(d,x[1]),1n);if(moments(X,W).map(str).join()!=target.map(str).join())throw Error("moments");let N0=old.reduce((d,x)=>lcm(d,x[1]),1n);if(gcd(N,N0)!==1n)throw Error("gcd");res={target:target.map(str),nodes:X.map(str),weights:W.map(str),N:String(N),N0:String(N0),baseWeights:old.map(str),gcd:String(gcd(N,N0)),FrobeniusThreshold:String((N-1n)*(N0-1n)),counts:W.map(x=>String(x[0]*(N/x[1])))};break}if(!res)throw Error("no sample");console.log(JSON.stringify(res,null,2));
