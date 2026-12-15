// Exact independent orbit, Laplacian and Schur checks for planar cover-time examples.
"use strict";
const check=(b,s)=>{if(!b)throw Error(s);};
const pair=(a,b)=>a<b?a+":"+b:b+":"+a;
const uv=s=>s.split(":").map(Number);
const plus=(M,k,c)=>M.set(k,(M.get(k)||0)+c);
function graphs(m,kind){
 const n=m*m,T=kind===6?1:kind===4?2:3;
 const id=(t,x,y)=>t*n+((x+m)%m)*m+((y+m)%m);
 const dec=v=>[Math.floor(v/n),Math.floor((v%n)/m),v%m];
 const J=v=>{const [t,x,y]=dec(v);return id(T===1||t===2?t:1-t,-x,-y);};
 const edges=new Map();
 const add=(u,v)=>{check(u!==v&&!edges.has(pair(u,v)),"simple base");edges.set(pair(u,v),1);};
 for(let x=0;x<m;x++)for(let y=0;y<m;y++){
  if(T===1) {add(id(0,x,y),id(0,x+1,y));add(id(0,x,y),id(0,x,y+1));}
  else{
   add(id(0,x,y),id(1,x+1,y));add(id(0,x,y),id(1,x,y+1));
   if(T===2)add(id(0,x,y),id(1,x,y));
   else {add(id(0,x,y),id(2,x,y));add(id(1,x,y),id(2,x,y));}
  }
 }
 function rep(v){return Math.min(v,J(v));}
 const quotient=new Map(),fixed=new Set(),orb=new Map(),V=new Set(),A=new Map(),B=new Map();
 const matrix=(M,u,v,c)=>{plus(M,u+"/"+u,c);plus(M,v+"/"+v,c);plus(M,u+"/"+v,-c);plus(M,v+"/"+u,-c);};
 for(let v=0;v<T*n;v++)V.add(rep(v));
 for(const k of edges.keys()){
  const [a,b]=uv(k),k2=pair(J(a),J(b)),u=rep(a),v=rep(b);
  check(edges.has(k2)&&J(J(a))===a,"involutive graph automorphism");
  if(k===k2){check(u===v,"fixed edge must fold");fixed.add(k);continue;}
  check(u!==v,"no other loops");
  const e=pair(u,v),o=k<k2?k:k2;
  check(!orb.has(e)||orb.get(e)===o,"two distinct edge orbits cannot share endpoints");
  orb.set(e,o);plus(quotient,e,1);matrix(A,u,v,1);
 }
 for(const [k,w] of quotient){
  check(w===2,"two lifts");const [a,b]=uv(k);matrix(B,a,b,1);
 }
 check(A.size===B.size&&[...B].every(([k,c])=>A.get(k)===2*c),"F^t L_T F = 2 L_Q");
 const deg=new Map();
 for(const k of quotient.keys()){const [a,b]=uv(k);plus(deg,a,1);plus(deg,b,1);}
 const expected=kind===6?[(n+4)/2,n,0]:kind===4?[n,(3*n-4)/2,4]:[(3*n+4)/2,2*n,0];
 check([V.size,quotient.size,fixed.size].every((x,i)=>x===expected[i]),"core counts");
 let numDecor=0,addDist=kind===6?2:kind===4?3:6,dmax=0,lower=0;
 for(const u of V){
  const [t]=dec(u),D=deg.get(u),F=u===J(u);
  const target=kind===6?(F?2:4):kind===4?(([...fixed].some(k=>uv(k).includes(u)))?2:3):t===2?(F?1:2):3;
  check(D===target,"small core degree"); if(D< (kind===6?4:3))lower++;
  const decorate=kind!==3||t===2;numDecor+= +decorate;
  dmax=Math.max(dmax,D+(decorate?(kind===6?2:1):0));
 }
 check(dmax===kind,"decorated maximum degree");
 return {m,kind,n,T,edges,dec,id,quotient,fixed,V,
  report:[m,kind,V.size,quotient.size,fixed.size,lower,A.size,V.size+numDecor*addDist,quotient.size+numDecor*addDist]};
}
function eliminate(E,layer,type,scale){
 const next=new Map(),adj=new Map([...layer].map(x=>[x,[]]));
 for(const [k,c] of E){
  let [v,w]=uv(k);
  check(!(layer.has(v)&&layer.has(w)),"elimination layer independent");
  if(layer.has(w))[v,w]=[w,v];
  if(layer.has(v))adj.get(v).push([w,c]);
  else plus(next,k,scale*c);
 }
 for(const row of adj.values()){
  check(row.length===type&&row.reduce((s,a)=>s+a[1],0)===scale,"star degree and denominator");
  for(let a=0;a<row.length;a++)for(let b=a+1;b<row.length;b++)
   plus(next,pair(row[a][0],row[b][0]),row[a][1]*row[b][1]);
 }
 return next;
}
const census=[],schur=[];
for(const m of [6,8,12,18])for(const kind of [6,4,3]){
 const G=graphs(m,kind);census.push(G.report);
 if(kind===6)continue;
 const {n,id,edges}=G;const setOf=t=>new Set(Array.from({length:n},(_,j)=>t*n+j));
 const weights=kind===4?[1,1,1]:[2,2,4], denom=kind===4?3:10;
 const reduced=kind===4?eliminate(edges,setOf(1),3,3):eliminate(eliminate(edges,setOf(2),2,2),setOf(1),3,5);
 const wanted=new Map();
 for(let x=0;x<m;x++)for(let y=0;y<m;y++)
  for(const [j,s] of [[0,[1,0]],[1,[0,1]],[2,[1,-1]]])
   plus(wanted,pair(id(0,x,y),id(0,x+s[0],y+s[1])),weights[j]);
 check(reduced.size===3*n&&[...reduced].every(([k,c])=>wanted.get(k)===c),"full exact Schur stencil");
 const [a,b,c]=weights;
 const dt=(a+c)*(b+c)-c*c;
 check(dt*(kind===4?3:5)===denom*denom,"quadratic-form determinant");
 schur.push([m,kind,reduced.size,weights,denom,dt]);
}
console.log(JSON.stringify({census,schur}));
