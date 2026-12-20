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

function E(){
let masks=0,nrow=0,npair=0,N=0,live=[];
const RP={};
const pair=(k,m,n)=>{
let key=[k,m,n].join();if(RP[key])return RP[key];let out=[];
for(let a of rows(-2*m,k))for(let b of rows(-2*n,k)){
let x=a.map((u,j)=>(u+b[j])/2),y=a.map((u,j)=>(u-b[j])/2);
if([...x,...y].every(v=>v%2===0&&Math.abs(v)<=4))out.push([...x,...y]);}
return RP[key]=out;
};
for(let k=0;k<12;k++)for(let A=0;A<=12-k;A++)for(let B=A;B<=12-k-A;B++){
let C=12-k-A-B;if(C<B||[A,B,C].filter(v=>v>0).length<2)continue;
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++)for(let d=0;d<=4;d++)for(let e=0;e<=4;e++){
 let f=6-a-b-c-d-e;if(f<0||f>4)continue;
 if((a+b+c+d)%2||(a+b+e+f)%2||(b+d+f)%2!==1)continue;
 masks++;
 let pool=[pair(k+A,a,b),pair(k+B,c,d),pair(k+C,e,f)];
 if(pool.some(x=>!x.length))continue;npair++;
 let m=0,first,all=[];
 for(let a of pool[0])for(let b of pool[1])for(let c of pool[2])
 if(a.every((v,j)=>[-1,1].every(s=>[-1,1].every(t=>{let m=4+s*v+t*b[j]+s*t*c[j];return m>=0&&m%4===0})))){m++;all.push([a,b,c]);first??=[a,b,c];}
 if(m){N+=m;live.push({k,A,B,C,b:[a,b,c,d,e,f],m,first,all});}
}
}
return {masks,npair,N,live};
}
function build(e,p){
 const {A,B,C,k,b}=e;
 const rel=[2,1,3], bits=x=>((x^(x>>1))&1);
 const P=Array.from({length:32},(_,i)=>i>=8?0:(6+(i&4?2:-2)+(i&4?0:0) - 0)/4);
 for(let i=0;i<8;i++){
  const cross=b.reduce((s,v,j)=>s+v*(bits((i&3)&rel[j>>1])^(i>>2&1)*(j&1)),0);
  P[i]=(cross-(i&4?1:0))/2;
 }
 const M=Array.from({length:12},(_,j)=>Array.from({length:4},(_,q)=>(4+(q&2?-1:1)*p[0][j]+(q&1?-1:1)*p[1][j]+(((q>>1)^q)&1?-1:1)*p[2][j])/4));
 const read=i=>[...M[i],...M[i+6]];
 const Q=[7,0,0,0,0,0,0,0,...read(0),...read(1),...read(2)];
 const D=[k,A,B,C,0,0,0,0,...read(3),...read(4),...read(5)];
 let L=[];for(let t=1;t<32;t++)if(D[t]===0){
 let sets=[];
 for(let [name,A,B] of [["M",P,Q],["P",P,P],["Q",Q,Q]]) for(let i=0;i<32;i++)if(A[i]&&B[i^t]&&(name==="M"||i<(i^t)))sets.push([name,i,i^t,A[i],B[i^t]]);
 L.push([t,sets]);}
 return {P,Q,D,L};
}
function overview(){
 const O=E();return O.live.map(e=>{let sh={},zt={};for(let p of e.all){
 let {P,Q,L}=build(e,p), key=[P.filter(x=>x>=2).sort().join(""),Q.slice(8).filter(x=>x>=2).sort().join("")].join("/");
 sh[key]=(sh[key]??0)+1;let zero=L.map(([j,E])=>j+":"+E.reduce((s,[c,i,k,a,b])=>s+(c==="M"?a*b:0),0)).join(",");
 zt[zero]=(zt[zero]??0)+1;
 }return {profile:[e.k,e.A,e.B,e.C],sh,zt:Object.entries(zt).sort((a,b)=>b[1]-a[1]).slice(0,8),example:build(e,e.first)};});
}
function clean(){
 let O=E(),e=O.live[1],R=[];
 for(let p of e.all){let a=build(e,p);
 if(a.Q.slice(8).some(x=>x>=3))continue;
 if(a.L.filter(x=>x[0]<8).every(([j,E])=>E.filter(x=>x[0]!=="M").every(x=>x[3]*x[4]===2)))R.push(a);
 }return R;
}
function orb(){
const R=clean(), key=({Q,D})=>Q.join("")+":"+D.join("");
const map=new Map(R.map(a=>[key(a),a]));
const gens=[ [2,1,4,8,16],[3,2,4,8,16],[1,2,5,8,16],[1,2,6,8,16], [1,2,4,16,8],[1,2,4,24,16], ...[3,4].flatMap(b=>[0,1,2].map(a=>[1,2,4,8,16].map((x,i)=>i===b?x|(1<<a):x)))];
const seen=new Set(), reps=[];
for(let [k,a] of map){
 if(seen.has(k))continue;let queue=[a];seen.add(k);
 for(let i=0;i<queue.length;i++)for(let g of gens){
  let Q=[],D=[];for(let j=0;j<32;j++){let v=g.reduce((s,x,i)=>s^(j>>i&1?x:0),0);Q[v]=queue[i].Q[j];D[v]=queue[i].D[j];}
  let w=key({Q,D}); if(!map.has(w))throw Error("not closed");
  if(!seen.has(w)){seen.add(w);queue.push(map.get(w));}
 }
 reps.push({n:queue.length,a});
}
return {total:R.length,uniq:map.size,reps};
}
function triple(){
 const U=[1,2,3],V=[4,8,12],perm=a=>a.flatMap((x,i)=>a.filter(y=>x!==y).map(y=>[x,y,a.find(z=>z!==x&&z!==y)]));let trans=[];for(let A of perm(U))for(let B of perm(V))for(let swap of [0,1])trans.push(Object.fromEntries(U.flatMap((u,i)=>V.map((v,j)=>[u^v,swap?(A[j]^B[i]):(A[i]^B[j])]))));const R=orb().reps, G=[5,6,7,9,10,11,13,14,15],O=[];
 for(let {a} of R){
  let idx=new Map();for(let [n,F] of [["P",a.P],["Q",a.Q]])F.forEach((v,i)=>{if(v===2)idx.set(i+(n==="Q"?32:0),idx.size);});
  let M=a.L.filter(x=>x[0]>=8).map(([j,E])=>E.filter(e=>e[3]*e[4]===4).map(([n,i,k])=>[idx.get(i+(n==="Q"?32:0)),idx.get(32+k)]));
  M=M.filter(v=>v.length===3); let N=0,first,X=[],Rps=[],active=Array.from({length:9},(_,j)=>M.filter(m=>Math.max(...m.flat())===j));
  let memo=new Map();
  function ok(m){
   let a=m.map(([i,j])=>[0,X[i],X[j],X[i]^X[j]]),[A,B,C]=a;
   if(!A.some(v=>v&&B.includes(v)&&C.includes(v)))return false;
   let all=new Set(A.flatMap(u=>B.flatMap(v=>C.map(w=>u^v^w))));
   return all.size===16;
  }
  function dfs(rem){let j=X.length;if(j===9){N++;first??=X.slice();let k=X.join();if(trans.every(t=>X.map(d=>t[d]).join()>=k))Rps.push(X.slice());return;}for(let i=0;i<rem.length;i++){X.push(rem[i]);if(active[j].every(ok))dfs(rem.filter((_,k)=>i!==k));X.pop();}}
  dfs(G);O.push({M,N,first,Rps,a});if(O.length===1)return O;
 }
 return O;
}
function phase(a,dirs){
 const {Q,P,L}=a, id=(n,i)=>i+(n==="Q"?32:0),O={};
 const dd=[];for(let [n,F] of [["P",P],["Q",Q]])F.forEach((v,i)=>{if(v===2)dd.push(id(n,i));});
 const dir=Object.fromEntries(dd.map((x,j)=>[x,dirs[j]]));
 let n=0n, basis=[], vars=new Map();
 const scalar=()=>1n<<++n;
 const get=i=>{if(!vars.has(i))vars.set(i,Array.from({length:4},scalar));return vars.get(i);};
 const add=(...xs)=>Array.from({length:4},(_,j)=>xs.reduce((s,v)=>s^v[j],0n));
 const parity=x=>((x^(x>>1)^(x>>2)^(x>>3))&1);
 const ann=A=>Array.from({length:15},(_,j)=>j+1).filter(x=>A.every(d=>!parity(x&d)));
 const dot=(z,x,v)=>z.reduce((s,w,k)=>s^((x>>k&1)?w:0n),BigInt(v));
 function insert(x){while(x>1n){let j=x.toString(2).length-1;if(!basis[j]){basis[j]=x;return true;}x^=basis[j];}return x===0n;}
 vars.set(4,[0n,0n,0n,0n]);
 for(let [t,L] of a.L){
 if(t<8){
  for(let [c,i,j,m,n] of L)if(c!=="M"){
    let I=id(c,m===2?i:j),S=id(c,m===2?j:i),d=dir[I],z=add(get(I),get(S),get(t));
    let A=ann([d&3]).find(x=>x<4),B=ann([d&12]).find(x=>!(x&3));
    if(!insert(dot(z,A,1))||!insert(dot(z,B,1)))return false;
  }
 }else{
    let planes=L.filter(e=>e[3]*e[4]===4).map(([m,i,j])=>[id(m==="M"?"P":m,i),id("Q",j)]),
      bases=planes.map(([i,j])=>add(get(i),get(j))),d=planes.map(x=>x.map(i=>dir[i]));
    for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
     let A=ann([...d[i],...d[j]]);if(A.length!==1)throw Error('rank');
     if(!insert(dot(add(bases[i],bases[j]),A[0],1)))return false;
    }
    for(let [m,i,j,x,y] of L)if(m==="Q"&&x*y===1){
     let z=add(get(id("Q",i)),get(id("Q",j)),bases[2]);
     if(!ann(d[2]).every(f=>insert(dot(z,f,0))))return false;
    }
 }
 }
 
 let sol=1n;
 const ev=x=>{let y=x&sol,p=0;while(y){y&=y-1n;p^=1;}return p;};
 for(let j=1;j<basis.length;j++)if(basis[j]&&ev(basis[j]))sol|=1n<<BigInt(j);
 const loc=Object.fromEntries([...vars.entries()].map(([i,v])=>[i,v.reduce((s,x,j)=>s+(ev(x)<<j),0)]));
 let tags=[];for(let [n,F] of [["P",P],["Q",Q]])F.forEach((v,i)=>{if(v===1)tags.push(i)});
 let rank=new Set(tags.reduce((R,x)=>[...new Set([...R,...R.map(y=>x^y)])],[0])).size;
 let A=[],B=[];
 for(let [c,F,T] of [["P",P,A],["Q",Q,B]])F.forEach((v,i)=>{
  if(c==="Q"&&i===0)T.push(0,1,2,3,4,8,12);
  else if(v===1)T.push(i*16+loc[id(c,i)]);
  else if(v===2)T.push(i*16+loc[id(c,i)],i*16+(loc[id(c,i)]^dir[id(c,i)]));
 });
 if(A.length!==10||B.length!==31||A.some(x=>!Number.isInteger(x))||B.some(x=>!Number.isInteger(x)))throw Error("bad reconstruction");
 let load=Array(512).fill(0);
 for(let F of [A,B])F.forEach((x,i)=>{for(let j=0;j<i;j++)load[x^F[j]]++});
 for(let x of A)for(let y of B)load[x^y]+=2;
 const bad=load.flatMap((v,i)=>i&&(v<2||(v-2)%3)?[[i,v]]:[]);
 const zero=bad.filter(([i])=>a.D[i>>4]===0);
 return {n:Number(n),dim:Number(n)-basis.filter(Boolean).length,rank,zero:zero.length,first:zero[0],A,B};

}
function R(){
let {a,Rps}=triple()[0];return Rps.map(d=>[d,phase(a,d)]);
}
function verify(){
 const all=E().live.filter(e=>e.k===0);
 const prune=all.map(e=>{let S=0;for(let p of e.all){let a=build(e,p);if(a.Q.slice(8).includes(4))continue;
 if(a.L.filter(x=>x[0]<8).every(([j,E])=>E.filter(x=>x[0]!=="M").every(x=>Math.min(x[3],x[4])===1)))S++;
 }return S;});
 if(String(prune)!=="0,384")throw Error(JSON.stringify(prune));
 const O=orb();
 if(O.uniq!==384||String(O.reps.map(x=>x.n))!=="192,192")throw Error("orbit");
 const A=O.reps[1].a,M=new Set(),C=new Set();
 const idx=new Map();A.Q.forEach((v,i)=>{if(v===2)idx.set(i,idx.size);});
 for(let [j,L] of A.L.filter(x=>x[0]>=8)){
  let m=L.filter(e=>e[0]==="M"&&e[3]*e[4]===4);
  if(m.length!==2||m[0][1]===m[1][1]||(m[0][2]>>3)!==(m[1][2]>>3))throw Error("2 mixed planes");
  const E=L.filter(e=>e[0]==="Q");
  if(E.length!==4||E.some(e=>e[3]*e[4]!==2))throw Error("4 edges");
  M.add(E.map(e=>idx.get(e[3]===2?e[1]:e[2])).sort().join());
  C.add(m[0][2]>>3);
 }
 if(String([...M].sort())!=="0,1,2,3,0,1,4,5,2,3,4,5"||C.size!==3)throw Error("ordinary XOR");
 const X=R(), pass=X.filter(([,a])=>a!==false);
 if(X.length!==10||pass.length!==6||pass.some(([,a])=>a.dim!==25||a.rank!==32||!a.zero))throw Error(JSON.stringify(X));
 console.log(JSON.stringify({prune,orbit:O.reps.map(x=>x.n),necessaryDirections:X.length,linearSurvivors:pass.map(([d,a])=>[d,a.dim,a.rank,a.first])}));
}
verify();