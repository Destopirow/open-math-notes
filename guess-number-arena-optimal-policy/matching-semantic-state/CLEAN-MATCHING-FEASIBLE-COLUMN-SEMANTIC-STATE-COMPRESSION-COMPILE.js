"use strict";
const W=[362880,40320,5040,720,120,24,6,2,1,1],A=1023;
const digs=n=>Array.from({length:10},(_,i)=>i).filter(i=>n>>i&1);
const allow=(h,k,j)=>A&~(1<<k)&~(j<2?6:0)&~(h?992:0);
function feasible(h,k){
 const B=Array.from({length:k},(_,j)=>allow(h,k,j)),C=[];
 function match(j,d){
  const occ=Array(10).fill(-1);if(j>=0)occ[d]=j;
  for(let i=0;i<k;i++)if(i!==j){let visited=0;
   function augment(r){for(let b=B[r]&~visited&~(j<0?0:1<<d);b;b&=b-1){let e=31-Math.clz32(b&-b);if(visited>>e&1)continue;visited|=1<<e;
      if(occ[e]<0||augment(occ[e])){occ[e]=r;return true;}}
    return false;}
   if(!augment(i))return false;
  }
  return true;
 }
 if(!match(-1,-1))return null;
 for(let j=0;j<k;j++){let s=0;for(let d of digs(B[j]))if(match(j,d))s|=1<<d;C.push(s);}
 return C;
}
const BASE=[0,1].map(h=>{
 let E=Array.from({length:10},(_,k)=>feasible(h,k)),G=new Map;
 for(let d=0;d<10;d++){
  let key=E.map(c=>c?c.map(m=>m>>d&1).join(""):"-").join("|");
  if(!G.has(key))G.set(key,[]);G.get(key).push(d);
 }
 return {E,G:[...G.values()]};
});
function g(q,c,t){let a=0,b=0;for(let j=0;j<q.length;j++)if(q[j]===t[j])j<c?a++:b++;return a+":"+b;}
function r(q,t){let a=[];for(let j=q.length;j>=2;j--){let n=0;for(let i=0;i+j<=q.length;i++)n+=t.includes(q.slice(i,i+j));a.push(n);}return a.join(",");}
function y(q,t){let a=0;for(let d of q)a+=t.includes(d);return String(a);}
function l(q,t){let a=new Uint8Array(q.length+1);for(let c of t){let p=0;for(let j=1;j<=q.length;j++){let v=a[j];a[j]=c===q[j-1]?p+1:Math.max(a[j],a[j-1]);p=v;}}return String(a.at(-1));}
const actions=[["G","10123210",4,g],["L","201402",0,(q,c,t)=>l(q,t)],["R","2010101",0,(q,c,t)=>r(q,t)],["Y","112230",0,(q,c,t)=>y(q,t)]];
function compile({E,G},mode,q,c){
 let seen=new Set([...q].map(Number)), named=[...seen],pool=G.map(group=>group.filter(d=>!seen.has(d))).filter(x=>x.length),m=q.length;
 let C=Array(10).fill(0);for(let d of q)C[d]++;
 let subs=new Map;
 for(let i=0;i<m;i++)for(let j=i+1;j<=m;j++){let u=q.slice(i,j);subs.set(u,(subs.get(u)||0)+1);}
 const initial=mode==="L"?"0".repeat(m+1):mode==="R"?Array(m-1).fill(0).join(",")+";":mode==="Y"?"0":"0:0";
 const mtab=[];
 function advance(state,j,d){
  if(mode==="G"){let [a,b]=state.split(":").map(Number);if(d>=0&&String(d)===q[j])j<c?a++:b++;return a+":"+b;}
  if(mode==="Y")return String(+state+(d>=0?C[d]:0));
  if(mode==="L"){
   if(d<0)return state;
   let a=[...state].map(Number),p=0;for(let j=1;j<=m;j++){let x=a[j];a[j]=String(d)===q[j-1]?p+1:Math.max(a[j],a[j-1]);p=x;}return a.join("");
  }
  let [u,t]=state.split(";");if(d<0)return u+";";let s=t+d,B=u?u.split(",").map(Number):[],v="";
  for(let j=1;j<=s.length;j++){let a=s.slice(-j),w=subs.get(a);if(w){v=a;if(j>=2)B[m-j]+=w;}}
  return B.join(",")+";"+v;
 }
 function terminal(s){return mode==="L"?s.at(-1):mode==="R"?s.split(";")[0]:s;}
 for(let k=0;k<=9;k++){
  const B=E[k];if(!B){mtab.push({H:new Map,n:0});continue;}
  let D=new Map([["0;"+pool.map(()=>0).join("")+"|"+initial,[0,pool.map(()=>0),initial,1]]]),n=D.size;
  for(let j=0;j<k;j++){
   let R=new Map;
   function add(M,U,F,v){let x=[M,U.join(""),F].join("|"),z=R.get(x);if(z)z[3]+=v;else R.set(x,[M,U,F,v]);}
   for(let [M,U,F,v] of D.values()){
    for(let i=0;i<named.length;i++)if(!(M>>i&1)&&(B[j]>>named[i]&1))add(M|1<<i,U,advance(F,j,named[i]),v);
    for(let i=0;i<pool.length;i++)if(U[i]<pool[i].length&&(B[j]>>pool[i][0]&1)){
     let X=U.slice();X[i]++;add(M,X,advance(F,j,-1),v*(pool[i].length-U[i]));}
   }
   D=R;n+=D.size;
  }
  let H=new Map;
  for(let [M,U,F,v]of D.values()){let x=terminal(F);H.set(x,(H.get(x)||0)+v);}
  mtab.push({H,n});
 }
 return mtab;
}
const raw=[0,1].map(()=>Array.from({length:10},()=>[]));let n=0;
function rec(t,M,B){
 let k=t.length;
 if(!(M>>k&1)){
  n++;
  if(!B[0]&&!B[1]){raw[0][k].push(t);if(!(M&992))raw[1][k].push(t);}
 }
 if(k<9)for(let d=0;d<10;d++)if(!(M>>d&1))rec(t+d,M|1<<d,[B[0]||(k<2&&d===1),B[1]||(k<2&&d===2)]);
}rec("",0,[false,false]);
const compare=raw.map((L,i)=>{
 let details=[];
 for(let [mode,q,c,f] of actions){
  let base=compile(BASE[i],mode,q,c),labels=new Set,exact=0;
  let actual=L.map((v,k)=>{let H=new Map;for(let t of v){let x=f(q,c,t);H.set(x,(H.get(x)||0)+1);labels.add(x);}
  let S=base[k].H;if(H.size!==S.size||[...H].some(([h,a])=>S.get(h)!==a))throw Error("actual "+mode+" "+k);
  return H.size;});
  let b=(i?6:7)-1, M0=i?(1<<2)|(1<<5):1<<2;if(M0>>q.length&1)b--;
  for(let x of labels){let mass=0,a=0;for(let k=0;k<10;k++){let v=base[k].H.get(x)||0;mass+=W[k]*v;if(v)a=Math.max(a,W[k]);}exact+=Math.max(0,(b+1)*a-mass);}
  details.push({mode,q,c,labels:labels.size,states:base.reduce((s,x)=>s+x.n,0),exact,actual});
 }
 return {groups:BASE[i].G,lengths:L.map(v=>v.length),worlds:L.reduce((s,v)=>s+v.length,0),mass:L.reduce((s,v,k)=>s+v.length*W[k],0),details};
});
let T=raw[1].flat();
function score(f,b){
 let H=new Map;
 for(let t of T){let x=f(t),[u,w]=H.get(x)||[0,0];H.set(x,[u+W[t.length],Math.max(w,W[t.length])]);}
 return [...H.values()].reduce((s,[u,w])=>s+Math.max(0,(b+1)*w-u),0);
}
const mask=(1<<2)|(1<<5),scoreStop=score(()=>0,6),K=5;
let G0=[0,null],Y0=[0,null],queries=[0,0];
let hi=0;
for(let w=2;w<=9;w++){
 let b=5-(mask>>w&1);let k=Math.min(w,K);
 function go(q,N){
  if(q.length<k){
    for(let d of "012345")if(d!=="2"||N)go(q+d,N||d==="1");
    return;
  }
  q=q.padEnd(w,"5");
  for(let c=1;c<w;c++){queries[0]++;let z=score(t=>g(q,c,t),b);if(z>G0[0])G0=[z,[q,c,b]];}
 }go("",false);
}
let A0=Array(5).fill(0);
function codes(i,d){
 if(i===5){if(A0[1]>A0[2])return;
  for(let w=Math.max(1,d);w<=9;w++){let b=5-(mask>>w&1),q=A0.map((v,i)=>String(i).repeat(v)).join("").padEnd(w,"5");queries[1]++;let z=score(t=>y(q,t),b);if(z>Y0[0])Y0=[z,[q,b]];}
  return;
 }
 for(let a=0;a+d<=9;a++){A0[i]=a;codes(i+1,d+a);}
}
codes(0,0);
console.log(JSON.stringify({n,compare,scoreStop,G0,Y0,queries}));
