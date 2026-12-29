const {obs,weight,score,signed}=require('../inputs/native.cjs'),fs=require('fs'),path=require('path'),base=path.join(__dirname,'../inputs'),out=process.argv[2],side=process.argv[3];
let T=[];for(let n of [7,9]){function f(s,m){if(s.length===n){if(obs(137,'000344568',s)===9&&obs(132,side==='A'?'80655437':'80655431',s)===12)T.push(s);return;}for(let d=0;d<10;d++)if(!(m>>d&1))f(s+d,m|1<<d);}f('',1<<n);}T.sort();let idx=new Map(T.map((t,i)=>[t,i])),W=T.map(weight),states=new Map(),statesByAddr=new Map(),nids=0;
function state(C){let k=C.join('.'),s=states.get(k);if(!s){let m=C.reduce((a,i)=>a+W[i],0),h=C.some(i=>W[i]===2)?2:1;s={id:++nids,C,m,h,groups:new Map(),memo:new Map()};states.set(k,s);}return s;}
function hold(s,b){return Math.max(0,(b+1)*s.h-s.m);}
let counters={submissions:0,basePartitions:0,extraWidths:0,candidates:0},offerList=[];
function insert(S,p,b,M,ad,ising){if(!p)return hold(S,b);
 let [k,w,ch]=p,h=new Map(),d=new Map();for(let i of S.C){let y=obs(k,w,T[i]);if(!h.has(y))h.set(y,[]);h.get(y).push(i);}if(h.size<=1)throw Error('unary original');let f=1+(M>>w.length&1);if(b<f)throw Error('fee');
 for(let[t,u]of ch){let y=obs(k,w,t);if(!h.has(y)||!h.get(y).includes(idx.get(t))||d.has(y))throw Error('illegal reference');d.set(y,u);}
 let v=0,cells=[],ord=[...h.keys()].sort((a,t)=>a-t);for(let j=0;j<ord.length;j++){let y=ord[j],cc=state(h.get(y)),n=ad+'.'+j;cells.push(cc);if(ising)statesByAddr.set(n,{cc,b:b-f,M:M|1<<w.length});v+=insert(cc,d.get(y),b-f,M|1<<w.length,n,ising);}
 cells.sort((a,c)=>a.C[0]-c.C[0]);let key=cells.map(x=>x.id).join(','),g=S.groups.get(key);if(!g){g={cells,acts:new Map(),seeds:[]};S.groups.set(key,g);counters.basePartitions++;}
 if(!g.acts.has(w.length))g.acts.set(w.length,[k,w]);g.seeds.push([k,w]);return v;}
