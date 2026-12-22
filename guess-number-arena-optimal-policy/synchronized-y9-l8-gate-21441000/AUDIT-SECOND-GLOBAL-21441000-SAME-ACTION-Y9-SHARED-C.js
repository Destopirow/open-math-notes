// Shared C adapter; supply fixed SHA text and frozen 103 row data; no entrant/evaluator code.
module.exports=function(src,ker,SKY,Y){
function edit(s,a,b){if(s.split(a).length!==2)throw Error(a);return s.replace(a,b);}
function run(s,selected){let q;s=s.replaceAll('21520423000000n','21441001000000n');
 s=edit(s,"&&pre.every((c,i)=>c===x.pre[i])","&&(!x.pre||pre.every((c,i)=>c===x.pre[i]))");
 s=edit(s,"pins,SAFE,[],A,ablation);","pins,SAFE,selection,A,ablation,CUT);");
 s=edit(s,"'REPORT','NO_THIN',full","'REPORT','NO_THIN','CUT',full");
 s=edit(s,"safe:String(safe),gates:A.length","safe:String(safe),gates:A.length,A");
 new Function("require","process","selection","CUT","console",s)(name=>{if(name!=="node:fs")throw Error(name);return{readFileSync:(x)=>SKY[Number(x)]};},{argv:["node","clean","0","1","2"]},selected,CUT,{log:x=>q=JSON.parse(x)});
 return q;
}

let counter=0;const k=new Function("module",ker+";return CUT;")({});function CUT(...a){counter++;return k(...a);}const key=z=>z.pt+'/'+z.e9+'/'+z.pre;
const tied=[[1,1,1,6],[2,2,2,3]].flatMap(pt=>[...new Set(pt)].map(e9=>({pt,e9}))), q=run(src,tied);const pairs=new Map(Y.old.map(({pt,e9})=>[pt+":"+e9,{pt,e9}]));
const base=run(src,[...pairs.values()]);const A=base.A.filter(z=>BigInt(z.u)>=21441001000000n);const truth=new Map(Y.old.map(x=>[key(x),x.u]));
const mod=edit(edit(src,"q=-price,lr=-price,n1=pre.reduce","q=-price,lr=-price,HIS=counts.map((M,k)=>M.get(pre[k])[r]),n1=pre.reduce"),"let v=t+TAX*B(short);if(v>lr)lr=v;","let v=t+TAX*B(short);if(r===0){const c=B(CUT(HIS,a,u))*D0-price;v=c<v?c:v;}if(v>lr)lr=v;");
const pruned=edit(mod,"function f(k,pre){if(k===10){size++;let x=C,y=C,SAVE=0n,LR=C,LOCAL=[],ax","function f(k,pre){if(!SELECT.some(z=>z.e9===e9&&z.pt.join()===ptype.join()&&pre.every((c,i)=>c===z.pre[i])))return;if(k===10){size++;let x=C,y=C,SAVE=0n,LR=C,LOCAL=[],ax");const S=run(pruned,Y.old), T=new Map(Y.zero.map(x=>[key(x),x.u]));return {tied:q.physical,tiedPeak:q.top[0],baseline:base.physical,admitted:A.length,baseMatch:A.every(x=>truth.get(key(x))===x.u),cuts:S.physical,calls:counter,cutMatch:S.A.length===T.size&&S.A.every(x=>T.get(key(x))===x.u),peak:Math.max(...S.A.map(x=>+x.u))};};