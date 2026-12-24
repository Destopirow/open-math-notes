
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
function assessFactory(P){const {digits,wt,legal,outcome,step,require}=P;const streams=["unmodified","sorter","atlas","small"];const stats=Object.fromEntries(streams.map(s=>[s,{targets:0,mass:0,payoff:0,cells:0,single:0,cap:0,pair:0,residual:0}])),cases=[],pairFees={},dpAudit={options:[0,0,0,0,0,0,0,0,0,0],widthSkipped:[0,0,0,0,0,0,0,0,0,0],states:0};const mss=C=>C.reduce((w,x)=>w+wt(x),0);
 function solve(C,b,M){dpAudit.states++;const H=Math.max(...C.map(wt)),W=mss(C);let value=Math.max(0,(b+1)*H-W);if(C.length<2||value>=Math.max(0,b-1)*W)return value;
 for(let l=1;l<=9;l++){let fee=1+!!(M&(1<<l)),nb=Math.max(0,b-fee),N=M|(1<<l);if(nb*W<=value){dpAudit.widthSkipped[l]++;continue}
 require(l<=3,"unpruned larger width "+l);for(let d=0;d<10**l;d++){let q=String(d).padStart(l,"0");for(let tag of [137,138,139,...(l===1?[128]:Array.from({length:l-1},(_,k)=>129+k))]){
 dpAudit.options[l]++;const cells=P.group(C,tag,q);if(cells.size===1)continue;let score=0;for(let c of cells.values())score+=solve(c,nb,N);value=Math.max(value,score)}}}return value}
 let binaryRecords=[];function two(C,b,M,base,sector,addr,j,actual){const [u,v]=C;let sepUnary=false;for(let q of digits)for(let t of [128,137,138,139])sepUnary||=outcome(t,q,u)!==outcome(t,q,v);const witness=[...digits].find(q=>u.includes(q)!==v.includes(q));require(sepUnary===(witness!==undefined||u[0]!==v[0]),"unary condition");
 let inv=null;if(witness===undefined){for(let i=0;i<u.length&&!inv;i++)for(let j=i+1;j<u.length&&!inv;j++)if(v.indexOf(u[i])>v.indexOf(u[j]))inv=u[i]+u[j];require(inv!==null,"need inversion")}
 let min=sepUnary?1+!!(M&2):3;for(let l=2;l<=9;l++){let q=witness===undefined?inv+inv[1].repeat(l-2):witness.repeat(l),t=witness===undefined?138:137;require(legal(t,q)&&outcome(t,q,u)!==outcome(t,q,v),"actual width separator");min=Math.min(min,1+!!(M&(1<<l)))}pairFees[min]=(pairFees[min]||0)+1;binaryRecords.push([sector,addr,j,b,M,C.slice().sort(),min,base,Math.max(0,b-min)*mss(C),actual]);return Math.max(base,Math.max(0,b-min)*mss(C))}
 function leaf(s,addr,j,C,b,M,actual){require(C.length>0,"empty frontier");const S=stats[s],W=mss(C),h=Math.max(...C.map(wt)),base=Math.max(0,(b+1)*h-W);S.targets+=C.length;S.mass+=W;S.payoff+=actual;S.cells++;
 let best;if(C.length===1){S.single++;best=b*W}else if(base>=Math.max(0,b-1)*W){S.cap++;best=base}else if(C.length===2){S.pair++;best=two(C,b,M,base,s,addr,j,actual)}else{S.residual++;best=solve(C,b,M);cases.push([s,addr,j,b,M,C.slice().sort(),actual,best])}require(best===actual,s+" dominated frontier at "+[addr,j,b,M,actual,best]+" "+C.join("/"));return actual}
 return {leaf,stats,cases,pairFees,dpAudit,binaryRecords}
}
function fullAudit(tree,plan,protectedList,atlas,early,aux106){
 const P=primitives(tree),{digits,wt,read,legal,outcome,edgeTag,group,step,targets,support,pinMap,require,FAC}=P,{leaf,stats,cases,pairFees,dpAudit,binaryRecords}=assessFactory(P),X=targets();
 const sumWT=C=>C.reduce((a,x)=>a+wt(x),0),scoreS=(C,b,a)=>C.reduce((s,x)=>s+wt(x)*(x===a?b:-1),0);
 require(X.length===986410&&sumWT(X)===3628800,"worlds/mass");const roots=new Map,seen=new Set,rawIntervals=protectedList.intervals;
 function add(site,type,rec){require(!roots.has(site[0]),"duplicate root");roots.set(site[0],{type,rec,site})}
 for(const g of plan.patch)add(g[1],"sorter",g);for(const g of atlas.plan)add(g[0],"atlas",g);
 const ep=new Map(early.replacements.map(z=>[z[0],z]));ep.set(417735,null);ep.set(417932,null);for(const [a,g]of ep){const iv=rawIntervals.find(z=>z[0]===a);require(iv,"missing old extent");if(!plan.patch.some(t=>t[1][0]<iv[1]&&iv[0]<t[1][1]))add(iv,"small",g)}
 const intervals=[...roots.values()].sort((a,b)=>a.site[0]-b.site[0]);require(intervals.length===889&&intervals.every((v,i)=>!i||intervals[i-1].site[1]<=v.site[0]),"overlapping active roots");
 const graft={5736253:"273",4155782:"5894301",4154405:"3081594",4161906:"9384015",4164222:"591",4175232:"841",4168651:"451",4171445:"091",4179033:"593"},dag=new Map(atlas.dag.map(r=>[r[0],r])),atlasRefs=new Set,counters={overlayEntries:0,overlayWorlds:0,donorVirtualY:0,splicedRoots:0,fullRoots:0,retainedTriples:0,auxDrops:[],sorterZero:0,rareRgroups:[]};
 const macroUse={calls:0,targets:0};
 function safe(C,b,M){macroUse.calls++;macroUse.targets+=C.length;for(const x of C){let z=b,m=M,found=[];for(const d of digits){[z,m]=step(z,m,d);if(outcome(137,d,x))found.push(d)}let count=found.map(()=>0);for(let i=0;i<found.length;i++)for(let j=i+1;j<found.length;j++){const q=found[i]+found[j];[z,m]=step(z,m,q);count[outcome(138,q,x)===2?j:i]++}const reply=found.slice().sort((u,v)=>count[found.indexOf(u)]-count[found.indexOf(v)]).join("");require(z===0&&reply===x,"safe zero physically failed")}return 0}
 function divide(n,C,physical){const H=group(C,n.tag,physical),out=[];for(let [r,i,j] of n.edges){const rr=edgeTag(n.tag,n.q,r);if(H.has(rr)){out.push([r,i,j,H.get(rr)]);H.delete(rr)}}require(!H.size,"missing archive physical reply");return out}
 function donor(site,iv,C,b,M,F,src,s,enabled){if(!b){counters.sorterZero++;return leaf("sorter",site,iv[0],C,b,M,safe(C,b,M))}const n=read(...iv);
 if("id" in n){const a=X[n.id],submit=support(a)===src?F(a):"";return leaf("sorter",site,iv[0],C,b,M,scoreS(C,b,submit))}
 if(enabled&&graft[iv[0]]){counters.overlayEntries++;counters.overlayWorlds+=C.length;let q=F(graft[iv[0]]),[v,N]=step(b,M,q),total=0;for(const c of group(C,139,q).values()){
 if(c.length===1)total+=leaf("sorter",site,iv[0],c,v,N,v*wt(c[0]));else if(c.length===2&&v>=2){let pair;for(let i=0;i<s.length&&!pair;i++)for(let j=i+1;j<s.length&&!pair;j++){const a=s[i]+s[j];if(outcome(138,a,c[0])!==outcome(138,a,c[1]))pair=a}
 require(pair,"no separator");let[bb,mm]=step(v,N,pair);for(const d of group(c,138,pair).values()){require(d.length===1,"pair L");total+=leaf("sorter",site,iv[0],d,bb,mm,bb*wt(d[0]))}}
 else{const w=sumWT(c);require(c.length>1,"duplicate"); // the incumbent's physical all-pairs completion ends with zero, not an assumed zero score
 for(const x of c){let z=v,U=N,count=Object.fromEntries([...s].map(a=>[a,0]));for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++){let a=s[i],h=s[j],q=a+h;[z,U]=step(z,U,q);count[outcome(138,q,x)===2?h:a]++}require(z===0&&[...s].sort((a,h)=>count[a]-count[h]).join("")===x,"zero macro")}
 total+=leaf("sorter",site,iv[0],c,v,N,0)}}return total}
 let q=F(n.q),[nb,nm]=n.tag===137?[b,M]:step(b,M,q),parts=divide(n,C,q);if(n.tag===137){require(parts.length===1,"virtual-Y nonconstant");counters.donorVirtualY++}return parts.reduce((v,[_,i,j,c])=>v+donor(site,[i,j],c,nb,nm,F,src,s,enabled),0)}
 function sorter(g,C,b,M,history){const [s,iv,bb,mm,hist,original,oldNew,_,ix]=g;require(b===bb&&M===mm&&JSON.stringify(hist)===JSON.stringify(history),"entry Y-only transcript");require(C.length===FAC[s.length]&&C.every(x=>support(x)===s),"full actual support");const [mode,src,from,rows]=plan.dictionary[ix],F=pinMap(src,s,[]);let val;
 if(mode==="full"){counters.fullRoots++;val=donor(iv[0],from,C,b,M,F,src,s,ix===2||ix===3)}
 else{counters.splicedRoots++;const n=read(...from),q=F(n.q);require(n.tag!==137,"stem");let [nb,N]=step(b,M,q),groups=divide(n,C,q);val=0;
 for(const [feedback,i,j,c]of groups){const row=rows.find(r=>r[0]===feedback);require(row,"missing PLAN row");const [,fs,fp,child,expected]=row,sourceNode=read(...fp);require(sourceNode.tag===n.tag&&sourceNode.q.length===q.length,"splice mode/cut/width");let pins=[];for(let a=0;a<q.length;a++){require(fs.includes(sourceNode.q[a])===s.includes(q[a]),"visible role");if(s.includes(q[a]))pins.push([sourceNode.q[a],q[a]])}const E=pinMap(fs,s,pins),rew=E(sourceNode.q);
 require(c.every(x=>outcome(n.tag,q,x)===outcome(n.tag,rew,x)),"physical reply bridge");require(child&&sourceNode.edges.some(([r,lo,hi])=>r===feedback&&lo===child[0]&&hi===child[1]),"splice child");const vv=donor(iv[0],child,c,nb,N,E,fs,s,false);require(vv===expected,"per branch fee replay");val+=vv}}
 require(val===oldNew+(ix===2?12:ix===3?26:0),"sorter replacement payoff");return val}
 function atlaswalk(addr,j,c,b,M,lab){const r=dag.get(j);require(r&&r[2]===b&&r[3]===M,"atlas registered purse");atlasRefs.add(j);let ans=0;const full=lab+[...digits].filter(x=>!lab.includes(x)).join("");require(full.length===10&&new Set(full).size===10,"atlas permutation");const tr=s=>[...s].map(i=>full[+i]).join("");
 if(!r[5]){let best=c[0];for(const x of c)if(wt(x)>wt(best))best=x;const stop=scoreS(c,b,best);ans=leaf("atlas",addr,j,c,b,M,stop<0?safe(c,b,M):stop)}
 else{const [t,s]=r[5],q=tr(s),H=group(c,t,q),[nb,N]=step(b,M,q);require(H.size===r[6].length&&H.size>1,"atlas distinct splits");for(const [response,next,perm]of r[6]){const key=edgeTag(t,s,response),sub=H.get(key);require(sub,"real orbit action mismatch");H.delete(key);ans+=atlaswalk(addr,next,sub,nb,N,tr(perm))}require(!H.size,"atlas unused reply")}
 require(ans===r[4],"DAG value");return ans}
 function maskWalk(addr,words,T,C,b,M){if(T===null){require(C.length===1,"auxiliary not singleton");return leaf("small",addr,null,C,b,M,b*wt(C[0]))}const [s,q,cut,kids]=T,t={R:139,L:138,Y:137,G:128+cut}[s],H=group(C,t,q),[nb,N]=step(b,M,q);require(H.size===kids.length,"auxiliary children");let total=0;
 for(const sub of H.values()){let mask=0;for(const x of sub){const i=words.indexOf(x);require(i>=0,"auxiliary word");mask+=2**i}let rec=kids.find(r=>r[0]===mask);require(rec,"auxiliary mask "+mask);total+=maskWalk(addr,words,rec[1],sub,nb,N)}return total}
 const words79="5803614 5803624 5803694 580361247 580361427 580361724 580361742 580362147 580362417 580362714 580362741 580367124 580367142 580367214 580367241 580367412 580367421".split(" ");
 const sing=ms=>ms.map(x=>[x,null]),toSing=(s,q,mask)=>[s,q,0,sing(Array.from({length:17},(_,i)=>1<<i).filter(v=>(mask&v)!==0))];
 const w79=["R","36142",0,[[1,null],[16,null],[40,toSing("R","12",40)],[4160,toSing("R","14",4160)],[52486,["L","271",0,[[2,null],[4,null],[1024,null],[51456,toSing("R","1724",51456)]]]],[74368,toSing("R","4714",74368)]]];
 function oldPatch(addr,g,C,b,M){if(addr===417735||addr===417932){const [words,t,val]=addr===417735?[aux106.worlds,aux106.policy,106]:[words79,w79,79];require(b===6&&M===960&&words.length===C.length&&C.every(x=>words.includes(x)),"auxiliary root");let v=maskWalk(addr,words,t,C,b,M);require(v===val,"auxiliary expected");counters.auxDrops.push([addr,C.length,v]);return v}
 require(g&&g[1]===b&&g[2]===M,"small entry");const q=g[3],[bb,N]=step(b,M,q),H=group(C,139,q);if(C.length===3){counters.retainedTriples++;require(H.size===3,"retained triple not fully resolved")}else{require(addr===675091&&bb===1,"other R");counters.rareRgroups=[...H.values()].map(c=>c.length).sort((a,b)=>a-b)}
 let total=0;for(const d of H.values()){if(d.length>1)require(d.every(x=>wt(x)===wt(d[0]))&&bb===1,"one-coin zero macro");total+=leaf("small",addr,null,d,bb,N,d.length===1?bb*wt(d[0]):safe(d,bb,N))}return total}
 let raw=0;function descend(i,j,C,b,M,history,bare=false){if(!bare&&roots.has(i)){const e=roots.get(i);require(j===e.site[1]&&!seen.has(i),"invalid patch");seen.add(i);let orig=descend(i,j,C,b,M,null,true);raw+=orig;
 if(e.type==="sorter"){require(orig===e.rec[5],"original sorter subtotal");return sorter(e.rec,C,b,M,history)}
 if(e.type==="small")return oldPatch(i,e.rec,C,b,M);const [iv,n,bb,mm,d,id,lab,old,vv,gain,who,idx]=e.rec;require(C.length===n&&bb===b&&M===mm&&old===orig,"atlas root");const v=atlaswalk(i,idx,C,b,M,lab);require(vv===v,"atlas subtotal");return v}
 const n=read(i,j);if("id" in n){const val=scoreS(C,b,X[n.id]);if(!bare){raw+=val;return leaf("unmodified",i,null,C,b,M,val)}return val}
 let ans=0;const [bb,mm]=step(b,M,n.q);for(const [key,u,v,c]of divide(n,C,n.q)){const h=history&&n.tag===137?history.concat([[n.q,key]]):null;ans+=descend(u,v,c,bb,mm,h,bare)}return ans}
 const payoff=descend(0,tree.length,X,10,0,[]);require(seen.size===889&&atlasRefs.size===8456,"missing edit or DAG");return {payoff,raw,rootWorlds:X.length,roots:seen.size,stats,counters,macroUse,pairFees,dpAudit,cases,binaryRecords}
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
const result=fullAudit(tree,JSON.parse(plan),protectedList,atlas,JSON.parse(early),{worlds,policy:JSON.parse(literals[2])});
console.log(JSON.stringify(result,null,2));
