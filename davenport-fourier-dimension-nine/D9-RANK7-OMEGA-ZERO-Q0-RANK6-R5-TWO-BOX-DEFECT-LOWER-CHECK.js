
function rank6Joint(over={}){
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
 const K=[[5,[7,8,9,11]]];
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
     if(c>k||e>(over[k]??12-k))return false;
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
const O=rank6Joint(), S=rank6Joint({11:2}), W=rank6Joint({11:3});
if(String(O.map(x=>x.A))!=="3,7,15,113"||String(O.map(x=>x.ok))!=="1,1,0,0"||S[3].ok!==0||W[3].ok!==3)throw Error(JSON.stringify({O,S,W}));
console.log(JSON.stringify({O,extraSlack:{two:S[3],three:W[3]}},null,2));