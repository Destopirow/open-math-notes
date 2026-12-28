'use strict';
// Deterministic physically conditioned synthesis. Assumes targets have no repeated digit.
function engine(C,E,inc,config={}){
let N=C.length,all=C.map((_,i)=>i),W=C.map(E.weight),ix=new Map(C.map((t,i)=>[t,i])),P=C.map(t=>Uint8Array.from({length:10},(_,d)=>t.indexOf(String(d))+1)),memo=new Map(),lists=new Map(),st={menus:0,trials:0,states:0};let s;
function rnd(n){s=(Math.imul(1664525,s)+1013904223)>>>0;return Math.floor(s*n/4294967296)}
function split(A,k,q){let m=new Map();for(let i of A){let y=E.obs(k,q,C[i]);if(!m.has(y))m.set(y,[]);m.get(y).push(i)}return m}
function wt(A){let m=0,h=0;for(let i of A){m+=W[i];h=Math.max(h,W[i])}return [m,h]}
function stop(A,b){let [m,h]=wt(A);return Math.max(0,(b+1)*h-m)}
let donors=[],by=new Map(),oldwords=new Map();function index(A,p){if(!p)return;let [k,q,ch]=p,g=split(A,k,q);donors.push({S:new Set(A),p,id:donors.length});by.set(A.slice().sort((a,b)=>a-b).join('.'),p);oldwords.set(k+'/'+q,[k,q]);for(let [t,u]of ch)index(g.get(E.obs(k,q,t)),u)}index(all,inc);
function ret(A,b,M,p){let v=stop(A,b);if(!p||A.length<=1||b<2)return [v,null];let [k,q,ch]=p,w=q.length,b1=b-1-(M>>w&1);if(b1<=0)return [v,null];let m=new Map(ch.map(([t,u])=>[E.obs(k,q,t),u])),cc=[],sum=0;for(let [y,T]of split(A,k,q)){let [f,u]=ret(T,b1,M|1<<w,m.get(y));sum+=f;if(u)cc.push([C[T[0]],u])}return sum>v?[sum,[k,q,cc]]:[v,null]}
function base(A,b,M){let key=A.join('.'),v=stop(A,b),p=null,d=by.get(key);if(d)return ret(A,b,M,d);if(A.length>=6){let hh=[];for(let o of donors){if(o.S.size<A.length/4||o.S.size>A.length*3)continue;let hit=0;for(let i of A)if(o.S.has(i))hit++;if(hit)hh.push([hit/(o.S.size+A.length),o])}hh.sort((a,b)=>b[0]-a[0]||a[1].id-b[1].id);for(let [,o]of hh.slice(0,3)){let [f,z]=ret(A,b,M,o.p);if(f>v){v=f;p=z}}}return [v,p]}
const gm=new Map();let rw=Array.from({length:10},(_,w)=>Uint8Array.from({length:1<<Math.max(0,w-1)},(_,m)=>{if(!gm.has(w))gm.set(w,new Map());let z=0,len=0;for(let i=0;i<w;i++){if(m>>i&1)len++;else if(len){z+=10**(len-1);len=0}}let g=gm.get(w);if(!g.has(z))g.set(z,g.size);return g.get(z)}));
// red encoding: multiset of maximal marked-edge run lengths; at width<=9 no decimal carry.
function menu(A,b,M,B,flavor=0){
let key=A.join('.')+'/'+b+'/'+M+'/'+B+'/'+flavor;if(lists.has(key))return lists.get(key);st.menus++;s=(config.seed??43171)^A.length^b;for(let i of A)s=(Math.imul(33,s)+i)>>>0;
let S=A.length<=360?A:A.filter((i,j)=>Math.floor((j+1)*360/A.length)>Math.floor(j*360/A.length)),sample=S.length!==A.length,ww=wt(S),mass=ww[0],len=S.length,bins=new Int32Array(120),cnt=new Int32Array(120),h=new Int32Array(120),labs=new Int32Array(120),L=new Uint8Array(len),seen=new Set(),top=[],byW=new Map(),perfect=null,words=Array.from(oldwords.values()),fixed=by.get(A.join('.'));
let columns=Array.from({length:9},(_,k)=>[...new Set(S.map(i=>C[i][k]??'9'))]);
let penalty=Array.from({length:14},(_,mask)=>0);
function test(k,q){if(perfect)return;let wk=k+'/'+q;if(seen.has(wk))return;seen.add(wk);st.trials++;let w=q.length,fee=1+(M>>w&1),b1=b-fee;if(b1<=0)return;let d=Array.from(q,Number),cut=k-128,r=0,cnt1=0,ss=0,v=0,u=0;
for(let j=0;j<len;j++){let i=S[j],p=P[i],y=0;if(k<137){for(let e=0;e<w;e++)if(p[d[e]]===e+1)y+=e<cut?10:1}
else if(k===139){let mask=0;for(let e=1;e<w;e++){let x=p[d[e-1]];if(x&&p[d[e]]===x+1)mask|=1<<(e-1)}y=rw[w][mask]}
else if(k===138){let a=0;for(let e=0;e<w;e++){let x=p[d[e]];if(x){let lo=(a&-((1<<x))),min=lo&-lo;a=(a^min)|(1<<x)}}for(;a;a&=a-1)y++}
else for(let e=0;e<w;e++)y+=+(p[d[e]]>0);
if(!cnt[y]++)labs[r++]=y;bins[y]+=W[i];if(W[i]>h[y])h[y]=W[i];L[j]=y}
let wideleft=0;for(let e=4;e<=9;e++)if(!(M>>e&1)&&e!==w)wideleft++;
for(let j=0;j<r;j++){let y=labs[j],n=cnt[y],m=bins[y],z=Math.max(0,(b1+1)*h[y]-m);v+=z;u+=Math.max(z,(b1- +(n>1))*m);
let cost=n===1?0:n<=4?1:1+(Math.log(n/4)/Math.log(4.7))*(wideleft>=2?.85:wideleft===1?.98:1.14);ss+=Math.max(z,(b1-cost)*m);cnt[y]=bins[y]=h[y]=0}if(r<=1)return;let row={k,q,w,r,est:ss,v,u};
if(!sample&&r===len&&fee===1){perfect=row;return}
let list=byW.get(w);if(!list)byW.set(w,list=[]);if(list.length>=B+4&&list[list.length-1].est>=ss)return;
let seenLab=new Map(),sig=String.fromCharCode(...L.map(y=>{if(!seenLab.has(y))seenLab.set(y,seenLab.size);return seenLab.get(y)}));if(list.some(t=>t.sig===sig))return;row.sig=sig;list.push(row);list.sort((a,b)=>b.est-a.est||b.v-a.v);if(list.length>B+4)list.pop()}
if(fixed)test(fixed[0],fixed[1]);
if(len<12)for(let e=1;e<=9&&!perfect;e++)if(!(M>>e&1))for(let j=0;j<Math.min(len,14)&&!perfect;j++){let t=C[S[j]],q=(t+'0123456789').slice(0,e);for(let k of e===1?[128,137]:[139,128+Math.ceil(e/2),138])test(k,q)}
let it=len<=7?28:len<=18?40:len<=60?60:110;if(flavor)it*=flavor;
for(let e of [4,5,6,7,3,2,1,8,9]){if(e===1){for(let d=0;d<10;d++){test(128,''+d);test(137,''+d)}continue}
for(let j=0;j<it&&!perfect;j++){let x=C[S[rnd(len)]],y=C[S[rnd(len)]],cut=1+rnd(e-1),k=(j%7<3)?128+cut:j%7<6?139:138;let q;if(k<137)q=Array.from({length:e},(_,p)=>rnd(4)?(C[S[rnd(len)]][p]??'9'):columns[p][rnd(columns[p].length)]).join('');else{let sub=(t,w)=>t.slice(rnd(Math.max(1,t.length-w+1))).slice(0,w);q=(sub(x,cut)+sub(y,e-cut)+'0123456789').slice(0,e)}
test(k,q);if(j%3===0){let a=byW.get(e);if(a?.length){let z=a[rnd(Math.min(3,a.length))],d=rnd(e),q=z.q.slice(0,d)+(z.k<137?(C[S[rnd(len)]][d]??'9'):String(rnd(10)))+z.q.slice(d+1);test(z.k,q)}}}}
if(!perfect){let step=words.length<180||len>=90?1:Math.ceil(words.length/155);for(let j=0;j<words.length;j+=step)test(...words[j])}
if(perfect)top=[perfect];else{let rows=[...byW.values()].flat().filter(a=>!config.onlyWidth||a.w===config.onlyWidth).sort((a,b)=>b.est-a.est||b.v-a.v),uw=new Set();top=rows.slice(0,B);for(let a of top)uw.add(a.w);if(B>=3)for(let a of rows){if(!uw.has(a.w)&&top.length<B+2){uw.add(a.w);top.push(a)}}}
let out=top.map(({sig,...a})=>a);if(lists.size<30000)lists.set(key,out);return out}
function solve(A,b,M,depth=1){let key=[b,M,depth,A.join('.')].join('/');if(memo.has(key))return memo.get(key);st.states++;let best=base(A,b,M),[mass]=wt(A),ideal=Math.max(best[0],(b-1)*mass);if(A.length>1&&b>1&&best[0]<ideal){let width=depth===0?1:depth===1?2:depth===2?4:7,out=menu(A,b,M,width);for(let r of out){if(A.length<=360&&r.u<=best[0])continue;let b1=b-1-(M>>r.w&1),m1=M|1<<r.w,ans=price(A,b,M,r.k,r.q,depth-1);if(ans[0]>best[0])best=ans;if(best[0]===ideal)break}}
memo.set(key,best);return best}
function price(A,b,M,k,q,dep){let w=q.length,b1=b-1-(M>>w&1),m1=M|1<<w,v=0,ch=[];for(let T of split(A,k,q).values()){let r=solve(T,b1,m1,Math.max(0,dep));v+=r[0];if(r[1])ch.push([C[T[0]],r[1]])}return [v,[k,q,ch]]}
return {menu,solve,price,split,base,all,st}}
module.exports={engine};