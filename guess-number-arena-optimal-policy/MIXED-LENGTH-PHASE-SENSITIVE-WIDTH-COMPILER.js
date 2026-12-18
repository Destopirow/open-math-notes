"use strict";

function feedback(t,[m,w,c]){if(m==="Y")return [...w].filter(d=>t.includes(d)).length;
 if(m==="G"){let z=0;for(let i=0;i<Math.min(t.length,w.length);i++)if(t[i]===w[i])z+=i<c?10:1;return z;}
 let D=Array(t.length+1).fill(0);for(let x of w){let p=0;for(let i=1;i<=t.length;i++){let b=D[i];D[i]=x===t[i-1]?p+1:Math.max(D[i-1],p+(x===t[i-1]),b);p=b;}}return D[t.length];}
const old=[["Y","023456789",0,4],["Y","023",0,3],["Y","667889",0,0]];
function reach(q,extend){
 let H=[...old,["L",q,0,4],["G","66651",3,1]];if(extend)H.push(["Y","6",0,0],["Y","66",0,0]);
 let b=10,M=0;for(let [m,s,c,r] of H){let a=s.length,bit=1<<(a-1);if(m==="G"&&(c<1||c>=a))throw Error("cut");b=Math.max(0,b-1-Number(!!(M&bit)));M|=bit;}
 let X=[];for(let k=0;k<=9;k++){const gen=(s,U)=>{
  if(s.length===k){if(H.every(x=>feedback(s,x)===x[3]))X.push(s);return;}
  for(let d=0;d<10;d++)if(!(U>>d&1))gen(s+d,U|1<<d);
 };gen("",1<<k);}
 return {b,M,X:X.sort()};
}
const A=reach("020354",false),B=reach("402035",false);
const A2=reach("020354",true),B2=reach("402035",true);
if(A.X.join()!=="02341,0235,20341,2035"||B.X.join()!=="0235,2035,40231,42031"||A.b!==4||B.b!==4||A.M!==308||B.M!==308||A2.b!==2||B2.b!==2||A2.M!==311||B2.M!==311||A.X.join()!==A2.X.join()||B.X.join()!==B2.X.join())throw Error("reach");
function fibre(X,q){const H={};for(let t of X){let v=feedback(t,["L",q,0]);(H[v]??=[]).push(t);}return H;}
const U=[],V=[];
function go(s){if(s.length===4){if(Object.keys(fibre(A.X,s)).length===4)U.push(s);if(Object.keys(fibre(B.X,s)).length===4)V.push(s);return;}for(let x of "0123456789")go(s+x);}go("");
if(U.join()!=="0241,2041"||V.join()!=="4021,4201")throw Error("exact width4");
function val(S,b){let w=0,u=0;for(let t of S){let z=t.length===4?120:24;w=Math.max(w,z);u+=z;}return Math.max(0,(b+1)*w-u);}
function first(st,q){
 let m=1<<(q.length-1),b=st.b-1-Number(!!(st.M&m));return Object.values(fibre(st.X,q)).map(S=>[S,val(S,b),S.reduce((a,t)=>a+(t.length===4?120:24),0)*Math.max(0,b-1)]);}
function z(st,q){return first(st,q).reduce((a,x)=>a+Math.max(x[1],x[2]),0);}
if(z(A,"0241")!==864||z(B,"4021")!==864||z(A,"0002")!==672||z(B,"0241")!==768||z(A2,"0241")!==288||z(B2,"0241")!==240||z(A2,"0002")!==192)throw Error("payoffs");

const UH=[...old,["L","4020345",0,4],["G","66651",3,1],["Y","6",0,0],["Y","66",0,0],["Y","66666666",0,0]];
function match(H){let T=[],b=10,M=0;for(let [m,s,c] of H){let bit=1<<(s.length-1);b=Math.max(0,b-1-Number(!!(M&bit)));M|=bit;}
for(let k=0;k<=9;k++){const gen=(s,U)=>{if(s.length===k){if(H.every(x=>feedback(s,x)===x[3]))T.push(s);return;}for(let d=0;d<10;d++)if(!(U>>d&1))gen(s+d,U|1<<d);};gen("",1<<k);}
return {b,M,T:T.sort()};}
const mix=match(UH);if(mix.T.join()!=="02341,0235,20341,2035,40231,42031"||mix.b!==2||mix.M!==503)throw Error('phase unchecked');

function key(t,m,w,c){
 if(m==='Y')return [...w].filter(d=>t.includes(d)).length;
 if(m==='G'){let z=0;for(let i=0;i<Math.min(t.length,w.length);i++)if(t[i]===w[i])z+=i<c?10:1;return z;}
 if(m==='R'){let z=0,j=0;for(let i=1;i<w.length;i++)if(t.includes(w.slice(i-1,i+1)))z+=9**j++;else j=0;return z;}
 let D=Array(t.length+1).fill(0);for(let x of w){let p=0;for(let i=1;i<=t.length;i++){let b=D[i];D[i]=x===t[i-1]?p+1:Math.max(D[i-1],p+(x===t[i-1]),b);p=b;}}return D[t.length];}
const X=["0235","2035","02341","20341","40231","42031"],best={};
function upd(m,w,c){let H={};for(let t of X){let x=key(t,m,w,c);(H[x]??=[]).push(t);}let val=0;
 for(let A of Object.values(H)){let w=A.map(t=>t.length===4?120:24);val+=Math.max(0,2*Math.max(...w)-w.reduce((a,b)=>a+b,0));}
 if(!best[m]||val>best[m][0])best[m]=[val,w,c,H];
}
function rec(w){if(w.length===4){for(let m of ['Y','R','L'])upd(m,w,0);for(let c=1;c<=3;c++)upd('G',w,c);return;}for(let d of '0123456789')rec(w+d);}rec("");
if(best.Y[0]!==0||best.R[0]!==240||best.L[0]!==240||best.G[0]!==336)throw Error("true mixed phase catalogue");
console.log(JSON.stringify({A,B,A2,B2,U,V,tails:[z(A,"0241"),z(B,"4021"),z(A,"0002"),z(B,"0241"),z(A2,"0241"),z(B2,"0241"),z(A2,"0002")],mix,best}));
