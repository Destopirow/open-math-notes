"use strict";
const D="0123456789", F=[1];for(let i=1;i<=10;i++)F[i]=i*F[i-1];
function ok(a,s){if(!a)throw Error(s);}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function names(v){return [...D].filter((x,i)=>v>>i&1);}
function size(v){let r=0;for(;v;v&=v-1)r++;return r;}
function perm(S,v){
 const a=S.slice();
 function f(i){if(i===a.length){v(a.join(""));return;}
   for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];f(i+1);[a[i],a[j]]=[a[j],a[i]];}
 }f(0);
}
function Y(t,Q){let a=0;for(const x of Q)a+=+t.includes(x);return a;}
function G(t,Q,c){
 if(Q.length===1){ok(c===0,"unary scalar");return +t.startsWith(Q);}
 ok(c>0&&c<Q.length,"real strict cut");
 let a=0,b=0;for(let i=0;i<Q.length;i++)if(t[i]===Q[i]){if(i<c)a++;else b++;}return [a,b];
}
function L(t,Q){
 const pos=new Map([...t].map((x,i)=>[x,i])),row=[];
 for(const a of Q){const i=pos.get(a);if(i===undefined)continue;let j=0;while(j<row.length&&row[j]<i)j++;row[j]=i;}
 return row.length;
}
const add=(m,key,n=1)=>m.set(key,(m.get(key)??0)+n);
function maxflow(groups,x){
 const L=[...new Set(groups.flatMap(g=>g.labels))], idx=new Map(L.map((k,i)=>[k,i]));
 const a=groups.length+1+L.length+1,s=0,t=a-1,adj=Array.from({length:a},()=>[]);
 function e(u,v,n){const i=adj[u].length,j=adj[v].length;adj[u].push([v,n,j]);adj[v].push([u,0,i]);}
 for(let i=0;i<groups.length;i++){
   e(s,i+1,groups[i].m);
   for(const z of groups[i].labels)e(i+1,1+groups.length+idx.get(z),groups[i].m);
 }
 for(let i=0;i<L.length;i++)e(1+groups.length+i,t,x);
 let flow=0;
 for(;;){
   const par=Array(a).fill(null),Q=[s];par[s]=[-1,-1];
   for(let i=0;i<Q.length&&par[t]===null;i++){
     const u=Q[i];for(let j=0;j<adj[u].length;j++){
       const [v,c]=adj[u][j];if(c>0&&par[v]===null){par[v]=[u,j];Q.push(v);}
     }
   }
   if(par[t]===null)break;
   let m=Infinity,i=t;while(i!==s){const [u,j]=par[i];m=Math.min(m,adj[u][j][1]);i=u;}
   i=t;while(i!==s){const [u,j]=par[i],edge=adj[u][j];edge[1]-=m;adj[i][edge[2]][1]+=m;i=u;}
   flow+=m;
 }
 return {cap:flow,labels:L.length};
}
function allowedL(p,t,qw){
 // Enumerate all actual prefix subsequences to compute their earliest target finish.
 const n=p.length, first=Array(n+1).fill(Infinity);first[0]=0;
 for(let m=1;m<(1<<n);m++){
   const h=size(m);let cursor=0;
   for(let i=0;i<n;i++)if(m>>i&1){
     let at=t.indexOf(p[i],cursor);if(at<0){cursor=Infinity;break;}cursor=at+1;
   }
   first[h]=Math.min(first[h],cursor);
 }
 const lo=L(t,p), up=Math.max(...first.map((j,i)=>Number.isFinite(j)?i+Math.min(qw,t.length-j):-Infinity));
 return Array.from({length:up-lo+1},(_,i)=>String(lo+i));
}
const ordered=a=>a.slice().sort(), hist=m=>Object.fromEntries([...m].sort((a,b)=>a[0].localeCompare(b[0])));
function fixture(){
 const A=[];
 for(let m=0;m<1024;m++)if(size(m)===5&&!(m>>5&1)&&Y(names(m),"00348888")===1)
   perm(names(m),t=>A.push(t));
 ok(A.length===1200&&new Set(A).size===1200,"true fixture targets");
 const p="337",width=5,c=2,x=200,Gpre=new Map,Lsets=new Map;
 let Gcommon=0,Lcommon=0,WG=[],WL=[],gA=A.map(()=>new Set),lA=A.map(()=>new Set);
 for(const d of D)for(const e of D){
   const q=p+d+e, gh=new Map,lh=new Map;
   for(let i=0;i<A.length;i++){
     const gr=G(A[i],q,c).join(","),lr=String(L(A[i],q));
     add(gh,gr);add(lh,lr);gA[i].add(gr);lA[i].add(lr);
   }
   const ge=[...gh.values()].reduce((z,a)=>z+Math.min(a,x),0),
     le=[...lh.values()].reduce((z,a)=>z+Math.min(a,x),0);
   if(ge>Gcommon){Gcommon=ge;WG=[];}if(ge===Gcommon)WG.push(q);
   if(le>Lcommon){Lcommon=le;WL=[];}if(le===Lcommon)WL.push(q);
 }
 const Gsets=new Map;
 for(let i=0;i<A.length;i++){
   const t=A[i], v=G(t,p,c);add(Gpre,v.join(","));
   const a=Array.from({length:3},(_,j)=>v[0]+","+(v[1]+j)),
     b=allowedL(p,t,width-p.length);
   ok(same(ordered(a),ordered([...gA[i]]))&&same(ordered(b),ordered([...lA[i]])),
     "true 100 literal suffixes attain exactly every per-target transport completion label");
   add(Gsets,ordered(a).join(";"));add(Lsets,ordered(b).join(";"));
 }
 const build=M=>[...M].map(([a,m])=>({labels:a.split(";"),m}));
 const gr=maxflow(build(Gsets),x),lr=maxflow(build(Lsets),x);
 ok(same(hist(Gpre),{"0,0":816,"0,1":144,"1,0":192,"1,1":48}),"independent true prefix groups");
 ok(same([gr.cap,lr.cap,gr.labels,lr.labels,Gcommon,Lcommon],[984,792,8,5,704,600]),"finite independent flow and physical values");
 ok(WG.includes("33712")&&WL.includes("33712"),"literal shared physical witness");
 return {targets:A.length,Gpre:hist(Gpre),Lsets:hist(Lsets),flow:{G:gr,L:lr},common:{G:Gcommon,L:Lcommon,WG,WL}};
}
function groups(manifest){
 const independent=new Map, manifestMap=new Map, v=Array(10).fill(0);
 function visit(i,r){
   if(i===9){
     v[i]=r;
     const p=v.filter(x=>x>0).sort((a,b)=>a-b),key=p.join(".")+"|"+[v[2],v[8],v[9]].join(".");
     add(independent,key);return;
   }
   for(let q=0;q<=r;q++){v[i]=q;visit(i+1,r-q);}
 }
 visit(0,8);
 for(const {p,groups} of manifest)for(const {A,P} of groups){
   const key=p.join(".")+"|"+A.join(".");
   ok(!manifestMap.has(key)&&P.length===9&&P.every(c=>Number.isSafeInteger(c)&&c>=0),"covered true manifest price geometry");
   const t=new Map;for(const j of p.concat(Array(10-p.length).fill(0)))add(t,j);
   for(const j of A){const u=t.get(j)??0;ok(u>0,"physically valid fixed coefficient at lengths 2,8,9");t.set(j,u-1);}
   let n=F[7];for(const u of t.values())n/=F[u];
   ok(Number.isInteger(n),"exact physical coefficient multiplicity");
   manifestMap.set(key,n);
 }
 ok(independent.size===477&&manifestMap.size===477&&[...independent].every(([k,n])=>manifestMap.get(k)===n)
   &&[...independent.values()].reduce((x,y)=>x+y,0)===24310,"exhaustive true Y8 manifest equalities");
 return {groups:independent.size,physical:[...independent.values()].reduce((x,y)=>x+y,0),actualShapes:manifest.length};
}
function actualRows(v,leaf=[]){
 const rows=Array.from({length:9},()=>Array(10).fill(0));
 for(let S=0;S<1024;S++){
   const k=size(S);if(k>9||S>>k&1)continue;
   const r=names(S).reduce((z,d)=>z+v[+d],0);rows[r][k]+=F[k];
 }
 for(let k=0;k<10;k++)ok(rows.reduce((z,x)=>z+x[k],0)===F[9]/F[9-k],"actual full physical target counts by length");
 return {v,rows,active:leaf.map(r=>[r,rows[r].map((j,i)=>j?i:null).filter(j=>j!==null),
   {empty:!!rows[r][0],singletons:[...D].filter(x=>x!=="1"&&v[+x]===r),freshAtWidths:[1,2,3,4,5,6,7,9],repeatWidth:8}])};
}

