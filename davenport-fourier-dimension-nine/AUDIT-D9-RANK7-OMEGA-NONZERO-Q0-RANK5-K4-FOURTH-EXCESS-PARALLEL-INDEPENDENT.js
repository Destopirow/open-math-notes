const q=[0,1,2,4,8,16],p=3,U=[],V=[],bit=t=>1<<t;
for(let a=0;a<29;a++)for(let b=a+1;b<30;b++)for(let c=b+1;c<31;c++)for(let d=c+1;d<32;d++){const v=[a,b,c,d],f=Array(32).fill(0);for(let t of v)for(let y of q)f[t^y]++;
if(f.some(x=>x>2)||v.some(t=>f[t^p]>0))continue;
let parity=0,mask=0;for(let i=0;i<32;i++)if(f[i]%2)parity^=bit(i);for(let t of v)mask^=bit(t);const el={v,f,parity,mask};V.push(el);if(!a)U.push(el);}
let count=0,valid=0;for(let e=1;e<32;e++){const sh=v=>v.reduce((x,t)=>x^bit(t^e),0);let A=U.map(x=>x.mask^sh(x.v)),B=V.map(x=>x.mask^sh(x.v));
for(let i=0;i<U.length;i++)for(let j=0;j<V.length;j++){
const u=U[i],v=V[j];if(A[i]!==v.parity||B[j]!==u.parity)continue;count++;
let fits=true;for(let t=0;t<32;t++){
 const U0=u.f[t]+v.v.includes(t)+v.v.includes(t^e),V0=v.f[t]+u.v.includes(t)+u.v.includes(t^e);
 if(U0>2||V0>2||(u.v.includes(t^p)&&U0)||(v.v.includes(t^p)&&V0)){fits=false;break;}}
if(!fits)continue;valid++;let diff=x=>[...new Set(x.flatMap(i=>x.map(j=>i^j)))].sort((a,b)=>a-b);
const du=diff(u.v),dv=diff(v.v);if(du.length!==4||String(du)!==String(dv))throw Error('not parallel');
}}
const out=[U.length,V.length,count,valid];if(String(out)!=='633,5064,216,216')throw Error(String(out));console.log(JSON.stringify(out));