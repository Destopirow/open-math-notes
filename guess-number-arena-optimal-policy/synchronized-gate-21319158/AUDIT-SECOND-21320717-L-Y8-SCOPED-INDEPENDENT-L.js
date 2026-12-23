
function auditCensus(){
 const F=[1];for(let i=1;i<=10;i++)F.push(F[i-1]*i);
 const C=(n,k)=>k<0||n<k?0:F[n]/F[k]/F[n-k];
 const bitcnt=Array.from({length:1024},(_,j)=>j.toString(2).replace(/0/g,'').length),memo=new Map;
 const canon=q=>{const seen=[];return q.map(x=>(seen.includes(x)||seen.push(x),seen.indexOf(x)))};
 function hist(q,r,m){
   const key=m+':'+q.join('');if(memo.has(key))return memo.get(key);
   const masks=Array(r).fill(0);q.forEach((x,i)=>masks[x]|=1<<i);
   const H=Array.from({length:r+1},()=>Array(m+1).fill(0));
   function enumerate(a,left,s){H[a][bitcnt[s]]++;for(let b=left;b;b&=b-1){let i=31-Math.clz32(b&-b),x=s|masks[i];enumerate(a+1,left^(1<<i),x&~(x-((s<<1)|1)));}}
   enumerate(0,(1<<r)-1,0);
   const T=Array.from({length:10},(_,k)=>Array.from({length:m+1},(_,j)=>H.reduce((z,h,a)=>z+C(9-r,k-a)*F[k]/F[a]*h[j],0)));
   for(let k=0;k<10;k++)if(T[k].reduce((a,b)=>a+b,0)!==F[9]/F[9-k])throw Error("physical mass");
   memo.set(key,T);return T;
 }
 let out={};
 for(let m of [2,3,4,5,8]){
   let profiles=new Map,shapes=new Map,physical=0;
   function gen(q,r){if(q.length<m){for(let x=0;x<=r;x++)gen([...q,x],Math.max(r,x+1));return;}
     const open=hist(q,r,m), H=[open,...Array.from({length:r},(_,j)=>hist(canon(q.filter(x=>x!==j)),r-1,m))];
     const parts=[...Array(10-r).fill(H[0]),...H.slice(1)].map(a=>JSON.stringify(a)).sort(),key=parts.join('|'),s=q.join('');
     const old=profiles.get(key);if(old){if(old.r!==r)throw Error("wrong rank");old.n++;}else profiles.set(key,{q:s,r,n:1});
     shapes.set(s,H);physical+=F[10]/F[10-r];
   }
   gen([],0);out[m]={profiles:[...profiles.values()],shapes,physical};
 }
 return out;
}

function lAudit(get,A,collect){
const short=get("CLEAN-L345-OBSERVABLE-RAW-AND-SIGNED-DISINTEGRATION.js"),E=new Function(short.slice(0,short.indexOf("\nfunction setupRaw"))+"\nconst TAX=660000n,REFUND=240000n;return {E:makeEngine(arguments[0]),valueRec,cap};")([1,2,3].flatMap(i=>JSON.parse(get("sky"+i))));
const pp={2:[375000,300000,100000],3:[375000,200000,200000,30000],4:[375000,250000,200000,100000,10000],5:[375000,80000,80000,80000,10000,0],8:[375000,250000,250000,250000,250000,130000,10000,0,0]},T=21320718000000,G=[0,5765760,6209280,6226560,6410880,6606720,6652800,6900480,6975360],G8=[0,5765760,6209280,6226560,6053760,6168960,6320640,6257280,5765760],Q=[0,32449250000,18189921872,380000000,380000000,2825066666,380000000,380000000,380000000];
for(let m of [2,3,4,5,8])for(let d=0;d<=8;d++)if(E.E.kraft(1<<(m-1),d)!==E.cap(-1,1<<m,d))throw Error("Kraft mismatch");
let output={};
for(let m of [2,3,4,5,8]){
 const hist=new Map(get("indL"+m)),P=pp[m],memo=new Map,safe=[],a8=JSON.parse(get("CLEAN-L8-SHORT-LABEL-RAW-LONG-SIGNED-ADMISSION.json"));
 const check=m===8?a8.census:get("short"+m).groups,key=(q)=>{let H=hist.get(q),r=H.length-1;return [...Array(10-r).fill(H[0]),...H.slice(1)].map(a=>JSON.stringify(a)).sort().join('|')};
 let got=new Map,max=-1,n=0;
 if(m===8){for(let q of hist.keys()){let k=key(q);got.set(k,(got.get(k)??0)+1)}for(let a of check){let k=key(a.q);if(got.get(k)!==a.n)throw Error("classes "+a.q);got.delete(k)}if(got.size)throw Error("omit");}
 for(let a of check){let {q,r}=a,H=hist.get(q);
 function val(k,j,n){let key=[k,P[j],n].join();if(!memo.has(key)){let x=E.valueRec(k,m,P[j],n);if(m!==8){let y=E.E.value(k,m,P[j],n);if(y<x)x=y}memo.set(key,Number(x))}return memo.get(key)}
 let W=H.map(h=>h.map((r0,k)=>r0.slice(0,r+1).reduce((s,x,j)=>s+val(k,j,x),0)));
 let B=m!==8?P.slice(0,r+1).reduce((s,x)=>s+x,0)*1e6+60000*G[r]:P.reduce((s,x)=>s+x,0)*1e6+660000*645120-240000*30240-Q[r]-60000*(6975360-G8[r]);
 let M=Array(1<<r).fill(-Infinity);M[0]=0;
 for(let k=0;k<10;k++){let S=Array(1<<r).fill(-Infinity);for(let b=0;b<1<<r;b++)if(M[b]>-Infinity){
  S[b]=Math.max(S[b],M[b]+W[0][k]);for(let i=0;i<r;i++)if(!(b>>i&1)){let c=b|1<<i;S[c]=Math.max(S[c],M[b]+W[i+1][k]);}
 }M=S;}
 let best=M.at(-1)+B;const exp=m===8?a.old:a.og;if(best!==exp)throw Error(JSON.stringify({m,q,best,exp}));max=Math.max(max,best);
 if(m!==8&&best>=T){let cnt=0,L=[];function gen(k,mask,s){if(k===10){if(mask===(1<<r)-1&&s+B>=T){cnt++;safe.push(q+":"+L.join(''))}return}
  L[k]=0;gen(k+1,mask,s+W[0][k]);for(let i=0;i<r;i++)if(!(mask>>i&1)){L[k]=i+1;gen(k+1,mask|1<<i,s+W[i+1][k]);}}gen(0,0,0);if(cnt!==a.gcount)throw Error("admit "+q);n+=cnt;}else if(m===8&&best>=T){n++;safe.push(q)}
 }
 output[m]=safe;collect([m,max,n,check.length]);
}return output;}

