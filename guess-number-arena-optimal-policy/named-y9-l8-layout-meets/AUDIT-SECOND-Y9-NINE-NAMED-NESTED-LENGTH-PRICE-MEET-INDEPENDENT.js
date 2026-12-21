
function check(src,ker,SKY,M){
function edit(s,a,b){if(s.split(a).length!==2)throw Error(a);return s.replace(a,b);}
function run(s,selected){let q;
 s=edit(s,"&&pre.every((c,i)=>c===x.pre[i])","&&(!x.pre||pre.every((c,i)=>c===x.pre[i]))");
 s=edit(s,"pins,SAFE,[],A,ablation);","pins,SAFE,selection,A,ablation,CUT);");
 s=edit(s,"'REPORT','NO_THIN',full","'REPORT','NO_THIN','CUT',full");
 s=edit(s,"safe:String(safe),gates:A.length","safe:String(safe),gates:A.length,A");
 new Function("require","process","selection","CUT","console",s)(name=>{if(name!=="node:fs")throw Error(name);return{readFileSync:(x)=>SKY[Number(x)]};},{argv:["node","clean","0","1","2"]},selected,CUT,{log:x=>q=JSON.parse(x)});
 return q;
}
let CUT=new Function("module",ker+";return CUT;")({});
let selected=[0,1,2,3].map(e9=>({e9,pt:[1,1,1,1,2,3]}));
let OLD=run(src,selected),gate=21451037841494n, picked=OLD.A.filter(x=>BigInt(x.u)>gate), old13=OLD.A.filter(x=>BigInt(x.u)>=21450000000000n);
if(OLD.physical!==6300||OLD.groups!==4||old13.length!==13||picked.length!==9)throw Error(JSON.stringify([OLD.physical,old13.length,picked.length]));
if(old13.some(r=>!M.oldLedger.A.some(k=>k.pre.join()===r.pre.join()&&k.u===r.u)))throw Error("old mismatch");
let upd=edit(src,"q=-price,lr=-price,n1=pre.reduce","q=-price,lr=-price,HIS=counts.map((M,k)=>M.get(pre[k])[r]),n1=pre.reduce");
upd=edit(upd,"let v=t+TAX*B(short);if(v>lr)lr=v;","let v=t+TAX*B(short),nw=B(CUT(HIS,a,u))*D0-price;if(nw<v)v=nw;if(v>lr)lr=v;");
upd=edit(upd,"function f(k,pre){if(k===10){size++;let x=C,y=C,SAVE=0n,LR=C,LOCAL=[],ax","function f(k,pre){if(!selection.some(z=>z.e9===e9&&z.pt.join()===ptype.join()&&pre.every((c,i)=>c===z.pre[i])))return;if(k===10){size++;let x=C,y=C,SAVE=0n,LR=C,LOCAL=[],ax");
// Insert actual filter in generated function via its existing SELECT argument (not lexical selection).
upd=upd.replace("if(!selection.some(z=>z.e9===e9","if(!SELECT.some(z=>z.e9===e9");
let RES=run(upd,picked);
let max=(R)=>R.reduce((a,x)=>BigInt(x.u)>a?BigInt(x.u):a,0n);
return {old:OLD.physical,gate:old13.length,above:picked.length,oldUntouched:String(max(OLD.A.filter(r=>BigInt(r.u)<=gate))),updated:RES.physical,cutOnly:String(max(RES.A)),all:RES.A.map(x=>[x.pre,x.u])};
}
