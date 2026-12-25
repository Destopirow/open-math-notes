'use strict';
function primitives(tree){
 const digits="0123456789",FAC=[1];for(let i=1;i<10;i++)FAC[i]=FAC[i-1]*i;
 function require(x,m){if(!x)throw Error(m)}
 const wt=s=>FAC[9-s.length],uu=i=>tree[i]*16777216+tree[i+1]*65536+tree[i+2]*256+tree[i+3];
 function read(i,j){if(tree[i]<128){require(j-i===3,"bad leaf");return {id:tree[i]*65536+(tree[i+1]<<8)+tree[i+2]}}const tag=tree[i],q=String(uu(i+1)).slice(1),edges=[];for(let p=i+5;p<j;){const t=tree[p+1],u=p+(t?2:6),v=u+(t||uu(p+2));require(u<v&&v<=j,"edge length");edges.push([tree[p],u,v]);p=v}return {tag,q,edges}}
 function legal(t,q){return typeof q==="string"&&/^\d{1,9}$/.test(q)&&((t>=137&&t<=139)||(t===128?q.length===1:(t>128&&t<137&&t-128<q.length)))}
 function outcome(t,q,x){if(t===137){let h=0;for(let i=0;i<q.length;i++)h+=x.indexOf(q[i])>=0;return h}
 if(t<=136){let a=0,b=0;for(let j=0;j<q.length&&j<x.length;j++)if(x[j]===q[j]){if(j<t-128)a++;else b++}return 10*a+b}
 if(t===138){let end=[];for(let j=0;j<q.length;j++){let p=x.indexOf(q[j]);if(p>=0){let b=0;while(b<end.length&&end[b]<p)b++;end[b]=p}}return end.length}
 let H=0;for(let l=q.length;l>=2;l--){let n=0;for(let j=0;j<=q.length-l;j++)n+=x.includes(q.slice(j,j+l));H=H*16+n}return H}
 function edgeTag(t,q,k){if(t!==139)return k;const rs=k?k.toString(2).split("0").filter(Boolean):[];let v=0;for(let l=q.length;l>=2;l--)v=v*16+rs.reduce((n,r)=>n+Math.max(0,r.length+2-l),0);return v}
 function group(C,t,q){require(legal(t,q),"illegal "+t+" "+q);const by=new Map;for(const x of C){let k=outcome(t,q,x),v=by.get(k);if(v)v.push(x);else by.set(k,[x])}return by}
 function step(b,M,q){let d=1<<q.length;return [Math.max(0,b-1-!!(M&d)),M|d]}
 function targets(){let X=[];for(let k=0;k<=9;k++){function gen(w,n){if(w.length===k)X.push(w);else for(let i=0;i<10;i++)if((n>>i)&1)gen(w+digits[i],n^(1<<i))}gen("",1023^(1<<k))}return X}
 function support(w){return [...w].sort().join("")}
 function pinMap(src,dst,pins){let m={},inv={};function bind(a,b){require((!(a in m)||m[a]===b)&&(!(b in inv)||inv[b]===a),"role bijection");m[a]=b;inv[b]=a}for(let [a,b]of pins)bind(a,b);
 for(let member of [true,false]){const left=[...digits].filter(x=>src.includes(x)===member&&!(x in m)),right=[...digits].filter(x=>dst.includes(x)===member&&!(x in inv));require(left.length===right.length,"relabeled support");left.forEach((x,i)=>bind(x,right[i]))}return w=>[...w].map(x=>m[x]).join("")}
 return {digits,wt,read,legal,outcome,edgeTag,group,step,targets,support,pinMap,require,FAC}
}
function Layer(P,rows,safe){
const {wt,outcome,group,legal,step,require,digits}=P, identity=x=>x, occ=new Map,ledger={},witness=[],interesting=[],keys=new Map,pc={positive:0,wrong:0,zero:0},hi={};let inside=false, changedNew=0,changedOld=0;
for (const r of rows) {const k=r[1]+":"+JSON.stringify(r[2]);if(keys.has(k))throw Error("nonunique supplied action");keys.set(k,r)}
function tally(table,k,C,W,old){let row=table[k]||(table[k]=[0,0,0,0]);row[0]++;row[1]+=C.length;row[2]+=W;row[3]+=old}
const section=[];function guard(b,M){return !inside&&(b<=2||(b===3&&M===1016))}
function entry(sec,id,site,C,b,M,F,fn){require(guard(b,M),"recursive cut");inside=true;const old=fn();inside=false;if(b===3){const role=(F||identity)(digits), inv=w=>[...w].map(x=>digits[role.indexOf(x)]).join('');section.push({sec,id,site,C:C.map(inv),phys:C.slice(),role,old,b,M});return old}const W=C.reduce((s,x)=>s+wt(x),0),h=Math.max(...C.map(wt));tally(ledger,sec+":"+b,C,W,old);
 if(b<2){require(old===Math.max(0,2*h-W),"one coin incumbent");return old}
 if(Math.max(0,3*h-W,W)<=old)return old;let f=F||identity, role= f(digits), inv=w=>[...w].map(x=>digits[role.indexOf(x)]).join("");let key=sec+":"+JSON.stringify(id);
 let r=keys.get(key),cn=C.map(inv).sort();interesting.push([sec,id,site,M,old,r?r[6]:old,cn]);
 if(!r)return old;let [rowidx,_,zz,size,mask,prev,newscore,mult,mode,w,cut]=r;require(C.length===size&&mask===M&&prev===old,"selected physical mismatch "+key);const q=f(w),tag=({R:139,L:138,Y:137,G:128+cut})[mode];require(legal(tag,q),"illegal witness");let [nb,N]=step(b,M,q);require(nb===1,"witness not fresh");let total=0,correct=0,failed=0,zero=0;
 for(const c of group(C,tag,q).values()){let best=c[0];for(const x of c)if(wt(x)>wt(best)||(wt(x)===wt(best)&&x<best))best=x;const w=c.reduce((s,x)=>s+wt(x),0);if(2*wt(best)>w){for(const x of c){if(x===best){total+=wt(x)*nb;correct++}else{total-=wt(x);failed++}}}else{require(safe(c,nb,N)===0,"zero completion");zero+=c.length}}
 require(total===newscore&&total>old,"physical payoff "+JSON.stringify([id,site,mode,w,q,total,newscore]));occ.set(rowidx,(occ.get(rowidx)||0)+1);pc.positive+=correct;pc.wrong+=failed;pc.zero+=zero;changedNew+=total;changedOld+=old;witness.push([rowidx,sec,site,id,q,tag,C.length,W,old,total,correct,failed,zero]);return old}
function leaf(sec,addr,j,C,b,M,old){if(inside)return old;sec=sec==="unmodified"?"raw":sec;if(guard(b,M))return entry(sec,[addr,j,C[0]],addr,C,b,M,null,()=>old);tally(hi,sec,C,C.reduce((s,x)=>s+wt(x),0),old);return old}
function finish(){for(const r of rows)require(occ.get(r[0])===r[7],"unreached action: "+JSON.stringify(r));return {ledger,hi,witness,changedNew,changedOld,pc,interesting,section}}
return {entry,guard,leaf,finish}
}
function fullAudit(tree,plan,protectedList,atlas,early,aux106,rows){
 const P=primitives(tree),{digits,wt,read,legal,outcome,edgeTag,group,step,targets,support,pinMap,require,FAC}=P,X=targets();
 const {leaf,entry,guard,finish}=Layer(P,rows,safe);const sumWT=C=>C.reduce((a,x)=>a+wt(x),0),scoreS=(C,b,a)=>C.reduce((s,x)=>s+wt(x)*(x===a?b:-1),0);
 require(X.length===986410&&sumWT(X)===3628800,"worlds/mass");const roots=new Map,seen=new Set,rawIntervals=protectedList.intervals;
 function add(site,type,rec){require(!roots.has(site[0]),"duplicate root");roots.set(site[0],{type,rec,site})}
 for(const g of plan.patch)add(g[1],"sorter",g);for(const g of atlas.plan)add(g[0],"atlas",g);
 const ep=new Map(early.replacements.map(z=>[z[0],z]));ep.set(417735,null);ep.set(417932,null);for(const [a,g]of ep){const iv=rawIntervals.find(z=>z[0]===a);require(iv,"missing old extent");if(!plan.patch.some(t=>t[1][0]<iv[1]&&iv[0]<t[1][1]))add(iv,"small",g)}
 const intervals=[...roots.values()].sort((a,b)=>a.site[0]-b.site[0]);require(intervals.length===889&&intervals.every((v,i)=>!i||intervals[i-1].site[1]<=v.site[0]),"overlapping active roots");
 const graft={5736253:"273",4155782:"5894301",4154405:"3081594",4161906:"9384015",4164222:"591",4175232:"841",4168651:"451",4171445:"091",4179033:"593"},dag=new Map(atlas.dag.map(r=>[r[0],r])),atlasRefs=new Set,counters={overlayEntries:0,overlayWorlds:0,donorVirtualY:0,splicedRoots:0,fullRoots:0,retainedTriples:0,auxDrops:[],sorterZero:0,rareRgroups:[]};
 const macroUse={calls:0,targets:0};
 function safe(C,b,M){require(b<=2,'uncounted high-purse safe macro');macroUse.calls++;macroUse.targets+=C.length;for(const x of C){let z=b,m=M,found=[];for(const d of digits){[z,m]=step(z,m,d);if(outcome(137,d,x))found.push(d)}let count=found.map(()=>0);for(let i=0;i<found.length;i++)for(let j=i+1;j<found.length;j++){const q=found[i]+found[j];[z,m]=step(z,m,q);count[outcome(138,q,x)===2?j:i]++}const reply=found.slice().sort((u,v)=>count[found.indexOf(u)]-count[found.indexOf(v)]).join("");require(z===0&&reply===x,"safe zero physically failed")}return 0}
 function divide(n,C,physical){const H=group(C,n.tag,physical),out=[];for(let [r,i,j] of n.edges){const rr=edgeTag(n.tag,n.q,r);if(H.has(rr)){out.push([r,i,j,H.get(rr)]);H.delete(rr)}}require(!H.size,"missing archive physical reply");return out}
 function donor(site,iv,C,b,M,F,src,s,enabled){if(guard(b,M))return entry("sorter",[roots.get(site).rec[8],iv[0]],site,C,b,M,F,()=>donor(site,iv,C,b,M,F,src,s,enabled));if(!b){counters.sorterZero++;return leaf("sorter",site,iv[0],C,b,M,safe(C,b,M))}const n=read(...iv);
 if("id" in n){const a=X[n.id],submit=support(a)===src?F(a):"";return leaf("sorter",site,iv[0],C,b,M,scoreS(C,b,submit))}
 if(enabled&&graft[iv[0]]){counters.overlayEntries++;counters.overlayWorlds+=C.length;let q=F(graft[iv[0]]),[v,N]=step(b,M,q),total=0;for(const c of group(C,139,q).values()){
 function remainder(){let total=0;if(c.length===1)total+=leaf("sorter",site,iv[0],c,v,N,v*wt(c[0]));else if(c.length===2&&v>=2){let pair;for(let i=0;i<s.length&&!pair;i++)for(let j=i+1;j<s.length&&!pair;j++){const a=s[i]+s[j];if(outcome(138,a,c[0])!==outcome(138,a,c[1]))pair=a}
 require(pair,"no separator");let[bb,mm]=step(v,N,pair);for(const d of group(c,138,pair).values()){require(d.length===1,"pair L");total+=leaf("sorter",site,iv[0],d,bb,mm,bb*wt(d[0]))}}
 else{const w=sumWT(c);require(v<=2,"uncounted high-purse graft macro");require(c.length>1,"duplicate"); // the incumbent's physical all-pairs completion ends with zero, not an assumed zero score
 for(const x of c){let z=v,U=N,count=Object.fromEntries([...s].map(a=>[a,0]));for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++){let a=s[i],h=s[j],q=a+h;[z,U]=step(z,U,q);count[outcome(138,q,x)===2?h:a]++}require(z===0&&[...s].sort((a,h)=>count[a]-count[h]).join("")===x,"zero macro")}
 total+=leaf("sorter",site,iv[0],c,v,N,0)}return total}total+=guard(v,N)?entry("sorter",[roots.get(site).rec[8],iv[0],c[0]],site,c,v,N,F,remainder):remainder()}return total}
 let q=F(n.q),[nb,nm]=n.tag===137?[b,M]:step(b,M,q),parts=divide(n,C,q);if(n.tag===137){require(parts.length===1,"virtual-Y nonconstant");counters.donorVirtualY++}return parts.reduce((v,[_,i,j,c])=>v+donor(site,[i,j],c,nb,nm,F,src,s,enabled),0)}
 function sorter(g,C,b,M,history){const [s,iv,bb,mm,hist,original,oldNew,_,ix]=g;require(b===bb&&M===mm&&JSON.stringify(hist)===JSON.stringify(history),"entry Y-only transcript");require(C.length===FAC[s.length]&&C.every(x=>support(x)===s),"full actual support");const [mode,src,from,rows]=plan.dictionary[ix],F=pinMap(src,s,[]);let val;
 if(mode==="full"){counters.fullRoots++;val=donor(iv[0],from,C,b,M,F,src,s,ix===2||ix===3)}
 else{counters.splicedRoots++;const n=read(...from),q=F(n.q);require(n.tag!==137,"stem");let [nb,N]=step(b,M,q),groups=divide(n,C,q);val=0;
 for(const [feedback,i,j,c]of groups){const row=rows.find(r=>r[0]===feedback);require(row,"missing PLAN row");const [,fs,fp,child,expected]=row,sourceNode=read(...fp);require(sourceNode.tag===n.tag&&sourceNode.q.length===q.length,"splice mode/cut/width");let pins=[];for(let a=0;a<q.length;a++){require(fs.includes(sourceNode.q[a])===s.includes(q[a]),"visible role");if(s.includes(q[a]))pins.push([sourceNode.q[a],q[a]])}const E=pinMap(fs,s,pins),rew=E(sourceNode.q);
 require(c.every(x=>outcome(n.tag,q,x)===outcome(n.tag,rew,x)),"physical reply bridge");require(child&&sourceNode.edges.some(([r,lo,hi])=>r===feedback&&lo===child[0]&&hi===child[1]),"splice child");const vv=donor(iv[0],child,c,nb,N,E,fs,s,false);require(vv===expected,"per branch fee replay");val+=vv}}
 require(val===oldNew+(ix===2?12:ix===3?26:0),"sorter replacement payoff");return val}
 function atlaswalk(addr,j,c,b,M,lab){if(guard(b,M))return entry("atlas",[addr,j,c[0]],addr,c,b,M,null,()=>atlaswalk(addr,j,c,b,M,lab));const r=dag.get(j);require(r&&r[2]===b&&r[3]===M,"atlas registered purse");atlasRefs.add(j);let ans=0;const full=lab+[...digits].filter(x=>!lab.includes(x)).join("");require(full.length===10&&new Set(full).size===10,"atlas permutation");const tr=s=>[...s].map(i=>full[+i]).join("");
 if(!r[5]){let best=c[0];for(const x of c)if(wt(x)>wt(best))best=x;const stop=scoreS(c,b,best);ans=leaf("atlas",addr,j,c,b,M,stop<0?safe(c,b,M):stop)}
 else{const [t,s]=r[5],q=tr(s),H=group(c,t,q),[nb,N]=step(b,M,q);require(H.size===r[6].length&&H.size>1,"atlas distinct splits");for(const [response,next,perm]of r[6]){const key=edgeTag(t,s,response),sub=H.get(key);require(sub,"real orbit action mismatch");H.delete(key);ans+=atlaswalk(addr,next,sub,nb,N,tr(perm))}require(!H.size,"atlas unused reply")}
 require(ans===r[4],"DAG value");return ans}
 function maskWalk(addr,words,T,C,b,M){if(guard(b,M))return entry("small",[addr,C[0]],addr,C,b,M,null,()=>maskWalk(addr,words,T,C,b,M));if(T===null){require(C.length===1,"auxiliary not singleton");return leaf("small",addr,null,C,b,M,b*wt(C[0]))}const [s,q,cut,kids]=T,t={R:139,L:138,Y:137,G:128+cut}[s],H=group(C,t,q),[nb,N]=step(b,M,q);require(H.size===kids.length,"auxiliary children");let total=0;
 for(const sub of H.values()){let mask=0;for(const x of sub){const i=words.indexOf(x);require(i>=0,"auxiliary word");mask+=2**i}let rec=kids.find(r=>r[0]===mask);require(rec,"auxiliary mask "+mask);total+=maskWalk(addr,words,rec[1],sub,nb,N)}return total}
 const words79="5803614 5803624 5803694 580361247 580361427 580361724 580361742 580362147 580362417 580362714 580362741 580367124 580367142 580367214 580367241 580367412 580367421".split(" ");
 const sing=ms=>ms.map(x=>[x,null]),toSing=(s,q,mask)=>[s,q,0,sing(Array.from({length:17},(_,i)=>1<<i).filter(v=>(mask&v)!==0))];
 const w79=["R","36142",0,[[1,null],[16,null],[40,toSing("R","12",40)],[4160,toSing("R","14",4160)],[52486,["L","271",0,[[2,null],[4,null],[1024,null],[51456,toSing("R","1724",51456)]]]],[74368,toSing("R","4714",74368)]]];
 function oldPatch(addr,g,C,b,M){if(guard(b,M))return entry("small",addr,addr,C,b,M,null,()=>oldPatch(addr,g,C,b,M));if(addr===417735||addr===417932){const [words,t,val]=addr===417735?[aux106.worlds,aux106.policy,106]:[words79,w79,79];require(b===6&&M===960&&words.length===C.length&&C.every(x=>words.includes(x)),"auxiliary root");let v=maskWalk(addr,words,t,C,b,M);require(v===val,"auxiliary expected");counters.auxDrops.push([addr,C.length,v]);return v}
 require(g&&g[1]===b&&g[2]===M,"small entry");const q=g[3],[bb,N]=step(b,M,q),H=group(C,139,q);if(C.length===3){counters.retainedTriples++;require(H.size===3,"retained triple not fully resolved")}else{require(addr===675091&&bb===1,"other R");counters.rareRgroups=[...H.values()].map(c=>c.length).sort((a,b)=>a-b)}
 let total=0;for(const d of H.values()){if(d.length>1)require(d.every(x=>wt(x)===wt(d[0]))&&bb===1,"one-coin zero macro");total+=leaf("small",addr,null,d,bb,N,d.length===1?bb*wt(d[0]):safe(d,bb,N))}return total}
 let raw=0;function descend(i,j,C,b,M,history,bare=false){if(!bare&&roots.has(i)){const e=roots.get(i);require(j===e.site[1]&&!seen.has(i),"invalid patch");seen.add(i);let orig=descend(i,j,C,b,M,null,true);raw+=orig;
 if(e.type==="sorter"){require(orig===e.rec[5],"original sorter subtotal");return sorter(e.rec,C,b,M,history)}
 if(e.type==="small")return oldPatch(i,e.rec,C,b,M);const [iv,n,bb,mm,d,id,lab,old,vv,gain,who,idx]=e.rec;require(C.length===n&&bb===b&&M===mm&&old===orig,"atlas root");const v=atlaswalk(i,idx,C,b,M,lab);require(vv===v,"atlas subtotal");return v}
 if(!bare&&guard(b,M))return entry("raw",i,i,C,b,M,null,()=>descend(i,j,C,b,M,history,false));const n=read(i,j);if("id" in n){const val=scoreS(C,b,X[n.id]);if(!bare){raw+=val;return leaf("unmodified",i,null,C,b,M,val)}return val}
 let ans=0;const [bb,mm]=step(b,M,n.q);for(const [key,u,v,c]of divide(n,C,n.q)){const h=history&&n.tag===137?history.concat([[n.q,key]]):null;ans+=descend(u,v,c,bb,mm,h,bare)}return ans}
 const payoff=descend(0,tree.length,X,10,0,[]);require(seen.size===889&&atlasRefs.size===8456,"missing edit or DAG");return {payoff,raw,rootWorlds:X.length,roots:seen.size,counters,macroUse,...finish()}
}

