
function popmask(s){let n=0;for(;s;s&=s-1)n++;return n;}
function firstLayerMatch(groups,join){
 let used=0;for(const [n,b] of groups)if(n>=popmask(b))used|=b;
 if(used===join)return popmask(join);
 let A=[];for(const [n,b] of groups)if(b&~used)for(let i=0;i<Math.min(n,popmask(b&~used));i++)A.push(b&~used);
 const M=new Int32Array(32).fill(-1);
 function go(i,S){for(let q=A[i]&~S.mask;q;q&=q-1){const b=q&-q,j=31-Math.clz32(b);S.mask|=b;
  if(M[j]<0||go(M[j],S)){M[j]=i;return true;}
 }return false;}
 let n=popmask(used);for(let i=0;i<A.length;i++){if(go(i,{mask:0}))n++;if(n===popmask(join))break;}return n;
}
function extensionDebt(v,s,k,a){
 const j=Number(s>=0),h=k-j;
 if(h<=0||s===k)return 0;
 let Z=0;for(let d=0;d<10;d++)if(v[d]===0&&d!==s&&d!==k)Z++;
 if(Z<h)return 0;
 const tested=Math.max(0,Math.min(a,k)-j);
 return E.W[k]*(Z-tested)*F[Z-1]/F[Z-h];
}

