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
let B=pack(P),S=pack(ideal),L=pack(mapTree(ideal)),experts=[B,S,L],rows=[],winners={};
for(let a of '034568')for(let d of '034568')if(a!==d)for(let mode of ['order','sum','length']){
 if(mode==='length'&&a+d!=='03')continue;let q=mode==='length'?'77777':mode==='order'?a.repeat(4)+d:'7'+a+'7'+d+'7',k=mode==='length'?137:138,y=label(k,q);
 for(let i of I){let v=mode==='length'?5*(U[i].length===9):1+(U[i].indexOf(a)<U[i].indexOf(d))+(mode==='sum'&&U[i].length===9);if(y[i]!==v)throw Error('formula')}
 let groups=parts(I,k,q),v=0,details={},ch=[];for(let [r,c] of groups){let best=-1,e=null,eid=-1;for(let j=0;j<experts.length;j++){let z=bare(experts[j],c,7,800);if(z>best){best=z;e=experts[j];eid=j}}v+=best;details[r]=[c.filter(i=>T0[i]===1).length,c.filter(i=>T0[i]===2).length,eid,best];let plan=bare(e,c,7,800,true)[1];if(plan)ch.push([U[c[0]],plan]);}
 let t=[k,q,ch],lit=A.score(U,8,768,t);if(lit!==v)throw Error();rows.push({mode,q,k,v,details});
 if(!winners[mode]||winners[mode].v<v)winners[mode]={q,k,v,t};
}
let best={};for(let [m,{q,k,v,t}] of Object.entries(winners)){let signed=A.signed(U,8,768,t);if(signed[0]!==v)throw Error();best[m]={q,k,signed};}
fs.writeFileSync(o+'.json',JSON.stringify({rows,best},null,2)+'\n');console.log(best);
