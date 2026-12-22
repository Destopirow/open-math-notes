'use strict';
const fs=require("node:fs"),crypto=require("node:crypto");
const [oldPath,cutPath,s1,s2,s3,res1,res2]=process.argv.slice(2);
function pinned(p,h){const s=fs.readFileSync(p);if(crypto.createHash('sha1').update(Buffer.from('blob '+s.length+'\0')).update(s).digest('hex')!==h)throw Error('wrong public team file '+p);return s.toString('utf8');}
const src=pinned(oldPath,"4615d94236e7a47378667698faecf9a955bdfe4d"),ker=pinned(cutPath,"002c6ede887b7d8017963150dcb282aab3303eaf");
const SKY=[pinned(s1,"c6bf7e0e8f91147ffce171fc2c0469ccb51be52b"),pinned(s2,"a00c8640100d05012432b5c8f6e4a1cbef2e5997"),pinned(s3,"f67c77a0caaf96214ad557699fcac46a65ccb16a")];
const prev=JSON.parse(pinned(res1,"7b4c68e5c665f00e683fe46adcac018ea8592cf1")),prev9=JSON.parse(pinned(res2,"ef2f88d2aa49a39719184f253b1815a2013221aa"));
const B=[["u:String(u),LOCAL","u:String(u),LOCAL,LR:String(LR)"],["&&pre.every((c,i)=>c===x.pre[i])","&&(!x.pre||pre.every((c,i)=>c===x.pre[i]))"],["pins,SAFE,[],A,ablation);","pins,SAFE,SELECT0,A,ablation);"],["if(SELECT.length||u>=21520423000000n)REPORT","if(SELECT.length&&u>=21445001000000n)REPORT"],["safe:String(safe),gates:A.length","safe:String(safe),gates:A.length,A"]], N=[["q=-price,lr=-price,n1=pre.reduce","q=-price,lr=-price,rr=-price,ur=-price,HIS=counts.map((M,k)=>M.get(pre[k])[r]),n1=pre.reduce"],["if(raw>lr)lr=raw;","if(raw>lr)lr=raw;if(raw>rr)rr=raw;if(raw>ur)ur=raw;"],["let v=t+TAX*B(short);if(v>lr)lr=v;","let v=t+TAX*B(short),o=v,bb=r===0?B(CUT(HIS,a,u))*D0-price:v,sn=v;if(bb<v)v=bb;if(v>ur)ur=v;if(sn<v)v=sn;if(o>rr)rr=o;if(v>lr)lr=v;"],["LR+=lr;SAVE+=","LR+=lr;DETAIL.push([r,String(rr),String(ur),String(lr)]);SAVE+="],["function f(k,pre){if(k===10){size++;let x=C,y=C,SAVE=0n,LR=C,LOCAL=[],ax","function f(k,pre){if(SELECT.length&&!SELECT.some(z=>z.e9===e9&&z.pt.join()===ptype.join()&&pre.every((c,i)=>c===z.pre[i])))return;if(k===10){size++;let x=C,y=C,SAVE=0n,LR=C,LOCAL=[],DETAIL=[],ax"],["u:String(u),LOCAL","u:String(u),LOCAL,DETAIL,LR:String(LR)"],["'REPORT','NO_THIN',full","'REPORT','NO_THIN','CUT','NEW',full"],["pins,SAFE,[],A,ablation);","pins,SAFE,SELECT0,A,ablation,CUT,NEW);"],["safe:String(safe),gates:A.length","safe:String(safe),gates:A.length,A"]];
const gate=21444427000000n, oldOther=21444426711492n;
const key=x=>[x.pt.join(),x.e9,x.pre.join()].join('|');
function run(patch,selected,CUT){let s=src,o;
 for(let [a,b] of patch){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,b);}
 new Function("require","process","CUT","NEW","SELECT0","console",s)(name=>{if(name!=="node:fs")throw Error(name);return{readFileSync:x=>SKY[+x]};},{argv:["node","clean","0","1","2"]},CUT,()=>1e9,selected,{log:x=>o=JSON.parse(x)});
 return o;}
const groups=[0,1,2,3].map(e9=>({e9,pt:[1,1,1,1,2,3]}));groups.push({e9:0,pt:[1,1,1,2,4]});
const base=run(B.map(([a,b])=>[a,b.replace("21445001000000n",String(gate)+"n")]),groups);
const oldBase=new Map(prev.old.map(x=>[key(x),x.u]));
const newRows=base.A.filter(x=>!oldBase.has(key(x))),oldRows=base.A.filter(x=>oldBase.has(key(x)));
if(base.physical!==8820||base.groups!==5||base.A.length!==55||oldBase.size!==48||oldRows.length!==48||newRows.length!==7||oldRows.some(x=>x.u!==oldBase.get(key(x)))||new Set(base.A.map(key)).size!==55)throw Error("candidate coverage");
const previousCut=new Map(prev.replay.map(x=>[key(x),x.u]));
for(const x of prev.old){if(previousCut.has(key(x)))continue;const y=prev9.rewrites.find(y=>y.e9===x.e9&&y.pre.join()===x.pre.join());if(!y)throw Error("old named proof lost");previousCut.set(key(x),y.new);}
if(previousCut.size!==48||[...previousCut.values()].some(x=>BigInt(x)>=gate))throw Error("earlier audited replacement");
const CUT=new Function("module",ker+";return CUT;")({});let n=0;
const z=run(N,newRows,(h,w,m)=>{n++;return CUT(h,w,m);});
if(z.physical!==7||n!==252||new Set(z.A.map(key)).size!==7||z.A.some(x=>!newRows.some(y=>key(y)===key(x)))||z.A.some(x=>BigInt(x.u)>=gate)||oldOther>=gate)throw Error("new gate failed");
const peak=z.A.reduce((a,x)=>BigInt(x.u)>BigInt(a)?x.u:a,"0");
if(peak!=="21228535112900")throw Error("new cut mismatch");
console.log(JSON.stringify({physical:8820,groups:5,prior:48,live:7,pointwiseCalls:n,peak,other:String(oldOther),priorPeak:[...previousCut.values()].reduce((a,b)=>a>b?a:b),newRows:newRows.map(({pre,pt,e9,u})=>({pre,pt,e9,u})),replay:z.A.map(({pre,pt,e9,u,DETAIL})=>({pre,pt,e9,u,R0:DETAIL[0]}))}));
