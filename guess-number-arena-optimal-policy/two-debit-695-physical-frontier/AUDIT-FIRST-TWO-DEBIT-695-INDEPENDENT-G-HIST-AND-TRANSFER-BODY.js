return (() => {
 const factorial=[1];for(let i=1;i<=9;i++)factorial.push(factorial[i-1]*i);
 const pow2=Array.from({length:32},(_,x)=>{let n=0;while(x){n++;x&=x-1;}return n;});
 const shapes=[[0,0,1,0,2],[0,0,0,1,2]],names=["00102","00012"],scale=1000000n,p=Array.from({length:12},(_,j)=>j===0?450000:Math.floor(j/4)+j%4<=2?100000:0);
 if(REFUND!==240000n||TAX!==660000n||[0,1,2].map(c=>E.kraft(16,c)).join()!=="1,30,750")throw Error("same signed setup");
 const rest=BigInt(p.reduce((a,b)=>a+b,0))*scale+TAX*5765760n/11n;
 function hist(K,q,taboo){
  const n=Math.min(K,5),N=1<<n,M=Array(N).fill(0),a=Array(12).fill(0);
  for(let U=0;U<N;U++){let V=0,ok=true;for(let j=0;j<n;j++)if(U>>j&1){const d=q[j];if(d===taboo||(V>>d&1)){ok=false;break;}V|=1<<d;}
   if(ok)M[U]=factorial[9-pow2[U]]/factorial[9-K];}
  for(let j=0;j<n;j++)for(let U=0;U<N;U++)if(!(U>>j&1))M[U]-=M[U|1<<j];
  for(let U=0;U<N;U++){if(M[U]<0)throw Error("hist negative");a[4*pow2[U&3]+pow2[U>>2]]+=M[U];}
  if(a.reduce((r,x)=>r+x,0)!==factorial[9]/factorial[9-K])throw Error("hist mass");return a;
 }
 const result=[];
 for(let s=0;s<2;s++){
  // Precompute one genuine forbidden role or no forbidden role per actual length.
  const bank=factorial.slice(0,10).map((_,k)=>[-1,0,1,2].map(t=>hist(k,shapes[s],t)));
  const by=[];
  for(let a=0;a<10;a++)for(let b=0;b<10;b++)if(a!==b)for(let c=0;c<10;c++)if(a!==c&&b!==c){
   let role=[a,b,c],q=shapes[s].map(i=>role[i]).join(""),H=bank.map((r,k)=>r[role.indexOf(k)+1]);let old=rest;
   let rows=[];for(let j=0;j<12;j++){let z=H.reduce((r,h,k)=>r+meet(k,5,p[j],h[j]),0n);rows.push(z);old+=z;}
   function replacement(j,third){
    if(p[j]||H.slice(0,5).some(x=>x[j]))throw Error("raw signed conditions");
    let typ=j===3?7:s===0?20:18;
    const n=H.map(h=>h[j]),M=n.reduce((r,x,k)=>r+x*factorial[9-k],0);
    const caps=[1,30,third].map((c,t)=>{let z=0;for(let k=5;k<=9;k++){
     const v=Math.min(c,n[k],k===5&&t===1?typ:Infinity);c-=v;z+=v*factorial[9-k];}return z;});
    const raw=6*M+caps.reduce((a,b)=>a+b,0),refund=240000n*BigInt(24*n[5]);return {v:BigInt(raw)*scale+refund,n,caps,raw,refund:String(refund)};
   }
   let oldTyped=old,newTyped=old,pieces=[];for(const j of [3,6]){let v=replacement(j,750),z=replacement(j,695);
    oldTyped+=v.v<rows[j]?v.v-rows[j]:0n;newTyped+=z.v<rows[j]?z.v-rows[j]:0n;pieces.push([j,z.caps,z.raw,z.refund,String(rows[j]),String(z.v)]);
   }
   by.push({q,old:String(old),prev:String(oldTyped),now:String(newTyped),pieces});
  }
  if(by.length!==720||new Set(by.map(x=>x.q)).size!==720)throw Error("actual assignments");
  const max=k=>String(by.reduce((r,x)=>BigInt(x[k])>r?BigInt(x[k]):r,-1n));
  result.push({shape:names[s],maxOld:max("old"),maxPrev:max("prev"),maxNow:max("now"),controllers:by.filter(x=>x.now===max("now")).map(x=>x.q),by});
 }
 return result;
})();