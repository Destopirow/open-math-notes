// Specialized actual root-L9=1 policy: affine Y padding, exact known-support slot finish, physical union rollout.
const W=input.W,N=W.length,pc=x=>{let a=0;while(x){x&=x-1;a++;}return a;},F=[1,1,2,6,24,120,720,5040,40320,362880];
for(let t of W){t.pre=0;if(t.slot>=0)for(let j=0;j<t.slot;j++)t.pre|=1<<t.w[j];}
function lab(t,q){let w=t.w,a=0,b=0;if(q.m==='Y'){for(let x of q.w)if(t.m>>x&1)a++;return a;}if(q.m==='G'){for(let j=0;j<q.w.length;j++)if(w[j]===q.w[j]){if(j<q.c)a++;else b++;}return a*16+b;}if(q.m==='L'){let d=Array(q.w.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.w.length;j++){let v=d[j];d[j]=x===q.w[j-1]?p+1:Math.max(d[j-1],v);p=v;}}return d.at(-1);}let rr=[],l=0;for(let j=0;j+1<q.w.length;j++)if(w.includes(q.w[j]+q.w[j+1]))l++;else if(l){rr.push(l);l=0;}return rr.sort((a,b)=>a-b).reduce((s,x)=>10*s+x,0);}
function Ymask(m,q){let a=0;for(let x of q)if(m>>x&1)a++;return a;}
const fee=(m,w)=>m>>w&1?2:1;
function info(ss){let mass=0,top=ss[0],g=new Map(),or=0,and=1023,maxk=0;for(let i of ss){let t=W[i];mass+=t.raw;if(t.raw>W[top].raw)top=i;if(!g.has(t.m))g.set(t.m,{m:t.m,k:t.k,w:t.raw,ids:[]});g.get(t.m).ids.push(i);or|=t.m;and&=t.m;maxk=Math.max(maxk,t.k);}return {ss,mass,top,groups:[...g.values()],or,and,maxk};}
function stop(I,b){return b>0?Math.max(0,(b+1)*W[I.top].raw-I.mass):0;}
function stopTree(I,b){let v=stop(I,b);return {v,t:v>0?{g:W[I.top].w}:null};}
// Known affine constants, exact on current true support. Prior query words included only if actually known on this posterior.
let padsMemo=new Map();
function pads(I,hist){let key=I.groups.map(g=>g.m).sort((a,b)=>a-b).join(',')+';'+hist.join(','),old=padsMemo.get(key);if(old)return old;let P=Array(10).fill(null);P[0]='';let ms=I.groups.map(g=>g.m);
function constant(q){let z=Ymask(ms[0],q);return ms.every(m=>Ymask(m,q)===z);}
function add(q){if(q.length<=9&&!P[q.length]&&constant(q))P[q.length]=q;}
for(let j=0;j<10;j++)add(String(j));if(!P[1]){for(let a=0;a<10;a++)for(let b=a;b<10;b++)add(''+a+b);for(let q of hist)add(q);
if(!P[2]||!hist.length||ms.length<=30)for(let a=0;a<10;a++)for(let b=a;b<10;b++)for(let c=b;c<10;c++)add(''+a+b+c);
if(ms.length<=12&&!P[4])for(let a=0;a<10;a++)for(let b=a;b<10;b++)for(let c=b;c<10;c++)for(let d=c;d<10;d++)add(''+a+b+c+d);
for(let z=1;z<=9;z++)if(!P[z])for(let i=1;i<z;i++)if(P[i]&&P[z-i]){P[z]=P[i]+P[z-i];break;}}
else for(let z=2;z<=9;z++)P[z]=P[1].repeat(z);
padsMemo.set(key,P);return P;}
function physical(q,I,b,paid,P){let w=q.w.length,best=null,abs=Array.from({length:10},(_,i)=>i).find(i=>!(I.or>>i&1));for(let width=w;width<=9;width++){let extra=width-w,s=null;if(extra===0)s=q.w;else if(q.m==='Y'&&P[extra]!==null)s=q.w+P[extra];else if(q.m==='L')s=q.w[0].repeat(extra)+q.w;else if(q.m==='R')s=q.w+q.w.at(-1).repeat(extra);else if(q.m==='G'&&(abs!==undefined||w>=I.maxk))s=q.w+String(abs===undefined?0:abs).repeat(extra);if(s===null)continue;let c=fee(paid,width);if(b-c<=0)continue;let a={q:{...q,w:s},B:b-c,M:paid|1<<width,c};if(!best||c<best.c||c===best.c&&width<best.q.w.length)best=a;}return best;}
function part(ss,q){let g=new Map();for(let i of ss){let z=lab(W[i],q);if(!g.has(z))g.set(z,[]);g.get(z).push(i);}return g;}
function finish(I,b,paid){let best=stopTree(I,b);if(I.ss.length<=1||I.groups.length!==1||b<=1)return best;let t=W[I.ss[0]],core=t.w.replace('0',''),slots=I.ss.map(i=>W[i].slot).sort((a,b)=>a-b),P=pads(I,[]),qs=[{m:'G',w:'0'+core,c:1}];if(slots.length<=3){let w=String(t.k).repeat(slots.at(-2)+1).split('');w[slots[0]]='0';if(slots.length===3)w[slots[1]]='0';qs.push({m:'G',w:w.join(''),c:slots.length===3?slots[1]:1});}
for(let q of qs){let a=physical(q,I,b,paid,P);if(!a)continue;let g=part(I.ss,a.q);if(g.size!==I.ss.length)continue;let v=I.mass*a.B;if(v>best.v){let ch={};for(let[l,x]of g)ch[l]={g:W[x[0]].w};best={v,t:{q:a.q,ch}};}}return best;}
function proxy(I,b,paid){if(I.groups.length===1)return finish(I,b,paid).v;let v=0,unc=0;for(let g of I.groups){let n=g.ids.length,m=n*g.w,d=Math.max(1,Math.log(I.mass/m)/Math.log(5.5)+.08),o=n>1?1:0;let x=b-d-o;v+=m*Math.max(0,x);unc+=m*x;}return Math.max(stop(I,b),v)+.01*unc;}
const ybank=new Map();function yWords(I){let live=I.or^I.and,old=ybank.get(live);if(old)return old;let a=Array.from({length:10},(_,i)=>i).filter(i=>live>>i&1),seen=new Set(),out=[];function add(q){q=[...q].sort().join('');if(q&&!seen.has(q)){seen.add(q);out.push({m:'Y',w:q,c:0});}}
for(let x of a)add(String(x));for(let x of a)for(let z of a)if(x!==z){add(''+x+z);add(''+x+z+z);}
for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let h=j+1;h<a.length;h++){let x=a[i],y=a[j],z=a[h];add(''+x+y+z);for(let u of [[x,y,z],[x,z,y],[y,x,z],[y,z,x],[z,x,y],[z,y,x]])add(String(u[0])+String(u[1]).repeat(2)+String(u[2]).repeat(4));}
if(a.length<=7)for(let s=1;s<1<<a.length;s++)add(a.filter((_,i)=>s>>i&1).join(''));else for(let omit of a){let s=a.filter(x=>x!==omit);if(s.length<=9)add(s.join(''));}if(a.length<=9)add(a.join(''));
ybank.set(live,out);return out;}
let stats={baselineStates:0,mixedStates:0,rollouts:0},memo=new Map();
function baseline(ss,b,paid,hist){let I=info(ss);if(b<=1||I.groups.length<=1)return I.groups.length===1?finish(I,b,paid):stopTree(I,b);let P=pads(I,hist),ps=P.reduce((s,x,j)=>x!==null?s|1<<j:s,0),key=ss.join(',')+';'+b+';'+paid+';'+ps;if(memo.has(key))return memo.get(key);stats.baselineStates++;
let best=stopTree(I,b),top=[],seen=new Set();
for(let q of yWords(I)){let a=physical(q,I,b,paid,P);if(!a)continue;let g=new Map();for(let s of I.groups){let l=Ymask(s.m,a.q.w);if(!g.has(l))g.set(l,[]);g.get(l).push(...s.ids);}if(g.size<=1)continue;let pkey=[...g.values()].map(s=>s.join(',')).sort().join('|')+';'+a.M+';'+a.B;if(seen.has(pkey))continue;seen.add(pkey);let v=0,now=0;for(let x of g.values()){let J=info(x);v+=proxy(J,a.B,a.M);now+=stop(J,a.B);}if(now>best.v){let ch={};for(let[l,x]of g){let r=stopTree(info(x),a.B);if(r.t)ch[l]=r.t;}best={v:now,t:{q:a.q,ch}};}if(top.length<1||v>top[0].pr)top=[{...a,g,pr:v}];}
for(let a of top){let v=0,ch={};for(let [l,x]of a.g){let r=baseline(x.slice().sort((a,b)=>a-b),a.B,a.M,hist.concat(a.q.w));v+=r.v;if(r.t)ch[l]=r.t;}if(v>best.v)best={v,t:{q:a.q,ch}};}
memo.set(key,best);return best;}
function gapQueries(I){let out=[],seen=new Set();function add(q){let key=q.m+':'+q.w+':'+q.c;if(q.w.length&&q.w.length<=9&&!seen.has(key)){seen.add(key);out.push(q);}}
let ms=I.groups.map(g=>g.m),x0=ms[0],basis=[];for(let m of ms){let v=m^x0;while(v){let j=31-Math.clz32(v);if(basis[j])v^=basis[j];else{basis[j]=v;break;}}}
let choices=[];for(let B=2;B<1024;B+=2){if(B&~I.or)continue;let a=Array.from({length:9},(_,i)=>9-i).filter(x=>B>>x&1);if(a.length>8)continue;let parity=basis.every(v=>!(pc[v&B]&1)),vals=new Set(ms.map(m=>pc[m&B])),ent=vals.size;if(parity&&ent>=2)choices.push({B,a,parity,ent});else if(a.length<=3||a.length===I.maxk||a.length>=6)choices.push({B,a,parity,ent:ent-.25});}
choices.sort((a,b)=>Number(b.parity)-Number(a.parity)||b.ent-a.ent||a.a.length-b.a.length);
for(let {B,a,parity} of choices.slice(0,60)){for(let j=0;j<=a.length;j++){let z=a.slice(0,j).join('')+'0'+a.slice(j).join('');add({m:'L',w:z,c:0,B,parity});}if(a.length<=7&&parity)for(let j=0;j<a.length;j++){let z=a.slice(0,j).join('')+'0'+a.slice(j).join('')+'0';add({m:'L',w:z,c:0,B,parity});}}
let pres=Array.from({length:10},(_,i)=>i).filter(i=>I.or>>i&1),max=Math.min(9,Math.max(1,I.maxk));for(let a of pres){let hi=0;for(let i of I.ss){let j=W[i].w.indexOf(String(a));hi=Math.max(hi,j+1);}if(hi)for(let c=1;c<=Math.max(1,hi-1);c++)add({m:'G',w:String(a).repeat(hi),c});}
let names=pres.slice().sort((a,b)=>{let p=0,q=0;for(let g of I.groups){if(g.m>>a&1)p+=g.ids.length*g.w;if(g.m>>b&1)q+=g.ids.length*g.w;}return Math.abs(p-I.mass/2)-Math.abs(q-I.mass/2);}).slice(0,5);
for(let a of names)for(let z of names)if(a!==z)for(let c=1;c<max;c++)add({m:'G',w:String(a).repeat(c)+String(z).repeat(max-c),c});
for(let i of I.ss.slice(0,8)){let w=W[i].w;if(w){add({m:'R',w,c:0});add({m:'G',w,c:Math.max(1,Math.floor(w.length/2))});}}
return out;}
// Exact one-layer mixed rollout from a genuine baseline on same state; safe strict-improvement acceptance.
let changes=[];function improve(ss,b,paid,hist,level){let base=baseline(ss,b,paid,hist),I=info(ss);if(b<=2||I.groups.length<=1||I.mass<8000||level>3)return base;stats.mixedStates++;let P=pads(I,hist),top=[],seen=new Set();
for(let q of gapQueries(I)){let a=physical(q,I,b,paid,P);if(!a)continue;let g=part(ss,a.q);if(g.size<=1)continue;let key=[...g.values()].map(x=>x.join(',')).sort().join('|')+';'+a.B+';'+a.M;if(seen.has(key))continue;seen.add(key);let pr=0;for(let x of g.values())pr+=proxy(info(x),a.B,a.M);top.push({...a,g,pr});}
top.sort((a,b)=>b.pr-a.pr);let best=base,selected=null;
for(let a of top.slice(0,4)){stats.rollouts++;let v=0,ch={};for(let[l,x]of a.g){let r=baseline(x,a.B,a.M,hist);v+=r.v;if(r.t)ch[l]=r.t;}if(v>best.v){best={v,t:{q:a.q,ch}};selected=a;}}
if(selected){changes.push({n:ss.length,mass:I.mass,b,paid,base:base.v,new:best.v,q:selected.q,B:selected.B,M:selected.M});
let v=0,ch={};for(let[l,x]of selected.g){let r=improve(x,selected.B,selected.M,hist,level+1);v+=r.v;if(r.t)ch[l]=r.t;}if(v>=best.v)best={v,t:{q:selected.q,ch}};}
else if(base.t&&base.t.q){let q=base.t.q,B=b-fee(paid,q.w.length),M=paid|1<<q.w.length,g=part(ss,q),ch={},v=0;for(let[l,x]of g){let r=improve(x,B,M,q.m==='Y'?hist.concat(q.w):hist,level+1);v+=r.v;if(r.t)ch[l]=r.t;}if(v>=base.v)best={v,t:{q,ch}};}
return best;}
function replay(ss,t,b,paid){let v=0,win=0,wrong=0,zero=0,fees=0;for(let i of ss){let u=t,B=b,M=paid;while(u&&u.q){let q=u.q;B-=fee(M,q.w.length);M|=1<<q.w.length;u=u.ch[lab(W[i],q)]||null;}let z=!u?0:u.g===W[i].w?B:-1;v+=z*W[i].raw;if(z>0){win++;fees+=(9-B)*W[i].raw;}else if(z<0)wrong++;else zero++;}return {v,win,wrong,zero,fees};}
let ss=Array.from({length:N},(_,i)=>i),r=input.mode==='baseline'?baseline(ss,9,512,[]):improve(ss,9,512,[],0),rep=replay(ss,r.t,9,512);if(r.v!==rep.v)throw Error(JSON.stringify({r:r.v,rep}));console.log(JSON.stringify({mode:input.mode,stats,changes,score:r.v,replay:rep,tree:r.t}));