function cutbox(groups){
 const p=1<<groups.length, ms=new Int32Array(p), words=new Uint32Array(p),best=Array(32).fill(-1);
 best[0]=0;let tot=0;for(const [n] of groups)tot+=n;
 const pop=m=>{let z=0;for(;m;m&=m-1)z++;return z;};
 for(let j=1;j<p;j++){
  const i=31-Math.clz32(j&-j),k=j&(j-1),[n,m]=groups[i];
  ms[j]=ms[k]+n;words[j]=words[k]|m;const ell=pop(words[j]);
  if(ms[j]>best[ell])best[ell]=ms[j];
 }
 const B=[];for(let ell=0;ell<best.length;ell++)if(best[ell]>=0)B.push([ell,best[ell]]);
 return {join:words[p-1],tot,bud:x=>Math.min(...B.map(([ell,n])=>tot-n+x*ell))};
}
const ceilRatio=(a,b)=>a<0n?a/b:(a+b-1n)/b;
function flowG(v,r,a,m,P,V,kall,hh=3,transport=true,rebate=true,occupancy=false){
 const p=P[r],pr=1000000*p,c=1+(m===a),sets=[],live=new Set;
 for(let S=0;S<1024;S++){
  let k=0,f=0;for(let M=S;M;M&=M-1){k++;f+=v[31-Math.clz32(M&-M)];}
  if(k>9||S>>k&1||f!==r)continue;
  if(!sets[k])sets[k]=[new Int32Array(1024),0];
  const C=sets[k][0];sets[k][1]+=F[k];
  for(let M=S;M;M&=M-1)live.add(31-Math.clz32(M&-M));
  for(let A=S;;A=(A-1)&S){let n=0;for(let U=A;U;U&=U-1)n++;C[A]+=F[k-n];if(!A)break;}
 }
 const T=sets.flatMap((d,k)=>d?[[k,...d]]:[]);
 if(!T.length)return {score:-pr,q:'',cut:0,n:0};
 const K=T.at(-1)[0];if(K!==kall)throw Error('wrong K');
 const HUL=T.map(([k])=>E.chain(k,m,p,(1<<(m-1))|(1<<(a-1)),c));
 const slopes=HUL.map((C)=>C.slice(1).map(([z,w],i)=>[z,ceilRatio(w-C[i][1],BigInt(z-C[i][0]))]));
 const VALUES=HUL.map(C=>{let memo=new Map([[0,0]]);return n=>{let v=memo.get(n);if(v!==undefined)return v;
 for(let j=1;j<C.length;j++)if(C[j][0]>=n){let [s,x]=C[j-1],[t,y]=C[j],den=BigInt(t-s),d=(y-x)*BigInt(n-s);v=Number(x+ceilRatio(d,den));memo.set(n,v);return v;}
 throw Error('overflow');};});
 let q=[],prefix=Math.min(a,K,hh),ms=Array(1<<prefix),bc=Array(1<<prefix).fill(0);
 for(let z=1;z<1<<prefix;z++)bc[z]=bc[z>>1]+(z&1);
 const roots=[...live], absent=Array.from({length:10},(_,i)=>i).find(i=>!live.has(i));
 if(absent!==undefined)roots.push(absent);
 let cls=new Map,fix=new Set(T.map(([k])=>k));
 const fixed=[],genTypes=[];
 for(const d of roots)if(fix.has(d)||d===absent)fixed.push(d);else{
  if(!cls.has(v[d])){cls.set(v[d],[]);genTypes.push(cls.get(v[d]));}
  cls.get(v[d]).push(d);}
 let n=0,best=-Infinity,arg,coef=Number(TAX),restore=weightLines(a,1,K,m,pr),next=Array(genTypes.length).fill(0);
 function evaluate(){
  ms[0]=0;
  for(let i=0;i<q.length;i++)for(let j=0;j<1<<i;j++){let v=ms[j],b=1<<q[i];ms[(1<<i)+j]=v<0||(v&b)?-1:v|b;}
  for(let cut=1;cut<=Math.max(1,a-1);cut++){
    let val=-pr,seen=0; const groupsAll=[],short=new Uint32Array(32),middle=new Uint32Array(32);
    for(let d=0;d<T.length;d++){
      let [k,C,num]=T[d],l=Math.min(k,prefix),x=Math.min(l,cut),y=l-x,e=Array((x+1)*(y+1)).fill(0),M=(1<<x)-1,one=0;
      const ex=Math.min(k,cut)-x,ey=Math.max(0,Math.min(k,a)-cut)-y,U=a-cut+1;
      const groups=[];
      for(let j=0;j<1<<l;j++)if(ms[j]>=0)e[bc[j&M]*(y+1)+bc[j>>x]]+=C[ms[j]];
      for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){
       let z=0;for(let u=i;u<=x;u++)for(let w=j;w<=y;w++)z+=(-1)**(u-i+w-j)*ch(u,i)*ch(w,j)*e[u*(y+1)+w];
       if(z<0||!Number.isSafeInteger(z))throw Error('hist');
       if(z){
        let s=0;for(let u=i;u<=i+ex;u++)for(let w=j;w<=j+ey;w++)s|=1<<(u*U+w);
        seen|=s;
        if(occupancy)groupsAll.push([z,s]);
        if(!ex&&!ey){one+=VALUES[d](z);const lab=i*U+j;
         if(k<=1)short[lab]=Math.max(short[lab],E.W[k]);
         if(k>=2&&k<=5)middle[lab]+=z*E.W[k];
        }else groups.push([z,s]);
       }
      }
      const old=V[k];
      if(ex||ey){
       one=old;
       if(transport){
        const {tot,bud}=cutbox(groups),sl=slopes[d];if(tot!==num)throw Error('mass');
        let z=sl.at(-1)[1]*BigInt(tot);
        for(let i=0;i+1<sl.length;i++)z+=(sl[i][1]-sl[i+1][1])*BigInt(bud(sl[i][0]));
        const q=Number(z);if(!Number.isSafeInteger(q))throw Error('safe');one=Math.min(one,q);
       }
      }
      val+=Math.min(one,old);
    }
    let labelN=0;for(let bb=seen>>>0;bb;bb&=bb-1)labelN++;
    if(occupancy)labelN=firstLayerMatch(groupsAll,seen);val+=Math.min(restore,Math.ceil(pr*labelN/Gl[a]));
    let n1=v.reduce((s,x,j)=>s+(x===r&&j!==1),0),sep=q.length&&q[0]!==1&&v[q[0]]===r;
    let B0=r===0?362880+40320*(sep&&n1>=1?1:0):40320*Math.min(n1,sep?2:1);
    if(a!==m){
  let C0=coef*B0;
  if(rebate){
    let shift=a-cut+1,reb=0;
    for(let k=2;k<=5;k++)if(Math.min(a,k)>prefix){
      let add0=0,add1=0;
      for(let d=0;d<10;d++)if(d!==1&&v[d]===r){
        let n=extensionDebt(v,d,k,a);
        if(d===q[0])add1+=n;else add0+=n;
      }
      if(r===0)add0=Math.max(add0,extensionDebt(v,-1,k,a));
      middle[0]+=add0;middle[shift]+=add1;
    }
    for(let j=0;j<short.length;j++)if(short[j])reb+=Math.max(0,coef*short[j]-Number(REFUND)*middle[j]);
    C0=Math.min(C0,reb);
  }
  val+=C0;
}
    n++;if(val>best){best=val;arg=[q.join(''),cut,labelN];}
  }
 }
 function gen(){
  if(q.length===prefix){evaluate();return;}
  for(const d of fixed){q.push(d);gen();q.pop();}
  for(let j=0;j<genTypes.length;j++){let g=next[j],T=genTypes[j];
   for(let i=0;i<=g&&i<T.length;i++){next[j]=Math.max(g,i+1);q.push(T[i]);gen();q.pop();}
   next[j]=g;
  }
 }
 gen();return {score:best,q:arg[0],cut:arg[1],labels:arg[2],n};
}
function projectedG(v,r,a,m,P,extra=null){
 const live=new Set, kmax=9, T=[],F0=E.F;
 for(let k=0;k<=(extra?.cut??9);k++){
  let C=Array(1024).fill(0);
  for(let S=0;S<1024;S++){if(S>>k&1)continue;let d=0,f=0;for(let M=S;M;M&=M-1){d++;f+=v[31-Math.clz32(M&-M)];}if(d!==k||f!==r)continue;
   for(let M=S;M;M&=M-1)live.add(31-Math.clz32(M&-M));
   for(let A=S;;A=(A-1)&S){let n=0;for(let p=A;p;p&=p-1)n++;C[A]+=F0[k-n];if(!A)break;}
  }
  if(C[0])T.push([k,C]);
 }
 const K=T.at(-1)?.[0]??0, p=P[r],pr=1000000*p,c=1+(m===a);
 if(!T.length)return {score:Infinity,q:'',cut:0,K,n:0};
 let all=[...live],absent=Array.from({length:10},(_,i)=>i).find(i=>!live.has(i));
 if(absent!==undefined)all.push(absent);
 let HUL=T.map(([k])=>E.chain(k,m,p,(1<<(m-1))|(1<<(a-1)),c));
 let VALUES=HUL.map((C,i)=>{let memo=new Map([[0,0]]);return n=>{let v=memo.get(n);if(v!==undefined)return v;for(let j=1;j<C.length;j++)if(C[j][0]>=n){let [s,x]=C[j-1],[t,y]=C[j],den=BigInt(t-s),d=(y-x)*BigInt(n-s);v=Number(x+(d<=0n?d/den:(d+den-1n)/den));memo.set(n,v);return v;}throw Error('overflow');};});
 let q=[],prefix=Math.min(a,K),ms=Array(1<<prefix),bc=Array(1<<prefix).fill(0);for(let z=1;z<1<<prefix;z++)bc[z]=bc[z>>1]+(z&1);
 let n=0,best=-Infinity,arg,coef=Number(TAX),restore=weightLines(a,1,extra?.K??K,m,pr);
 function evalQ(){
  ms[0]=0;
  for(let i=0;i<q.length;i++)for(let j=0;j<1<<i;j++){let v=ms[j],b=1<<q[i];ms[(1<<i)+j]=v<0||(v&b)?-1:v|b;}
  for(let cut=1;cut<=Math.min(prefix||1,Math.max(1,a-1));cut++){
    let val=-pr+(extra?.base??0),seen=0;
    for(let d=0;d<T.length;d++){
      let [k,C]=T[d],l=Math.min(k,a),x=Math.min(l,cut),y=l-x,e=Array((x+1)*(y+1)).fill(0),M=(1<<x)-1,one=0;
      for(let j=0;j<1<<l;j++)if(ms[j]>=0)e[bc[j&M]*(y+1)+bc[j>>x]]+=C[ms[j]];
      for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){
       let z=0;for(let u=i;u<=x;u++)for(let w=j;w<=y;w++)z+=(-1)**(u-i+w-j)*ch(u,i)*ch(w,j)*e[u*(y+1)+w];
       if(z<0||!Number.isSafeInteger(z))throw Error('hist');
       one+=VALUES[d](z);if(z)seen|=1<<(i*(a-cut+1)+j);
      }
      val+=Math.min(one,extra?.one[k]??Infinity);
    }
    let labelN=0;for(let bb=seen>>>0;bb;bb&=bb-1)labelN++; val+=extra?restore:Math.min(restore,Math.ceil(pr*labelN/Gl[a]));
    let n1=v.reduce((s,x,j)=>s+(x===r&&j!==1),0),sep=q.length&&q[0]!==1&&v[q[0]]===r;
    let B0=r===0?362880+40320*(sep&&n1>=1?1:0):40320*Math.min(n1,sep?2:1);
    if(a!==m)val+=coef*B0;
    n++;if(val>best){best=val;arg=[q.join(''),cut];}
  }
 }
 function gen(){if(q.length===prefix){evalQ();return;}for(let j of all){q.push(j);gen();q.pop();}}
 gen();
 return {score:best,q:arg[0],cut:arg[1],K,n,live:all};
}const G0cache=new Map;let D0stats={n:0,aliases:0,rows:[]};
function trueG(v,r,a,m,P){
 const live=new Set, kmax=9, T=[],F0=E.F;
 for(let k=0;k<=9;k++){
  let C=Array(1024).fill(0);
  for(let S=0;S<1024;S++){if(S>>k&1)continue;let d=0,f=0;for(let M=S;M;M&=M-1){d++;f+=v[31-Math.clz32(M&-M)];}if(d!==k||f!==r)continue;
   for(let M=S;M;M&=M-1)live.add(31-Math.clz32(M&-M));
   for(let A=S;;A=(A-1)&S){let n=0;for(let p=A;p;p&=p-1)n++;C[A]+=F0[k-n];if(!A)break;}
  }
  if(C[0])T.push([k,C]);
 }
 const K=T.at(-1)?.[0]??0, p=P[r],pr=1000000*p,c=1+(m===a);
 if(!T.length)return {score:-pr,q:'',cut:0,K,n:0};
 let all=[...live],absent=Array.from({length:10},(_,i)=>i).find(i=>!live.has(i));
 if(absent!==undefined)all.push(absent);
 let HUL=T.map(([k])=>E.chain(k,m,p,(1<<(m-1))|(1<<(a-1)),c));
 let VALUES=HUL.map((C,i)=>{let memo=new Map([[0,0]]);return n=>{let v=memo.get(n);if(v!==undefined)return v;for(let j=1;j<C.length;j++)if(C[j][0]>=n){let [s,x]=C[j-1],[t,y]=C[j],den=BigInt(t-s),d=(y-x)*BigInt(n-s);v=Number(x+(d<=0n?d/den:(d+den-1n)/den));memo.set(n,v);return v;}throw Error('overflow');};});
 let q=[],prefix=Math.min(a,K),ms=Array(1<<prefix),bc=Array(1<<prefix).fill(0);for(let z=1;z<1<<prefix;z++)bc[z]=bc[z>>1]+(z&1);
 let n=0,best=-Infinity,arg,coef=Number(TAX),restore=weightLines(a,1,K,m,pr);
 function evalQ(){
  ms[0]=0;
  for(let i=0;i<q.length;i++)for(let j=0;j<1<<i;j++){let v=ms[j],b=1<<q[i];ms[(1<<i)+j]=v<0||(v&b)?-1:v|b;}
  for(let cut=1;cut<=Math.min(prefix||1,Math.max(1,a-1));cut++){
    let val=-pr,seen=0;
    for(let d=0;d<T.length;d++){
      let [k,C]=T[d],l=Math.min(k,a),x=Math.min(l,cut),y=l-x,e=Array((x+1)*(y+1)).fill(0),M=(1<<x)-1;
      for(let j=0;j<1<<l;j++)if(ms[j]>=0)e[bc[j&M]*(y+1)+bc[j>>x]]+=C[ms[j]];
      for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){
       let z=0;for(let u=i;u<=x;u++)for(let w=j;w<=y;w++)z+=(-1)**(u-i+w-j)*ch(u,i)*ch(w,j)*e[u*(y+1)+w];
       if(z<0||!Number.isSafeInteger(z))throw Error('hist');
       val+=VALUES[d](z);if(z)seen|=1<<(i*(a-cut+1)+j);
      }
    }
    let labelN=0;for(let bb=seen>>>0;bb;bb&=bb-1)labelN++; val+=Math.min(restore,Math.ceil(pr*labelN/Gl[a]));
    let n1=v.reduce((s,x,j)=>s+(x===r&&j!==1),0),sep=q.length&&q[0]!==1&&v[q[0]]===r;
    let B0=r===0?362880+40320*(sep&&n1>=1?1:0):40320*Math.min(n1,sep?2:1);
    if(a!==m)val+=coef*B0;
    n++;if(val>best){best=val;arg=[q.join(''),cut];}
  }
 }
 function gen(){if(q.length===prefix){evalQ();return;}for(let j of all){q.push(j);gen();q.pop();}}
 gen();
 return {score:best,q:arg[0],cut:arg[1],K,n,live:all};
}
function weightLines(a,mode,K,m,price){
const cost=1+(m===a),U=BigInt(Gl[a]),C=BigInt(E.kraft(1<<(m-1),cost));let g=a===1?Math.min(K,1)+1:Math.max(...Array.from({length:a-1},(_,i)=>(Math.min(K,i+1)+1)*(1+Math.max(0,Math.min(a,K)-i-1))));
let fan=[a+1,g,1+Math.min(a,K),rs[K][a].length][mode],b=0,h=0;
if(mode===1){const z=Math.min(a,K);h=1;for(let j=0;j<=K-z;j++)b+=F[9-z]/F[9-z-j];}
else if(mode===2&&K<=a){h=1;b=ch(a,K);}
else if(mode===3&&K>=2&&K<=a){h=rs[K][a].filter(e=>e===K-1).length;b=a-K+1;}
const p=BigInt(price);let R=(p*BigInt(Math.min(fan,Gl[a]))+U-1n)/U;
if(h){let w=BigInt(h)*C,j=BigInt(b)*U,den=U*C,v=(p*(BigInt(fan-h)*C+(w<j?w:j))+den-1n)/den;if(v<R)R=v;}
return Number(R);
}
function zeroGamma(m,mask){
 const digits=Array.from({length:10},(_,i)=>i).filter(i=>mask>>i&1), t=digits.length,F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);
 const sets=[];for(let s=0;s<1<<t;s++){let D=digits.flatMap((d,i)=>s>>i&1?[i]:[]),k=D.length;if(k<=9&&!D.some(i=>digits[i]===k))sets.push({D,k,w:F[k]*F[9-k]});}
 let a=Array(t).fill(0),win,ymax=0,n=0;
 function trial(l){const w=9-l;if(w===0||(m===9&&w===9))return;let T=Array.from({length:10},()=>[0,0]);for(let {D,k,w} of sets){let f=0;for(let i of D)f+=a[i];if(k<=1)T[f][0]=Math.max(T[f][0],w);else if(k<=5)T[f][1]+=w;}
 let v=T.reduce((z,[w,W])=>z+Math.max(0,11*w-4*W),0);n++;if(v>ymax){ymax=v;win={a:[...a],T};}}
 function rec(i,l){if(i===t){trial(l);return;}for(let z=0;z<=l;z++){a[i]=z;rec(i+1,l-z);}}
 rec(0,9);const plain=sets.reduce((z,x)=>z+(x.k>=2&&x.k<=5?x.w:0),0),direct=11*362880-4*plain,short=sets.filter(x=>x.k===1).length,other=11*(362880+(short?40320:0));
 return {digits,n,ymax,direct,other,max:Math.max(ymax,direct,other),win};
}
const ZERO_K=new Map,gateRows=[];
const REFUND=4n*TAX/11n;if(TAX<0n||TAX%11n||REFUND>1000000n)throw Error('tax');

