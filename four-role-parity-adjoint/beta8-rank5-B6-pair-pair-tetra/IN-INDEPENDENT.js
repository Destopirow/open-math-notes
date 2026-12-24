const N=16, pc=x=>{let n=0;while(x){x&=x-1;n++}return n},H=Array.from({length:N},(_,a)=>Array.from({length:N},(_,b)=>pc(a&b)%2?-1:1)),W=x=>H.map(row=>row.reduce((s,v,i)=>s+v*x[i],0)),B=Array.from({length:N},(_,i)=>i===0||i===8?2:i>=4&&i<8?1:0);
const combs=[];for(let t=0;t<=4;t++){function rec(a,min){if(a.length===t){let x=Array(N).fill(0);for(let s of a)x[s]+=2;return [x]}let y=[];for(let i=min;i<N;i++)y.push(...rec([...a,i],i));return y}combs.push(rec([],0))}
const pp=Array.from({length:16},(_,i)=>[i]),pm=[];for(let i=0;i<N;i++)for(let j=i;j<N;j++)pm.push([i,j]);const C=(a,b)=>Array.from({length:N},(_,i)=>a.reduce((s,v,j)=>s+v*b[i^j],0));
const bankCache=new Map,rows=[];
function bankOf(typ,a,sign){const k=[typ,a,sign].join();if(bankCache.has(k))return bankCache.get(k);let Bs=[...B];Bs[typ===1?0:4]-=2;const bw=W(Bs),aw=H[a].map(v=>2*sign*v);let raw=[0,0],bank=[[],[]];for(let r=0;r<2;r++){let seen=new Set;for(let p of(r?pm:pp))for(let m of pm){let c=Array(N).fill(0),X=Array(N).fill(0);if(!r)X[0]=1;for(let i of p){c[i]++;X[i]++}for(let j of m){c[j]++;X[j]--}const y=W(W(X).map((v,i)=>v*aw[i]*bw[i])),q=y.map((v,i)=>(r&&i===0?128:0)-v);if(q.some(v=>v%64||Math.abs(v)>128))continue;let d=q.map(v=>Math.abs(v)/64),m0=d.reduce((s,v)=>s+v,0);if(m0>8)continue;raw[r]++;let key=c.join()+"/"+d.join();if(seen.has(key))continue;seen.add(key);bank[r].push({c,d,m0,BC:C(B,c),BD:C(B,d)})}}const val={raw,bank};bankCache.set(k,val);return val}
for(let typ=1;typ<=2;typ++)for(let g=1;g<N;g++)for(let a of [0,g])for(let sign of [1,-1]){const A=Array(N).fill(0);A[0]=A[g]=2;let {raw,bank}=bankOf(typ,a,sign);bank=bank.map(b=>b.map(x=>({...x,AC:C(A,x.c),AD:C(A,x.d)})));
let cap=0,reg=0,profiles=0,checked=0,fill=0,joins=0;let extra=combs.map(cs=>cs.map(d=>({d,a:C(A,d),b:C(B,d)})));
for(let u of bank[0])for(let v of bank[1]){if(u.m0+v.m0>8)continue;joins++;if(u.c.some((x,i)=>x+v.d[i]>4)||v.c.some((x,i)=>x+u.d[i]>4))continue;
let L=Array.from({length:N},(_,i)=>8+6*+(i===a)-u.AC[i]-2*v.BC[i]-2*v.AD[i]-u.BD[i]);let R=Array.from({length:N},(_,i)=>8-v.AC[i]-2*u.BC[i]-2*u.AD[i]-v.BD[i]);if(L.some(x=>x< -6)||L.filter(x=>x<0).length>1||R.some(x=>x<0))continue;cap++;
for(let j=0;j<N;j++){let LL=L.map((x,i)=>x+6*+(i===j));if(LL.some(x=>x<0))continue;reg++;
for(let d0 of [2,4,6,8]){let dv=8-d0;if(d0<v.m0||dv<u.m0||(d0-v.m0)%2||(dv-u.m0)%2)continue;profiles++;let e0=extra[(d0-v.m0)/2],e1=extra[(dv-u.m0)/2];
const lookup=new Map;for(let w of e1){if(w.d.some((x,i)=>x+v.c[i]+u.d[i]>4)||w.b.some((x,i)=>x>LL[i])||w.a.some((x,i)=>2*x>R[i]))continue;const key=w.b.join()+"/"+w.a.map(x=>2*x).join();lookup.set(key,(lookup.get(key)||0)+1)}
for(let z of e0){if(z.d.some((x,i)=>x+u.c[i]+v.d[i]>4)||z.a.some((x,i)=>2*x>LL[i])||z.b.some((x,i)=>x>R[i]))continue;checked++;const key=LL.map((x,i)=>x-2*z.a[i]).join()+"/"+R.map((x,i)=>x-z.b[i]).join();fill+=lookup.get(key)||0}
}}}
rows.push({typ,g,a,sign,raw,uniq:bank.map(x=>x.length),joins,cap,reg,profiles,checked,fill})}
return rows;