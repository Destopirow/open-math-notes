
function massOracle(){const F=[1];for(let i=1;i<=10;i++)F.push(i*F[i-1]);const back=F.slice(0,10).reverse();
 function hist(v){return v.map((_,k)=>{let coeff=Array.from({length:k+1},()=>Array(9).fill(0));coeff[0][0]=1;
    for(let d=0;d<10;d++){if(d===k)continue;let u=v[d];for(let a=k;a>0;a--)for(let r=u;r<=8;r++)coeff[a][r]+=coeff[a-1][r-u];}
    return coeff[k].map(x=>x*F[k]);});}
 function* vectors(pref=[],left=8,n=10){if(n===1){yield [...pref,left];return;}for(let j=0;j<=left;j++)yield* vectors([...pref,j],left-j,n-1);}
 return {hist,vectors,F,back};}
function yAdmission(v, H, P, prim){
 const {E,opt,contracts,weightLines,zeroGamma,CAP,CAP7,CAP43}=prim, p=v.filter(Boolean).sort((a,b)=>a-b), M=1000000,TA=550000,RE=200000;
 let restored=P.reduce((s,x)=>s+x,0)*M, branch=restored, signed=restored;
 let HULL=0;
 for(let r=0;r<9;r++){
   const cohort=H.flatMap((row,k)=>row[r]?[[k,row[r]]]:[]), price=P[r]*M;
   const N=cohort.reduce((a,[k,n])=>a+n*E.W[k],0), Nmid=cohort.reduce((a,[k,n])=>a+(k>=2&&k<=5?n*E.W[k]:0),0);
   const M1=v.filter((x,k)=>k!==1&&x===r).length;let BS=-price,BR=-price,U=0;let T=[];
   for(const [k,n] of cohort){const w=E.W[k], x=(10*w-N)*M-price;
     BS=Math.max(BS,x-(k<=1?TA*w:0)+RE*(Nmid-(k>=2&&k<=5?w:0)));BR=Math.max(BR,x);
     const full=E.value(k,8,P[r],n);let scoped=opt({k,m:8,p:P[r],n,r,e:v[k],prof:p,y:full});
     if(k===8&&n===161280&&P[r]===100000&&p.length-(v[k]>0?1:0)===5&&r===8-v[k])scoped=scoped<CAP?scoped:CAP;
     if(k===7&&n===30240&&P[r]===100000&&p.length-(v[k]>0?1:0)===5&&r===8-v[k])scoped=scoped<CAP7?scoped:CAP7;
     if(k===7&&n===50400&&P[r]===100000&&p.length-(v[k]>0?1:0)===4&&r===8-v[k])scoped=scoped<CAP43?scoped:CAP43;
     U+=Number(scoped);T.push([k,n,scoped]);
   }
   if(T.length){let K=T.at(-1)[0];
    for(let a=1;a<=9;a++)for(let mode=0;mode<4;mode++){let Q=0;for(let [k,n,y] of T){let z=contracts(E,k,8,P[r],n,a,mode);Q+=Number(z<y?z:y)}
     let common=Math.min(U,Q)-price+weightLines(a,mode,K,8,price);
     let l=mode===0? (a>=6?4:a>=3?3:2):mode===3?1:2;
     let c=a===8?0:r===0?362880+40320*Math.min(M1,l-1):40320*Math.min(M1,l);
     BS=Math.max(BS,common);BR=Math.max(BR,common+TA*c);
    }
   }
   branch+=BR;signed+=Math.min(U,BS);
 }
 let caps=Array(9).fill(0);v.forEach((x,k)=>{if(k!==1)caps[x]++});const gamma=Math.min(685440,362880+40320*caps.reduce((s,n,i)=>s+Math.min(n,i===0?3:4),0));
 let lift=TA*gamma;
 if(signed+lift>=21567600000000){let mask=v.reduce((z,a,i)=>z|(a===0?1<<i:0),0), zr=zeroGamma(8,mask);lift=(TA/11)*Math.min(11*gamma,zr.max+443520*caps.slice(1).reduce((s,n)=>s+Math.min(n,4),0));}
 return Math.min(branch,signed+lift);
}
// Static toy audit. Concatenate skylines in order, input pinned compiled Y8 source and parsed manifest.
function independentY8(pinned, sky, manifest) {
 const primitive = new Function("sky","TAX","CAP","CAP7","CAP43",pinned.slice(0,pinned.indexOf("function proof"))+"return {E,opt,contracts,weightLines,zeroGamma,CAP,CAP7,CAP43};")(sky,550000n,614741430516n,270409302672n,429175290192n);
 const key=(v)=>[v.filter(Boolean).sort((a,b)=>a-b).join(),[v[2],v[8],v[9]].join()].join("/");
 const profiles=new Map;
 for(const {p,groups} of manifest)for(const {A,P} of groups)profiles.set(p.join()+"/"+A.join(),{P:p.join()==="1,1,1,2,3"&&A.join()==="2,0,0"?[375000,30000,60000,60000,30000,100000,60000,60000,30000]:P,n:0,admitted:0});
 const {hist,vectors}=massOracle(), admitted=[];let total=0;
 for(const v of vectors()){const g=profiles.get(key(v));if(!g)throw Error("missing layout");g.n++;total++;const score=yAdmission(v,hist(v),g.P,primitive);
  if(score>=21320718000000){g.admitted++;admitted.push([v.join(),score]);}}
 return {total, admitted, profiles:[...profiles]};
}


function literalY8(roots,CUT){
 const count=roots.map(()=>Array.from({length:10},()=>Array(9).fill(0))),g=roots.map(()=>Array.from({length:10},()=>Array(6).fill(0)));
 const F=[1];for(let i=1;i<=10;i++)F.push(i*F[i-1]);const letters=Array.from({length:10},(_,d)=>d);
 let n=0;
 for(let k=0;k<=9;k++){let w=[],a=roots.map(()=>0);
 function recur(mask){
   if(w.length===k){n++;for(let i=0;i<a.length;i++){let r=a[i];count[i][k][r]++;if(r===1){
      let l=+(w[0]===6),z=+(w[1]===6)+ +(w[2]===1);g[i][k][l*3+z]++;}}
    return;
   }
   for(let d of letters)if(d!==k&&!(mask>>d&1)){w.push(d);roots.forEach((x,i)=>a[i]+=x[d]);recur(mask|1<<d);roots.forEach((x,i)=>a[i]-=x[d]);w.pop();}
 }recur(0);
 }
 return {n,count,g};
}