
"use strict";
const D="0123456789", T=[];
function gen(k,s,m){if(s.length===k){if(k-Number(s.includes("1"))===3)T.push({s,m,k});return;}for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1))gen(k,s+d,m|1<<d);}
for(let k of [3,4])gen(k,"",0);
const k3=T.filter(t=>t.k===3),supports=new Set(T.map(t=>t.m));
if(T.length!==1680||k3.length!==336||supports.size!==112)throw Error('posterior');
let R=new Set;
for(let mask=0;mask<256;mask++){
 let n=[0,0,0],j=0,long=false;
 for(let i=0;i<8;i++){if(!(mask>>i&1)){j=0;continue;}j++;if(j>3){long=true;break;}for(let a=0;a<j;a++)n[a]++;}
 if(!long)R.add(n.join(','));
}
let S=new Set;
for(let u=0;u<=4;u++)for(let v=0;v<=3;v++)for(let w=0;w<=2;w++)
 if(2*u+3*v+4*w<=9)S.add([u+2*v+3*w,v+2*w,w].join(','));
if(R.size!==18||S.size!==18||[...R].some(x=>!S.has(x)))throw Error('R alphabet');
let minG=Infinity;
for(let a=0;a<=3;a++){
 function words(w){if(w.length<a){for(let d of D)words(w+d);return;}
 let h=new Set;for(let {s,m} of k3)if([...w].every((d,i)=>s[i]!==d))h.add(m);
 minG=Math.min(minG,h.size);
 }
 words("");
}
if(minG!==35)throw Error('G zero');
let L=[...Array(5)].map(()=>[0,new Set]);
const q="189023";
function lcs(s,w){let ans=0;for(let M=0;M<1<<s.length;M++){let j=0,v=0;for(let i=0;i<s.length;i++)if(M>>i&1){j=w.indexOf(s[i],j);if(j<0){v=-1;break;}v++;j++;}ans=Math.max(ans,v);}return ans;}
for(let {s,m} of T){let h=L[lcs(s,q)];h[0]++;h[1].add(m);}
L=L.map(([n,h])=>[n,h.size]);
if(JSON.stringify(L)!==JSON.stringify([[24,4],[554,108],[878,83],[214,44],[10,10]]))throw Error('L physical');
if(lcs("890",q)!==3||lcs("098",q)!==1||lcs("1980",q)!==3)throw Error('ordered example');
console.log(JSON.stringify({N:T.length,k3:k3.length,supports:supports.size,Rlabels:R.size,minG,L}));
