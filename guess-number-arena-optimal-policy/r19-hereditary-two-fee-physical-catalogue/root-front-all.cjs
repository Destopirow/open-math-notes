const fs=require('fs'),zlib=require('zlib');
function reply(op,q,c,t){
 if(op==='Y')return [...q].filter(d=>t.includes(d)).length;
 if(op==='R'){let a=[];for(let n=2;n<=q.length;n++){let v=0;for(let i=0;i+n<=q.length;i++)v+=t.includes(q.slice(i,i+n));a.push(v)}return a.join(',')}
 if(op==='L'){let dp=new Uint8Array(t.length+1);for(let x of q){let a=0;for(let j=1;j<=t.length;j++){let b=dp[j];dp[j]=Math.max(dp[j],dp[j-1],a+Number(x===t[j-1]));a=b}}return dp[t.length]}
 if(!(op==='G'&&(q.length===1?c===0:c>0&&c<q.length)))throw Error('G cut');let a=0,b=0;for(let j=0;j<q.length;j++)if(q[j]===t[j]){if(j<c)a++;else b++}return a+','+b
}

const all=new Map;for(let f of fs.readdirSync('.').filter(f=>/^host-/.test(f)).sort())for(let l of fs.readFileSync(f,'utf8').trimEnd().split('\n')){let [,j,k,i,v]=l.split(' ');if(!all.has(j))all.set(j,{});let d=all.get(j);if((d[k]??'').length!==+i)throw Error('offset');d[k]=(d[k]??'')+v}
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(m+' '+JSON.stringify([a,b]).slice(0,250))};
for(let id of all.keys()){let d=all.get(id),decode=k=>JSON.parse(zlib.gunzipSync(Buffer.from(d[k],'base64'))),m=decode('meta'),C=m.C,n=C.length,U=(1<<n)-1,wt=C.map(t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length]);
const W=new Int32Array(U+1),mx=new Int32Array(U+1),H=Array.from({length:5},()=>new Int32Array(U+1));for(let s=1;s<=U;s++){let b=s&-s,i=31-Math.clz32(b);W[s]=W[s-b]+wt[i];mx[s]=Math.max(mx[s-b],wt[i]);for(let c=1;c<=4;c++)H[c][s]=Math.max(0,(c+1)*mx[s]-W[s])}
function part(op,w,c){let M=new Map;for(let i=0;i<n;i++){let q=reply(op,w,c,C[i]);M.set(q,(M.get(q)||0)|(1<<i))}return Array.from(M.values()).sort((a,b)=>a-b)}
let short=[1,2,m.m].map(k=>{let P=new Map;for(let i=0;i<10**k;i++){let w=String(i).padStart(k,'0');for(let op of 'YLRG')for(let c of op==='G'&&k>1?Array.from({length:k-1},(_,j)=>j+1):[0]){let p=part(op,w,c);P.set(p.join(','),p)}}return [...P.values()]});
let b=Buffer.from(decode('roots'),'base64'),paid=[];for(let i=0;i<b.length;i+=5){let z=b.readUIntLE(i,5);paid.push(part('YLRG'[Math.floor(z/1e9)%4],String(z%1e9).padStart(9,'0'),Math.floor(z/4e9)))}
const sum=(P,V,s)=>P.reduce((z,t)=>z+V[t&s],0),vals=Array.from({length:5},()=>Array.from({length:8},()=>new Int32Array(U+1).fill(-1)));
function v(b,f,s){if(b===1)return H[1][s];if(vals[b][f][s]>=0)return vals[b][f][s];let best=H[b][s];for(let i=0;i<3;i++)if(f>>i&1)for(let p of short[i]){let t=0;for(let c of p)t+=v(b-1,f^(1<<i),s&c);best=Math.max(best,t)}if(b>=3)for(let p of paid){let t=0;for(let c of p)t+=v(b-2,f,s&c);best=Math.max(best,t)}return vals[b][f][s]=best}
function non(b,f,s){let best=H[b][s];for(let i=0;i<3;i++)if(f>>i&1)for(let p of short[i]){let t=0;for(let c of p)t+=v(b-1,f^(1<<i),s&c);best=Math.max(best,t)}return best}
let cube=decode('tables').map(a=>a.map(x=>Buffer.from(x,'base64')));for(let b=1;b<=4;b++)for(let f=0;f<8;f++)eq(v(b,f,U),cube[b-1][f].readUInt16LE(U*2),'full root state');
let Q=paid.map(p=>p.reduce((z,t)=>z+v(2,7,t),0)),pmax=Math.max(...Q),fresh=non(4,7,U);eq([pmax,fresh,v(4,7,U)],[m.d.paid,m.d.fresh,m.d.v],'orientation root');let ct=[0,0,0];
for(let [q,P,base,adapt,common,reverse,_,_2,_3,front] of decode('cross')){let p=part(...q.slice(0,3));eq(p,P,'literal partition');let f=7^(1<<[1,2,m.m].indexOf(q[1].length)),A=p.map(t=>non(3,f,t));let base0=A.reduce((a,b)=>a+b,0),adaptive=p.reduce((z,t)=>z+v(3,f,t),0);let map=new Map;for(let i=0;i<paid.length;i++){let x=Q[i],y=p.reduce((z,t,j)=>z+Math.max(A[j],sum(paid[i],H[1],t)),0);map.set(x,Math.max(y,map.get(x)??0))}let points=[],hi=-1;for(let [x,y]of [...map].sort((a,b)=>b[0]-a[0]))if(y>hi){points.push([x,y]);hi=y}eq([base0,adaptive,hi,map.get(pmax),points],[base,adapt,common,reverse,front.map(t=>t.slice(0,2))],'complete frontier '+q);ct[0]++;ct[1]+=+(adaptive>hi);ct[2]+=+(hi>map.get(pmax));}
console.log(JSON.stringify({id,short:short.map(x=>x.length),paid:paid.length,root:[fresh,pmax,v(4,7,U)],ct,pass:true}));
}