'use strict';
// Self-contained root-census certificate; Node >=18, does not read any external files.
const F=[1];for(let z=1;z<=10;z++)F[z]=z*F[z-1];
const N=F.slice(0,10).map((_,k)=>F[9]/F[9-k]);
const W=F.slice(0,10).reverse();
const D=1000000n,B=BigInt;
function ch(n,k){return k>n||k<0?0:F[n]/F[k]/F[n-k]}
function* parts(x,lo=1,n=10){if(!x){yield [];return;}if(n)for(let a=lo;a<=x;a++)for(let p of parts(x-a,a,n-1))yield [a,...p];}
const U=Array.from({length:10},()=>Array(10)),Gl=Array(10);
const rs=Array.from({length:10},()=>Array(10));
for(let m=1;m<=9;m++){
  const y=Array(10).fill(1);
  for(let f=0;f<=m;f++)for(let p of parts(f,1,9)){
    const pol=Array.from({length:10},()=>new Set);pol[0].add(0);
    for(let v of [...p,...Array(9-p.length).fill(0)])for(let k=9;k>0;k--)for(let n of pol[k-1])pol[k].add(n+v);
    for(let k=0;k<10;k++)y[k]=Math.max(y[k],pol[k].size);
  }
  for(let k=0;k<10;k++){
    const profiles=new Map;
    for(let bits=0;bits<2**(m-1);bits++){
      let p=bits.toString(2).split(/0+/).filter(Boolean).map(x=>x.length).sort();
      if(p.every(x=>x<k))profiles.set(p.join(','),Math.max(0,...p));
    }
    const g=m===1?Math.min(k,1)+1:Math.max(...Array.from({length:m-1},(_,i)=>(Math.min(k,i+1)+1)*(1+Math.max(0,Math.min(m,k)-i-1))));
    rs[k][m]=[...profiles.values()];U[k][m]=Math.max(y[k],g,1+Math.min(k,m),profiles.size);
  }
  Gl[m]=Math.max(m+1,U[9][m]);
}
const caps=new Map;
function cap(k,S,b){
  const key=(k+1)*16384+16*S+b;if(caps.has(key))return caps.get(key);
  let u=1;for(let m=1;m<=9;m++){let c=1+(S>>m&1);if(c<=b)u=Math.max(u,(k<0?Gl[m]:U[k][m])*cap(k,S|(1<<m),b-c));}
  caps.set(key,u);return u;
}
const hm=new Map;
function hull(k,m,p,A){
  const key=[k,m,p,A].join(',');if(hm.has(key))return hm.get(key);
  const a=[[0,0n]];
  for(let d=0;d<=8;d++){
    const x=cap(k,1<<m,d),y=B(x)*(B(W[k]*(9-d))*D-B(p)*D/(B(A)*B(cap(-1,1<<m,d))));
    if(x===a.at(-1)[0]){if(y<=a.at(-1)[1])continue;a.pop();}
    while(a.length>=2){let [u,v]=a.at(-2),[w,z]=a.at(-1);if((z-v)*B(x-w)>(y-z)*B(w-u))break;a.pop();}
    a.push([x,y]);
  }
  hm.set(key,a);return a;
}
function value(k,m,p,n,A=1){
  if(!n)return 0n;const a=hull(k,m,p,A);let v=0n;
  for(let i=1;i<a.length;i++){let [u,x]=a[i-1],[w,y]=a[i];if(y<=x||n<=u)break;const l=B(Math.min(w,n)-u),b=B(w-u);v+=((y-x)*l+b-1n)/b;}
  return v;
}
function yprof(k,m,p,pr){
 const e=Array.from({length:k+1},()=>Array(m+1).fill(0));e[0][0]=1;
 for(let v of p)for(let i=k;i>=1;i--)for(let j=m;j>=v;j--)e[i][j]+=e[i-1][j-v];
 return e[k].reduce((z,x,j)=>z+valueRec(k,m,pr[j],x*F[k]),0n);
}
function Y(m,pr){
 let hi=0n;
 for(let p0 of parts(m,1,10)){
   const p=[...p0,...Array(10-p0.length).fill(0)],y=N.map((_,k)=>p.map((_,i)=>yprof(k,m,p.filter((_,t)=>t!==i),pr)));
   const a=Array(1024).fill(-1n);a[0]=0n;
   for(let S=0;S<1023;S++){let k=S.toString(2).replaceAll('0','').length;for(let i=0;i<10;i++)if(!(S>>i&1)){let t=S|1<<i,z=a[S]+y[k][i];if(z>a[t])a[t]=z;}}
   if(a[1023]>hi)hi=a[1023];
 }
 return pr.reduce((a,b)=>a+b,0)+Number(hi/D);
}
function G(m,a,pr){
 let score=0n;
 for(let k=0;k<10;k++){
   let x=Math.min(k,a),y=Math.max(0,Math.min(k,m)-a),hi=0n;
   const pairs=[];for(let u=0;u<=x;u++)for(let v=0;v<=y;v++)if(u+v)pairs.push([u,v]);
   function run(p){
     const e=Array.from({length:x+1},()=>Array(y+1).fill(0));e[0][0]=1;
     for(let [u,v] of p)for(let i=x;i>=0;i--)for(let j=y;j>=0;j--)e[i][j]+=(i?u*e[i-1][j]:0)+(j?v*e[i][j-1]:0);
     let z=0n,tot=0;
     for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){
       let H=0;
       for(let u=i;u<=x;u++)for(let v=j;v<=y;v++)H+=(-1)**(u+v-i-j)*ch(u,i)*ch(v,j)*e[u][v]*(F[9-u-v]/F[9-k]);
       if(H<0||!Number.isInteger(H))throw Error('bad Mobius count');tot+=H;
       z+=value(k,m,pr[i*(m-a+1)+j],H);
     }
     if(tot!==N[k])throw Error('bad census');if(z>hi)hi=z;
   }
   function rec(u,v,i,p){run(p);if(p.length===9)return;for(let t=i;t<pairs.length;t++){let [h,l]=pairs[t];if(h<=u&&l<=v)rec(u-h,v-l,t,[...p,pairs[t]]);}}
   rec(x,y,0,[]);score+=hi;
 }
 return pr.reduce((a,b)=>a+b,0)+Number(score/D);
}
const Lprice=[[],[500000,500000],[400000,400000,265000],[375000,375000,375000,30000],[375000,300000,300000,260000,15000],[375000,300000,300000,300000,30000,0],[375000,300000,300000,300000,205000,15000,0],[375000,300000,300000,300000,300000,25000,0,0],[375000,250000,250000,250000,250000,130000,10000,0,0],[375000,100000,100000,100000,100000,100000,10000,0,0,0]];
function tailGreedy(k,m,labels,pr,limits, A=1){
  let segments=[];
  for(let label of labels){let a=hull(k,m,pr[label],A);
    for(let i=1;i<a.length;i++){let [u,v]=a[i-1],[w,z]=a[i];if(z<=v)break;segments.push([label,w-u,z-v]);}
  }
  segments.sort((a,b)=>{let c=b[2]*B(a[1])-a[2]*B(b[1]);return c>0n?1:c<0n?-1:0;});
  let s=0n;for(let [r,c,w] of segments){let d=Math.min(c,...limits.slice(0,r+1));for(let j=0;j<=r;j++)limits[j]-=d;const x=B(d)*w,b=B(c);s+=(x+b-1n)/b;}return s;
}
function L(m){const pr=Lprice[m],labels=pr.map((_,i)=>i);
 return pr.reduce((a,b)=>a+b,0)+Number(N.reduce((s,n,k)=>s+tailGreedy(k,m,labels.slice(0,Math.min(k,m)+1),pr,labels.map(j=>j<=Math.min(k,m)?Math.min(n,Number(B(n*ch(m,j)*ch(k,j))*B(F[9-j])/B(F[9]))):0)),0n)/D);}
