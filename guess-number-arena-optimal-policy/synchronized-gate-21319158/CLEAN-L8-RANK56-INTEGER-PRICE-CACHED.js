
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
