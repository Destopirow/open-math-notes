const fs=require('fs'),path=require('path'),{obs,weight}=require('../inputs/native.cjs'),d=process.argv[2],side=process.argv[3],ad=process.argv[4],out=process.argv[5],top=+(process.argv[6]||12),target=process.argv[7]||'';
const input=path.join(__dirname,'../inputs');let rows={};for(let l of fs.readFileSync(d+'/'+side+'.nodes','utf8').trim().split('\n')){let[a,b,M,v,k,q,n,...C]=l.split(' ');rows[a]={b:+b,M:+M,v:+v,C};}
let root=JSON.parse(fs.readFileSync(input+'/'+side+'.best.json')),ido=0;
function compile(p){if(!p)return null;let[k,q,cc]=p,h=new Map(cc.map(([t,z])=>[obs(k,q,t),compile(z)]));return {k,q,ch:h,id:++ido};}
root=compile(root);let old=root,used='r';for(let j of ad.split('.').slice(1)){let {C}=rows[used],ys=[...new Set(C.map(t=>obs(old.k,old.q,t)))].sort((a,b)=>a-b);old=old.ch.get(ys[+j]);used+='.'+j;}
let {b,M,v:inc,C:T}=rows[ad],N=T.length,W=T.map(weight),ids=T.map((_,i)=>i),ac=[],actids=new Map(),sid=0,co=[],cm=new Map();function action(k,q){let key=k+':'+q,i=actids.get(key);if(i!==undefined)return i;i=ac.length;ac.push({k,q,w:q.length,l:T.map(t=>obs(k,q,t))});actids.set(key,i);return i;}
function state(C){let key=C.join('.'),p=cm.get(key);if(p)return p;let m=0,h=0;for(let i of C){m+=W[i];h=Math.max(h,W[i]);}p={C,m,h,id:++sid,sub:new Map(),val:new Map(),micro:new Map()};cm.set(key,p);return p;}
let universe=state(ids);
function parts(S,a){let res=S.sub.get(a);if(res)return res;let h=new Map(),L=ac[a].l;for(let i of S.C){let y=L[i],e=h.get(y);if(!e)h.set(y,e=[]);e.push(i);}res=[...h].map(([k,v])=>[k,state(v)]);S.sub.set(a,res);return res;}
function hold(S,b){return Math.max(0,(b+1)*S.h-S.m);}
let leaf=[null],Z={};function register(p){if(!p)return;let a=action(p.k,p.q);p.a=a;for(let x of p.ch.values())register(x);}register(old);
let cand=new Set([old.a]),subM=new Set(),src=[...old.ch.values()];function visit(p,depth){if(!p)return;let a=action(p.k,p.q);subM.add(a);if(depth<=2)cand.add(a);for(let t of p.ch.values())visit(t,depth+1);}visit(old,0);
try{for(let l of fs.readFileSync(d+'/'+side+'.candidates','utf8').trim().split('\n')){let[x,k,q]=l.split(' ');if(x===ad)cand.add(action(+k,q));}}catch(e){}
let z=new Set();for(let i=0;i<old.q.length;i++)for(let c of '0123456789')z.add(old.q.slice(0,i)+c+old.q.slice(i+1));for(let i=0;i<=old.q.length;i++)for(let c of '0123456789')z.add(old.q.slice(0,i)+c+old.q.slice(i));for(let i=0;i<old.q.length;i++)z.add(old.q.slice(0,i)+old.q.slice(i+1));for(let q of z)if(q.length>=1&&q.length<=9){for(let c=q.length==1?0:1;c<q.length;c++)cand.add(action(128+c,q));cand.add(action(139,q));cand.add(action(138,q));}
let bank=Array.from({length:10},()=>[]),bm=new Set();function microAdd(k,q){let a=action(k,q);if(!bm.has(a)){bm.add(a);bank[q.length].push(a);}}
for(let a of [...subM,...cand])microAdd(ac[a].k,ac[a].q);let seed=58017;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n);}
for(let w=1;w<=9;w++){let ss=new Set();for(let j=0;j<(w<=2?10**w:400);j++){let t=T[rng(N)],q;if(w<=2)q=String(j).padStart(w,'0');else switch(j%5){case 0:q=[...Array(w)].map((_,i)=>T[rng(N)][i]||'0').join('');break;case 1:q=t.slice(rng(Math.max(1,t.length-w+1)));break;case 2:q=[...Array(w)].map(()=>String(rng(10))).join('');break;case 3:q=t.slice(0,w);break;default:q=t.slice(0,2)+T[rng(N)].slice(2);break;}q=(q+'0123456789').slice(0,w);if(ss.has(q))continue;ss.add(q);microAdd(w==1?128:129+rng(w-1),q);microAdd(138,q);microAdd(139,q);if(w<=2)microAdd(137,q);}
 for(let ai of bank[w])ac[ai].arity=new Set(ac[ai].l).size;bank[w].sort((a,b)=>ac[b].arity-ac[a].arity);}