function lEightRaw({H,admit,expected,raw,rec,emit}){
 const F=[1];for(let i=1;i<=10;i++)F.push(F[i-1]*i);const N=F.slice(0,10).map((_,k)=>F[9]/F[9-k]),S=1e6;
 const p=[1814400,280649,34684,4253,599,117,29,9,4,4],P=[375000,250000,250000,250000,250000,130000,10000,0,0];
 const C=(n,k)=>k<0||k>n?0:F[n]/F[k]/F[n-k], pop=x=>x.toString(2).replace(/0/g,"").length;
 const low0=new Map, cache=new Map, memo=new Map, output=[];
 const value=(h)=>raw(h)-h.reduce((s,x,k)=>s+x*p[k],0);
 for(let {ii,q,r} of expected){let R=H.get(q), J=[...R.slice(1),...Array(10-r).fill(R[0])],Y=J.map(z=>z.map(a=>a[1]).join()).sort(), key=Y.join('|');
   if(!low0.has(r)){let best=-Infinity,found=0;for(let mask=0;mask<1024;mask++)if(pop(mask)===r){best=Math.max(best,value(N.map((_,k)=>C(9-r+(mask>>k&1),k)*F[k])));found++}low0.set(r,{best,found})}
   if(!cache.has(key)){let Freq=new Map;for(let y of Y)Freq.set(y,1+(Freq.get(y)??0));let Q=[...Freq].map(([y,c])=>[y.split(',').map(Number),c]), A=[],best=-Infinity,n=0;function dfs(k){if(k===10){n++;best=Math.max(best,value(A));return;}for(let z of Q)if(z[1]){z[1]--;A[k]=z[0][k];dfs(k+1);z[1]++;}}dfs(0);cache.set(key,{best,n});}
   if(cache.get(key).best!==expected[ii].cons1.v||low0.get(r).best!==expected[ii].cons0.hi)throw Error(JSON.stringify({ii,q,y:cache.get(key),z:low0.get(r)}));
   function score(k,h){let z=0;for(let j=2;j<=r;j++){let k0=[k,P[j],h[j]].join();if(!memo.has(k0))memo.set(k0,Number(rec(k,8,P[j],h[j])));z+=memo.get(k0)}return z-S*p[k]*(N[k]-h[0]-h[1])}
   const W=J.map(z=>z.map((h,k)=>score(k,h))),D=Array(1024).fill(-Infinity);D[0]=0;for(let b=0;b<1023;b++){let k=pop(b);for(let x=0;x<10;x++)if(!(b>>x&1)){let j=b|1<<x;D[j]=Math.max(D[j],D[b]+W[x][k])}}
   const high=D.at(-1)+S*P.slice(2,r+1).reduce((s,x)=>s+x,0);if(high!==expected[ii].high)throw Error(JSON.stringify({ii,q,high}));
   output.push([q,high,low0.get(r).best,cache.get(key).best]);
   if(ii%20===19)emit([ii,cache.size]);
 }
 return {output,count:cache.size,projectedAssignments:[...cache.values()].reduce((s,o)=>s+o.n,0)};
}