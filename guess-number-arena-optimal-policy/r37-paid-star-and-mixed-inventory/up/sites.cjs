'use strict';
const {E,rd,C,P,step}=require('./targets.cjs');
let occ=new Map(), menu={};const norm=S=>S.slice().sort().join('|');
function walk(d,S,p,b,M,path){if(b<5||!p)return;if(b===5){if(S.length<7||S.length>47||(M&960)!==960||S.some(t=>E.weight(t)>2))return;let key=norm(S)+'@'+M,z=occ.get(key)||{S,M,sites:[]};z.sites.push({d,path,v:E.signed(S,b,M,p),p});occ.set(key,z);return;}let g=E.parts(S,...p.slice(0,2)),mp=new Map(p[2].map(([t,u])=>[E.obs(...p.slice(0,2),t),u]));for(let[y,T]of g)walk(d,T,mp.get(y),b-1-(M>>p[1].length&1),M|1<<p[1].length,path.concat([[p[0],p[1],y]]));}
function setup(){let C0=C;menu.kept={S:C,b:8,M:768,p:P};for(let [n,y,q] of [[1132,1,'280584'],[1259,11,'825264']]){let [S,p,b,M]=step(C,P,8,768,y),pa=rd('basis/'+n+'-'+q+'.json');menu['a'+n]={S,p:pa,b,M};}
for(let[d,a]of Object.entries(menu))walk(d,a.S,a.p,a.b,a.M,[]);}
setup();let ar=[...occ.values()].sort((a,b)=>a.S.length-b.S.length||norm(a.S).localeCompare(norm(b.S))||a.M-b.M);
for(let [i,a]of ar.entries()){a.id='p'+String(i).padStart(3,'0');a.old=Math.max(...a.sites.map(x=>x.v[0]));}
if(require.main===module){for(let d in menu){let v=ar.flatMap(x=>x.sites.filter(y=>y.d===d).map(y=>[y,x]));console.log(d,v.length,v.reduce((s,[y,x])=>s+x.S.length,0),v.reduce((s,[y,x])=>s+y.v[0],0),v.filter(([y,x])=>y.v[2]||y.v[3]).length);}console.log('ar',ar.length,'groups',ar.reduce((s,z)=>(s[z.M]=(s[z.M]||0)+1,s),{}));}
module.exports={menu,ar,walk,norm};
