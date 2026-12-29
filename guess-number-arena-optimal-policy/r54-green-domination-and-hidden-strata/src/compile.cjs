// Finite stock-aware compiler. On each fixed true posterior retain one literal per feasible width
// that induces exactly the template partition (possibly relabelled on that particular node).
const fs=require('fs'),path=require('path'),A=require('../inputs/native.cjs'),r=path.resolve(__dirname,'..'),ga=process.argv[2],pfile=process.argv[3],out=process.argv[4],P=JSON.parse(fs.readFileSync(pfile)),W=JSON.parse(fs.readFileSync(r+'/inputs/names.json')),s={'7':ga[7],[ga[7]]:'7'},U=W.map(t=>t.length===7?t:[...t].map(d=>s[d]||d).join('')).sort(),M0=768;
const ar=Array.from({length:10},()=>new Map());function put(k,q){ar[q.length].set(k+':'+q,[k,q])}
function pool(p){if(!p)return;put(p[0],p[1]);for(let [_,c]of p[2])pool(c)}
pool(P);pool(JSON.parse(fs.readFileSync(r+'/inputs/r52-native.json')));for(let w=1;w<=9;w++){let qs=new Set();if(w<=3)for(let i=0;i<10**w;i++)qs.add(String(i).padStart(w,'0'));else for(let i=0;i<10;i++){qs.add(String(i).repeat(w)); for(let j=0;j<10;j++)if(i!==j)for(let at=0;at<w;at++)qs.add(String(i).repeat(at)+String(j)+String(i).repeat(w-at-1));}
for(let q of qs)for(let k of [...(w===1?[128]:Array.from({length:w-1},(_,i)=>129+i)),137,138,...(w===1?[]:[139])])put(k,q)}
let pools=ar.map(m=>[...m.values()]),worlds=U.length;
function hold(C,b){let W=0,m=0;for(let t of C){let w=A.weight(t);W+=w;m=Math.max(m,w)}return Math.max(0,(b+1)*m-W)}
let trial=0,n=0,ct={},lim=process.env.SMALL_ONLY?Number(process.env.SMALL_ONLY):30;
const shortcap=(k,q)=>k===137||k===138?q.length+1:k===139?(q.length<=2?2:Infinity):q.length===1?2:(1+k-128)*(q.length+1-(k-128));
function compile(C,p){
 if(!p)return {C,ch:[],W:C.reduce((s,t)=>s+A.weight(t),0),maxW:Math.max(...C.map(A.weight)),memo:new Map()};
 let [k,q,child]=p, parts=A.parts(C,k,q),by=new Map(child.map(([t,v])=>[A.obs(k,q,t),v])),g=[...parts],K=g.length;let r=new Map(g.map(([v,c],i)=>[v,i])),buckets=C.map(t=>r.get(A.obs(k,q,t))),arms=Array(10).fill(null);arms[q.length]=[k,q];n++;
 // First one representative from each target cell, then all other names. This is only a performance shortcut.
 let order=g.map(z=>z[1][0]),seen=new Set(order);order.push(...C.filter(t=>!seen.has(t)));let tags=order.map(t=>r.get(A.obs(k,q,t)));
 if(C.length<=lim)for(let w=1;w<=9;w++)if(!arms[w]){
  for(let [bk,bq]of pools[w]){if(shortcap(bk,bq)<K)continue;trial++;let ok=true,images=[],ons=new Set();for(let j=0;j<order.length;j++){let b=A.obs(bk,bq,order[j]),x=tags[j];if(j<K){if(ons.has(b)){ok=false;break}ons.add(b);images[x]=b;}else if(images[x]!==b){ok=false;break}}
   if(ok){arms[w]=[bk,bq];break;}}
 }
 let nr=arms.filter(Boolean).length;ct[nr]=(ct[nr]||0)+1;
 return {C,k,q,arms,ch:g.map(([v,z])=>compile(z,by.get(v))),W:C.reduce((s,t)=>s+A.weight(t),0),maxW:Math.max(...C.map(A.weight)),memo:new Map()};
}
const root=compile(U,P),profile={};let states=0;
function opt(node,b,M){let key=M*16+b;if(node.memo.has(key))return node.memo.get(key);states++;let best=Math.max(0,(b+1)*node.maxW-node.W),choice=0;
 if(node.arms)for(let w of [node.q.length,...Array.from({length:9},(_,i)=>i+1).filter(i=>i!==node.q.length)])if(node.arms[w]){
 let bb=b-1-((M>>w)&1);if(bb<0||bb*node.W<=best)continue;let v=0;for(let t of node.ch)v+=opt(t,bb,M|(1<<w))[0];if(v>best){best=v;choice=w}}
 let V=[best,choice];node.memo.set(key,V);return V}
function material(node,b,M){let [score,w]=opt(node,b,M);if(!w)return null;let [k,q]=node.arms[w],bb=b-1-((M>>w)&1),mm=M|(1<<w);if(w!==node.q.length){let tag=node.q.length+'->'+w;profile[tag]=(profile[tag]||0)+1}
 return [k,q,node.ch.map(t=>[t.C[0],material(t,bb,mm)]).filter(z=>z[1])]}
let [score]=opt(root,8,M0),plan=material(root,8,M0),orig=A.signed(U,8,M0,P),signed=A.signed(U,8,M0,plan);if(signed[0]!==score||A.score(U,8,M0,plan)!==score)throw Error('invalid');
fs.writeFileSync(out+'.plan.json',JSON.stringify(plan)+'\n');let res={ga,lim,pool_sizes:pools.map(p=>p.length),trial,n,eligible_counts:ct,states,reencoded:profile,original_signed:orig,compiled_signed:signed,score};fs.writeFileSync(out+'.json',JSON.stringify(res,null,2)+'\n');console.log(res);
