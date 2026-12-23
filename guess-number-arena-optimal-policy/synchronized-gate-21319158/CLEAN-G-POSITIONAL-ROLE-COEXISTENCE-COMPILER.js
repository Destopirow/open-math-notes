
function exactGRoot(m,a){
 const pr=Array.from({length:(a+1)*(m-a+1)},(_,j)=>{let b=Math.floor(j/(m-a+1))+j%(m-a+1);return b===0?450000:b<=2?100000:0;});
 const d=m-a+1,scoreCache=new Map,histCache=new Map(),old=G(m,a,pr),rest=BigInt(pr.reduce((a,b)=>a+b,0))*D+TAX/11n*5765760n;let total=0,best=-1n,win,patterns=0,states=0;
 function hist(k,p){
  const key=k+":"+p.map(x=>x.join(",")).sort().join("|");let z=histCache.get(key);if(z)return z;
  let x=Math.min(k,a),y=Math.max(0,Math.min(k,m)-a),e=Array.from({length:x+1},()=>Array(y+1).fill(0));e[0][0]=1;
  for(let [u,v] of p)for(let i=x;i>=0;i--)for(let j=y;j>=0;j--)e[i][j]+=(i?u*e[i-1][j]:0)+(j?v*e[i][j-1]:0);
  let H=Array(pr.length).fill(0);for(let i=0;i<=x;i++)for(let j=0;j<=y;j++)for(let u=i;u<=x;u++)for(let v=j;v<=y;v++)H[i*d+j]+=(-1)**(u+v-i-j)*ch(u,i)*ch(v,j)*e[u][v]*(F[9-u-v]/F[9-k]);
  if(H.some(h=>h<0||!Number.isSafeInteger(h))||H.reduce((a,b)=>a+b,0)!==N[k])throw Error("physical G histogram");
  histCache.set(key,H);return H;
 }
 function from(k,q,r,missing){let p=Array.from({length:r},()=>[0,0]);for(let i=0;i<Math.min(m,k);i++)if(q[i]!==missing)p[q[i]][+(i>=a)]++;return hist(k,p.filter(x=>x[0]+x[1]));}
 function v(k,H){let key=k+":"+H.join(),z=scoreCache.get(key);if(z!==undefined)return z;z=H.reduce((s,n,j)=>s+meet(k,m,pr[j],n),0n);scoreCache.set(key,z);return z;}
 const profiles=[];
 enumerateLiterals(m,(raw,r)=>{
  let q=[...raw].map(Number),M=(1<<r)-1,H=Array.from({length:10},(_,k)=>Array.from({length:r+1},(_,i)=>from(k,q,r,i))),P=H.map((a,k)=>a.map(x=>v(k,x))),f=new Map;
  function rec(k,mask){if(k===10){if(mask)throw Error("incomplete physical assignment");return {z:0n,A:[]};}
   const kk=(k<<r)|mask;if(f.has(kk))return f.get(kk);let opt;
   for(let i=0;i<=r;i++){if(i===r?10-k<=mask.toString(2).replaceAll("0","").length:!(mask>>i&1))continue;let s=rec(k+1,i===r?mask:mask^(1<<i)),b=s.z+P[k][i];if(!opt||opt.z<b)opt={z:b,A:[i,...s.A]};}
   if(!opt)throw Error("assignment infeasible");f.set(kk,opt);return opt;
  }
  let x=rec(0,M),cap=x.z+rest,word=q.map(j=>x.A.indexOf(j)).join("");
  if(word.includes("-"))throw Error("negative actual name");
  if(cap>best){best=cap;win={q:raw,word,A:x.A,H:x.A.map((j,k)=>H[k][j]),cap:String(cap)};}
  let n=1;for(let i=0;i<r;i++)n*=10-i;total+=n;patterns++;states+=f.size;profiles.push({q:raw,r,cap:String(cap),word,n});
 });
 if(total!==10**m||best>old)throw Error("physical admission");
 return {m,a,total,patterns,states,histKeys:histCache.size,scoreKeys:scoreCache.size,best:String(best),old:String(old),improvement:String(old-best),win,profiles};
}
