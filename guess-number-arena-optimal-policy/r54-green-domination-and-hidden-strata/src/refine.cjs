// Allow a refinement of the template action then follow its old observable arm on the actual new subset.
const fs=require('fs'),path=require('path'),A=require('../inputs/native.cjs'),r=path.resolve(__dirname,'..'),ga=process.argv[2],pfile=process.argv[3],out=process.argv[4],P=JSON.parse(fs.readFileSync(pfile)),W=JSON.parse(fs.readFileSync(r+'/inputs/names.json')),s={'7':ga[7],[ga[7]]:'7'},U=W.map(t=>t.length===7?t:[...t].map(d=>s[d]||d).join('')).sort(),M0=768;
const ar=Array.from({length:10},()=>new Map());function put(k,q){ar[q.length].set(k+':'+q,[k,q])}
function pool(p){if(!p)return;put(p[0],p[1]);for(let [_,c]of p[2])pool(c)}
pool(P);pool(JSON.parse(fs.readFileSync(r+'/inputs/r52-native.json')));for(let w=1;w<=9;w++){let qs=new Set();if(w<=3)for(let i=0;i<10**w;i++)qs.add(String(i).padStart(w,'0'));else for(let i=0;i<10;i++){qs.add(String(i).repeat(w)); for(let j=0;j<10;j++)if(i!==j)for(let at=0;at<w;at++)qs.add(String(i).repeat(at)+String(j)+String(i).repeat(w-at-1));}
for(let q of qs)for(let k of [...(w===1?[128]:Array.from({length:w-1},(_,i)=>129+i)),137,138,...(w===1?[]:[139])])put(k,q)}
let pools=ar.map(m=>[...m.values()]),worlds=U.length;
function hold(C,b){let W=0,m=0;for(let t of C){let w=A.weight(t);W+=w;m=Math.max(m,w)}return Math.max(0,(b+1)*m-W)}
let trials=0,valid=0,uniq=0,dedup=0,potential=0,lim=30,swaps=[],templateID=0;
function tx(p){if(!p)return null;let [k,q,z]=p;return {k,q,id:templateID++,ch:new Map(z.map(([t,a])=>[A.obs(k,q,t),tx(a)]))}}
const T=tx(P);const mass=C=>C.reduce((s,t)=>s+A.weight(t),0);
function base(p,C,b,M,emit=false){
 let hv=hold(C,b);if(!p||C.length===1)return emit?[hv,null]:hv;
 let bb=b-1-((M>>p.q.length)&1),mm=M|1<<p.q.length;if(bb<0||bb*mass(C)<=hv)return emit?[hv,null]:hv;
 let v=0,ch=[];for(let [y,c] of A.parts(C,p.k,p.q)){
  let z=base(p.ch.get(y),c,bb,mm,emit);if(emit){v+=z[0];if(z[1])ch.push([c[0],z[1]])}else v+=z;
 }return emit?(v<=hv?[hv,null]:[v,[p.k,p.q,ch]]):Math.max(hv,v)
}
let rootB=[];
function opt(C,p,b,M,depth){
 let hv=hold(C,b);if(!p||C.length===1)return [hv,null,[]];
 let G=A.parts(C,p.k,p.q),bb=b-1-((M>>p.q.length)&1),mc=M|1<<p.q.length, val=0,children=[],mods=[];
 for(let [y,c] of G){let [v,plan,z]=opt(c,p.ch.get(y),bb,mc,depth+1);val+=v;if(plan)children.push([c[0],plan]);mods.push(...z)}
 let plan=[p.k,p.q,children];if(hv>=val){val=hv;plan=null;mods=[]}
 if(C.length>lim)return [val,plan,mods];
 let ys=C.map(t=>A.obs(p.k,p.q,t)),W=mass(C),initial=val,win=null;
 // One substitute per root-to-leaf path; new cells must refine this particular original query.
 for(let w=1;w<=9;w++){
  let rb=b-1-((M>>w)&1),rm=M|1<<w;if(rb<0||rb*W<=val)continue;
  let cache=new Map(),sets=new Set();
  for(let [k,q] of pools[w]){
   if(rb*W<=val)break;
   if((k===137||k===138)&&q.length+1<G.size || k>=128&&k<137&&((q.length===1?2:(k-127)*(q.length+129-k))<G.size))continue;
   trials++;let cuts=new Map(),ok=true;for(let i=0;i<C.length;i++){let y=A.obs(k,q,C[i]),mask=cuts.get(y)||0;if(mask&&ys[31-Math.clz32(mask&-mask)]!==ys[i]){ok=false;break}cuts.set(y,mask|(1<<i))}if(!ok)continue; valid++;
   let sig=[...cuts.values()].sort((a,b)=>a-b).join(',');if(sets.has(sig)){dedup++;continue}sets.add(sig);uniq++;
   let v=0;for(let ms of cuts.values()){let gain=cache.get(ms);if(gain===undefined){let cs=C.filter((t,i)=>(ms>>i)&1),y=ys[31-Math.clz32(ms&-ms)];gain=base(p.ch.get(y),cs,rb,rm);cache.set(ms,gain)}v+=gain}
   if(v>val){val=v;win=[k,q,rb,rm,cuts.size];}
  }
 }
 if(win){let [k,q,rb,rm,nb]=win,ch=[];for(let [y,cs] of A.parts(C,k,q)){let y0=A.obs(p.k,p.q,cs[0]);if(!cs.every(t=>A.obs(p.k,p.q,t)===y0))throw Error('not a refinement');let [v,pp]=base(p.ch.get(y0),cs,rb,rm,true);if(pp)ch.push([cs[0],pp])}plan=[k,q,ch];mods=[{depth,C:C.length,first:C[0],b,M,from:[p.k,p.q,G.size],to:[k,q,nb],best_without:initial,value:val,delta_over_descendants:val-initial}];potential++;}
 return [val,plan,mods]
}
let [v,plan,mods]=opt(U,T,8,M0,0),old=A.signed(U,8,M0,P),lit=A.signed(U,8,M0,plan);if(v!==lit[0]||v!==A.score(U,8,M0,plan))throw Error('bad replay');let res={ga,limit:lim,original_signed:old,compiled_signed:lit,trials,valid,uniq,dedup,potential,substitutions:mods};console.log('refine',ga,old,lit,mods.length);fs.writeFileSync(out+'.json',JSON.stringify(res,null,2)+'\n');fs.writeFileSync(out+'.plan.json',JSON.stringify(plan)+'\n')
