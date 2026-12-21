"use strict";

function shapes(h,r){
 const k=h-r-1,N=1<<k,seen=new Set(),out=[],pc=x=>x?1+pc(x&(x-1)):0,gl=[];
 function mat(a,sp){if(a.length===k){gl.push(Array.from({length:N},(_,x)=>a.reduce((y,v,i)=>y^((x>>i&1)?v:0),0)));return;}for(let v=1;v<N;v++)if(!sp.includes(v))mat([...a,v],[...sp,...sp.map(x=>x^v)]);}
 mat([],[0]);function comp(a,m){if(a.length<N-1){for(let j=0;j<=m;j++)comp([...a,j],m-j);return;}a=[...a,m];if(seen.has(a.join()))return;const cs=a.flatMap((v,i)=>Array(v).fill(i));for(let x=1;x<N;x++){let wt=cs.reduce((v,c)=>v+(pc(x&c)%2),0);if(wt<4||wt%2)return;}
 for(let map of gl){let p=Array(N);a.forEach((v,i)=>p[map[i]]=v);seen.add(p.join());}
 const sp=new Map([[0,0]]),piv=[];cs.forEach((c,j)=>{if(!sp.has(c)){let bit=1<<piv.length;piv.push(j);for(let [x,v] of [...sp])sp.set(x^c,v^bit);}});
 let free=cs.map((_,j)=>j).filter(j=>!piv.includes(j)),H=free.map((_,i)=>i?1<<(i-1):0),b=piv.map((_,i)=>free.reduce((v,j,l)=>v^((sp.get(cs[j])>>i&1)?H[l]:0),0));
 if(new Set([...H,...b]).size!==h)throw Error('non distinct');const auto=gl.filter(map=>a.every((v,i)=>a[map[i]]===v));out.push({a,H:[...H,...b],colors:[...free,...piv].map(j=>cs[j]),auto});
 }
 comp([],h);return out;
}

function decorate(h){
 let D=(11-h)/2,L=[];for(let i=0;i<=4;i++)for(let d=0;d<=4-i;d++)if(i+d)L.push({i,d,e:i%2?4-i:i});
 const out=[];
 for(let n=5;n<=8;n++)for(let sh of shapes(n,4)){
  const N=sh.a.length,by=Array.from({length:N},(_,c)=>Array.from({length:n},(_,i)=>i).filter(i=>sh.colors[i]===c)),order=by.flat(),enumr=[];
  function go(j,h1,d1,e,last){
   if(h1<0||d1<0||e>15||h1+d1<n-j||h1+d1>4*(n-j))return;
   if(j===n){
    if(h1||d1)return;
    const key=enumr.join(',');
    for(let map of sh.auto){const z=Array(n);for(let c=0;c<N;c++)for(let k=0;k<by[c].length;k++)z[by[map[c]][k]]=enumr[by[c][k]];if(z.join(',')<key)return;}
    const A=Array(16).fill(0),H=A.slice();for(let i=0;i<n;i++){let {i:p,d}=L[enumr[i]];H[sh.H[i]]=p;A[sh.H[i]]=p+2*d;}
    out.push({A,H,e});return;
   }
   const i=order[j],p=(j&&sh.colors[order[j-1]]===sh.colors[i])?last:0;
   for(let z=p;z<L.length;z++){const X=L[z];enumr[i]=z;go(j+1,h1-X.i,d1-X.d,e+X.e,z);}
  }
  go(0,h,D,0,0);
 }
 return out;
}

