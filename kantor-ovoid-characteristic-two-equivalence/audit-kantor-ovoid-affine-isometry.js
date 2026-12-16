"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)};
const vadd=(x,y,add)=>x.map((a,i)=>add(a,y[i]));
const ring=(plus,times,one,zero)=>{
 const A=(...a)=>a.reduce(plus,zero), M=(...a)=>a.reduce(times,one);
 const sq=a=>M(a,a), cu=a=>M(a,a,a), sc=(a,u)=>u.map(x=>M(a,x));
 const dot=(a,b)=>A(...a.map((x,i)=>M(x,b[i])));
 const H=(y,z)=>A(sq(y),M(y,z),sq(z));
 const base=([x,y,z])=>[A(x,H(y,z)),A(cu(y),cu(z),M(x,z)),A(cu(z),M(sq(y),z),M(y,sq(z)),M(x,y))];
 const eq16=([x,y,z],[C,D,d,c,b])=>{
  const h=A(C,D);
  return [A(x,sq(y),sq(z),M(y,z),M(d,y),M(c,z)),
    A(cu(y),cu(z),M(C,sq(y)),M(h,sq(z)),M(x,z),M(d,x),M(sq(C),y),M(b,z)),
    A(cu(z),M(sq(y),z),M(y,sq(z)),M(h,sq(y)),M(D,sq(z)),M(x,y),M(c,x),M(b,y),M(sq(D),z))];
 };
 const shear=(u,[e,f,g])=>[A(M(e,u[1]),M(f,u[2])),A(M(e,u[0]),M(g,u[2])),A(M(f,u[0]),M(g,u[1]))];
 const pars=([C,D,d,c,b])=>{const h=A(C,D), s=[zero,C,h];
    return {s,t:base(s),k:[A(d,h),A(c,C),A(b,sq(h))]};};
 const predicted=(u,{s,t,k})=>vadd(vadd(base(vadd(u,s,plus)),t,plus),shear(u,k),plus);
 const graph=(u,y)=>[one,...u,...y,dot(u,y)];
 const Q=([a,x,y,z,U,V,W,b])=>A(M(a,b),M(x,U),M(y,V),M(z,W));
 const trans=([a,x,y,z,X,Y,Z,b],{s,t})=>{
    const u=[x,y,z],v=[X,Y,Z];
    return [a,...vadd(u,sc(a,s),plus),...vadd(v,sc(a,t),plus),
    A(b,dot(u,t),dot(v,s),M(a,dot(s,t)))];};
 const sh8=([a,x,y,z,X,Y,Z,b],k)=>[a,x,y,z,...vadd([X,Y,Z],shear([x,y,z],k),plus),b];
 const norm=(u,[U,V,W])=>{
  const h=H(V,W),L=A(U,M(u[1],A(V,W)),M(u[2],W));return A(sq(L),M(L,h),sq(h));};
 return {A,M,dot,H,base,eq16,pars,shear,predicted,graph,Q,trans,sh8,norm};
};
// Exact polynomial arithmetic over F_2, keyed by monomial exponents in base 16.
function sym(){
 const add=(a,b)=>{const s=new Set(a);for(const k of b){if(s.has(k))s.delete(k);else s.add(k);}return s};
 const mul=(a,b)=>{const s=new Set;for(const x of a)for(const y of b){const t=x+y;if(s.has(t))s.delete(t);else s.add(t);}return s;};
 const z=new Set,o=new Set([0]),V=k=>new Set([16**k]),E=(a,b)=>add(a,b).size===0;
 let P=ring(add,mul,o,z);
 const u=[V(0),V(1),V(2)],foo=[V(3),V(4),V(5),V(6),V(7)],pars=P.pars(foo);
 ok(P.eq16(u,foo).every((p,i)=>E(p,P.predicted(u,pars)[i])),"symbolic coefficient elimination");
 const d=[V(3),V(4),V(5)];
 ok(E(P.dot(d,vadd(P.base(u),P.base(vadd(u,d,add)),add)),P.norm(u,d)),"symbolic polar identity");
 const g=[V(0),V(1),V(2),V(3),V(4),V(5),V(6),V(7)];
 const s=[V(8),V(9),V(10)],t=[V(11),V(12),V(13)],k=[V(8),V(9),V(10)];
 ok(E(P.Q(g),P.Q(P.trans(g,{s,t}))),"symbolic quadratic translation");
 ok(E(P.Q(g),P.Q(P.sh8(g,k))),"symbolic quadratic shear");
 return 6;
}
function finite(n,poly){
 const add=(a,b)=>a^b;
 function rawMul(a,b){let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&n)a^=poly;}return r;}
 const I=Array.from({length:n},(_,i)=>i),table=I.map(a=>I.map(b=>rawMul(a,b)));
 const mul=(a,b)=>table[a][b];
 const P=ring(add,mul,1,0), E=(a,b)=>a.every((x,i)=>x===b[i]);
 for(let a=1;a<n;a++)ok(I.some(b=>mul(a,b)===1),"not a field");
 const tuples=(len,N)=>Array.from({length:N},(_,j)=>Array.from({length:len},()=>{let x=j%n;j=Math.floor(j/n);return x;}));
 const uAll=tuples(3,n**3);
 const probes=n<=8?uAll:tuples(3,n**3).filter((_,i)=>i%37===0||i<5);
 const configs=n<=4?tuples(5,n**5):[[0,0,0,0,0],[1,1,1,1,1],[1,0,0,0,0],[0,1,0,0,0]];
 let rng=12345;
 const sample=()=>{rng=(Math.imul(1664525,rng)+1013904223)>>>0;return (rng>>>24)&(n-1)};
 if(n>=8){const keys=new Set(configs.map(x=>x.join(',')));while(configs.length<68){
   const x=Array.from({length:5},sample),k=x.join(','); if(!keys.has(k)){keys.add(k);configs.push(x);}
 }}
 let graph=0,ambient=0,polar=0,obstructions=0;
 const unique=new Set();
 const inf=[0,0,0,0,0,0,0,1];
 for(const f of configs){
   const st=P.pars(f), signature=[];
   const act=x=>P.sh8(P.trans(x,st),st.k), inv=x=>P.trans(P.sh8(x,st.k),st);
   ok(E(act(inf),inf),"infinity");
   for(const u of probes){
    const direct=P.eq16(u,f);signature.push(...direct);
    const old=P.graph(vadd(u,st.s,add),P.base(vadd(u,st.s,add))), target=P.graph(u,direct);
    ok(P.Q(old)===0&&P.Q(target)===0&&E(act(old),target)&&E(inv(target),old),"graph, map or inverse");
    ++graph;
    const v=[u[0],u[1]^1,u[2],u[2]^1,u[1],u[0]^(n-1),u[1]^(n-2),u[2]];
    ok(P.Q(act(v))===P.Q(v)&&E(inv(act(v)),v),"ambient quadratic form/inverse");++ambient;
   }
   unique.add(signature.toString());
 }
 const origins=n<=8?uAll:[uAll[0],uAll[n+1],uAll[n**2+n+1]];
 for(const u of origins)for(const d of uAll){
    if(d.every(x=>x===0))continue;
    const dv=P.dot(d,vadd(P.base(u),P.base(vadd(u,d,add)),add));
    ok(dv===P.norm(u,d),"polar polynomial identity");
    if(dv===0)++obstructions;
    ++polar;
 }
 ok((obstructions===0)===(n%3===2),"zero-locus boundary");
 if(n===2)ok(unique.size===8,"q=2 graph coalescing");
 if(n===4)ok(unique.size===1024,"q=4 parameter injectivity");
 return {q:n,parametersTested:configs.length,graph,ambient,polar,obstructions};
}
console.log({symbolicIdentities:sym(),finite:[[2,3],[4,7],[8,11],[16,19],[32,37]].map(([q,p])=>finite(q,p))});
