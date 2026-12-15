'use strict';
// Independent exact rational input generator + interval unit-normal propagation.
// At a near-closing test point, checks every non-edge vertex is strictly left.
const assert=(x,m)=>{if(!x)throw Error(m)};
const abs=z=>z<0n?-z:z;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n,'q divisor');if(b<0n){a=-a;b=-b};const d=gcd(a,b);return [a/d,b/d]}
const Q=q(1), A=(x,y)=>q(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),N=x=>[-x[0],x[1]],S=(x,y)=>A(x,N(y)),M=(x,y)=>q(x[0]*y[0],x[1]*y[1]),D=(x,y)=>q(x[0]*y[1],x[1]*y[0]),lt=(x,y)=>x[0]*y[1]<x[1]*y[0],sq=x=>M(x,x);
const R=([a,b],[c,d])=>[S(M(a,c),M(b,d)),A(M(a,d),M(b,c))],conj=([x,y])=>[x,N(y)];
const rt=(x)=>[D(S(Q,sq(x)),A(Q,sq(x))),D(M(q(2),x),A(Q,sq(x)))];
const equal=(x,y)=>!lt(x,y)&&!lt(y,x);
function rootDyad(a,s){
 let l=q(1,2),r=q(2),count=0;
 assert(lt(sq(l),a)&&lt(a,sq(r)),'root bracket');
 while(lt(D(s,q(1000)),S(r,l))){
   const m=D(A(l,r),q(2));
   if(lt(sq(m),a))l=m;else r=m;
   count++;
 }
 return [D(A(l,r),q(2)),count]
}
const P=1n<<8192n;
const floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b);
const i=x=>[floor(P*x[0],x[1]),ceil(P*x[0],x[1])], O=i(Q),Z=i(q(0));
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-b,-a], sub=(a,b)=>add(a,neg(b));
const range=x=>[x.reduce((a,b)=>a<b?a:b),x.reduce((a,b)=>a>b?a:b)];
function mul([a,b],[c,d]){const z=range([a*c,a*d,b*c,b*d]);return [floor(z[0],P),ceil(z[1],P)]}
function div([a,b],[c,d]){
 assert(c>0n,'i divisor');const z=[[a,c],[a,d],[b,c],[b,d]];
 return [range(z.map(([u,v])=>floor(P*u,v)))[0],range(z.map(([u,v])=>ceil(P*u,v)))[1]];
}
function isqrt(x){assert(x>=0n,'square root domain');if(x<2n)return x;
 let p=1n<<BigInt((x.toString(2).length+1)>>1);while(true){const y=(p+x/p)>>1n;if(y>=p)return p;p=y}
}
const sqrt=([a,b])=>[isqrt(a*P),isqrt(b*P)+1n], sqi=x=>mul(x,x), below=(x,y)=>x[1]<y[0], overlaps=(x,y)=>!below(x,y)&&!below(y,x);
const cross=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])), diff=(a,b)=>[sub(a[0],b[0]),sub(a[1],b[1])];
const vi=v=>v.map(i);
const spinToEnd=([x,y],[c,s])=>[add(mul(x,c),mul(y,s)),sub(mul(y,c),mul(x,s))];
function normal(x,c,sign){
 const k=div(x,c),a=sqrt(sub(O,sqi(k)));
 return [k,sign>0?a:neg(a)]
}
let curveChecks=0,signChecks=0,masks=0,hits=0,misses=0,turnFaces=0,ratChecks=0,precision=0,closed=0;
function run(w,B){
 const n=w.length,sum=w.reduce((a,b)=>a+b,0n),t=q(1,100*n),
  C=q(1,(BigInt(100*n)*(sum+1n))**100n),e=sq(C);
 const half=rt(t),bb=R(half,half),dd=rt(D(t,q(2))),rhoHalf=rt(D(C,q(1024))),rr=R(rhoHalf,rhoHalf),s=M(C,rr[1]);
 const a1=D(bb[1],R(bb,conj(dd))[1]),a0=D(bb[1],R(bb,dd)[1]),D0=M(e,A(M(a0,q(sum)),M(S(a1,a0),q(B))));
 let x=rhoHalf;for(let j=0;j<4*n-2;j++)x=R(x,half);
 const AA=[N(x[0]),x[1]],mid=D(C,q(2));
 const Q2=(x,y)=>S(A(sq(x),sq(y)),M(q(2),M(AA[0],M(x,y))));
 const [l,lp]=rootDyad(Q2(Q,mid),s),[r,rp]=rootDyad(Q2(A(Q,D0),A(mid,M(s,q(3,5)))),s);precision=Math.max(precision,lp,rp);
 const angles=[...Array(4*n-2).fill(bb),AA,rr,AA];
 const rays=[[Q,q(0)]];for(const v of angles)rays.push(R(rays.at(-1),v));
 assert(equal(rays.at(-1)[0],Q)&&equal(rays.at(-1)[1],q(0)),'exact fan closure');rays.pop();
 for(const [u,v] of rays){assert(equal(A(sq(u),sq(v)),Q),'rational unit');ratChecks++}
 const g=vi(bb),cap=vi(rr),a=vi(AA),L=i(l),Rr=i(r),CI=i(C),cs=i(D(Q,dd[0])),con=i(D(Q,half[0])),si=i(s);
 const F=(Q,x)=>add(mul(a[0],x),sqrt(sub(sqi(Q),sqi(mul(a[1],x)))));
 function state(z,mask,doSigns){
   const Yp=mul(CI,z);let X=F(L,Yp),out=[X],prev=null;
   const edge=(C,sign,check)=>{
     const h=normal(X,C,sign);
     if(doSigns&&prev){
       assert(below(Z,cross(prev,h)),'chosen convex continuation');signChecks++;
       if(check==='forced'){assert(below(cross(prev,normal(X,C,-sign)),Z),'bad branch excluded');signChecks++;}
       if(check==='flat'){assert(overlaps(cross(prev,normal(X,C,-sign)),Z),'reflection alternate flat enclosure');signChecks++}
     }
     prev=spinToEnd(h,g); X=mul(C,prev[0]);out.push(X);
   };
   for(let j=0;j<n;j++){
     edge(cs,mask>>j&1?1:-1,'free');
     edge(i(A(D(Q,dd[0]),M(e,q(w[j])))),1,'forced');
     if(j<n-1){
       const start=X;edge(con,1,'forced');edge(con,1,'flat');assert(overlaps(start,X),'connector enclosure');
       X=start;out[out.length-1]=X; // algebraic identity of double reflection.
     }
   }
   const Y=F(Rr,X), cpl=mul(CI,spinToEnd(normal(Yp,CI,1),cap)[0]);
   return {cmp:sub(Y,cpl),yDiff:sub(Y,Yp),out:[...out,Y,Yp]};
 }
 const left=q(1,4),right=q(9,10);
 for(let mask=0;mask<(1<<n);mask++){
   masks++;const tot=w.reduce((s,u,j)=>s+(mask>>j&1?u:0n),0n),hit=tot===B;
   const res=[left,q(1,2),right].map(z=>state(i(z),mask,true));curveChecks+=3;
   if(hit){
     hits++;
     assert(below(res[0].cmp,Z)&&below(Z,res[2].cmp),'strict IVT bracket');
   } else {
     misses++;
     const bound=mul(si,i(q(2)));
     for(const u of res)assert(below(bound,u.yDiff)||below(u.yDiff,neg(bound)),'miss outside cap');
   }
 }
 const first=Array.from({length:1<<n},(_,k)=>k).find(m=>w.reduce((s,u,j)=>s+(m>>j&1?u:0n),0n)===B);
 if(first!==undefined){
   let l=left,r=right;
   for(let z=0;z<36;z++){
     const m=D(A(l,r),q(2)),f=state(i(m),first,false).cmp;
     if(below(f,Z))l=m;else if(below(Z,f))r=m;else break;
   }
   const rp=state(i(D(A(l,r),q(2))),first,false).out;
   const vertices=rays.map((u,j)=>vi(u).map(v=>div(v,rp[j])));
   assert(vertices.length===rp.length,'labels');
   for(let j=0; j<vertices.length; j++){
     const k=(j+1)%vertices.length, V=vertices[j],E=diff(vertices[k],V);
     assert(below(Z,cross(E,diff([Z,Z],V))),'origin strict');turnFaces++;
     for(let h=0;h<vertices.length;h++)if(h!==j&&h!==k){
       assert(below(Z,cross(E,diff(vertices[h],V))),'other vertex strict left near the closing root');turnFaces++;
     }
   }
   closed++;
 }
}
for(const [w,B] of [[[1n,2n],0n],[[1n,2n],3n],[[2n,4n],3n],[[1n,2n,3n],3n],[[3n,3n,7n,13n],6n],[[21n,(1n<<18n)+7n],21n]])run(w,B);
console.log(JSON.stringify({masks,hits,misses,curveChecks,signChecks,turnFaces,ratChecks,precision,closed}));
