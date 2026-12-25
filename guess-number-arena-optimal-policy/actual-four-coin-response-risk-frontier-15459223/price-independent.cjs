const fs=require('fs'),A=require('../r10/author-index.json'),P=require('../r10/results.json'),D=require('./results.json');
const assert=(x,m)=>{if(!x)throw Error(m)},wt=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length],sum=x=>x.reduce((a,b)=>a+b,0);
const parts=g=>D.parts[g].flatMap(([name])=>fs.readFileSync(name,'utf8').trimEnd().split('\n').map(JSON.parse));
const caps=[0,2,4,6,9,12,16,20,25,30];
let arities=[];for(let m=1;m<=9;m++){let masks=new Set();for(let k=0;k<2**(m-1);k++){let r=[],last=0;for(let j=0;j<m;j++){if(k>>j&1)last++;else if(last){r.push(last);last=0}}masks.add(r.sort((a,b)=>a-b).join(','))}
let G=m===1?2:Math.max(...Array.from({length:m-1},(_,i)=>(i+2)*(m-i)));let K=Math.max(m+1,G,masks.size);assert(K===caps[m],'arity '+m);arities.push([m,G,masks.size,K]);}
// State coordinates cumulative deadlines (3-slot,>=2-slot,>=1-slot,escape). Enumerate branch-count compositions, no original pruning algorithm.
function pareto(list){let S=new Map;for(let [x,y,z,e]of list){let k=x+','+y+','+e;S.set(k,Math.max(S.get(k)??-1,z));}let a=[...S].map(([k,z])=>{let [x,y,e]=k.split(',').map(Number);return [x,y,z,e]});
let maxX=Math.max(...a.map(x=>x[0])),maxY=Math.max(...a.map(x=>x[1])),stride=maxY+2,tab=[new Int32Array((maxX+2)*stride).fill(-1),new Int32Array((maxX+2)*stride).fill(-1)];
for(let [x,y,z,e]of a)tab[e][x*stride+y]=z;
let result=[];for(let x=maxX;x>=0;x--)for(let y=maxY;y>=0;y--)for(let e=1;e>=0;e--){let t=tab[e],ix=x*stride+y,z=t[ix],greater=Math.max(t[ix+1],t[ix+stride],e===0?tab[1][ix]:-1);if(z>greater)result.push([x,y,z,e]);t[ix]=Math.max(z,greater)}return result;
}
function triple(i,j){let a=[[1,1,1,0],[0,0,30,0],[0,0,29,1]];for(let [K,L]of [[caps[i],caps[j]],[caps[j],caps[i]]])for(let s=0;s<=K;s++){a.push([0,s,s+(K-s)*L,0]);if(s<K)a.push([0,s,s+(K-s)*L-1,1]);}return pareto(a)}
function repeat(A,k){let r=[[0,0,0,0]];for(let i=0;i<k;i++)r=pareto(r.flatMap(a=>A.map(b=>[a[0]+b[0],a[1]+b[1],a[2]+b[2],a[3]|b[3]])));return r}
const F={},cache=new Map;for(let m=3;m<=7;m++){let slots=[1,2,m],child=slots.map((s,g)=>triple(...slots.filter((x,i)=>i!==g)));let parent=child.map((x,g)=>repeat(x,caps[slots[g]]));let paid=[];for(let a=0;a<=30;a++){paid.push([0,a,a+(30-a)*caps[m],0]);if(a<30)paid.push([0,a,a+(30-a)*caps[m]-1,1])}parent.push(pareto(paid));F[m]={child,parent};}
function val(P,w,key){let count=Array(10).fill(0);for(let z of w)count[[362880,40320,5040,720,120,24,6,2,1,1].indexOf(z)]++;let ck=key+':'+count.join(',');if(cache.has(ck))return cache.get(ck);let h=[0];for(let z of w.slice().sort((a,b)=>b-a))h.push(h.at(-1)+z);const n=w.length,M=h[n],H=k=>h[Math.min(n,k)];let best=0;for(let [x,y,z,e]of P)best=Math.max(best,H(x)+H(y)+H(z)-(e?0:M-H(z)));cache.set(ck,best);return best}

const past=g=>P.parts[g].flatMap(([name])=>fs.readFileSync('../r10/'+name,'utf8').trimEnd().split('\n').map(JSON.parse)), oldU=new Map(past('upper')), ledger=past('ledger'), hall=new Map(parts('hall')), cur=new Map(parts('curve')), policy=new Map(parts('policy')), native=new Map(parts('native').map(a=>[a[0],a]));
let open=0,inc=0,drop1=0,drop2=0,close=0,stage=[0,0,0],hallStrict=0,curveStrict=0,seen=new Set,checks=0,rankCache=new Map();
function rk(k,C,m,paid){const key=[k,m,paid].join(':');if(!rankCache.has(key)){const ch=paid?pareto([[0,1,1,0],[0,0,caps[m],0],[0,0,caps[m]-1,1]]):triple(1,2);rankCache.set(key,repeat(ch,k))}return val(rankCache.get(key),C.map(wt),'new:'+key)}
for(let line of fs.readFileSync('hall-independent.tsv','utf8').trim().split('\n')){
 let [aa,bb]=line.split('|'),[j,...a]=aa.trim().split(/\s+/).map(Number),b=bb.trim().split(/\s+/).map(Number),B=hall.get(j),X=cur.get(j),[C,m,roles]=A.J[j];C=C.split(',');let w=C.map(wt),W=sum(w),stop=Math.max(0,5*Math.max(...w)-W);
 assert(JSON.stringify([a,b])===JSON.stringify(B.map(z=>[...z.K,...z.cuts])),'hall caps '+j);
 let v=[a,b].map((x,i)=>x.slice(0,4).map(k=>rk(k,C,m,i===1)));assert(JSON.stringify(v)===JSON.stringify(B.map(x=>x.v)),'rank price '+j+' '+JSON.stringify(v)+' '+JSON.stringify(B.map(x=>x.v)));
 // Pad short paid G with a digit absent in every added column. No independent per-world choice.
 for(let pos=3;pos<9;pos++)assert(new Set(C.map(t=>t[pos]).filter(Boolean)).size<10,'G padding');
 let h=oldU.get(j)[6],fresh=Math.max(h[0],h[1],Math.min(h[2],Math.max(...v[0]))),paid=Math.min(h[3],Math.max(...v[1])),uh=Math.max(stop,fresh,paid),ub=Math.max(stop,Math.min(fresh,X.v2),paid);
 for(let [f,p,_,z]of roles){let [ff,jj,o,old,u]=ledger[f];assert(ff===f&&jj===j,'address');if(old===u)continue;let r=native.get(f),nh=Math.min(uh,u),nu=Math.min(ub,u),v=Math.max(old,policy.get(j).v);assert(JSON.stringify(r)===JSON.stringify([f,j,old,v,u,nh,nu]),'native final '+f);seen.add(f);open+=z;inc+=z*C.length;drop1+=(u-nh)*z;drop2+=(nh-nu)*z;hallStrict+=(u>nh)*z;curveStrict+=(nh>nu)*z;close+=(v===nu)*z;stage[0]+=u*z;stage[1]+=nh*z;stage[2]+=nu*z;}
 checks++;
}
assert(open===4889&&inc===164597&&drop1===20094&&drop2===16718&&close===783&&seen.size===2971,'aggregate '+[open,inc,drop1,drop2,close,seen.size]);
console.log(JSON.stringify({checks,rankCache:rankCache.size,open,inc,drop1,drop2,hallStrict,curveStrict,close,stage}));
