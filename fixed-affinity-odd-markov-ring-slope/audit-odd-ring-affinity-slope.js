"use strict";
const ok=(b,s)=>{if(!b)throw Error(s)};
const hcf=(a,b)=>b?hcf(b,a%b):a;
const R=(a,b=1)=>{a=BigInt(a);b=BigInt(b);ok(b!==0n,"nonzero denominator");
 if(b<0n){a=-a;b=-b}const d=hcf(a<0n?-a:a,b);return[a/d,b/d]};
const [Z,O]=[R(0),R(1)];
const ad=([a,b],[c,d])=>R(a*d+b*c,b*d), ng=([a,b])=>[-a,b], su=(a,b)=>ad(a,ng(b));
const mu=([a,b],[c,d])=>R(a*c,b*d), dv=([a,b],[c,d])=>R(a*d,b*c);
const lt=([a,b],[c,d])=>a*d<b*c, eq=([a,b],[c,d])=>a===c&&b===d, le=(a,b)=>!lt(b,a), ar=a=>lt(a,Z)?ng(a):a;
const sum=v=>v.reduce(ad,Z), prod=v=>v.reduce(mu,O);
const mat=(n,m,f=(i,j)=>Z)=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>f(i,j)));
const eye=n=>mat(n,n,(i,j)=>i===j?O:Z), lin=(a,b,f)=>a.map((u,i)=>u.map((x,j)=>f(x,b[i][j])));
const mm=(a,b)=>mat(a.length,b[0].length,(i,j)=>sum(a[i].map((x,k)=>mu(x,b[k][j]))));
const part=(a,I,J)=>I.map(i=>J.map(j=>a[i][j]));
const same=(a,b,msg)=>a.forEach((u,i)=>u.forEach((x,j)=>ok(eq(x,b[i][j]),msg)));
const inv=a=>{
 const n=a.length,t=a.map((u,i)=>u.concat(eye(n)[i]));
 for(let k=0;k<n;k++){
   const j=t.findIndex((u,j)=>j>=k&&!eq(u[k],Z));ok(j!==-1,"invertible");
   [t[k],t[j]]=[t[j],t[k]];const f=t[k][k];t[k]=t[k].map(v=>dv(v,f));
   for(let i=0;i<n;i++)if(i!==k){const c=t[i][k];t[i]=t[i].map((v,q)=>su(v,mu(c,t[k][q])))}
 }
 return t.map(u=>u.slice(n));
};
const ring=(p,q,hold=true)=>{
 const n=p.length;
 return mat(n,n,(i,j)=>j===(i+1)%n?p[i]:j===(i+n-1)%n?q[i]:i===j&&hold?su(O,ad(p[i],q[i])):Z);
};
let old=0, degen=0, ratioHi, ratioLo;
for(let m=2;m<=12;m++) for(const h of [R(1,7),R(3,8),R(4,5)]){
 const N=2*m+1, a=j=>2*j+1, b=j=>2*j+2, plus=ad(O,h), minus=su(O,h);
 const p0=Array(N).fill(Z), dp=Array(N).fill(Z);p0[0]=R(1,2);
 for(let j=0;j<m;j++){p0[a(j)]=O;dp[a(j)]=mu(R(j===0?-2:-1),minus);dp[b(j)]=mu(R(j===m-1?2:1),plus)}
 const P0=ring(p0,p0.map(v=>su(O,v)),false), D=ring(dp,dp.map(ng),false);
 const emb=mat(N,m,(i,j)=>i===a(j)?O:i===b(j)?ng(O):i===0&&j===0?R(-1,2):i===0&&j===m-1?R(1,2):Z);
 const left=mat(m,N,(j,i)=>i===a(j)?R(1,2):i===b(j)?R(-1,2):Z);
 const U=mat(m,m,(i,j)=>j===i+1?O:i===m-1&&j===0?ng(O):Z);
 const B=mat(m,m,(i,j)=>su(su(i===j?O:Z,mu(mu(R(1,2),plus),U[i][j])),mu(mu(R(1,2),minus),U[j][i])));
 same(mm(left,emb),eye(m),"dual dimer embeddings");
 same(mm(P0,emb),emb.map(u=>u.map(ng)),"right dimer eigenvectors");
 same(mm(left,P0),left.map(u=>u.map(ng)),"left dimer eigenvectors");
 same(mm(mm(left,D),emb),B,"exact first-order splitting, including m=2");
 const eps=R(1,7+m), p=p0.map((v,i)=>ad(v,mu(eps,dp[i])));
 ok(p.every(v=>lt(Z,v)&&lt(v,O)),"positive rates");
 const known=prod([prod(Array(m).fill(dv(plus,minus))),dv(su(O,mu(mu(R(2),eps),minus)),su(O,mu(mu(R(2),eps),plus))),prod(Array(m-1).fill(dv(su(O,mu(eps,minus)),su(O,mu(eps,plus)))))]);
 ok(eq(dv(prod(p),prod(p.map(v=>su(O,v)))),known),"exact old affinity identity");
 old++;
}
for(const den of [8,12,16,24,32,64,128,256,512,1024]){
 const s=R(1,den), d=su(O,s), ss=mu(s,s), p=[d,mu(R(2),ss),d,s,R(1,2)],q=[ss,d,s,d,R(1,2)];
 const P=ring(p,q), I=[0,2], J=[[1],[3,4]], A=mat(5,5,(i,j)=>ad(i===j?O:Z,(i+j)%2?ng(P[i][j]):P[i][j]));
 ok(eq(dv(prod(p),prod(q)),R(2)),"exact fixed original affinity");
 const whole=(xi)=>{const T=J.flat(),H=inv(part(A,T,T).map((u,i)=>u.map((v,j)=>i===j?su(v,xi):v)));
   return lin(part(A,I,I),mm(mm(part(A,I,T),H),part(A,T,I)),su);};
 const arc=J.map(j=>{const H=inv(part(A,j,j));return mm(mm(part(A,I,j),H),part(A,j,I))});
 const u=[arc[0][0][1],arc[0][1][0],ng(arc[1][1][0]),ng(arc[1][0][1])];
 ok(u.every(a=>lt(Z,a)),"distinct arcs positive after sign repair");
 ok(eq(dv(mu(u[0],u[2]),mu(u[1],u[3])),R(2)),"exact conserved effective affinity");
 const M=whole(Z);
 ok(eq(M[0][1],su(u[3],u[0]))&&eq(M[1][0],su(u[2],u[1])),"opposite-sign arc summation");
 const out=[ad(u[0],u[3]),ad(u[2],u[1])], bal=dv(out[0],out[1]);
 ok(lt(s,bal)&&lt(bal,mu(R(2),s)),"stationary mass degenerates linearly");ratioHi=dv(bal,s);
 if(!ratioLo)ratioLo=ratioHi;
 const pi=[dv(O,ad(O,bal)),dv(bal,ad(O,bal))];
 const traffic=(a,b,i,j)=>{const f=mu(pi[i],a),g=mu(pi[j],b);ok(le(g,f)&&le(f,mu(R(2),g)),"bounded local force");return su(f,g)};
 ok(eq(traffic(u[0],u[1],0,1),traffic(u[2],u[3],1,0)),"parallel-arc currents");
 const diag=[su(M[0][0],out[0]),su(M[1][1],out[1])];
 ok(diag.every(a=>le(Z,a)),"nonnegative killing");
 const Q=ring([u[0],u[2],u[0],u[2]],[u[3],u[1],u[3],u[1]],false).map((r,i)=>r.map((v,j)=>i===j?ng(out[i%2]):v));
 const W=mat(4,2,(i,j)=>i%2===j?(i<2?O:ng(O)):Z);
 const Ls=mat(2,2,(i,j)=>i===j?ng(out[i]):ng(M[i][j]));
 same(mm(Q,W),mm(W,Ls),"simple four-cycle lift intertwines");
 const lpi=[pi.map(v=>mu(R(1,2),v)).concat(pi.map(v=>mu(R(1,2),v)))];
 same(mm(lpi,Q),mat(1,4),"lift stationarity");
 ok(eq(dv(prod([u[0],u[2],u[0],u[2]]),prod([u[1],u[3],u[1],u[3]])),R(4)),"double affinity");
 const T=J.flat(), H=inv(part(A,T,T)), der=mm(mm(part(A,I,T),mm(H,H)),part(A,T,I)).map(r=>r.map(ng));
 const xi=dv(s,R(4)), at=whole(xi);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   const E=dv(su(su(at[i][j],M[i][j]),i===j?mu(xi,der[i][j]):Z),xi);
   if(i===j)ok(le(der[i][j],Z)&&le(ar(E),mu(R(4),xi)),"diagonal derivative and relative error");
   else {
     const q1=mu(u[0],u[1]),q2=mu(u[2],u[3]),u2=mu(R(32),ad(q1,q2));
     ok(le(mu(dv(pi[i],pi[j]),mu(E,E)),u2),"vanishing weighted relative off-diagonal error");
   }
 }
 degen++;
}
console.log({priorDimerMatrices:old,degeneratingStationaryMassCases:degen,initialMassRatioDivideS:ratioLo.join("/"),finalMassRatioDivideS:ratioHi.join("/")});
