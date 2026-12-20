
function rank5Aff(Q){
 const G=[];
 function go(p,L){
  if(L.length){for(let v of L)go([...p,v],L.filter(x=>x!==v));return;}
  let A=Q.map(x=>x^Q[0]),B=p.map(x=>x^p[0]), F=Array(32).fill(null);F[0]=0;
  for(let i=1;i<7;i++)for(let x=0;x<32;x++)if(F[x]!==null){let y=x^A[i],v=F[x]^B[i];if(F[y]!==null&&F[y]!==v)return;F[y]=v;}
  if(new Set(F).size===32)G.push({F,o:p[0]^F[Q[0]]});
 }
 go([],Q);return G;
}
function r2calc(){
 const Q=[0,1,2,3,4,8,16],R=Array.from({length:32},(_,i)=>i).filter(x=>!Q.includes(x)), G=rank5Aff(Q);
 const C0=Array(32).fill(0); Q.forEach((v,i)=>{for(let j=0;j<i;j++)C0[v^Q[j]]++;});
 const key=x=>x.slice().sort((a,b)=>a-b).map(x=>String(x).padStart(2,"0")).join("");
 let out=[];
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  let A=[R[i],R[j]],W=C0.slice();W[R[i]^R[j]]++;
  A.forEach(x=>Q.forEach(y=>W[x^y]+=2));let k=W.reduce((s,v)=>s+Math.floor(v/3),0);
  if(k!==5||G.some(({F,o})=>key(A.map(v=>F[v]^o))<key(A)))continue;
  const C=W.map((v,i)=>i?2+3*Math.floor(v/3)-v:0);
  out.push({A,C});
 }
