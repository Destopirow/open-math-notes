// Run with Node.js. Independent q=3,4 adjacent-rank replay and exact tail constants.
// N=160; fixed-point scale 10^32; z ∂/∂z recurrence for H; geometric beta convolution.
// The first differences are audited for k=1..54 (q=3), k=1..44 (q=4).
// The companion rational check verifies the stated majorants at |z|=14/5.
console.log(JSON.stringify((()=>{
'use strict';
const P=10n**32n,N=160,Z=8192n,K=55;
const ok=x=>{if(!x)throw Error('assert')};
const floor=(x,y)=>(x-(x<0n ? y-1n:0n))/y;
const ceil=(x,y)=>-floor(-x,y);
const frac=(x,y)=>[floor(P*x,y),ceil(P*x,y)];
const zero=()=>[0n,0n];
const exact=x=>[P*x,P*x];
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const div=(a,y)=>[floor(a[0],y),ceil(a[1],y)];
const prod=(a,b)=>{let l=a[0]*b[0],u=l;for(const x of a)for(const y of b){const t=x*y;if(t<l)l=t;if(t>u)u=t;}return [l,u];};
const vec=(n,init)=>Array.from({length:n},init);
ok(11n**9n<10n**4n*4n**9n);
ok(64n**55n<3n*63n**55n);
ok(5760000n*2n**161n*10n**21n<3n**161n);
const tail=P/10n**21n;
const V=vec(N+1,()=>vec(K+1,zero)); V[0][0]=exact(1n);
for(let d=1;d<=N;d++){
 const powers=vec(K+1,(_,k)=>frac(1n,BigInt(d)**BigInt(k)));
 for(let k=0;k<=K;k++){
  let a=zero();for(let j=0;j<=k;j++)a=sum(a,prod(powers[j],V[d-1][k-j]));
  V[d][k]=div(a,P);
 }
}
const z=vec(K+1,(_,k)=>{
 if(!k)return zero();const n=BigInt(k);let a=zero();
 for(let j=1n;j<=Z;j++)a=sum(a,frac(1n,j**(n+1n)));
 return [a[0]+floor(P,n*(Z+1n)**n)-tail,a[1]+ceil(P,n*Z**n)+tail];
});
function solve(q,bot,crit){
 const qs=vec(N+1,(_,i)=>BigInt(q)**BigInt(i));
 const cnt=qs.slice();cnt[0]=0n;
 for(let d=1;d<=N;d++)for(let m=d+d;m<=N;m+=d)cnt[m]-=cnt[d];
 const L=vec(crit+1,()=>[]);
 for(let d=2;d<=N;d++)L[1].push([d,frac(cnt[d]-qs[d],BigInt(d)*qs[d])]);
 for(let j=2;j<=crit;j++)for(let d=1;j*d<=N;d++)L[j].push([j*d,frac(cnt[d],BigInt(d)*qs[j*d])]);
 const A=vec(crit+1,()=>vec(N+1,zero));A[0][0]=exact(1n);
 for(let k=1;k<=crit;k++){
  for(let m=k;m<=N;m++){
   let a=zero();
   for(let j=1;j<=k;j++){
    for(const [d,c] of L[j]){
     if(m-d<k-j)break;
     if(!A[k-j][m-d].some(x=>x))continue;
     a=sum(a,prod(c,A[k-j][m-d]));
    }
   }
   A[k][m]=div(a,P*BigInt(k));
  }
 }
 const S=vec(crit+1,(_,k)=>{
  if(!k)return zero();let result=z[k].slice();
  for(let d=1;d<=N;d++){
   let a=zero();
   for(let j=1;j<=k&&j<=d;j++)a=sum(a,prod(A[j][d],V[d][k-j]));
   result=sum(result,div(a,P*BigInt(d)));
  }
  return result;
 });
 const minima=[null,null];
 for(let k=1;k<crit;k++){
  const up=k>=bot,i=Number(up);
  const gap = up ? S[k+1][0]-S[k][1] : S[k][0]-S[k+1][1];
  if(gap<=0n)throw Error('nonpositive q='+q+' k='+k+' '+gap);
  if(minima[i]===null || gap<minima[i].gap)minima[i]={k,gap};
 }
 return {q,crit,minima:minima.map(({k,gap})=>[k,String(gap)]),denominator:String(P)};
}
return [solve(3,6,55),solve(4,9,45)];
})()));
console.log((()=>{
'use strict';
const g=(x,y)=>{if(x<0n)x=-x;while(y){const t=x%y;x=y;y=t;}return x;};const norm=(a,b)=>{const d=g(a,b);return[a/d,b/d]};const Q=(a,b=1)=>[BigInt(a),BigInt(b)];
const add=(a,b)=>norm(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]], div=(a,b)=>[a[0]*b[1],a[1]*b[0]];
const pow=(a,n)=>[a[0]**BigInt(n),a[1]**BigInt(n)], inv=a=>[a[1],a[0]];
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const ok=x=>{if(!x)throw Error('analytic audit failure')};
const one=Q(1),zero=Q(0), r=Q(14,5);
const exp=x=>{
 if(x[0]<0n){const [l,u]=exp(neg(x));return [inv(u),inv(l)];}
 let s=one,t=one;
 for(let j=1;j<=24;j++){ t=div(mul(t,x),Q(j));s=add(s,t); }
 const next=div(mul(t,x),Q(25)), ratio=div(x,Q(26));ok(lt(ratio,one));
 return [s,add(s,div(next,sub(one,ratio)))];
};
const scalar=Q(8,5);ok(lt(pow(scalar,14),pow(Q(4),5)));
ok(lt(div(r,mul(sub(one,mul(div(r,Q(3)),Q(3,8))),Q(5,8))),Q(7)));
ok(lt(mul(Q(21,8),pow(Q(11,4),3)),Q(100)));
for(const [q,lo,hi,H,A,B,M,k,L] of [[3,40546,40547,2600,44,650,80000000,55,Q(1)],[4,28768,28769,34,9,37,100000,45,Q(19,500)]]){
 const qI=Q(q), lg=[Q(lo,100000),Q(hi,100000)], t=Q(1,2*q-1);
 let s=zero;
 for(let j=0;j<12;j++)s=add(s,mul(Q(2,2*j+1),pow(t,2*j+1)));
 const rem=div(mul(Q(2,25),pow(t,25)),sub(one,pow(t,2)));
 ok(lt(lg[0],s));ok(lt(add(s,rem),lg[1]));
 const T=Q(q,(q-1)**2), x=div(r,qI), b=div(r,Q(q*q));
 const F=div(pow(r,2),sub(one,b));
 const hExp=add(add(neg(r),mul(r,T)),mul(div(F,Q(2)),sub(lg[1],Q(1,q))));
 ok(lt(mul(pow(inv(sub(one,x)),q),exp(hExp)[1]),Q(H)));
 const g1=add(add(mul(qI,div(pow(x,2),sub(one,x))),mul(r,T)),mul(F,Q(1,q*(q-1))));
 ok(lt(g1,Q(A)));
 const g2=add(add(mul(qI,sub(div(x,pow(sub(one,x),2)),x)),mul(mul(r,T),div(sub(Q(2),Q(1,q)),pow(sub(one,Q(1,q)),2)))),mul(mul(F,div(sub(Q(2),b),sub(one,b))),sub(T,Q(1,q))));
 ok(lt(g2,Q(B)));
 const gp=add(Q(A),r), gpp=add(Q(B),div(r,Q(4)));
 let R=div(mul(Q(4*H),add(pow(gp,2),gpp)),mul(Q(2),sub(Q(3),r)));
 R=add(R,div(Q(H+1),sub(r,one)));
 R=add(R,div(mul(Q(8*H),gp),sub(r,Q(2))));
 ok(lt(add(R,Q(101)),Q(M)));
 const hLow=mul(pow(Q(q,q-2),q),exp(sub(Q(-2),mul(Q(q,q-1),lg[1])))[0]);
 const hMark=q===3?Q(195,100):Q(14,10);
 ok(lt(hMark,hLow));
 let C=Q(5,9);
 if(q===3) {
  const deficit=sub(T,add(add(Q(1,3),Q(2,9)),Q(1,27)));
  ok(lt(deficit,Q(158,1000)));
  C=sub(sub(sub(sub(Q(2),Q(1,7)),Q(1,25)),Q(7,79)),deficit);
  ok(lt(Q(156,100),C));
 }
 ok(lt(L,mul(hMark,div(sub(mul(Q(2),C),one),Q(4)))));
 ok(lt(mul(mul(Q(M),add(one,inv(r))),pow(div(Q(2),r),k)),L));
}
return 'exact rational bounds verified for both fields';
})());
