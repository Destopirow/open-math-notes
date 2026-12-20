function rows(p,k){
 const R=[];
 for(let a=-8;a<=8;a+=2)for(let b=-8;b<=8;b+=2)for(let c=-8;c<=8;c+=2){
  if(a*a+b*b+c*c!==37+6*(2*k-12)-p*p-28*p-49)continue;
  const K=[((2*p+7)*a+b*c)/3,((2*p+7)*b+a*c)/3,((2*p+7)*c+a*b)/3];
  if(K.every(x=>Number.isInteger(x)&&Math.abs(x)<=8))R.push([a,b,c,...K]);
 }return R;
}
function paired(R){
 let out=[];
 for(const a of R)for(const b of R){
  let x=a.map((u,j)=>(u+b[j])/2),y=a.map((u,j)=>(u-b[j])/2);
  if([...x,...y].every(v=>v%2===0&&Math.abs(v)<=4))out.push([...x,...y]);
 }return out;
}

function full(){
let x=Array(8).fill(0),out=[];
const bit=(x)=>((x^(x>>1)^(x>>2))&1);
let counts=[0,0];const pair=Array.from({length:5},(_,i)=>Array.from({length:13},(_,k)=>rows(-2*i,k).length));
function done(){
 if(![1,2,3,4,5,6,7].every(a=>x.some((v,i)=>v&&bit(i&a))))return;
 let K=[];for(let a=1;a<8;a++)K.push(x.reduce((s,v,i)=>s+(bit(i&a)?0:v),0));
 for(let type=0;type<2;type++){
 const b=type?[1,1,1,2,0,0,0]:[3,1,1,0,0,0,0];
 if(K.every((k,j)=>pair[b[j]][k])){counts[type]++;out.push({type,x:x.slice(),K});}
 }}
function dfs(i,left){if(i===7){x[i]=left;done();return;}for(let v=0;v<=left;v++){x[i]=v;dfs(i+1,left-v);}}
dfs(0,12);return {counts,out};
}

function coupling(){
const R=full(), H=Array.from({length:8},(_,a)=>Array.from({length:8},(_,i)=>((a&i)^((a&i)>>1)^((a&i)>>2))&1?-1:1));
let F=[];
function add(x,i,left){if(i===7){x[i]=left;F.push(H.slice(1).map(w=>w.reduce((s,v,j)=>s+v*x[j],0)));return;}for(let v=0;v<=left;v++){x[i]=v;add(x,i+1,left-v);}}
add(Array(8).fill(0),0,8);
let top=0,live=[],tested=0;
for(let e of R.out){
 const b=e.type?[1,1,1,2,0,0,0]:[3,1,1,0,0,0,0];
 const L=e.K.map((k,j)=>rows(-2*b[j],k));
 const S=L.map(r=>new Set(r.map(x=>x[0]))), V=F.filter(x=>x.every((v,j)=>S[j].has(v)));top=Math.max(top,V.length);
 
 const lookup=new Map(V.map((x,j)=>[x.join(),j]));
 let C=0, first,sh={},profiles=[];
 for(let a=0;a<V.length;a++)for(let b=a;b<V.length;b++){
 let P=V[a],Q=V[b],opts=L.map((v,j)=>v.filter(x=>x[0]===P[j]&&x[1]===Q[j]));
 if(opts.some(x=>!x.length))continue;
 function dfs(i,c,K){
  if(i===7){
   if((lookup.get(c.join())??-1)<b)return;
   for(let j=0;j<3;j++)if(H.some(w=>{const u=8+K.reduce((d,r,t)=>d+r[j]*w[t+1],0);return u<0||u%8;}))return;
   profiles.push([P,Q,c,K]);C++;let hist=[P,Q,c].flatMap(F=>H.map(w=>(8+F.reduce((s,v,t)=>s+v*w[t+1],0))/8)).filter(x=>x>=2).sort().join();sh[hist]=(sh[hist]??0)+1;first??=[P,Q,c,K];return;}
  for(let row of opts[i])dfs(i+1,[...c,row[2]],[...K,row.slice(3)]);
 }
 dfs(0,[],[]);
 }
 if(C)live.push({...e,C,first,sh,profiles});tested++;
}
return {top,tested,live};
}


