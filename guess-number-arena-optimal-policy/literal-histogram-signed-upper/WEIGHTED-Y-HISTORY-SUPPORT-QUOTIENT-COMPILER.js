'use strict';
const out=(()=>{const root="000256699",Q=[["G","65299060",3],["R","695269096",0],["L","6095529",0],["Y","69520062",0]];
const F=[1];for(let i=1;i<=9;i++)F.push(F.at(-1)*i);
const z=Array(10).fill(0);for(let x of root)z[+x]++;
const wts=z.slice(),P=[];
function pop(x){let z=0;for(;x;x&=x-1)z++;return z;}
function engine(k){
 const forbid=1<<k,cache=new Map,shift=new Map;
 let A=Array.from({length:10},()=>new Int32Array(10));A[0][0]=1;
 for(let v=0;v<10;v++)if(v!==k)for(let j=9;j>0;j--)for(let r=9;r>=z[v];r--)A[j][r]+=A[j-1][r-z[v]];
 cache.set(0,A);shift.set(0,0);
 function coeff(T){if(T&forbid)throw Error('forbidden');if(cache.has(T))return cache.get(T);
 let bit=T&-T,v=31-Math.clz32(bit),prior=coeff(T^bit), B=Array.from({length:10},()=>new Int32Array(10));shift.set(T,shift.get(T^bit)+z[v]);
 for(let j=0;j<=9;j++)for(let r=0;r<=9;r++){B[j][r]=prior[j][r]-(j&&r>=z[v]?B[j-1][r-z[v]]:0);if(B[j][r]<0)throw Error('poly div');}
 cache.set(T,B);return B;}
 function inc(w,m){
  let a=m==="G"?w.length:w.length-1,C=Array.from({length:1<<a},()=>new Int32Array(10));
  for(let I=0;I<C.length;I++){let T=0,j=0,yes=true,f=[],to=[];
   for(let i=0;i<a;i++)if(I>>i&1){let u=+w[i],v=+w[i+1];
    if(m==="G"){if(i>=k||T>>u&1){yes=false;break;}T|=1<<u;j++;}
    else {if(u===v||(f[u]!==undefined&&f[u]!==v)||(to[v]!==undefined&&to[v]!==u)){yes=false;break;}if(f[u]===undefined){j++;f[u]=v;to[v]=u;}T|=1<<u|1<<v;}
   }
   if(!yes||(T&forbid)||pop(T)>k)continue;
   if(m==="R")for(let i=0;i<f.length;i++){let p=i,s=0;while(f[p]!==undefined){if(s>>p&1){yes=false;break;}s|=1<<p;p=f[p];}if(!yes)break;}
   if(!yes)continue;let d=pop(T),B=coeff(T),s=shift.get(T);
   for(let r=s;r<=9;r++)C[I][r]=F[k-j]*B[k-d][r-s];
  }
  for(let b=1;b<C.length;b*=2)for(let I=0;I<C.length;I++)if(!(I&b))for(let r=0;r<=9;r++)C[I][r]-=C[I|b][r];
  return C;
 }
 function Y(w){let b=Array(10).fill(0);for(let x of w)b[x]++;let v=Array.from({length:k+1},()=>Array.from({length:10},()=>new Int32Array(w.length+1)));v[0][0][0]=1;
 for(let i=0;i<10;i++)if(i!==k)for(let j=k;j>=1;j--)for(let r=9;r>=z[i];r--)for(let s=w.length;s>=b[i];s--)v[j][r][s]+=v[j-1][r-z[i]][s-b[i]];
 return v[k].map(a=>a.map(x=>x*F[k]));}
 function L(w){
  let q=[...new Set(w)].map(Number).filter(x=>x!==k),T=q.reduce((u,x)=>u|1<<x,0),B=coeff(T),out=Array.from({length:10},()=>new Int32Array(w.length+1));
  for(let I=0;I<1<<q.length;I++){let s=0,p=q.filter((_,i)=>I>>i&1),t=p.length;if(t>k)continue;for(let x of p)s+=z[x];let h=Array(t+1).fill(0);
   function perm(u,dp){if(u===(1<<t)-1){h[dp.at(-1)]++;return;}for(let i=0;i<t;i++)if(!(u>>i&1)){let a=[0];for(let j=0;j<w.length;j++)a.push(Math.max(a.at(-1),dp[j+1],dp[j]+(p[i]===+w[j])));perm(u|1<<i,a);}}
   perm(0,Array(w.length+1).fill(0));
   for(let r=s;r<=9;r++)for(let y=0;y<=t;y++)out[r][y]+=B[k-t][r-s]*F[k]/F[t]*h[y];
  }return out;
 }
 return {inc,Y,L,rootCounts:A[k].map(x=>x*F[k]),size:()=>cache.size};
}
const GR=([m,w,c],I)=>{if(m==="G"){let a=pop(I&((1<<c)-1));return a*10+pop(I)-a;}
 let v=0,j=0;for(let b=0;b<w.length-1;b++)if(I>>b&1)v+=9**j++;else j=0;return v;};
const Mat=[];
for(let k=0;k<10;k++){let E=engine(k),out=Q.map(([m,w,c])=>{if(m==="L"||m==="Y")return E[m](w).map(a=>new Map(Array.from(a,(x,i)=>[i,x]).filter(([j,x])=>x)));
 let C=E.inc(w,m),R=Array.from({length:10},()=>new Map);
 for(let I=0;I<C.length;I++){let b=GR([m,w,c],I);for(let r=0;r<=9;r++){let q=C[I][r];if(q<0)throw Error('negative exact');if(q)R[r].set(b,(R[r].get(b)||0)+q);}}return R;});
 Mat.push([out,Array.from(E.rootCounts),E.size()]);
}
// Second evaluator deliberately builds entire actual target words in one stream and uses literal LCS/substring checks.
let tests=0;
for(let k=0;k<10;k++){
 let D=Q.map(()=>Array.from({length:10},()=>new Map)),mass=Array(10).fill(0);
 function dfs(t,S,r){if(t.length<k){for(let i=0;i<10;i++)if(!(S>>i&1))dfs(t+i,S|1<<i,r+z[i]);return;}
 mass[r]++;tests++;
 for(let [j,[m,w,c]] of Q.entries()){let v=0;
 if(m==="G"){let a=0,b=0;for(let i=0;i<w.length;i++)if(w[i]===t[i])i<c?a++:b++;v=10*a+b;}
 if(m==="R"){let s=0;for(let i=0;i<w.length-1;i++)if(t.includes(w.slice(i,i+2)))s|=1<<i;v=GR(Q[j],s);}
 if(m==="Y")for(let x of w)v+=t.includes(x);
 if(m==="L"){let d=Array(t.length+1).fill(0);for(let x of w){let p=0;for(let i=1;i<=t.length;i++){let u=d[i];d[i]=Math.max(d[i],d[i-1],p+(x===t[i-1]));p=u;}}v=d.at(-1);}
 D[j][r].set(v,(D[j][r].get(v)||0)+1);
 }}
 dfs("",1<<k,0);
 if(mass.join()!==Mat[k][1].join())throw Error('mass');
 for(let j=0;j<Q.length;j++)for(let r=0;r<=9;r++){let a=Mat[k][0][j][r],b=D[j][r];if(a.size!==b.size||[...a].some(([z,s])=>b.get(z)!==s))throw Error(['disagree',k,j,r]);}
}
const summary=Q.map(([m,w,c],j)=>[m,w,c,Mat.map(([a,ns])=>[ns[7],a[j][7].size])]);
return {mass:tests,summary,cache:Mat.map(x=>x[2]),Q,halves:Mat.map(([M])=>M.map(a=>[...a[7].values()]))};})();
if(out.mass!==986410)throw Error('total');
let paid=[];
if(process.argv.length>2){
 const fs=require('node:fs'),crypto=require('node:crypto'),files=process.argv.slice(2);
 if(files.length!==4)throw Error('optional inputs: public signed engine and skyline files 1..3');
 const hashes=['261341f5dab79c5278909a1b086ff1a7f5ba41b2','32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd'];
 const data=files.map((f,i)=>{const b=fs.readFileSync(f);let ok=i?crypto.createHash('sha256').update(b).digest('hex')===hashes[i]:crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')===hashes[i];if(!ok)throw Error('hash '+i);return b.toString('utf8');});
 const [raw,...sky]=data;let eng=raw.slice(raw.indexOf('function makeEngine'),raw.indexOf('function catalogAudit'));
 eng=eng.replace("function chain(k,m,price,mask,d) {","function chain(k,m,price,mask,d,only=0) {").replace("[k,price?m:0,price,mask,d].join('/')","[k,price?m:0,price,mask,d,only].join('/')").replace("if(d<8)for(let a=1;a<=9;a++){","if(d<8)for(let a=1;a<=9;a++){if(only&&a!==only)continue;").replace("function value(k,m,price,n){","function value(k,m,price,n,only=0){").replace("chain(k,m,price,1<<(m-1),0)","chain(k,m,price,1<<(m-1),0,only)").replace("return {root,partitions,N,W,F,kraft,value}","return {root,partitions,N,W,F,kraft,value,chain}");
 const E=new Function('sky',eng+';return makeEngine(sky)')(sky.flatMap(JSON.parse));
 paid=out.Q.map(([m,w,c],i)=>{let a=w.length,mask=256|1<<(a-1),d=1+(a===9);let terms=[],coarse=0n,exact=0n;
 for(let k=0;k<10;k++){let bins=out.halves[k][i],n=bins.reduce((p,x)=>p+x,0);if(!n)continue;let C=E.chain(k,9,100000,mask,d),yc=0n;
 for(let x of bins)for(let t=1;t<C.length;t++)if(x<=C[t][0]){let [u,y]=C[t-1],[v,z]=C[t],l=BigInt(v-u),p=(z-y)*BigInt(x-u);yc+=y+(p<=0n?p/l:(p+l-1n)/l);break;}
 let base=E.value(k,9,100000,n,a);if(k===9){if(base>1102081485360n)base=1102081485360n;if(yc>1102081485360n)yc=1102081485360n;}if(yc>base)throw Error('expected coarse domination on fixture');
 terms.push([k,n,String(base),String(yc)]);exact+=yc;coarse+=base;}return [m,w,terms,String(coarse),String(exact)];});
 if(paid.map(x=>x[4]).join()!=='2166026289186,1539913520188,2040267850304,1547819835940')throw Error('signed fixture');
}
console.log(JSON.stringify({mass:out.mass,summary:out.summary,cache:out.cache,paid}));
