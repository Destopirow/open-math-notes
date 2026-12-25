'use strict';
function audit(){
 const yes=(x,m)=>{if(!x)throw Error(m);},mod=(x,n)=>(x%n+n)%n;
 const R=[1,3,4],sym=[1,3,4,-1,-3,-4],n=13;
 const out={status:'PASS',cyclicSpectralCells:0,nonemptySmallCuts:0,selectedPhysicalRows:0,synchronizedDifferenceCells:0,checkedSubsetSums:0,primitiveDualCells:0,pigeonholeFixtures:0};
 // Exact circulant certificate A²=3I-A+3J: nonconstant normalized eigenvalues satisfy |lambda|<1/2.
 for(let j=0;j<n;j++){let v=0;for(const a of sym)for(const b of sym)if(mod(a+b,n)===j)v++;
  yes(v===(j===0?3:0)-(sym.some(a=>mod(a,n)===j)?1:0)+3,'cyclic spectral polynomial');out.cyclicSpectralCells++;}
 for(let mask=1;mask<2**n;mask++){
  const S=Array.from({length:n},(_,j)=>((mask>>j)&1)),m=S.reduce((a,b)=>a+b);
  if(m>n/2)continue;let jump=0;for(const r of R)for(let i=0;i<n;i++)jump+=Math.abs(S[i]-S[mod(i-r,n)]);
  yes(2*jump>=R.length*m,'edge/coarea indicator inequality');out.nonemptySmallCuts++;
 }
 const rot=(a,x)=>a.map((_,i)=>a[mod(i-x,a.length)]),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);
 function tuples(v,f,pre=[]){if(pre.length===v.length){f(pre);return;}for(const x of v[pre.length])tuples(v,f,[...pre,x]);}
 for(const [N,nodes] of [[13,[0,1,4]],[39,[0,1,2]],[65,[0,1,2,3]],[65,[0,2,3]]]){
  const m=nodes.length,p=m-1,z=Array(N).fill(0),mass=nodes.map((s,j)=>z.map((_,i)=>((i*i*(3+j)+s*i+7*i*j+201)%23)-10));
  for(const B of [Math.floor(N/2),Math.floor(N*2/3)]){const D=Math.floor(B/p),menu=new Set(Array.from({length:p+1},(_,j)=>j)),plans=[];
   for(let g=0;g<m;g++)for(const r of R){
    const step=r*N/n,oth=nodes.map((_,i)=>i).filter(i=>i!==g),th=oth.map(i=>nodes[g]-nodes[i]);
    let h=th.map(d=>{for(let i=0;i<N;i++)if(mod(i*d,N)===step)return i;throw Error('grid lacks target');});
    const choices=h.map(k=>[0,D,k%D]);tuples(choices,v=>{const b=v.reduce((x,y)=>x+y,0);yes(b<=B,'subset sum over budget');menu.add(b);out.checkedSubsetSums++;});
    plans.push({g,oth,th,h,step});
   }
   const S=new Map();for(const b of menu)S.set(b,mass.reduce((a,x,j)=>add(a,rot(x,b*nodes[j])),z));out.selectedPhysicalRows+=S.size;
   for(const {g,oth,th,h,step} of plans){
    let target=mass[g];for(let j=0;j<p;j++)target=sub(target,rot(target,step));
    const chunks=h.map(k=>{let a=[];for(let i=0;i<k;i+=D)a.push([i,Math.min(D,k-i)]);return a;});let total=z;const cache=new Map();
    tuples(chunks,q=>{const len=q.map(([_,l])=>l),key=len.join(',');
     if(!cache.has(key)){
      let box=z;
      for(let mask=0;mask<2**p;mask++){let b=0,a=0,c=1;for(let l=0;l<p;l++)if((mask>>l)&1)b+=len[l];else{a+=len[l]*nodes[oth[l]];c=-c;}
       yes(S.has(b),'unmeasured gain used');box=add(box,rot(S.get(b),a).map(x=>c*x));}
      const base=len.reduce((t,h,i)=>t+h*nodes[oth[i]],0);
      cache.set(key,rot(box,-base).map(x=>p%2?-x:x));}
     const offset=q.reduce((a,[t],i)=>a+t*th[i],0);total=add(total,rot(cache.get(key),offset));
    });
    yes(total.every((x,i)=>x===target[i]),'physical sparse actions fail synthetic repeated difference');out.synchronizedDifferenceCells+=N;
   }
  }
 }
 for(let h=0;h<80;h++){let F=Array.from({length:n},(_,j)=>((j*j*(h%5+1)+j*h+11*h*h)%19)-9),med=[...F].sort((a,b)=>a-b)[6];
  let sign=F.map(x=>Math.sign(x-med)),eq=F.map((x,i)=>x===med?i:-1).filter(i=>i>=0),bal=sign.reduce((a,b)=>a+b);
  for(const i of eq){if(!bal)break;sign[i]=-Math.sign(bal);bal+=sign[i];}
  yes(bal===0,'periodic flux witness');let cost=F.reduce((t,x)=>t+Math.abs(x-med),0);
  yes(cost===F.reduce((t,x,i)=>t+x*sign[i],0),'median circular primitive dual');for(const r of R){
   const tr=rot(F,r),delta=F.map((x,i)=>x-tr[i]);yes(delta.reduce((a,b)=>a+b,0)===0,'primitive of a translation has zero average');out.primitiveDualCells+=n;
  }
 }
 for(const N of [31,53,97,211])for(const rows of [[1,3],[1,7,19],[3,9,13,22]])for(const Q of [2,3,4,5]){
  const seen=new Map();let k=0;for(let j=0;j<=Q**rows.length;j++){
   const key=rows.map(b=>Math.floor(Q*mod(j*b,N)/N)).join(',');
   if(seen.has(key)){k=j-seen.get(key);break;}seen.set(key,j);}
  yes(k>=1&&k<=Q**rows.length&&rows.every(b=>Q*Math.min(mod(k*b,N),mod(-k*b,N))<=N),'sparse-menu frequency missed');
  out.pigeonholeFixtures++;
 }
 return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(audit(),null,2));
