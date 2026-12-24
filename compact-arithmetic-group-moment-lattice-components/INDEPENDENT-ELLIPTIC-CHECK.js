function checkElliptic(){
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),one=Q(1),str=a=>a[0]+"/"+a[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const sq=a=>mul(a,a);function v3(n){if(!n)return Infinity;let a=0;while(n%3n===0n){n/=3n;a++}return a}const val=a=>v3(a[0])-v3(a[1]);
function plus(P,R){if(!P)return R;if(!R)return P;let [x,y]=P,[u,v]=R;if(eq(x,u)&&eq(y,neg(v)))return null;let s=eq(x,u)?div(sub(mul(Q(3),sq(x)),Q(25)),mul(Q(2),y)):div(sub(v,y),sub(u,x));let a=sub(sub(sq(s),x),u),b=sub(mul(s,sub(x,a)),y);if(!eq(sq(b),sub(mul(sq(a),a),mul(Q(25),a))))throw Error("not curve");return [a,b]}
const P=[Q(25,4),Q(75,8)],T=[Q(0),Q(0)],D=plus(P,P);
function f(P){if(!P)return one;let[x,y]=P,u=sub(x,one);return add(div(x,u),div(mul(Q(9),y),sq(u)))}
let fD=f(D),delta=sub(fD,one),w2=div(Q(-9),delta),w1=sub(Q(9),w2);if(val(delta)!==2||val(w2)<0||val(w1)<0||!eq(add(w1,mul(w2,fD)),Q(0)))throw Error("period");
let R=null,samples=[];for(let i=1;i<=6;i++){R=plus(R,D);let a=val(R[0]),b=val(R[1]),c=val(sub(f(R),one));if(a>=0||a%2||b!==a*3/2||c<2)throw Error("reduction");samples.push({i,xv:a,yv:b,fMinusOneV:c})}
return {P:P.map(str),Q:D.map(str),TValue:str(f(T)),fQ:str(fD),delta:str(delta),localMass9Weights:[w1,w2].map(str),samples}
}
console.log(JSON.stringify(checkElliptic(),null,2));
