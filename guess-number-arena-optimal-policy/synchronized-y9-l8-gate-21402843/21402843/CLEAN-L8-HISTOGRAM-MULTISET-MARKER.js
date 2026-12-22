function setupRaw(src){
const from="u===9),M=(1<<9)",to="u===8),M=(1<<8)";if(src.split(from).length!==2)throw Error("mask patch");
let {T,F}=new Function(src.replace(from,to).replace("module.exports=CUT;","return {T,F};"))();
let slots=T.map((_,i)=>i).filter(i=>!T.some((X,j)=>{if(i===j||X.b!==T[i].b)return false;let strict=false;for(let k=0;k<10;k++)for(let a of ["A","B","L"])for(let x=0;x<X[a][k].length;x++){let d=X[a][k][x]-T[i][a][k][x];if(d<0)return false;if(d>0)strict=true;}return strict||j<i;}));
let memo=new Map;function U(h){let key=h.join(),z=memo.get(key);if(z!==undefined)return z;let n=h.reduce((a,b)=>a+b);if(!n)return 0;
let W=h.reduce((a,x,i)=>a+x*F[9-i],0),best=Math.max(0,10*F[9-h.findIndex(x=>x)]-W);
for(let si of slots){let {A,B,L,b}=T[si],v=0,z0=0,N=0;for(let k=0;k<=7;k++){N+=h[k];let diff=F[9-k]-F[8-k],a=Infinity,t=Infinity;
for(let x=0;x<A[k].length;x++){a=Math.min(a,x*N+A[k][x]);t=Math.min(t,x*(N-(N===n?1:0))+B[k][x]);}v+=diff*a;z0+=diff*t;}
let ue=Infinity,ve=Infinity;for(let x=0;x<A[7].length;x++){ve=Math.min(ve,x*n+A[9][x]);ue=Math.min(ue,x*(n-1)+B[9][x]);}
let z1=0,v1=0;for(let t=0;t<=b;t++){let z=0,j=0;for(let k=0;k<=9;k++){let a=Math.min(h[k],Math.max(0,Math.min(n,L[k][t])-z)),c=Math.min(h[k],Math.max(0,Math.min(n-1,L[k][t])-j));z+=a;j+=c;v1+=a*F[9-k];if(t)z1+=c*F[9-k];}}
best=Math.max(best,Math.min(z0+ue,z1),Math.min(v+ve,v1)-W);}
memo.set(key,best);return best;}return {U,slots,memo};}
function buildL8(src,Gstored){let marker="console.log(JSON.stringify({tax:String(TAX),GAIN:GAIN.map(String),result:allNewL(8)}));";
let a=src.slice(0,src.indexOf("const TAX=660000n,GAIN=[]"))+"const TAX=660000n;return {histL,canon,enumerateLiterals,Lprice,valueRec,TAX};",K=new Function(a)();
if(!Gstored){if(src.split(marker).length!==2)throw Error("gain");Gstored=new Function(src.replace(marker,"return GAIN.map(String);"))();}
const {histL,canon,enumerateLiterals,Lprice,valueRec,TAX}=K,R=Lprice[8].reduce((a,b)=>a+BigInt(b)*1000000n,0n)+TAX*645120n-(4n*TAX/11n)*30240n,G=[0,5765760,6209280,6226560,6053760,6168960,6320640,6257280,5765760],corr=G.map((x,r)=>r?R-BigInt(Gstored[r])-60000n*BigInt(6975360-x):0n);
let IDs=new Map,H=[null],D=new Map;
function id(h){let a=h.map(row=>Array.from({length:9},(_,i)=>row[i]||0)),key=JSON.stringify(a);if(!IDs.has(key)){IDs.set(key,H.length);H.push(a);}return IDs.get(key);}
enumerateLiterals(8,(q,r)=>{let a=[...q].map(Number),I=[...Array(10-r).fill(id(histL(q))),...Array.from({length:r},(_,i)=>id(histL(canon(a.filter(x=>x!==i)))))].sort((x,y)=>x-y),k=I.join(),v=D.get(k);if(v){if(v.r!==r)throw Error("rank distinction");v.n++;}else D.set(k,{q,r,I,n:1});});
let V=[null,...H.slice(1).map(Q=>Q.map((row,k)=>row.reduce((s,n,j)=>s+valueRec(k,8,Lprice[8][j],n),0n)))];
return {D:[...D.values()],H,V,corr,roleFor(q){let a=[...q].map(Number),r=1+Math.max(...a);return [id(histL(q)),...Array.from({length:r},(_,i)=>id(histL(canon(a.filter(x=>x!==i)))))];}};
}
function runExact(base,cut,Gstored,marker=0n,onGroup){
let {D,H,V,corr,roleFor}=buildL8(base,Gstored),{U,slots,memo}=setupRaw(cut);
const fact=[1];for(let i=1;i<=10;i++)fact[i]=fact[i-1]*i;let rank=Array.from({length:9},()=>({patterns:0,profiles:0,seen:0,rawActive:0,promotions:0}));
let best=marker,win;
function accept(q,r,A,v){let u=0;for(let j=0;j<9;j++){let a=A.map((v,i)=>H[v][i][j]);if(a.some(Boolean))u+=U(a);}let z=BigInt(u)*1000000n;if(z>v)z=v; if(z>best){best=z;win={q,r,A:A.slice(),v:String(v),u};rank[r].promotions++;}}
if(!marker)for(let [q,p] of [["01234105",[1,3,6,4,5,0,0,2,0,0]],["01203020",null]]){let I=roleFor(q),A=p?p.map(j=>I[j]):[37,37,6,37,17,37,14,37,6,37];let r=I.length-1;if(A.some(x=>!H[x]))continue;let have=A.slice().sort((a,b)=>a-b),want=[...I.slice(1),...Array(10-r).fill(I[0])].sort((a,b)=>a-b);if(have.join()!==want.join())continue;accept(q,r,A,A.reduce((s,v,i)=>s+V[v][i],corr[r]));}
function prep(g){let {I,r}=g,M=new Map();function upper(k,S){if(k===10)return 0n;let z=M.get(S);if(z!==undefined)return z;let t=-1n,prev=0;for(let i=0;i<10;i++)if(!(S>>i&1)&&I[i]!==prev){prev=I[i];let u=V[I[i]][k]+upper(k+1,S|1<<i);if(u>t)t=u;}M.set(S,t);return t;}let bound=upper(0,0)+corr[r];let num=fact[10];for(let i=0,j=0;i<10;i=j){j=i+1;while(j<10&&I[i]===I[j])j++;num/=fact[j-i];}return {g,upper,bound,num};}
let Q=D.map(prep).sort((x,y)=>x.bound>y.bound?-1:x.bound<y.bound?1:0),audits=[];
for(let {g,upper,bound,num} of Q){let {q,r,I,n}=g;rank[r].patterns+=n;rank[r].profiles++;rank[r].seen+=num;let t=0;
if(bound>best){function go(k,S,A,v){if(v+upper(k,S)<=best)return;if(k===10){t++;rank[r].rawActive++;accept(q,r,A,v);return;}let p=[];let prev=0;for(let j=0;j<10;j++)if(!(S>>j&1)&&I[j]!==prev){prev=I[j];p.push(j);}p.sort((x,y)=>{let a=V[I[x]][k]+upper(k+1,S|1<<x),b=V[I[y]][k]+upper(k+1,S|1<<y);return a>b?-1:a<b?1:0;});for(let j of p){A[k]=I[j];go(k+1,S|1<<j,A,v+V[I[j]][k]);}}
go(0,0,[],corr[r]);}audits.push([q,r,n,num,String(bound),t]);if(onGroup&&t)onGroup({q,r,t,best:String(best),cells:memo.size,groups:audits.length});}
if(win){let I=roleFor(win.q),ref=[...win.q].map(Number),avail=win.A.map((x,i)=>[x,i]),named=[];
for(let j=1;j<I.length;j++){let k=avail.findIndex(x=>x[0]===I[j]);if(k<0)throw Error("name witness");named.push(avail[k][1]);avail.splice(k,1);}win.named=ref.map(j=>named[j]).join("");}
return {best:String(best),win,slots,rank,memo:memo.size,profiles:D.length,columns:H.length-1,audits};}
