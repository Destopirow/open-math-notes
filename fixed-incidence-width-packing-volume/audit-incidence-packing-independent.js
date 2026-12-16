'use strict';
const check=(x,s)=>{if(!x)throw Error(s)};
const rg=n=>Array.from({length:n},(_,i)=>BigInt(i+1));
const ceil=(p,q)=>(p+q-1n)/q;
const triangle=M=>{
 let c=0n;for(const x of rg(M))for(const y of rg(M))for(const z of rg(M))
 if(x+y<=M&&y+z<=M&&z+x<=M)c++;
 return c;
};
check(triangle(4)===11n,'unit triangle');
function normalized2(M){
 let c=0n;
 for(const x of rg(M))for(const y of rg(M)) if(ceil(2n*BigInt(M),3n)*x+BigInt(M)*y<=BigInt(M)**2n)c++;
 return c;
}
check(normalized2(5)===11n,'noninteger coefficient rounding');
const M=41, B=1n<<90n, c=normalized2(M), den=BigInt(M)**2n*B;
// Integrating 1-(2/3)y_0 over [0,1] and changing variable x_0=2^-90 y_0 gives 2/(3*2^90).
check(c*3n*B<=2n*den,'overshoot');
check(c*15n*B>=8n*den,'below 4/5 of exact volume');
// A real two-branch join with bag {r0,x0}; local rows r1,r2 impose x0+xj<=1.
// Branch j's forgotten xj is counted, but shared x0 is conditioned, not counted.
// r0 has coefficients (2/3,1,1); its x0 edge is assigned to the left only.
function compareJoin(m){
 const X=rg(m),M=BigInt(m),A=ceil(2n*M,3n),lim=M*M;
 let expected=0n,count=0n,duplicate=0n;
 for(const a of X){
  const left=new Map(),right=new Map();
  for(const z of X)if(a+z<=M){
   const b=M*z, l=A*a+b;
   if(l<=lim)left.set(l,1n+(left.get(l)??0n));
   if(b<=lim)right.set(b,1n+(right.get(b)??0n));
  }
  for(const [b,x] of left)for(const [d,y] of right){
   if(b+d<=lim)count+=x*y;
   if(b+d+A*a<=lim)duplicate+=x*y;
  }
  for(const b of X)for(const d of X)if(a+b<=M&&a+d<=M&&A*a+M*b+M*d<=lim)expected++;
 }
 check(count===expected,'join miscounts');
 return [m,Number(expected),Number(duplicate)];
}
const joins=[4,5,7,9].map(compareJoin);
check(joins.every(([,good,dup])=>good>dup),'fixture does not catch duplicated shared edge');
console.log(JSON.stringify({triangle:[11,64],tiny:M+' '+c+'/'+den,rounded2At5:[11,25],joinCorrectVsDuplicated:joins}));
