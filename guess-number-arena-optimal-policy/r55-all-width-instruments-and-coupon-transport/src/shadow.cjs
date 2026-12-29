// Real query promotion: choose a physical query formerly under a child, then select a
// conditioned continuation expert using ONLY its actual new answer. An optional exact
// length-plus-LCS sensor interleaves the parent beacon 7 across a short order probe.
const fs=require('fs'),A=require('../inputs/native.cjs'),P=JSON.parse(fs.readFileSync(process.argv[2])),o=process.argv[3],ideal=JSON.parse(fs.readFileSync(process.argv[4])),D='0123456789';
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
function mapTree(p){if(!p)return null;let [k,q,ch]=p,tr=s=>s.replace(/[17]/g,d=>d==='1'?'7':'1');return [k,tr(q),ch.map(([t,c])=>[tr(t),mapTree(c)])]}
let B=pack(P),S=pack(ideal),L=pack(mapTree(ideal)),asked=0,hits=0,hybs=0,shifts=0,states=0,visited=0,memo=new Map(),pureWin=0;
function frontier(p,C){if(!C.length)return null;while(p){let lab=label(p.k,p.q),y=lab[C[0]];if(C.some(i=>lab[i]!==y))break;p=p.ch.get(y);}return p}
function splitLayer(x,k,q,C){if(!x)return true;let req=label(x.k,x.q),act=label(k,q),g=new Map();for(let i of C){let y=act[i];if(g.has(y)&&g.get(y)!==req[i])return false;g.set(y,req[i])}return true}
let pool={};function solve(C,b,M,emit=false){if(!emit)visited++;let h=hold(C,b);if(C.length<=1||b<=0)return emit?[h,null]:h;
 let k0=b+':'+M+':'+C.join(','),saved=memo.get(k0);if(!emit&&saved){hits++;return saved.v}
 let sm=C.filter(i=>T0[i]===2),lg=C.filter(i=>T0[i]===1),expert=[B,...(sm.length?[S]:[]),...(lg.length?[L]:[])],v=h,choice=null;
 if(!saved){states++;
 for(let p of expert){let a=bare(p,C,b,M);if(a>v){v=a;choice={p};}}
 // For pure receipts no ambiguity in the type. Compare all applicable actual templates;
 // do not call the two-adviser recursion with hidden labels as an oracle.
 if(sm.length&&lg.length){let a=frontier(S,sm),z=frontier(L,lg),c=frontier(B,C),opts=new Map(),put=(k,q,why)=>opts.set(k+':'+q,[k,q,why]);
 for(let p of [a,z,c])if(p)put(p.k,p.q,'shadow');if(a&&z&&a.k===z.k&&a.q.length===z.q.length&&a.q!==z.q&&a.k<137){
 let qs=[''];for(let i=0;i<a.q.length;i++)qs=qs.flatMap(t=>[...new Set([a.q[i],z.q[i]])].map(d=>t+d));
 for(let q of qs)if(q!==a.q&&q!==z.q&&splitLayer(a,a.k,q,sm)&&splitLayer(z,z.k,q,lg)){put(a.k,q,'hybrid');hybs++;}}
 // Beacon multiplex when either shadow needs a binary order of two common symbols.
 for(let p of [a,z])if(p&&p.k===138&&p.q.length===2&&[...p.q].every(d=>'034568'.includes(d)))put(138,'7'+p.q[0]+'7'+p.q[1]+'7','beacon');
 let unique=new Set();for(let [k,q,why] of opts.values()){let w=q.length,bb=b-1-(M>>w&1),mm=M|1<<w;if(bb*mass(C)<=v)continue;let G=parts(C,k,q);if(G.size<=1)continue;
 let g=[...G.values()],sig=w+':'+g.map(c=>c.join(',')).sort().join(';');if(unique.has(sig))continue;unique.add(sig);
 let ub=g.reduce((s,c)=>s+Math.max(hold(c,bb),(bb-1)*mass(c)),0);if(ub<=v)continue;asked++;
 let val=0;for(let c of g)val+=solve(c,bb,mm);if(val>v){v=val;choice={k,q,why};shifts++;}}
 }
 saved={v,choice};memo.set(k0,saved);}
 if(!emit)return saved.v;v=saved.v;choice=saved.choice;if(!choice)return [v,null];if(choice.p)return bare(choice.p,C,b,M,true);
 let {k,q,why}=choice,bb=b-1-(M>>q.length&1),mm=M|1<<q.length,ch=[],val=0;pool[why]=(pool[why]||0)+1;for(let c of parts(C,k,q).values()){let y=solve(c,bb,mm,true);val+=y[0];if(y[1])ch.push([U[c[0]],y[1]])}if(val!==v)throw Error('emit');return [v,[k,q,ch]];}
let v=solve(I,8,768),[ve,t]=solve(I,8,768,true),z=A.signed(U,8,768,t);if(ve!==v||z[0]!==v||A.score(U,8,768,t)!==v)throw Error('signed');
let report={original:A.score(U,8,768,P),signed:z,states,visited,hits,asked,qualifying_cross_spells:hybs,improving_local_offers:shifts,emitted:pool};fs.writeFileSync(o+'.json',JSON.stringify(report,null,2)+'\n');fs.writeFileSync(o+'.plan.json',JSON.stringify(t)+'\n');console.log(report)
