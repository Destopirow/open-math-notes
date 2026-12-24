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
function ar(m){let s=new Set;for(let i=0;i<(1<<(m-1));i++){const rr=i.toString(2).split("0").map(z=>z.length).filter(Boolean).sort((a,b)=>a-b).join(",");s.add(rr)}return s.size}
function sharp(at,K){const n=at.length,k=Math.max(1,Math.min(n,K));const hi=at.map(a=>a[1]).sort((a,b)=>b-a),pr=at.map(a=>Math.max(0,2*a[1]-a[0])).sort((a,b)=>b-a);let s=0,t=-at.reduce((v,a)=>v+a[0],0);for(let i=0;i<k;i++){t+=2*hi[i];if(i<k-1)s+=pr[i]}return Math.max(s,t)}
function atom(C,wt,key){const groups=new Map;for(let j=0;j<C.length;j++){const k=key(C[j]),a=groups.get(k),w=wt[j];if(a){a[0]+=w;a[1]=Math.max(a[1],w)}else groups.set(k,[w,w])}return [...groups.values()]}
function scan(rep){const [sec,id,site,M,old,V,C]=rep;const fac=[1,1,2,6,24,120,720,5040,40320,362880];const wt=C.map(x=>fac[9-x.length]),W=wt.reduce((a,b)=>a+b,0),all=wt.map(w=>[w,w]),sup=atom(C,wt,x=>[...x].sort().join("")),kmax=Math.max(...C.map(x=>x.length)),n=C.length;
 let alive=[];for(let l=1;l<=9;l++){if(M&(1<<l))continue;const G=atom(C,wt,x=>x.slice(0,l)),variable=Array.from({length:l},(_,i)=>new Set(C.map(x=>x[i])).size>1?1:0);
 for(let cut=+(l>1);cut<Math.max(l,1);cut++){const v1=variable.slice(0,cut).reduce((s,x)=>s+x,0),v2=variable.slice(cut).reduce((s,x)=>s+x,0);if(sharp(G,(1+v1)*(1+v2))>V)alive.push([l,128+cut])}
 if(sharp(sup,l+1)>V)alive.push([l,137]);if(sharp(all,Math.min(l,kmax)+(sup.length===1?0:1))>V)alive.push([l,138]);if(sharp(all,ar(l))>V)alive.push([l,139])}
 return alive}
