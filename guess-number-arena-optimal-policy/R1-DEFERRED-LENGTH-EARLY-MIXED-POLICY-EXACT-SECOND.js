"use strict";

const names='03456789', T=['2',...names,...[...names].flatMap(d=>['1'+d,d+'1'])];
const W=T.map(x=>x.length===1?8:1);
const N=T.length;
const all=(1<<N)-1, M0=1<<8;
const factorial=5040; // true common unit
function lab(t,[m,w,c]){if(m==='Y')return [...w].filter(d=>t.includes(d)).length;
 if(m==='G'){let z=0;for(let i=0;i<Math.min(t.length,w.length);i++)if(t[i]===w[i])z+=i<c?10:1;return z;}
 if(m==='R'){return t.length===1?0:[...w.slice(1)].filter((d,i)=>w[i]+d===t).length;}
 let D=[0,0,0];for(let x of w){let p=0;for(let i=1;i<=t.length;i++){let b=D[i];D[i]=x===t[i-1]?p+1:Math.max(D[i-1],D[i]);p=b;}}return D[t.length];}
function debit(b,M,a){return [Math.max(0,b-1-Number(!!(M&1<<(a-1)))), M|1<<(a-1)];}
function ids(S){const a=[];for(let x=S;x;x&=x-1)a.push(31-Math.clz32(x&-x));return a;}

