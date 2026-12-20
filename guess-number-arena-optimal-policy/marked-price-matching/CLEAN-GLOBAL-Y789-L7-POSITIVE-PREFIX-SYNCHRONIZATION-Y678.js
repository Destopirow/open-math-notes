"use strict";const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const [file,...inputs]=process.argv.slice(2);
if(inputs.length!==5)throw Error('pass Y678.js, skyline parts 1..3, Y7/Y8 manifests');
let raw=fs.readFileSync(file),sha=crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');
if(sha!=='24262c057ba680f40f5898db310bf47ca07c5528')throw Error('source pin');
let src=raw.toString('utf8').split('const mode=process.argv')[0];if(src.split('21658460000000').length!==2)throw Error('gate splice');
src=src.replace('21658460000000','21650812000000');
function run(t,select){
 const tail=`
 if(select!==null){
 source=source.replace("types.filter(e=>fixed[k]===undefined||fixed[k]===e)","types.filter(e=>(fixed[k]===undefined||fixed[k]===e)&&e==="+JSON.stringify(select.e)+"[k])")
 .replace("let all6=[...E.partitions(6)].map","let all6=[].map").replace("for(let m of [7,8])","for(let m of [8])")
 .replace("for(let {A,P} of groups){","for(let {A,P} of groups){if(p.join()!=='"+select.p.join()+"'||A.join()!=='"+select.A.join()+"')continue;");
 if(!source.includes("&&e==="+JSON.stringify(select.e)))throw Error('select');
 }
 const A=read(5),f=Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE",source);
 return f(A.slice(0,3).flat(),{7:A[3],8:A[4]},614741430516n,270409302672n,429175290192n,BigInt(t),false,true);
 `;
 return vm.runInNewContext('(function(){'+src+'\n'+tail+'})()',{
 require(n){if(n==='node:fs')return fs;if(n==='node:crypto')return crypto;throw Error(n);},
 process:{argv:['node',file,...inputs]},t:String(t),select});
}
const F=[1,1,2,6,24,120,720,5040,40320,362880],pc=m=>m.toString(2).replaceAll('0','').length;
function pos(e,r){const m=e.reduce((s,n)=>s+n,0),A=[],g=(z)=>e.reduce((s,v,d)=>s+(z>>d&1)*v,0);for(let z=0;z<1024;z++){let k=pc(z);if(k>=1&&k<=5&&!(z>>k&1)&&g(z)===r)A.push([z,k,F[k]*F[9-k]]);}
const S=A.filter(a=>a[1]===1).map(a=>31-Math.clz32(a[0])),K=A.filter(a=>a[1]===2).map(([z])=>{let [a,b]=Array.from({length:10},(_,i)=>i).filter(d=>z>>d&1);return [a,b];});if(!S.length)return {cap:0};
let py=0,win=null,a=new Int8Array(10),v=new Uint8Array(1024);
function trial(w){if(!w||w===m)return;let W=Array(10).fill(0),H=Array(10).fill(false);
for(let s of S)H[a[s]]=true;
for(let [z,k,u]of A)if(k>=2){let i=0;for(let B=z;B;B&=B-1)i+=a[31-Math.clz32(B&-B)];W[i]+=u;}
let z=H.reduce((s,b,j)=>s+(b?Math.max(0,443520-4*W[j]):0),0);if(z>py){py=z;win=[...a];}}
function gen(i,w){if(i===10){trial(w);return;}for(let j=0;j+w<=9;j++){a[i]=j;gen(i+1,w+j);}}gen(0,0);
let pl=0,pg=0;for(let M=0;M<1024;M++){
 let W=[0,0];for(let [a,b]of K){let z=(M>>a&1)+(M>>b&1);if(z<2)W[z]+=10080;}
 let ms=0;for(let s of S)ms|=1<<(M>>s&1);
 let b=0;for(let j=0;j<2;j++)if(ms>>j&1)b+=Math.max(0,443520-4*W[j]);pl=Math.max(pl,b);}
for(let u=0;u<10;u++)for(let v=-1;v<10;v++)for(let c=0;c<=1;c++){let W=Array(4).fill(0);for(let [a,b]of K){W[(a===u?1:0)+(b===v?(c?2:1):0)]+=5040;W[(b===u?1:0)+(a===v?(c?2:1):0)]+=5040;}let b=S.some(d=>d===u)?Math.max(0,443520-4*W[1]):0;if(S.some(d=>d!==u))b+=Math.max(0,443520-4*W[0]);pg=Math.max(pg,b);}
let direct=Math.max(0,443520-4*A.filter(a=>a[1]>1).reduce((s,a)=>s+a[2],0));
return {r,S,py,win,pl,pg,pr:443520,direct,cap:Math.max(py,pl,pg,443520,direct)};
}

const R=run(550000,null),Z=new Map(R.zero),boundary=21650812000000, out=[];
if(JSON.stringify(R.OUT.map(x=>[x.m,x.c,x.n]))!==JSON.stringify([[6,11,5005],[7,291,11440],[8,477,24310]])||R.gateRows.length!==31)throw Error('coverage');
for(let x of R.gateRows.filter(z=>z.m===8&&z.exact>=boundary)){
 const e=x.v,p=[];for(let r=1;r<=Math.max(...e);r++){let c=e.filter((n,d)=>n===r&&d!==1).length;p.push(c<=1?{r,cap:443520*c}:pos(e,r));}
 let z=Z.get(8*1024+x.zmask),cap=Math.min(11*x.gamma,z.max+p.reduce((s,x)=>s+x.cap,0)),bound=x.raw+50000*cap;
 let alt=null;if(bound>=boundary){let T=run(605000,{e,p:x.p,A:x.A}),r=T.OUT.find(a=>a.m===8);
 if(r.n!==1||r.rank[0].win.join()!==e.join())throw Error('target coverage');alt=r.rank[0].max;bound=Math.min(bound,alt);}
 if(bound>=boundary)throw Error('unclosed '+e);out.push({e,cap,old:x.exact,alt,bound});
}
if(out.length!==6||R.OUT[1].rank[0].max!==21650016214646)throw Error('expected results');
console.log(JSON.stringify({boundary,y7:21650016,y8:21650811,out}));
