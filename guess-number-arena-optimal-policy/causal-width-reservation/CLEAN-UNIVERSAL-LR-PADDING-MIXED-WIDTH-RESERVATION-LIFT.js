
const HA=[],HP=[],FULL=[], MEM=new Map;
function prep(k){let a=k-2,T=[]; function perm(w,x){if(w.length===a){T.push(w);return;}for(let d=0;d<a;d++)if(!(x>>d&1))perm(w+d,x|1<<d);}perm("",0);
let A=[],S=new Map;
function l(q,t){let r=Array(q.length+1).fill(0);for(let d of t){let p=0;for(let i=1;i<=q.length;i++){let x=r[i];r[i]=q[i-1]===d?p+1:Math.max(r[i-1],r[i]);p=x;}}return r[q.length];}
function go(q,m){if(q.length>=2){let H=[];for(let i=0;i<T.length;i++){let r=l(q,T[i]);H[r]=(H[r]||0n)|1n<<BigInt(i);}
let u=H.filter(Boolean).sort((a,b)=>a<b?-1:1).join(",");
if(!S.has(u)||S.get(u)[0].length>q.length)S.set(u,[q,H]);}
if(q.length<a)for(let d=0;d<a;d++)if(!(m>>d&1))go(q+d,m|1<<d);}go("",0);
HA[k]=[...S.values()];HP[k]=T;FULL[k]=(1n<<BigInt(T.length))-1n;}
prep(4);prep(5);prep(6);
function fee(p,w){return 1+(p>>w&1);}
function holes(k,p){let b=[99,0,0];for(let i=k-2;i<=9;i++)for(let j=k;j<=9;j++){let v=fee(p,i)+fee(p|1<<i,j);if(v<b[0])b=[v,i,j];}return b;}
function V(k,m,b,p){if(!m||b<=0)return [0,null];let key=[k,m,b,p].join(":"),z=MEM.get(key);if(z)return z;
let [c,i,j]=holes(k,p),best=[0,null];if((m&m-1n)===0n){best=[Math.max(0,b-c)*k*(k-1),["finish",i,j]];}
else if(b>c+1)for(let [q,H]of HA[k]){let B=H.map(x=>m&x);if(B.filter(Boolean).length<2)continue;
for(let w=q.length;w<=9;w++){let d=fee(p,w);if(b<=d+c)continue;let v=B.reduce((z,x)=>z+V(k,x,b-d,p|1<<w)[0],0);if(v>best[0])best=[v,["L",q,w,H]];}}
MEM.set(key,best);return best;}
function maskGuard(k,r){if(r===null)return FULL[k];return HP[k].reduce((z,t,i)=>((t.indexOf("0")<t.indexOf("1"))===r)?(z|1n<<BigInt(i)):z,0n);}

const F=[1,1,2,6,24,120,720,5040,40320,362880],S=[];for(let m=0;m<1024;m++){let a=Array.from({length:10},(_,i)=>i).filter(i=>m>>i&1),k=a.length;if(k<10&&!(m>>k&1))S.push([m,k,F[k]*F[9-k]]);}

const P=[],A=[];
for(let k=0;k<=5;k++){let a=[];function gen(s,m){if(s.length===k){a.push(s);return;}for(let i=0;i<k;i++)if(!(m>>i&1))gen(s+i,m|1<<i);}gen("",0);P[k]=a;let q=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let v=0n;for(let h=0;h<a.length;h++)if(a[h].indexOf(i)<a[h].indexOf(j))v|=1n<<BigInt(h);q.push([i,j,v]);}A[k]=q;}
let cache=new Map,pops=new Map;function cnt(m){if(pops.has(m))return pops.get(m);let n=0,x=m;while(x){x&=x-1n;n++;}pops.set(m,n);return n;}
function cmp(k,m,b,q){let key=[k,m,b,q].join(":"),z=cache.get(key);if(z)return z;
let n=cnt(m),v=Math.max(0,b+1-n),act=null,fee=q<5?1:2;
if(n>1&&b>fee)for(let [x,y,a]of A[k]){let u=m&a;if(!u||u===m)continue;let w=cmp(k,u,b-fee,q+1)[0]+cmp(k,m^u,b-fee,q+1)[0];if(w>v){v=w;act=[x,y,a];}}
z=[v,act];cache.set(key,z);return z;}
function lay(k,b,q,edge){if(k===4||k===5||k===6)return F[9-k]*V(k,maskGuard(k,edge?!!edge[2]:null),b,896|(q?4:0))[0];if(k>6)return 0;let m=(1n<<BigInt(P[k].length))-1n;
if(edge){let [x,y,r]=edge,a=A[k].find(([i,j])=>i===x&&j===y)[2];m=r?a:m^a;}
return F[9-k]*Math.max(cmp(k,m,b,q)[0],k===3?three(m,b,896|(q?4:0))[0]:0);}
function tr(d){let a="0123456789".replace(String(d),""),tt={H:new Map,w:0,c:0,D:[]},y=[...Array(3)].map((_,i)=>[...a.slice(3*i,3*i+3)].map((d,j)=>d.repeat(1<<j)).join("")+String(d).repeat(i));
 for(let[m,k,w]of S){let x=tt;for(let q of ["",...y]){if(q){let r=[...q].reduce((z,d)=>z+(m>>d&1),0);if(!x.H.has(r))x.H.set(r,{H:new Map,w:0,c:0,D:[]});x=x.H.get(r);}x.w+=w;x.c=Math.max(x.c,F[9-k]);x.D.push([m,k,w]);}}
 function f(x,h){let b=10-h,now=Math.max(0,(b+1)*x.c-x.w),v=0;
 if(h<3)for(let B of x.H.values())v+=f(B,h+1);
 else if(x.D.length===1)v=lay(x.D[0][1],7,0);
 else if(x.D.length===2){
 let [n,k]=x.D.find(z=>!(z[0]>>d&1)),[m,l]=x.D.find(z=>z[0]>>d&1);
 let digs=Array.from({length:10},(_,i)=>i).filter(i=>n>>i&1),e=[...digs.keys()].filter(i=>!(m>>digs[i]&1)).slice(0,2);
 if(e.length!==2)throw Error("bad guard");v=lay(l,6,1)+lay(k,6,1,[...e,0])+lay(k,6,1,[...e,1]);}
 else throw Error("not binary");x.cont=v>now;x.v=Math.max(now,v);return x.v;}
 let v=f(tt,0);return {d,y,v,tt};}


