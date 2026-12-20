"use strict";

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


const F=[1,1,2,6,24,120,720,5040,40320,362880],w=k=>F[9-k],pc=m=>m.toString(2).replaceAll("0","").length;
const N=(d,p)=>({H:new Map,M:0,w:0,g:null,SS:new Set,d,p,a:-1,r:-1,z:-1,q:null});
const Q=process.argv.includes("--same")?"01230123":"01230213",B=Q==="01230123"?"321032100":"321031200";
const C1="122333",C2="1223333",U="4556666",V0="7889999";
const T=N(0,0);
function L(q,t){let u=new Uint8Array(q.length+1);for(let a of t){let p=0;for(let i=1;i<=q.length;i++){let x=u[i];u[i]=a===q[i-1]?p+1:Math.max(u[i],u[i-1]);p=x;}}return u.at(-1);}
const Y=(q,m)=>[...q].reduce((r,d)=>r+(m>>Number(d)&1),0);
const names=m=>Array.from({length:10},(_,i)=>i).filter(i=>m>>i&1);
let tot=0;
function add(t,m){
 let k=t.length;if(m>>k&1)return;tot++;let x=T,a=L(Q,t),v=a===0||a===1||a===4?-1:L(B,t),r=Math.max(a,v);
 if(r!==pc(m&15))throw Error("true anchor count");
 let acts=[["L",Q,a]],p=1<<8;
 if(v>=0){acts.push(["L",B,v]);p|=1<<9;}
 if(r>0&&r<4){let q=r===2?C2:C1;acts.push(["Y",q,Y(q,m)]);p|=1<<q.length;}
 for(let q of [U,V0]){let w=7;while(w<=9&&(p>>w&1))w++;if(w>9)w=7;
   q=q.padEnd(w,"0");acts.push(["Y",q,Y(q,m)]);p|=1<<q.length;}
 for(const Q of [...acts,null]){
  x.M+=w(k);if(w(k)>x.w){x.w=w(k);x.g=t;}x.SS.add(m);
  if(!Q){x.a=a;x.r=r;x.z=v;if(x.SS.size!==1)throw Error('not actually known');break;}let [mode,q,f]=Q;x.q=[mode,q];
  const d=x.d+1+(x.p>>q.length&1),p=x.p|1<<q.length;
  if(!x.H.has(f))x.H.set(f,N(d,p));x=x.H.get(f);
  if(x.d!==d||x.p!==p)throw Error('same observable price');
 }
}
function go(t,m,visit){visit(t,m);if(t.length<9)for(let q=0;q<10;q++)if(!(m>>q&1))go(t+q,m|1<<q,visit);}
go("",0,add);
const P=[],pairs=[],CACHE=new Map,PO=new Map,TM=new Map;
function pop(x){if(PO.has(x))return PO.get(x);let n=0,v=x;while(v){n++;v&=v-1n;}PO.set(x,n);return n;}
for(let k=0;k<=5;k++){
 let a=[];function f(s,p){if(s.length===k){a.push(s);return;}for(let d=0;d<k;d++)if(!(p>>d&1))f(s+d,p|1<<d);}f("",0);P[k]=a;
 let z=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let v=0n;for(let d=0;d<a.length;d++)if(a[d].indexOf(String(i))<a[d].indexOf(String(j)))v|=1n<<BigInt(d);z.push([i,j,v]);}pairs[k]=z;
}
function tailMask(k,D,x){let key=[k,D.join(),x.a,x.z].join(':'),a=TM.get(key);if(a!==undefined)return a;
 const P0=k===6?HP[k]:P[k];
 a=P0.reduce((v,s,i)=>{let o=[...s].map(j=>D[j]).join("");
  return L(Q,o)===x.a&&(x.z<0||L(B,o)===x.z)?v|(1n<<BigInt(i)):v;
 },0n);TM.set(key,a);return a;
}
function f(k,b,m,p){
 let key=[k,m,b,p].join(':'),z=CACHE.get(key);if(z)return z;
 let n=pop(m),val=Math.max(0,b+1-n),act=null,wd=2;while(wd<=9&&(p>>wd&1))wd++;if(wd>9)wd=2;
 let b1=b-1-(p>>wd&1),p1=p|1<<wd;
 if(n>1&&b1>0)for(let [i,j,a]of pairs[k]){let M=m&a;if(!M||M===m)continue;
  let u=f(k,b1,M,p1)[0]+f(k,b1,m^M,p1)[0];if(u>val){val=u;act=[i,j,a,wd];}}
 z=[val,act];CACHE.set(key,z);return z;
}
function value(x){
 let b=10-x.d,plain=Math.max(0,(b+1)*x.w-x.M),q=0;
 if(x.q)for(let y of x.H.values())q+=value(y);
 else{
  let m=x.SS.values().next().value,k=pc(m),D=names(m);
  if(k<=5){let v=tailMask(k,D,x);if(pop(v)*w(k)!==x.M)throw Error('tail inverse');q=w(k)*f(k,b,v,x.p)[0];}
  if(k===6){let v=tailMask(k,D.slice(0,4),x);if(pop(v)*30*w(k)!==x.M)throw Error('projected tail inverse');q=w(k)*V(k,v,b,x.p)[0];}
 }
 x.follow=q>plain;x.v=Math.max(plain,q);return x.v;
}
let raw=value(T),rows=[...T.H.entries()].map(([a,y])=>[a,y.M,y.v]),actual=[0,0,0],by=Array(10).fill(0);
function replay(t,m){
 let k=t.length;if(m>>k&1)return;let x=T,guess=null,b=10,p=0;
 function ask(q){b-=1+(p>>q.length&1);p|=1<<q.length;if(b<0)throw Error('budget');}
 function g(q,c){ask(q);let a=0,z=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<c?a++:z++;return [a,z];}
 while(x.q&&x.follow){let [mode,q]=x.q;ask(q);
  x=x.H.get(mode==="L"?L(q,t):Y(q,m));if(x.d!==10-b||x.p!==p)throw Error('history');}
 if(!x.follow){if(x.v)guess=x.g;}
 else{
  let s=x.SS.values().next().value;if(s!==m)throw Error('support');let D=names(s);
  if(k<=5){
   let v=tailMask(k,D,x);
   while(true){let [u,q]=f(k,b,v,p);if(!u)break;
    if(!q){guess=[...P[k].find((_,i)=>v>>BigInt(i)&1n)].map(i=>D[i]).join("");break;}
    let [i,j,M,wd]=q,base=String(D[i])+String(D[j]),q0=base.padEnd(wd,base.at(-1));ask(q0);
    if(L(q0,t)===2)v&=M;else v^=v&M;
   }
  }
  if(k===6){
   let anc=D.slice(0,4),ext=D.slice(4),v=tailMask(k,anc,x),miss=names((~m)&1023)[0].toString();
   while(true){let [u,q]=V(k,v,b,p);if(!u)break;
    if(q[0]==="finish"){
     let a=[...HP[k].find((_,i)=>v>>BigInt(i)&1n)].map(i=>anc[i]),r=g(a.join("").padEnd(q[1],miss),1),pre=r[0]+r[1],s=Array(q[2]).fill(miss);
     for(let i=0;i<a.length;i++)if(i+2>pre)s[i+2]=a[i];s[pre]=ext[0];
     let [x,y]=g(s.join(""),pre+1),last=k-1-y,h=0;
     guess=Array.from({length:k},(_,i)=>i===pre?ext[x?0:1]:i===last?ext[x?1:0]:a[h++]).join("");
     if(guess!==t)throw Error('physical two holes');break;
    }
    let [_,u0,w0,M]=q,q0=[...u0].map(i=>anc[i]).join("").padEnd(w0,miss);ask(q0);v&=M[L(q0,t)];
   }
  }
 }
 if(guess===null){actual[2]++;return;}
 let win=guess===t,z=(win?b:-1)*w(k);actual[win?0:1]++;by[k]+=z;
}
go("",0,replay);
if(by.reduce((s,v)=>s+v,0)!==raw||raw!==(Q==="01230123"?8206320:8209440)||tot!==986410)throw Error("whole replay");
console.log(JSON.stringify({Q,B,tot,raw,rows,actual,by,states:CACHE.size}));
