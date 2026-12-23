// Use the prior independently written LCS bit-row histogram source and pinned convex price primitives.
module.exports=(oldB,short,sky,ref,lower,upper)=>{
 const hist=new Function(oldB.slice(0,oldB.indexOf("function lAudit")).replace("[2,3,4,5,8]","[4,5]")+";return auditCensus()")();
 const E=new Function(short.slice(0,short.indexOf("\nfunction setupRaw"))+"\nconst TAX=660000n,REFUND=240000n;return {E:makeEngine(arguments[0]),valueRec};")(sky), pp={4:[375000,250000,200000,100000,10000],5:[375000,80000,80000,80000,10000,0]}, gamma=[0,5765760,6209280,6226560,6410880,6606720];
 let data=new Map(ref.map(o=>[o.slice(0,3).join("/"),o[3]])), acc=[],checks={};
 for(const m of [4,5]){const P=pp[m], M=new Map;const price=(k,j,n)=>{const z=k+":"+P[j]+":"+n;if(!M.has(z)){const a=E.valueRec(k,m,P[j],n),b=E.E.value(k,m,P[j],n);M.set(z,Number(a<b?a:b));}return M.get(z);}; let physical=0,early=0,delta=0;
 for(const [q,H] of hist[m].shapes){const r=H.length-1,w=H.map(h=>h.map((t,k)=>t.slice(0,r+1).reduce((s,n,j)=>s+price(k,j,n),0))),base=P.slice(0,r+1).reduce((s,x)=>s+x,0)*1e6+60000*gamma[r],roles=[];
 function dfs(k,M,s){if(k===10){if(M!==(1<<r)-1)return;physical++; if(s>=lower){const a=[m,q,roles.join(""),s],key=a.slice(0,3).join("/"); if(data.get(key)!==s)throw Error("physical pre "+key);data.delete(key);acc.push(a);if(s>=upper)early++;else delta++;}return;}
 roles[k]=0;dfs(k+1,M,s+w[0][k]);for(let j=1;j<=r;j++)if(!(M>>(j-1)&1)){roles[k]=j;dfs(k+1,M|1<<(j-1),s+w[j][k]);}}
 dfs(0,0,base);
 }checks[m]={physical,shape:hist[m].shapes.size,early,delta};
 }if(data.size)throw Error("reverse L "+data.size);return {checks,acc};};
