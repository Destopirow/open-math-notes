
// Exact companion drivers for the L4/L5 and Y9 gate-band replay. Only clean mathematical inputs.
function lDelta({source,native,sky}){
 const a="if(k===10){admit++;gcount++;",b="gmax=Math.max(gmax,alt);observed+=row.length;";
 if(source.split(a).length!==2||source.split(b).length!==2)throw Error("old shape");
 source=source.replace(a,"if(k===10){if(cap+v>=OLDGATE){OLDHIT[m]=(OLDHIT[m]??0)+1;return;}admit++;gcount++;let idx=DELTA.length;DELTA.push([m,q,A.join(''),cap+v]);").replace(b,"DELTA[idx].push(alt);gmax=Math.max(gmax,alt);observed+=row.length;");
 const DELTA=[],OLDHIT={},gate=21320158000000,oldGate=21320718000000;
 const f=new Function("raw","skyData","OLDGATE","DELTA","OLDHIT",source)(native,sky,oldGate,DELTA,OLDHIT);
 const results=[f(4,[375000,250000,200000,100000,10000],gate),f(5,[375000,80000,80000,80000,10000,0],gate)];
 if(OLDHIT[4]!==144||OLDHIT[5]!==7920||DELTA.length!==240||results[0].admit!==0||results[1].full!==21032991879069||results.some(o=>!o.proved))throw Error("L4/L5 band");
 return {DELTA,OLDHIT,gate,oldGate,results};
}
async function y9Delta({fast,engine,native,bank,ledger,record=async()=>{}}){
 const f=new Function(fast.replaceAll("21320718000000","21320158000000")+";return y9Replay;")();
 const phase=f(engine,native,bank,ledger,true), old=21320718000000n;
 const band=phase.A.A.filter(o=>BigInt(o.u)<old);
 if(phase.A.physical!==33324||phase.T.physical!==672||phase.A.A.length-band.length!==14704||band.length!==113)throw Error("named band admission");
 await record("band",{band,physical:phase.A.physical,T:phase.T.top});
 const out=f(engine,native,bank,ledger,{T:phase.T,A:{...phase.A,A:band}});
 const key=o=>o.pt.join()+"/"+o.e9+"/"+o.pre.join(""), named=new Set(band.map(key));
 if(named.size!==113||out.meet.length!==113||new Set(out.meet.map(key)).size!==113||out.meet.some(o=>!named.has(key(o)))||BigInt(out.peak)>=21320158000000n)throw Error("Y9 physical identity band closure");
 return out;
}