function auditGain(section,manifest){
const ds="0123456789",fac=[1];for(let i=1;i<10;i++)fac[i]=fac[i-1]*i;const wt=w=>fac[9-w.length],mass=C=>C.reduce((a,b)=>a+wt(b),0),obs=(op,w,cut,x)=>{if(op==="G"){let a=0,b=0;for(let j=0;j<w.length&&j<x.length;j++)if(w[j]===x[j]){if(j<cut)a++;else b++}return 10*a+b}if(op==="Y")return [...w].filter(d=>x.includes(d)).length;if(op==="R"){let arr=[];for(let l=2;l<=w.length;l++){let num=0;for(let i=0;i+l<=w.length;i++)if(x.includes(w.slice(i,i+l)))num++;arr.push(num)}return arr.join(",")}let row=Array(x.length+1).fill(0);for(const d of w){let p=0;for(let j=1;j<=x.length;j++){let t=row[j];row[j]=d===x[j-1]?p+1:Math.max(row[j],row[j-1]);p=t}}return row.at(-1)},part=(C,op,w,c)=>{let m=new Map;for(const x of C){let k=obs(op,w,c,x);if(!m.has(k))m.set(k,[]);m.get(k).push(x)}return [...m.values()]},term=(C,b)=>Math.max(0,(b+1)*Math.max(...C.map(wt))-mass(C));
let keys=new Map(),used=new Set,counts={},t=[0,0,0,0,0,0,0,0],res=[];for(let e of section){let k=e.sec+"|"+(e.sec==="raw"?e.id:JSON.stringify(Array.isArray(e.id)?e.id.slice(0,2):e.id));if(!keys.has(k))keys.set(k,[]);keys.get(k).push(e)}
function settle(C,b,M){let best=C.reduce((a,x)=>wt(x)>wt(a)||wt(x)===wt(a)&&x<a?x:a),z=(b+1)*wt(best)-mass(C);if(z>0)return [z,1,C.length-1,0];for(let x of C){let balance=b,mask=M;const pay=w=>{balance=Math.max(0,balance-1-!!(mask&(1<<w.length)));mask|=1<<w.length};let supports=[];for(let d of ds){pay(d);if(obs("Y",d,0,x))supports.push(d)}let count=supports.map(()=>0);for(let i=0;i<supports.length;i++)for(let j=i+1;j<supports.length;j++){let q=supports[i]+supports[j];pay(q);count[obs("L",q,0,x)===2?j:i]++}let y=supports.map((d,i)=>[d,count[i]]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]).join("");if(y!==x||balance!==0)throw Error("physical zero")}return [0,0,0,C.length]}
function act(e,row){let m=1016,b=3,ans=[0,0,0,0],add=a=>{for(let i=0;i<4;i++)ans[i]+=a[i]};let [mode,...v]=row[7],trans=s=>[...s].map(d=>e.role[+d]).join("");
if(mode==="pair"){let [a,d]=v,w=trans(a.slice(1)),q=trans(d.slice(1));if(w.length+q.length!==3||w.length===q.length)throw Error("bad fresh");let m1=m|1<<w.length,m2=m1|1<<q.length;
for(let c of part(e.phys,a[0],w,a[0]==="G"&&w.length===2?1:0)){let H=part(c,d[0],q,d[0]==="G"&&q.length===2?1:0);let z=H.reduce((s,g)=>s+term(g,1),0);if(term(c,2)>=z)add(settle(c,2,m1));else for(let g of H)add(settle(g,1,m2))}}
else{let [w,c]=v;if(mode!=="G"||w.length!==9||c<1||c>=9)throw Error("bad G");let pad=Array.from({length:9},(_,j)=>[...ds].find(d=>!e.C.some(s=>s[j]===d))??"0");let Q=s=>s+pad.slice(s.length).join("");let candidates=e.C.map(Q);if(!candidates.some(s=>s.slice(0,c)===w.slice(0,c))||!candidates.some(s=>s.slice(c)===w.slice(c)))throw Error("anchor not in bank");let q=trans(w);for(let c2 of part(e.phys,"G",q,c))add(settle(c2,1,m))}
return ans}
for(let row of manifest.rows){let [ix,sec,id,n,m,old,newv]=row,k=sec+"|"+(sec==="raw"?id:JSON.stringify(id.slice(0,2))),es=(keys.get(k)||[]).filter(e=>e.C.length===n&&e.old===old&&(sec==="raw"||e.C.includes(id.at(-1))));if(es.length!==m)throw Error("missing physical histories "+JSON.stringify({row,es:es.length}));let rowstats=[0,0,0,0];for(let e of es){if(used.has(e))throw Error("overlap");used.add(e);let a=act(e,row);if(a[0]!==newv||a.slice(1).reduce((a,b)=>a+b,0)!==n)throw Error("payoff "+JSON.stringify({row,a,site:e.site}));for(let i=0;i<4;i++)rowstats[i]+=a[i];res.push([ix,sec,e.site,e.id,e.role,row[7],n,old,a])}let a=counts[sec]??=[0,0,0,0];a[0]++;a[1]+=m;a[2]+=n*m;a[3]+=(newv-old)*m;t[0]+=m;t[1]+=m*n;t[2]+=m*old;t[3]+=rowstats[0];t[4]+=rowstats[1];t[5]+=rowstats[2];t[6]+=rowstats[3];t[7]++}
return {totals:t,bySector:counts,candidate:15442888+t[3]-t[2],destinations:res}
}
function bankAudit(section,manifest,gains){
const ds="0123456789",weights=[362880,40320,5040,720,120,24,6,2,1,1];const changed=new Map();for(const r of gains.destinations){let [ix,sec,site,id]=r;changed.set(JSON.stringify([sec,site,id]),r[8][0])}let pm=new Map;for(const r of manifest.paidDominators){let [ix,sec,id]=r;pm.set(JSON.stringify([sec,id]),r)}
let cache=new Map(),t={histories:0,worlds:0,old:0,F:0,N:0,premium:0,premiumWorlds:0,premiumDelta:0,paddingBad:0,force:0,forceWorlds:0,margin:0,oldMargin:0,closed:0,closedWorlds:0,upper:0,delta:0,sections:{},paid:[],premiumHist:[],values:[]};
function solve(C){
let n=C.length,W=C.reduce((a,b)=>a+weights[b.length],0),h=Math.max(...C.map(x=>weights[x.length])),H3=Math.max(0,4*h-W),ws=C.map(x=>weights[x.length]),B=[],U=[],uKeys=new Set,bKeys=new Set,ds2=[...ds],pos=C.map(x=>ds2.map(d=>x.indexOf(d))),F=H3,N=H3;
let yPad=ds2.some((d,k)=>pos.every(p=>(p[k]>=0)===(pos[0][k]>=0))),gPad=true;for(let j=3;j<9;j++)if(new Set(C.filter(x=>x.length>j).map(x=>x[j])).size===10)gPad=false;
if(n===1)return {F,N,W,yPad,gPad,silent:true};function canonical(a,keys,list){let m=new Map,labels=a.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)}),k=labels.join(",");if(keys.has(k))return;keys.add(k);let sums=Array(m.size).fill(0),hi=Array(m.size).fill(0);for(let i=0;i<n;i++){let j=labels[i],w=ws[i];sums[j]+=w;hi[j]=Math.max(hi[j],w)}let stop=sums.map((w,i)=>Math.max(0,3*hi[i]-w));list.push({labels,stop,m:m.size,score:stop.reduce((a,b)=>a+b,0)})}
canonical(Array(n).fill(0),uKeys,U);for(let a=0;a<10;a++){canonical(pos.map(p=>+(p[a]>=0)),uKeys,U);canonical(pos.map(p=>+(p[a]===0)),uKeys,U)}
for(let a=0;a<10;a++)for(let b=0;b<10;b++){
canonical(pos.map(p=>+(p[a]>=0)+ +(p[b]>=0)),bKeys,B);canonical(pos.map(p=>2*+(p[a]===0)+ +(p[b]===1)),bKeys,B);
canonical(pos.map(p=>+(a!==b&&p[a]>=0&&p[b]===p[a]+1)),bKeys,B);
canonical(pos.map(p=>p[a]>=0&&p[b]>=0&&p[a]<p[b]?2:+(p[a]>=0||p[b]>=0)),bKeys,B)}
if(U.length===1){F=N=Math.max(H3,...B.map(x=>x.score));return {F,N,W,yPad,gPad,silent:true}}
let bv=B.map(b=>b.stop.slice());for(let u of U){let uv=u.stop.slice();for(let j=0;j<B.length;j++){let b=B[j],W=new Int32Array(u.m*b.m),H=new Int32Array(u.m*b.m);for(let i=0;i<n;i++){let z=u.labels[i]*b.m+b.labels[i];W[z]+=ws[i];H[z]=Math.max(H[z],ws[i])}let ur=Array(u.m).fill(0),br=Array(b.m).fill(0);for(let a=0;a<u.m;a++)for(let c=0;c<b.m;c++){let k=a*b.m+c,v=Math.max(0,2*H[k]-W[k]);ur[a]+=v;br[c]+=v}let nu=0,nb=0;for(let a=0;a<u.m;a++){let v=Math.max(u.stop[a],ur[a]);uv[a]=Math.max(uv[a],v);nu+=v}for(let c=0;c<b.m;c++){let v=Math.max(b.stop[c],br[c]);bv[j][c]=Math.max(bv[j][c],v);nb+=v}N=Math.max(N,nu,nb)}
F=Math.max(F,uv.reduce((a,b)=>a+b,0))}
for(let v of bv)F=Math.max(F,v.reduce((a,b)=>a+b,0));return {F,N,W,yPad,gPad,silent:false}
}
function paid(C,op,q,cut){let m=new Map;for(let x of C){let r;if(op==="G"){let a=0,b=0;for(let i=0;i<q.length&&i<x.length;i++)if(q[i]===x[i]){if(i<cut)a++;else b++}r=10*a+b}else if(op==="R"){let lens=[];for(let l=2;l<=q.length;l++){let n=0;for(let i=0;i+l<=q.length;i++)if(x.includes(q.slice(i,i+l)))n++;lens.push(n)}r=lens.join(",")}else throw Error("unexpected paid mode");let z=m.get(r)||[0,0],w=weights[x.length];z[0]+=w;z[1]=Math.max(z[1],w);m.set(r,z)}return [...m.values()].reduce((s,[W,h])=>s+Math.max(0,2*h-W),0)}
for(let i=0;i<section.length;i++){let e=section[i],C=e.C,n=C.length,key=C.slice().sort().join(","),z=cache.get(key);if(!z){z=solve(C);if(e.sec==="sorter")cache.set(key,z)}let {F,N,W,yPad,gPad,silent}=z;t.values.push([F,N,W]);let high=changed.get(JSON.stringify([e.sec,e.site,e.id]))??e.old;if(!yPad||!gPad)t.paddingBad++;t.histories++;t.worlds+=n;t.old+=e.old;t.F+=F;t.N+=N;t.upper+=Math.max(F,W);t.delta+=high-e.old;t.oldMargin+=Math.max(0,e.old-F);let s=t.sections[n===1?"singleton":silent?"unary-silent":"other"]??=[0,0,0,0,0];s[0]++;s[1]+=n;s[2]+=N;s[3]+=F;s[4]+=e.old;
if(F>N){t.premium++;t.premiumWorlds+=n;t.premiumDelta+=F-N;let r=pm.get(JSON.stringify([e.sec,e.id]));if(!r&&e.sec==="atlas"){r=manifest.paidDominators.find(r=>r[1]==="atlas"&&r[2][0]===e.id[0]&&r[2][1]===e.id[1]&&C.includes(r[2][2]))}if(!r)throw Error("uncovered premium "+JSON.stringify([e.sec,e.id,F,N]));let v=paid(C,r[8],r[9],r[10]);if(v<F||r[5]!==N||r[6]!==F||v!==r[11])throw Error("bad premium "+JSON.stringify([r,v,F,N]));t.paid.push([e.sec,e.id,F,N,r[8],r[9],r[10],v])}
if(high>F){t.force++;t.forceWorlds+=n;t.margin+=high-F}if(high===Math.max(F,W)){t.closed++;t.closedWorlds+=n}if(high>Math.max(F,W))throw Error("upper violation")}
return t
}
function anchorAudit(section,values,gain){
const ds="0123456789",wt=x=>[362880,40320,5040,720,120,24,6,2,1,1][x.length];let R={fresh:0,sameAnchor:0,independentAnchors:0,tests:0,diagTests:0,cells:0,checked:0},cache=new Map,change=new Map(gain.destinations.map(r=>[JSON.stringify([r[1],r[2],r[3]]),r[8][0]]));
function solve(C,old,F,W){let base=Math.max(old,F),same=base,best=base,nt=0,dt=0;if(W<=base)return {base,same,best,nt,dt};const n=C.length,weights=C.map(wt),sorted=weights.slice().sort((a,b)=>b-a),pref=[0];for(let w of sorted)pref.push(pref.at(-1)+w);
const cap=k=>{k=Math.min(k,n);return Math.max(pref[k-1],2*pref[k]-W)};let pad=Array.from({length:9},(_,j)=>[...ds].find(d=>!C.some(x=>x[j]===d))??"0"),Q=C.map(x=>x+pad.slice(x.length).join(""));let left=[],right=[],LM=[],RM=[];for(let q of Q){let a=C.map(x=>{let p=Array(10).fill(0);for(let j=0;j<9;j++)p[j+1]=p[j]+ +(q[j]===x[j]);return p});LM.push(a);RM.push(a)}
function norm(a){let m=new Map;let v=a.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)});return {v,k:v.join(","),n:m.size}}
function score(a,b){let W=new Int32Array(a.n*b.n),H=new Int32Array(a.n*b.n);for(let i=0;i<n;i++){let j=a.v[i]*b.n+b.v[i],w=weights[i];W[j]+=w;H[j]=Math.max(H[j],w)}let v=0;for(let i=0;i<W.length;i++)v+=Math.max(0,2*H[i]-W[i]);return v}
let banks=[];for(let cut=1;cut<=8;cut++){let L=new Map,R=new Map;for(let i=0;i<Q.length;i++){let a=norm(LM[i].map(p=>p[cut])),b=norm(RM[i].map(p=>p[9]-p[cut]));if(!L.has(a.k))L.set(a.k,a);if(!R.has(b.k))R.set(b.k,b);if(cap(a.n*b.n)>same){dt++;same=Math.max(same,score(a,b))}}banks.push([[...L.values()],[...R.values()]])}
best=same;for(let [L,R]of banks){for(let a of L)for(let b of R){if(best===W||cap(a.n*b.n)<=best)continue;nt++;best=Math.max(best,score(a,b))}}return {base,same,best,nt,dt}}
for(let i=0;i<section.length;i++){let e=section[i],[F,N,W]=values[i],key=e.C.slice().sort().join(",")+"|"+e.old+"|"+F,z=cache.get(key);if(!z){z=solve(e.C,e.old,F,W);if(e.sec==="sorter")cache.set(key,z)}let {base,same,best,nt,dt}=z,high=change.get(JSON.stringify([e.sec,e.site,e.id]))??e.old;if(best!==high)throw Error("bank gain mismatch "+JSON.stringify({e,base,same,best,high}));R.fresh+=base-e.old;R.sameAnchor+=same-base;R.independentAnchors+=best-same;R.tests+=nt;R.diagTests+=dt;R.cells++;R.checked+=W>base}
return R
}
/* Local data-only adapter. The old auxiliary JS witness is read as text solely to extract
   its two leading JSON literals. No require/import/eval of a witness or entrant file. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),zlib=require('node:zlib');
const [treeFile,root]=process.argv.slice(2); if(!treeFile||!root)throw Error('node independent.cjs tree.bin path/to/guess-number-arena-optimal-policy');
const read=f=>fs.readFileSync(path.join(root,f)),sha=(b,k='sha256')=>crypto.createHash(k).update(b).digest('hex');
function check(ok,m){if(!ok)throw Error(m)}function gitId(b){return sha(Buffer.concat([Buffer.from('blob '+b.length+'\0'),b]),'sha1')}
const tree=fs.readFileSync(treeFile), plan=read('known-support-sorter-portfolio/PLAN.json'),early=read('r-endgame-patches.json');
check(tree.length===7221932&&sha(tree)==='5850f2e8b8ea7a1de35059b0c21470766b6529629e475a880d580487347fdec4','inert tree');
check(gitId(plan)==='a8523c30177d1df89300fee2571e0efcbf968247'&&gitId(early)==='0b40c2a658cd3a90ba9c08071242364ca50abfbf','pinned plan/old manifest');
function catalog(name,n,digest){let parts=Array.from({length:n},(_,i)=>Buffer.from(read('history-orbit-atlas/certificate/'+name+'.part'+i+'.b64').toString('ascii'),'base64'));
 const b=zlib.gunzipSync(Buffer.concat(parts),{maxOutputLength:2000000});check(sha(b)===digest,'certificate '+name);return JSON.parse(b)}
const protectedList=catalog('PROTECTED-542',1,'650d8b741bb6aa42b2e6be5072d389128a0681fc41fe773a2cbba30bc61ecf17'),atlas=catalog('SYNTHETIC-522',18,'7945ebc1f4c070656ba7173d5014a86d844482d3eea9fbd85136e56ee3b8d828');
const witness=read('all-first-417735/fresh-only-106-witness.js').toString('utf8').split('\n')[0];
const literals=witness.match(/^const \[offset,b0,mask0,X\]=(\[.*?]), T=(\[.*\]);$/);check(literals,'missing auxiliary data literal');
const [,b,M,worlds]=JSON.parse(literals[1]);check(b===6&&M===960,'auxiliary entry');

const priorFile=read('complete-last-two-coin-layer-15442888/results.json');check(gitId(priorFile)==='60d9616d4a32a7ad8695365fbde4e47272c1f858','prior witness');const prior=JSON.parse(priorFile);check(prior.rows.every(r=>![1018,1020].includes(r[4])),'prior overlap');const newManifest=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));const z=fullAudit(tree,JSON.parse(plan),protectedList,atlas,JSON.parse(early),{worlds,policy:JSON.parse(literals[2])},prior.rows);const gain=auditGain(z.section,newManifest);

const change=new Map(gain.destinations.map(r=>[JSON.stringify([r[1],r[2],r[3]]),r[8][0]]));
const wt=x=>[362880,40320,5040,720,120,24,6,2,1,1][x.length];
const open=z.section.filter(e=>{
 e.current=change.get(JSON.stringify([e.sec,e.site,e.id]))??e.old; e.mass=e.C.reduce((s,x)=>s+wt(x),0);
 return e.mass>e.current
});
const candidate=JSON.parse(fs.readFileSync(process.argv[5],'utf8'));
const small=open.filter(e=>e.C.length<=8);
const keyOf=(sec,id,C,cur)=>JSON.stringify([sec,sec==='raw'?id:id.slice(0,2),[...C].sort(),cur]);
const bank=new Map;
for(let e of small){let key=keyOf(e.sec,e.id,e.C,e.current);if(!bank.has(key))bank.set(key,[]);bank.get(key).push(e);}
const used=new Set;let totals=[0,0,0,0,0,0,0,0];let matched=[];const P=primitives(tree);
function take(C,b,M){let w=C.reduce((a,x)=>a+wt(x),0),best=C.reduce((a,x)=>wt(x)>wt(a)?x:a);let val=(b+1)*wt(best)-w;
 if(val>0)return [val,1,C.length-1,0];
 for(let x of C){let found=[],b0=b,m=M;for(let d of P.digits){[b0,m]=P.step(b0,m,d);if(P.outcome(137,d,x))found.push(d);}
 let counts=found.map(()=>0);for(let i=0;i<found.length;i++)for(let j=i+1;j<found.length;j++){let q=found[i]+found[j];[b0,m]=P.step(b0,m,q);counts[P.outcome(138,q,x)===2?j:i]++}
 check(b0===0&&found.slice().sort((a,b)=>counts[found.indexOf(a)]-counts[found.indexOf(b)]).join('')===x,'zero fallback')}
 return [0,0,0,C.length];
}
for(let r of candidate.rows){let k=keyOf(r.sec,r.id,r.C,r.old),es=bank.get(k)??[];
 if(es.length!==r.m)throw Error('physical membership '+JSON.stringify({r,es:es.map(e=>[e.sec,e.id,e.C,e.current])}));
 for(let e of es){check(!used.has(e),'overlap');used.add(e);check(e.b===3&&e.M===1016&&e.mass===r.W&&e.C.length===r.n,'actual purse/mask/mass');
 if(!r.word)continue;
 let word=[...r.word].map(d=>e.role[+d]).join(''),[b,N]=P.step(e.b,e.M,word);check(word.length===9&&b===1,'actual width fee');
 let score=[0,0,0,0];for(let g of P.group(e.phys,139,word).values()){let a=take(g,b,N);for(let j=0;j<4;j++)score[j]+=a[j];}
 check(score[0]===r.opt&&score[0]>e.current&&score[1]+score[2]+score[3]===r.n,'literal score');
 let values=[1,1,r.n,r.old,score[0],score[1],score[2],score[3]];
 for(let j=1;j<8;j++)totals[j]+=values[j];matched.push([r.idx,e.site,e.id,e.role,word,score]);
 }if(r.word)totals[0]++;
}
check(used.size===475&&used.size===small.length,'small completeness');
check(JSON.stringify(totals)===JSON.stringify(candidate.sum),'aggregate score');
console.log(JSON.stringify({root:z.rootWorlds,roots:z.roots,raw:z.raw,prior:z.payoff,earlierGain:gain.candidate,section:z.section.length,sectionScore:z.section.reduce((a,e)=>a+e.current,0),sectionWeight:z.section.reduce((a,e)=>a+e.mass,0),open:open.length,small:small.length,smallTargets:small.reduce((s,e)=>s+e.C.length,0),totals,candidate:gain.candidate+totals[4]-totals[3],matched},null,2));