let deep=true;
function micro(S,b,M,on){let h=hold(S,b),cap=(b-1)*S.m;if(!on||b<=1||S.C.length>25||h>=cap)return [h,null];let key=(b<<10)+M;if(S.micro.has(key))return S.micro.get(key);
 let best=[h,null],front=[],ss=new Set();for(let w of [9,8,7,6,5,4,3,2,1]){let fee=1+((M>>w)&1),r=b-fee;if(r*S.m<=best[0])continue;
 for(let jj=0;jj<bank[w].length;jj++){let a=bank[w][jj],l=ac[a].l;let lab=[],ct=[],wt=[],hi=[];for(let i of S.C){let y=l[i],k=lab.indexOf(y);if(k<0){k=lab.length;lab.push(y);ct.push(0);wt.push(0);hi.push(0);}ct[k]++;wt[k]+=W[i];hi[k]=Math.max(hi[k],W[i]);}
 if(lab.length<=1)continue;let v=0,up=0,pen=0,maxc=0;for(let j=0;j<ct.length;j++){let hh=Math.max(0,(r+1)*hi[j]-wt[j]);v+=hh;up+=Math.max(hh,(r-1)*wt[j]);pen+=wt[j]*Math.log2(ct[j]);maxc=Math.max(maxc,ct[j]);}
 if(v>best[0]){best=[v,[ac[a].k,ac[a].q,[]]];if(v===cap){S.micro.set(key,best);return best;}}
 if(r>=2&&up>best[0]&&jj<360){let rate=up-0.26*pen+0.1*v;let item=[rate,a,up];if(front.length<10||rate>front.at(-1)[0]){let code=w+'_'+S.C.map(i=>lab.indexOf(l[i])).join('.');if(!ss.has(code)){ss.add(code);front.push(item);front.sort((a,b)=>b[0]-a[0]);if(front.length>10)front.pop();}}}
 }}
 for(let [_,ai,up] of front){if(up<=best[0])continue;let a=ac[ai],f=1+((M>>a.w)&1),v=0,ch=[];for(let[y,c]of parts(S,ai)){let[g,p]=micro(c,b-f,M|1<<a.w,1);v+=g;if(p)ch.push([T[c.C[0]],p]);}if(v>best[0])best=[v,[a.k,a.q,ch]];if(v===cap)break;}
 S.micro.set(key,best);return best;}
function replay(S,b,M,p,on){let h=hold(S,b);if(b<=1||h>=(b-1)*S.m||!p)return micro(S,b,M,on);let key=((p.id*2+on)*11+b)*1024+M,r=S.val.get(key);if(r)return r;let a=p.a,f=1+((M>>ac[a].w)&1),g=parts(S,a),best=[h,null];if(g.length===1){best=replay(S,b,M,p.ch.get(g[0][0]),on);}else if(f<=b){let v=0,cc=[];for(let[y,G]of g){let [z,P]=replay(G,b-f,M|1<<ac[a].w,p.ch.get(y),on);v+=z;if(P)cc.push([T[G.C[0]],P]);}if(v>best[0])best=[v,[p.k,p.q,cc]];}if(on&&best[0]<(b-1)*S.m){let m=micro(S,b,M,on);if(m[0]>best[0])best=m;}S.val.set(key,best);return best;}
function assess(ai,on){let a=ac[ai],f=1+((M>>a.w)&1),m=M|1<<a.w,g=parts(universe,ai);if(g.length<=1)return [-1,null];let v=0,ch=[],mixed=0,skips=0;for(let[y,S]of g){let best=replay(S,b-f,m,old,on);let oldparts=parts(S,old.a);if(oldparts.length>1)mixed+=S.m;
 for(let[l,S0]of oldparts){let p=old.ch.get(l);if(p){let r=replay(S,b-f,m,p,on);if(r[0]>best[0]){best=r;skips++;}}}
 v+=best[0];if(best[1])ch.push([T[S.C[0]],best[1]]);}
 return[v,[a.k,a.q,ch],mixed,skips];}
let rank=[],seen=new Set(),count=0;function clean(){cm.clear();universe=state(ids);}
for(let ai of cand){let a=ac[ai],h=new Map(),key=a.w+'_'+a.l.map(x=>{if(!h.has(x))h.set(x,h.size);return String.fromCharCode(36+h.get(x));}).join('');if(seen.has(key))continue;seen.add(key);if(++count%10==0)clean();rank.push([assess(ai,0)[0],ai]);}
rank.sort((x,y)=>y[0]-x[0]);let finalists=new Set(rank.slice(0,top).map(x=>x[1]));finalists.add(old.a);if(target){for(let x of rank)if(ac[x[1]].q===target)finalists.add(x[1]);}
let report=[];for(let ai of finalists){clean();let z=assess(ai,1);if(z[1])report.push([ad,N,inc,z[0],z[1],z[2],z[3]]);}
report.sort((a,b)=>b[3]-a[3]);fs.writeFileSync(out,JSON.stringify(report)+'\n');console.log(side,ad,'base',inc,'classes',rank.length,'best-no-micro',rank[0][0],'finalists',report.length,'max',report[0][3],report[0][4].slice(0,2),'mixed',report[0][5],'states',sid);
