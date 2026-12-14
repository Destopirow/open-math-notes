"use strict";

const cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],mul=(a,b)=>[a[0]*b,a[1]*b],abs=a=>a<0n?-a:a,gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b),rot=([x,y])=>[y,-x];
function hull(raw){const a=[...new Map(raw.map(v=>[v.toString(),v])).values()].sort((v,w)=>v[0]<w[0]?-1:v[0]>w[0]?1:v[1]<w[1]?-1:1), hs=[];for(const s of [a,[...a].reverse()]){const h=[];for(const v of s){while(h.length>1&&cross(sub(h.at(-1),h.at(-2)),sub(v,h.at(-1)))<=0n)h.pop();h.push(v)}hs.push(h.slice(0,-1))}return hs.flat();}
const z=(a,b)=>rot(sub(b,a));
function edges(F){return F.map((a,i)=>{const b=F[(i+1)%F.length],w=z(a,b),d=gcd(...w);return {w:d,h:cross(a,b)/d,n:mul(w,1n).map(v=>v/d),num:w};});}
function mut(F,i){const E=edges(F),{w,h,n}=E[i];if(w<h)return null;const f=rot(n),B=[];F.forEach((v,j)=>{const s=dot(E[(j+F.length-1)%F.length].num,f),t=dot(E[j].num,f);if(s<0n||t<0n)B.push(v);if(s>0n||t>0n)B.push(sub(v,mul(f,dot(n,v))));});return hull(B);}
const input=hull([[5n,-3n],[0n,1n],[-20n,13n],[3n,-2n]]);
const type=F=>edges(F).map(({w,h})=>w+'/'+h).sort().join(' ');

const mod=(a,m)=>(a%m+m)%m, lcm=(a,b)=>a/gcd(a,b)*b;
function eg(a,b){ if (b===0n) return [abs(a),a<0n?-1n:1n,0n];const [d,x,y]=eg(b,a%b);return [d,y,x-(a/b)*y];}
function fr(a,b){if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g];}
function charts(F){
 const E=edges(F);
 return F.map((v,i)=>{const [_,a,b]=eg(...v),p=[a,b],w=mul(rot(v),-1n);function s(e){const j=w[0]!==0n?0:1,d=E[e].h,t=E[e].n[j];return fr(t-p[j]*d,w[j]*d);}
 return {v,p,w,s:s((i+F.length-1)%F.length),t:s(i)};});
}
function oddD(F){const D=new Map; for(const {s,t} of charts(F))[[...s,1],[...t,-1]].forEach(([a,b,e])=>{const k=[mod(a,b),b].join('/');D.set(k,(D.get(k)||0)+e);});return [...D].filter(([k,v])=>v);}

function req(c,msg){if(!c)throw Error(msg);}
function key(F){return F.map(String).sort().join(';')}
function signs(F,unit){const ds=oddD(F).map(([s,d])=>s+':'+d).sort().join(',');req(ds===unit,'oriented endpoints '+ds);}
function area2(F){let L=[0n,1n];for(const {s,t} of charts(F)) L=fr(L[0]*s[1]*t[1]+L[1]*(t[0]*s[1]-s[0]*t[1]),L[1]*s[1]*t[1]);return L;}
function shape(F){const E=edges(F);req(F.length===hull(F).length,'hull size');for(const [i,v] of F.entries())req(gcd(...v)===1n&&E[i].h>0n&&cross(sub(F[(i+1)%F.length],v),sub(F[(i+2)%F.length],F[(i+1)%F.length]))>0n,'primitive origin-convexity');}
function flo(a,b){const r=mod(a,b);return (a-r)/b;}
function literal(F,n){const E=edges(F);const bounds=[0,1].map(j=>{const v=E.map(({h,n:d})=>flo(n*d[j],h));return [v.reduce((a,b)=>a<b?a:b),v.reduce((a,b)=>a>b?a:b)+1n];});let i=0n,b=0n;for(let x=bounds[0][0];x<=bounds[0][1];x++)for(let y=bounds[1][0];y<=bounds[1][1];y++){const z=F.map(v=>dot(v,[x,y]));if(z.every(t=>t<n))i++;else if(z.every(t=>t<=n))b++;}return [i,b];}
const unit='1/5:1,2/5:-1,3/5:-1,4/5:1';
const fam=[
 {B:7n,left:3n,right:9n,K:3n,X:-9n,Y:2n,X1:1n,phase:'',seed:[[-2,9],[0,-1],[1,0],[7,9]], pre:[]},
 {B:7n,left:17n,right:87n,K:5n,X:-463n,Y:20n,X1:-59n,phase:unit,seed:[[-1,3],[0,-1],[1,0],[3,5],[-1,5]],pre:[0,2],start:[[-101,-14],[-13,-2],[1,0],[3,5],[-14,73]]},
 {B:9n,left:23n,right:163n,K:7n,X:-855n,Y:20n,X1:5n,phase:unit,seed:[[-20,13],[3,-2],[5,-3],[0,1]],pre:[0,1],start:[[-855,509],[5,-3],[0,1],[-529,346]]}
];
let points=0,levels=0,preliminary=0;
const logs=[];
for(const {B,left,right,K,X,Y,X1,phase,seed,pre,start} of fam){
 let F=hull(seed.map(v=>v.map(BigInt)));
 for(let n=1n;n<=12n;n++){const [i,b]=literal(F,n);req(b===B*n&&i===1n+B*n*(n-1n)/2n,'literal seed');points++;}
 for(const j of pre){
  const E=edges(F);req(E[j].w===E[j].h,'pre full');F=mut(F,j);shape(F);signs(F,phase);req(String(area2(F))===String([B,1n]),'pre area');
  preliminary++;
 }
 if(start)req(key(F)===key(start.map(v=>v.map(BigInt))),'preliminary shape');else req(pre.length===0,'unexpected preprocessing');
 F=(start||seed).map(v=>v.map(BigInt));
 let a=left,b=right,prev=0n;
 let doses=[];
 for(let k=0;k<=30;k++){
  const [U,Z]=F, V=F.at(-2), W=F.at(-1), E=edges(F);
  shape(F);signs(F,phase);req(String(area2(F))===String([B,1n]),'exact area');
  req(cross(U,V)===X&&cross(U,Z)===Y&&cross(Z,V)===X1,'three determinants');
  req(E.at(-2).h===a&&E.at(-2).w===a&&E.at(-1).h===b&&E.at(-1).w===b,'moving heights');
  const alld=E.reduce((e,t)=>lcm(e,t.h),1n);req(alld>prev,'denominations');req(alld===(K===3n?a*b/3n:5n*a*b),'exact denominator');prev=alld;
  if(k<5)doses.push(String(alld));
  const c=K*b-a,n=E.at(-2).n,f=rot(n);
  req(a*a+b*b+X===K*a*b&&a*c===b*b+X&&b<c&&dot(U,n)===-c,'Vieta update');
  req(F.slice(1).every(v=>dot(v,n)>-c),'unique opposite minimum');
  const G=[...F.slice(0,-2).map(v=>sub(v,mul(f,dot(v,n)))),W,U];
  req(key(G)===key(mut(F,F.length-2)),'shear versus full convex hull');
  F=G;[a,b]=[b,c];levels++;
 }
 logs.push({B:String(B),sides:F.length,initialDenominators:doses});
}
console.log(JSON.stringify({literalSeedCounts:points,preliminaryMutations:preliminary,recurrenceAndPhaseChecks:levels,logs}));
