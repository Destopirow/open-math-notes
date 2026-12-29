// Real query promotion: choose a physical query formerly under a child, then select a
// conditioned continuation expert using ONLY its actual new answer. An optional exact
// length-plus-LCS sensor interleaves the parent beacon 7 across a short order probe.
const fs=require('fs'),A=require('../inputs/native.cjs'),P=JSON.parse(fs.readFileSync(process.argv[2])),o=process.argv[3],scope=process.argv[4],D='0123456789';
let U=[];for(let support of ['012345678','0345681','0345682','0345689']){function go(t,s){if(!s){if(A.obs(132,'80655431',t)===12)U.push(t);return}for(let d of s)go(t+d,s.replace(d,''))}go('',support)}U.sort();if(U.length!==7329)throw Error();
const T0=U.map(A.weight),I=U.map((t,i)=>i),mass=C=>C.reduce((v,i)=>v+T0[i],0),hold=(C,b)=>Math.max(0,(b+1)*C.reduce((m,i)=>Math.max(m,T0[i]),0)-mass(C));
let pred=new Map();function label(k,q){let h=k+':'+q;if(!pred.has(h))pred.set(h,new Int32Array(U.map(t=>A.obs(k,q,t))));return pred.get(h)}
function parts(C,k,q){let P=new Map(),L=label(k,q);for(let i of C){let y=L[i];if(!P.has(y))P.set(y,[]);P.get(y).push(i)}return P}
function pack(p){if(!p)return null;let [k,q,ch]=p;return {k,q,ch:new Map(ch.map(([t,x])=>[A.obs(k,q,t),pack(x)]))}}
function bare(p,C,b,M,emit=false){let h=hold(C,b);if(!p||C.length===1||b<1)return emit?[h,null]:h;
 let G=parts(C,p.k,p.q);if(G.size===1)return bare(p.ch.get(G.keys().next().value),C,b,M,emit);
 let bb=b-1-(M>>p.q.length&1),mm=M|1<<p.q.length;if(bb*mass(C)<=h)return emit?[h,null]:h;
 let v=0,ch=[];for(let [y,c] of G){let a=bare(p.ch.get(y),c,bb,mm,emit);if(emit){v+=a[0];if(a[1])ch.push([U[c[0]],a[1]])}else v+=a;}
 return emit?(v>h?[v,[p.k,p.q,ch]]:[h,null]):Math.max(v,h);}
let trials=0,accepted=0,beacons=0,seen=0,allmods=0;function dp(p,C,b,M,depth){let h=hold(C,b);if(!p||C.length<2)return [h,null,[]];
 let mm=M|1<<p.q.length,bb=b-1-(M>>p.q.length&1),G=parts(C,p.k,p.q),old=0,ch=[],mods=[];for(let [y,c] of G){let a=dp(p.ch.get(y),c,bb,mm,depth+1);old+=a[0];if(a[1])ch.push([U[c[0]],a[1]]);mods.push(...a[2]);}
 let tpl=old>h?[p.k,p.q,ch]:null,v=Math.max(h,old);if(!tpl||v>=(b-1)*mass(C))return [v,tpl,mods];
 let mixed=C.some(i=>T0[i]===2)&&C.some(i=>T0[i]===1);if(scope==='mixed'&&!mixed)return [v,tpl,mods];
 let t=pack(tpl),experts=[t,...t.ch.values()].filter(Boolean),qs=new Map(),put=(k,q,why)=>qs.set(k+':'+q,[k,q,why]);
 for(let s of experts){put(s.k,s.q,'promote');for(let z of s.ch.values())if(z)put(z.k,z.q,'promote');}
 // If an observed receipt proves a length, conditional re-entry can still exploit the
 // other expert. All other mixed answers use a single common plan, never a hidden tag.
 if(mixed){for(let a of '034568')for(let d of '034568')if(a!==d){put(138,'7'+a+'7'+d+'7','beacon');} }
 let inc=v,win=null,hyb,tried=new Set(),cache=new Map();
 for(let [k,q,why] of qs.values()){let w=q.length,bb=b-1-(M>>w&1),mm=M|1<<w;if(bb*mass(C)<=v)continue;let R=parts(C,k,q);if(R.size<2)continue;
 let ub=0,groups=[...R.values()];for(let c of groups)ub+=Math.max(hold(c,bb),(bb-1)*mass(c));if(ub<=v)continue;
 let sig=w+':'+groups.map(c=>c.join(',')).sort().join(';');if(tried.has(sig))continue;tried.add(sig);trials++;
 let val=0,chosen=[];for(let c of groups){let key=w+':'+c.join(','),entry=cache.get(key);if(!entry){let best=hold(c,bb),e=null,cap=Math.max(best,(bb-1)*mass(c));for(let a of experts)if(best<cap){let z=bare(a,c,bb,mm);if(z>best){best=z;e=a}}entry=[best,e];cache.set(key,entry);}val+=entry[0];chosen.push(entry[1]);}
 if(val>v){v=val;win=[k,q,why,bb,mm,groups,chosen]}}
 if(win){let [k,q,why,bb,mm,g,e]=win;accepted++;if(why==='beacon')beacons++;let ch=[];for(let j=0;j<g.length;j++){let y=bare(e[j],g[j],bb,mm,true);if(y[1])ch.push([U[g[j][0]],y[1]]);}
 tpl=[k,q,ch];mods=[{depth,rep:U[C[0]],n:C.length,short:C.filter(i=>T0[i]===2).length,b,M,inc,value:v,old:[p.k,p.q],new:[k,q],why}];}return [v,tpl,mods];}
let [v,t,mods]=dp(pack(P),I,8,768,0),z=A.signed(U,8,768,t);if(z[0]!==v||A.score(U,8,768,t)!==v)throw Error('signed');let report={original:A.score(U,8,768,P),signed:z,candidate_partitions:trials,local_wins:accepted,local_beacons:beacons,kept:mods.length,mods};fs.writeFileSync(o+'.json',JSON.stringify(report,null,2)+'\n');fs.writeFileSync(o+'.plan.json',JSON.stringify(t)+'\n');console.log(v,z,trials,accepted,mods.length);
