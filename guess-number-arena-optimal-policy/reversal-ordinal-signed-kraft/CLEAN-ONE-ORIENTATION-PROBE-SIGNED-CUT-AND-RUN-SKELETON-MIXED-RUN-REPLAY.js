
const F=k=>k<2?1:k*F(k-1),C=(n,k)=>k<0||k>n?0:F(n)/F(k)/F(n-k);
const digits='0123456789',active='0123';
const Q0={a:'R',q:'01203120'},QL={a:'L',q:'0123210'},QY={a:'Y',q:'0001123'},QG={a:'G',q:'012303',c:3};
const add=(m,key,w)=>m.set(key,(m.get(key)??0)+w);
const Hdirect=({a,q,c},t)=>{
 if(a==='R') {let ans=[];for(let l=q.length;l>=2;l--) {
  let z=0;for(let i=0;i+l<=q.length;i++)z+=Number(t.includes(q.slice(i,i+l)));
  ans.push(z);}return ans.join(',');}
 if(a==='Y')return Array.from(q,x=>Number(t.includes(x))).reduce((a,b)=>a+b,0);
 if(a==='G'){let u=0,v=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<c?u++:v++;
 return u+','+v;}
 let D=Array(t.length+1).fill(0);for(const d of q){let p=0;for(let i=1;i<=t.length;i++){
  const r=D[i];D[i]=d===t[i-1]?p+1:Math.max(D[i-1],D[i]);p=r;}}return D[t.length];};
const hist=[new Map(),new Map()], raw=[new Map(),new Map()], compiled=[new Map(),new Map()], cRaw=[new Map(),new Map()];let tuples=0,placements=0;
function directCollect(t,k){
 const u=Hdirect(Q0,t),q=u==='0,0,0,0,0,0,0'?QL:QY,v=Hdirect(q,t),g=Hdirect(QG,t);
 const a=u+'|'+q.a+v,b=a+'|G'+g;
 add(hist[0],a,1);add(hist[1],b,1);add(raw[0],a,F(9-k));add(raw[1],b,F(9-k));
}
function perm(S,p,fn){if(!S.length){fn(p);return;}for(let j=0;j<S.length;j++)perm(S.slice(0,j)+S.slice(j+1),p+S[j],fn);}
for(let S=0;S<1024;S++){
 const bits=Array.from(digits).filter(x=>S>>+x&1).join(''),k=bits.length;
 if(k-Number(bits.includes('1'))!==5||bits.includes(String(k)))continue;
 perm(bits,'',t=>directCollect(t,k));
}
const byShape=new Map();
for(let S=0;S<1024;S++){
 const bits=Array.from(digits).filter(x=>S>>+x&1).join(''),k=bits.length;
 if(k-Number(bits.includes('1'))!==5||bits.includes(String(k)))continue;
 const M=Array.from(active).filter(x=>bits.includes(x)).join('');
 add(byShape,k+':'+M,1);
}
for(const [key,Mcount] of byShape){const [K,M]=key.split(':'),k=+K,h=M.length,f=k-h,scale=Mcount*F(f);
 perm(M,'',p=>{for(let mask=0;mask<1<<Math.max(0,h-1);mask++){
  const g=Array.from(mask.toString(2)).filter(x=>x==='1').length;
  if(g>f||(!h&&mask))continue;
  const proto=Array.from(p).map((x,i)=>x+((mask>>i)&1?'-':'')).join('');
  const rr=[];for(let l=Q0.q.length;l>=2;l--){
   let out=0;for(let j=0;j+l<=Q0.q.length;j++)out+=Number(proto.includes(Q0.q.slice(j,j+l)));rr.push(out);}
  const u=rr.join(','),q=u==='0,0,0,0,0,0,0'?QL:QY;
  let v;
  if(q.a==='Y')v=Array.from(q.q,x=>Number(M.includes(x))).reduce((a,b)=>a+b,0);
  else {v=0;for(let m=0;m<1<<h;m++){const t=Array.from(p).filter((x,i)=>m>>i&1).join('');let j=0;for(const x of q.q)if(x===t[j])j++;if(j===t.length)v=Math.max(v,j);}}
  const a=u+'|'+q.a+v,weight=(h?C(f+1,g+1):1)*scale;
  add(compiled[0],a,weight);add(cRaw[0],a,weight*F(9-k));tuples++;
  if(!h){add(compiled[1],a+'|G0,0',scale);add(cRaw[1],a+'|G0,0',scale*F(9-k));continue;}
  let total=0;
  function gaps(i,left,t){
   if(i===h){const w=t+'-'.repeat(left);let x=0,y=0;for(let j=0;j<QG.q.length;j++)if(w[j]===QG.q[j])j<QG.c?x++:y++;
    add(compiled[1],a+'|G'+x+','+y,scale);add(cRaw[1],a+'|G'+x+','+y,scale*F(9-k));total++;placements++;return;}
   if(i>0&&!(mask>>(i-1)&1)){gaps(i+1,left,t+p[i]);return;}
   for(let z=Number(i>0);z<=left;z++)gaps(i+1,left-z,t+'-'.repeat(z)+p[i]);
  }
  gaps(0,f,'');if(total*scale!==weight)throw Error('gap mass');
 }});
}
for(let j=0;j<2;j++)for(const [a,b] of [[hist[j],compiled[j]],[raw[j],cRaw[j]]]){
 if(a.size!==b.size||[...a].some(([k,v])=>v!==b.get(k)))throw Error('mismatch');
}
console.log(JSON.stringify({supportTypes:byShape.size,tuples,placements,
 ordinaryLabels:hist.map(m=>m.size),n:[...hist[0].values()].reduce((a,b)=>a+b,0),raw:[...raw[0].values()].reduce((a,b)=>a+b,0),
 fee:[1,1,1],postBalance:[8,7,6],pay:[8,7,6]}));