function g3(t,q,c){let v=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])v+=i<c?10:1;return v;}
const C3=new Map;
function three(m,b,p){let key=[m,b,p].join(':'),z=C3.get(key);if(z)return z;
let I=P[3].filter((_,i)=>m>>BigInt(i)&1n),best=[I.length===1?b:0,null];
if(I.length>1)for(let x of "012")for(let y of "012")if(x!==y)for(let wd=3;wd<=9;wd++){
 let q=(x+x+y).padEnd(wd,"3"),cost=1+(p>>wd&1),H=new Map;for(let t of I){let r=g3(t,q,1);if(!H.has(r))H.set(r,[]);H.get(r).push(t);}
 let value=0,tail={};
 for(let [r,A]of H){if(A.length===1){tail[r]={g:A[0]};value+=Math.max(0,b-cost);continue;}
 if(A.length!==2)throw Error("bad pattern");let j=0;while(A[0][j]===A[1][j])j++;let q0="3".repeat(j)+A[0][j],w=q0.length,pp=p|1<<wd;
 while(w<=9&&(pp>>w&1))w++;if(w>9)w=q0.length;
 q0=q0.padEnd(w,"3");let d=1+(pp>>w&1),v=b-cost-d;if(v>0){tail[r]={q:q0,j,yes:A[0],no:A[1]};value+=2*v;}else tail[r]={z:true};}
 if(value>best[0])best=[value,{q,tail}];}
C3.set(key,best);return best;}
const ATLAS={d:0,M:0,w:0,g:null,a:null,H:new Map};let R=tr(4),total=0,st=[0,0,0],by=Array(10).fill(0);
let pop=(m)=>m.toString(2).replaceAll("0","").length;
function actual(t,m){
 let k=t.length,b=10,p=0,x=R.tt,h=0,guess=null;
 const wt=F[9-k];let X=ATLAS;
 function enter(x){x.M+=wt;x.U=(x.U||0)|m;x.K=Math.max(x.K||0,k);if(wt>x.w){x.w=wt;x.g=t;}}
 enter(X);
 function mark(mode,q,cut,r){let name=[mode,q,cut].join("|");if(X.a&&X.a!==name)throw Error("nonphysical action after same observable transcript");X.a=name;let d=X.d+1+(p>>q.length&1);if(!X.H.has(r))X.H.set(r,{d,M:0,w:0,g:null,a:null,H:new Map});X=X.H.get(r);if(X.d!==d)throw Error("unequal debit");enter(X);}
 function rawG(q,c){let a=0,v=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<c?a++:v++;mark("G",q,c,a+","+v);ask(q);return [a,v];}
 function ask(s){let w=s.length;b=Math.max(0,b-1-(p>>w&1));p|=1<<w;}
 function y(q){let r=[...q].reduce((z,d)=>z+(m>>d&1),0);mark('Y',q,0,r);ask(q);return r;}
 function l(q){let row=new Int8Array(q.length+1);for(let d of t){let p=0;for(let i=1;i<=q.length;i++){let v=row[i];row[i]=q[i-1]===d?p+1:Math.max(row[i-1],row[i]);p=v;}}mark('L',q,0,row[q.length]);ask(q);return row[q.length];}
 function digs(s){return Array.from({length:10},(_,i)=>i).filter(i=>s>>i&1);}
 while(h<3&&x.cont){x=x.H.get(y(R.y[h++]));}
 if(!x.cont){if(x.v){let c=x.D.find(([m,j])=>F[9-j]===x.c)[0];guess=digs(c).join("");}}
 else{
 let [C,L]=x.D[0],edge=null,n=0;
 if(x.D.length===2){
 let [a,j]=x.D.find(z=>!(z[0]>>R.d&1)),[d,i]=x.D.find(z=>z[0]>>R.d&1),e=[...digs(a).keys()].filter(j=>!(d>>digs(a)[j]&1)).slice(0,2);
 let [u,v]=e.map(i=>digs(a)[i]);let r=l(String(u)+String(v));n=1;if(r===0){C=d;L=i;}else{C=a;L=j;edge=[...e,r===2];}}
 
if(L===4||L===5||L===6){
 let ds=digs(C).map(String),e=edge?edge.slice(0,2):[0,1],anc=[...e,...[...ds.keys()].filter(i=>!e.includes(i))].slice(0,L-2).map(i=>ds[i]),extra=ds.filter(d=>!anc.includes(d)),miss=String(digs((~C)&1023)[0]);let M=maskGuard(L,edge?!!edge[2]:null);
 for(;;){let [v,q]=V(L,M,b,p);if(!v)break;
 if(q[0]==="finish"){
 let z=HP[L].find((_,i)=>M>>BigInt(i)&1n),B=[...z].map(d=>anc[d]);
 function G(q,c){return rawG(q,c);}
 let pref=G(B.join("").padEnd(q[1],miss),1).reduce((a,b)=>a+b,0),w=Array(q[2]).fill(miss);
 for(let i=0;i<B.length;i++)if(i+2>pref)w[i+2]=B[i];
 w[pref]=extra[0];let [x,suf]=G(w.join(""),pref+1),last=L-1-suf;
 let g=[],j=0;for(let i=0;i<L;i++)g.push(i===pref?extra[x?0:1]:i===last?extra[x?1:0]:B[j++]);guess=g.join("");if(guess!==t)throw Error("wrong holes");break;
 }
 let [_,a,w,H]=q,s=[...a].map(d=>anc[d]).join("").padEnd(w,miss);let r=l(s);M&=H[r];}
}
else if(L<=4){let v=digs(C),s=(1n<<BigInt(P[L].length))-1n;
 if(edge){let[u,w,r]=edge,a=A[L].find(([i,j])=>i===u&&j===w)[2];s=r?a:s^a;}

 if(L===3&&three(s,b,p)[0]>cmp(L,s,b,n)[0]){
 let [_,x]=three(s,b,p),miss=String(digs((~C)&1023)[0]),phys=q=>[...q].map(i=>i==="3"?miss:String(v[i])).join(""),q=phys(x.q);rawG(q,1);
 let z=x.tail[g3(t,q,1)],word=z.g;
 if(z.q){let q=phys(z.q);rawG(q,q.length===1?1:q.length-1);word=t[z.j]===q[z.j]?z.yes:z.no;}
 if(word)guess=[...word].map(i=>v[i]).join("");
 }else for(;;){let [w,a]=cmp(L,s,b,n);if(!a){if(w){let i=0;while(!(s>>BigInt(i)&1n))i++;guess=[...P[L][i]].map(c=>v[c]).join("");}break;}
 let [u,j,f]=a,period=n<5?n+2:2,miss=String(digs((~C)&1023)[0]);let w0=(String(v[u])+String(v[j])).padEnd(period,miss);let r=l(w0);s=r===2?s&f:s&~f;n++;}}
 }
 if(guess===null){let a=[];for(let i=0;i<10;i++)if(m>>i&1){let d=String(i),h=0;while(h<a.length&&t.indexOf(a[h])<t.indexOf(d))h++;a.splice(h,0,d);}if(a.join("")!==t)throw Error("zero decoder");st[2]++;return;}
 let ok=guess===t,z=(ok?b:-1)*F[9-k];total+=z;by[k]+=z;st[ok?0:1]++;
}
function walk(t,m){let k=t.length;if(!(m>>k&1))actual(t,m);if(k<9)for(let d=0;d<10;d++)if(!(m>>d&1))walk(t+d,m|1<<d);}walk("",0);
if(total!==R.v)throw Error("value");

