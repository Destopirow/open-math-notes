'use strict';
const gate=(()=>{const C=Array(10).fill(0),N=Array.from({length:10},(_,i)=>i).filter(i=>i!==1),p=new Map,L=[];
function test(w){if(!w)return;let V=Array(10).fill(0);for(let d of N)V[C[d]]++;let n=Math.min(4,V[0]+1)+V.slice(1).reduce((a,b)=>a+Math.min(4,b),0);let key=JSON.stringify([C[1],V]);if(n>=9){p.set(key,(p.get(key)||0)+1);L.push([w,[...C],V,n]);}}
function gen(i,left){if(i===10){test(9-left);return;}for(let j=0;j<=left;j++){C[i]=j;gen(i+1,left-j);}}gen(0,9);return {p:[...p.entries()],L};})();
const rows=gate.L;
const K=5;
const cert=(()=>{const A='0123456789',SHORT=[0,2,3,4,5,6,7,8,9], S=[], F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);
for(let m=0;m<1024;m++){let d=[...A].filter((_,i)=>m>>i&1).map(Number),k=d.length;if(k>=2&&k<=K&&!(m>>k&1))S.push({d,w:F[k]*F[9-k],k});}
function canon(C){let a=C.filter((_,i)=>i<1||i>K).sort((a,b)=>a-b),k=0;return Array.from({length:10},(_,i)=>i>=1&&i<=K?C[i]:a[k++]);}
function query(C,width,r,G){let targets=S.filter(({d})=>d.reduce((z,x)=>z+C[x],0)===r), T=G.filter(x=>x>=0),P=[...new Set([...T,...targets.flatMap(x=>x.d)])],N=[...A].map(Number).find(x=>!P.includes(x)),B=Array(10).fill(0),win,ans=Infinity,row=0,badBy;
 P.sort((a,b)=>+T.includes(b)-+T.includes(a)||a-b);let used=new Set(G.includes(-1)?[0]:[]);
 function f(i,l){if(i===P.length){if(l===9)return;let a=9-l;if(a===width&&(l===0||N===undefined))return;let bad=0;row++;
 for(let {d,w}of targets){let z=0;for(let j of d)z+=B[j];if(used.has(z)){bad+=w;if(bad>=ans)return false;}}
 ans=bad;win=[...B];if(a===width)win[N]++;badBy=Array(K+1).fill(0);
 for(let {d,k,w}of targets){let z=0;for(let j of d)z+=B[j];if(used.has(z))badBy[k]+=w;}
 return ans===0;}
 let x=P[i],need=T.includes(x);for(let z=0;z<=l;z++){if(need&&used.has(z))continue;if(need)used.add(z);B[x]=z;if(f(i+1,l-z))return true;if(need)used.delete(z);B[x]=0;}return false;}
 f(0,9);return {G,loss:ans,value:win,row,badBy};}
const P=new Map;for(let [w,C,V,n] of rows)if(n===10){let B=canon(C),k=B.join();P.set(k,[w,B]);}
let O=[];for(let [w,C]of P.values()){let G=[];for(let d of [-1,...SHORT]){let r=d<0?0:C[d];(G[r]??=[]).push(d);}
 let all=G.flatMap((G,r)=>G?[[r,query(C,w,r,G)]]:[]), lower=all.reduce((z,[r,v])=>z+(v.G.length>=3?v.loss:0),0),onlyY=all.reduce((z,[r,v])=>z+v.loss,0);O.push({w,C,lower,onlyY,all});}
return O.sort((a,b)=>a.lower-b.lower||a.onlyY-b.onlyY);})();
if(cert.length!==347||cert[0].lower!==93600)throw Error('wrong catalogue');
const conditional=cert.filter(x=>x.lower<110880);
if(conditional.length!==8)throw Error('wrong G/L tail field');
const corrected=[];
for(let x of conditional){
 if(x.w!==9||x.all.length!==3||x.all[2][0]!==2)throw Error('wrong root geometry');
 const g=x.all[2][1], zero=x.C.flatMap((v,i)=>!v&&i!==2?[i]:[]);
 if(g.G.length!==2||g.G.some(d=>d===2||x.C[d]!==2)||zero.length<2)throw Error('pair guard');
 const u=Math.min(g.loss,20160),t=x.lower+u;if(t<110880)throw Error('endpoint fails');
 corrected.push({C:x.C,mandatory:x.lower,Y:g.loss,GL:20160,all:t});
}
const W=cert.find(x=>x.C.join()===['1','1','0','0','0','1','1','1','2','2'].join());
const A=Array.from({length:10},(_,i)=>i),F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);
function ev(x){let maps=new Map(x.all.map(([r,v])=>[r,new Map(v.G.map(d=>[d<0?0:v.value[d],d]))]));let Q=new Map(x.all),by=Array(10).fill(0),C=Array(10).fill(0),err=0,ok=0;for(let s=0;s<1024;s++){let D=A.filter(i=>s>>i&1),k=D.length;if(k>9||D.includes(k))continue;let r=D.reduce((z,i)=>z+x.C[i],0),v=Q.get(r);if(!v)continue;let u=D.reduce((z,i)=>z+v.value[i],0),a=maps.get(r).get(u);if(a===undefined)continue;let w=F[9-k]*F[k];if((a<0&&k===0)||(k===1&&D[0]===a)){C[k]+=w;ok+=w;}else{by[k]+=w;err+=w;}}return {err,ok,by,C,raw:8*ok-err};}
const agg=ev(W);if(agg.err!==110880||agg.ok!==725760||agg.raw!==5695200)throw Error('wrong witness');
// Independent literal replay for every positive-balance declaration; zero-boundary decoder proved separately.
const show=C=>C.map((n,d)=>String(d).repeat(n)).join(''),root=show(W.C), Q={};
for(let [f,v]of W.all){const word=show(v.value), label={};if(word.length===root.length||word.length>9||word.length===0)throw Error('width');for(let s of v.G){const i=s<0?0:v.value[s];if(Object.hasOwn(label,i))throw Error('duplicate short label');label[i]=s<0?'':String(s);}Q[f]={word,label};}
let n=0,raw=0,byK=Array.from({length:10},()=>({correct:0,wrong:0,zero:0}));const ask=(w,t)=>[...w].filter(d=>t.includes(d)).length;
function run(k,t,M){if(t.length!==k){for(let i=0;i<10;i++)if(!(M>>i&1))run(k,t+i,M|1<<i);return;}n++;const v=Q[ask(root,t)],r=v?.label[ask(v.word,t)];if(r===undefined){byK[k].zero++;return;}if(r===t){byK[k].correct++;raw+=8*F[9-k];}else{byK[k].wrong++;raw-=F[9-k];}}
for(let k=0;k<=9;k++)run(k,'',1<<k);
if(raw!==5695200||n!==986410||byK[0].correct!==1||byK[1].correct!==9||byK.reduce((z,x,k)=>z+x.wrong*F[9-k],0)!==110880)throw Error('literal replay');
console.log(JSON.stringify({totalCases:cert.length,corrected,root,Q,agg,raw,n,byK,profileMinimum:cert.map(x=>[x.w,x.C,x.lower,x.onlyY])},null,2));
