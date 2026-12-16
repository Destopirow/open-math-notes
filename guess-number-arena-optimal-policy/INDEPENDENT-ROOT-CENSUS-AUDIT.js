
const text=console.log;
const fac=Array.from({length:11},(_,n)=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r});
const choose=(n,i)=>i<0||i>n?0:fac[n]/fac[n-i]/fac[i];
const count=k=>fac[9]/fac[9-k], weight=k=>fac[9-k], scale=1000000n, bi=BigInt;
function multisets(m,n,lo=0){if(!n)return m?[]:[[]];let ans=[];for(let j=lo;j*n<=m;j++)for(let q of multisets(m-j,n-1,j))ans.push([j,...q]);return ans}
const pc=Array.from({length:1024},(_,i)=>i.toString(2).split('1').length-1);
function subset(p){const a=Array.from({length:10},()=>Array(10).fill(0));
let z=Array(512).fill(0);for(let t=0;t<512;t++){if(t){let j=t&-t;z[t]=z[t-j]+p[31-Math.clz32(j)];}a[pc[t]][z[t]]++;} return a;}
const rLab=Array.from({length:10},()=>Array(10)),fan=Array.from({length:11},()=>Array(10).fill(0));
for(let m=1;m<=9;m++){
 const y=Array(10).fill(0);
 for(let f=0;f<=m;f++)for(let p of multisets(f,9)){
 const z=subset(p);for(let k=0;k<=9;k++)y[k]=Math.max(y[k],z[k].filter(Boolean).length);}
 for(let k=0;k<=9;k++){
  const sig=new Map;
  for(let bits=0;bits<2**(m-1);bits++){
   let c=Array(m).fill(0),j=0;for(let i=0;i<m;i++){if((bits>>i)&1)j++;else if(j){c[j]++;j=0;}}
   let top=c.findLastIndex(Boolean);if(top<k||top===-1)sig.set(c.join(':'),Math.max(0,top));
  }
  rLab[k][m]=[...sig.values()];
  let g=m===1?1+Math.min(k,m):0;
  for(let a=1;a<m;a++)g=Math.max(g,(1+Math.min(k,a))*(1+Math.max(0,Math.min(m,k)-a)));
  fan[k][m]=Math.max(g,y[k],1+Math.min(k,m),sig.size);
 }
 fan[10][m]=Math.max(m+1,fan[9][m]);
}
function ledger(k,m){
 let tab=Array.from({length:9},()=>new Map()),out=[];tab[0].set(1<<m,1);let hi=1;
 for(let j=0;j<=8;j++){
  for(let [state,v] of tab[j]){
    hi=Math.max(hi,v);
    for(let n=1;n<=9;n++){let s=1<<n,b=j+1+Number(!!(state&s));if(b<=8){const k2=state|s;tab[b].set(k2,Math.max(tab[b].get(k2)??0,v*fan[k][n]));}}
  }
  out.push(hi);
 }
 return out;
}
const budgets=Array.from({length:11},(_,k)=>Array.from({length:10},(_,m)=>ledger(k,m)));
const cache=new Map;
function envelope(k,m,p){
 const key=[k,m,p].join(' ');if(cache.has(key))return cache.get(key);
 const z=[{x:0,y:0n}];
 for(let d=0;d<=8;d++){
 let x=budgets[k][m][d],g=budgets[10][m][d],y=bi(x)*(bi(weight(k)*(9-d))*scale-bi(p)*scale/bi(g));z.push({x,y});
 }
 // Independent supporting lines: at each vertex choose highest slope to any vertex on right.
 let e=[],a=z[0];
 while(1){let b=null;for(let t of z){if(t.x<=a.x||t.y<=a.y)continue;
   if(!b||(t.y-a.y)*bi(b.x-a.x)>(b.y-a.y)*bi(t.x-a.x)||((t.y-a.y)*bi(b.x-a.x)===(b.y-a.y)*bi(t.x-a.x)&&t.x>b.x))b=t;
 }if(!b)break;e.push({len:b.x-a.x,rise:b.y-a.y});a=b;}
 cache.set(key,e);return e;
}
const ceil=(p,q)=>(p+q-1n)/q;
function val(k,m,p,n){let o=0n;for(let {len,rise} of envelope(k,m,p)){if(n===0)break;let grab=Math.min(n,len);o+=ceil(bi(grab)*rise,bi(len));n-=grab}return o}
const sum=a=>a.reduce((z,x)=>x+z,0);const mx=(a,b)=>a>b?a:b;
function Y(m,pr){
 let high=0n;
 for(let p of multisets(m,10)){
 const score=p.map((_,j)=>{let q=subset(p.filter((_,t)=>t!==j));return q.map((v,k)=>v.slice(0,m+1).reduce((a,n,r)=>a+val(k,m,pr[r],n*fac[k]),0n));});
 let f=Array(1024).fill(0n);
 for(let s=1;s<1024;s++){let k=pc[s]-1;let best=-1n;for(let i=0;i<10;i++)if(s&(1<<i))best=mx(best,f[s-(1<<i)]+score[i][k]);f[s]=best;}
 high=mx(high,f[1023]);
 }
 return bi(sum(pr))+high/scale;
}
function G0(m,a,pr){
 let total=0n;
 for(let k=0;k<=9;k++){
 const x=Math.min(k,a),y=Math.max(0,Math.min(m,k)-a);
 const poss=[];for(let i=0;i<=x;i++)for(let j=0;j<=y;j++)if(i+j)poss.push([i,j]);let best=0n;
 function walk(rx,ry,prev,pol,slots){
   let H=Array.from({length:x+1},()=>Array(y+1).fill(0)),acc=0n,check=0;
   for(let i=x;i>=0;i--)for(let j=y;j>=0;j--){
     let v=pol[i][j]*fac[9-i-j]/fac[9-k];for(let p=i;p<=x;p++)for(let q=j;q<=y;q++)if(p+q>i+j)v-=choose(p,i)*choose(q,j)*H[p][q];
     if(v<0||v%1)throw Error('census');H[i][j]=v;check+=v;
     acc+=val(k,m,pr[i*(m-a+1)+j],v);
   }
   if(check!==count(k))throw Error('sum');best=mx(best,acc);
   if(!slots)return;
   for(let z=prev;z<poss.length;z++){
     let [r,s]=poss[z];if(r>rx||s>ry)continue;
     let pp=pol.map((row,i)=>row.map((v,j)=>v+(i?r*pol[i-1][j]:0)+(j?s*pol[i][j-1]:0)));
     walk(rx-r,ry-s,z,pp,slots-1);
   }
 }
 let q=Array.from({length:x+1},()=>Array(y+1).fill(0));q[0][0]=1;walk(x,y,0,q,9);total+=best;
 }
 return bi(sum(pr))+total/scale;
}
const lprice=[null,[500000,500000],[400000,400000,265000],[375000,375000,375000,30000],[375000,300000,300000,260000,15000],[375000,300000,300000,300000,30000,0],[375000,300000,300000,300000,205000,15000,0],[375000,300000,300000,300000,300000,25000,0,0],[375000,250000,250000,250000,250000,130000,10000,0,0],[375000,100000,100000,100000,100000,100000,10000,0,0,0]];
function tail(k,m,labels,prices,cap){
 // Bottom-up DP: merge largest-run/high-score suffix marginal list with the current exact-label marginals, truncate at cap.
 let e=[];
 for(let j=cap.length-1;j>=0;j--){
  for(let r of labels)if(r===j)for(let {len,rise} of envelope(k,m,prices[j]))e.push({c:len,len,rise});
  e.sort((x,y)=>{let v=y.rise*bi(x.len)-x.rise*bi(y.len);return v===0n?0:v>0n?1:-1;});
  let q=cap[j],f=[];for(let o of e){if(!q)break;let c=Math.min(q,o.c);q-=c;f.push({...o,c})}e=f;
 }
 return e.reduce((z,o)=>z+ceil(o.rise*bi(o.c),bi(o.len)),0n);
}
function topLR(m,pr,rr){
 const all=rr?rLab[9][m]:pr.map((_,j)=>j);let o=0n;
 for(let k=0;k<=9;k++){
  const n=count(k),labels=rr?rLab[k][m]:Array.from({length:1+Math.min(k,m)},(_,j)=>j),
  lim=pr.map((_,j)=>!j?n:rr?Math.min(n,Number(bi(n*(m-j)*Math.max(0,k-j))/bi(count(j+1)))):Math.min(n,Number(bi(n*choose(m,j)*choose(k,j))/bi(count(j)))));
  o+=tail(k,m,labels,pr,lim);
 }
 return bi(all.reduce((s,j)=>s+pr[j],0))+o/scale;
}
const table={Y:[],G:[],L:[],R:[]};
for(let m=1;m<=9;m++){
 let yp=Array.from({length:m+1},(_,j)=>j===0?375000:m<=3?250000:m===4?(j===3?230000:220000):(m===6&&j===5?115000:100000));
 table.Y.push(Number(Y(m,yp)));
 let gv= m===1?G0(1,1,[500000,450000]):0n;
 for(let a=1;a<m;a++){
  let pr=[];for(let i=0;i<=a;i++)for(let j=0;j<=m-a;j++)pr.push(i+j===0?450000:i+j<=2?100000:0);gv=mx(gv,G0(m,a,pr));
 }
 table.G.push(Number(gv));
 table.L.push(Number(topLR(m,lprice[m],false)));
 let rps=[[450000,100000,40000,10000],[400000,50000,30000,0],[375000,50000,20000,0],[450000,50000,0,0],[500000,70000,0,0],[450000,100000,0,0]];
 table.R.push(Math.min(...rps.map(p=>Number(topLR(m,Array.from({length:m},(_,j)=>p[j]??0),true)))));
}
text(table);
