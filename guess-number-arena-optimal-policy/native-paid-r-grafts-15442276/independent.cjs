'use strict';
function independent(tree,plan,prot,atlas,endgame) {
 function eq(x,y,m){if(JSON.stringify(x)!==JSON.stringify(y))throw Error(m+":"+JSON.stringify([x,y]).slice(0,1400))}
 function yes(x,m){if(!x)throw Error(m)}
 const root=[0,tree.length], u32=i=>tree[i]*16777216+tree[i+1]*65536+tree[i+2]*256+tree[i+3];
 const cached=new Map(),all="0123456789",fact=k=>k<2?1:k*fact(k-1);
 function node([i,j]){if(cached.has(i)){const n=cached.get(i);eq(n.j,j,"end mismatch");return n}let n={i,j,tag:tree[i]};if(n.tag<128){eq(j-i,3,"leaf bytes");n.id=tree[i]*65536+tree[i+1]*256+tree[i+2]}
 else{n.cut=n.tag<=136?n.tag-128:0;n.kind=n.tag<=136?"G":({137:"Y",138:"L",139:"R"})[n.tag];n.w=String(u32(i+1)).slice(1);yes(n.kind&&n.w.length>=1&&n.w.length<=9,"query");yes(n.kind!=="G"||(n.w.length===1?n.cut===0:n.cut>=1&&n.cut<n.w.length),"G legal");n.children=[];for(let p=i+5;p<j;){let key=tree[p],short=tree[p+1];let a=p+(short?2:6),b=a+(short||u32(p+2));yes(a<b&&b<=j,"branch boundary");n.children.push([key,[a,b]]);p=b;}}
 cached.set(i,n);return n}
 function support(w){return [...w].sort().join("")}
 const per=new Map();
 function permutations(s){if(per.has(s))return per.get(s);let v=[];function f(t,left){if(!left.length)v.push(t);else for(let i=0;i<left.length;i++)f(t+left[i],left.slice(0,i)+left.slice(i+1))}f("",s);per.set(s,v);return v}
 function unrank(i){let k=0,block=1;while(i>=block){i-=block;k++;block*=10-k;yes(k<=9,"rank overflow")}let left=all.replace(String(k),""),w="";for(let j=0;j<k;j++){block/=9-j;const o=Math.floor(i/block);w+=left[o];left=left.slice(0,o)+left.slice(o+1);i%=block}return w}
 const supports=[];for(let i=0;i<1024;i++){let s=[...all].filter((_,k)=>i>>k&1).join("");if(s.length<=9&&!s.includes(String(s.length)))supports.push(s)}
 function obs(kind,w,cut,t){if(kind==="Y")return [...w].filter(x=>t.includes(x)).length;if(kind==="G"){let l=0,r=0;for(let p=0;p<w.length;p++){if(w[p]!==t[p])continue;if(p<cut)l++;else r++}return cut?10*l+r:r}
 if(kind==="L"){let tails=[];for(const x of w){let p=t.indexOf(x);if(p<0)continue;let i=0;while(i<tails.length&&tails[i]<p)i++;tails[i]=p}return tails.length}
 const hist=[];for(let m=w.length;m>=2;m--){let c=0;for(let a=0;a+m<=w.length;a++){let found=false;for(let b=0;b+m<=t.length&&!found;b++){let k=0;while(k<m&&t[b+k]===w[a+k])k++;found=k===m}if(found)c++}hist.push(c)}return hist.join(",")}
 function edgeReply(n,key){if(n.kind!=="R")return key;const ones=key?key.toString(2).split("0").filter(Boolean).map(s=>s.length+1):[];const h=[];for(let m=n.w.length;m>=2;m--)h.push(ones.reduce((a,r)=>a+Math.max(0,r-m+1),0));return h.join(",")}
 function take(n,res){const z=n.children.filter(([k])=>edgeReply(n,k)===res);eq(z.length,1,"response "+n.i+" "+res);return z[0][1]}
 function pay(b,M,w){const h=1<<w.length,c=1+Number(!!(h&M));return [Math.max(0,b-c),h|M,c]}
 eq(obs("R","74817",0,"17489"),"0,0,1,3","official R illustration");eq(obs("R","1212",0,"12"),"0,0,2","duplicated starts in R");eq(obs("G","1",0,"17489"),1,"unary G");eq(obs("G","1048199",3,"17489"),21,"cut G");eq(obs("L","14789",0,"17489"),4,"official L");eq(pay(1,1<<7,"1234567"),[0,128,2],"repeat saturation");
 const graft=new Map([[5736253,"273"],[4155782,"5894301"],[4154405,"3081594"],[4161906,"9384015"],[4164222,"591"],[4175232,"841"],[4168651,"451"],[4171445,"091"],[4179033,"593"]]);
 function parts(worlds,test){let p=new Map();for(const w of worlds){const r=test(w);if(!p.has(r))p.set(r,[]);p.get(r).push(w)}return p}
 function iso(s,d){let f=new Map([...s].map((c,i)=>[c,d[i]])),a=[...all].filter(c=>!s.includes(c)),u=[...all].filter(c=>!d.includes(c));a.forEach((c,i)=>f.set(c,u[i]));return w=>[...w].map(c=>f.get(c)).join("")}
 const destinations=[],calls=[],sites={};let total0=0,total1=0,worldsN=0;
 for(const e of plan.patch.filter(e=>e[8]===2||e[8]===3)){
  let [dst,iv,bal,mask,hist]=e;const [mode,src,srciv]=plan.dictionary[e[8]];eq(mode,"full","whole donor");
  let eligible=supports.slice(),ptr=root,b0=10,M0=0;
  for(const [q,h] of hist){const n=node(ptr);eq([n.kind,n.w],["Y",q],"physical prefix");ptr=take(n,h);eligible=eligible.filter(t=>obs("Y",q,0,t)===h);[b0,M0]=pay(b0,M0,q)}
  eq([eligible,ptr,b0,M0],[[dst],iv,bal,mask],"real support and entry");yes(node(ptr).kind!=="Y","first non-Y");const map=iso(src,dst), worlds=permutations(dst),k=dst.length,weight=fact(9-k);
  function endgame(worlds,b,M,rw) {
   let [c,m,fee]=pay(b,M,rw),tot=0,buckets=[];const by=parts(worlds,t=>obs("R",rw,0,t));
   for(const vs of by.values()){
    let subtotal=0;
    if(vs.length===1)subtotal=c; // explicit S of the unique public posterior word
    else if(vs.length===2&&c>=2){let pair="";for(let i=0;i<k&&!pair;i++)for(let j=i+1;j<k&&!pair;j++){const q=dst[i]+dst[j];if(obs("L",q,0,vs[0])!==obs("L",q,0,vs[1]))pair=q}
    yes(pair.length===2,"pair test");let[b2]=pay(c,m,pair);const z=parts(vs,t=>obs("L",pair,0,t));eq([...z.values()].map(x=>x.length),[1,1],"pair split");subtotal=2*b2; // S of sole word after L
    }else{
      // execute all pair comparisons even after zero, reconstruct from actual replies and submit
      for(const t of vs){let b2=c,m2=m,pre=Object.fromEntries([...dst].map(x=>[x,0]));for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){const q=dst[i]+dst[j];[b2,m2]=pay(b2,m2,q);const l=obs("L",q,0,t);yes(l===1||l===2,"pair response");pre[l===2?q[1]:q[0]]++}const answer=[...dst].sort((a,b)=>pre[a]-pre[b]).join("");eq(answer,t,"explicit fallback S");subtotal+=b2}
    }
    buckets.push([vs.length,subtotal]);tot+=subtotal;
   }return [tot,fee,buckets.sort((a,b)=>a[0]-b[0]||a[1]-b[1])];
  }
  function walk(iv,vs,b,M){
   const n=node(iv);if(n.tag<128){const sw=unrank(n.id),answer=support(sw)===src?map(sw):"",score=vs.reduce((t,x)=>t+(x===answer?b:-1),0);return [score,score]}
   const q=map(n.w);let nb=b,nm=M;if(n.kind!=="Y")[nb,nm]=pay(b,M,q);
   const groups=parts(vs,t=>obs(n.kind,q,n.cut,t));if(n.kind==="Y")eq(groups.size,1,"known Y not asked");
   let s0=0,s1=0;for(const [r,group] of groups){const c=walk(take(n,r),group,nb,nm);s0+=c[0];s1+=c[1]}
   if(graft.has(n.i)){eq(s0,s1,"grafts inside graft");const rw=map(graft.get(n.i));let [v,fee,bk]=endgame(vs,b,M,rw);s1=v;
    const call=[e[8],n.i,n.j,b,M,vs.length,fee,s0,s1];const sig=call.join(":");sites[sig]=(sites[sig]||0)+1;calls.push({dst,call,buckets:bk});
   }return [s0,s1];
  }
  const [old,val]=walk(srciv,worlds,bal,mask);eq(old*weight,e[6],"incumbent target subtotal");total0+=old*weight;total1+=val*weight;worldsN+=worlds.length;destinations.push([dst,iv,e[8],worlds.length,old,val]);
 }
 function intersect([a,b],[c,d]){return a<d&&c<b}
 const big=plan.patch.map(e=>e[1]),prev=prot.intervals,smallOffsets=endgame.replacements.map(r=>r[0]).concat([417735,417932]);eq(new Set(smallOffsets).size,408,"old disjoint starts");
 const old=smallOffsets.map(a=>{const v=prev.filter(x=>x[0]===a);eq(v.length,1,"small interval mapping");return v[0]});
 eq(new Set([...big,...old].map(v=>v.join())).size,542,"protected union");eq([...big,...old].every(v=>prev.some(w=>v[0]===w[0]&&v[1]===w[1])),true,"protected identity");
 const retained=old.filter(v=>!big.some(z=>intersect(z,v))),orb=atlas.plan.map(r=>r[0]);
 function disjoint(A){return A.every((v,i)=>!A.slice(0,i).some(z=>intersect(z,v)))}
 yes(disjoint(big)&&disjoint(old)&&disjoint(orb),"within-stage intervals");yes(!orb.some(r=>prev.some(v=>intersect(r,v))),"atlas/protected interference");eq(retained.length,233,"retained");
 eq(retained.filter(x=>x[0]===417735),[[417735,417930]],"corrected site");
 // Recheck bounds in the static tree itself, including all historical ledgers.
 function locate([a,b]){let p=root;while(p[0]!==a){const n=node(p);yes(n.children,"not a subtree");const matches=n.children.filter(([_,[i,j]])=>i<=a&&a<j);eq(matches.length,1,"contains target address");p=matches[0][1]}eq(p,[a,b],"real subtree boundary")}
 for(const v of [...prev,...orb])locate(v);
 eq([big.length,prev.length,orb.length],[134,542,522],"frozen counts");for(const dst of destinations){const rr=calls.filter(c=>c.dst===dst[0]).map(c=>[c.call[1],c.call[2]]);yes(disjoint(rr),"graft address nesting")}
 const target=destinations.map(d=>d[1]);eq(target.length,11,"actual graft destinations");yes(!target.some(i=>[...retained,...orb].some(v=>intersect(i,v))),"retained/atlas conflicts");
 eq([worldsN,calls.length,total0,total1],[38160,60,148010,148240],"total");
 const perTargetR=calls.reduce((a,c)=>a+c.call[5],0),repeatNodes=calls.filter(c=>c.call[6]===2),repeatWorlds=repeatNodes.reduce((a,c)=>a+c.call[5],0);eq([perTargetR,repeatNodes.length,repeatWorlds],[376,21,238],"node/world distinction");
 return {worldsN,invocations:calls.length,perTargetR,repeatNodes:repeatNodes.length,repeatWorlds,total0,total1,gain:total1-total0,lower:15442046-total0+total1,destinations,sites,calls,protection:{big:big.length,small:old.length,retained:retained.length,atlas:orb.length,rawIntervalsValidated:prev.length+orb.length,correction:[417735,417930],intersectionsWithRetainedOrAtlas:0}}
}
/* Data-only wrapper; no entrant source is accepted or executed here. */
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),crypto=require('node:crypto');
const [treeFile,certRoot]=process.argv.slice(2);
if(!treeFile||!certRoot)throw Error('node independent.cjs tree.bin path/to/guess-number-arena-optimal-policy');
const read=f=>fs.readFileSync(path.join(certRoot,f));
function hash(b,kind='sha256'){return crypto.createHash(kind).update(b).digest('hex');}
function hashOK(b,s){if(hash(b)!==s)throw Error('SHA256 differs: '+s);}
function gitOK(b,s){if(hash(Buffer.concat([Buffer.from('blob '+b.length+'\0'),b]),'sha1')!==s)throw Error('Git blob mismatch: '+s);}
const tree=fs.readFileSync(treeFile);hashOK(tree,'5850f2e8b8ea7a1de35059b0c21470766b6529629e475a880d580487347fdec4');
const plan=read('known-support-sorter-portfolio/PLAN.json'),small=read('r-endgame-patches.json');
gitOK(plan,'a8523c30177d1df89300fee2571e0efcbf968247');gitOK(small,'0b40c2a658cd3a90ba9c08071242364ca50abfbf');
function unzip(stem,n){const parts=[];for(let i=0;i<n;i++){const b=read('history-orbit-atlas/certificate/'+stem+'.part'+i+'.b64');parts.push(Buffer.from(b.toString('ascii'),'base64'));}
return zlib.gunzipSync(Buffer.concat(parts),{maxOutputLength:2000000});}
const protectedIntervals=unzip('PROTECTED-542',1),atlas=unzip('SYNTHETIC-522',18);
hashOK(atlas,'7945ebc1f4c070656ba7173d5014a86d844482d3eea9fbd85136e56ee3b8d828');
const result=independent(tree,JSON.parse(plan),JSON.parse(protectedIntervals),JSON.parse(atlas),JSON.parse(small));
console.log(JSON.stringify(result,null,2));