function verifyUpper(reps,from,to){
 const fact=[1,1,2,6,24,120,720,5040,40320,362880],pop=new Uint8Array(512),nextL=new Uint16Array(512*10);for(let s=0;s<512;s++){pop[s]=s?1+pop[s&(s-1)]:0;for(let p=0;p<10;p++){if(p===9){nextL[s*10+p]=s;continue}const z=s&~((1<<p)-1),old=z&-z;nextL[s*10+p]=(s^old)|(1<<p)}}
 const codeR=Array.from({length:10},(_,w)=>{const map=new Map;return Array.from({length:1<<Math.max(0,w-1)},(_,p)=>{let h=p.toString(2).split("0").filter(x=>x).map(s=>s.length).sort((a,b)=>a-b).join(".");if(!map.has(h))map.set(h,map.size);return map.get(h)})});
 const metric={},testedByCase=[],freshByWidth=Array(10).fill(0);let largest=0;for(let ix=from;ix<Math.min(to,reps.length);ix++){
 const row=reps[ix],[sec,id,site,M,old,V,C]=row,wt=Int32Array.from(C.map(x=>fact[9-x.length])),n=C.length;
 const accepted=scan(row);let tests=0;for(let w=1;w<=9;w++)if(!(M&(1<<w)))freshByWidth[w]++;
 if(!accepted.length){testedByCase.push(0);continue}
 const pos=new Uint8Array(n*10).fill(9),arc=new Uint8Array(n*100),seenD=new Set;
 for(let i=0;i<n;i++){for(let j=0;j<C[i].length;j++){let d=+C[i][j];pos[i*10+d]=j;seenD.add(d);if(j)arc[i*100+(+C[i][j-1])*10+d]=1}}
 const alphabet=[...seenD].sort((a,b)=>a-b),missing=Array.from({length:10},(_,a)=>a).find(a=>!seenD.has(a));if(missing!==undefined)alphabet.push(missing);
 for(const [w,t]of accepted){largest=Math.max(largest,w);if(w>6)throw Error("unexpected unpruned width: "+w);
 const gains=new Int32Array(70),top=new Int32Array(70),mark=new Uint32Array(70),used=new Uint8Array(70);let runs=0;
 const lookup=Array.from({length:w},(_,d)=>alphabet);
 if(t<=136){for(let j=0;j<w;j++){
 const col=new Map;for(const d of alphabet){let ar="";for(let i=0;i<n;i++)ar+=+(pos[i*10+d]===j);if(!ar.includes("0")||!ar.includes("1"))ar="constant";if(!col.has(ar))col.set(ar,d)}lookup[j]=[...col.values()]}}
 // For Y, order never matters, including repeated membership columns.
 const memo=Array.from({length:w+1},()=>new Set);const states=Array.from({length:w+1},()=>new Uint16Array(n)),q=[];
 function visit(depth,prev,minY){
  if(depth>=2){const key=(depth===w?'':t===139?String.fromCharCode(prev):t===137?String.fromCharCode(minY):'')+String.fromCharCode(...states[depth]);const table=memo[depth];if(table.has(key))return;table.add(key)}if(depth===w){runs++;let usedN=0;const state=states[depth],r=codeR[w];for(let i=0;i<n;i++){const v=t===139?r[state[i]]:t===138?pop[state[i]]:state[i];if(mark[v]!==runs){mark[v]=runs;gains[v]=wt[i];top[v]=wt[i];used[usedN++]=v}else{gains[v]+=wt[i];if(top[v]<wt[i])top[v]=wt[i]}}
   let total=0;for(let j=0;j<usedN;j++){const v=used[j];total+=Math.max(0,2*top[v]-gains[v])}if(total>V)throw Error("better physical option "+JSON.stringify([ix,id,site,t,q,C,V,total]));return}
  const a=states[depth],b=states[1+depth],opts=lookup[depth];for(let o=t===137?minY:0;o<opts.length;o++){const d=opts[o];q[depth]=d;
   if(t===139){if(depth>0)for(let i=0,h=10*prev+d;i<n;i++,h+=100)b[i]=(a[i]<<1)|arc[h]}
   else if(t===138){for(let i=0,h=d;i<n;i++,h+=10)b[i]=nextL[a[i]*10+pos[h]]}
   else if(t===137){for(let i=0,h=d;i<n;i++,h+=10)b[i]=a[i]+(pos[h]!==9)}
   else{const unit=depth<t-128?10:1;for(let i=0,h=d;i<n;i++,h+=10)b[i]=a[i]+unit*(pos[h]===depth)}
   visit(depth+1,d,o)}
 }visit(0,-1,0);
 tests+=runs;const k=t+":"+w;metric[k]=(metric[k]||0)+runs}
 testedByCase.push(tests)}
return {from,to:Math.min(to,reps.length),largest,freshByWidth,metric,testedByCase}}
function literalCheck(rows,P){let out=[];for(const row of rows){const [sec,id,site,M,old,expected,C]=row;let count=0,per={},whose=null;const W=C.reduce((s,x)=>s+P.wt(x),0),h=Math.max(...C.map(P.wt));let best=Math.max(0,3*h-W);for(let l=1;l<=9;l++){if(M&(1<<l))continue;if(l>4)throw Error("literal budget");for(let i=0;i<10**l;i++){let q=String(i).padStart(l,"0");const cuts=l===1?[128]:Array.from({length:l-1},(_,v)=>129+v);for(let tag of [137,138,139,...cuts]){let total=0;for(const cell of P.group(C,tag,q).values())total+=Math.max(0,2*Math.max(...cell.map(P.wt))-cell.reduce((s,x)=>s+P.wt(x),0));count++;if(total>best){best=total;whose=[tag,q]}}}}if(best!==expected)throw Error("literal exhaustive "+JSON.stringify([id,best,expected]));out.push([sec,id,C.length,M,best,count,whose])}return out}
function capTests(){let counts=0,partitions=0;for(let n=1;n<=6;n++)for(let i=0;i<9;i++)for(let b=0;b<=3;b++){const atoms=Array.from({length:n},(_,j)=>{let h=1+((i*7+j*5)%9),W=h+((i+3*j)*(1+j))%20;return [W,h]});const maxBy=Array(n+1).fill(-1),G=[];function f(ix){if(ix===n){let s=0;G.forEach(([W,h])=>s+=Math.max(0,(b+1)*h-W));maxBy[G.length]=Math.max(maxBy[G.length],s);partitions++;return}for(let j=0;j<G.length;j++){let old=G[j],a=atoms[ix];G[j]=[old[0]+a[0],Math.max(old[1],a[1])];f(ix+1);G[j]=old}G.push(atoms[ix]);f(ix+1);G.pop()}f(0);for(let k=1;k<=n;k++){let hp=atoms.map(x=>x[1]).sort((a,b)=>b-a),pp=atoms.map(([w,h])=>Math.max(0,(b+1)*h-w)).sort((a,b)=>b-a),sum=a=>a.reduce((s,x)=>s+x,0),formula=Math.max(sum(pp.slice(0,k-1)),(b+1)*sum(hp.slice(0,k))-sum(atoms.map(x=>x[0])));if(formula!==Math.max(...maxBy.slice(1,k+1)))throw Error("capacity counterexample");counts++}}return {counts,partitions}}
function complete(live){
 const real=new Map;for(const [sec,id,site,M,old,V,C]of live){const k=sec==='sorter'?JSON.stringify([sec,id,M,old,C]):JSON.stringify([sec,id,site]);const prev=real.get(k);
 if(prev){if(V!==prev[5]||JSON.stringify(C)!==JSON.stringify(prev[6]))throw Error('inconsistent canonical cell');prev[7]++}else real.set(k,[sec,id,site,M,old,V,C,1])}
 const reps=[...real.values()];if(live.length!==32633||reps.length!==21818)throw Error('unexpected coverage');
 const P=primitives(new Uint8Array(0));let stoppingTies=0;
 for(const row of reps){let wt=row[6].map(P.wt),v=Math.max(0,3*Math.max(...wt)-wt.reduce((s,x)=>s+x,0));if(v>row[5])throw Error('better immediate submission');if(v===row[5])stoppingTies++}
 let result={representatives:reps.length,physical:live.length,width:0,liveAfterCapacity:0,allModeWidthUpperOnly:0,distinctTerminalVectorsTested:0,metrics:{},fresh:Array(10).fill(0),totalCoverage:true,last:0,sharpTests:capTests()};
 for(let i=0;i<reps.length;i+=200){let z=verifyUpper(reps,i,i+200);if(z.from!==result.last)throw Error('skipped representative');result.last=z.to;result.width=Math.max(z.largest,result.width);for(let j=0;j<10;j++)result.fresh[j]+=z.freshByWidth[j];for(let [k,v]of Object.entries(z.metric))result.metrics[k]=(result.metrics[k]||0)+v;for(const c of z.testedByCase){result.distinctTerminalVectorsTested+=c;if(c)result.liveAfterCapacity++;else result.allModeWidthUpperOnly++}}
 const chk=[['raw',1382527],['raw',676100],['sorter',[4,3104106]],['raw',213181],['raw',3029568]].map(([s,a])=>reps.find(r=>r[0]===s&&JSON.stringify(r[1])===JSON.stringify(a)));
 result.literalChecks=literalCheck(chk,P);result.stoppingTies=stoppingTies;return result
}
const fs=require('node:fs');if(!process.argv[2])throw Error('node exact-upper.cjs live-cells.json');console.log(JSON.stringify(complete(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
