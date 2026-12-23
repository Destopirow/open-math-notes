// Standalone static mathematics; no player, evaluator or venue code.
function rFan(w){const out=new Set;for(let x=0;x<1<<(w-1);x++){let a=[],r=0;for(let i=0;i<w;i++){if(x>>i&1)r++;else if(r){a.push(r);r=0;}}out.add(a.sort().join());}return out.size;}
const widths=[1,2,3,4,5,6,7,8,9],R=widths.map(rFan),G=widths.map(w=>w===1?2:(1+Math.floor(w/2))*(1+Math.ceil(w/2))),F=widths.map((w,i)=>Math.max(R[i],G[i],w+1));
function row(mask){let ans=1;for(let j=0;j<9;j++){if(mask>>j&1){ans=Math.max(ans,F[j]);continue;}
 let B=Math.max(1,...F.filter((_,k)=>k!==j&&!(mask>>k&1)));
 for(let [mode,q] of [["R",R[j]],["G",G[j]],["L/Y",j+2]]){
   let r=q*B;
   if(mode==="G"&&j===7)r=22*B+Math.min(B,2)+Math.min(2*B,33);
   if(mode==="G"&&j===8)r=27*B+Math.min(3*B,3);
   if(mode==="R"&&j===8)r=Math.max(26*B,27*B,25*B+Math.min(5*B,19),25*B+Math.min(3*B,66),25*B+Math.min(4*B,24));
   ans=Math.max(ans,r);
 }
 }return ans;}
const maskTable=Array.from({length:512},(_,m)=>row(m));
function nearMiss(q){
 const out=[];for(let miss=0;miss<8;miss++){
   const a=new Map,b=new Map;let good=true,seen=false;
   for(let i=0;i<8;i++)if(i!==miss){let u=q[i],v=q[i+1];
    if(u===q[miss]&&v===q[miss+1])seen=true;
    if(u===v||a.has(u)&&a.get(u)!==v||b.has(v)&&b.get(v)!==u){good=false;break;}a.set(u,v);b.set(v,u);
   }
   if(!good||seen)continue;
   for(let u of a.keys()){let t=u;const path=new Set();while(a.has(t)){if(path.has(t)){good=false;break;}path.add(t);t=a.get(t);}if(!good)break;}
   if(good)out.push(miss);
 }return out;}
const by={},q=[0];let total=0;
function gen(m){if(q.length===9){
 total++;let ms=nearMiss(q),labels=new Set(ms.map(i=>Math.min(i,7-i))).size;
 let e=new Map,f=new Map;for(let i=0;i<8;i++){if(!e.has(q[i]))e.set(q[i],new Set);if(!f.has(q[i+1]))f.set(q[i+1],new Set);e.get(q[i]).add(q[i+1]);f.get(q[i+1]).add(q[i]);}
 let cyc=m<8&&e.size===m+1&&f.size===m+1&&[...e.values(),...f.values()].every(s=>s.size===1);
 let k=m===8?"injective":cyc?"cycle-"+(m+1):"other-repeat";const x=by[k]??(by[k]=[0,0,0]);x[0]++;x[1]=Math.max(x[1],labels);x[2]=Math.max(x[2],ms.length);return;}
 for(let x=0;x<=m+1;x++){q.push(x);gen(Math.max(x,m));q.pop();}}
gen(0);
if(total!==21147||Math.max(...maskTable)!==695)throw Error("scope");
console.log(JSON.stringify({R,G,maskTable,total,by}));
