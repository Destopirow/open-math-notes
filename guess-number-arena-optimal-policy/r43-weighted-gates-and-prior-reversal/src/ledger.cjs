const fs=require('fs'),A=require('node:assert/strict'),E=require('../inputs/native.cjs'),J=p=>JSON.parse(fs.readFileSync(p)),p0=J('inputs/installed-1507.json'),names=J('inputs/names-1507.json');
let original=J('inputs/ledger.json'),pol=p0,stages={};
function graft(C,p,path,newP){if(!path.length)return newP;let [k,q,ch]=p,y=path[0],g=E.parts(C,k,q).get(y),kids=ch.slice(),i=ch.findIndex(([t])=>E.obs(k,q,t)===y);A(i>=0);kids[i]=[kids[i][0],graft(g,kids[i][1],path.slice(1),newP)];return [k,q,kids];}
function read(p){return fs.readFileSync(p,'utf8').trim().split('\n').map(l=>{let m=/^fee ([12]) (\d+) (\d+) (.*)$/.exec(l);A(m);return [+m[1],+m[2],+m[3],JSON.parse(m[4])];});}
for(let y of [11,20]){let {C,b,M,pol:pp}=J('work/s'+y+'.json'),[k,q]=pp,gs=E.parts(C,k,q),groups=[],trees=[[],[],[]],sums=[0,0,0],pairs=[];
 for(let[r,g]of gs){let a='work/h'+y+'-'+g[0];let f=['h11-206518437','h20-806147523'].includes(a.slice(5))?'exact':['h11-106527438','h11-206517438','h20-806123457','h20-806142735'].includes(a.slice(5))?'full':'sol';
 let row=read(a+'.'+f);if(a==='work/h11-3065184'){A.equal(row[1][1],9);row[1][3]=[137,'22222',[]];}for(let [j,l,h,p]of row){A.equal(l,h);if(p)A.equal(1+(992>>p[1].length&1),j);A.equal(E.score(g,5,992,p),l);A.equal(E.signed(g,5,992,p)[0],l);}
 let z=[row[0],row[1],row[+(row[1][1]>row[0][1])]];for(let j=0;j<3;j++){sums[j]+=z[j][1];if(z[j][3])trees[j].push([g[0],z[j][3]]);}
 let mass=g.reduce((a,t)=>a+E.weight(t),0);groups.push({reply:r,head:g[0],n:g.length,mass,fresh:z[0][1],paid:z[1][1],optimalFee:z[0][1]==z[1][1]?'tie':z[0][1]>z[1][1]?'fresh':'paid'});pairs.push([mass,z[0][1],z[1][1]]);
 }
 const sig=trees.map(v=>E.signed(C,b,M,[k,q,v]));A.deepEqual(sig.map(z=>z[0]),sums);const best=[k,q,trees[2]];pol=graft(names,pol,[11,y],best);let mp=new Map([[0,0]]);for(let[n,f,p]of pairs){let next=new Map;for(let[m,z]of mp)for(let[a,v]of [[0,f],[n,p]])next.set(m+a,Math.max(next.get(m+a)??-1e6,z+v));mp=next;}
 const fixedFeeFrontier=[...mp].sort((a,b)=>a[0]-b[0]);stages[y]={k,q,groups,sums,signed:sig,fixedFeeFrontier,optimalPaidMass:fixedFeeFrontier.filter(v=>v[1]==sums[2]).map(v=>v[0])};}
const before=E.signed(names,8,768,p0),after=E.signed(names,8,768,pol);A.deepEqual(before,original.after[0]);A.deepEqual(after,[5715,1507,0,0]);A.equal(stages[11].sums[2],358);A.equal(stages[20].sums[2],305);let delta=after[0]-before[0];A.equal(delta,2);
fs.writeFileSync('work/installed-1507.json',JSON.stringify(pol)+'\n');console.log(JSON.stringify({before,after,others:original.after.slice(1),delta,candidate:[original.global[0]+delta,original.global[1]],fixed4:original.fixed4,stages})); 
