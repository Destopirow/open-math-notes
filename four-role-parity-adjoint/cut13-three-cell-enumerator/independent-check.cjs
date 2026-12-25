'use strict';
const expected=require('./results.json');
const need=(b,s)=>{if(!b)throw Error(s)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),pop=x=>{let k=0;while(x){x&=x-1;k++}return k},par=(a,b)=>pop(a&b)%2;
const sum=a=>a.reduce((x,y)=>x+y,0),sc=[];for(let p=1;p<=12;p++){let mass=p*(19-p)+(13-p)*(9+p)+2*(p*(9+p)+(13-p)*(19-p));let d=(mass-512)/3;if(d>=0&&Number.isInteger(d))sc.push({p,z:2*p-13,e:d})}need(eq(sc,expected.scalars),'true scalars');
let extensions=0;for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){let good=true;for(let x of [-1,1])for(let y of [-1,1])if((a+x*b+y*c)%3===0)good=false;need(good===([a,b,c].filter(v=>v!==0).length===1),'four lifts');extensions++}
function unsigned(n){let F=Array(n).fill(0),out=[];F[0]=28;function dfs(j){if(j===n){let u=Array.from({length:n},(_,i)=>sum(F.map((x,k)=>x*(1-2*par(i,k))))/n);if(u.every(x=>Number.isInteger(x)&&x>=0))out.push(u);return}for(let v of [-2,0,2]){F[j]=v;dfs(j+1)}}dfs(1);return out;}
function options(p,c,d,e){let q=13-p,O=[];for(let k=1;k<=e;k++)for(let u=0;u<=Math.min(p,d);u++)for(let v=0;v<=Math.min(q,c);v++){let s=2+3*k-2*u-2*v;if(s<0)continue;for(let x=0;x<=s;x++){let y=s-x;if(x+u>p||x+v>c||y+v>q||y+u>d)continue;O.push([k,x,y,u,v]);}}return O;}
const credit=(p,c,d)=>[Math.max(p%2?c:0,c%2?p:0),Math.max((13-p)%2?d:0,d%2?13-p:0)];
const gateCache=new Map;function gate(p,c,d,e){let id=[p,c,d,e].join(',');if(gateCache.has(id))return gateCache.get(id);let [a,b]=credit(p,c,d),D=Array.from({length:e+1},()=>new Set);D[0].add(0);let O=options(p,c,d,e);for(let i=0;i<e;i++)for(let t of D[i])for(let [k,x,y,u,v]of O){if(i+k>e)continue;let A=Math.min(a,Math.floor(t/(b+1))+u*v+(k%2)*x),B=Math.min(b,t%(b+1)+u*v+(k%2)*y);D[i+k].add(A*(b+1)+B)}let res=D[e].has(a*(b+1)+b);gateCache.set(id,res);return res}
function profiles(p,r,U){let M=new Map,raw=new Map;for(let u of U){let tab=u.map(n=>{let V=[];for(let c=0;c<=n;c++){let d=n-c,e=((26-p)*c+(13+p)*d-2**(r+1))/3;if(e>=0&&Number.isInteger(e))V.push([c,d,e])}return V});function rec(i,T,C,ac,ad){if(i===u.length){if(C!==19-p||ac<9-r||ad<9-r)return;let K=T.map(x=>x.join(',')).sort().join(';');raw.set(K,T);if(T.every(([c,d,e])=>gate(p,c,d,e)))M.set(K,T);return}for(let t of tab[i])if(C+t[0]<=19-p)rec(i+1,[...T,t],C+t[0],ac+(t[0]>0),ad+(t[1]>0))}rec(0,[],0,0,0)}return [raw,M]}
const normalize=T=>T.map(x=>x.map(t=>t.join(',')).sort().join(';')).sort();
let low=[],tiny=[];
for(let r of [5,6]){let U=unsigned(2**(8-r)),ref=expected.low.find(x=>x.r===r),cols=[];need(U.length===ref.unsigned,'u inverse');for(let {p} of sc){let [a,b]=profiles(p,r,U),t=ref.cols.find(x=>x.p===p);need(a.size===t.raw&&b.size===t.passed&&eq(normalize([...b.values()]),normalize(t.profiles)),'profile '+r+' '+p);cols.push([p,a.size,b.size]);}low.push({r,unsigned:U.length,cols})}
// Enumerate exact positive row histograms by entire option multiplicity vector (not sorted row recursion).
let bins=(x)=>x*(x-1)/2;for(let {p,c,d,e,seen,valid}of expected.tinyTests){let O=options(p,c,d,e),n=O.length,q=13-p,req=credit(p,c,d),count=0,passed=0;
 function visit(i,left,H){if(i===n||left===0){if(left!==0)return;count++;
 let mass=[p*c,q*d,p*d,q*c],xy=0,uv=0,a=0,b=0,sites=0,par=[0,0,0,0,0,0,0,0];for(let [j,m]of H){let [k,x,y,u,v]=O[j];sites+=m;[x,y,u,v].forEach((x,l)=>mass[l]-=m*x);xy+=m*x*y;uv+=m*u*v;a+=m*(k%2)*x;b+=m*(k%2)*y;[bins(x),bins(y),bins(u),bins(v),x*u,x*v,y*u,y*v].forEach((x,l)=>par[l]+=m*x);}
 if(uv+a<req[0]||uv+b<req[1])return;
 let z=uv-xy,h=[(mass[0]-z)/2,(mass[1]-z)/2,z,mass[2],mass[3]];if(h.some(x=>!Number.isInteger(x)||x<0)||sum(h)+sites!==64)return;par[0]+=h[0];par[1]+=h[1];if(par.every(x=>x%2===0))passed++;return}
 let k=O[i][0];for(let m=0;m*k<=left;m++)visit(i+1,left-m*k,m?[...H,[i,m]]:H);
 }visit(0,e,[]);need(count===seen&&passed===valid,'tiny');tiny.push({p,c,d,e,count,passed})}
