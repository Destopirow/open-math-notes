
function run50(source,flags,G,J,banks,centers,memo){
let fi=source.fi,F=flags[fi].A.concat(flags[fi].T.map(x=>x+128)),stats={proj:0,profiles:0,unique:0,nodes:0,outerLeaves:0,centralOrientation:0,P0:0,slack:{},triangleLeaves:0,dirLeaves:0,tilePass:0,acceptedOrient:0,yes:0,byC:{}},positive=[];
for(let [id,B,map]of source.a){if(id!==50)continue;stats.proj++;
for(let rec of J.filter(r=>r.i===id))for(let p of rec.profiles){
let x=chartRecord(F,B,map,G[id].A,p);if(x.span.length!==32)throw Error('full W span');let chart=x.chart.map(({K,B})=>({K,B})),key=rec.j+':'+JSON.stringify([x.chart,p.arrays[0],p.arrays[1],p.arrays[2][0]]),v=memo.get(key);stats.profiles++;
if(!v){
let data={centralOrientation:0,P0:0,slack:{},triangleLeaves:0,dirLeaves:0,tilePass:0,patterns:[]};
let acc=M=>{if(M.some(d=>d<0)||new Set(M).size!==32)throw Error('orientation');let mapped=Array.from({length:8},()=>[]);for(let q of x.chart)mapped[q.i]=q.B.map(d=>M[d]);let ps=centers[rec.j].central(mapped);if(ps.length)data.centralOrientation++;let success=false;
for(let z of ps){if(z.rmin+z.slack!==p.arrays[2][0])throw Error('R mass');data.P0++;data.slack[z.slack]=(data.slack[z.slack]||0)+1;let t=centers[rec.j].pack(mapped,p,z.min,z.slack);data.triangleLeaves+=t.triangleLeaves;data.dirLeaves+=t.dirLeaves;data.tilePass+=t.tilePass;if(t.patterns.length){success=true;for(let a of t.patterns)data.patterns.push({basis:[M[1],M[2],M[4],M[8],M[16]],P0:z.P,D:a.D,active:a.active,shifts:a.shifts})}}
return success};
let q=banks[rec.j].solve(chart,true,acc);v={...q,...data};memo.set(key,v);stats.unique++;stats.nodes+=v.nodes;stats.outerLeaves+=v.leaves;stats.centralOrientation+=v.centralOrientation;stats.P0+=v.P0;for(let [k,n]of Object.entries(v.slack))stats.slack[k]=(stats.slack[k]||0)+n;stats.triangleLeaves+=v.triangleLeaves;stats.dirLeaves+=v.dirLeaves;stats.tilePass+=v.tilePass;stats.acceptedOrient+=v.accepted;
}
if(v.yes){stats.yes++;stats.byC[rec.j]=(stats.byC[rec.j]||0)+1;positive.push({fi,B,map,j:rec.j,p,chart:x.chart,span:x.span,patterns:v.patterns})}
}}
return {fi,stats,positive}
}
