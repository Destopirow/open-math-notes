// Uses shared established E.value, price adjustment, and forced mode×width contracts.
// Function body intentionally standalone for injection after those definitions.
const E=makeEngine(sky), opt=adjustment(E), ans=[]; const SCALE=1e6;
function parts2(a,small=1,cur=[],out=[]){if(!a){out.push(cur);return out;}for(let n=small;n<=a;n++)parts2(a-n,n,cur.concat(n),out);return out;}
for(const m of [6,7,8]){
 const MAP=new Map, p6=[375000,100000,100000,100000,100000,115000,100000];
 if(m!==6)for(let {p,groups} of manifest[m]){
  if(MAP.has(p.join()))throw Error('repeated partition');let g=new Map;
  for(let {A,P} of groups){let a=A.join();if(g.has(a))throw Error('duplicate group');if(m===8&&p.join()==='1,1,1,2,3'&&a==='2,0,0')P=[375000,30000,60000,60000,30000,100000,60000,60000,30000];g.set(a,{P,count:0,tab:new Map});}
  MAP.set(p.join(),g);
 }
 let result={m,n:0,groups:0,best:-1,abs:-1,old:-1}, profiles=parts2(m);if(m!==6&&MAP.size!==profiles.length)throw Error('partition count');
 for(const p of profiles){
   let map=m===6?new Map([['',{P:p6,count:0,tab:new Map}]]):MAP.get(p.join());if(!map)throw Error('missing profile');
   let stock=p.concat(Array(10-p.length).fill(0)),avail=Array(m+1).fill(0),table=new Map,assign=[];
   for(let e of stock)avail[e]++;
   for(let e of new Set(stock)){
     let X=stock.slice();X.splice(X.indexOf(e),1);let tab=Array.from({length:10},()=>Array(m+1).fill(0));
     for(let t=0;t<512;t++){let [k,r]=[0,0];for(let j=0;j<9;j++)if(t>>j&1){k++;r+=X[j];}tab[k][r]+=F[k];}
     for(let k=0;k<=9;k++)if(tab[k].reduce((x,y)=>x+y)!==F[9]/F[9-k])throw Error('unphysical posteriors');
     table.set(e,tab);
   }
   function evalword(){
    const a= m===6?'':[assign[2],assign[8],assign[9]].join();let group=map.get(a);
    if(!group)throw Error('missing mark assignment');group.count++;result.n++;
    const P=group.P;
    function component(k,e){
     let z=k*16+e, row=group.tab.get(z);if(row)return row;
     row=table.get(e)[k].map((n,r)=>{
       if(!n)return null;
       let price=P[r],v=E.value(k,m,price,n),h=m===6?v:opt({k,m,p:price,n,r,e,prof:p,y:v});
       if(m===8&&r===m-e&&price===1e5){let eff=p.length-Number(e>0),cap;
        if(k===8&&eff===5&&n===161280)cap=614741430516n;
        if(k===7&&eff===5&&n===30240)cap=270409302672n;
        if(k===7&&eff===4&&n===50400)cap=429175290192n;
        if(cap!==undefined&&cap<h)h=cap;}
       let w=F[9-k],H=Number(h);return {H,mass:n*w,w,stop:Math.min(H,Math.max(0,((10-n)*w-price)*SCALE)),F:Array.from({length:36},(_,id)=>Math.min(H,Number(contracts(E,k,m,price,n,1+Math.floor(id/4),id%4))))};
     });group.tab.set(z,row);return row;
    }
    let rs=assign.map((e,k)=>component(k,e));let debit=P.reduce((u,v)=>u+v)*SCALE, score=debit, permissive=debit,base=debit;
    for(let r=0;r<=m;r++){
      let m0=0,w0=0,H=0,A=new Float64Array(36),B=new Float64Array(36);
      for(let k=0;k<10;k++){let x=rs[k][r];if(!x)continue;m0+=x.mass;w0=Math.max(w0,x.w);H+=x.H;
       for(let j=0;j<36;j++){A[j]+=x.F[j];B[j]+=Math.max(x.F[j],x.stop);}}
      let stop=Math.max(0,(10*w0-m0-P[r])*SCALE);
      score+=Math.min(H,Math.max(stop,...A));permissive+=Math.min(H,Math.max(...B));base+=H;
    }
    if(![score,permissive,base].every(Number.isSafeInteger))throw Error('sum exactness');
    if(score>result.best){result.best=score;result.winner=assign.slice();}
    result.abs=Math.max(result.abs,permissive);result.old=Math.max(result.old,base);
   }
   function walk(k){
    if(k===10){evalword();return;}
    for(let e=0;e<=m;e++)if(avail[e]){assign[k]=e;avail[e]--;walk(k+1);avail[e]++;}
   }
   walk(0);
   for(let g of map.values()){if(!g.count)throw Error('uncovered manifest mark');result.groups++;}
 }
 ans.push(result);
 // These caches only reuse entries within m since their keys include m or just k/a/shape.
 // Flush amount-dependent entries before the next width to bound peak memory.
 contractMemo.clear();
}
return ans;