function poly(n,j){let a=[1];for(let s=0;s<n;s++){let b=Array(a.length+1).fill(0);for(let k=0;k<a.length;k++){b[k]+=a[k];b[k+1]+=(s<j?-1:1)*a[k]}a=b;}return a.filter((_,i)=>i%2===0)}
let banks=[],bestBanks=[];
for(let n of [13,14,15]){let m=Math.floor(n/2),P=Array.from({length:m+1},(_,i)=>poly(n,i)),v=Array.from({length:m+1},(_,j)=>(n-2*j)**2-(n%2)),scale=n%2?8:4;v=v.map(x=>x/scale);let target=128*(n-(n%2))/scale,b=Array(m+1).fill(0),V=[],k=n-8,checks=0;
 // Independent exact integer moment parameterization: reserve the zero and unit energy bins.
 // Visit high positive energies in decreasing order with an alternate order for the middle three.
 let order=Array.from({length:m-1},(_,i)=>i);if(order.length>4)[order[2],order[3]]=[order[3],order[2]];
 function go(t,left,num){if(t===order.length){let x=left/v[m-1];if(!Number.isInteger(x)||x<0||x>num)return;b[m-1]=x;b[m]=num-x;checks++;
 if(n%2===0&&![0,64,128].includes(sum(b.filter((_,i)=>i%2===0))))return;
 let B=Array(m+1).fill(0);for(let j=0;j<=m;j++)for(let l=0;l<=m;l++)B[l]+=b[j]*P[j][l];if(B.some(x=>x%128))return;B=B.map(x=>x/128);if(B[0]!==1||B[1]!==0||Math.abs(B[m])>1||sum(B.map(Math.abs))>2**k||sum(B)!==b[0]*2**k)return;
 V.push({B,b:b.slice(),score:sum(b.map((x,j)=>(n-2*j)%3?x:0))});return}
 let j=order[t],max=Math.min(num,Math.floor(left/v[j]),j===0?1:128);for(let x=0;x<=max;x++){b[j]=x;go(t+1,left-x*v[j],num-x);}}go(0,target,128);
 let A=V.filter(x=>x.b[0]===1&&x.B.every(y=>y>=0)),classes=new Map;for(let a of A){let key=a.B.map(x=>x%2).join(',');if(!classes.has(key))classes.set(key,[]);classes.get(key).push(a.B)}
 let T=V.filter(x=>{let B=x.B,key=B.map(x=>Math.abs(x)%2).join(',');return (classes.get(key)||[]).some(a=>a.every((u,j)=>u>=Math.abs(B[j])))}),best=Array(m+1).fill(999);for(let x of T)x.b.forEach((v,j)=>{if(v)best[j]=Math.min(best[j],x.score)});
 let ref=expected.enumeratorBanks.find(x=>x.n===n);need(eq([V.length,A.length,T.length,best],[ref.V,ref.A,ref.T,ref.best]),'bank '+n);banks.push({n,checks,V:V.length,A:A.length,T:T.length,best});bestBanks.push(best);
}
let balanced=[];for(let {p}of sc){let [_,m]=profiles(p,7,[[14,14]]),out=[];for(let T of m.values()){let v=bestBanks[0][Math.min(p,13-p)]+sum(T.map(t=>bestBanks[1][Math.min(t[0],t[1])]));out.push({profile:T.map(t=>t.join(',')).sort().join(';'),bound:v})}let ref=expected.balanced.find(x=>x.p===p).profiles.map(({T,allThreeRank7Lower:bound})=>({profile:T.map(t=>t.join(',')).sort().join(';'),bound}));need(eq(out.sort((a,b)=>a.profile.localeCompare(b.profile)),ref.sort((a,b)=>a.profile.localeCompare(b.profile))),'balanced '+p);balanced.push({p,out});}
console.log(JSON.stringify({scalars:sc,extensions,low,tiny,banks,balanced},null,2));