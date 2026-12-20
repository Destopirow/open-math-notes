
function r3(){
 const pc=x=>{let s=0;while(x){s++;x&=x-1;}return s};
 const Q=[1,2,4,8,16,32,64], O=[];
 const orig=new Int8Array(128);Q.forEach((v,i)=>{for(let j=0;j<i;j++)orig[v^Q[j]]++;});
 const ps=[[],[],[],[],[],[]];
 function perms(n,list=[],left=Array.from({length:n},(_,i)=>i)){if(!left.length){ps[n].push(list);return;}for(let v of left)perms(n,[...list,v],left.filter(x=>x!==v));}
 for(let r=2;r<=5;r++)perms(r);
 const cc=A=>{let best;for(let p of ps[A.length]){
  let s=Q.map(b=>p.reduce((s,j,i)=>s+((A[j]&b)?(1<<i):0),0)).sort((a,b)=>a-b).join(",");
  if(best===undefined||s<best)best=s;
 }return best;};
 const K=[[3,[0,1,2,3,5]]];
 const f=v=>Math.floor(v/3);
 const V=Array.from({length:128},(_,i)=>i).filter(x=>!(pc(x)&1));
 for(let [r,ks] of K){
 const cap=Math.max(...ks), seen=new Set(), reps=[];
 for(let a of [7,31]){
 let L=Array.from({length:128},(_,i)=>i).filter(x=>x!==a&&(pc(x)&1)&&pc(x)>=pc(a)), X=[], cost=0, W=orig.slice();
 const add=(t,v)=>{cost+=f(W[t]+v)-f(W[t]);W[t]+=v;};
 const extend=x=>{for(let y of Q)add(x^y,2);for(let y of X)add(x^y,1);X.push(x);};
 const undo=()=>{let x=X.pop();for(let y of Q)add(x^y,-2);for(let y of X)add(x^y,-1);};
 function dfs(i){
  if(cost>cap)return;
  if(X.length===r){
   let id=cc(X);if(seen.has(id))return;seen.add(id);
   reps.push({A:X.slice(),W:Array.from(W),cost});return;
  }
  for(let j=i;j<=L.length-(r-X.length);j++){extend(L[j]);dfs(j+1);undo();}
 }
 extend(a);dfs(0);
 }
 let all=[];
 for(let k of ks){
  let A=0,ok=0,out;
  for(let h of reps){
    if(h.cost>k)continue;A++;
    const W=h.W.slice(), E=new Int8Array(128), B=[];
    let c=h.cost,e=0;
    function put(x,sgn){
     for(let v of Q){let y=x^v; e+=f(E[y]+2*sgn)-f(E[y]); E[y]+=2*sgn;}
     for(let v of h.A){let y=x^v;e+=f(E[y]+sgn)-f(E[y]);E[y]+=sgn;}
     for(let v of B){let y=x^v;c+=f(W[y]+sgn)-f(W[y]);W[y]+=sgn;}
    }
    function dfs(i){
     if(c>k||e>12-k)return false;
     if(B.length===10-r)return true;
     for(let j=i;j<=64-(10-r-B.length);j++){let x=V[j];put(x,1);B.push(x);if(dfs(j+1))return true;B.pop();put(x,-1);}
     return false;
    }
    put(0,1);B.push(0);
    if(dfs(1)){ok++;out??={A:h.A,B:B.slice(),cost:[c,e]};}
  }
  all.push({r,k,A,ok,out});
 }
 O.push(...all);
 }
 return O;
}
function r2(HH=[4]){
 const pc=x=>{let s=0;while(x){s++;x&=x-1;}return s};
 const Q=[1,2,4,8,16,32,64], O=[];
 const orig=new Int8Array(128);Q.forEach((v,i)=>{for(let j=0;j<i;j++)orig[v^Q[j]]++;});
 const ps=[[],[],[],[],[],[]];
 function perms(n,list=[],left=Array.from({length:n},(_,i)=>i)){if(!left.length){ps[n].push(list);return;}for(let v of left)perms(n,[...list,v],left.filter(x=>x!==v));}
 for(let r=2;r<=5;r++)perms(r);
 const cc=A=>{let best;for(let p of ps[A.length]){
  let s=Q.map(b=>p.reduce((s,j,i)=>s+((A[j]&b)?(1<<i):0),0)).sort((a,b)=>a-b).join(",");
  if(best===undefined||s<best)best=s;
 }return best;};
 const K=[[2,HH]];
 const f=v=>Math.floor(v/3);
 ps[7]=[];perms(7);const V=Array.from({length:128},(_,i)=>i).filter(x=>!(pc(x)&1));
 for(let [r,ks] of K){
 const cap=Math.max(...ks), seen=new Set(), reps=[];
 for(let a of [7,31]){
 let L=Array.from({length:128},(_,i)=>i).filter(x=>x!==a&&(pc(x)&1)&&pc(x)>=pc(a)), X=[], cost=0, W=orig.slice();
 const add=(t,v)=>{cost+=f(W[t]+v)-f(W[t]);W[t]+=v;};
 const extend=x=>{for(let y of Q)add(x^y,2);for(let y of X)add(x^y,1);X.push(x);};
 const undo=()=>{let x=X.pop();for(let y of Q)add(x^y,-2);for(let y of X)add(x^y,-1);};
 function dfs(i){
  if(cost>cap)return;
  if(X.length===r){
   let id=cc(X);if(seen.has(id))return;seen.add(id);
   reps.push({A:X.slice(),W:Array.from(W),cost});return;
  }
  for(let j=i;j<=L.length-(r-X.length);j++){extend(L[j]);dfs(j+1);undo();}
 }
 extend(a);dfs(0);
 }
 let all=[];
 for(let k of ks){
  let A=0,ok=0,out,H={},examples=[];
  for(let h of reps){
    if(h.cost>k)continue;A++;
    const W=h.W.slice(), E=new Int8Array(128), B=[];
 const fix=ps[7].filter(p=>h.A.every(x=>h.A.includes(p.reduce((s,j,i)=>s|((x>>j&1)<<i),0))));
 const mn=Array.from({length:128},(_,x)=>Math.min(...fix.map(p=>p.reduce((s,j,i)=>s|((x>>j&1)<<i),0))));

    let c=h.cost,e=0;
    function put(x,sgn){
     for(let v of Q){let y=x^v; e+=f(E[y]+2*sgn)-f(E[y]); E[y]+=2*sgn;}
     for(let v of h.A){let y=x^v;e+=f(E[y]+sgn)-f(E[y]);E[y]+=sgn;}
     for(let v of B){let y=x^v;c+=f(W[y]+sgn)-f(W[y]);W[y]+=sgn;}
    }
    function dfs(i){
     if(c>k||e>12-k)return false;
     if(B.length===10-r){const key=a=>a.map(x=>String(x).padStart(3,'0')).join();const k0=key(B);if(B.some(x=>key(B.map(y=>y^x).sort((a,b)=>a-b))<k0))return false;
 let tag=[c,e];H[tag]=(H[tag]??0)+1;examples.push({A:h.A,B:B.slice(),cost:[c,e]});return false;}
     for(let j=i;j<=64-(10-r-B.length);j++){let x=V[j];
     if(B.length===1 ? mn[x]!==x : B.some(y=>mn[x^y]<B[1]))continue;
     let nc=c;for(let y of B)if(W[x^y]%3===2)nc++;
     if(nc>k)continue;
     let ne=e;for(let y of Q)if(E[x^y]%3!==0)ne++;for(let y of h.A)if(E[x^y]%3===2)ne++;
     if(ne>12-k)continue;
     put(x,1);B.push(x);if(dfs(j+1))return true;B.pop();put(x,-1);}
     return false;
    }
    put(0,1);B.push(0);
    if(dfs(1)){ok++;out??={A:h.A,B:B.slice(),cost:[c,e]};}
  }
  all.push({r,k,A,H,examples});
 }
 O.push(...all);
 }
 return O;
}
function prepAB(A,B,k){
 const Q=[1,2,4,8,16,32,64];
 const pc=x=>{let s=0;while(x){s++;x&=x-1;}return s};
 const V=Array.from({length:128},(_,i)=>i).filter(x=>!(pc(x)&1));
 const L0=Array(128).fill(0),L1=Array(128).fill(0);
 for(let F of [A,B,Q])F.forEach((v,i)=>{for(let j=0;j<i;j++)L0[v^F[j]]++});
 for(let a of A)for(let q of Q)L0[a^q]+=2;
 for(let b of B){for(let q of Q)L1[q^b]+=2;for(let a of A)L1[a^b]++;}
 const K0=L0.map(x=>Math.floor(x/3)),K1=L1.map(x=>Math.floor(x/3));
 
 let D0=L0.map((v,i)=>i&&!(pc(i)&1)?2+3*K0[i]-v:0),D1=L1.map((v,i)=>pc(i)&1?2+3*K1[i]-v:0);
 return {K0,K1,D0,D1,L0,L1,V,pc};
}
function abSummary(){
 const A=[7,59,91,109,117];return [40,46].map(b=>{let p=prepAB(A,[0,30,b,102,120],7);
  let sum=a=>a.reduce((s,v)=>s+v,0);
  return {b,K0:p.K0.flatMap((v,i)=>v?[[i,v]]:[]),K1:p.K1.flatMap((v,i)=>v?[[i,v]]:[]),nonzero:[p.D0.filter(x=>x).length,sum(p.D0),p.D1.filter(x=>x).length,sum(p.D1)],D1:p.D1.flatMap((v,i)=>v?[[i,v]]:[])};
 });
}
function qPairs(A,B,nX,nY){
 const {D0,D1,V,pc}=prepAB(A,B,0), P=[];
 const req=D0.flatMap((v,i)=>v?[[0,i,v]]:[]).concat(D1.flatMap((v,i)=>v?[[1,i,v]]:[]));
 let L=V.filter(x=>D0[x]), support=D1.flatMap((v,i)=>v?[i]:[]), X=[0], Y=[], leaf=0;
 const U0=D0.slice(),U1=D1.slice(),M=new Map();
 function pushX(x){for(let y of X)U0[x^y]--;X.push(x);}
 function popX(){let x=X.pop();for(let y of X)U0[x^y]++;}
 function genY(S,k){
  if(Y.length===nY){
    leaf++;const a=req.map(([z,i,v])=>v-(z?U1[i]:U0[i])), key=a.join(",");
    if(!M.has(key))M.set(key,{a,X:X.slice(),Y:Y.slice()});return;
  }
  for(let i=k;i<=S.length-(nY-Y.length);i++){
   const x=S[i];
   if(!Y.every(y=>U0[x^y])||!X.every(y=>U1[x^y]))continue;
   for(let y of Y)U0[x^y]--;for(let y of X)U1[x^y]--;Y.push(x);
   genY(S,i+1);
   Y.pop();for(let y of Y)U0[x^y]++;for(let y of X)U1[x^y]++;
  }
 }
 function genX(S,i){
  if(X.length===nX){
   let id=X.join();if(X.some(x=>X.map(y=>y^x).sort((a,b)=>a-b).join()<id))return;
   genY(S,0);return;
  }
  for(let j=i;j<=L.length-(nX-X.length);j++){
   let x=L[j];if(!X.every(y=>U0[x^y]))continue;
   const T=S.filter(y=>U1[x^y]);if(T.length<nY)continue;
   pushX(x);genX(T,j+1);popX();
  }
 }
 genX(support,0);
 return {leaf,n:M.size,M,req};
}
function runQ(){
 const A=[7,59,91,109,117];return [40,46].map(b=>qPairs(A,[0,30,b,102,120],7));
}
function twoShapes(A,B,types){
 let O=types.map(([x,y])=>qPairs(A,B,x,y));
 const sizes=O.map(e=>e.n), leaves=O.map(e=>e.leaf), R=O[0].req.map(x=>x[2]);
 let N=0,first;
 for(let a of O[0].M.values())for(let b of O[1].M.values()){
  let C=R.map((v,i)=>v-a.a[i]-b.a[i]);if(C.some(v=>v<0))continue;
  let c=O[2].M.get(C.join(","));if(c){N++;first??=[a,b,c].map(({X,Y})=>({X,Y}));}
 }
 return {sizes,leaves,N,first};
}
function lowProfile(){
 let R={};
 for(let r=1;r<=3;r++){
 let p=2*r-10;R[r]=[];
 for(let k=0;k<12;k++){
  let any=false;
  for(let a=-8;a<=8;a+=2)for(let b=-8;b<=8;b+=2)for(let c=-8;c<=8;c+=2){
   if(a*a+b*b+c*c!==37+6*(2*k-12)-p*p-28*p-49)continue;
   if([((2*p+7)*a+b*c)/3,((2*p+7)*b+a*c)/3,((2*p+7)*c+a*b)/3].every(x=>Number.isInteger(x)&&Math.abs(x)<=8)){any=true;break;}
  }
  if(any)R[r].push(k);
 }}
 return R;
}
const L=lowProfile(), B=r2([4,5]), C=r3();
if(JSON.stringify(L)!=='{"1":[],"2":[4,5],"3":[0,1,2,3,5]}'||String(B.map(e=>e.A))!=="6,7"||String(B.map(e=>e.examples.length))!=="1,0"||String(C.map(e=>e.A))!=="0,0,1,3,13"||C.some(x=>x.ok))throw Error(JSON.stringify({L,B,C}));
let {A,B:BB,cost}=B[0].examples[0], P=qPairs(A,BB,2,6);
if(String(cost)!=="4,8"||P.leaf||P.n)throw Error(JSON.stringify({cost,P}));
console.log(JSON.stringify({L,B,C,pair:{leaf:P.leaf,n:P.n}},null,2));