
// Supply audit-only pinned team inputs described in same-stem markdown.
// "sink" must persist each signed shard; it has no power to change the proof.
async function runCoverage({oldSource,oldGroups,manifest8,sky,nativeSource,sink=async()=>{}}){
 const gate=21320158000000;
 if(oldGroups.length!==477||oldGroups.reduce((a,b)=>a+b.count,0)!==24310)throw Error("ancestor coverage");
 const key=o=>o.p.join()+"/"+o.A.join(), group=oldGroups.filter(o=>o.max>=gate), chosen=new Set(group.map(key));
 if(chosen.size!==58||group.reduce((a,b)=>a+b.count,0)!==6783)throw Error("strict admission");
 const manifest={8:manifest8.map(({p,groups})=>({p,groups:groups.filter(({A})=>chosen.has(key({p,A})))})).filter(g=>g.groups.length)};
 if(manifest[8].reduce((a,b)=>a+b.groups.length,0)!==58)throw Error("manifest join");
 const needle="let b=8- +(u===9),M=(1<<9)|(1<<u),A=[],B=[],L=[];";
 if(nativeSource.split(needle).length!==2)throw Error("native physical fee splice");
 const CUT=new Function("module",nativeSource.replace(needle,"let b=8- +(u===8),M=(1<<8)|(1<<u),A=[],B=[],L=[];")+";return CUT;")({});
 const Fn=Object.getPrototypeOf(async function(){}).constructor;
 const stat={oldAdmit:0,skipped:0,native:0,finalNative:0,nong:0,calls:[0,0,0,0,0],unique:[0,0,0,0,0]};
 let R=[],blocks=[],C=[],escapes=[],seen=new Set;
 await new Fn("sky","manifest","CAP","CAP7","CAP43","TAX","PRECISE","UNIFORM","CUT","GATE","SCOPE","RECORD","STAT","CERT","MAXDEPTH",adaptiveRoute(oldSource))(sky,manifest,614741430516n,270409302672n,429175290192n,550000n,false,true,CUT,gate,()=>true,async o=>{
   const k=key(o),h=group.find(v=>key(v)===k);if(!h||seen.has(k)||o.count!==h.count)throw Error("group join");seen.add(k);
   const row={p:o.p,A:o.A,n:o.count,max:o.max,win:o.win,old:h.max};R.push(row);blocks.push(row);
   if(R.length%8===0||R.length===58){await sink({upto:R.length,part:blocks,stat:JSON.parse(JSON.stringify(stat)),rows:C,escapes:escapes.length});blocks=[];C=[];}
 },stat,(v,p,A,b,ok,k)=>{const x=[v.join(""),b,ok,k];C.push(x);if(!ok)escapes.push([p.join(),A.join(),...x]);},4);
 if(seen.size!==58||R.reduce((a,b)=>a+b.n,0)!==6783)throw Error("incomplete");
 const inherited=Math.max(...oldGroups.filter(o=>!chosen.has(key(o))).map(o=>o.max));
 return {R,stat,escapes,inherited,max:Math.max(inherited,...R.map(o=>o.max))};
}