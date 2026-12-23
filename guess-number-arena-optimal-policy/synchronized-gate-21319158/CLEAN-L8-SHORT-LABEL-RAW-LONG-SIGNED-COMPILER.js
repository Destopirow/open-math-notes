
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
  if(done.length===5||ii===Math.min(end,work.length)-1){
   if(!(await write("-PART-"+done[0].ii+".json",done)))throw Error("durability");
   emit({part:done[0].ii,to:ii,active:work.length,peak:Math.max(...done.map(x=>x.score)),escape:done.filter(x=>!x.proved)});done=[];
  }
 }
 if(done.length)await write("-INCOMPLETE-"+start+".json",done);
 return {start,end,admitted:work.length,rank1Cache:memo1.size,all:D.length};
}
