"use strict";
const ok=(x,msg)=>{if(!x)throw Error(msg)};
const Z=new Map(), term=(c,x=0,y=0)=>c?new Map([[x+","+y,BigInt(c)]]):Z;
const dec=k=>k.split(",").map(Number), O=term(1), z=term(1,0,1),t=term(1,1,0),ti=term(1,-1,0),s=term(1,1,0),si=term(1,-1,0);
const put=(m,k,v)=>{const a=(m.get(k)||0n)+v;if(a)m.set(k,a);else m.delete(k)};
const add=(...M)=>{const out=new Map();M.forEach(m=>m.forEach((v,k)=>put(out,k,v)));return out;};
const neg=a=>new Map([...a].map(([k,v])=>[k,-v])), sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>{const out=new Map(), B=[...b].map(([k,v])=>[dec(k),v]);for(const[k,v] of a){const [x,y]=dec(k);for(const[[u,w],l]of B)put(out,(x+u)+","+(y+w),v*l)}return out};
const peq=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v);
const tf=(a,f)=>{const n=new Map();a.forEach((v,k)=>{const [key,x]=f(dec(k),v);put(n,key,x)});return n};
const reflect=a=>tf(a,([x,y],v)=>[x+","+y,y%2?-v:v]);
const atOne=a=>tf(a,([x,y],v)=>["0,"+y,v]);
const mat=(d,f)=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i,j)));
const id=d=>mat(d,(i,j)=>i===j?O:Z);
const mm=(a,b)=>mat(a.length,(i,j)=>add(...a[i].map((x,k)=>mul(x,b[k][j]))));
const mproduct=(d,L)=>L.reduce(mm,id(d));
const meq=(a,b,m)=>ok(a.every((l,i)=>l.every((x,j)=>peq(x,b[i][j]))),m);
const tr=a=>add(...a.map((l,i)=>l[i]));
const sc=(c,A)=>A.map(l=>l.map(x=>mul(c,x)));
const A=[[ti,mul(ti,z),Z],[Z,z,O],[Z,neg(O),Z]], B=[[Z,neg(O),Z],[O,z,Z],[Z,mul(t,z),t]];
const a=[[t,Z,z],[Z,Z,neg(O)],[Z,O,z]], b=[[z,O,Z],[neg(O),Z,Z],[z,Z,ti]];
meq(mm(a,A),id(3),"first inverse");meq(mm(b,B),id(3),"second inverse");
meq(mproduct(3,[a,B,a]),mproduct(3,[B,a,B]),"BMW braid relation");
meq(mproduct(3,[a,B,a,B,a,B]),sc(mul(t,t),id(3)),"BMW full twist on all t,z");
const S=[[O,z,Z],[Z,neg(O),Z],[Z,z,O]], tiMap=A=>A.map(l=>l.map(u=>tf(u,([x,y],v)=>[-x+","+y,v])));
meq(mm(A,S),mm(S,tiMap(a)),"first mirror");meq(mm(b,S),mm(S,tiMap(B)),"second mirror");
const L=[[si,O],[Z,s]],U=[[si,Z],[O,s]],s2=mul(s,s),s3=mul(s,s2),s_2=mul(si,si),ss=add(s2,s_2);
const sym=([[a,b],[c,d]])=>[[mul(a,a),mul(a,b),mul(b,b)],[mul(term(2),mul(a,c)),add(mul(a,d),mul(b,c)),mul(term(2),mul(b,d))],[mul(c,c),mul(c,d),mul(d,d)]];
const T=[[s,si,Z],[sub(s2,O),add(s2,O),sub(O,s2)],[Z,s3,s]];
const subS=A=>A.map(r=>r.map(e=>{let v=Z;for(const[k,c]of e){let mon=term(c);for(let j=0;j<dec(k)[1];j++)mon=mul(mon,ss);v=add(v,mon)}return v}));
meq(mm(sym(L),T),mm(T,subS(A)),"Sym^2 a^-1");meq(mm(sym(U),T),mm(T,subS(B)),"Sym^2 b");
const det=M=>add(mul(M[0][0],sub(mul(M[1][1],M[2][2]),mul(M[1][2],M[2][1]))),mul(M[0][1],sub(mul(M[1][2],M[2][0]),mul(M[1][0],M[2][2]))),mul(M[0][2],sub(mul(M[1][0],M[2][1]),mul(M[1][1],M[2][0]))));
ok(peq(det(T),add(O,term(1,6))),"invertible intertwiner");
const defect=F=>sub(mul(sub(z,add(t,ti)),F),mul(add(z,t,ti),reflect(F)));
ok(peq(defect(tr(mm(A,B))),Z),"short positive example");
const bad=defect(tr(mproduct(3,[A,B,A,B]))), v=add(t,ti), zz=mul(z,z);
ok(peq(bad,mul(term(2),mul(v,mul(zz,sub(zz,mul(v,v)))))),"figure eight exact defect");
const letters=[a,A,B,b], qmap=[[-1,0],[0,1],[0,-1],[1,0]];
function push(R,x){
 if(R.length&&((R[R.length-1]===0)===(x===0))){
   const y=R.pop();if(x&&x+y)R.push(x===y?-x:x+y);
 }else R.push(x);
}
function red(w){
 const R=[];w.forEach(e=>qmap[e].forEach(x=>push(R,x)));
 while(R.length>1&&(R[0]===0)===(R[R.length-1]===0)){const y=R.shift();push(R,y)}
 if(R.length>1&&R[0]!==0)R.push(R.shift());return R;
}
const isCandidate=w=>{
 const R=red(w);
 if(R.length===1)return R[0]!==0;
 let n1=0,n2=0;for(let i=1;i<R.length;i+=2)(R[i]>0?n1++:n2++);
 return n1===1||n2===1;
};
let knots=0,passed=0,other=0;
function rec(w,M,P){
 if(P.every((u,i)=>u!==i)){
   knots++;const d=defect(tr(M)),candidate=isCandidate(w);ok(candidate===!d.size,"arbitrary signed word full trace versus normal form");
   ok(candidate===!atOne(d).size,"arbitrary signed word one-variable slice versus normal form");if(candidate)passed++;else other++;
 }
 if(w.length===6)return;
 for(let e=0;e<4;e++){
   if(w.length&&(w[w.length-1]^1)===e)continue;
   const ij=e<=1?[0,1]:[1,2],pp=P.slice();[pp[ij[0]],pp[ij[1]]]=[pp[ij[1]],pp[ij[0]]];
   rec(w.concat(e),mm(M,letters[e]),pp);
 }
}
rec([],id(3),[0,1,2]);
let powers=0,rare=0;
for(let d=1;d<=29;d+=2){
 for(const [w,u] of [[[1,...Array(d).fill(2)],"a^-1 b^d"],[[...Array(d).fill(1),2],"a^-d b"]]){
   ok(isCandidate(w),u);ok(!defect(tr(mproduct(3,w.map(e=>letters[e])))).size,"full parameter sufficiency");rare++;
 }
}
for(let r=-45;r<=45;r+=2){
 const w=[0,...Array(Math.abs(r)).fill(r>0?2:3)];
 ok(isCandidate(w),"odd full-twist family quotient");
 ok(!defect(tr(mproduct(3,w.map(e=>letters[e])))).size,"old family trace incl both r signs");powers++;
}
console.log({freelyReducedActualKnotWordsThroughSix:knots,pass:passed,fail:other,rareLetterWords:rare,oddPowerFamilyWords:powers,identities:"inverses, braid, full twist, mirrors, symmetric square, determinant, and figure-eight defect"});
