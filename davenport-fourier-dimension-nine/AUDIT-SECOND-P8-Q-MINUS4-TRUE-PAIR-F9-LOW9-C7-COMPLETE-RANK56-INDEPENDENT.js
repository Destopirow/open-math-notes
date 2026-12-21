function rank5(){
const I=[0,1,2,3], cv=(a,b)=>I.map(x=>I.reduce((s,y)=>s+a[y]*b[x^y],0)),mod=x=>(x%3+3)%3;
function comp(n,d=4,a=[]){if(d===1)return [[...a,n]];let out=[];for(let i=0;i<=n;i++)out.push(...comp(n-i,d-1,[...a,i]));return out;}
let ans=[];
for(let rel of [4,6])for(let b of [0,2]){
let s=[0,0],G=I.map(x=>+(x===0)+ +(x===b)),mn=[0,7,rel===4?6:10,9,4,5,rel===4?2:4,1,4,3,2,3];
for(let A of comp(11).filter(a=>a[0]%2)){
let dirs=new Set(I.filter(i=>A[i]||i===b));dirs.delete(0);if(dirs.size<2)continue;
let AG=cv(A,G);
for(let C of comp(2)){let GC=cv(G,C);
for(let L of comp(7)){let B0=cv(A,L).map((v,x)=>2*v+7*A[x]+GC[x]-64);if(B0.some((v,x)=>v+2*(b?12:24)<3*Math.max(0,mn[A[x]]-GC[x])))continue;
function ck(U){let E=cv(G,U).map((v,x)=>v*2+B0[x]);if(E.some((v,x)=>v%3||v<3*Math.max(0,mn[A[x]]-GC[x])))return;s[0]++;let V=cv(L,U),LC=cv(L,C);
if(I.every(x=>{let v=V[x]+2*LC[x]+14*U[x]+7*C[x]+AG[x]-64;return v>=0&&!mod(v);}))s[1]++;}
if(!b){let u=B0.map((v,x)=>{let lo=Math.max(0,Math.ceil((3*Math.max(0,mn[A[x]]-GC[x])-v)/4));return lo+mod(-v-lo);});let left=12-u.reduce((a,b)=>a+b,0);if(left>=0&&left%3===0)for(let t of comp(left/3))ck(u.map((v,x)=>v+3*t[x]));}
else{for(let k=0;k<=12;k++)if(I.every(x=>{let v=B0[x]+2*(x%2?12-k:k);return v%3===0&&v>=3*Math.max(0,mn[A[x]]-GC[x]);}))for(let u=0;u<=k;u++)for(let v=0;v<=12-k;v++)ck([u,v,k-u,12-k-v]);}
}
}
}
ans.push([rel,b,s]);}
return ans;}
function rank5local(){
const pc=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return ((((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24);};
return [3,15].map(extra=>{let C=[0,1,2,4,8,16,extra],S=Array.from({length:32},(_,i)=>C.reduce((s,x)=>s|(1<<(i^x)),0));let out={};for(let k=1;k<=3;k++){let v=new Set;function go(i,n,m){if(!n){v.add(pc(m));return;}for(let j=i;j<=32-n;j++)go(j+1,n-1,m^S[j]);}go(1,k-1,S[0]);out[k]=[...v].sort((a,b)=>a-b);}return {extra,out};});}
function local(){
const C=[0,1,2,4,8,16,32], masks=Array.from({length:64},(_,x)=>C.reduce(([a,b],v)=>{let y=x^v;return y<32?[a|(1<<y),b]:[a,b|(1<<(y-32))];},[0,0]));
function pc(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return ((((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24);}
let result={};for(let k=1;k<=6;k++){let cnt=Array(65).fill(0);function rec(i,left,a,b){if(!left){cnt[pc(a)+pc(b)]++;return;}for(let j=i;j<=64-left;j++)rec(j+1,left-1,a^masks[j][0],b^masks[j][1]);}
rec(1,k-1,...masks[0]);result[k]=cnt.map((v,i)=>[i,v]).filter(([,v])=>v);}return result;}
function rank6(){
let cv=(a,b)=>[a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]],ans=[];
let pair=(n,a)=>[a,n-a],I=[0,1],A=[1,10];
for(let b of [0,1]){let G=pair(2,b?1:2),AG=cv(A,G),AA=cv(A,A),GG=cv(G,G);
for(let l=0;l<=7;l++)for(let u=0;u<=12;u++)for(let c=0;c<=2;c++){
let L=pair(7,l),U=pair(12,u),C=pair(2,c),R=U.map((v,x)=>2*v+C[x]),P=[2*l+7,2*(7-l)],lo=cv(A,P).map((v,x)=>v+cv(G,R)[x]-128),hi=cv(A,R).map((v,x)=>v+cv(G,P)[x]-128),cross=cv(L,U).map((v,x)=>v+2*cv(L,C)[x]+14*U[x]+7*C[x]+AG[x]-128),same=cv(L,L).map((v,x)=>v+cv(U,U)[x]+28*L[x]+4*cv(U,C)[x]+cv(C,C)[x]+AA[x]+GG[x]+(x?0:12)-256);
if([lo,hi,cross,same].every((v,i)=>v.every(n=>n>=0&&n%(i===3?6:3)===0)))ans.push({b,L,U,C,E:lo.map(v=>v/3),H:hi.map(v=>v/3),X:cross.map(v=>v/3)});
}}
let T=[0,1,2,4,8],S=new Set(T.flatMap(x=>T.map(y=>x^y)).concat(T.map(x=>x^16))),holes=[];
for(let q=0;q<32;q++){let P=T.map(x=>q^x);if(P.some(x=>S.has(x)))continue;let H=Array.from({length:32},(_,i)=>i).filter(x=>!S.has(x)&&!P.includes(x)),D=Array.from({length:31},(_,i)=>[i+1,H.filter(x=>x<(x^(i+1))&&H.includes(x^(i+1))).length]);holes.push({q,max:Math.max(...D.map(x=>x[1])),four:D.filter(x=>x[1]>=4).map(x=>x[0]),H});}
return {ans,holes};}
console.log(JSON.stringify({rank5:rank5(),rank5local:rank5local(),rank6local:local(),rank6:rank6()}));