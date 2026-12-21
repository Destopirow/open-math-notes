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

function worlds(v,r,k,s=""){
 const A=[];
 for(let m=0;m<1024;m++){
   if(size(m)!==k||(m>>k&1))continue;
   const letters=names(m);
   if([...s].some(x=>!letters.includes(x))||letters.reduce((z,d)=>z+v[+d],0)!==r)continue;
   perm(letters.filter(x=>!s.includes(x)),t=>A.push(s+t));
 }
 return A;
}
function directDebt(v,r,s,k,width){
 const A=worlds(v,r,k,s),Z=[...D].filter(x=>v[+x]===0&&x!==String(k)&&!s.includes(x));
 if(!A.length)return {n:0,by:[],lo:0};
 const by=[];
 for(let j=s.length;j<Math.min(k,width);j++){
   const h=new Map;for(const t of A)add(h,t[j]);
   by.push({j,groups:Object.fromEntries([...h].sort())});
 }
 const removed=by.reduce((z,j)=>z+Math.max(...Object.values(j.groups)),0);
 const lo=A.length-removed;
 const widthUsed=Math.max(0,width-s.length);
 for(const d of Z){
   const q=s+d.repeat(widthUsed),obs=q.length===1?String(G(s,q,0)):G(s,q,Math.min(2,q.length-1)).join(",");
   const left=A.filter(t=>(q.length===1?String(G(t,q,0)):G(t,q,Math.min(2,q.length-1)).join(","))===obs).length;
   ok(left===lo,"independent distinct-position debt lower bound reached by common repeated eligible digit");
 }
 return {n:A.length,lo,by};
}
function debtFixture(){
 const v=[2,0,0,1,1,0,0,0,4,0],r=1,q="35527",c=2,
 state=Array.from({length:6},(_,k)=>worlds(v,r,k)), E=new Map;
 for(let k=1;k<=5;k++)for(const t of state[k]){
   const label=G(t,q,c).join(",");if(!E.has(label))E.set(label,Array(6).fill(0));
   E.get(label)[k]++;
 }
 const T=550000,R=200000,one=F[8], records=[];
 for(const s of state[1]){
   const z=G(s,q,c).join(","), C=E.get(z),certain=C[2]*F[7]+C[3]*F[6],
     late=[4,5].map(k=>directDebt(v,r,s,k,5).lo*F[9-k]),lo=certain+late[0]+late[1],
     exact=C.slice(2).reduce((a,b,i)=>a+b*F[7-i],0);
   records.push({s,z,C,certain,late,lo,exact,old:T*one,reduced:Math.max(0,T*one-R*lo),literal:Math.max(0,T*one-R*exact)});
 }
 ok(same(records.map(x=>[x.s,x.z,x.lo,x.exact,x.reduced,x.literal]),[
   ["3","1,0",40176,46752,14140800000,12825600000],
   ["4","0,0",121536,169296,0,0]]),"true actual per-label credits");
 const cohort=[4,5].map(k=>worlds(v,r,k,"3"));
 const minima=[Infinity,Infinity],minWords=[[],[]];let joint=Infinity,witness=[];
 for(const d of D)for(const e of D){
   const w="355"+d+e,key=G("3",w,2).join(","),vals=cohort.map(A=>A.filter(t=>G(t,w,2).join(",")===key).length);
   for(let i=0;i<2;i++){
     if(vals[i]<minima[i]){minima[i]=vals[i];minWords[i]=[];}
     if(vals[i]===minima[i])minWords[i].push(w);
   }
   const actual=vals[0]*F[5]+vals[1]*F[4];
   if(actual<joint){joint=actual;witness=[];}
   if(actual===joint)witness.push(w);
 }
 const weightedSeparated=minima[0]*F[5]+minima[1]*F[4];
 ok(same([minima,weightedSeparated,joint],[[60,72],8928,9504])&&witness.includes("35551")&&
   !minWords[0].some(q=>minWords[1].includes(q)),"genuinely incompatible common physical tail");
 const vz=[2,1,1,1,1,1,1,1,0,0],t2=worlds(vz,0,2);
 const empty=directDebt(vz,0,"",2,1).lo, singles=worlds(vz,0,1).map(s=>directDebt(vz,0,s,2,1).lo).reduce((a,b)=>a+b,0);
 const zero=t2.filter(t=>G(t,"0",0)===0);
 ok(same([zero.length,empty,singles],[2,1,2]),"actual width-one zero overlap, no duplicate debt");
 return {records,conditional:{k:[4,5],minima,oneTypeWitnessSetSizes:minWords.map(L=>L.length),weightedSeparated,joint,witness},
   zero:{trueScalarZero:zero,empty,singles}};
}
function occupancyFixture(){
 const v=[1,1,1,1,1,1,1,1,1,0],r=1,C=[worlds(v,r,1),worlds(v,r,2)], suffixes=[...D];
 const per=C.map(A=>A.map(t=>({t,labels:[...new Set(suffixes.map(d=>G(t,"1"+d,1).join(",")))]})));
 const cap=maxflow(per.flat().map(x=>({labels:x.labels,m:1})),1);
 const real=Math.max(...suffixes.map(d=>new Set(C.flat().map(t=>G(t,"1"+d,1).join(","))).size));
 ok(same(C.map(a=>a.length),[8,16])&&same([cap.labels,cap.cap,real],[4,3,3]),"actual first-layer common occupancy with one indivisible rare type");
 const L=["0,0","0,1","1,0","1,1"];
 // Finite coexistence check on this actual graph only; these signed concave
 // curves are chosen test weights, not game payoff curves.
 function possible(A){
   const M=new Map,H=[0,0,0,0];
   function go(i){
     if(i===A.length){const key=H.join();if(!M.has(key))M.set(key,H.slice());return;}
     for(const z of A[i].labels){const j=L.indexOf(z);H[j]++;go(i+1);H[j]--;}
   }
   go(0);return [...M.values()];
 }
 const P=per.map(possible), f=(k,n)=>n*(k?4:6)-n*(n-1)/2;
 const scores=P.map((A,i)=>A.map(H=>[H.reduce((t,x)=>t+f(i,x),0),H.reduce((z,n,j)=>z|(+!!n<<j),0)]));
 const fx=scores.map(A=>Math.max(...A.map(v=>v[0]))), joined=Math.max(...scores[0].flatMap(a=>scores[1].map(b=>a[0]+b[0]+7*size(a[1]|b[1]))));
 ok(joined===fx[0]+fx[1]+7*cap.cap,"finite simultaneous rewards only on actual one named fixture");
 return {targets:C.map(x=>x.length),reach:cap.labels,transport:cap.cap,physical:real,
   leftHits:per.flat().filter(x=>x.labels.some(z=>z[0]==="1")),fixedHistograms:P.map(A=>A.length),scoredFixture:{fx,joined}};
}
function roots9(){
 const data=[];let physical=0;
 for(let i=0;i<9;i++)for(let m=0;m<1<<9;m++)if(!(m>>i&1)&&size(m)===6){
   const v=Array.from({length:10},(_,j)=>j===i?3:(m>>j&1));data.push(v.join(""));physical++;
 }
 ok(new Set(data).size===252&&physical===252,"every true Y9 SAFE group identity with real ninth coefficient zero");
 const repeated=1+ +(9===9),fresh=1+ +(8===9);
 return {profile:[1,1,1,1,1,1,3],q9:0,physical,repeatedWidth9Fee:repeated,freshWidth8Fee:fresh};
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
function replayAction(c,cold,manifest){
 const {v,r,a,m,P,V,K,hh,types}=c;
 const prices=manifest.find(x=>same(x.p,v.filter(q=>q>0).sort((a,b)=>a-b)))?.groups.find(x=>same(x.A,[v[2],v[8],v[9]]))?.P;
 ok(same(prices,P),"actual root normalization in true immutable manifest");
 const fee=1+ +(a===m);ok(m===8&&a===6&&fee===1,"true physical root and next G fee");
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
 ok(same(c.HUL,cold.HUL)&&same(c.V,cold.V)&&same(c.P,cold.P)&&same(c.types,cold.types),"same inherited arithmetic inputs under causal ablation");
 const singletons=[...D].filter(x=>x!=="1"&&v[+x]===r);
 const lower={};
 for(const d of singletons){lower[d]=0;for(let k=2;k<=5;k++)if(Math.min(k,a)>h)lower[d]+=F[9-k]*directDebt(v,r,d,k,a).lo;}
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
 let best=-Infinity,noBest=-Infinity,debtOnly=-Infinity,occOnly=-Infinity,count=0,winners=[],oldWins=[], specific=[], cuts=Array(a).fill(-Infinity),strictOcc=0,strictDebt=0;
 function checkWord(q,cut){
   let val=-price,no=-price;
   const union=new Set,report=[],gsAll=[],short=new Map,middle=new Map;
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
     gsAll.push(...gs);
     if(!e1&&!e2)for(const g of gs){
       const z=g.labels[0];
       if(k<=1)short.set(z,Math.max(short.get(z)??0,F[9-k]));
       if(k>=2&&k<=5)add(middle,z,g.m*F[9-k]);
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
   const active=maxflow(gsAll,1).cap;
   ok(active<=union.size,"real merged first-layer count dominated by union");
   const oldPrice=ceilBig(price*BigInt(union.size),BigInt(U)),newPrice=ceilBig(price*BigInt(active),BigInt(U)),
     oldReturn=oldPrice<proofReturn?oldPrice:proofReturn,newReturn=newPrice<proofReturn?newPrice:proofReturn;
   for(const d of singletons)add(middle,d===q[0]?"1,0":"0,0",lower[d]);
   const oldCredit=BigInt(550000*40320*Math.min(singletons.length,singletons.includes(q[0])?2:1));
   const certified=BigInt([...short].reduce((z,[k,w])=>z+Math.max(0,550000*w-200000*(middle.get(k)??0)),0));
   const newCredit=certified<oldCredit?certified:oldCredit;
   if(newCredit<oldCredit)strictDebt++;if(newReturn<oldReturn)strictOcc++;
   const s=Number(val+newReturn+newCredit),t=Number(val+oldReturn+oldCredit);
   debtOnly=Math.max(debtOnly,Number(val+oldReturn+newCredit));occOnly=Math.max(occOnly,Number(val+newReturn+oldCredit));
   ok(Number.isSafeInteger(s)&&Number.isSafeInteger(t),"exact ledger arithmetic");
   if(s>best){best=s;winners=[];}if(s===best)winners.push([q,cut]);
   if(t>noBest){noBest=t;oldWins=[];}if(t===noBest)oldWins.push([q,cut]);
   cuts[cut]=Math.max(cuts[cut],s);count++;
   if((q===c.q&&cut===c.cut)||(q===cold.q&&cut===cold.cut))specific.push({
     q,cut,union:union.size,firstLayer:active,newReturn:Number(newReturn),oldReturn:Number(oldReturn),
     newCredit:Number(newCredit),oldCredit:Number(oldCredit),trueShort:hist(short),forcedMiddle:hist(middle),byType:report,bound:s,oldBound:t});
 }
 function build(q){
   if(q.length===h){for(let cut=1;cut<a;cut++)checkWord(q,cut);return;}
   for(const d of alphabet)build(q+d);
 }
 build("");
 ok(count===c.n&&count===cold.n&&best===c.best&&noBest===cold.best&&specific.length===2&&
  specific.some(x=>x.q===c.q&&x.cut===c.cut&&x.firstLayer===c.labels&&x.bound===c.best)&&
  specific.some(x=>x.q===cold.q&&x.cut===cold.cut&&x.union===cold.labels&&x.oldBound===cold.best),
  "independent dangerous action complete physical maxima");
 ok(cuts.slice(1).every(Number.isFinite)&&cuts.slice(h+1).length>0,"strict cuts beyond prefix actually visited");
 return {v,r,a,fee,alphabet,prefixLength:h,candidatePrefixCuts:count,best,noBest,debtOnly,occOnly,strictOcc,strictDebt,winners,oldWins,
   cutMaxima:cuts.slice(1),selected:specific,rootTargetRows:vhist,withinCutCache:mem.map(x=>x.size)};
}

console.log(JSON.stringify({fixture:debtFixture(),coexistence:occupancyFixture(),Y9:roots9(),Y8:groups(manifest),peak:replayAction(caps[0],caps[1],manifest)},null,2));