return out;
}
function shapes(n,C){
 const O=[];
 function add(S,k){
  if(S.length===n){
   const key=a=>a.map(x=>String(x).padStart(2,"0")).join();
   if(S.some(x=>key(S.map(y=>x^y).sort((a,b)=>a-b))<key(S)))return;
   const d=S.flatMap((v,i)=>S.slice(0,i).map(w=>v^w));
   if(d.some(x=>d.filter(y=>x===y).length>C[x]))return;
   O.push({S,d});return;
  }
  for(let i=k;i<=32-(n-S.length);i++)if(S.every(x=>C[x^i]))add([...S,i],i+1);
 }
 add([0],1);return O;
}
function k5phys(){
 let O=[];
 for(let {A,C} of r2calc()){
 const t=shapes(3,C),U=shapes(4,C);
 const ms=(S,T)=>S.flatMap(x=>T.map(y=>x^y));
 const mask=x=>x.reduce((s,v)=>(s|(1<<v))>>>0,0);
 const m=t.map(({S})=>U.map(({S:T})=>{let x=ms(S,T);return new Set(x).size===x.length?x:null;}));
 const cap=(...a)=>{let H=C.slice();for(let x of a.flat())if(--H[x]<0)return null;return H;};
 let n=0,N=0,first,wins=[];
 for(let a=0;a<t.length;a++)for(let b=a;b<t.length;b++){
  if(!cap(t[a].d,t[b].d))continue;
  const L=U.map((v,i)=>i).filter(i=>m[a][i]&&m[b][i]);
  for(let i=0;i<L.length;i++)for(let j=i;j<L.length;j++){
    const u=L[i],v=L[j], H=cap(t[a].d,t[b].d,U[u].d,U[v].d);if(!H)continue;
    n++;
    const bad=(mask(ms(m[a][u],m[b][v]))|mask(ms(m[b][u],m[a][v])))>>>0;
    if(bad!==0xffffffff){N++;let w={C:t[a].S,D:t[b].S,U:U[u].S,V:U[v].S,shifts:Array.from({length:32},(_,i)=>i).filter(x=>!(bad>>>x&1)),H};first??=w;wins.push(w);}
  }
 }
 O.push({A,t:t.length,U:U.length,n,N,first,wins});
 }
 return O;
}
function packing5(){
 let F=k5phys(),count=0, first,npair=0;
 const pts=Array.from({length:32},(_,i)=>i), out=[];
 const sum=(A,B)=>A.flatMap(a=>B.map(b=>a^b));
 const m=(S)=>S.reduce((s,v)=>(s|(1<<v))>>>0,0);
 for(let {A,wins} of F)for(let w of wins)for(let z of w.shifts){
  const occ0=new Set([...sum(w.C,w.U),...sum(w.D,w.V).map(x=>x^z)]), occ1=new Set([...sum(w.C,w.V),...sum(w.D,w.U).map(x=>x^z)]);
  const rem=[pts.filter(x=>!occ0.has(x)),pts.filter(x=>!occ1.has(x))];
  if(rem.some(x=>x.length!==8))throw Error("ordinary remainder");
  const map=rem.map(R=>Array.from({length:32},(_,a)=>Array.from({length:32},(_,b)=>{
    const H=[0,a,b,a^b];
    if(!a||!b)return [];
    return R.filter(x=>H.every(v=>R.includes(x^v))).map(x=>({x,L:H.map(v=>R.indexOf(x^v))}));
  })));
  const cache=map.map(()=>new Map());
  function sig(g,DS){
   const key=DS.map(z=>z.slice().sort((a,b)=>a-b).join()).join(":");
   if(cache[g].has(key))return cache[g].get(key);
   const p=DS.map(([a,b])=>map[g][a][b]), H=Array(8).fill(0),T=[], S=new Set();
   function dfs(i){
    if(i===4){S.add((T[0]^T[1])+32*(T[2]^T[3]));return;}
    for(let {x,L} of p[i]){
     if(!L.every(v=>H[v]<=1&&(!((L.indexOf(v)!==L.lastIndexOf(v)))||H[v]===0)))continue;
     L.forEach(y=>H[y]++);T.push(x);dfs(i+1);T.pop();L.forEach(y=>H[y]--);
    }
   }
   dfs(0); cache[g].set(key,S);return S;
  }
  let n=0;
  let ds=w.H.flatMap((v,i)=>Array(v).fill(i));
  for(let spare of new Set(ds)){
   let dd=ds.slice();dd.splice(dd.indexOf(spare),1);
   const a=[],b=[];
   function go(R){
    let i=a.length;if(i===4){
     const x=a.map((v,i)=>[v,b[i]]), y=a.map((v,i)=>[v,b[i^1]]);
     const s=sig(0,x);if(!s.size)return;
     const t=sig(1,y);if(!t.size)return;
     npair++;
     if([...s].some(x=>t.has(x))){n++;count++;first??={A,w,z,spare,a:a.slice(),b:b.slice(),rem};}
     return;
    }
    for(let p=0;p<R.length;p++){
      if(p&&R[p]===R[p-1])continue;
      if(i===0&&p>0)break; // permute two J pairs and swap within either pair, applied to both groups
      let S=R.filter((x,q)=>q!==p);
      for(let j=0;j<S.length;j++){
        if(j&&S[j]===S[j-1])continue;
        if(!map[0][R[p]][S[j]].length)continue;
        if((i&1)&&(!map[1][a[i-1]][S[j]].length||!map[1][R[p]][b[i-1]].length))continue;
        a.push(R[p]);b.push(S[j]);go(S.filter((x,q)=>q!==j));a.pop();b.pop();
      }
    }
   }
   // smallest actual token could belong to either outside V source; those two sources are interchangeable.
   go(dd);
  }
  if(n)out.push({A,z,n});
 }
 return {count,npair,first,out};
}
const P=r2calc(), O=k5phys(), F=packing5();
if(String(P.map(a=>a.A.join()))!=="5,30,12,29,29,30"||String(O.map(x=>x.n))!=="154,366,30096"||String(O.map(x=>x.N))!=="0,0,288"||F.count||F.npair)throw Error(JSON.stringify({P,O,F}));
console.log(JSON.stringify({A:P.map(x=>x.A), shapes:O.map(({A,t,U,n,N})=>({A,t,U,n,N})),F},null,2));