function slots(){
 let O=coupling(), out={};
 const W=(a,i)=>{let x=a&i;return ((x^(x>>1)^(x>>2))&1)?-1:1;};
 const inv=(f)=>Array.from({length:8},(_,i)=>(8+f.reduce((s,v,j)=>s+v*W(j+1,i),0))/8);
 for(let e of O.live)for(let [f,g,h,K] of e.profiles){
  let P=Array.from({length:32},(_,i)=>i>=8?0:Number(!!(i&3))+Number(!!(i&4)));
  let Q=[7,0,0,0,0,0,0,0,...inv(f),...inv(g),...inv(h)];
  let D=[...e.x,...inv(K.map(r=>r[0])),...inv(K.map(r=>r[1])),...inv(K.map(r=>r[2]))];
  let modes=[], idx=new Map();for(let [s,F] of [[0,P],[1,Q]])for(let i=0;i<32;i++)if(F[i]===2)idx.set(s*32+i,idx.size);
  for(let t=8;t<32;t++)if(D[t]===0){
   let A=[],B=[],C=[];
   for(let i=0;i<8;i++)if(P[i]&&Q[i^t]){
    if(P[i]===2&&Q[i^t]===2)A.push([idx.get(i),idx.get(32+(i^t))]);
    else if(P[i]===2)B.push(idx.get(i));
    else if(Q[i^t]===2)B.push(idx.get(32+(i^t)));
   }
   for(let i=8;i<32;i++)if(i<(i^t)&&Q[i]&&Q[i^t]){
     if(Q[i]===2)C.push(idx.get(32+i));if(Q[i^t]===2)C.push(idx.get(32+(i^t)));
   }
   if(A.length!==2||B.length!==1||C.length!==2)throw "shape";
   modes.push([A,B[0],C]);
  }
  let key=JSON.stringify(modes);out[key]=(out[key]??0)+1;
 }
 return out;
}
function countDir(){
const T=slots(), memo=new Map(), D=[5,6,7,9,10,11,13,14,15];
function feasible(a,b,c,d,e,f,g){
 const key=[a,b,c,d,e,f,g].join();if(memo.has(key))return memo.get(key);
 let A=[0,a,b,a^b],B=[0,c,d,c^d],diff=new Set(A.flatMap(u=>B.map(v=>u^v)));
 if(diff.size===16){memo.set(key,false);return false;}
 let x=0;while(diff.has(x))x++;
 let C=Array.from({length:16},(_,i)=>i).filter(i=>!A.includes(i)&&!B.includes(i^x));
 let ok=C.some(y=>C.includes(y^f)&&C.includes(y^g)&&C.some(z=>![y,y^f,y^g].includes(z)&&C.includes(z^e)&&![y,y^f,y^g].includes(z^e)));
 memo.set(key,ok);return ok;
}
const U=[1,2,3],V=[4,8,12],perm=a=>a.flatMap((x,i)=>a.filter(y=>x!==y).map(y=>[x,y,a.find(z=>z!==x&&z!==y)]));let trans=[];for(let A of perm(U))for(let B of perm(V))for(let swap of [0,1])trans.push(Object.fromEntries(U.flatMap((u,i)=>V.map((v,j)=>[u^v,swap?(A[j]^B[i]):(A[i]^B[j])]))));
let out={};for(const [shape,weight] of Object.entries(T)){
 let M=JSON.parse(shape),X=[],reps=[];
 const active=Array.from({length:9},(_,j)=>M.filter(m=>Math.max(...m.flat(2))===j));
 function go(rem){let j=X.length;if(j===9){let k=X.join();if(trans.every(t=>X.map(d=>t[d]).join()>=k))reps.push(X.slice());return;}for(let i=0;i<rem.length;i++){
 X.push(rem[i]);if(active[j].every(m=>feasible(...m.flat(2).map(i=>X[i]))))go(rem.filter((_,k)=>i!==k));X.pop();
 }}
 go(D);if(reps.length!==4)throw Error('reps');out[shape]=reps;
}
return out;
}
function allInfo(){
 let e=coupling().live[0], out=[]; for(let [f,g,h,K] of e.profiles){
 const W=(a,i)=>{let x=a&i;return ((x^(x>>1)^(x>>2))&1)?-1:1;};
 const inv=(f)=>Array.from({length:8},(_,i)=>(8+f.reduce((s,v,j)=>s+v*W(j+1,i),0))/8);
 let P=Array.from({length:32},(_,i)=>i>=8?0:Number(!!(i&3))+Number(!!(i&4)));
 let Q=[7,0,0,0,0,0,0,0,...inv(f),...inv(g),...inv(h)];
 let D=[...e.x,...inv(K.map(r=>r[0])),...inv(K.map(r=>r[1])),...inv(K.map(r=>r[2]))];
 let L=[];for(let t=1;t<32;t++)if(D[t]===0){
 let sets=[];
 for(let [name,A,B] of [["M",P,Q],["P",P,P],["Q",Q,Q]]) for(let i=0;i<32;i++)if(A[i]&&B[i^t]&&(name==="M"||i<(i^t)))sets.push([name,i,i^t,A[i],B[i^t]]);
 L.push([t,sets]);}
 out.push({P,Q,D,L});}return out;
}

