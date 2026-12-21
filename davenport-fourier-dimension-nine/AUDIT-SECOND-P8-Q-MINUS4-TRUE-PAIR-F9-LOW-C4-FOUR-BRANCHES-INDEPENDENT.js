
const I=n=>Array.from({length:n},(_,i)=>i), sum=a=>a.reduce((s,x)=>s+x,0), conv=(a,b,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0);
const comb=(a,k,repeat=false,start=0,p=[])=>{if(!k){p.push([]);return p}for(let i=start;i<a.length;i++)for(let q of comb(a,k-1,repeat,i+!repeat))p.push([a[i],...q]);return p};
function hist(n,L,r=1){let a=I(n).fill(0);for(let x of L)a[x]+=r;return a}
const configs=[],stats={}; 
function arrays(n,axes,max,oddOptions,wide=false){
 let out=new Map(), nx=I(n).slice(1).filter(x=>!axes.includes(x));
 for(let d=0;d<=max;d++)for(let more of comb(nx,d)){
 let S=[0,...axes,...more];
 for(let k of oddOptions)for(let L of comb(S.slice(1),k-1)){
 let O=[0,...L],base=hist(n,S,2);for(let h of O)base[h]--;
 let rem=(11-sum(base))/2;if(rem<0)continue;
 for(let h of comb(S,rem,true)){let a=hist(n,h,2).map((w,x)=>w+base[x]);out.set(a.join(),a)}
 }}
 return [...out.values()]
}
let ats=arrays(16,[1,2,4,8],2,[1,3]);let apt=arrays(16,[1,2,4,8],1,[1]);let apt8=[];for(let a of comb(I(8),5,true)){let A=hist(8,a,2);A[0]++;if(A.filter(Boolean).length>=4&&Math.max(...A)<=8)apt8.push(A)}
const allA32=arrays(32,[1,2,4,8,16],1,[1,3]);
function rep32(A){
 let H=I(32).filter(x=>A[x]%2), S=I(32).filter(x=>A[x]), w=S.find(x=>x>16||![0,1,2,4,8,16].includes(x));
 if(w===undefined){
   if(H.length===1)return A;
   if(A.includes(3))return H.join()==="0,1,2"&&A[0]===3 ? A:null;
   return H.join()==="0,1,2"&&A[16]===4?A:null;
 }
 let n=w.toString(2).split('1').length-1;if(w!==(1<<n)-1)return null;
 let ins=[1,2,4,8,16].slice(0,n),out=[1,2,4,8,16].slice(n);
 return [...ins,...out].every(x=>!A[x]||true)&&[ins,out].every(z=>z.map(x=>A[x]%2).join('').match(/^1*0*$/))?A:null;
}
function test(key,As){
 let n=As[0].length, ix=I(n), m=128/n, row=[As.length,0,0,0,0,0];
 let bsAll=comb(ix,3,true).map(b=>hist(n,b));
 let pairs=comb(ix,2,true);
 for(let A of As){
 let H=ix.filter(x=>A[x]&1);
 for(let B of bsAll){
  if(key!=='PS'&&H.some(x=>B[x]<1))continue;
  if((key==='TM'||key.endsWith('X'))&&B[0]<2)continue;
  let S=ix.filter(x=>B[x]),zs=S.map(x=>[x]); if(S.length===3)zs.push(S);
  for(let Z of zs){
   row[1]++;
   let C0=ix.map(x=>Z.includes(x)?1: key==='PS'&&H.includes(x)&&B[x]<2 || (key==='TE'||key==='TM')&&((B[x]===0&&A[x]%4===2)||(B[x]===1&&A[x]%2===1)) ? 2:0);
   let Y=ix.map(x=>sum(H.map(t=>B[x^t]+Z.includes(x^t)))%2), na=(8-sum(Y))/2,nc=(5-sum(C0))/2;
   let cap=ix.map(x=>m+3*B[x]-2*A[x]-conv(A,Y,x)-C0[x]);
   if(na<0||nc<0||cap.some(x=>x<0))continue;
   row[2]++;
   let shifts=ix.filter(y=>(key!=='PS'||!Y[y])&&ix.every(x=>2*A[x^y]<=cap[x]));
   const D=shifts.map(y=>ix.filter(x=>A[x]).map(x=>[x^y,2*A[x]]));
function* cand(start,need,rem,L){ if(!need){yield L;return;} for(let h=start;h<shifts.length;h++){if(D[h].some(([x,v])=>rem[x]<v))continue; let c=rem.slice();for(let [x,v] of D[h])c[x]-=v; yield* cand(h+(key==='PS'),need-1,c,[...L,shifts[h]]);}}
for(let J of cand(0,na,cap,[])){
    let da=hist(n,J,2),a=Y.map((y,x)=>y+da[x]);
    if(a.some(x=>x>m))continue;
    let T0=ix.map(x=>(cap[x]-conv(A,da,x))/2);
    if(T0.some(x=>x<0))continue;
    row[3]++;
    if(key==='PS'){row[5]++;continue}
    let free=ix.filter(x=>T0[x]>=1&&C0[x]+2<=m);
    for(let L of comb(free,nc,true)){
     let X=hist(n,L),C=C0.map((v,x)=>v+2*X[x]),T=T0.map((v,x)=>v-X[x]);
     if(ix.some(x=>T[x]<0||T[x]>m||T[x]%1||C[x]>m))continue;
     row[4]++;
     if(ix.some(x=>{let v=conv(a,T,x)+8*T[x]+2*conv(a,C,x)+4*C[x]+2*A[x]-2*m;return v<0||v%3}))continue;
     if(key==='TX'&&ix.some(x=>{let v=conv(a,a,x)+conv(T,T,x)+16*a[x]+4*conv(T,C,x)+conv(C,C,x)+conv(A,A,x)-4*m-17*(x===0);return v<0||v%6}))continue;
     row[5]++;
    }
   }
  }
 }
 }
 return row;
}
stats.PS=test('PS',allA32.filter(rep32));
stats.PX=test('PX',apt);
stats.TE=test('TE',ats);
stats.TM=test('TM',ats);
stats.TX=test('TX',apt8);
if(Object.values(stats).some(a=>a[5]))throw Error(JSON.stringify(stats));
console.log(JSON.stringify(stats))
