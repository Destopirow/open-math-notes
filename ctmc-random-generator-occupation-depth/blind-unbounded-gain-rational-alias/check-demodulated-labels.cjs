'use strict';
function run(){const yes=(x,s)=>{if(!x)throw Error(s);};
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),mod=(a,n)=>(a%n+n)%n;
 const out={status:'PASS',cesaroProjectionCells:0,idempotentCells:0,allGainInvariantCells:0,massOrderedAliasBounds:0,nonflatPureWords:0,baselinePairCells:0,mixedBlindModes:0};
 for(const n of [12,15,20,28,35]){const grid=Array.from({length:n},(_,i)=>i);
  for(const h of [0,1]){const x=grid.map(j=>((7*j*j+3*j*h+9*h*j*j+8*j)%31)-15);
   for(let r=0;r<n;r++){const d=gcd(n,r),q=n/d;
    const v=grid.map(j=>grid.reduce((s,b)=>s+x[mod(j-b*r,n)],0));
    const w=grid.map(j=>grid.filter(l=>l%d===0).reduce((s,l)=>s+x[mod(j-l,n)],0));
    for(const j of grid){yes(v[j]===d*w[j],'demod Cesaro differs from subgroup');out.cesaroProjectionCells++;
     yes(grid.reduce((s,b)=>s+v[mod(j-b*r,n)],0)===n*v[j],'projection not idempotent');out.idempotentCells++;}
    const f=3;
    for(let b=0;b<n;b++)for(const j of grid){
     yes(w[mod(j-b*f,n)]===w[mod(j-b*(f+r),n)],'common invariant not subtractible at all gains');out.allGainInvariantCells++;}
   }
  }
 }
 const le=(x,y)=>x[0]*y[1]<=y[0]*x[1],min=(x,y)=>le(x,y)?x:y,max=(x,y)=>le(x,y)?y:x;
 for(const N of [35,60,84,105]){
  const dn=x=>Math.min(mod(x,N),N-mod(x,N)),den=x=>N/gcd(mod(x,N),N);
  for(let h=1;h<=42;h++){const s=[0,3+h%7,14+h%13],u=[0,mod(s[1]+h%5-2,N),mod(s[2]+h%7-3,N)],w=[1+h%9,3+h%7,2+h%17],T=w.reduce((a,b)=>a+b);
   const noise=Math.max(...w.map((a,j)=>a*dn(s[j]-u[j]))); // δ=noise/(N*T).
   if(!noise)continue;
   let R=[noise,N*T];for(let q=1;q<=N;q++)for(let l=0;l<3;l++)for(let j=0;j<l;j++){
    let d=dn(q*(s[j]-s[l]));R=max(R,d?min([1,q],[noise,T*d]):[1,q]);}
   const order=[0,1,2].sort((a,b)=>w[b]-w[a]);
   for(let z=0;z<3;z++){let g=order[z];
    for(const l of order.slice(z+1))for(const [off,fac] of [[u[l]-s[g],1],[s[l]-u[g],1],[u[l]-u[g],2]]){
     yes(le([w[l],T*den(off)],[fac*R[0],R[1]]),'off-label term exceeds sorted bound');out.massOrderedAliasBounds++;}
   }
  }
 }
 const abs=x=>x<0n?-x:x,gb=(x,y)=>y?gb(y,x%y):abs(x);
 function Z(a=0n,b=0n,c=1n){a=BigInt(a);b=BigInt(b);c=BigInt(c);yes(c!==0n,'denominator');let d=gb(gb(a,b),c)*(c<0n?-1n:1n);return[a/d,b/d,c/d];}
 const O=Z(),I=Z(1),J=Z(0,1),add=(a,b)=>Z(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]);
 const neg=a=>Z(-a[0],-a[1],a[2]),sub=(a,b)=>add(a,neg(b)),bar=a=>Z(a[0],-a[1],a[2]);
 const mul=(a,b)=>Z(a[0]*b[0]-a[1]*b[1],a[1]*b[0]+a[0]*b[1],a[2]*b[2]);
 const pow=(x,n)=>{let t=I;for(let j=0;j<n;j++)t=mul(t,x);return t;},eq=(a,b)=>a.every((x,i)=>x===b[i]);
 const re=a=>Z(a[0],0,a[2]),l1=a=>Z(abs(a[0])+abs(a[1]),0,a[2]);
 const rle=(a,b)=>a[0]*b[2]<=b[0]*a[2],unit=(p,q)=>Z(q*q-p*p,2*q*p,q*q+p*p);
 const plus=[Z(1,0,40),Z(0,-1,40),Z(-1,1,40)];
 function word(labels,shifts){let c=new Map([[0,I]]);for(let j=0;j<labels.length;j++){
  let t=new Map(),u=mul(plus[labels[j]],shifts[j]);
  for(const [k,v] of c)for(const [d,a] of [[1,u],[0,Z(1,0,3)],[-1,bar(u)]]){
   t.set(k+d,add(t.get(k+d)||O,mul(v,a)));}c=t;}return c;}
 for(const g of [I,unit(1,3)])for(const v of [unit(1,19),unit(1,37)]){
  const target=mul(g,J),old=mul(target,v),gp=eq(g,I)?I:mul(g,unit(1,53));
  for(const k of [4,8])for(const b of [0,1,2,5,11]){
   for(let j=0;j<=k;j++){const labs=[...Array(j).fill(0),...Array(k-j).fill(1)],a=word(labs,labs.map(()=>pow(g,b))),t=word(labs,labs.map(()=>pow(target,b)));
    yes(eq(a.get(k),t.get(k))&&eq(a.get(0),t.get(0)),'actual pure angular relocation detected');out.nonflatPureWords++;}
  }
  for(const b of [1,2])for(const labs of [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]){
   const wg=word(labs,[I,pow(g,b)]),wj=word(labs,[I,pow(old,b)]),wt=word(labs,[I,pow(target,b)]),wp=word(labs,[I,pow(gp,b)]);
   for(const k of [4,8]){yes([wg,wj,wt,wp].every(t=>!t.has(k)&&!t.has(-k)),'pair sees moved frequency');out.mixedBlindModes++;}
   for(const p of [Z(1,0,4),Z(1,0,31),Z(1,0,127)]){let q=sub(I,p);
    const x=add(mul(q,wg.get(0)),mul(p,wj.get(0))),y=add(mul(q,wp.get(0)),mul(p,wt.get(0)));
    const bound=mul(Z(b),add(mul(q,l1(sub(g,gp))),mul(p,l1(sub(old,target)))));
    yes(rle(l1(sub(x,y)),bound),'physical pair did not obey mass weighted small-shift cost');out.baselinePairCells++;
   }
  }
 }
 return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
