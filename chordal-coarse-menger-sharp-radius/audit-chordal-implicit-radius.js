
function assert(b,msg){if(!b)throw Error(msg)}
function graph(n,edges){let g=Array.from({length:n},()=>[]);for(let [x,y] of edges){if(x===y||g[x].includes(y))continue;g[x].push(y);g[y].push(x)}return g}
function distances(g){return g.map((_,s)=>{let d=g.map(()=>Infinity);d[s]=0;let q=[s];for(let x of q)for(let y of g[x])if(!Number.isFinite(d[y])){d[y]=d[x]+1;q.push(y)}return d})}
function shortest(g,S,T,go,zero){let t=new Set(T);for(let s of S)if(go[s]){let q=[s],p=g.map(()=>-2);p[s]=-1;for(let x of q){if(t.has(x)&&(zero||x!==s)){let a=[];while(x>=0){a.push(x);x=p[x]}return a.reverse()}for(let y of g[x])if(go[y]&&p[y]===-2){p[y]=x;q.push(y)}}}return null}
function allpaths(g,S,T,zero){let out=new Map,ts=new Set(T);
 function f(x,mask,len){if(ts.has(x)&&(len>1||zero))out.set(mask,g.map((_,i)=>i).filter(i=>(mask>>i)&1));
 for(let y of g[x])if(!(mask&(1<<y)))f(y,mask|(1<<y),len+1)}
 for(let x of S)f(x,1<<x,1);return [...out.values()];}
const metric=(D,A,B)=>Math.min(...A.flatMap(a=>B.map(b=>D[a][b])));
function alg(g,Td,S,T,d,zero){let D=distances(g),q=Math.floor((d-1)/2),hit=[],out=[];
 const K=g.map((_,x)=>Td.flatMap((t,i)=>t.b.some(v=>D[x][v]<=q)?[i]:[]));
 const anc=Td.map((_,i)=>{let a=[];for(let v=i;v>=0;v=Td[v].parent)a.push(v);return a});
 const order=Td.map((_,i)=>i).sort((a,b)=>anc[b].length-anc[a].length);
 for(;;){let moved=false;for(let t of order){let go=K.map(a=>a.every(x=>anc[x].includes(t)&&!hit.includes(x)));let path=shortest(g,S,T,go,zero);
 if(path){hit.push(t);out.push(path);moved=true;break;}}if(!moved)break;}
 return {hit,out};}
function optimum(D,ps,d){let a=ps.filter((u,i)=>!ps.some((v,j)=>j!==i&&v.length<u.length&&v.every(x=>u.includes(x))));
 let best=0;function f(i,p){best=Math.max(best,p.length);for(let j=i;j<a.length;j++)if(p.every(v=>metric(D,v,a[j])>=d))f(j+1,[...p,a[j]])}f(0,[]);return best}
let s=167;function rnd(n){s=(Math.imul(s,1664525)+1013904223)|0;return ((s>>>8)%n)}
let cases=0,even=0,overlap=0;
for(let z=0;z<80;z++){let td=[{parent:-1,b:[0,1]}],edges=[[0,1]],n=2;while(n<8){
 let p=rnd(td.length),b=td[p].b.filter(()=>rnd(3)===0);if(!b.length&&rnd(5)!==0)b=[td[p].b[0]];b.push(n++);td.push({parent:p,b});for(let x of b)for(let y of b)if(x<y)edges.push([x,y]);}
 let g=graph(n,edges),D=distances(g),S=g.flatMap((_,i)=>rnd(2)?[i]:[]),T=g.flatMap((_,i)=>rnd(2)?[i]:[]);
 if(S.some(x=>T.includes(x)))overlap++;
 for(let zero of [false,true]){let ps=allpaths(g,S,T,zero);for(let d=2;d<=7;d++){let {hit,out}=alg(g,td,S,T,d,zero);
  assert(hit.length===out.length&&new Set(hit).size===hit.length,'counts');
  for(let i=0;i<out.length;i++)for(let j=0;j<i;j++)assert(metric(D,out[i],out[j])>=d,'packing');
  assert(ps.every(p=>hit.some(i=>metric(D,[td[i].b[0]],p)<=Math.ceil(d/2))),'cover');
  if(d%2===0){assert(optimum(D,ps,d)===out.length,'even optimum');even++}
  cases++;}}}
function build(lower,param,r){
 let edges=[],core=lower==="odd"?2*param-1:param;for(let i=0;i<core;i++)for(let j=i+1;j<core;j++)edges.push([i,j]);
 let groups=[];if(lower==="odd"){for(let m=0;m<2**core;m++){let X=Array.from({length:core},(_,i)=>i).filter(i=>(m>>i)&1);if(X.length===param)groups.push(X);}}else for(let i=0;i<core;i++)groups.push([i]);
 let n=core,S=[],T=[];for(let X of groups){let a=X[0];if(lower==="odd"){a=n++;for(let j of X)edges.push([j,a]);}
 for(let i=1;i<=r;i++){if(i===r)S.push(a);edges.push([a,n]);a=n++;}T.push(a);}
 return [graph(n,edges),S,T];}
function mincover(D,S,T,rad){let masks=[];for(let v=0;v<D.length;v++){let x=0;for(let i=0;i<S.length;i++)if(Math.min(D[v][S[i]],D[v][T[i]])<=rad)x|=1<<i;masks.push(x)}
 let dp=Array(1<<S.length).fill(Infinity);dp[0]=0;for(let z=0;z<dp.length;z++)for(let x of masks)dp[z|x]=Math.min(dp[z|x],dp[z]+1);return dp.at(-1);}
let lows=[];
for(let r=1;r<=4;r++)for(let [kind,param] of [["even",5],["odd",2],["odd",3]]){let [g,S,T]=build(kind,param,r),D=distances(g),d=2*r+(kind==="odd"?1:0),rad=Math.ceil(d/2)-1;
 assert(!S.some(x=>T.includes(x)),"term overlap");for(let x of S)for(let y of S)assert(D[x][y]<d,"far terminals");
 let n=mincover(D,S,T,rad);assert(n===param,"lower cover");lows.push([d,rad,g.length,n]);}
console.log(JSON.stringify({cases,even,overlap,lows}));
