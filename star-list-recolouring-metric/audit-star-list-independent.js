// Independent exact finite checks: full-state BFS vs direct two-state
// leaf automata on enumerated simple centre paths. No ordered-penalty formula.
"use strict";
const chk=x=>{if(!x)throw Error("check failed")};
const R=n=>Array.from({length:n},(_,i)=>i), inf=Infinity;
// A leaf is [list of two colours, source colour, target colour].
function bfs(k,s,t,L){
  const n=L.length,start=[s,...L.map(l=>l[1])],target=[t,...L.map(l=>l[2])].join(",");
  const q=[start],seen=new Map([[start.join(","),0]]);
  for(let i=0;i<q.length;i++){
    const x=q[i], key=x.join(","), dist=seen.get(key);
    if(key===target)return dist;
    function put(j,v){
      if(v===x[j])return;
      const y=x.slice();y[j]=v;
      const z=y.join(",");
      if(!seen.has(z)){seen.set(z,dist+1);q.push(y);}
    }
    for(let d=0;d<k;d++)if(x.slice(1).every(v=>v!==d))put(0,d);
    for(let j=0;j<n;j++)for(const d of L[j][0])if(d!==x[0])put(j+1,d);
  }
  return inf;
}
function route(I,L){
  let ans=I.length-1;
  for(const [B,u,v] of L){
    let f=B.map(x=>u===x?0:inf);
    for(let i=0;i+1<I.length;i++){
      const c=I[i],d=I[i+1],g=[inf,inf];
      for(let x=0;x<2;x++)if(B[x]!==c)for(let y=0;y<2;y++)if(B[y]!==c&&B[y]!==d){
        for(let z=0;z<2;z++)if(B[z]!==d)g[z]=Math.min(g[z],f[x]+(x!==y)+(y!==z));
      }
      f=g;
    }
    ans+=Math.min(...B.map((x,j)=>x===I.at(-1)?inf:f[j]+(x!==v)));
  }
  return ans;
}
function dfs(k,s,t,L){
  const adj=(a,b)=>a!==b&&L.every(([B])=>B.some(x=>x!==a&&x!==b));
  let best=inf;
  function go(P,seen){
    const c=P.at(-1);
    if(c===t){best=Math.min(best,route(P,L));return;}
    for(let d=0;d<k;d++)if(!seen.has(d)&&adj(c,d)){
      seen.add(d);go(P.concat(d),seen);seen.delete(d);
    }
  }
  go([s],new Set([s]));
  return best;
}
let exact=0;
for(let s=0;s<3;s++)for(let t=0;t<3;t++){
  const options=[];
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)
    for(const u of [a,b])if(u!==s)for(const v of [a,b])if(v!==t)options.push([[a,b],u,v]);
  function go(i,L){
    chk(dfs(3,s,t,L)===bfs(3,s,t,L));exact++;
    if(L.length<3)for(let j=i;j<options.length;j++)go(j,L.concat([options[j]]));
  }
  go(0,[]);
}
for(let r=1;r<=6;r++)for(const forward of [false,true]){
  const L=[[[0,2],2,2],[[0,3],3,3],[[0,4],4,0],[[1,4],1,1],[[2,4],2,2],
     ...R(r).map(()=>[[1,3],forward?1:3,forward?3:1])];
  chk(bfs(5,0,4,L)===13+(forward?3:1)*r);
}
// Recreate exact-3-input reduction and use the leaf automata, not its formula,
// for every simple centre route on small satisfiable and unsatisfiable examples.
function sat(n,F){
  const h=n+F.length,U=R(h).map(i=>i<n?2:3),P=R(h+1);let k=P.length;
  const X=U.map(m=>R(m).map(()=>k++)),L=[],edge=new Set(),key=(i,j)=>Math.min(i,j)*k+Math.max(i,j);
  for(let i=0;i<h;i++)for(const z of X[i]){
    edge.add(key(P[i],z));edge.add(key(P[i+1],z));
  }
  const tally=Array(k).fill(0);
  for(let a=0;a<k;a++)for(let b=a+1;b<k;b++)if(!edge.has(key(a,b))){
    if(a===0&&b===h)L.push([[a,b],b,a]);
    else for(const z of [a,b])if(z!==0&&z!==h){L.push([[a,b],z,z]);tally[z]++;}
  }
  const D=Math.max(...tally);
  for(let i=0;i<k;i++)if(i!==0&&i!==h)for(let j=tally[i];j<D;j++)L.push([[i,k],i,i]);
  for(let c=0;c<F.length;c++)for(let o=0;o<3;o++){
    const l=F[c][o],a=X[Math.abs(l)-1][Number(l<0)],b=X[n+c][o];
    L.push([[a,b],a,b]);
  }
  const best=dfs(k,0,h,L),base=2*h+2*D*(2*h-1)+1+3*F.length;
  let unsat=F.length;
  for(let m=0;m<2**n;m++)unsat=Math.min(unsat,F.filter(C=>!C.some(l=>!!(m&(1<<(Math.abs(l)-1)))===(l>0))).length);
  chk(best===base+2*unsat);
  return [best,base,unsat];
}
console.log(JSON.stringify({exhaustiveStars:exact,twinBFS:12,sat:[
  sat(1,[[1,1,1],[-1,-1,-1]]),
  sat(1,[[1,1,1],[1,1,1]]),
  sat(2,[[1,-2,1],[-1,2,-1]])
]}));
