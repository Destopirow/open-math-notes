
function chartRecord(F,B,align,A,p){
function par(x){let z=0;while(x){x&=x-1;z^=1}return z}
let a=Array.from({length:8},()=>[]);for(let x of F){let q=0;for(let i=0;i<3;i++)q|=par(x&B[i])<<i;a[q].push(x)}a=align.map(i=>a[i]);if(a.some((b,i)=>b.length!==A[i]))throw Error('alignment');
let L=a.map((S,i)=>({i,B:S.map(x=>x^S[0]),K:2*p.arrays[1][i]})).filter(q=>q.B.length>=2);
L.sort((a,b)=>a.B.length-b.B.length||a.K-b.K||a.i-b.i);
let span=[0],bas=[];for(let q of L)for(let d of q.B)if(!span.includes(d)){bas.push(d);span=span.concat(span.map(x=>x^d))}
let inv=new Map(span.map((x,i)=>[x,i]));
let chart=L.map(q=>({i:q.i,K:q.K,B:q.B.map(x=>inv.get(x)).sort((a,b)=>a-b)}));
return {chart,span,bas,fibers:a}
}
function runCross(source,flags,groups,join,banks,memo,ids){
let fi=source.fi,F=flags[fi].A.concat(flags[fi].T.map(x=>x+128)),stats={};
for(let [id,B,map] of source.a){if(!ids.includes(id))continue;let st=stats[id]||(stats[id]={proj:0,profiles:0,newCharts:0,nodes:0,leaves:0,yes:0});st.proj++;
for(let rec of join.filter(r=>r.i===id))for(let p of rec.profiles){let x=chartRecord(F,B,map,groups[id].A,p),chart=x.chart.filter(q=>q.K<8*q.B.length).map(({K,B})=>({K,B}));let key=rec.j+':'+JSON.stringify(chart),v=memo.get(key);st.profiles++;
if(!v){v=banks[rec.j].solve(chart);memo.set(key,v);st.newCharts++;st.nodes+=v.nodes;st.leaves+=v.leaves}
if(v.yes)st.yes++}
}
return {fi,stats}
}