function phase(info,As){
 const {P,Q,L}=info, anchor=L.find(x=>x[0]===4)[1], outer=L.filter(x=>x[0]>=8);
 let cs=[];
 const id=(c,i)=>i+(c==="Q"?32:0);
 let DD=[];for(let [n,F] of [["P",P],["Q",Q]])F.forEach((v,i)=>{if(v===2)DD.push(id(n,i));});
 let R=[5,6,7,9,10,11,13,14,15],ED=R.map(d=>R.filter(x=>x<(x^d)&&R.includes(x^d)));
 for(let m=0;m<512;m++){let deg=Array(16).fill(0),C={};R.forEach((d,i)=>{let x=ED[i][m>>i&1];C[d]=x;deg[x]++;deg[x^d]++;});if(R.every(x=>deg[x]===2))cs.push(C);}
 let outcomes={};
 for(let A of As)for(let edges of cs){
  let n=0n, basis=[], vars=new Map(),dir=Object.fromEntries(DD.map((v,i)=>[v,A[i]]));
  const scalar=()=>1n<<++n;
  const constant=x=>Array.from({length:4},(_,j)=>BigInt(x>>j&1));
  const vv=(x,b)=>Array.from({length:4},(_,j)=>(x>>j&1)?b:0n);
  const add=(...xs)=>Array.from({length:4},(_,j)=>xs.reduce((s,v)=>s^v[j],0n));
  const get=id=>{if(!vars.has(id))vars.set(id,Array.from({length:4},scalar));return vars.get(id);};
  function insert(x){while(x>1n){let j=x.toString(2).length-1;if(!basis[j]){basis[j]=x;return true;}x^=basis[j];}return x===0n;}
  function equ(...xs){return add(...xs).every(insert);}
  vars.set(4,constant(0));
  for(let [c,i,j,a,b] of anchor)if(c!=="M"){
    let I=id(c,a===2?i:j),S=id(c,a===2?j:i),d=dir[I];
    vars.set(S,add(get(I),constant(edges[d]),vv(d,scalar())));
  }
  let ok=true;
  for(let [t,L] of outer){
    let A=L.filter(e=>e[0]==="M"&&e[3]===2&&e[4]===2), B=L.filter(e=>e[0]==="Q"&&e[3]*e[4]===2), C=L.filter(e=>e[0]==="Q"&&e[3]*e[4]===1);
    let IDs=A.flatMap(([,i,j])=>[id("P",i),id("Q",j)]), a=IDs.map(i=>dir[i]);
    let ell=Array.from({length:15},(_,j)=>j+1).find(x=>a.every(d=>!([1,2,4,8].filter(v=>v&x&d).length%2)));
    if(!ell)throw Error("rank");
    let z=add(...IDs.map(get));
    if(!insert(z.reduce((s,w,k)=>s^((ell>>k&1)?w:0n),1n))){ok=false;break;}
    const getb=e=>add(get(id("Q",e[1])),get(id("Q",e[2])));
    const d=e=>dir[id("Q",e[3]===2?e[1]:e[2])];
    let [f,g]=B.map(d), [u,v]=B.map(getb), [s,w]=C.map(getb), r=scalar(), q=scalar(), o=scalar(), y=add(u,vv(f,r));
    if(!equ(y,v,vv(g,q))||!equ(s,y,constant(f),vv(f^g,o))||!equ(w,y,constant(g),vv(f^g,o))){ok=false;break;}
  }
  let key=ok?(Number(n)-basis.filter(Boolean).length):"FAIL";outcomes[key]=(outcomes[key]??0)+1;
 }
 return outcomes;
}
function shapeOf({P,Q,L}){
 let idx=new Map();for(let [n,F] of [["P",P],["Q",Q]])F.forEach((v,i)=>{if(v===2)idx.set(i+(n==="Q"?32:0),idx.size);});
 return JSON.stringify(L.filter(x=>x[0]>=8).map(([t,E])=>[
  E.filter(e=>e[0]==="M"&&e[3]*e[4]===4).map(e=>[idx.get(e[1]),idx.get(32+e[2])]),
  E.filter(e=>e[0]==="M"&&e[3]*e[4]===2).map(e=>idx.get(e[3]===2?e[1]:32+e[2]))[0],
  E.filter(e=>e[0]==="Q"&&e[3]*e[4]===2).map(e=>idx.get(32+(e[3]===2?e[1]:e[2])))
 ]));
}
function run(){const D=countDir(),O={};
 for(let a of allInfo()){let key=shapeOf(a);if(!D[key])throw Error(key);let c=phase(a,D[key]);for(let [i,j] of Object.entries(c))O[i]=(O[i]??0)+j;}
 return O;
}
const O=run();if(JSON.stringify(O)!=='{"FAIL":1792}')throw Error(JSON.stringify(O));console.log(JSON.stringify(O));