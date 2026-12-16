"use strict";
const A=(x,y,D)=>[-y,D-x,-D-x,y];
const M=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
const apply=([a,b,c,d],[p,q])=>[a*p+b*q,c*p+d*q];
const det=([a,b,c,d])=>a*d-b*c;
const discr=P=>(P[0]+P[3])**2n-4n*det(P);
const assert=(b,m)=>{if(!b)throw Error(m);};
function triple(a,d){return [A(a,0n,d),A(0n,a,d),A(-a,0n,d)];}
let checked=[];
for(const [a,d] of [[1n,2n],[3n,4n],[99n,100n]]){
 const [P,Q,R]=triple(a,d), V=M(R,M(Q,P));
 for(const T of [P,Q,R]){
   assert(det(T)>0n&&discr(T)<0n,"invalid halfturn");
   const s=M(T,T);
   assert(s[1]===0n&&s[2]===0n&&s[0]===s[3],"not an involution");
 }
 assert(discr(V)===16n*a**4n*d*d-4n*(d*d-a*a)**3n,"trace formula");
 checked.push({a:String(a),d:String(d),matrix:V.map(String),discriminant:String(discr(V))});
 assert(discr(V)>0n===(a*2n>d),"elliptic vs hyperbolic");
 if(a===3n){assert(String(V)==="-147,-28,28,3","triangle matrix");assert(discr(V)===19364n,"triangle discriminant");}
}
const T=triple(99n,100n), pts=[[1n,0n],[0n,1n],[-1n,0n]];
const [xi,xq]=[-1n,1n]; // -i under the standard rational unit-circle parameter.
let checks=0;
function dfs(ray,last,depth){
 if(depth===8)return;
 for(let i=0;i<3;i++)if(i!==last){
   const S=apply(T[i],ray), [p,q]=S,[vx,vy]=pts[i],d=p*p+q*q;
   const dot=vx*(q*q-p*p)+vy*2n*p*q;
   assert(32n*(d-dot)<d,"not in ping-pong arc");
   checks++;dfs(S,i,depth+1);
 }
}
dfs([xi,xq],-1,0);
console.log({checked,exactReducedWordArcChecks:checks,analyticAllLengthsNotReplaced:true});
