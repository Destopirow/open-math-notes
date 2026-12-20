"use strict"; const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const [file,...inputs]=process.argv.slice(2);
if(inputs.length!==5)throw Error('pass Y678.js, skyline parts 1..3, Y7/Y8 manifests');
let raw=fs.readFileSync(file),sha=crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');
if(sha!=='24262c057ba680f40f5898db310bf47ca07c5528')throw Error('source pin');
let src=raw.toString('utf8').split('const mode=process.argv')[0];if(src.split('21658460000000').length!==2)throw Error('old gate');
src=src.replace('21658460000000','21640660000000');
const BOUND=21640660000000;
function run(t,mode,WANT=null){
 const tail=(mode==="target"?"source=source.replace(\"let all6=[...E.partitions(6)].map\",\"let all6=[].map\").replace(\"for(let {A,P} of groups){\",\"for(let {A,P} of groups){if(!WANT.has([m,p.join(),A.join()].join('|')))continue;\")\n.replace(\"function rec(k,v){\",\"function rec(k,v){const ff=WANT.get([m,p.join(),A.join()].join('|'));if(!ff||!ff.some(x=>v.every((e,i)=>e===x[i])))return;\")\n.replace(\"ex.push([r,ws,mass,stop,Math.max(...Q),u]);\",\"ex.push((()=>{if(r!==0)return Math.min(h,v);const K=alive.at(-1),price=P[r]*S,stopTerm=Math.min(h,stop);if(K===undefined)return 0;let b=stopTerm;for(let j=0;j<36;j++){let a=1+(j>>2),mode=j%4,g=a===1?Math.min(K,1)+1:Math.max(...Array.from({length:a-1},(_,i)=>(Math.min(K,i+1)+1)*(1+Math.max(0,Math.min(K,a)-i-1)))),fan=[a+1,g,1+Math.min(a,K),rs[K][a].length][mode];let Rest=Number((BigInt(price)*BigInt(Math.min(Gl[a],fan))+BigInt(Gl[a])-1n)/BigInt(Gl[a]));b=Math.max(b,Math.min(h,Q[j])-price+Rest);}return b;})());\")\n.replace(\"if(raw>max){max=raw;win=v.slice();example={gamma,ex};}\",\"REPORT.push({m,p,A,v:v.slice(),ex,P,raw});if(raw>max){max=raw;win=v.slice();example={gamma,ex};}\");\nif(!source.includes('REPORT.push')||!source.includes('ff.some'))throw Error('splice');":'')+`
 const A=read(5),REPORT=[],f=Function("sky","manifest","CAP","CAP7","CAP43","TAX","UNIFORM","PRECISE","WANT","REPORT",source);
 const r=f(A.slice(0,3).flat(),{7:A[3],8:A[4]},614741430516n,270409302672n,429175290192n,BigInt(t),false,mode!=="target",WANT,REPORT);
 return {r,REPORT};
 `;
 return vm.runInNewContext('(function(){'+src+'\n'+tail+'})()',{
 require(n){if(n==='node:fs')return fs;if(n==='node:crypto')return crypto;throw Error(n);},
 process:{argv:['node',file,...inputs]},t:String(t),mode,WANT});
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

let R=run(550000,'full').r,S=run(660000,'full').r;
let cov=[[6,11,5005],[7,291,11440],[8,477,24310]];
for(let A of [R,S])if(JSON.stringify(A.OUT.map(x=>[x.m,x.c,x.n]))!==JSON.stringify(cov))throw Error('coverage');
if(R.gateRows.length!==124||S.gateRows.length!==80)throw Error('gate activation');
const key=x=>x.m+':'+x.v.join(), SS=new Set(S.gateRows.filter(x=>x.exact>=BOUND).map(key));
const wanted=R.gateRows.filter(x=>x.exact>=BOUND&&SS.has(key(x))),WANT=new Map, Z=new Map(R.zero);
for(let x of wanted){let k=[x.m,x.p.join(),x.A.join()].join('|');if(!WANT.has(k))WANT.set(k,[]);WANT.get(k).push(x.v);}
if(wanted.length!==17)throw Error('intersection');
const T=[0,726000], TABLE=T.map(t=>{let {REPORT}=run(t,'target',WANT);if(REPORT.length!==17)throw Error('target coverage');return new Map(REPORT.map(x=>[key(x),x]));});
let wins=[];for(let x of wanted){let v0=TABLE[0].get(key(x)),v1=TABLE[1].get(key(x));if(v0.P.join()!==v1.P.join())throw Error('same prices');
 let b=v0.P.reduce((a,n)=>a+n,0)*1000000,chosen=[],max=[];
 for(let r=0;r<=x.m;r++){let S=x.v.filter((n,d)=>n===r&&d!==1).length;
  let c=r===0?Z.get(x.m*1024+x.zmask).max:S<=1?443520*S:pos(x.v,r).cap;
  let a=v0.ex[r],d=v1.ex[r]+66000*c;chosen.push(a<=d?0:726000);max.push(c);b+=Math.min(a,d);}
 if(b>=BOUND)throw Error('unclosed root '+key(x));wins.push({m:x.m,v:x.v,b,chosen,max});}
let high=Math.max(...wins.map(x=>x.b));if(high!==21597792716071)throw Error('local exact');
console.log(JSON.stringify({boundary:BOUND,Y6:21640087,Y7:21640659,Y8:21640659,high,wins}));