function R(m,pr){
  const labels=rs[9][m];
  return labels.reduce((a,r)=>a+pr[r],0)+Number(N.reduce((s,n,k)=>{
     let lim=Array(m).fill(0);lim[0]=n;
     for(let r=1;r<m;r++){const w=r+1;lim[r]=Math.min(n,Number(B(n*(m-w+1)*Math.max(0,k-w+1))*B(F[9-w])/B(F[9])));}
     return s+tailGreedy(k,m,rs[k][m],pr,lim);
  },0n)/D);}

const shapeMemo=new Map;
function shapes(k,a){
 let key=k+':'+a;if(shapeMemo.has(key))return shapeMemo.get(key);
 const n=N[k],ret=new Map;
 function push(A){let p=A.filter(x=>x>0).sort((a,b)=>a-b);ret.set(p.join(','),p);}
 for(let sum=0;sum<=a;sum++)for(let p0 of parts(sum,1,9)){
   let p=[...p0,...Array(9-p0.length).fill(0)],e=Array.from({length:k+1},()=>Array(a+1).fill(0));e[0][0]=1;
   for(let v of p)for(let i=k;i>=1;i--)for(let j=a;j>=v;j--)e[i][j]+=e[i-1][j-v];push(e[k].map(x=>x*F[k]));
 }
 for(let cut=1;cut<=Math.max(1,a-1);cut++){
  let x=Math.min(k,cut),y=Math.max(0,Math.min(k,a)-cut),pairs=[];
  for(let u=0;u<=x;u++)for(let v=0;v<=y;v++)if(u+v)pairs.push([u,v]);
  function run(p){const e=Array.from({length:x+1},()=>Array(y+1).fill(0));e[0][0]=1;
    for(let [u,v] of p)for(let i=x;i>=0;i--)for(let j=y;j>=0;j--)e[i][j]+=(i?u*e[i-1][j]:0)+(j?v*e[i][j-1]:0);
    let z=[];for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){let H=0;for(let u=i;u<=x;u++)for(let v=j;v<=y;v++)H+=(-1)**(u+v-i-j)*ch(u,i)*ch(v,j)*e[u][v]*(F[9-u-v]/F[9-k]);z.push(H);}push(z);}
  function rec(u,v,i,p){run(p);if(p.length===9)return;for(let t=i;t<pairs.length;t++){let [h,l]=pairs[t];if(h<=u&&l<=v)rec(u-h,v-l,t,[...p,pairs[t]]);}}rec(x,y,0,[]);
 }
 const lmax=Math.min(k,a), ts=[Array.from({length:lmax+1},(_,j)=>Math.min(n,Number(B(n*ch(a,j)*ch(k,j))*B(F[9-j])/B(F[9]))))];
 let R=[n];for(let j=1;j<a;j++)R.push(Math.min(n,Number(B(n*(a-j)*Math.max(0,k-j))*B(F[8-j])/B(F[9]))));
 R=R.map((x,j)=>Math.min(x,([[[1],[1,0],[1,0,0],[1,0,0,0],[1,0,0,0,0],[1,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0,0],[1,0,0,0,0,0,0,0,0]],[[9],[9,0],[9,0,0],[9,0,0,0],[9,0,0,0,0],[9,0,0,0,0,0],[9,0,0,0,0,0,0],[9,0,0,0,0,0,0,0],[9,0,0,0,0,0,0,0,0]],[[72],[72,1],[72,2,0],[72,3,0,0],[72,4,0,0,0],[72,5,0,0,0,0],[72,6,0,0,0,0,0],[72,7,0,0,0,0,0,0],[72,8,0,0,0,0,0,0,0]],[[504],[504,14],[504,28,1],[504,41,2,0],[504,54,3,0,0],[504,68,4,0,0,0],[504,81,5,0,0,0,0],[504,94,6,0,0,0,0,0],[504,107,7,0,0,0,0,0,0]],[[3024],[3024,126],[3024,252,12],[3024,366,24,1],[3024,480,36,2,0],[3024,599,47,3,0,0],[3024,706,59,4,0,0,0],[3024,816,70,5,0,0,0,0],[3024,920,82,6,0,0,0,0,0]],[[15120],[15120,840],[15120,1680,90],[15120,2430,180,10],[15120,3180,270,20,1],[15120,3910,350,30,2,0],[15120,4580,440,40,3,0,0],[15120,5251,520,49,4,0,0,0],[15120,5874,610,59,5,0,0,0,0]],[[60480],[60480,4200],[60480,8400,480],[60480,12120,960,60],[60480,15840,1440,120,8],[60480,19140,1860,180,16,1],[60480,22440,2340,240,24,2,0],[60480,25380,2760,292,32,3,0,0],[60480,28320,3240,352,40,4,0,0,0]],[[181440],[181440,15120],[181440,30240,1800],[181440,43560,3600,240],[181440,56880,5400,480,36],[181440,68400,6960,720,72,6],[181440,79920,8760,960,108,12,1],[181440,89640,10320,1164,144,18,2,0],[181440,99360,12120,1404,180,24,3,0,0]],[[362880],[362880,35280],[362880,70560,4320],[362880,101520,8640,600],[362880,132480,12960,1200,96],[362880,159120,16680,1800,192,18],[362880,185760,21000,2400,288,36,4],[362880,208080,24720,2904,384,54,8,1],[362880,230400,29040,3504,480,72,12,2,0]],[[362880],[362880,40320],[362880,80640,5040],[362880,115920,10080,720],[362880,151200,15120,1440,120],[362880,181440,19440,2160,240,24],[362880,211680,24480,2880,360,48,6],[362880,236880,28800,3480,480,72,12,2],[362880,262080,33840,4200,600,96,18,4,1]]])[k][a-1][j]));
