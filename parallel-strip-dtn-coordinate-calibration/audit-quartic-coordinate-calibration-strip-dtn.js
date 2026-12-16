"use strict";
function gcd(a,b){return b?gcd(b,a%b):(a<0n?-a:a);}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}if(!b)throw Error("zero divisor");let g=gcd(a,b);return [a/g,b/g];}
const z=Q(0),one=Q(1), add=([a,b],[c,d])=>Q(a*d+b*c,b*d), mul=([a,b],[c,d])=>Q(a*c,b*d), neg=([a,b])=>[-a,b], sub=(a,b)=>add(a,neg(b)), div=([a,b],[c,d])=>Q(a*d,b*c), eq=([a,b],[c,d])=>a===c&&b===d;
const pow=(a,n)=>n?mul(a,pow(a,n-1)):one;
const get=(A,i)=>A[i]??z;
const times=(A,B,N)=>Array.from({length:N+1},(_,j)=>A.slice(0,j+1).reduce((s,a,i)=>add(s,mul(a,get(B,j-i))),z));
const diff=A=>A.slice(1).map((a,j)=>mul(a,Q(j+1)));
const invert=(A,N)=>{const B=[div(one,A[0])];for(let j=1;j<=N;j++){let v=z;for(let k=1;k<=j;k++)v=add(v,mul(get(A,k),B[j-k]));B[j]=div(neg(v),A[0]);}return B;};
const scale=(A,a)=>A.map((x,j)=>mul(x,pow(a,j)));
function schwarz(P){const inv=invert(diff(P),2), a=times(diff(diff(P)),inv,2), b=times(diff(diff(diff(P))),inv,2), a2=times(a,a,2);return b.map((x,j)=>sub(x,mul(Q(3,2),a2[j])));}
function layer(theta,N){
 let f=1n;
 const A=Array.from({length:N+1},(_,j)=>{if(j)f*=BigInt(2*j)*BigInt(2*j+1);return div(pow(theta,j),Q(f));});
 return invert(times(A,A,N),N);
}
function sums(A,W,N){return Array.from({length:N+1},(_,k)=>A.reduce((a,x,i)=>add(a,mul(W[i],pow(x,k))),z));}
function assertion(c,m){if(!c)throw Error(m);}
function solve(H,B){
 const A=H.map((row,i)=>[...row,B[i]]), m=B.length;
 for(let i=0;i<m;i++){
  const piv=A[i][i]; assertion(piv[0]!==0n,"pivot");
  for(let k=i;k<=m;k++)A[i][k]=div(A[i][k],piv);
  for(let j=0;j<m;j++) if(i!==j){const a=A[j][i];for(let k=i;k<=m;k++)A[j][k]=sub(A[j][k],mul(a,A[i][k]));}
 }
 return A.map(row=>row[m]);
}
// Laurent coefficients generated only by the sinh Taylor series.
const coeff=layer(one,11);assertion(eq(coeff[1],Q(-1,3))&&eq(coeff[2],Q(1,15))&&eq(coeff[3],Q(-2,189)),"strip series");
let polynomials=0,moments=0;
for(let j=1;j<=36;j++){
 const P=[Q(1,7),Q(j%2?j:-j,3),Q(j%3-1),Q(2-j,7),Q(j,11),Q(2*j-5,3)];
 const m=1+j%5, T=Array.from({length:m},(_,k)=>Q(1+k+j,1+j%4)), W=T.map((_,k)=>Q(k+j+1,2*k+7));
 const A=sums(T,W,2*m-1), C=A[0], D=mul(Q(-1,3),A[1]??sums(T,W,2)[1]), E=mul(Q(1,15),sums(T,W,2)[2]);
 const PV=scale(P,Q(-1,2)), PW=scale(P,Q(1,2)), spread=PW.map((p,k)=>sub(p,PV[k]));
 const derivs=times(scale(diff(P),Q(-1,2)),scale(diff(P),Q(1,2)),4);
 const base=times(derivs,invert(times(spread.slice(1),spread.slice(1),4),4),4);
 // pulled regular part; multiplied by z^2 in the normalized Laurent series.
 const physical2=times(spread,spread,2);
 const rem=times(derivs.slice(0,3),physical2.map((v,i)=>i?mul(v,E):D),2);
 const e=sub(add(mul(C,base[4]),rem[2]),z), d=add(mul(C,base[2]),rem[0]);
 const S=schwarz(P), a=P[1], b=mul(Q(2),P[2]), c=mul(Q(6),P[3]);
 const dd=add(mul(Q(1,3),mul(C,S[2])),mul(Q(2),mul(D,add(mul(b,b),mul(a,c)))));
 const residual=sub(sub(e,mul(dd,Q(1,40))),div(mul(Q(3,5),mul(d,d)),C));
 const expected=mul(pow(a,4),sub(E,div(mul(Q(3,5),mul(D,D)),C)));
 assertion(eq(base[0],one)&&eq(residual,expected),"coordinate residual");polynomials++;
 const layers=T.map(t=>layer(t,2*m-1));
 const apparent=A.map((a,k)=>div(layers.reduce((s,L,i)=>add(s,mul(W[i],L[k])),z),coeff[k]));
 assertion(apparent.every((x,k)=>eq(x,A[k])),"moments");
 const H=Array.from({length:m},(_,r)=>Array.from({length:m},(_,s)=>apparent[r+s]));
 const p=solve(H,Array.from({length:m},(_,r)=>neg(apparent[r+m]))).concat([one]);
 assertion(T.every(x=>eq(p.reduce((s,a,k)=>add(s,mul(a,pow(x,k))),z),z)),"annihilator roots");
 const IW=solve(Array.from({length:m},(_,k)=>T.map(x=>pow(x,k))),apparent.slice(0,m));
 assertion(IW.every((x,k)=>eq(x,W[k])),"weights");
 moments+=A.length;
}
const sig=sums([Q(1),Q(2),Q(3)],[Q(3,8),Q(3,4),Q(-1,8)],3);
assertion(sig.every((x,k)=>eq(x,[one,Q(3,2),Q(9,4),Q(3)][k])),"signed moments");
console.log({exactPolynomialCharts:polynomials,exactMomentOrdersChecked:moments,independentRuns:36,exactSignedMoments:sig.map(x=>x.map(String).join("/"))});
