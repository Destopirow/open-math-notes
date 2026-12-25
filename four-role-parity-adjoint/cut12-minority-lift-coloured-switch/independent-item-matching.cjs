function independentD9(){
const C2=n=>n*(n-1)/2,e=6;
let rows=[];for(let k=1;k<=e;k++)for(let x=0;x<=2;x++)for(let u=0;u<=2-x;u++)for(let v=0;v<=8-x;v++){let y=2+3*k-x-2*(u+v);if(y>=0&&y<=7-u&&y+v<=10)rows.push([k,x,y,u,v])}
const credit=([k,x,y,u,v])=>k%2*y+u*v;
function modes(o,m){let [k,x,y,u,v]=o;return [[Math.floor((u+v)/2),C2(u)+C2(v)+x*y],[Math.floor(u/2),C2(u)],[Math.floor(v/2),C2(v)],[Math.min(u,v),x*y]][m]}
let raw=rows.length,stages=[];
while(true){let old=rows.length;for(let m=0;m<4;m++){let dp=Array.from({length:e+1},()=>Array(11).fill(-1));dp[0][0]=0;
for(let t=0;t<e;t++)for(let c=0;c<=10;c++)if(dp[t][c]>=0)for(let o of rows){let k=o[0];if(t+k>e)continue;let nc=Math.min(10,c+credit(o));dp[t+k][nc]=Math.max(dp[t+k][nc],dp[t][c]+modes(o,m)[0]);}
rows=rows.filter(o=>Math.max(...dp[e-o[0]].slice(Math.max(0,10-credit(o))))>=modes(o,m)[1]);}stages.push(rows.length);if(rows.length===old)break;}
let hist=[];function visit(start,left,S){if(left){for(let j=start;j<rows.length;j++)if(rows[j][0]<=left)visit(j,left-rows[j][0],[...S,rows[j]]);return;}
let rem=[16,70,14,80],delta=0,cy=0;for(let o of S){let [k,x,y,u,v]=o;[x,y,u,v].forEach((a,i)=>rem[i]-=a);delta+=u*v-x*y;cy+=credit(o);}if(cy<10)return;
let N=[(rem[0]-delta)/2,(rem[1]-delta)/2,delta,rem[2],rem[3]];if(N.some(a=>a<0||a%1))return;
let rt=[...S.map(a=>[1,...a.slice(1)]),...[[2,0,0,0],[0,2,0,0],[1,1,0,0],[0,0,1,0],[0,0,0,1]].map((o,i)=>[N[i],...o])].filter(o=>o[0]>0);
let parity=Array(8).fill(0),loc=new Map();for(let [w,x,y,u,v] of rt){[C2(x),C2(y),C2(u),C2(v),x*u,x*v,y*u,y*v].forEach((a,i)=>parity[i]+=w*a);let k=x+":"+u;loc.set(k,(loc.get(k)||0)+w);}
if(parity.some(x=>x%2)||[...loc.values()].some(x=>x%2))return;
hist.push({S,N,rt,dC:(loc.get("2:0")||0)/2,dD:(loc.get("0:2")||0)/2,m:(loc.get("1:1")||0)/2});
}visit(0,e,[]);
let pairs=[];for(let i=0;i<4;i++)for(let j=i;j<4;j++)pairs.push([i,j]);const ix=(i,j)=>pairs.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));let cache=new Map();
function cap(v){let key=v.join(",");if(cache.has(key))return cache.get(key);let items=v.flatMap((n,i)=>Array(n).fill(i)),n=items.length,full=(1<<n)-1,out=new Int8Array(1024);
for(let J=1;J<1024;J++){let mem=new Int8Array(1<<n).fill(-1);mem[0]=0;function f(mask){if(mem[mask]>=0)return mem[mask];let a=31-Math.clz32(mask&-mask),rest=mask^(1<<a),best=f(rest);for(let b=a+1;b<n;b++)if((rest>>b&1)&&(J>>ix(items[a],items[b])&1))best=Math.max(best,1+f(rest^(1<<b)));return mem[mask]=best;}out[J]=f(full);}cache.set(key,out);return out;}
let kept=[];for(let h of hist){let T=new Int16Array(1024),valid=true;for(let [w,...v] of h.rt){let t=cap(v);for(let J=1;J<1024;J++)T[J]+=w*t[J]}for(let [w,...v] of h.rt){let t=cap(v),d=Array(10).fill(0);for(let [i,j] of pairs){let s=ix(i,j);if(i===0&&j===1)s=ix(2,3);else if(i===2&&j===3)s=ix(0,1);d[s]+=i===j?C2(v[i]):v[i]*v[j];}for(let J=1;J<1024;J++){let demand=0;for(let i=0;i<10;i++)if(J>>i&1)demand+=d[i];if(demand+t[J]>T[J]){valid=false;break}}if(!valid)break;}if(valid)kept.push(h)}
let ms={},final=[],seven=[];for(let h of kept){let n=15-2*h.dC-2*h.dD-h.m,k=[h.dC,h.dD,h.m,n].join(",");ms[k]=(ms[k]||0)+1;if(h.rt.reduce((s,rr)=>s+(rr[4]>=2?rr[0]:0),0)>=2*h.dC)throw Error("B full");if(n>=8)final.push((({S,N,dD,dC,m})=>({S,N,dD,dC,m}))(h));else if(n===7)seven.push(h)}
function comps(n,t,cap=t,min=1){let R=[];function f(i,left,ar){if(i===n){if(!left)R.push(ar);return;}for(let a=0;a<=Math.min(cap,left);a++)if(!a||a>=min)f(i+1,left-a,[...ar,a]);}f(0,t,[]);return R}
let proj=[];
for(let [cf,df] of [[4,0],[3,1],[3,0]])for(let r=3;r<=6;r++){let d=6-r,n=1<<d,C=1<<r,rawB=comps(n,10,C,2**(r-2)),B=rawB.filter(b=>{let w=new Set([0]);for(let i=1;i<n;i++)if(b[i])for(let s of [...w])w.add(s^i);return w.size===n}),F=comps(n,cf),G=comps(n,df),E=comps(n,6),ret=[];
for(let f of F)for(let g of G){if(f.some((a,i)=>a+g[i]+(i===0?7:0)>C))continue;let c=f.map((a,i)=>2*a+(i===0?8-2*cf:0)),d=g.map((a,i)=>2*a+(i===0?7-2*df:0));let kernel=c.map((a,i)=>2*a+d[i]),L=c.map((a,i)=>2*a+4*d[i]);let targets=new Map();for(let b of B){let v=L.map((a,i)=>a+kernel.reduce((s,v,j)=>s+v*b[i^j],0));if(v.some(a=>a<4*C||a>4*C+18||(a-4*C)%3))continue;let k=v.join(",");if(!targets.has(k))targets.set(k,[]);targets.get(k).push(b);}if(targets.size)for(let ev of E){let key=ev.map(a=>4*C+3*a).join(",");for(let b of targets.get(key)||[])ret.push({f,g,b,E:ev});}}
proj.push({r,cF:cf,dF:df,nS:7,raw:rawB.length,full:B.length,f:F.length,g:G.length,survive:ret.length,originE:[...new Set(ret.map(a=>a.E[0]))],registrations:ret});}
return {raw,stages,initial:hist.length,afterPacking:kept.length,modes:ms,projection:proj,finalHistograms:final,sevenUnique:seven.filter(h=>h.dC===3&&h.dD===1).map(h=>({S:h.S,N:h.N,dC:h.dC,dD:h.dD,m:h.m}))};
}
console.log(JSON.stringify(independentD9(),null,2));
