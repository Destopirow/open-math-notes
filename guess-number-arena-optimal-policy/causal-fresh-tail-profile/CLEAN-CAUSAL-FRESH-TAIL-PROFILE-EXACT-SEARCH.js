'use strict';
const check=(x,s)=>{if(!x)throw Error(s)};
const F=[1,1,2,6,24,120,720,5040,40320,362880];
function obs(t,m,q,c=1){
 if(m==='G'){let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<c?a++:b++;return a+','+b}
 if(m==='Y')return [...q].reduce((s,d)=>s+ +t.includes(d),0);
 if(m==='L'){let d=Array(t.length+1).fill(0);for(let n of q){let p=0;for(let j=1;j<=t.length;j++){let v=d[j];d[j]=t[j-1]===n?p+1:Math.max(d[j],d[j-1]);p=v}}return d[t.length]}
 return Array.from({length:q.length-1},(_,i)=>{let r=q.length-i,n=0;for(let j=0;j+r<=q.length;j++)n+= +t.includes(q.slice(j,j+r));return n}).join(',');
}
let T=[];function gen(t,k){if(t.length===k){if(obs(t,'L','56789')===0&&obs(t,'G','11')==='0,0'){let x=obs(t,'G','22');check(x===obs(t,'G','225')&&x===obs(t,'G','2255'),'same whole posterior');if(x==='0,0')T.push([t,F[9-k]])}return}for(let x of '0123456789')if(+x!==k&&!t.includes(x))gen(t+x,k)}
for(let k=0;k<10;k++)gen('',k);
const M=[['Y','001234'],['Y','00234'],['Y','123'],['Y','2'],['Y','13'],['Y','0134'],['Y','002344444'],['G','3014',2],['G','1003',1],['G','23'],['L','03214'],['L','2410'],['L','214'],['R','2010101'],['R','43'],['R','32410']];
const all=M.map(([m,q,c])=>{let classes=new Map();T.forEach(([t],i)=>{let y=obs(t,m,q,c);classes.set(y,(classes.get(y)||0n)|(1n<<BigInt(i)));for(let w=q.length;w<=9;w++){let pad=m==='R'||m==='L'?q.at(-1):'5', r=obs(t,m,q.padEnd(w,pad),c);check(m==='R'?r===(w===q.length?'':'0,'.repeat(w-q.length))+y:r===y,'padding')}});return [q.length,[...classes.values()]]});
const full=(1n<<BigInt(T.length))-1n;
function solve(paid,greedy,H,profile=false,sharedCache=new Map()){
 const cache=sharedCache,wc=new Map();let arcs=0,levels={};
 function w(S){if(!wc.has(S)){let sum=0,mx=0;for(let i=0;i<T.length;i++)if(S&(1n<<BigInt(i))){sum+=T[i][1];mx=Math.max(mx,T[i][1])}wc.set(S,[sum,mx])}return wc.get(S)}
 function go(S,b,p,h){if(!b)return 0;let maxDepth=Math.min(h,b-1),tag=profile?[...new Set(all.map(a=>a[0]))].map(m=>Math.min(maxDepth,Array.from({length:10-m},(_,i)=>m+i).filter(j=>!(p&(1<<j))).length)).join(','):p;let key=[S,b,tag,maxDepth].join('/');if(cache.has(key))return cache.get(key);let [sum,mx]=w(S),ans=Math.max(0,(b+1)*mx-sum);levels[h]=(levels[h]||0)+1;
 if(h&&b>1)for(const [m,cs] of all){
 const children=cs.map(c=>c&S).filter(Boolean);
 let first=0;for(let j=m;j<=9;j++)if(!(p&(1<<j))){first=j;break}
 for(let j=m;j<=9;j++){if(greedy&&j!==(first||m))continue;arcs++;
 let z=children.reduce((v,C)=>v+go(C,b-1- +!!(p&(1<<j))<=0?0:b-1- +!!(p&(1<<j)),p|(1<<j),h-1),0);ans=Math.max(z,ans)}
 }cache.set(key,ans);return ans}
 return {value:go(full,7,paid,H),states:cache.size,arcs,levels};
}
const A=(1<<2)|(1<<3)|(1<<5),B=(1<<2)|(1<<4)|(1<<5);
for(let [q,h] of [['225',A],['2255',B]])for(let [t] of T)check(obs(t,'G',q)==='0,0','reach');
const shared=new Map();const out={profile:[solve(A,true,3,true,shared),solve(B,true,3,true,shared)],worlds:T.length,mass:T.reduce((s,[,w])=>s+w,0),A:[solve(A,false,3),solve(A,true,3)],B:[solve(B,false,3),solve(B,true,3)]};
check(out.A[0].value===out.A[1].value&&out.B[0].value===out.B[1].value,'optimal');check(out.profile.every(a=>a.value===out.A[0].value)&&out.profile[1].arcs===0,'semantic reuse');console.log(JSON.stringify(out));
