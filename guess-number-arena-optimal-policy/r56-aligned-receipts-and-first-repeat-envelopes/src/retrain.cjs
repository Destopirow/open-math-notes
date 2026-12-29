const fs=require('fs'),{obs,weight,hold,score}=require('../inputs/native.cjs');
const OUT=process.argv[2],bank=process.argv[3],level=+(process.argv[4]??1);
const identity="0123456789",trans=(a,x,y)=>Array.from(a,c=>x.includes(c)?y[x.indexOf(c)]:c).join('');let U=[];
for(let n of [7,9]){
 function go(s,mask){if(s.length===n){if(obs(137,"000344568",s)===9)U.push(s);return}
 for(let d=0;d<10;d++)if(!(mask>>d&1))go(s+d,mask|1<<d);}
 go('',1<<n);
}if(U.length!==378000)throw Error('worlds');
for(let side of ['A','B']){
 let other=side==='A'?'B':'A',parents=side==='A'?'80655437':'80655431',C0=U.filter(t=>obs(132,parents,t)===12).sort();
 let P=s=>JSON.parse(fs.readFileSync(bank+'/'+s+'.plan.json')), id=0;
 function map(p,f){if(!p)return null;let[k,w,ch]=p,W=f(w),x={id:++id,k,w:W,ch:new Map()};for(let [t,c]of ch){let y=obs(k,W,f(t));if(x.ch.has(y))throw Error('equivariance');x.ch.set(y,map(c,f))}return x;}
 let Base=map(P(side),x=>x);let E=[Base];for(let [a,b]of [['127','271'],['129','219'],['129','291']]){
  let f=side==='B'?x=>trans(x,a,b):x=>trans(x,b,a);E.push(map(P(other),f));}
 let names=C0,ids=C0.map((_,i)=>i),wg=C0.map(weight),cnt={},memo=new Map(),sep=new Map();
 function stat(k){cnt[k]=(cnt[k]||0)+1}
 function H(C,b){let W=0,m=0;for(let i of C){W+=wg[i];m=Math.max(m,wg[i]);}return Math.max(0,(b+1)*m-W)}
 function part(C,k,w){let kk=k+'_'+w,m=sep.get(kk);if(!m){m=new Map();sep.set(kk,m)}let g=new Map();for(let i of C){let a=m.get(i);if(a===undefined)m.set(i,a=obs(k,w,names[i]));let l=g.get(a);if(!l)g.set(a,l=[]);l.push(i)}return g}
 function norm(C,P){while(P){let g=part(C,P.k,P.w);if(g.size>1)break;P=P.ch.get(g.keys().next().value)??null;}return P}
 function worth(C,b,P,M){let h=H(C,b);if(b<1||C.length===1||!P)return [h,null];P=norm(C,P);if(!P)return [h,null];let kk=P.id+'/'+b+'/'+M+'/'+C.join(',');if(memo.has(kk))return memo.get(kk);let k=P.k,w=P.w,W=w.length,fee=1+((M>>W)&1);
 let v=0,ch=[];if(fee<=b)for(let [a,x]of part(C,k,w)){let[t,tr]=worth(x,b-fee,P.ch.get(a),M|1<<W);v+=t;if(tr)ch.push([names[x[0]],tr])}
 let z=v>h?[v,[k,w,ch]]:[h,null];memo.set(kk,z);return z}
 function pure(C,b,M,E){let best=[H(C,b),null];for(let p of E){let v=worth(C,b,p,M);if(v[0]>best[0])best=v;}return best}
 function mix(C,b,M,E,depth,baseValue){let best=baseValue??pure(C,b,M,E);if(depth===0||C.length<2||b<=1)return best;let PR=E.map(p=>norm(C,p));let men=new Map();let add=(p)=>{if(p)men.set(p.k+'_'+p.w,[p.k,p.w]);};PR.forEach(add);
 let long=C.filter(i=>names[i].length===9),short=C.filter(i=>names[i].length===7);if(long.length>1&&short.length>1){let ll=norm(long,E[1]),ss=[norm(short,E[2]),norm(short,E[3])];add(ll);ss.forEach(add);
 for(let s of ss)if(ll&&s&&ll.k===s.k&&ll.w.length===s.w.length){let words=[''];for(let i=0;i<s.w.length;i++)words=words.flatMap(z=>[...new Set([ll.w[i],s.w[i]])].map(c=>z+c));for(let w of words)add({k:s.k,w});}}
 const W=C.reduce((a,i)=>a+wg[i],0);
 for(let[k,w]of men.values()){let f=1+((M>>w.length)&1),m=M|1<<w.length;if(b<f||(b-f)*W<=best[0])continue;let g=part(C,k,w);if(g.size<2)continue;stat('native_queries');let ch=[],v=0;
 for(let [y,x]of g){let ep=PR.map(p=>p&&p.k===k&&p.w===w?(p.ch.get(y)??null):p);let [s,tr]=depth===1?pure(x,b-f,m,ep):mix(x,b-f,m,ep,depth-1);v+=s;if(tr)ch.push([names[x[0]],tr]);}
 if(v>best[0])best=[v,[k,w,ch]];}return best;}
 function go(C,b,M,P,E){let E0=E.map(p=>norm(C,p)), start=worth(C,b,P,M);if(!P||C.length===1||b<2)return mix(C,b,M,E0,Math.min(1,level),start);
 let k=P.k,w=P.w,f=1+((M>>w.length)&1),m=M|1<<w.length;let ch=[],v=0;
 for(let[y,x]of part(C,k,w)){let ep=E0.map(p=>p&&p.k===k&&p.w===w?(p.ch.get(y)??null):p);let[s,tr]=go(x,b-f,m,P.ch.get(y),ep);v+=s;if(tr)ch.push([names[x[0]],tr]);}
 if(v>start[0])start=[v,[k,w,ch]];
 // Depth two is reserved for substantive public cells; small subtrees keep individual native probe offers.
 return mix(C,b,M,E0,C.length>=15?level:1,start);}
 let Cgroups=part(ids,Base.k,Base.w),ch=[],report={};for(let[y,x]of Cgroups){let p=Base.ch.get(y),E0=E.map(p=>p.k===Base.k&&p.w===Base.w?p.ch.get(y):p);memo.clear();sep.clear();let [v,tr]=go(x,7,896,p,E0);if(tr)ch.push([names[x[0]],tr]);report[y]=v;console.error(side,y,x.length,v);}
 let result=[Base.k,Base.w,ch],v=score(C0,8,768,result);if(v!==Object.values(report).reduce((a,b)=>a+b,0))throw Error('score');
 fs.writeFileSync(OUT+'/'+side+'.best.json',JSON.stringify(result)+'\n');fs.writeFileSync(OUT+'/'+side+'.mix.json',JSON.stringify({v,report,cnt})+'\n');console.error(side,'all',v,cnt);}