const tails=[[Array.from({length:lmax+1},(_,j)=>j),ts[0]],[rs[k][a],R]];
 const ans=[[...ret.values()],tails];shapeMemo.set(key,ans);return ans;
}

const desc=new Map;
function descriptors(k,a){
 let key=k+':'+a;if(desc.has(key))return desc.get(key);
 let [cols,tails]=shapes(k,a), A=Math.max(...cols.map(p=>p.length)),labels=Array.from({length:A},(_,i)=>i), lim=Array(A).fill(0);
 for(let p0 of cols){let p=[...Array(A-p0.length).fill(0),...p0],sum=0;for(let i=0;i<A;i++){sum+=p[i];lim[A-1-i]=Math.max(lim[A-1-i],sum);}}
 let ret=[[labels,lim],...tails];desc.set(key,ret);return ret;
}
// All arithmetic in exact integer subpoints; ceil each (nonnegative) slope before
// multiplying by an integer truncated piece length.
const HM=new Map;
let stats=[0,0];
function allHull(k,m,p,M,d){
 const key=[k,p,p?m:0,M,d].join(':');if(HM.has(key))return HM.get(key);
 let n=N[k],stop=d<9?B(W[k]*(9-d))*D-B(p)*D/B(cap(-1,1<<m,d)):0n;
 if(stop<0n)stop=0n;
 if(d>=8){let h=[[0,0n],[1,stop]];if(n>1)h.push([n,stop]);HM.set(key,h);return h;}
 // all action graph upper vertices; keep largest ordinate at each abscissa.
 const points=new Map([[0,0n],[1,stop],[n,stop]]);
 for(let a=1;a<=9;a++){
   let c=1+(M>>a&1);if(d+c>8)continue;
   const C=allHull(k,m,p,M|1<<a,d+c);
   let segments=[];for(let i=1;i<C.length;i++){let [u,x]=C[i-1],[v,y]=C[i];if(y<=x)break;let l=B(v-u);segments.push([v-u,(y-x+l-1n)/l]);}
   for(let [labs,lim0] of descriptors(k,a)){
     let lim=lim0.slice(),x=0,v=0n;
     for(let [width,slope] of segments){let count=0;for(let r of labs){let d=Math.min(width,...lim.slice(0,r+1));count+=d;for(let j=0;j<=r;j++)lim[j]-=d;}
       count=Math.min(count,n-x);if(!count)continue;x+=count;v+=B(count)*slope;if(v>(points.get(x)??-1n))points.set(x,v);if(x===n)break;
     }if(v>(points.get(n)??-1n))points.set(n,v);
   }
 }
 const h=[];for(let [x,v] of [...points.entries()].sort((a,b)=>a[0]-b[0])){
  while(h.length>=2){let [u,y]=h.at(-2),[w,z]=h.at(-1);if((z-y)*B(x-w)>(v-z)*B(w-u))break;h.pop();}h.push([x,v]);
 }
 stats[0]++;stats[1]=Math.max(stats[1],h.length);
 HM.set(key,h);return h;
}
function valueRec(k,m,p,n){
 if(!n)return 0n;const h=allHull(k,m,p,1<<m,0);
 for(let i=1;i<h.length;i++){let [u,v]=h[i-1],[w,z]=h[i];if(n<=w){let q=B(w-u);return v+((z-v)*B(n-u)+q-1n)/q;}}
 throw Error('bad census');
}
function makeEngine(sky) {
 const F=[1];for(let i=1;i<=10;i++)F.push(F.at(-1)*i);
 const N=F.slice(0,10).map((_,k)=>F[9]/F[9-k]),W=F.slice(0,10).reverse(),SCALE=1000000n;
 function* partitions(n,min=1){if(!n){yield [];return;}for(let j=min;j<=n;j++)for(let tail of partitions(n-j,j))yield [j,...tail];}
 function runs(b,a){const z=[];let l=0;for(let i=0;i<a-1;i++){if(b>>i&1)l++;else if(l){z.push(l);l=0;}}if(l)z.push(l);return z.sort((a,b)=>a-b);}
 const upper=Array(10).fill(0);
 for(let a=1;a<10;a++){const r=new Set;for(let b=0;b<1<<(a-1);b++)r.add(runs(b,a).join());let g=a===1?2:Math.max(...Array.from({length:a-1},(_,i)=>(i+2)*(a-i)));upper[a]=Math.max(a+1,g,r.size);}
 const CM=new Map;
 function kraft(mask,b){const key=mask*16+b;if(CM.has(key))return CM.get(key);let v=1;
  for(let a=1;a<10;a++){let bit=1<<(a-1),c=(mask&bit)?2:1;if(c<=b)v=Math.max(v,upper[a]*kraft(mask|bit,b-c));}CM.set(key,v);return v;}
 function ceil(a,b){return a<=0n?a/b:(a+b-1n)/b;}
 const as=BigInt,hulls=new Map;
 let hullCount=0;
 function chain(k,m,price,mask,d,only=0) {
  const key=[k,price?m:0,price,mask,d,only].join('/');if(hulls.has(key))return hulls.get(key);
  const n=N[k],penalty=as(price)*SCALE/as(kraft(1<<(m-1),d)),P=new Map([[0,0n]]);
  const fix=(x,y)=>{if(!P.has(x)||P.get(x)<y)P.set(x,y);};
  const stop=x=>{let v=as(W[k]*(10-d-x))*SCALE-penalty;if(d<=1){if(k<=1)v-=TAX*as(W[k]);if(k>=2&&k<=5)v+=REFUND*as(W[k]*(x-1));}return v<0n?0n:v;};
  fix(1,stop(1));fix(n,stop(n));
  if(d<8)for(let a=1;a<=9;a++){if(only&&a!==only)continue;
   const bit=1<<(a-1),dd=d+((mask&bit)?2:1);if(dd>8)continue;
   const C=chain(k,m,price,mask|bit,dd);
   for(const H of sky[k][a-1]){
    let used=0,v=0n;
    for(let i=1;i<C.length;i++){
     let cur=0;for(let bin of H)cur+=bin<C[i][0]?bin:C[i][0];
     let z=ceil(C[i][1]-C[i-1][1],as(C[i][0]-C[i-1][0]));
     v+=z*as(cur-used);if(cur!==used)fix(cur,v);used=cur;if(used===n)break;
    }
    if(used!==n)throw Error('mass');
   }
  }
  const C=[];
  for(const p of [...P.entries()].sort((a,b)=>a[0]-b[0])){
   while(C.length>=2){const [x,v]=C.at(-2),[y,w]=C.at(-1);if((w-v)*as(p[0]-y)>(p[1]-w)*as(y-x))break;C.pop();}
   C.push(p);
  }
  hulls.set(key,C);hullCount++;return C;
 }
 function value(k,m,price,n,only=0){if(!n)return 0n;const c=chain(k,m,price,1<<(m-1),0,only);
  for(let i=1;i<c.length;i++) if(n<=c[i][0])return c[i-1][1]+ceil((c[i][1]-c[i-1][1])*as(n-c[i-1][0]),as(c[i][0]-c[i-1][0]));
  throw Error('bounds');
 }
 function table(mult,e,k,m){
  let j=0,A=Array.from({length:k+1},()=>Array(m+1).fill(0));A[0][0]=1;
  for(const x of mult){if(x===e&&j===0){j++;continue;}for(let i=k;i>=1;i--)for(let y=m;y>=x;y--)A[i][y]+=A[i-1][y-x];}
  return A[k].map(x=>x*F[k]);
 }
 function assignment(M) {
  let n=M.length;const vals=Array(1<<n).fill(null);vals[0]=0n;const pc=[0];for(let i=1;i<1<<n;i++)pc[i]=pc[i>>1]+(i&1);
  for(let mask=1;mask<1<<n;mask++){let row=M[pc[mask]-1];for(let i=0;i<n;i++)if(mask>>i&1){const total=vals[mask^(1<<i)]+row[i];if(vals[mask]===null||vals[mask]<total)vals[mask]=total;}}
  return vals.at(-1);
 }
 function root(m,base,manifest=null,optional=null){
   let best=-1n,win=null,count=0;
   const listing=manifest??[...partitions(m)].map(p=>({p,groups:[{A:[],P:base}]}));
   for(const {p,groups} of listing){
     const x=p.concat(Array(10-p.length).fill(0)),ns=N.map((_,k)=>new Map([...new Set(x)].map(e=>[e,table(x,e,k,m)])));
     for(const {A,P} of groups){count++;let remain=x.slice(),other=[...N.keys()],adjusted=0n;
      const weight=(k,e)=>ns[k].get(e).reduce((sum,n,r)=>{if(!n)return sum;let y=value(k,m,P[r],n);if(optional)y=optional({k,m,p:P[r],n,r,e,prof:p,y});return sum+y;},0n);
      if(A.length){for(let j=0;j<A.length;j++){let i=remain.indexOf(A[j]);if(i<0)throw Error('manifest');remain.splice(i,1);const k=[2,8,9][j];other=other.filter(k0=>k0!==k);adjusted+=weight(k,A[j]);}}
      const v=adjusted+assignment(other.map(k=>remain.map(e=>weight(k,e))))+as(P.reduce((a,b)=>a+b,0))*SCALE;
      if(v>best){best=v;win={p,A,P};}
     }
   }
   return {raw:Number(best/SCALE),exact:String(best),win,count,hullCount};
 }
 return {root,partitions,N,W,F,kraft,value,table,chain};
}
function adjustment(E){const D=1000000n,w=5040n*D,hi=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,zero=a=>hi(a,0n);
return ({k,m,p,n,r,e,prof,y})=>{if(k!==2)return y;
let px=BigInt(p)*D, v=d=>zero(BigInt(9-d)*w-px/BigInt(E.kraft(1<<(m-1),d))),u=0n,h=0n;
for(let d=2;d<=8;d++){u=hi(u,v(d));if(d>=3)h=hi(h,v(d));}
let v1=v(1),y1=zero(7n*w-px/BigInt(E.kraft(1<<(m-1),1))+5040n*REFUND),stop=zero(BigInt(10-n)*w-px+5040n*REFUND*BigInt(n-1));
if(y1>2n*u)throw Error('d1 multi guard');
let s=BigInt(n<=4?n:3),cap=hi(stop,BigInt(n)*u+s*zero(v1-u));
if(v1<=u&&n>=25){let P=[...prof,...Array(10-prof.length).fill(0)];P.splice(P.indexOf(e),1);
let edges=[],deg=Array(9).fill(0);for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(P[i]+P[j]===r){edges.push([i,j]);deg[i]++;deg[j]++;}
if(edges.length*2!==n)throw Error('n');
let yes=edges.reduce((t,_,i)=>t+(i>>1),0)>9*Math.max(...deg);
if(yes&&n<=31)for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(edges.filter(e=>!e.includes(i)&&!e.includes(j)).length<3)yes=false;
let w2=zero(6n*w-px/BigInt(E.kraft(1<<(m-1),2)));
if(yes)cap=hi(stop,(BigInt(n)-1n)*u+hi(h,hi((y1+1n)/2n,(w2+1n)/2n)));
}
return min(y,cap);
};}const modeShapeMemo=new Map;
function modeShapes(k,a){
 let key=k+':'+a;if(modeShapeMemo.has(key))return modeShapeMemo.get(key);
 const n=N[k],ret=new Map;
 function push(A){let p=A.filter(x=>x>0).sort((a,b)=>a-b);ret.set(p.join(','),p);}
 for(let sum=0;sum<=a;sum++)for(let p0 of parts(sum,1,9)){
   let p=[...p0,...Array(9-p0.length).fill(0)],e=Array.from({length:k+1},()=>Array(a+1).fill(0));e[0][0]=1;
   for(let v of p)for(let i=k;i>=1;i--)for(let j=a;j>=v;j--)e[i][j]+=e[i-1][j-v];push(e[k].map(x=>x*F[k]));
 }
 const ycol=[...ret.values()];ret.clear();
 for(let cut=1;cut<=Math.max(1,a-1);cut++){
  let x=Math.min(k,cut),y=Math.max(0,Math.min(k,a)-cut),pairs=[];
  for(let u=0;u<=x;u++)for(let v=0;v<=y;v++)if(u+v)pairs.push([u,v]);
  function run(p){const e=Array.from({length:x+1},()=>Array(y+1).fill(0));e[0][0]=1;
    for(let [u,v] of p)for(let i=x;i>=0;i--)for(let j=y;j>=0;j--)e[i][j]+=(i?u*e[i-1][j]:0)+(j?v*e[i][j-1]:0);
    let z=[];for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){let H=0;for(let u=i;u<=x;u++)for(let v=j;v<=y;v++)H+=(-1)**(u+v-i-j)*ch(u,i)*ch(v,j)*e[u][v]*(F[9-u-v]/F[9-k]);z.push(H);}push(z);}
  function rec(u,v,i,p){run(p);if(p.length===9)return;for(let t=i;t<pairs.length;t++){let [h,l]=pairs[t];if(h<=u&&l<=v)rec(u-h,v-l,t,[...p,pairs[t]]);}}rec(x,y,0,[]);
 }
 const lmax=Math.min(k,a), ts=[Array.from({length:lmax+1},(_,j)=>Math.min(n,Number(B(n*ch(a,j)*ch(k,j))*B(F[9-j])/B(F[9]))))];
 let R=[n];for(let j=1;j<a;j++)R.push(Math.min(n,Number(B(n*(a-j)*Math.max(0,k-j))*B(F[8-j])/B(F[9]))));
 R=R.map((x,j)=>Math.min(x,([[[1],[1,0],[1,0,0],[1,0,0,0],[1,0,0,0,0],[1,0,0,0,0,0],[1,0,0,0,0,0,0],[1,0,0,0,0,0,0,0],[1,0,0,0,0,0,0,0,0]],[[9],[9,0],[9,0,0],[9,0,0,0],[9,0,0,0,0],[9,0,0,0,0,0],[9,0,0,0,0,0,0],[9,0,0,0,0,0,0,0],[9,0,0,0,0,0,0,0,0]],[[72],[72,1],[72,2,0],[72,3,0,0],[72,4,0,0,0],[72,5,0,0,0,0],[72,6,0,0,0,0,0],[72,7,0,0,0,0,0,0],[72,8,0,0,0,0,0,0,0]],[[504],[504,14],[504,28,1],[504,41,2,0],[504,54,3,0,0],[504,68,4,0,0,0],[504,81,5,0,0,0,0],[504,94,6,0,0,0,0,0],[504,107,7,0,0,0,0,0,0]],[[3024],[3024,126],[3024,252,12],[3024,366,24,1],[3024,480,36,2,0],[3024,599,47,3,0,0],[3024,706,59,4,0,0,0],[3024,816,70,5,0,0,0,0],[3024,920,82,6,0,0,0,0,0]],[[15120],[15120,840],[15120,1680,90],[15120,2430,180,10],[15120,3180,270,20,1],[15120,3910,350,30,2,0],[15120,4580,440,40,3,0,0],[15120,5251,520,49,4,0,0,0],[15120,5874,610,59,5,0,0,0,0]],[[60480],[60480,4200],[60480,8400,480],[60480,12120,960,60],[60480,15840,1440,120,8],[60480,19140,1860,180,16,1],[60480,22440,2340,240,24,2,0],[60480,25380,2760,292,32,3,0,0],[60480,28320,3240,352,40,4,0,0,0]],[[181440],[181440,15120],[181440,30240,1800],[181440,43560,3600,240],[181440,56880,5400,480,36],[181440,68400,6960,720,72,6],[181440,79920,8760,960,108,12,1],[181440,89640,10320,1164,144,18,2,0],[181440,99360,12120,1404,180,24,3,0,0]],[[362880],[362880,35280],[362880,70560,4320],[362880,101520,8640,600],[362880,132480,12960,1200,96],[362880,159120,16680,1800,192,18],[362880,185760,21000,2400,288,36,4],[362880,208080,24720,2904,384,54,8,1],[362880,230400,29040,3504,480,72,12,2,0]],[[362880],[362880,40320],[362880,80640,5040],[362880,115920,10080,720],[362880,151200,15120,1440,120],[362880,181440,19440,2160,240,24],[362880,211680,24480,2880,360,48,6],[362880,236880,28800,3480,480,72,12,2],[362880,262080,33840,4200,600,96,18,4,1]]])[k][a-1][j]));
