const fs=require('fs'),A=require('../r10/author-index.json'),D=require('./results.json'),P=require('../r11/results.json'),P0=require('../r10/results.json');
const read=(d,g,base)=>new Map(d.parts[g].flatMap(([n])=>fs.readFileSync(base+n,'utf8').trim().split('\n').map(JSON.parse)));
const H=read(P,'hall','../r11/'),X=read(P,'curve','../r11/'),U=read(P0,'upper','../r10/'),M=read(D,'moments','./'),C=read(D,'cover','./'),N=read(D,'narrow','./'),O=new Map(P.parts.native.flatMap(([n])=>fs.readFileSync('../r11/'+n,'utf8').trim().split('\n').map(s=>{let r=JSON.parse(s);return [r[0],r]}))),NE=new Map(D.parts.native.flatMap(([n])=>fs.readFileSync(n,'utf8').trim().split('\n').map(s=>{let r=JSON.parse(s);return [r[0],r]})));
let lo=new Map,qual=0,native=0,rem=[0,0,0],gaps=[0,0,0],cmp=[0,0,0];
for(let a of O.values())if(a[3]<a[6])lo.set(a[1],Math.min(lo.get(a[1])??Infinity,a[3]));
for(let [j,v]of M){let [str,m]=A.J[j],T=str.split(','),h=H.get(j),x=C.get(j),o=U.get(j)[6],cu=X.get(j),n=N.get(j),floor=lo.get(j),q=Math.max(o[0],o[1],Math.min(o[3],Math.max(...h[1].v)))<=floor;
if(q!==!!n)throw Error('qualification '+JSON.stringify({j,o,h,floor,q,n}));
let w=T.map(t=>[0,40320,5040,720,120,24,6,2,1,1][t.length]),W=w.reduce((a,b)=>a+b),stop=Math.max(0,5*Math.max(...w)-W),fr=Math.min(cu.v2,Math.max(o[0],o[1],Math.min(o[2],Math.max(...h[0].v)))),R=Math.min(h[1].v[2],v.r[9]),G=Math.min(h[1].v[3],Math.max(...v.g)),R2=Math.min(R,Math.max(x.hi,x.cp)),u1=Math.max(stop,fr,Math.min(o[3],Math.max(h[1].v[0],h[1].v[1],R,G))),u2=Math.max(stop,fr,Math.min(o[3],Math.max(h[1].v[0],h[1].v[1],R2,G)));
for(let [f,p,old,t]of A.J[j][2]){let a=O.get(f),r=NE.get(f);if(!a||a[3]===a[6])continue; if(r[5]!==Math.min(a[6],u1)||r[6]!==Math.min(a[6],u2)||r[7]!==Math.min(a[6],u2,n?.hi??Infinity))throw Error('composition '+f);native++;if(r[3]<r[7]){let F=Math.min(fr,n?.hi??Infinity),P=Math.min(o[3],Math.max(h[1].v[0],h[1].v[1],R2,G),n?.hi??Infinity);let index=F>r[3]?(P>r[3]?0:1):2;rem[index]+=t;gaps[index]+=(r[7]-r[3])*t;cmp[P>F?0:F>P?1:2]+=t;}}
if(!n)continue;qual++;
if(JSON.stringify(n.cap)!==JSON.stringify(h[0].v)||n.v!==n.hi||n.v<floor)throw Error('narrow prior cap '+j);
console.log([j,m,T.length,...T,n.v,...n.cap].join(' '));}
console.error({qual,native,rem,gaps,cmp})
