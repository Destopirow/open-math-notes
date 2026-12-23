
function adaptiveRoute(src) {
 const patch=(a,b)=>{if(src.split(a).length!==2)throw Error(a);src=src.replace(a,b);};
 patch("function proof(m,p,A,P,optional){",`const FC=new Map;
 function sharedFlow(v,r,a,m,P,V,K,h){
  const fixed=new Set([1,...V.flatMap((x,k)=>x===undefined?[]:[k])]),b=v.map(x=>Math.min(x,r+1)),t=b.filter((_,i)=>!fixed.has(i)).sort((x,y)=>x-y);let z=0;
  const code=b.map((x,i)=>fixed.has(i)?x:t[z++]);
  const key=[m,a,P[r],r,K,h,code.join(),V.map(x=>x===undefined?'e':x).join()].join('/');
  STAT.calls[h]++;if(!FC.has(key)){STAT.unique[h]++;FC.set(key,flowG(v,r,a,m,P,V,K,h,true,true,true).score);}
  return FC.get(key);
 }
 function proof(m,p,A,P,optional){`);
 patch("if(Math.min(local,raw+lift,certified)>GOAL){\n let before=",`if(Math.min(local,raw+lift,certified)>GOAL){
 let keep=restore;for(let r=0;r<=m;r++){const V=rowsA[r];keep+=r===0?V.lh:Math.max(V.optRaw,...V.rowA.filter((_,j)=>j%4!==1));}
 if(keep>GOAL){STAT.nong++;CERT(v.slice(),p,A,Math.min(local,raw+lift,certified),false,keep);if(raw<local)local=raw+lift;return MEMO();}
 let before=`.replace("if(raw<local)local=raw+lift;return MEMO();","let raw0=Math.min(local,raw+lift,certified);if(raw0>max){max=raw0;win=v.slice();example={gamma,ex};}old=Math.max(old,z);mixed=Math.max(mixed,mix);return;"));
 patch("if(one.some(x=>x>0)){let ans=projectedG(v,r,a,m,P,{cut,K,one,base});v0=Math.min(v0,ans.score);}", "/* first use the fee-and-profile compatible shared flow; no duplicate literal prefix scan */");
 const begin=src.indexOf("if(rest+v0>GOAL||r===1&&a===5)"),end=src.indexOf("       details.push([r,a,j%4,original,v0,rest+v0]);",begin);
 if(begin<0||end<0)throw 'flow entry';
 src=src.slice(0,begin)+`for(let h=1;h<=MAXDEPTH&&rest+v0>GOAL;h++){const ans=sharedFlow(v,r,a,m,P,V,K,Math.min(h,a,K));v0=Math.min(v0,ans);}
 }
`+src.slice(end);
 patch("raw=Math.min(local,raw+lift,certified);","raw=Math.min(local,raw+lift,certified);CERT(v.slice(),p,A,raw,raw<=GOAL,null);");
 return src;
}