const tails=[[Array.from({length:lmax+1},(_,j)=>j),ts[0]],[rs[k][a],R]];
 const ans=[ycol,[...ret.values()]];modeShapeMemo.set(key,ans);return ans;
}

const contractMemo=new Map,profileMemo=new Map;
function contracts(E,k,m,p,n,a,mode){
 const key=[k,m,p,n,a,mode].join();if(contractMemo.has(key))return contractMemo.get(key);
 const mask=1<<(m-1),d=1+(m===a),C=E.chain(k,m,p,mask|1<<(a-1),d);
 const stop=BigInt((10-n)*E.W[k]-p)*1000000n;let acc=0n;
 const fkey=[k,a,mode,...C.map(([x])=>x)].join();
 let prof=profileMemo.get(fkey);
 if(!prof){
 if(mode<2){prof=modeShapes(k,a)[mode].map(h=>C.slice(1).map(([x])=>h.reduce((z,c)=>z+Math.min(c,x),0)));}
 else {const [lab,lim]=descriptors(k,a)[mode-1];prof=[C.slice(1).map(([x])=>{let cap=x*lab.length,s=0;for(let j=0;j<lim.length;j++){cap=Math.min(cap,s*x+lim[j]);if(lab.includes(j))s++;}return cap;})];}
 profileMemo.set(fkey,prof);}
 let slope=[];for(let i=1;i<C.length;i++){const [x,y]=C[i],[u,v]=C[i-1];if(y<=v)break;const l=BigInt(x-u);slope.push((y-v+l-1n)/l);}
 for(let h of prof){let v=0n,used=0;for(let i=0;i<slope.length;i++){let c=Math.min(n,h[i]);if(c>used){v+=BigInt(c-used)*slope[i];used=c;}if(c===n)break;}if(v>acc)acc=v;}
 contractMemo.set(key,acc);return acc;
}
const E=makeEngine(sky),opt=adjustment(E),S=1000000; 
function proof(m,p,A,P,optional){
 const x=p.concat(Array(10-p.length).fill(0)), types=[...new Set(x)], fixed=A.length?{2:A[0],8:A[1],9:A[2]}:{};
 const tab=Array.from({length:10},(_,k)=>new Map(types.filter(e=>fixed[k]===undefined||fixed[k]===e).map(e=>{
  let C=E.table(x,e,k,m),H=C.map((n,r)=>{
   if(!n)return null;
   let y=E.value(k,m,P[r],n), h=optional?optional({k,m,p:P[r],n,r,e,prof:p,y}):y;
   let q=Array.from({length:36},(_,i)=>Number(contracts(E,k,m,P[r],n,1+(i>>2),i%4)));
   return {w:E.W[k],mass:n*E.W[k],h:Number(h),stop:Math.min(Number(h),Math.max(0,((10-n)*E.W[k]-P[r])*S)),V:q.map(v=>Math.min(v,Number(h)))};
  });
  return [e,H];
 })));
 const remain=new Map(types.map(e=>[e,x.filter(y=>y===e).length]));
 const restore=P.reduce((a,b)=>a+b,0)*S, rows=Array(m+1).fill(0);
 let count=0,max=-1,win=null,old=-1,mixed=-1,example=null;
 function rec(k,v){
  if(k===10){count++;let raw=restore,local=restore,z=restore,mix=restore,ex=[],zActs=[],zStop=0,zLH=0,rowsA=[];
   for(let r=0;r<=m;r++){
    let h=0,ws=0,mass=0,mid=0,alive=[],Q=Array(36).fill(0),T=Array(36).fill(0);
    for(let k=0;k<10;k++){let a=rows[k][r];if(!a)continue;h+=a.h;ws=Math.max(ws,a.w);mass+=a.mass;alive.push(k);if(k>=2&&k<=5)mid+=a.mass;
     for(let j=0;j<36;j++){Q[j]+=a.V[j];T[j]+=Math.max(a.V[j],a.stop);}
    }
    let stop=0;for(let k of alive){let w=E.W[k];stop=Math.max(stop,(10*w-mass-P[r])*S-(k<=1?Number(TAX)*w:0)+Number(REFUND)*(mid-(k>=2&&k<=5?w:0)));}
    let optStop=-P[r]*S;for(let k0 of alive){let w0=E.W[k0];optStop=Math.max(optStop,(10*w0-mass-P[r])*S-(k0<=1?Number(TAX)*w0:0)+Number(REFUND)*(mid-(k0>=2&&k0<=5?w0:0)));}
let xh=optStop,K=alive.at(-1),price=P[r]*S;
if(K!==undefined)for(let j=0;j<36;j++){let a=1+(j>>2);xh=Math.max(xh,Math.min(h,Q[j])-price+weightLines(a,j%4,K,m,price));}

let n1=v.reduce((s,x,k)=>s+(x===r&&k!==1),0),bonus=0;
let optRaw=-price;
for(let k0 of alive)optRaw=Math.max(optRaw,(10*E.W[k0]-mass)*S-price);
let lh=optRaw,rowA=[];
if(K!==undefined)for(let j=0;j<36;j++){let a=1+(j>>2),mode=j%4;
 let l=mode===0?Array.from({length:5},(_,z)=>z).filter(z=>z*(z-1)/2<=a).at(-1):mode===3?1:2;
 let c=r===0?362880+40320*Math.min(n1,l-1):40320*Math.min(n1,l);
 if(a===m)c=0;
 let zval=Math.min(h,Q[j])-price+weightLines(a,mode,K,m,price)+Number(TAX)*c;if(r===0)zActs.push(zval);rowA.push(zval);lh=Math.max(lh,zval);
}
if(r===0){zStop=optRaw;zLH=lh;}rowsA[r]={rowA,lh,optRaw,K};local+=lh;
raw+=Math.min(h,xh);
z+=h;let u=Math.min(h,Math.max(...T));mix+=u;ex.push([r,ws,mass,stop,Math.max(...Q),u]);
   }
   let credit=Array(m+1).fill(0);for(let d=0;d<10;d++)if(d!==1)credit[v[d]]++;
const gamma=UNIFORM?685440:Math.min(685440,362880+40320*credit.reduce((s,n,i)=>s+Math.min(n,i===0?3:4),0));
let lift=Number(TAX)*gamma;
if(PRECISE&&raw+lift>=21567600000000){
 let zmask=v.reduce((z,a,i)=>z|(a===0?1<<i:0),0),q=m*1024+zmask;
 if(!ZERO_K.has(q))ZERO_K.set(q,zeroGamma(m,zmask));let zr=ZERO_K.get(q);
 let cap=Math.min(11*gamma,zr.max+443520*credit.slice(1).reduce((s,n)=>s+Math.min(n,4),0));
 let l2=Number(TAX/11n)*cap;gateRows.push({m,p,A,v:v.slice(),gamma,zmask,raw,coarse:raw+lift,exact:raw+l2,cap});
 lift=l2;
}

let certified=Infinity;if(Math.min(local,raw+lift)>=21510000000000&&zLH){D0stats.n++;certified=Infinity;}

const GOAL=GATE-1;
if(Math.min(local,raw+lift,certified)>GOAL){
 STAT.oldAdmit++;
 const ord=rowsA.map((v,r)=>[r,v.lh-v.optRaw]).sort((a,b)=>b[1]-a[1]);
 for(let [r] of ord){
  if(Math.min(local,raw+lift,certified)<=GOAL)break;
  let V=rowsA[r];if(!V.rowA.length)continue;
  const HIS=Array.from({length:10},(_,k)=>rows[k][r]?rows[k][r].mass/E.W[k]:0),price=P[r]*S,rest=local-V.lh;
  let mx=V.optRaw;
  for(let j of V.rowA.map((_,j)=>j).sort((i,j)=>V.rowA[j]-V.rowA[i])){
   const old=V.rowA[j];if(old<=mx){STAT.skipped++;continue;}STAT.native++;
   let val=Math.min(old,S*CUT(HIS,1+(j>>2),j%4)-price);
   V.rowA[j]=val;mx=Math.max(mx,val);
  }
  if(mx>V.lh)throw Error("raw upper increased");
  V.lh=mx;local=rest+mx;
 }
}
if(Math.min(local,raw+lift,certified)>GOAL){
 let before=Math.min(local,raw+lift,certified),details=[];
 for(let r=1;r<=m;r++){
  let {rowA,lh,optRaw,K}=rowsA[r],rest=local-lh,mx=optRaw;
  for(let j=0;j<rowA.length;j++){
    let v0=rowA[j],a=1+(j>>2);
    if(rest+v0>GOAL){
       let original=v0; const HS=Array.from({length:10},(_,k)=>rows[k][r]?rows[k][r].mass/E.W[k]:0);STAT.finalNative++;v0=Math.min(v0,S*CUT(HS,a,j%4)-P[r]*S);
       if(rest+v0>GOAL&&j%4===1&&K){let cut=3,one=[],base=0;
        for(let k=0;k<10;k++){let x=rows[k][r];if(!x)continue;if(k>cut)base+=x.V[j];else one[k]=x.V[j];}
        if(one.some(x=>x>0)){let ans=projectedG(v,r,a,m,P,{cut,K,one,base});v0=Math.min(v0,ans.score);}
let V=rows.map(k=>k[r]?.V[j]);
if(rest+v0>GOAL||r===1&&a===5){
 const out=flowG(v,r,a,m,P,V,K,3,true,true,true);const no=flowG(v,r,a,m,P,V,K,3,true,false,false);
 details.push(['F',r,a,no.score,out.score,out.q,out.cut,out.n]);
 v0=Math.min(v0,out.score);
}
       }
       details.push([r,a,j%4,original,v0,rest+v0]);
    }
    mx=Math.max(mx,v0);
  }
  local=rest+mx;if(local<=GOAL)break;
 }
 D0stats.positive??=[];D0stats.positive.push({v:v.slice(),before,after:Math.min(local,raw+lift,certified),details});
}
raw=Math.min(local,raw+lift,certified);
if(!Number.isSafeInteger(raw)||!Number.isSafeInteger(z))throw Error('safe int');
   if(raw>=21499000000000){D0stats.near??=[];D0stats.near.push({v:v.slice(),p,A,P,raw});}if(raw>max){max=raw;win=v.slice();example={gamma,ex};}old=Math.max(old,z);mixed=Math.max(mixed,mix);return;
  }
  for(let [e,a]of tab[k]){let c=remain.get(e);if(!c)continue;remain.set(e,c-1);rows[k]=a;v.push(e);rec(k+1,v);v.pop();remain.set(e,c);}
 }
 rec(0,[]);return {p,A,P,count,max,old,mixed,win,example};
}

