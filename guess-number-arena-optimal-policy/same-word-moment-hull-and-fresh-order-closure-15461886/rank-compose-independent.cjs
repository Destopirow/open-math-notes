const fs=require('fs'),zlib=require('zlib'),A=require('../r10/author-index.json'),P=require('../r10/results.json'),D=require('./results.json');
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


const r11=require('../r11/results.json'),r12=require('../r12/results.json');
const read=(d,g,base='')=>d.parts[g].flatMap(([n])=>{let t=fs.readFileSync(base+n,'utf8');if(n.endsWith('.gz64'))t=t.trimEnd().split('\n').map(x=>zlib.gunzipSync(Buffer.from(x,'base64')).toString()).join('');return t.trimEnd().split('\n').map(JSON.parse)});
const map=(d,g,b)=>new Map(read(d,g,b)),H=map(D,'hulls'),K=map(D,'prices'),X=map(D,'exposed'),E=map(D,'exception'),FC=map(D,'fresh'),U=map(P,'upper','../r10/'),B=map(r11,'hall','../r11/'),C=map(r11,'curve','../r11/'),MO=map(r12,'moments','../r12/'),CE=map(r12,'cover','../r12/'),O=new Map(read(r12,'native','../r12/').map(x=>[x[0],x])),N=new Map(read(D,'native').map(x=>[x[0],x]));
let prevRank=new Map(fs.readFileSync('../r11/curve-independent.tsv','utf8').trim().split('\n').map(s=>s.split(' ').slice(0,2).map(Number)));
let rankCache=new Map,lo=new Map,seen=new Set,rem=[0,0,0],gap=[0,0,0],qual=0,qualHist=0,classes=0,ranks=0;
for(let x of O.values())if(x[3]<x[7])lo.set(x[1],Math.min(lo.get(x[1])??Infinity,x[3]));
function rk(k,w,n){const key=k+','+n;if(!rankCache.has(key)){let p=pareto([[0,1,1,0],[0,0,n,0],[0,0,n-1,1]]);rankCache.set(key,repeat(p,k))}return val(rankCache.get(key),w,'actual:'+key)}
for(let [j,h]of H){let [str,m,roles]=A.J[j],T=str.split(','),w=T.map(wt),W=sum(w),stop=Math.max(0,5*Math.max(...w)-W),k=K.get(j),x=X.get(j),e=E.get(j),f=FC.get(j),u=U.get(j)[6],b=B.get(j),c=C.get(j),mo=MO.get(j),ce=CE.get(j);
 assert(k.K===prevRank.get(j)&&k.K===c.maxClasses[0],'actual K '+j);let actual=b[1].K.map(a=>rk(a,w,k.K));assert(JSON.stringify(actual)===JSON.stringify(k.rank),'actual rank prices '+j+' '+actual+' '+k.rank);ranks+=4;
 let fr=Math.min(c.v2,Math.max(u[0],u[1],Math.min(u[2],Math.max(...b[0].v)))),R=Math.min(b[1].v[2],mo.r[9]),G=Math.min(b[1].v[3],Math.max(...mo.g)),oldPaid=Math.min(u[3],Math.max(b[1].v[0],b[1].v[1],Math.min(R,Math.max(ce.hi,ce.cp)),G));
 assert((oldPaid<=lo.get(j))===!!f,'fresh qualification '+j);if(f){qual++;assert(f.final[0]===f.final[1],'fresh interval')}
 let p1=Math.min(u[3],Math.max(b[1].v[0],b[1].v[1],Math.min(R,Math.max(ce.hi,Math.min(ce.cp,h.total))),G)),r=Math.min(R,k.full,k.rank[2]),g=Math.min(G,k.rank[3],Math.max(...k.gg)),y=Math.min(b[1].v[0],k.rank[0]),l=Math.min(b[1].v[1],k.rank[1]);
 const paid=(hi,cp)=>Math.min(u[3],Math.max(y,l,g,Math.min(r,Math.max(hi,Math.min(ce.cp,cp))))),p2=paid(e.hi,k.comp),p3=paid(e.hi,k.joined),p4=paid(e.exact?Math.min(e.hi,e.v):e.hi,k.joined);
 for(let [i,perm,q,t]of roles){let o=O.get(i);if(!o||o[3]===o[7])continue;let a=N.get(i),cap=p=>Math.min(o[7],Math.max(fr,stop,p)),v1=cap(p1),v2=Math.min(v1,cap(p2)),v3=Math.min(v2,cap(p3)),v4=Math.min(v3,cap(p4)),v5=Math.min(v4,f?.final[1]??Infinity),v=Math.max(o[3],x.adv,e.v,f?.final[0]??0);
 assert(JSON.stringify(a.slice(0,10))===JSON.stringify([i,j,o[3],v,o[7],v1,v2,v3,v4,v5]),'ledger '+i);seen.add(i);if(f)qualHist+=t;if(v<v5){let F=Math.min(fr,f?.final[1]??Infinity),P=Math.min(p4,f?.final[1]??Infinity);let q=F>v?(P>v?0:2):1;rem[q]+=t;gap[q]+=(v5-v)*t;}}
 classes++;}
assert(classes===2028&&seen.size===2251&&qual===94&&qualHist===230&&JSON.stringify(rem)===JSON.stringify([3189,11,2])&&JSON.stringify(gap)===JSON.stringify([97319,180,17]),'totals '+[classes,seen.size,qual,qualHist,rem,gap]);
console.log(JSON.stringify({classes,roles:seen.size,rankPrices:ranks,rankCache:rankCache.size,qual,qualHist,rem,gap}));
