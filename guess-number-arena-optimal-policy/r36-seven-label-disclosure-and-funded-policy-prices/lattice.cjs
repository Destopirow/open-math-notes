'use strict';
const {E,T}=require('./targets.cjs'),fs=require('fs'),A=require('node:assert/strict');
const rows=(f)=>fs.readFileSync(f,'utf8').trim().split('\n').filter(Boolean);
const all=127,L=T.labels, wt=L.map((_,i)=>T.S.filter(x=>x[2]===i).length),V={},G={},flat={},part=[],ids=new Map(),sum=a=>a.reduce((x,y)=>x+y,0);
const rank=m=>m?1+rank(m&(m-1)):0,pop=m=>sum(wt.map((w,i)=>m>>i&1?w:0)),delta=m=>pop(m)-Math.max(...wt.map((w,i)=>m>>i&1?w:0));
function parts(m,p){if(!m){part.push([...p]);return;}for(let s=m;s;s=s-1&m)if(s&(m&-m))parts(m^s,[...p,s]);}parts(all,[]);A.equal(part.length,877);
for(let b of [3,4,5,6]){let v=V[b]=[],g=G[b]=[],f=flat[b]=[];for(let l of rows('records/coarse'+b+'.tsv')){let x=l.split(' '),[m,n,bb,vv]=x.slice(0,4).map(Number),p=JSON.parse(x.slice(6).join(' ')),S=T.S.filter(z=>m>>z[2]&1).map(z=>z[0]);A.equal(bb,b);A.equal(S.length,n);let sig=E.signed(S,b,992,p);A.equal(sig[0],vv);A.equal(E.score(S,b,992,p),vv);let clean=true;E.score(S,b,992,p,(cc,bb,mm,pp,vv)=>{if(!pp&&cc.length!==1)clean=false;});v[m]=vv;g[m]=clean;f[m]=p;}A.equal(v.filter(x=>x!==undefined).length,127);}
const id=p=>p.join('.');for(let p of part)ids.set(id(p),p);
const score=(p,b)=>sum(p.map(m=>V[b][m])),error=p=>sum(p.map(delta)),refines=(p,q)=>p.every(a=>q.some(b=>(a&b)===a));
function best(P,evalf){let v=-Infinity,M=[];for(let p of P){let s=evalf(p);if(s>v){v=s;M=[];}if(v===s)M.push(p);}return {v,n:M.length,first:M[0],M};}
function meet(p,q){let blocks=[];for(let a of p)for(let b of q)if(a&b)blocks.push(a&b);return blocks;}
function join(p,q){let C=[];for(let a of [...p,...q]){let z=a;for(let j=C.length-1;j>=0;j--)if(C[j]&z){z|=C[j];C.splice(j,1);}C.push(z);}return C;}
function stats(){let o={labels:L,masses:wt};o.Y={};for(let b of [3,4,5,6]){let y=o.Y[b]={};y.byK=[];for(let k=1;k<=7;k++){let z=best(part.filter(p=>p.length===k),p=>score(p,b));y.byK.push([k,z.v,z.n,z.first]);}y.nonclean=V[b].map((v,m)=>!G[b][m]?m:null).filter(v=>v!=null);if(b!==3)y.nonaffine=V[b].map((v,m)=>v!==V[b-1][m]+pop(m)?m:null).filter(v=>v!=null);}
o.byE=[];for(let e of new Set(part.map(error))){let P=part.filter(p=>error(p)===e),z=best(P,p=>score(p,5)),z0=best(P,p=>-score(p,5));o.byE.push([e,P.length,-z0.v,z.v,z0.first,z.first]);}o.byE.sort((a,b)=>a[0]-b[0]);
let vmax=-1e9,vmin=1e9,ex=[],eg=[],pos=0,neg=0,zero=0;for(let i=0;i<part.length;i++)for(let j=i+1;j<part.length;j++){let p=part[i],q=part[j],m=meet(p,q),n=join(p,q),defect=score(p,5)+score(q,5)-score(m,5)-score(n,5);if(defect>vmax){vmax=defect;ex=[p,q,m,n].map(a=>[a,score(a,5)]);}if(defect<vmin){vmin=defect;eg=[p,q,m,n].map(a=>[a,score(a,5)]);}if(defect>0)pos++;else if(defect<0)neg++;else zero++;}o.latticeDefects={pos,neg,zero,vmin,eg,vmax,ex};
let b=5,ds=[];for(let m=1;m<127;m++){let z=best(part.filter(p=>p.length===2&&p.includes(m)),p=>score(p,5));if(!z.M.length)throw Error('bipartition');ds[m]=z.v;}
o.optimallyNested=[];let bests=Array.from({length:7},(_,j)=>best(part.filter(p=>p.length===j+1),p=>score(p,5)).M);for(let i=1;i<7;i++)o.optimallyNested.push([i,i+1,bests[i-1].flatMap(p=>bests[i].filter(q=>refines(q,p))).length]);o.adaptive={};
const choose=(m,b,d,force=false)=>{let best={score:force?-1e9:V[b][m],tree:m};if(d&&rank(m)>1){for(let a=m-1&m;a;a=a-1&m){if(!(a&(m&-m)))continue;let x=choose(a,b-1,d-1),y=choose(m^a,b-1,d-1),v=x.score+y.score;if(v>best.score)best={score:v,tree:[x.tree,y.tree]};}}return best;};for(let d=1;d<=2;d++)o.adaptive[d]={optional:choose(127,5,d),required:choose(127,5,d,true)};
o.blockSaturation={};for(let b of [3,4,5,6]){let clean=Array.from({length:127},(_,j)=>j+1).filter(m=>G[b][m]||(b<6&&V[b+1][m]===V[b][m]+pop(m)&&G[b+1][m]&&E.signed(T.S.filter(z=>m>>z[2]&1).map(z=>z[0]),b,992,flat[b+1][m])[0]===V[b][m]));o.blockSaturation[b]=clean.length;}return o;}
if(require.main===module)console.log(JSON.stringify(stats(),null,2));module.exports={rows,stats,score,error,part,L,wt,V,G,flat,pop,delta,refines,best};