function standaloneArity(w){
 if(w===1)return 2;
 let max=0;for(let c=1;c<w;c++)max=Math.max(max,(c+1)*(w-c+1));return max;
}
function upperOne(w){
 const z=new Set;
 for(let m=0;m<1<<(w-1);m++){
   const words=m.toString(2).padStart(w-1,"0").split("0").filter(x=>x.length).map(x=>x.length).sort((a,b)=>a-b);
   z.add(words.join(","));
 }
 return Math.max(w+1,standaloneArity(w),z.size);
}
function ceilBig(a,b){return a<=0n?a/b:(a+b-1n)/b;}
function pickPrefix(S,h,visit,p="",used=0){
 if(!h){visit(p);return;}
 for(let j=0;j<S.length;j++)if(!(used>>j&1))pickPrefix(S,h-1,visit,p+S[j],used|1<<j);
}
function replayAction(c,manifest){
 const {v,r,a,m,P,V,K,hh,types}=c;
 const prices=manifest.find(x=>same(x.p,v.filter(q=>q>0).sort((a,b)=>a-b)))?.groups.find(x=>same(x.A,[v[2],v[8],v[9]]))?.P;
 ok(same(prices,P),"actual root normalization in true immutable manifest");
 const fee=1+ +(a===m);ok(m===8&&a===5&&fee===1,"true physical root and next G fee");
 const price=BigInt(P[r])*1000000n,U=standaloneArity(a);
 let u=0;for(let w=1;w<=9;w++)if(w!==m)u=Math.max(u,upperOne(w));
 const b0=Array.from({length:K-a+1},(_,i)=>F[9-a]/F[9-a-i]).reduce((s,z)=>s+z,0);
 const proofReturn=ceilBig(price*BigInt((U-1)*u+Math.min(u,b0*U)),BigInt(U*u));
 ok(U===c.Gl&&Number(proofReturn)===c.restore,"actual inherited price ceiling rederived");
 const vhist=actualRows(v).rows[r], fixed=new Set(),C=new Map(),h=Math.min(a,K,hh),live=new Set;
 for(let mask=0;mask<1024;mask++){
   const k=size(mask);if(k>9||mask>>k&1)continue;const S=names(mask);
   if(S.reduce((z,d)=>z+v[+d],0)!==r)continue;
   for(const d of S)live.add(d);fixed.add(k);
   if(!C.has(k))C.set(k,new Map);
   const p=C.get(k), z=Math.min(h,k),w=F[k-z];
   pickPrefix(S,z,t=>add(p,t,w));
 }
 ok(same([...fixed].sort((a,b)=>a-b),types)&&types.at(-1)===K,"no hidden length omitted; one true observable prefix");
 for(const [k,p] of C)ok([...p.values()].reduce((z,x)=>z+x,0)===vhist[k],"all genuine ordered prefix hist totals");
 const alphabet=[...live].sort(),absent=[...D].find(d=>!live.has(d));if(absent!==undefined)alphabet.push(absent);
 const huls=c.HUL.map(H=>H.map(([n,v])=>[n,BigInt(v)]));
 const slopes=huls.map(H=>H.slice(1).map(([z,p],i)=>[z,ceilBig(p-H[i][1],BigInt(z-H[i][0]))]));
 const mem=types.map(()=>new Map),values=huls.map(H=>{
   const memo=new Map([[0,0n]]);
   return n=>{
     if(memo.has(n))return memo.get(n);
     const j=H.findIndex(([z])=>z>=n);ok(j>0,"root curve coverage");
     const [a,x]=H[j-1],[b,y]=H[j];
     const v=x+ceilBig((y-x)*BigInt(n-a),BigInt(b-a));memo.set(n,v);return v;
   };
 });
 let best=-Infinity,noBest=-Infinity,count=0,winners=[], specific=[], cuts=Array(a).fill(-Infinity);
 function checkWord(q,cut){
   let val=-price,no=-price;
   const union=new Set,report=[];
   for(let ii=0;ii<types.length;ii++){
     const k=types[ii],v0=BigInt(V[k]), H=new Map;
     for(const [p,w] of C.get(k)){
       let x=0,y=0;
       for(let j=0;j<p.length;j++)if(q[j]===p[j]){if(j<cut)x++;else y++;}
       add(H,x+","+y,w);
     }
     let e1=0,e2=0;
     for(let j=Math.min(k,h);j<Math.min(k,a);j++){if(j<cut)e1++;else e2++;}
     const gs=[];
     for(const [label,m] of H){
       const [x,y]=label.split(",").map(Number),A=[];
       for(let i=0;i<=e1;i++)for(let j=0;j<=e2;j++){const v=(x+i)+","+(y+j);A.push(v);union.add(v);}
       gs.push({labels:A,m});
     }
     let uncapped,no1;
     if(!e1&&!e2){
       uncapped=gs.reduce((z,g)=>z+values[ii](g.m),0n);
       no1=uncapped<v0?uncapped:v0;
     }else{
       const key=JSON.stringify(gs.map(g=>[g.labels.join(";"),g.m]).sort((a,b)=>a[0].localeCompare(b[0])));
       uncapped=mem[ii].get(key);
       if(uncapped===undefined){
         const sl=slopes[ii];
         uncapped=sl.at(-1)[1]*BigInt(vhist[k]);
         for(let j=0;j+1<sl.length;j++){
           const flow=maxflow(gs,sl[j][0]).cap;
           uncapped+=(sl[j][1]-sl[j+1][1])*BigInt(flow);
         }
         mem[ii].set(key,uncapped);
       }
       no1=v0;
     }
     const kept=uncapped<v0?uncapped:v0;
     report.push({k,prefixGroups:hist(H),slots:[e1,e2],N:vhist[k],kept:Number(kept),transportUnmet:Number(uncapped),oldCap:Number(v0)});
     val+=kept;no+=no1;
   }
   const actualReturn=ceilBig(price*BigInt(union.size),BigInt(U)), ret=actualReturn<proofReturn?actualReturn:proofReturn,
     letters=[...D].filter(d=>d!=="1"&&v[+d]===r),short=c.a!==c.m?BigInt(550000*40320*Math.min(letters.length,(letters.includes(q[0])?2:1))):0n;
   val+=ret+short;no+=ret+short;
   const s=Number(val),t=Number(no);ok(Number.isSafeInteger(s)&&Number.isSafeInteger(t),"exact ledger arithmetic");
   if(s>best){best=s;winners=[];}if(s===best)winners.push([q,cut]);
   if(t>noBest)noBest=t;
   cuts[cut]=Math.max(cuts[cut],s);count++;
   if(q===c.q&&cut===c.cut)specific.push({q,cut,labels:union.size,leftBeatsPrefix:cut>h,anchorLetters:letters,
     returnSubpoints:Number(ret),shortSubpoints:Number(short),byType:report,bound:s,noTransportUnderSameReturn:t});
 }
 function build(q){
   if(q.length===h){for(let cut=1;cut<a;cut++)checkWord(q,cut);return;}
   for(const d of alphabet)build(q+d);
 }
 build("");
 ok(count===c.n&&best===c.best&&specific.length===1&&specific[0].labels===c.labels,"independent dangerous action complete physical max");
 ok(cuts.slice(1).every(Number.isFinite)&&cuts.slice(h+1).length>0,"strict cuts beyond prefix actually visited");
 return {v,r,a,fee,alphabet,prefixLength:h,candidatePrefixCuts:count,best,noBest,winners,
   cutMaxima:cuts.slice(1),selected:specific[0],rootTargetRows:vhist,withinCutCache:mem.map(x=>x.size)};
}

console.log(JSON.stringify({fixture:fixture(),groups:groups(manifest),danger:caps.map(c=>replayAction(c,manifest))},null,2));
