
function transferY(source){
 const patch=[["let raw=restore,local=restore,z=restore,mix=restore,ex=[];","if(SELECT&&!SELECT.has(v.join('')))return;let raw=restore,local=restore,z=restore,mix=restore,ex=[],opts=[];"],
 ["let lh=optRaw;","let lh=optRaw,edge=[];"],
 ["lh=Math.max(lh,Math.min(h,Q[j])-price+weightLines(a,mode,K,m,price)+credit);","let value=Math.min(h,Q[j])-price+weightLines(a,mode,K,m,price)+credit;lh=Math.max(lh,value);edge.push([a,mode,value]);"],
 ["local+=lh;","local+=lh;opts.push([optRaw,edge,rows.map((row,k)=>(row[r]?.mass??0)/E.W[k]),price]);"],
 ["raw=Math.min(local,raw+lift);","raw=Math.min(local,raw+lift);BEFORE.set(v.join(''),raw);if(raw>=MARKER){let z=restore,rr=[];for(let [stop,edges,HIS,price]of opts){let b=stop;for(let [a,mode,val]of edges){if(val<=b)continue;let cand=Math.min(val,CUT(HIS,a,mode)*S-price);b=Math.max(b,cand);}z+=b;rr.push(b);}LOG.push({v:v.slice(),p:p.slice(),base:raw,common:z,caps:rr});raw=Math.min(raw,z); }"]];
 for(let [x,y] of patch){if(source.split(x).length!==2)throw Error("unverified splice "+x);source=source.replace(x,y);}
 return source;
}