function allowed(x,who){
 const [mode,q,s]=x.a.split("|"),cut=+s,a=[...q],m=a.length,missing=Array.from({length:10},(_,i)=>i).find(i=>!(x.U>>i&1));
 const all=(lo,hi)=>Array.from({length:hi-lo+1},(_,i)=>i+lo);
 if(who==="literal"||who==="skip")return [m];
 if(mode==="L"){
  let b=a.filter(d=>x.U>>d&1).filter((d,i,v)=>!i||d!==v[i-1]);
  return all(Math.max(1,b.length),9);
 }
 if(mode==="Y"){
  if(missing===undefined)return [m];
  let b=a.filter(d=>x.U>>d&1);
  return all(Math.max(1,b.length),9);
 }
 if(mode==="G"){
  let n=m,lo=m===1?1:cut+1;
  while(n>lo&&(!(x.U>>a[n-1]&1)||n>x.K))n--;
  return all(n,missing===undefined&&m<x.K?m:9);
 }
 throw Error("mode");
}

const scores={},counts={},audit={};
function phys(x,w,who){
 const [mode,q,s]=x.a.split("|"),cut=+s,a=[...q],m=a.length,missing=Array.from({length:10},(_,i)=>i).find(i=>!(x.U>>i&1));let word=q;
 if(who!=="literal"&&who!=="skip"){
  if(mode==="L"){
   let b=a.filter(d=>x.U>>d&1).filter((d,i,v)=>!i||d!==v[i-1]);
   word=(b.join("")||q[0]).padEnd(w,b.at(-1)||q[0]);
  }
  if(mode==="Y"&&missing!==undefined){
   let b=a.filter(d=>x.U>>d&1);word=b.join("").padEnd(w,String(missing));
  }
  if(mode==="G")word=q.slice(0,w).padEnd(w,String(missing===undefined?0:missing));
 }
 if(word.length!==w)throw Error("physical width");
 return {mode,word,cut};
}
function feedback({mode,word,cut},t,m){
 if(mode==="G"){
  let a=0,b=0;for(let i=0;i<word.length;i++)if(word[i]===t[i])i<cut?a++:b++;
  return a+","+b;
 }
 if(mode==="Y")return [...word].reduce((z,d)=>z+(m>>d&1),0);
 if(mode==="L"){let a=new Uint8Array(word.length+1);for(let c of t){let w=0;for(let i=1;i<=word.length;i++){let old=a[i];a[i]=c===word[i-1]?w+1:Math.max(a[i],a[i-1]);w=old;}}return a.at(-1);}
 throw Error("mode");
}
for(let who of ["literal","skip","greedy","exactNoSkip","exact"]){
 const C=new WeakMap;let n=0,skip=0;
 function f(x,b,M){
  let key=(b<<10)|M,C0=C.get(x);if(C0&&C0.has(key))return C0.get(key);
  if(!C0){C0=new Map;C.set(x,C0);}n++;
  let v=Math.max(0,(b+1)*x.w-x.M),a=0;
  if(b>1&&x.a){
    if(who!=="literal"&&who!=="exactNoSkip"&&x.H.size===1){const y=x.H.values().next().value,u=f(y,b,M)[0];if(u>v){v=u;a=-1;}skip++;}
    else{
      let W=allowed(x,who);
      if(who==="greedy")W=[W.find(w=>!(M>>w&1))||W[0]];
      for(let w of W){const bb=b-1-(M>>w&1);if(bb<=0)continue;let u=0;
       for(let y of x.H.values())u+=f(y,bb,M|1<<w)[0];
       if(u>v){v=u;a=w;}}
    }
  }
  const r=[v,a];C0.set(key,r);return r;
 }
 scores[who]=f(ATLAS,10,0)[0];counts[who]=[n,skip];
 if(who==="exact"){
  let real=0,correct=0,wrong=0,bk=Array(10).fill(0),H=new Set;
  function rr(t,m){let k=t.length;if(!(m>>k&1)){
    let x=ATLAS,b=10,M=0,h=[];
    for(;;){
     let [v,w]=f(x,b,M);
     if(!w){if(v){let z=(x.g===t?b:-1)*F[9-k];bk[k]+=z;real+=z;if(x.g===t)correct++;else wrong++;}
       break;}
     if(w===-1){H.add(h.join(";")+" "+x.a);x=x.H.values().next().value;continue;}
     let q=phys(x,w,who),l=feedback(q,t,m);x=x.H.get(l);if(!x)throw Error("true optimized signal");
     let lb=b;b-=1+(M>>w&1);M|=1<<w;if(b<0||b>=lb)throw Error("true optimized fee");h.push(q.mode+q.word+"="+l);
    }
   }
   if(k<9)for(let q=0;q<10;q++)if(!(m>>q&1))rr(t+q,m|1<<q);
  }rr("",0);
  if(real!==scores[who])throw Error("whole replay");
  audit[who]={real,correct,wrong,bk,skipped:[...H]};
 }
}
if(scores.literal!==11901360||scores.exact!==11910000)throw Error("score");
console.log(JSON.stringify({baseline:total,scores,counts,st,audit}));