let all=state(T.map((_,i)=>i)),original=JSON.parse(fs.readFileSync(base+'/'+side+'.best.json')),old=insert(all,original,8,768,'r',true),offers=JSON.parse(require('zlib').gunzipSync(fs.readFileSync(base+'/'+side+'.offers.json.gz')));for(let[ad,n,ov,v,p]of offers){let{cc,b,M}=statesByAddr.get(ad);if(n!==cc.C.length)throw Error('offer n');if(insert(cc,p,b,M,ad,false)!==v)throw Error('offer points '+ad);counters.submissions++;}
function aliases(S,g){
 if(S===all)return;let used=new Set();let X=g.cells.map(c=>c.C),rep=X.map(c=>T[c[0]]),remain=X.map(c=>c.slice(1).map(i=>T[i]));let ary=X.length,n=S.C.length;
 let lcsMax=w=>Math.min(w+1,9);function tryq(k,w){let j=w.length;if(j<1||j>9||g.acts.has(j))return;let cap=k<=136?(k-128+1)*(j-(k-128)+1):k===137?4:k===138?lcsMax(j):[1,1,2,3,5,7,11,15,22,30][j];if(ary>cap)return;
 let code=k+';'+w;if(used.has(code))return;used.add(code);counters.candidates++;let labs=[],u=new Set();for(let t of rep){let y=obs(k,w,t);if(u.has(y))return;u.add(y);labs.push(y);}for(let i=0;i<ary;i++)for(let t of remain[i])if(obs(k,w,t)!==labs[i])return;g.acts.set(j,[k,w]);counters.extraWidths++;}
 function modes(w,k0){let n=w.length;if(!n||n>9||g.acts.has(n))return;if(k0>=137||(k0<137&&(n===1?k0===128:k0>128&&k0<128+n)))tryq(k0,w);for(let c=n===1?0:1;c<n;c++)tryq(128+c,w);for(let k=137;k<=139;k++)tryq(k,w);}
 for(let[k,w]of g.seeds){for(let v=1;v<=9;v++){if(g.acts.has(v))continue;for(let i=0;i+v<=w.length;i++)modes(w.slice(i,i+v),k);
 if(v<w.length&&v>=w.length-2){function del(tmp,start){if(tmp.length===v){modes(tmp,k);return;}for(let i=start;i<tmp.length;i++)del(tmp.slice(0,i)+tmp.slice(i+1),i);}del(w,0);}
 if(v>w.length){let pad=v-w.length;for(let d of '9012345678'){let e=d.repeat(pad);modes(w+e,k);modes(e+w,k);for(let pos=1;pos<w.length&&!g.acts.has(v);pos++)modes(w.slice(0,pos)+e+w.slice(pos),k);}
 // In column-blind green padding, padding characters can be chosen separately from the actually absent digits.
 let z='';for(let pos=w.length;pos<v;pos++){let ss=new Set(S.C.map(i=>T[i][pos]));z+=Array.from('0123456789').find(c=>!ss.has(c))??'9';}modes(w+z,k);}
 }}
 for(let w=1;w<=3;w++)if(!g.acts.has(w))for(let j=0;j<10**w&&!g.acts.has(w);j++)modes(String(j).padStart(w,'0'),129);
 if(n<=80)for(let w=4;w<=9;w++)if(!g.acts.has(w))for(let t of rep){let s=(t+'99999').slice(0,w);modes(s,129);for(let j=0;j+w<=t.length;j++)modes(t.slice(j,j+w),139);if(g.acts.has(w))break;}
}
function solve(S,b,M){let h=hold(S,b),cap=(b-1)*S.m;if(!S.groups.size||h>=cap)return [h,null,null];let key=b*1024+M;if(S.memo.has(key))return S.memo.get(key);let top=[h,null,null];
 for(let g of S.groups.values())for(let[w,a]of g.acts){let r=b-1-(M>>w&1);if(r<0||r*S.m<=top[0])continue;let sc=0;for(let c of g.cells)sc+=solve(c,r,M|1<<w)[0];if(sc>top[0])top=[sc,g,a];if(sc===cap)break;}
 S.memo.set(key,top);return top;}
function plan(S,b,M){let[v,g,a]=solve(S,b,M);if(!g)return null;let w=a[1].length,ch=[];for(let c of g.cells){let p=plan(c,b-1-(M>>w&1),M|1<<w);if(p)ch.push([T[c.C[0]],p]);}return [a[0],a[1],ch];}
let direct=solve(all,8,768)[0];for(let S of states.values()){S.memo.clear();for(let g of S.groups.values())aliases(S,g);}let value=solve(all,8,768)[0],ph=plan(all,8,768);if(ph[0]!==original[0]||ph[1]!==original[1])throw Error('prefix');let z=signed(T,8,768,ph);if(z[0]!==value)throw Error('signed');
let targets={};for(let[ad,{cc,b,M}]of statesByAddr)if(ad==='r.4'||ad==='r.4.1'||ad.startsWith('r.4.1.')&&ad.split('.').length===4||ad==='r.4.0')targets[ad]=[cc.C.length,b,M,solve(cc,b,M)[0]];
let stats={side,old,direct,value,z,states:states.size,...counters,targets};fs.writeFileSync(out+'/'+side+'.hull.json',JSON.stringify(ph)+'\n');fs.writeFileSync(out+'/'+side+'.stats.json',JSON.stringify(stats)+'\n');console.log(stats);