function rootGate(A,Q){
 const opts=[];
 function S(n,p,b){let w=8*n+p;return Math.max(0,(b+1)*(n?8:1)-w);}
 function V(n,p,b){if(!n)return A[b][p];if(!p)return 8*A[b][n];return Math.max(S(n,p,b),8*Q[b][n]+Q[b][p]);}
 function H(J,b,M){let s=J.filter(i=>i<9).length,p=J.length-s;
  if(!s||!p)return V(s,p,b);
  let two=Math.max(...Array.from({length:s+1},(_,i)=>A[b-1][i]+A[b-1][s-i]));
  let base=Math.max(S(s,p,b),8*two+A[b][p]), withY=0;
  let live=[...new Set(J.flatMap(i=>[...T[i]]))].sort(),C=Array(10).fill(0);
  function go(i,sum){if(i===live.length){if(!sum)return;for(let width=sum;width<=9;width++){if(width>sum&&live.length===10)break;let [bb]=debit(b,M,width),B=Array.from({length:10},()=>[0,0]);for(let j of J){let r=[...T[j]].reduce((z,d)=>z+C[+d],0);B[r][j<9?0:1]++;}let z=B.reduce((z,[s,p])=>z+(s+p?V(s,p,bb):0),0);withY=Math.max(withY,z);}return;}let d=+live[i];for(let q=0;q+sum<=9;q++){C[d]=q;go(i+1,q+sum);}C[d]=0;}go(0,0);

  function exactRest(){
   let best=withY,bestMode='Y';
   let k0=S(s,p,b);
   if(k0>best){best=k0;bestMode='stop';}
   const alpha=[...live], zero=[...'0123456789'].find(d=>!live.includes(d));if(zero!==undefined)alpha.push(zero);
   function put(mode,width,lab){
    const H=Array.from({length:10},()=>[0,0]);for(let j of J)H[lab(j)][j<9?0:1]++;
    let [bb]=debit(b,M,width),v=H.reduce((z,[s,p])=>z+(s+p?V(s,p,bb):0),0);
    if(v>best){best=v;bestMode=mode;}
   }
   for(let a=1;a<=9;a++)for(let d of alpha){
    if(a===1){put('G',a,j=>Number(T[j][0]===d));continue;}
    for(let e of alpha){put('G',a,j=>2*Number(T[j][0]===d)+Number(T[j][1]===e));if(a>=3)put('G',a,j=>Number(T[j][0]===d)+Number(T[j][1]===e));}
   }
   let pairs=J.filter(i=>i>=9),ix=new Map(pairs.map((j,i)=>[T[j],i])),pairIndex=new Map(pairs.map((j,i)=>[j,i])),m=alpha.length; 
   let L=new Set([0n]),R=new Set([BigInt(m)]);
   const li=new Map(alpha.map((d,i)=>[d,i]));
   for(let a=1;a<=9;a++){
    let L1=new Set,R1=new Set;
    for(let c of L)for(let j=0;j<m;j++){let v=c|1n<<BigInt(j), d=alpha[j];for(let i=0;i<pairs.length;i++){let t=T[pairs[i]];if(d===t[1]&&(c>>BigInt(li.get(t[0]))&1n))v|=1n<<BigInt(m+i);}L1.add(v);}
    for(let c of R)for(let j=0;j<m;j++){let d=Number(c&15n),v=c>>4n,i=ix.get(alpha[d]+alpha[j]);if(i!==undefined)v+=1n<<BigInt(i*4);R1.add(v<<4n|BigInt(j));}
    L=L1;R=R1;
    for(let c of L)put('L',a,j=>{let t=T[j];return t.length===1?Number(c>>BigInt(li.get(t[0]))&1n):(c>>BigInt(m+pairIndex.get(j))&1n)?2:Number(!!((c>>BigInt(li.get(t[0]))|c>>BigInt(li.get(t[1])))&1n));});
    for(let c of R)put('R',a,j=>j<9?0:Number(c>>BigInt(4+pairIndex.get(j)*4)&15n));
   }
   if(best>base&&best>withY)throw Error('nonY upper');
   return best;
  }
  return exactRest();

 }
 function go(w,p=[]){if(p.length===8){for(let v=0;v+w<=9;v++)for(let q=0;q+v+w<=9;q++){let a=w+v+q;if(!a)continue;let [b,M]=debit(9,M0,a),B=Array.from({length:10},()=>[]);B[q].push(0);for(let i=0;i<8;i++){B[p[i]].push(i+1);B[p[i]+v].push(9+2*i,10+2*i);}
    let u=B.reduce((z,J)=>{let n=J.filter(i=>i<9).length;return z+8*A[b][n]+A[b][J.length-n];},0),X=[];
    if(u>=603)X=B.map(J=>J.length?H(J,b,M):0);
    opts.push([X.length?X.reduce((z,v)=>z+v,0):u,u,[a,p,v,q],X]);
  }return;}for(let n=p.at(-1)||0;n+w<=9;n++)go(n+w,p.concat(n));}go(0);
 opts.sort((a,b)=>b[0]-a[0]);return opts.slice(0,8);
}
const A=Array.from({length:10},()=>Array(26).fill(0)),Q=A.map(x=>x.slice());
for(let b=1;b<=9;b++){let U=[...A[b-1]];for(let j=2;j<=4;j++){let Z=[];for(let n=0;n<26;n++)Z[n]=Math.max(...Array.from({length:n+1},(_,x)=>U[n-x]+A[b-1][x]));U=Z;}
 for(let n=1;n<26;n++){Q[b][n]=U[n];A[b][n]=Math.max(0,b+1-n,U[n]);}}
let bestImmediate=-1,count=0;
function search(p=[]){if(p.length===8){let w=p.reduce((a,b)=>a+b,0);for(let v=0;v+w<=9;v++)for(let q=0;q+v+w<=9;q++){
 const a=w+v+q;if(!a)continue;const [b]=debit(9,M0,a),S=Array(10).fill(0),T=Array(10).fill(0);for(let t of p){S[t]++;T[t+v]+=2;}S[q]++;
 if(S.some((n,i)=>n&&T[i]))continue;count++;bestImmediate=Math.max(bestImmediate,S.reduce((z,n)=>z+8*A[b][n],0)+T.reduce((z,n)=>z+A[b][n],0));}return;}
 let w=p.reduce((a,b)=>a+b,0);for(let n=p.at(-1)||0;n+w<=9;n++)search([...p,n]);}
