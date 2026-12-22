// Team mathematical inputs only. Supply frozen parsed exact object, 97 fixed ledger pairs, and arrays of the 6 parsed BASE / MEET fragments.
function verify(E,ledger,A,B){
const gate=21402844000000n, groups=new Map();
function enumerate(p,n){if(p.length===9){const v=[...p,n],key=v.filter(Boolean).sort((a,b)=>a-b).join()+":"+n; if(!groups.has(key))groups.set(key,new Set);groups.get(key).add(v.join());return;}for(let i=0;i<=n;i++)enumerate([...p,i],n-i);}
enumerate([],9);
const key=x=>x.pt.join()+":"+x.e9;
function count(G){return G.reduce((a,x)=>a+groups.get(key(x)).size,0);}
const pairs=new Map(ledger), hi=new Set([...pairs].filter(([,u])=>BigInt(u)>=gate).map(([k])=>k)), Ro=new Set(E.reopened.groups.map(key)), Tw=new Set(E.tied.groups.map(key));
if(pairs.size!==97||groups.size!==97||[...groups].some(([k])=>!pairs.has(k))||hi.size!==32||[...Ro,...Tw].some(k=>!hi.has(k))||[...Ro].some(k=>Tw.has(k))||Ro.size!==28||Tw.size!==4)throw Error("group coverage");
let seen=new Set(),lo=Infinity,old=0,peak=0;if(A.length!==6||B.length!==6)throw Error("slices");
for(let i=0;i<6;i++){if(A[i].length!==B[i].length)throw Error("length");for(let j=0;j<A[i].length;j++){
 const v=A[i][j],w=B[i][j],k=key(v),p=v.pre.join();
 if(!Ro.has(k)||!groups.get(k).has(p)||p!==w.pre.join()||k!==key(w)||seen.has(p)||BigInt(v.u)<gate||BigInt(w.u)>=gate)throw Error("identity or gate");
 seen.add(p);lo=Math.min(lo,+v.u);old=Math.max(old,+v.u);peak=Math.max(peak,+w.u);}}
return {groups:groups.size,physical:[...groups.values()].reduce((a,s)=>a+s.size,0),admitted:seen.size,reopened:count(E.reopened.groups),tied:count(E.tied.groups),lo,old,peak,inherited:[...pairs].filter(([k])=>!hi.has(k)).reduce((a,[,x])=>BigInt(x)>BigInt(a)?x:a,"0")};}
if(typeof module!=="undefined")module.exports=verify;