function lowCompiler({A,H,B,lm},budget,spectra){
 const idx=Array.from({length:16},(_,i)=>i),xs=idx.filter(x=>A[x]),a=xs.map(x=>A[x]);
 const mod=v=>(v%3+3)%3,W=a=>{let b=a.slice();for(let l=1;l<16;l*=2)for(let i=0;i<16;i+=2*l)for(let j=i;j<i+l;j++){let v=b[j];b[j]+=b[j+l];b[j+l]=v-b[j+l]}return b;}
 const hiH=H.map(v=> v%2 ? 4-v:v), cap=idx.map(x=>8+(3*hiH[x]-xs.reduce((z,t,j)=>z+a[j]*B[x^t],0))/2),out=[];
 if(cap.some(v=>v%1))throw Error('wrong parity');const ord=W(A).map((v,i)=>[v,i]).filter(([v,i])=>i&&v%3).map(([,i])=>i), n=[0,0,0],fw=Array(16).fill(0);fw[0]=mod(B.reduce((a,b)=>a+b,0)-lm);
 function emit(res){
  const L=res.map((v,x)=>mod(B[x]-v)),sum=L.reduce((a,b)=>a+b,0);if(L.some((v,x)=>v>8-B[x])||sum>lm||(lm-sum)%3)return;n[0]++;
  const v=idx.map(x=>xs.reduce((z,t,j)=>z+a[j]*L[x^t],0));
  function extras(i,left){
   if(!left){n[1]++;const J=v.map((z,x)=>Math.max(0,Math.ceil((z-cap[x])/3)));if(J.reduce((a,b)=>a+b,0)>budget)return;n[2]++;out.push({L:L.slice(),v:v.slice()});return;}
   for(let d=i;d<16;d++)if(L[d]+3<=8-B[d]){L[d]+=3;for(let j=0;j<a.length;j++)v[d^xs[j]]+=3*a[j];extras(d,left-1);for(let j=0;j<a.length;j++)v[d^xs[j]]-=3*a[j];L[d]-=3;}
  }
  extras(0,(lm-sum)/3);
 }
 function dfs(i){if(i===ord.length){emit();return;}for(let e of [-1,1]){fw[ord[i]]=e;dfs(i+1);}}
 for(let res of spectra)emit(res);return {a,xs,n,out,cap,B};
}


function spec(A,n0){
const W=a=>{let b=a.slice();for(let l=1;l<16;l*=2)for(let i=0;i<16;i+=2*l)for(let j=i;j<i+l;j++){let v=b[j];b[j]+=b[j+l];b[j+l]=v-b[j+l]}return b;},ord=W(A).map((v,i)=>[v,i]).filter(([v,i])=>i&&v%3).map(([,i])=>i),fw=Array(16).fill(0),out=[];
fw[0]=n0;function dfs(i){if(i===ord.length){out.push(W(fw).map(v=>(v%3+3)%3));return;}for(let e of [-1,1]){fw[ord[i]]=e;dfs(i+1);}}dfs(0);return out;
}
function Btypes(){
 let out=[];for(let i=0;i<16;i++)for(let j=i;j<16;j++)for(let k=j;k<16;k++){
 if(j===0)continue;let B=Array(16).fill(0);B[0]=3;for(let v of [i,j,k])B[v]+=2;out.push(B);}
 return out;
}
const high=(rec,budget)=>{
const N=16,idx=Array.from({length:N},(_,i)=>i);
function calc({a,xs,out,cap,B}){
 const A=idx.map(x=>a[xs.indexOf(x)]??0);const n=[0,0,0];let out2=[];
 for(let {L,v} of out){
  let J=v.map((z,x)=>Math.max(0,Math.ceil((z-cap[x])/3))),left=budget-J.reduce((a,b)=>a+b,0);
  function ck(i,left){if(!left){
   n[0]++;const R=idx.map(x=>cap[x]+3*J[x]-v[x]);
   if(R.filter(v=>v%2).length>2)return;
   const hi=idx.map(x=>xs.reduce((z,t,j)=>z+a[j]*R[x^t],0)+4*L[x]+2*B[x]-16);
   if(hi.some(x=>x<0||x%3))return;
   n[1]++;out2.push({L,J:J.slice(),R,hi});return;
  }for(let d=i;d<N;d++){J[d]++;ck(d,left-1);J[d]--;}}
  ck(0,left);
 }
 return {a,xs,n,out2,B};
}
return rec.map(calc);};
if(11*(2*8+7)+2*(2*11+2)!==256+3*15)throw Error("physical low mass inlet");
const Bs=[];for(let i=0;i<16;i++)for(let j=i;j<16;j++)if(j){let B=Array(16).fill(0);B[0]=3;B[i]+=2;B[j]+=2;Bs.push(B);}
for(let [j,h] of [11,9,7,5,3].entries()){let t=decorate(h),sum=Array(6).fill(0);if(t.length!==[20,107,117,122,34][j])throw Error("shape coverage");
for(let x of t){let budget=(15-x.e)/2,sp=spec(x.A,2).filter(res=>res.reduce((a,v)=>a+(3-v)%3,0)<=10);
for(let B of Bs){let r=lowCompiler({...x,B,lm:8},budget,sp),k=high([r],budget)[0];[...r.n,...k.n].forEach((v,i)=>sum[i]+=v);if(k.out2.length)throw Error("true high and parity survivor");}}
console.log(JSON.stringify({h,shapes:t.length,sum}));}