search();let exactOtherMode=Math.max(8*A[8][9]+2*A[8][8],8*A[8][9]+A[8][16]);
const gate=rootGate(A,Q), two=Math.max(...Array.from({length:10},(_,i)=>A[8][i]+A[8][9-i]));
const BASE=[["Y","11267899",0],{"0":[["Y","344555",0],{"0":["T","0"],"1":["T","3"],"2":["T","4"],"3":["T","5"]}],"1":[["Y","222788",0],{"0":["T","6"],"1":["T","7"],"2":["T","8"],"3":["T","2"]}],"2":[["Y","1344555",0],{"0":["T","9"],"1":[["G","0",1],{"0":["T","10"],"10":["T","01"]}],"2":[["G","1",1],{"0":["T","31"],"10":["T","13"]}],"3":[["G","1",1],{"0":["T","41"],"10":["T","14"]}],"4":[["G","1",1],{"0":["T","51"],"10":["T","15"]}]}],"3":[["Y","788",0],{"0":[["G","1",1],{"0":["T","61"],"10":["T","16"]}],"1":[["G","1",1],{"0":["T","71"],"10":["T","17"]}],"2":[["G","1",1],{"0":["T","81"],"10":["T","18"]}]}],"4":[["G","1",1],{"0":["T","91"],"10":["T","19"]}]}];
const T0=[["Y","11267899",0],{"0":[["Y","344555",0],{"0":["T","0"],"1":["T","3"],"2":["T","4"],"3":["T","5"]}],"1":[["Y","222788",0],{"0":["T","6"],"1":["T","7"],"2":["T","8"],"3":["T","2"]}],"2":[["Y","1344555",0],{"0":["T","9"],"1":[["G","0",1],{"0":["T","10"],"10":["T","01"]}],"2":[["G","1",1],{"0":["T","31"],"10":["T","13"]}],"3":[["G","1",1],{"0":["T","41"],"10":["T","14"]}],"4":[["G","1",1],{"0":["T","51"],"10":["T","15"]}]}],"3":[["R","7161616",0],{"0":[["G","18",1],{"0":["T","81"],"10":["T","17"],"11":["T","18"]}],"1":["T","71"],"2":["T","61"],"3":["T","16"]}],"4":[["G","1",1],{"0":["T","91"],"10":["T","19"]}]}];
let seen=[];for(let k=0;k<=9;k++){function f(t,M){if(t.length===k){if(lab(t,['Y','023456789',0])===1)seen.push(t);return;}for(let d=0;d<10;d++)if(!(M>>d&1))f(t+d,M|1<<d);}f('',1<<k);}
if(seen.slice().sort().join()!==T.slice().sort().join()||seen.length!==25)throw Error('real reachability');
function replay(T0){return seen.reduce((z,t)=>{let b=10,M=0,H=T0;[b,M]=debit(b,M,9);
 while(H[0]!=='T'){let [u,R]=H,d=lab(t,u);[b,M]=debit(b,M,u[1].length);if(!Object.hasOwn(R,d))throw Error('label');H=R[d];}if(H[1]!==t)throw Error('wrong');return z+b*(t.length===1?40320:5040);},0);}
const raw=replay(T0),baseline=replay(BASE);
if(A[9][9]!==65||A[9][16]!==112||bestImmediate!==600||exactOtherMode!==548||raw!==3049200||baseline!==3034080||Math.max(gate[0][0],two*8+A[9][16])!==605)throw Error('score');
for(let a=1;a<=9;a++){let [b,M]=debit(10,0,9);[b,M]=debit(b,M,a);if(b!==9-1-Number(a===9)||M!==(1<<8|1<<(a-1)))throw Error('fee');}
console.log(JSON.stringify({targets:seen.length,baseline,raw,upper:605*5040,lengthFirstUpper:bestImmediate*5040,lengthFirstYProfiles:count,gate}));