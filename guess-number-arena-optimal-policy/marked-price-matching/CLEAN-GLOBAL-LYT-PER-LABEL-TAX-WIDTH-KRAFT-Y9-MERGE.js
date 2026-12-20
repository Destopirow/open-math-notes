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

const {A,V}=JSON.parse(require("node:fs").readFileSync(0,"utf8"));const O=[],Z=new Map,k=x=>x.pre.join(),M0=new Map(V["0"].map(x=>[k(x),x])),M1=new Map(V["726000"].map(x=>[k(x),x]));
let nPos=0;
for(let x of A){const w=x.pre,p=x.P.reduce((s,n)=>s+n,0)*1000000, a=M0.get(k(x)),b=M1.get(k(x)),zmask=w.reduce((z,v,i)=>z|(v===0?1<<i:0),0);
if(!Z.has(zmask))Z.set(zmask,zeroGamma(9,zmask).max);let M=Array(10).fill(0);M[0]=Z.get(zmask);
for(let r=1;r<=9;r++)M[r]=443520*Math.min(4,w.filter((n,d)=>n===r&&d!==1).length);
let v=p+M.reduce((s,m,r)=>s+Math.min(+a.LOCAL[r],+b.LOCAL[r]+66000*m),0);
let row=[];
if(v>=21641405000000){++nPos;for(let r=1;r<=9;r++)if(M[r]>443520){let x=pos(w,r);M[r]=x.cap;row.push(x);}
v=p+M.reduce((s,m,r)=>s+Math.min(+a.LOCAL[r],+b.LOCAL[r]+66000*m),0);}
O.push({w,cap:v,pre:x.u,M,row});}
O.sort((a,b)=>b.cap-a.cap);if(O[0].cap!==21640619497412||nPos!==10||O.some(x=>x.cap>=21641405000000))throw Error('final');console.log({n:A.length,nPos,top:O.slice(0,8),escaped:0});