const P6=[375000,100000,100000,100000,100000,115000,100000];
let all6=[].map(p=>proof(6,p,[],P6)).sort((a,b)=>b.max-a.max);
let OUT=[{m:6,c:all6.length,n:all6.reduce((s,x)=>s+x.count,0),rank:all6.slice(0,2)}];
for(let m of [8]){
 let res=[];
 for(let {p,groups} of manifest[m])for(let {A,P} of groups){
  if(m===8&&p.join()==='1,1,1,2,3'&&A.join()==='2,0,0')P=[375000,30000,60000,60000,30000,100000,60000,60000,30000];
 let r0=m-A[1];
  function cap(t){
   let y=opt(t);
   if(m===8){
    if(p.length-+(A[1]>0)===5&&P[r0]===100000&&t.k===8&&t.r===r0&&t.n===161280&&CAP<y)return CAP;
    const r7=8-t.e;
    if(p.length-+(t.e>0)===5&&P[r7]===100000&&t.k===7&&t.r===r7&&t.n===30240&&CAP7<y)return CAP7;
    if(p.length-+(t.e>0)===4&&P[r7]===100000&&t.k===7&&t.r===r7&&t.n===50400&&CAP43<y)return CAP43;
   }
   return y;
  }
  if(SCOPE(p,A)){let row=proof(m,p,A,P,cap);res.push(row);await RECORD(row,STAT);}
 }
 OUT.push({m,c:res.length,n:res.reduce((s,x)=>s+x.count,0),rank:res.sort((a,b)=>b.max-a.max).slice(0,4)});
}

return {OUT,gateRows,zero:[...ZERO_K],stats:D0stats};