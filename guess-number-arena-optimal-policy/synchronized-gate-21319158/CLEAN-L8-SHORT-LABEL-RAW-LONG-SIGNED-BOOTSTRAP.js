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
memo.set(key,best);return best;}return {U,slots,memo,T,F};}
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


const Z=()=>Array(11).fill(0), C=n=>{let x=Z();x[10]=n;return x}, E=j=>{let x=Z();x[j]=1;return x}, plus=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,c)=>a.map(x=>x*c),sub=(a,b)=>plus(a,mul(b,-1)),sum=a=>a.reduce(plus,Z()),val=(a,h)=>a.reduce((z,x,i)=>z+x*(i===10?1:h[i]),0);
const S=1e6,K=21383860000000;
function planes(h,last,T,F,slots){
const mn=(A)=>A.reduce((a,b)=>val(a,h)<=val(b,h)?a:b),n=sum(Array.from({length:10},(_,i)=>E(i))),W=sum(Array.from({length:10},(_,i)=>mul(E(i),F[9-i]))),ans=[Z(),sub(C(10*F[9-h.findIndex(x=>x)]),W)];if(last<0)return [Z()];
for(let si of slots){
 let {A,B,L,b}=T[si],H=Z(),Vs=Z(),Zs=Z();
 for(let k=0;k<10;k++){H=plus(H,E(k));if(k===8)continue;let diff=k===9?1:F[9-k]-F[8-k],a=mn(A[k].map((c,x)=>plus(C(c),mul(H,x)))),t=mn(B[k].map((c,x)=>plus(C(c),mul(sub(H,C(k>=last?1:0)),x))));Vs=plus(Vs,mul(a,diff));Zs=plus(Zs,mul(t,diff));}
 let Vt=Z(),Zt=Z();
 for(let t=0;t<=b;t++){let a=Z(),z=Z();for(let k=0;k<10;k++){
 const d=k===9?1:F[9-k]-F[8-k];a=mn([plus(a,E(k)),n,C(L[k][t])]);z=mn([plus(z,E(k)),sub(n,C(1)),C(L[k][t])]);Vt=plus(Vt,mul(a,d));if(t)Zt=plus(Zt,mul(z,d));
 }}
 ans.push(mn([Zs,Zt]),sub(mn([Vs,Vt]),W));
}
return ans;
}
function tiny({H,D,V,corr},T,F,slots,U,q,len=5,offset=0,threshold=K){
 let group=D.find(g=>g.q===q),{I,r}=group,n=10,goal=threshold,dp=new Map();
 const upper=(mask)=>{if(mask===1023)return 0;let z=dp.get(mask);if(z!==undefined)return z;let i=mask.toString(2).replaceAll("0","").length,m=-1;for(let j=0;j<n;j++)if(!(mask>>j&1))m=Math.max(m,Number(V[I[j]][i])+upper(mask|1<<j));dp.set(mask,m);return m;};
 let fixed=[],start=0;
 for(let k=0;k<10-len;k++){let options=[];for(let j=0;j<n;j++)if(!(start>>j&1))options.push(j);options.sort((a,b)=>Number(V[I[b]][k])-Number(V[I[a]][k])+upper(start|1<<b)-upper(start|1<<a));let j=options[k===0?offset:0];fixed.push(j);start|=1<<j;}
 let all=[],head=Number(corr[r])+fixed.reduce((z,j,k)=>z+Number(V[I[j]][k]),0),J=I.map((_,j)=>j).filter(j=>!(start>>j&1));
 function fill(path,remaining,w){if(!remaining.length){const perm=[...fixed,...path],h=Array.from({length:9},(_,j)=>perm.map((x,k)=>H[I[x]][k][j]));all.push({path,w,h});return;}
 for(let x of remaining)fill([...path,x],remaining.filter(j=>j!==x),w+Number(V[I[x]][10-len+path.length]));
 }fill([],J,head);
 const live=all.filter(x=>x.w>=goal),opt=all.reduce((x,y)=>x.w>=y.w?x:y);
 if(!live.length)return {q,fixed,peak:opt.w,n:all.length,admitted:0};
 const M=J.map((_,i)=>J.map(j=>Number(V[I[j]][10-len+i]))),pi=opt.path.map(j=>J.indexOf(j)),vpot=J.map(()=>0);
 for(let k=0;k<len;k++)for(let i=0;i<len;i++)for(let j=0;j<len;j++)vpot[j]=Math.max(vpot[j],vpot[pi[i]]+M[i][j]-M[i][pi[i]]);
 let d=M.map((row,i)=>row.map((v,j)=>row[pi[i]]-vpot[pi[i]]+vpot[j]-v));
 if(Math.min(...d.flat())<0||all.some(x=>opt.w-x.w!==x.path.reduce((z,j,i)=>z+d[i][J.indexOf(j)],0)))throw Error("dual identity");
 let defects=0,unstable=0;
 let blockA=[],anchors=[];
 for(let j=0;j<9;j++){
  const getLast=x=>x.h[j].findLastIndex(x=>x>0),l=new Set(live.map(getLast));
  // A fixed last length is not required for a safe plane: use last=10 if it varies,
  // which drops the subtract-one slack in ALL prefix lines. Full length aggregate
  // still subtracts its mandatory one world, with nonempty h checked separately.
  if(l.has(-1)&&l.size>1){unstable++;blockA.push(null);continue;}
  const last=l.size===1?[...l][0]:10; if(last===10)unstable++;
  const a=planes(live[0].h[j],last,T,F,slots);blockA.push(a);
  const uniq=[...new Map(live.map(x=>[x.h[j].join(),x.h[j]])).values()];let center=uniq[0].map((_,k)=>uniq.reduce((z,h)=>z+h[k],0)/uniq.length);
  let hs=[center,...Array.from({length:10},(_,k)=>uniq.reduce((a,b)=>a[k]>b[k]?a:b)),...Array.from({length:10},(_,k)=>uniq.reduce((a,b)=>a[k]<b[k]?a:b))];
  anchors[j]=[...new Map(hs.map(h=>[h.join(),h])).values()].map(h=>planes(h,last,T,F,slots));
  for(let t of live){const x=t.h[j],y=Math.max(...a.map(p=>val(p,x)));if(y<U(x))defects++;}
 }
 let countStates=0, frontier=0;
 function maxPlane(P,gated=true){
  const a=P.reduce((z,[j,p])=>z+p[10]+fixed.reduce((s,x,k)=>s+p[k]*H[I[x]][k][j],0),0),
   W=J.map((_,i)=>J.map(c=>P.reduce((z,[j,p])=>z+p[10-len+i]*H[I[c]][10-len+i][j],0))),
   budget=gated?opt.w-goal:Infinity;
  let map=Array.from({length:1<<len},()=>new Map());map[0].set(0,0);
  for(let m=0;m<1<<len;m++){
   let k=m.toString(2).replaceAll("0","").length,best=-Infinity, p=[];
   for(let [v,z] of [...map[m]].sort((a,b)=>a[0]-b[0]))if(z>best){best=z;p.push([v,z]);}
   countStates++;frontier+=p.length;
   if(k===len)return a+best;
   for(let j=0;j<len;j++)if(!(m>>j&1))for(let [e,v] of p){let b=e+(gated?d[k][j]:0),x=v+W[k][j],t=map[m|1<<j];if(b<=budget&&x>(t.get(b)??-Infinity))t.set(b,x);}
  }
 }
 const caps=[],cert=[];
 for(let j=0;j<9;j++){const a=blockA[j];if(!a){let c=Math.max(...live.map(x=>U(x.h[j])));caps.push(c);cert.push({j,fallback:c});continue;}let b=a.map((p,i)=>{let x=maxPlane([[j,p]]),y=Math.max(...live.map(x=>val(p,x.h[j])));if(x!==y)throw Error("plane match");return [x,i]});b.sort((a,b)=>b[0]-a[0]);const ba=a.map((p,i)=>[p,...anchors[j].map(row=>row[i])]);
 let improved=g=>Math.max(...ba.map(list=>Math.min(...list.map(x=>maxPlane([[j,x]],g))))),exactLocal=Math.max(...live.map(x=>U(x.h[j])));
 let ci=improved(true),cu=improved(false);if(ci<exactLocal)throw Error("anchor upper");
 caps.push(ci);cert.push({j,cap:ci,first:b[0][0],i:b[0][1],ungated:cu,exactLocal,anchors:anchors[j].length,n0:live[0].h[j]});}
 const exact=Math.max(...live.map(a=>a.h.reduce((z,h)=>z+U(h),0)));
 return {q,n:all.length,quotient:new Set(all.map(x=>x.path.map(j=>I[j]).join())).size,threshold:goal,admitted:live.length,admittedQuotient:new Set(live.map(x=>x.path.map(j=>I[j]).join())).size,peak:opt.w,fixed:fixed.map(j=>[j,I[j]]),J:J.map(j=>[j,I[j]]),d,remaining:opt.w-goal,defects,unstable,exact,cap:caps.reduce((x,y)=>x+y,0),ungated:cert.reduce((x,y)=>x+(y.ungated??y.fallback),0),cert,countStates,frontier};
}
function exactLabel(z,raw,q,j,price,cap,goal=21383860000000, maxCuts=1500){
 const {I,r}=z.D.find(g=>g.q===q), {H,V,corr}=z,{F,T,slots}=raw,n=10,N=1<<n;
 const h=Array.from({length:n},(_,i)=>I.map(a=>H[a][i][j])), gate=Array.from({length:n},(_,i)=>I.map(a=>Number(V[a][i]))), need=goal-Number(corr[r]), rows=Array.from({length:N},(_,m)=>m.toString(2).replaceAll("0","").length);
 let visited=0, exactCalls=0, tests=0,planeBuilds=0,suffixBuilds=0,negativeHits=0;
 const details=[],opt=cap===null; let bestH=null; if(opt)cap=-Infinity;
 function stratum(t,first=-1){return h.map((a,k)=>a.map(v=>k===t||k===first?v>0:k>t?!(v>0):true));}
 function suffix(w,A){
  let s=new Float64Array(N);s.fill(-Infinity);s[N-1]=0;
  for(let m=N-2;m>=0;m--){let k=rows[m],best=-Infinity;for(let i=0;i<n;i++)if(!(m>>i&1)&&A[k][i]){let x=w[k][i]+s[m|1<<i];if(x>best)best=x;}s[m]=best;}
  return s;
 }
 function hist(A){return A.map((i,k)=>h[k][i]);}
 function powers(A){
  let gn=suffix(gate,A),planeCache=new Map(),negative=new Set();
  function find(cs){
   tests++;let key=cs.map(a=>a.key).sort().join(';');if(negative.has(key)){negativeHits++;return null;}
   let fa=Array(n),w=Array(cs.length).fill(0);
   function go(m,v){
    visited++;
    if(v+gn[m]<need||cs.some((a,i)=>a.c+w[i]+a.s[m]<=cap))return false;
    if(m===N-1)return true;
    let k=rows[m],last=-1;
    for(let i=0;i<n;i++)if(!(m>>i&1)&&A[k][i]&&I[i]!==last){last=I[i];fa[k]=i;
     for(let b=0;b<cs.length;b++)w[b]+=cs[b].w[k][i];let ok=go(m|1<<i,v+gate[k][i]);for(let b=0;b<cs.length;b++)w[b]-=cs[b].w[k][i];if(ok)return true;
    }return false;
   }
   const ok=go(0,0);if(!ok)negative.add(key);return ok?fa:null;
  }
  function plane(p){let key=p.join(),a=planeCache.get(key);if(a)return a;let w=h.map((a,k)=>a.map(v=>p[k]*v));suffixBuilds++;a={w,c:p[10],s:suffix(w,A),key};planeCache.set(key,a);return a;}
  function maxLin(a){
   let best=-Infinity,B=null,Apath=Array(n);
   function solve(m,v,w){visited++;if(v+gn[m]<need||w+a.s[m]<=best)return;
    if(m===N-1){best=w;B=Apath.slice();return;}let k=rows[m],Q=[],last=-1;
    for(let i=0;i<n;i++)if(!(m>>i&1)&&A[k][i]&&I[i]!==last){last=I[i];Q.push(i);}
    Q.sort((i,j)=>a.w[k][j]+a.s[m|1<<j]-a.w[k][i]-a.s[m|1<<i]);
    for(let i of Q){Apath[k]=i;solve(m|1<<i,v+gate[k][i],w+a.w[k][i]);}
   }
   solve(0,0,a.c);return {best,B};
  }
  return {find,plane,maxLin};
 }
 if(cap<0){const k=powers(h.map(a=>a.map(v=>v===0)));if(k.find([])){if(opt){cap=0;bestH=Array(n).fill(0);}else return {failed:"empty",value:0};}}
 for(let last=0;last<10;last++){
  let A=stratum(last),{find,plane,maxLin}=powers(A),a0=find([]);if(!a0)continue;
  let hx=hist(a0),pc=Array.from({length:n+1},(_,k)=>k===n?0:-(price[k]??0));
  // Direct stopping is a max over actual occupied lengths; no reference h is reused.
  for(let k=0;k<=last;k++){let fn=powers(stratum(last,k)),p=pc.map((x,i)=>i===n?10*F[9-k]:x-F[9-i]),pl=fn.plane(p);if(opt){let w=fn.maxLin(pl);if(w.best>cap){cap=w.best;bestH=hist(w.B);}}else {let a=fn.find([pl]);if(a)return {failed:"direct",last,k,value:val(p,hist(a)),calls:exactCalls,tests,visited};}}
  if(opt){let w=maxLin(plane(pc));if(w.best>cap){cap=w.best;bestH=hist(w.B);}}else if(find([plane(pc)]))return {failed:"zero",last,calls:exactCalls,tests,visited};
  const Pcache=new Map();function P(hi){let key=hi.join(),a=Pcache.get(key);if(a)return a;planeBuilds++;a=planes(hi,last,T,F,slots);Pcache.set(key,a);return a;}const init=P(hx);
  for(let s=2;s<init.length;s++){
   let cs=[],wits=[],witness=a0,plane0=init[s],counts=0;
   while(witness){let hi=hist(witness),p=plane0.map((x,k)=>x+pc[k]),v=val(p,hi);exactCalls++;counts++;
    if(v>cap){if(opt){cap=v;bestH=hi;}else return {failed:"action",last,s,value:v,cap,h:hi,assignment:witness,calls:exactCalls,tests,visited};}
    cs.push(plane(p));wits.push({p,assignment:witness});
    if(exactCalls>maxCuts)return {failed:"resource",cap,calls:exactCalls,tests,visited};
    witness=find(cs);if(witness)plane0=P(hist(witness))[s];
   }
   details.push({last,s,counts,wits});
  }
 }
 return {q,j,cap,bestH,proved:true,optimized:opt,exactCalls,tests,visited,planeBuilds,suffixBuilds,negativeHits,details,rawLeaves:0};
}
const F=[1];for(let i=1;i<=10;i++)F.push(i*F[i-1]);const ch=(n,k)=>k<0||k>n?0:F[n]/F[k]/F[n-k];const Lprice=[,,,,,,,,[375000,250000,250000,250000,250000,130000,10000,0,0]];const K0=new Function(arguments[0].slice(0,arguments[0].indexOf("const TAX=660000n,GAIN=[]"))+"const TAX=660000n;return {valueRec};")();const valueRec=K0.valueRec;
async function hybridFullL8(z,raw,gate,write,emit,start=0,end=Infinity){
 const p=[1814400,280649,34684,4253,599,117,29,9,4,4], m=8, price=Lprice[m],{H,V,corr}=z,D=z.D.slice().sort((a,b)=>a.q.localeCompare(b.q)),N=F.slice(0,10).map((_,k)=>F[9]/F[9-k]),cons=p.reduce((s,x,k)=>s+x*N[k],0),memo0=new Map(),memo1=new Map(),F0=[];
 for(let k=0;k<1024;k++)F0[k]=k.toString(2).replaceAll("0","").length;
 function suffix(W){let S=Array(1024).fill(-Infinity);S[1023]=0;for(let M=1022;M>=0;M--)for(let i=0;i<10;i++)if(!(M>>i&1))S[M]=Math.max(S[M],W[F0[M]][i]+S[M|1<<i]);return S;}
 let work=[],all=[];
 for(const {q,I,r,n} of D){
  const W0=Array.from({length:10},(_,k)=>I.map(i=>Number(V[i][k]))),old=suffix(W0)[0]+Number(corr[r]);let x={q,r,n,old};all.push(x);if(old>=gate)work.push(x);
 }
 if(start===0)await write("-ADMISSION.json",{p,gate,profileCount:D.length,patternCount:D.reduce((s,x)=>s+x.n,0),work,oldSafe:Math.max(...all.filter(x=>x.old<gate).map(x=>x.old)),census:all});
 let done=[],byG=new Map(D.map(a=>[a.q,a]));
 for(let ii=start;ii<Math.min(end,work.length);ii++){
  let {q,r,n,old}=work[ii],{I}=byG.get(q), cons0=memo0.get(r);
  if(!cons0){
   let hi=-Infinity,A;for(let M=0;M<1024;M++)if(F0[M]===r){
    let h=N.map((_,k)=>ch(9-r+(M>>k&1),k)*F[k]),v=raw.U(h)-h.reduce((s,x,k)=>s+x*p[k],0);
    if(v>hi){hi=v;A=M;}}
   cons0={hi,A};memo0.set(r,cons0);
  }
  const key=I.map(i=>H[i].map(row=>row[1]??0).join()).sort().join('|');let cons1=memo1.get(key), reused=!!cons1;
  if(!cons1){let o=exactLabel(z,raw,q,1,p,null,-Infinity,10000);if(!o.proved){done.push({q,r,failed:"native action conjunction resource",o});break;}
    cons1={q,v:o.cap,h:o.bestH,calls:o.exactCalls,tests:o.tests};memo1.set(key,cons1);}
  const highW=Array.from({length:10},(_,k)=>I.map(i=>{
   const tail=price.slice(2,r+1).reduce((s,pr,j)=>s+Number(valueRec(k,m,pr,H[i][k][j+2]??0)),0);
   return tail-1e6*p[k]*(N[k]-H[i][k][0]-(H[i][k][1]??0));
  })),high=suffix(highW)[0]+1e6*price.slice(2,r+1).reduce((s,x)=>s+x,0),
  score=high+1e6*(cons+cons0.hi+cons1.v);
  if(!Number.isSafeInteger(score))throw Error("exact subpoints");
  done.push({ii,q,r,n,old,cons,cons0,cons1,reused,high,score,proved:score<gate});
  if(done.length===20||ii===Math.min(end,work.length)-1){
   if(!(await write("-PART-"+done[0].ii+".json",done)))throw Error("durability");
   emit({part:done[0].ii,to:ii,active:work.length,peak:Math.max(...done.map(x=>x.score)),escape:done.filter(x=>!x.proved)});done=[];
  }
 }
 if(done.length)await write("-INCOMPLETE-"+start+".json",done);
 return {start,end,admitted:work.length,rank1Cache:memo1.size,all:D.length};
}
return {z:buildL8(arguments[0],arguments[2]),raw:setupRaw(arguments[1]),hybridFullL8};