// Inputs: pinned old mathematics blob, public 07bb92e0 CUT text, three pinned skyline texts, frozen results object. No contest implementation.
function audit(src,ker,SKY,M,E){
function edit(s,a,b){if(s.split(a).length!==2)throw Error(a);return s.replace(a,b);}
function run(s,selected){let q;
 s=edit(s,"&&pre.every((c,i)=>c===x.pre[i])","&&(!x.pre||pre.every((c,i)=>c===x.pre[i]))");
 s=edit(s,"pins,SAFE,[],A,ablation);","pins,SAFE,selection,A,ablation,CUT);");
 s=edit(s,"'REPORT','NO_THIN',full","'REPORT','NO_THIN','CUT',full");
 s=edit(s,"safe:String(safe),gates:A.length","safe:String(safe),gates:A.length,A");
 new Function("require","process","selection","CUT","console",s)(name=>{if(name!=="node:fs")throw Error(name);return{readFileSync:(x)=>SKY[Number(x)]};},{argv:["node","clean","0","1","2"]},selected,CUT,{log:x=>q=JSON.parse(x)});
 return q;
}
let cuts=0,rawCut=new Function("module",ker+";return CUT;")({});function CUT(...a){cuts++;return rawCut(...a);}
let selected=[0,1,2,3].map(e9=>({e9,pt:[1,1,1,1,2,3]}));selected.push({e9:0,pt:[1,1,1,2,4]});
let O=run(src,selected),key=r=>[r.pt.join(),r.e9,r.pre.join()].join('|');
let old=O.A.filter(r=>BigInt(r.u)>=21445001000000n),prev=old.filter(r=>r.pt.join()==="1,1,1,1,2,3"&&BigInt(r.u)>21451037841494n),ps=new Set(prev.map(key)), live=old.filter(r=>!ps.has(key(r)));
let by=(rs)=>new Map(rs.map(r=>[key(r),r.u]));
let exact=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v);
if(O.physical!==8820||O.groups!==5||old.length!==48||prev.length!==9||live.length!==39||!exact(by(old),by(M.old)))throw Error('gate');
let upd=edit(src,"q=-price,lr=-price,n1=pre.reduce","q=-price,lr=-price,HIS=counts.map((M,k)=>M.get(pre[k])[r]),n1=pre.reduce");
upd=edit(upd,"let v=t+TAX*B(short);if(v>lr)lr=v;","let v=t+TAX*B(short);if(r===0){const c=B(CUT(HIS,a,u))*D0-price;v=c<v?c:v;}if(v>lr)lr=v;");
upd=edit(upd,"function f(k,pre){if(k===10){size++;let x=C,y=C,SAVE=0n,LR=C,LOCAL=[],ax","function f(k,pre){if(!SELECT.some(z=>z.e9===e9&&z.pt.join()===ptype.join()&&pre.every((c,i)=>c===z.pre[i])))return;if(k===10){size++;let x=C,y=C,SAVE=0n,LR=C,LOCAL=[],ax");
let now=O.A.filter(r=>BigInt(r.u)>=21444427000000n),oldKey=new Set(old.map(key)),fresh=now.filter(r=>!oldKey.has(key(r)));if(now.length!==55||new Set(now.map(key)).size!==55||fresh.length!==7||!exact(by(fresh),by(E.newRows)))throw Error('new gate');let R=run(upd,fresh);
return {groups:O.groups,worlds:O.physical,old:old.length,prev:prev.map(key),live:R.physical,peak:R.A.reduce((a,x)=>BigInt(x.u)>BigInt(a.u)?x:a,R.A[0]),calls:cuts,gates:now.length,arithmetic:exact(by(R.A),by(E.replay))};}
if(typeof module!=="undefined")module.exports=audit;