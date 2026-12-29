// Real available length test, vs public type (counterfactual). Evaluate a transported template
// on arbitrary reached subsets, dropping constant tests without charging them.
const fs=require('fs'),path=require('path'),r=path.resolve(__dirname,'..'),A=require('../inputs/native.cjs'),W=require('../inputs/names.json'),P=require('../inputs/r52-native.json'),g=process.argv[2],template=JSON.parse(fs.readFileSync(process.argv[3])),o=process.argv[4];const sigma={'7':g[7],[g[7]]:'7'},tr=s=>[...s].map(d=>sigma[d]||d).join('');
const U=W.map(t=>t.length===7?t:tr(t)).sort(),M0=768;
function pack(p,map=s=>s){if(!p)return null;let [k,q,ct]=p;return {k,q:map(q),ch:new Map(ct.map(([t,pp])=>[A.obs(k,q,t),pack(pp,map)]))}}
let reference=pack(P),long=pack(P,tr),old=pack(template);
const stats=C=>{let W=0,H=0;for(let t of C){let w=t.length===7?2:1;W+=w;H=Math.max(H,w)}return [W,H]};
function partial(C,p,b,M,want=false){
 let [W,H]=stats(C),hold=Math.max(0,(b+1)*H-W);if(!p||C.length===1||b<=0)return want?[hold,null]:hold;
 let G=A.parts(C,p.k,p.q);if(G.size===1)return partial(C,p.ch.get(G.keys().next().value),b,M,want);
 let bb=b-1-((M>>p.q.length)&1),mm=M|1<<p.q.length;if(bb<0||bb*W<=hold)return want?[hold,null]:hold;
 let v=0,ch=[];for(let [y,c]of G){let z=partial(c,p.ch.get(y),bb,mm,want);if(want){v+=z[0];if(z[1])ch.push([c[0],z[1]])}else v+=z;}
 if(!want)return Math.max(v,hold);return v>hold?[v,[p.k,p.q,ch]]:[hold,null];
}
let mode='native',count=0;
function dp(C,p,b,M,dep){let [W,H]=stats(C),hold=Math.max(0,(b+1)*H-W),best=hold,plan=null,mods=[];if(C.length===1||b<=0)return [best,plan,mods];
 let F=b-1-((M>>(p?p.q.length:1))&1);
 if(p&&F>=0){let G=A.parts(C,p.k,p.q),ch=[],list=[],v=0;for(let [y,c]of G){let z=dp(c,p.ch.get(y),F,M|1<<p.q.length,dep+1);v+=z[0];if(z[1])ch.push([c[0],z[1]]);list.push(...z[2])}if(v>best){best=v;plan=[p.k,p.q,ch];mods=list;}}
 let S=C.filter(t=>t.length===7),L=C.filter(t=>t.length===9),mixed=S.length&&L.length,before=best;
 let choices=mixed?(mode==='free'?[0]:Array.from({length:9},(_,i)=>i+1)):[0],win=null;
 for(let w of choices){let bb=w?b-1-((M>>w)&1):b,mm=w?M|1<<w:M;if(bb<0||bb*W<=best)continue;
 let v=(S.length?partial(S,reference,bb,mm):0)+(L.length?partial(L,long,bb,mm):0);if(v>best){best=v;win=[w,bb,mm]}}
 if(win){let [w,bb,mm]=win;mods=[{dep,first:C[0],b,M,short:S.length,long:L.length,prior_best:before,after:best,reveal:w}];
 let ch=[];if(S.length){let pp=partial(S,reference,bb,mm,true)[1];if(pp)ch.push([S[0],pp]);}if(L.length){let pp=partial(L,long,bb,mm,true)[1];if(pp)ch.push([L[0],pp]);}
 if(!mixed)plan=ch[0]?.[1]??null;else if(w)plan=[137,'7'.repeat(w),ch];else plan=['GENIE','LENGTH',ch];}
 return [best,plan,mods];
}
let S=U.filter(t=>t.length===7),L=U.filter(t=>t.length===9),rr=[];for(let w=0;w<=9;w++){let b=w?8-1-((M0>>w)&1):8,m=w?M0|1<<w:M0;rr.push([w,partial(S,reference,b,m),partial(L,long,b,m)])}
let [val,p,mods]=dp(U,old,8,M0,0);let lit=A.signed(U,8,M0,p);if(lit[0]!==val||val!==A.score(U,8,M0,p))throw Error('replay');fs.writeFileSync(o+'.plan.json',JSON.stringify(p)+'\n');
mode='free';let [gv,pp,gmod]=dp(U,old,8,M0,0);let res={g,public_first_then_template:rr[0],paid_first_then_template:rr.slice(1),native_delayed:{val,lit,changes:mods},free_delayed:{val:gv,changes:gmod},scope:'only declared template choices; free mixed-stratum label is counterfactual'};fs.writeFileSync(o+'.json',JSON.stringify(res,null,2)+'\n');console.log(g,val,lit,gv,mods.length,gmod.length);
