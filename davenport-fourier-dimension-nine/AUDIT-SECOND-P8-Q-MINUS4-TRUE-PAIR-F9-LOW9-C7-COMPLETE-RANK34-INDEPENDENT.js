function check(st,e){
const W=2**Math.ceil(Math.log2(Math.max(...st)+1)), external=e===W, n=128/(external?2*W:W), I=Array.from({length:n},(_,i)=>i),unit=128/n;
const pc=new Uint8Array(1<<W);for(let i=1;i<pc.length;i++)pc[i]=pc[i>>1]+(i&1);
let S=Array.from({length:W},(_,x)=>st.reduce((s,v)=>s|(1<<(v^x)),0)), img=new Uint16Array(1<<W);
for(let f=1;f<img.length;f++){let b=f&-f;img[f]=img[f^b]^S[31-Math.clz32(b)];}
let Q=Array.from({length:12},()=>[128,128,128]);if(!external){let D=Array.from({length:W},(_,x)=>x).filter(x=>x<(x^e)).map(x=>(1<<x)|(1<<(x^e)));
let togg=[ [0],D,[0,...D.flatMap((v,i)=>D.slice(i+1).map(w=>v^w))]];
for(let f=0;f<img.length;f++)if(pc[f]<=11)for(let k=0;k<=2;k++)for(let t of togg[k])Q[pc[f]][k]=Math.min(Q[pc[f]][k],pc[img[f]^t]);}
else{let togg=[[0],[1],I.length?Array.from({length:W-1},(_,i)=>1|(1<<(i+1))):[]];
for(let k=0;k<=2;k++)for(let t of togg[k]){let M=Array(12).fill(128);for(let f=0;f<img.length;f++)if(pc[f]<=11)M[pc[f]]=Math.min(M[pc[f]],pc[img[f]^t]);for(let a=0;a<=11;a++)for(let h=0;h<=a;h++)Q[a][k]=Math.min(Q[a][k],M[h]+M[a-h]);}for(let a=0;a<=11;a++)Q[a][2]=Math.min(Q[a][2],Q[a][0]);}
let CV=(a,b)=>I.map(x=>I.reduce((s,y)=>s+a[y]*b[x^y],0)),ST=[0,0,0,0,0,0,0,0],rec=[];
function poly(A){if(!(A[0]&1)||A.reduce((s,a)=>s+Math.min(...Q[a]),0)>9)return;let sp=new Set([0]);for(let x of I)if(A[x])for(let y of [...sp])sp.add(x^y);if(sp.size!==n)return;ST[0]++;
let H=A.map(v=>v%2),jm=(9-H.reduce((a,b)=>a+b,0))/2;if(jm<0)return;
let base=A.map((v,x)=>unit-2*H[x]-7*(v-H[x])/2),AA=CV(A,A);
for(let a of I)for(let b=a;b<n;b++){let C=I.map(x=>+(x===a)+ +(x===b)), CC=CV(C,C),Ac=CV(A,C),J=I.map(x=>Math.max(0,Math.ceil((Q[A[x]][C[x]]-H[x])/2),Math.ceil((C[x]-base[x])/3)));
let left=jm-J.reduce((a,b)=>a+b,0);if(left<0)continue;
function join(x,left){if(!left){ST[1]++;let V=I.map(i=>base[i]-C[i]+3*J[i]),L=CV(H,V).map(v=>v&1),r=7-L.reduce((a,b)=>a+b,0);if(r<0||r%2)return;let AL=CV(A,L),cap=V.map((v,i)=>v-AL[i]);if(cap.some(v=>v<0))return;ST[2]++;
function low(j,left){if(!left){ST[3]++;let U=cap.map(v=>v/2);if(!U.every(Number.isInteger))throw Error('U');let LU=CV(L,U),LC=CV(L,C);if(I.some(i=>{let v=LU[i]+2*LC[i]+14*U[i]+7*C[i]+2*A[i]-2*unit;return v<0||v%3;}))return;ST[4]++;
let LL=CV(L,L),UU=CV(U,U),UC=CV(U,C);if(I.some(i=>{let v=LL[i]+UU[i]+28*L[i]+4*UC[i]+CC[i]+AA[i]+(i?0:16)-4*unit;return v<0||v%6;}))return;ST[5]++;
let AU=CV(A,U);if(I.some(i=>{let v=2*AU[i]+Ac[i]+4*L[i]+(i?0:14)-2*unit;return v<0||v%3;}))return;ST[6]++;rec.push({A:A.slice(),J:J.slice(),C,L:L.slice(),U});return;}
for(let k=j;k<n;k++){let ok=true;for(let i of I){cap[i]-=2*A[i^k];if(cap[i]<0)ok=false;}if(ok){L[k]+=2;low(k,left-1);L[k]-=2;}for(let i of I)cap[i]+=2*A[i^k];}}
low(0,r/2);return;}for(let i=x;i<n;i++){J[i]++;join(i,left-1);J[i]--;}}
join(0,left);
}}
let A=I.map(()=>0);
function fill(S,j,rem){if(j===S.length){if(!rem)poly(A);return;}let i=S[j];for(let a=n===16?1:i?0:1;a<=Math.min(W*(external?2:1),rem);a+=i?1:2){A[i]=a;fill(S,j+1,rem-a);}A[i]=0;}
if(n!==16)fill(I,0,11);else{let S=[0,1,2,4,8],extra=I.filter(x=>!S.includes(x));fill(S,0,11);for(let j=0;j<extra.length;j++){fill([...S,extra[j]],0,11);for(let k=j+1;k<extra.length;k++)fill([...S,extra[j],extra[k]],0,11);}}
return {W,e,ST,rec};}
function signed(rows){let tests=0,ok=0;for(let {A,J,C,L,U} of rows){let i2=A.indexOf(2),i4=A.indexOf(4),iz=A.indexOf(0);
if(A[0]!==5||i2<0||i4<0||iz<0||J[0]!==1||J[i2]!==2||J[i4]!==1||J[iz]||C[i4]!==2||L[0]!==1||L[i2]!==3||L[i4]!==1||L[iz]!==2||U[0]!==2||U[i2]!==3||U[i4]!==3||U[iz]!==4)throw Error('wrong shape');
let p=[];function go(i){if(i<4){for(let z=-L[i];z<=L[i];z+=2){p[i]=z;go(i+1);}return;}
for(let a of [-2,0,2]){let f=A.map((v,x)=>x===i4?a:v);let y=f.map((_,x)=>f.reduce((s,v,t)=>s+v*(2*p[x^t]+((x^t)===0?7:0)),0));tests++;if(y[0]===9&&y[iz]===0&&[0,6,12].includes(y[i2])&&[-6,0,6].includes(y[i4]))ok++;}}
go(0);}return {tests,ok};}
const out=[];for(let s of [[0,1,2,3,4,5,6],[0,1,2,4,8,3,5],[0,1,2,4,8,3,12]]){let W=s.includes(8)?16:8;for(let e of W===8?[1,8]:Array.from({length:16},(_,i)=>i+1)){let v=check(s,e);if(v.rec.length)v.signed=signed(v.rec);out.push(v);}}
console.log(JSON.stringify(out));