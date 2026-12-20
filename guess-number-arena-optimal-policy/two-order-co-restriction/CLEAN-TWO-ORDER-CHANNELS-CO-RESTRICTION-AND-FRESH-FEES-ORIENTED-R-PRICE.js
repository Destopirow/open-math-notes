
'use strict';
const A=[0,2,4,6,9,12,16,20,25,30],Rc=[0,1,2,3,5,7,11,15,22,30],Q=[0,2,3,4,5,6,7,8,9,10],F=[1];for(let j=1;j<=9;j++)F.push(F[j-1]*j);
const OM=Object.create(null),UM=Object.create(null);
function width(k,m){
 let n=Math.min(k,m),g=Math.floor((n+2)*(n+2)/4);
 return Math.max(g,m+1,Rc[m]); // support-known Y constant, L generous including zero, R all profile count
}
function U(k,d,p){
 let key=[k,d,p].join('/');if(UM[key]!==undefined)return UM[key];let z=1;
 for(let m=1;m<=9;m++){let f=1+(p>>m&1);if(f<=d) z=Math.max(z,width(k,m)*U(k,d-f,p|1<<m));}
 return UM[key]=z;
}
function dual(V){let B=null,breaks=new Map([['zero',[0n,1n]]]);
 for(let {n,z:A} of V)for(let [x,u,p] of A) {
  breaks.set('z'+x+':'+u,[BigInt(x)*BigInt(u),1n]);
  for(let [y,v] of A){if(u===v)continue;let num=BigInt(x-y)*BigInt(u)*BigInt(v),den=BigInt(v-u);
   if(den<0n){den=-den;num=-num;}if(num>=0n)breaks.set(num+'/'+den,[num,den]);}
 }
 for(let [n,d] of breaks.values()){
  let N=n,D=d,prices=[];
  for(let {n:K,z:A} of V){let aa=0n,bb=1n;
   for(let [x,u] of A){let a=BigInt(x)*d*BigInt(u)-n,b=BigInt(u)*d;if(a*bb>aa*b){aa=a;bb=b;}}
   prices.push([aa.toString(),bb.toString()]);N=N*bb+BigInt(K)*aa*D;D*=bb;
  }
  if(!B||N*B.D<B.N*D)B={N,D,prices,z:[n.toString(),d.toString()]};
 }
 return {bound:Number(B.N/B.D),prices:B.prices,z:B.z};
}
function ord(k,b,p){
 const key=[k,b,p].join('/');if(OM[key]!==undefined)return OM[key];
 if(!b)return 0;
 let n=F[k],A=Array.from({length:b},(_,i)=>[(b-i)*F[9-k],U(k,i,p)]);
 return OM[key]=dual([{n,z:A}]).bound;
}
function perms(a,fn){function go(q,u){if(q.length===a.length){fn(q);return;}for(let j=0;j<a.length;j++)if(!(u>>j&1))go(q+a[j],u|1<<j);}go('',0);}
function ls(t,q){let H=Array(t.length+1).fill(0);for(let x of q){let p=0;for(let i=1;i<=t.length;i++){let v=H[i];H[i]=t[i-1]===x?p+1:Math.max(H[i-1],H[i]);p=v;}}return H[t.length];}
function rr(t,q){let z=0;for(let l=2;l<=q.length;l++)for(let j=0;j+l<=q.length;j++)if(t.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}
function inc(H,a,b,n){const z=a+'/'+b;H.set(z,(H.get(z)??0)+n);}
function active(S,q){return [...new Set(q)].filter(x=>S.includes(x));}
function twoL(S,q1,q2){
 let A=active(S,q1),B=active(S,q2),J=A.filter(x=>B.includes(x)),K=new Map,H=new Map,free=F[S.length]/F[A.length+B.length-J.length];
 function split(s){let z='',v=[0];for(let d of s)if(J.includes(d)){z+=d;v.push(0);}else v[v.length-1]++;return [z,v];}
 perms(B,t=>{let [a,b]=split(t),r=ls(t,q2);if(!K.has(a))K.set(a,new Map());let C=K.get(a),key=b.join('.')+'/'+r;if(!C.has(key))C.set(key,{b,r,n:0});C.get(key).n++;});
 perms(A,t=>{let a=ls(t,q1),[z,x]=split(t);for(let {b,r,n} of K.get(z).values()){
   let N=free*n;for(let i=0;i<x.length;i++)N*=F[x[i]+b[i]]/F[x[i]]/F[b[i]];
   inc(H,a,r,N);
 }});
 return H;
}
function LR(S,lq,rq){
 const arc=[],pos=[],P=active(S,lq);
 for(let i=0;i<rq.length-1;i++){
   let x=rq[i],y=rq[i+1];if(x===y||!S.includes(x)||!S.includes(y)){pos.push(-1);continue;}
   let e=x+y,j=arc.indexOf(e);if(j<0){j=arc.length;arc.push(e);}pos.push(j);
 }
 let N=1<<arc.length,T=Array.from({length:N},()=>Array(P.length+1).fill(0));
 for(let d=0;d<N;d++){
   let succ={},pred={},bad=false,k=S.length,j=0;
   for(let i=0;i<arc.length;i++)if(d>>i&1){
    const [x,y]=arc[i];if(succ[x]!==undefined||pred[y]!==undefined){bad=true;break;}succ[x]=y;pred[y]=x;j++;
   }
   if(bad)continue;
   let A=[],seen=0;
   for(let x of S)if(pred[x]===undefined){let p=x,v='';while(p!==undefined){v+=p;p=succ[p];seen++;}A.push(v);}
   if(seen!==k)continue;
   let C=A.map(s=>[...s].filter(x=>P.includes(x)).join('')).filter(Boolean),w=F[A.length]/F[C.length];
   perms(C.map((_,i)=>String(i)),q=>{let a=[...q].map(i=>C[+i]).join(''),l=ls(a,lq);T[d][l]+=w;});
 }
 for(let i=0;i<arc.length;i++)for(let d=0;d<N;d++)if(!(d>>i&1))for(let l=0;l<=P.length;l++)T[d][l]-=T[d|1<<i][l];
 let H=new Map;
 for(let d=0;d<N;d++){
  let h=0;
  for(let i=0;i<pos.length;i++){
    for(let j=i;j<pos.length&&pos[j]>=0&&(d>>pos[j]&1);j++)h+=1<<(4*(j-i));
  }
  for(let l=0;l<=P.length;l++){if(T[d][l]<0)throw Error('negative exact mask');if(T[d][l])inc(H,l,h,T[d][l]);}
 }
 return H;
}

const D=[...Array(10).keys()],MEM=new Map();
function pay(k,n,b,p){let K=[k,n,b,p].join('/');if(MEM.has(K))return MEM.get(K);
 let z=dual([{n,z:Array.from({length:b},(_,d)=>[(b-d)*F[9-k],U(k,d,p)])}]).bound;
 MEM.set(K,z);return z;
}
function y(M,q){let s=0;for(let d of q)s+=M>>+d&1;return s;}
function pop(M){return M.toString(2).replaceAll('0','').length;}
const OUT=[];
for(let r of [5,6]){
 let S=[],P=new Map,q0='0211'+r+r;
 for(let M=0;M<1024;M++){
  let k=pop(M);if((k!==r&&k!==r+1)||M>>k&1||k-(M>>1&1)!==r)continue;
  let u=y(M,q0),b=y(M,'02'),Q={M,k,u,b,S:D.filter(d=>M>>d&1).join('')};
  if(!P.has(u))P.set(u,[]);P.get(u).push(Q);
 }
 let details=[],mandatory=0,optional=0;
 for(let [u,T] of P){
  const B=[...new Set(T.map(s=>s.b))],doL=B.length>1||B[0]===2;
  for(let ell of doL?[0,1,2]:[-1]){
   let U0=T.filter(s=>doL?(s.b===2?ell===1||ell===2:ell===s.b):true);
   if(!U0.length)continue;
   let k=U0[0].k,bA=U0[0].b;if(U0.some(s=>s.k!==k||s.b!==bA))throw Error('pure typed');
   let P0=512|1<<6|(doL?4:0),b0=8-Number(doL),n=U0.length*F[k]/(bA===2?2:1),v=pay(k,n,b0,P0),best=null;
   if(doL&&bA===2){
    let x=ell===2?'0':'2',y=ell===2?'2':'0';
    for(let i of D)if(i!==0&&i!==2)for(let j of D)if(j!==0&&j!==2&&j!==i){
     let a=String(i),z=String(j);
     for(let q of [x+a+y+x+z+y+y,x+a+y+x+a+y+x+z]){
      let m=q.length,C=new Map,N=0;
      for(let T of U0)for(let [f,n] of LR(T.S,'02',q)){
       let [u0,v0]=f.split('/').map(Number);if(u0!==ell)continue;C.set(v0,(C.get(v0)??0)+n);N+=n;}
      if(N!==n)throw Error('true occupied mass');
      let f=[...C.values()].reduce((s,c)=>s+pay(k,c,b0-1,P0|(1<<m)),0);
      if(!best||f>best.f)best={q,f,labels:C.size};
     }
    }
   }
   mandatory+=best?best.f:v;optional+=Math.max(v,best?.f??0);
   details.push({u,ell,k,bA,worlds:n,skip:v,best});
  }
 }
 OUT.push({r,mandatory,optional,details});
}
console.log(JSON.stringify(OUT));
