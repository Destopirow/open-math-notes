
function cmb(L,k){
  if(k==0)return [[]];let R=[];for(let i=0;i<=L.length-k;i++)for(let t of cmb(L.slice(i+1),k-1))R.push([L[i],...t]);return R;
}
const V=[0,1,2,3,4,5], E=cmb(V,2), T=cmb(V,3);
const ix=(L)=>Object.fromEntries(L.map((t,i)=>[t.join(""),i]))
const ei=ix(E),ti=ix(T)
const sum=L=>L.reduce((a,b)=>a+b,0)
function labels(L,k){
  const n=L.length,adj=L.map((s,i)=>L.map((t,j)=>[t,j]).filter(([t,j])=>i<j&&sum(t.map(x=>+s.includes(x)))==k-1).map(x=>x[1]))
  const S=[],a=new Array(n)
  function rec(i) {if(i<0){S.push([...a]);return};let lo=Math.max(0,...adj[i].map(j=>a[j])),hi=Math.min(i==n-1?0:k,...adj[i].map(j=>a[j]+1));for(let v=lo;v<=hi;v++){a[i]=v;rec(i-1)}}
  rec(n-1);return S
}
const LP=labels(E,2),LT=labels(T,3);
const reflect=(L,a)=>{const is=ix(L);return L.map(t=>a[is[t.map(x=>5-x).sort((a,b)=>a-b).join("")]])}
function tpat(e){const R=new Map();for(const l of LT){const p=T.map((s,i)=>{let d=l[i]-l[ti[V.filter(x=>!s.includes(x)).join("")]];return e==0?Math.sign(d)*Math.floor(Math.abs(d)/2):(d==0?+s.includes(0):+(d>=1)+ +(d==3)- +(d==-3))});R.set(p.join(","),p);const q=reflect(T,p).map(x=>e-x);R.set(q.join(","),q)}return [...R.values()]}
const TP=[tpat(0),tpat(1)];
function newt(X){const R=[];while(X.length){R.push(X[0]);X=X.slice(1).map((x,i)=>x-X[i])}return R;}
function pieces(){
 const M=new Map();
 for(const e of [0,1]) for(let k=0;k<=5;k++) for(const b of LP){
  const al=V.map(i=>+(i<k)),A=Math.max(...al), W=Math.max(...b)
  const C=Math.max(...V.map(i=>sum(E.map((t,j)=>t.includes(i)?b[j]:0))-3*al[i]))
  const L=E.map(([i,j],h)=>{
   const f=b[h], out=cmb(V.filter(x=>x!=i&&x!=j),3).map(t=>ti[t.join("")]), 
   wi=Math.max(...E.map((t,l)=>t.includes(i)&&!t.includes(j)?b[l]:0)),
   wj=Math.max(...E.map((t,l)=>t.includes(j)&&!t.includes(i)?b[l]:0))
   const H3=2*(C-1)+3*(al[i]+al[j]-f+1),Hlo=Math.max(f,wi,wj,wi+wj-f),B=al[i]+al[j]-f+1,Z=3-f+W+A,K=4*Z*(Z-1)*(Z-2);
   return [out,f,H3,Hlo,B,K]
  })
  for(const q of TP[e]){
   const K=L.map(([out,f,H3,Hlo,B,K])=>[3*f+sum(out.map(i=>q[i]))-2*e,f,H3,Hlo,B,K]);M.set(K.map(t=>t.join(",")).join(";"),{e,k,b,q,C,K});
  }
 }
 return [...M.values()]
}
function fall3(x){return x>=3?x*(x-1)*(x-2):0}
function f(V,w,L,hi){
 let Z=0;for(const[c,f,H3,Hlo,B,K] of L){const X=V+w+4-f;if(hi)Z+=(V+3*w+3-H3)*fall3(X)-(8*V+3*w+H3)*fall3(w-c+3);else Z+=3*((V+w-Hlo)*(fall3(X)-K)-Math.max(0,w+B)*fall3(w-c+3));}
 return Z;
}
function cert(V,L,hi) {
 const lo=Math.min(...L.map(t=>t[0])), mx=Math.max(...L.map(t=>t[0]))
 if(L.some(([c,f,H3,Hlo,B,K])=>V+lo+4-f<3||(!hi&&V+lo-Hlo<0)))return ["dom",lo]
 for(let w=lo;w<mx;w++){const N=newt(Array.from({length:5},(_,i)=>f(V+i,w,L,hi)));if(Math.min(...N)<0||N[0]<=0)return [w,N]}
 const Y=Array.from({length:5},(_,i)=>newt(Array.from({length:4},(_,j)=>f(V+i,mx+j,L,hi))))
 for(let j=0;j<4;j++){const N=newt(Y.map(t=>t[j]));if(Math.min(...N)<0||(j==0&&N[0]<=0))return [mx,N,j]}
 return null;
}

const data=pieces();
function check(){
 const fails=[]
 if(LP.length!==48||LT.length!==130||TP.some(t=>t.length!==7)||data.length!==4032)throw Error("profile count");
 let mi=Infinity, ma=-Infinity;
 for(const {e,k,b,q,C,K} of data){
  const W=Math.max(...b),al=V.map(i=>+(i<k));
  const low=Math.min(...K.map(t=>t[0])),high=Math.max(...K.map(t=>t[0]));
  mi=Math.min(mi,low);ma=Math.max(ma,high)
  for(let j=0;j<K.length;j++){
   const [c,f,H3,Hlo,B]=K[j], [i,l]=E[j],ai=al[i],aj=al[l],
   wi=Math.max(...E.map((t,s)=>t.includes(i)&&!t.includes(l)?b[s]:0)),
   wl=Math.max(...E.map((t,s)=>t.includes(l)&&!t.includes(i)?b[s]:0));
   const x=17;
   const bounds=[2*x+2*C-6*(W+1),5*x+2*C-15,8*x+2*C-6,
     2*x+H3-3-3*f,x+H3-3-(C-1)-3*ai,x+H3-3-(C-1)-3*aj,
     2*x+H3-3-3*wi,2*x+H3-3-3*wl,
     x+H3-3-(C-1)+3*f-3*ai-3*wl,x+H3-3-(C-1)+3*f-3*aj-3*wi,
     2*x+H3-3+3*f-3*wi-3*wl];
   if(Math.min(...bounds)<0||17+low-Hlo<0||high+B<0||8*17+3*low+H3<0)throw Error("affine condition")
  }
  for(const hi of [false,true]){const z=cert(17,K,hi);if(z)fails.push({e,k,b,q,hi,z})}
 }
 if(fails.length)throw Error(JSON.stringify(fails[0]))
 console.log("all",data.length,"pattern combinations pass; c0 range",mi,ma)
}
check()
