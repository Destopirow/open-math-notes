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
function orbs(){
 const Jg=[];
 for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++){let T=Array.from({length:8},(_,i)=>(i&1?a:0)^(i&2?b:0)^(i&4?c:0));if(new Set(T).size===8)Jg.push([a,b,c,T]);}
 const Vg=[[1,2,4,16,8],[1,2,4,24,16], ...[3,4].flatMap(b=>[0,1,2].map(a=>[1,2,4,8,16].map((x,i)=>i===b?x|(1<<a):x)))];
 const key=({Q,D})=>Q.join("")+":"+D.join("");
 return E().live.filter(e=>e.k>0).map(e=>{
  const R=e.all.map(p=>build(e,p)), map=new Map(R.map(a=>[key(a),a])), m=R[0];
  const G=[...Vg,...Jg.filter(([a,b,c,T])=>T.every((j,i)=>m.P[j]===m.P[i]&&m.D[j]===m.D[i])).map(([a,b,c])=>[a,b,c,8,16])];
  const seen=new Set(), reps=[];
  for(let [k,a] of map){
   if(seen.has(k))continue;let queue=[a];seen.add(k);
   for(let i=0;i<queue.length;i++)for(let g of G){
    let Q=[],D=[];for(let j=0;j<32;j++){let v=g.reduce((s,x,i)=>s^(j>>i&1?x:0),0);Q[v]=queue[i].Q[j];D[v]=queue[i].D[j];}
    let w=key({Q,D}); if(!map.has(w))throw Error("not closed");
    if(!seen.has(w)){seen.add(w);queue.push(map.get(w));}
   }
   reps.push({n:queue.length,a});
  }
  return {e:[e.k,e.A,e.B,e.C],total:R.length,uniq:map.size,reps};
 });
}
function prepare(a,q,dsite,k){
 let cap=Array(16).fill(2);cap[0]=0;if(Array.isArray(dsite)){dsite.forEach(d=>cap[d]+=3);}else cap[dsite]+=3*k;
 q.forEach((v,i)=>{for(let j=0;j<i;j++)cap[v^q[j]]--;});
 if(cap.some(x=>x<0))return;
 let vars=[], map=new Map();
 for(let [n,F] of [["P",a.P],["Q",a.Q]])F.forEach((v,i)=>{if(v>=2&&!(n==="Q"&&i===0)){map.set(n+i,vars.length);vars.push({n,i,v});}});
 const rem=Array.from({length:16},(_,i)=>i).filter(i=>!q.includes(i)), D={1:[{S:[0],C:[],id:"0"}]};
 for(let v of new Set(vars.map(x=>x.v))){
  D[v]=[];for(let m=0;m<2**15;m++){
    const S=[0,...Array.from({length:15},(_,i)=>i+1).filter(x=>m>>(x-1)&1)];if(S.length!==v)continue;
    const id=S.join();if(S.some(x=>S.map(u=>u^x).sort((a,b)=>a-b).join()<id))continue;
    const C=[]; S.forEach((x,i)=>{for(let j=0;j<i;j++)C.push(x^S[j]);});
    if(C.some(x=>C.filter(v=>v===x).length>cap[x]))continue;
    D[v].push({S,C,id});
  }
 }
 const boxes=a.L.filter(([j,E])=>j<8).map(([j,E])=>[j,E.filter(e=>e[0]!=="M").map(([n,i,t,v,w])=>[map.get(n+i)??-1,map.get(n+t)??-1])]);
 return {vars,cap,D,boxes,rem};
}
function domains(){
 return orbs().filter(e=>e.e[0]===1).map(e=>[e.e,e.reps.map(({a})=>[[[0,1,2,3,4,8,12],1],[[0,1,2,3,4,8,12],5],[[0,1,2,3,4,5,8],1]].map(([q,d])=>{let P=prepare(a,q,d,1);return {vars:P.vars.map(v=>v.v).sort(),D:Object.fromEntries(Object.entries(P.D).map(([a,b])=>[a,b.length]))};}))]);
}
function choose(P,stop=1){
 const {vars,cap,D,boxes,rem}=P,n=vars.length,adj=Array.from({length:n},()=>new Set()), x=Array(n), fixed=D[1][0], S=Array(16).fill(0);rem.forEach(r=>S[r]=1);
 for(let [t,L] of boxes)for(let [i,j] of L)if(i>=0&&j>=0){adj[i].add(j);adj[j].add(i);}
 const cache=new Map();
 function tr(a,b){
  const key=a.id+"|"+b.id;if(cache.has(key))return cache.get(key);
  let u=Array(16).fill(0);for(let x of a.S)for(let y of b.S)u[x^y]++;
  const L=Array.from({length:16},(_,z)=>z).filter(z=>u.every((v,i)=>!v||(v<=2&&S[i^z]))).map(z=>u.flatMap((v,i)=>v?[[i^z,v]]:[]));
  cache.set(key,L);return L;
 }
 function pack(L){
  let F=L.map(([i,j])=>tr(i<0?fixed:x[i],j<0?fixed:x[j])).sort((a,b)=>a.length-b.length), count=Array(16).fill(0);
  function dfs(i){
   if(i===F.length)return true;
   for(let p of F[i])if(p.every(([z,a])=>count[z]+a<=2)){
    p.forEach(([z,a])=>count[z]+=a);
    if(dfs(i+1))return true;
    p.forEach(([z,a])=>count[z]-=a);
   }
   return false;
  }
  return dfs(0);
 }
 const order=vars.map((_,i)=>i).sort((a,b)=>adj[b].size-adj[a].size||vars[b].v-vars[a].v);
 let tested=0,win=0,first;
 function go(j){
  if(j===n){tested++; if(boxes.every(([t,L])=>pack(L))){win++;first??=x.map(a=>a.S);return win>=stop;}return false;}
  let i=order[j];
  for(let a of D[vars[i].v]){
   if(!a.C.every(v=>cap[v]>=a.C.filter(w=>v===w).length))continue;
   if(![...adj[i]].every(k=>!x[k]||tr(a,x[k]).length))continue;
   x[i]=a;for(let v of a.C)cap[v]--;
   if(go(j+1))return true;
   for(let v of a.C)cap[v]++;x[i]=null;
  }
  return false;
 }
 go(0);return {tested,win,first};
}
function runK1(){
 return orbs().filter(e=>e.e[0]===1).map(e=>[e.e,e.reps.map(({a})=>[[[0,1,2,3,4,8,12],1],[[0,1,2,3,4,8,12],5],[[0,1,2,3,4,5,8],1]].map(([q,d])=>choose(prepare(a,q,d,1))))]);
}
function ntest(a,q,d,stop=Infinity){
 const T=prepare(a,q,d,1), {vars,cap,D,boxes,rem}=T,n=vars.length,adj=Array.from({length:n},()=>new Set()), x=Array(n), fixed=D[1][0], S=Array(16).fill(0);rem.forEach(r=>S[r]=1);
 const id=new Map(vars.map(({n,i},j)=>[n+i,j]));
 for(let [t,L] of a.L)if(t<8&&(L.filter(x=>x[0]==="M").length!==1||!L.some(x=>x[0]==="M"&&x[3]===1&&x[4]===7)))throw Error("central anchor");
 const B=[...boxes.map(([t,L])=>[1,L.map(([i,j])=>[i,j,1])]),...a.L.filter(([t,E])=>t>=8).map(([t,E])=>[0,E.map(([m,i,j])=>[id.get((m==="M"?"P":m)+i)??-1,id.get((m==="P"?"P":"Q")+j)??-1,m==="M"?2:1])])];
 for(let [t,L] of B)for(let [i,j] of L)if(i>=0&&j>=0){adj[i].add(j);adj[j].add(i);}
 const cache=new Map(), pm=new Map();
 function tr(a,b,w,r){
  const key=[a.id,b.id].sort().join("|")+":"+w+":"+r;if(cache.has(key))return cache.get(key);
  let u=Array(16).fill(0);for(let x of a.S)for(let y of b.S)u[x^y]+=w;
  const L=Array.from({length:16},(_,z)=>z).filter(z=>u.every((v,i)=>!v||(v<=2&&(!r||S[i^z])))).map(z=>u.reduce((m,v,i)=>m+(v?v*4**(i^z):0),0));
  const ret={key,L:[...new Set(L)]};cache.set(key,ret);return ret;
 }
 function pack(r,L){
  let F=L.map(([i,j,w])=>tr(i<0?fixed:x[i],j<0?fixed:x[j],w,r)).sort((a,b)=>a.L.length-b.L.length||a.key.localeCompare(b.key));
  let K=F.map(u=>u.key).join("/");if(pm.has(K))return pm.get(K);
  let ok=false;
  function dfs(i,c){
   if(i===F.length)return true;
   for(let p of F[i].L){
     let z=(c+p)>>>0;
     if(((z&(z>>>1)&0x55555555)!==0)||((c&p&0xaaaaaaaa)!==0))continue;
     if(dfs(i+1,z))return true;
   }
   return false;
  }
  if(F[0].L.length&&!r)ok=dfs(1,F[0].L[0]);
  // The exterior box permits a common translation, the central box does not.
  if(r)ok=F[0].L.some(p=>dfs(1,p));
  pm.set(K,ok);return ok;
 }
 const cond=vars.map((_,i)=>[]);
 for(let [r,L] of B)for(let [i,j,w] of L)if(i>=0&&j>=0){cond[i].push([j,w,r]);cond[j].push([i,w,r]);}
 const order=vars.map((_,i)=>i).sort((a,b)=>adj[b].size-adj[a].size||vars[b].v-vars[a].v);
 let tested=0,win=0,first;
 function go(j){
  if(j===n){tested++; if(B.every(([r,L])=>pack(r,L))){win++;first??=x.map(a=>a.S);}return win>=stop;}
  let i=order[j];
  for(let a of D[vars[i].v]){
   if(!a.C.every(v=>cap[v]>=a.C.filter(w=>v===w).length))continue;
   if(!cond[i].every(([k,w,r])=>!x[k]||tr(a,x[k],w,r).L.length))continue;
   x[i]=a;for(let v of a.C)cap[v]--;
   if(go(j+1))return true;
   for(let v of a.C)cap[v]++;x[i]=null;
  }
 }
 go(0);return {tested,win,first,cache:pm.size};
}
function z1(){
 const a=orbs()[2].reps[0].a;
 return [ntest(a,[0,1,2,3,4,8,12],1),ntest(a,[0,1,2,3,4,8,12],5)];
}
function extras(q,k){
  let G=[],bs=[1,2,4,8];const key=h=>h.slice().sort((a,b)=>a-b).join();
  const Wanted=key(q);
  for(let a=1;a<16;a++)for(let b=1;b<16;b++)for(let c=1;c<16;c++)for(let d=1;d<16;d++){
    const u=[a,b,c,d], T=Array.from({length:16},(_,i)=>u.reduce((v,w,j)=>(i>>j&1)?v^w:v,0));
    if(new Set(T).size!==16)continue;
    let Q=q.map(x=>T[x]);if(Q.some(x=>key(Q.map(y=>x^y))===Wanted))G.push(T);
  }
  let ret=[], D=[];function dfs(lo,n){
   if(!n){let cap=0;if(q[5]===5&&!D.includes(1))return;let A=key(D);if(G.every(t=>key(D.map(x=>t[x]))>=A))ret.push(D.slice());return;}
   for(let i=lo;i<16;i++){D.push(i);dfs(i,n-1);D.pop();}
  }
  dfs(1,k);return {G:G.length,D:ret};
}
function zg(){
 const types=[[0,1,2,3,4,8,12],[0,1,2,3,4,5,8]];
 return [2,3].map(k=>types.map(q=>extras(q,k)));
}

const zs=zg(),rs=orbs().filter(e=>e.e[0]>1),f=ntest;
const sizes=rs.map(e=>e.reps.map(a=>a.n));
if(JSON.stringify(sizes)!=="[[192,192,768],[192]]"||JSON.stringify(zs.map(r=>r.map(a=>[a.G,a.D.length])))!=="[[[72,8],[48,4]],[[72,27],[48,16]]]")throw Error("orbits");
let out=[];
for(let i=0;i<2;i++)for(let r=0;r<rs[i].reps.length;r++){
 const ql=[[0,1,2,3,4,8,12],[0,1,2,3,4,5,8]];
 for(let m=0;m<2;m++){
  let N=0;for(let D of zs[i][m].D){
   let S=f(rs[i].reps[r].a,ql[m],D,1);
   if(S.win||S.tested)throw Error(JSON.stringify({i,r,m,D,S}));
   N++;
  }
  out.push([i+2,r,m,N]);
 }
}
if(out.reduce((s,v)=>s+v[3],0)!==79)throw Error("record count");
console.log(JSON.stringify({sizes,out,allLeaves:0}));