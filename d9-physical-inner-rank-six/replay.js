"use strict";
// Node.js; no packages required.
// TRIPLE-GATE
{
function* b(n,k=4){if(k===1){yield[n];return;}for(let i=0;i<=n;i++)for(let r of b(n-i,k-1))yield[i,...r];}
const ch=(i,j)=>((i&j)^((i&j)>>1))&1?-1:1, h=(A,j)=>A.reduce((s,n,i)=>s+n*ch(i,j),0);let n=0,forced=0,periodic=0,other2344=0,unforcedOdds=0,Pf=new Set();
for(const A of b(13)){if(A.some((x,i)=>i&&x<A[i-1])||A.filter(Boolean).length<3||A.filter(x=>x===1).length>1)continue;
for(const P of b(16)){if(P.filter(Boolean).length<3||[1,2,3].some(j=>(h(A,j)**2+h(P,j)**2)%3!==1))continue;
const B=P.slice();B[0]+=6;const E=A.map((_,y)=>(A.reduce((s,x,i)=>s+x*B[i^y],0)-64)/3);
if(E.some((e,i)=>e<0||!Number.isInteger(e)||A[i]===1&&e<6||A[i]%2&&e<2||A[i]===3&&e<4))continue;
if(A.some((x,i)=>x===2&&E[i]<2)&&(A.filter(x=>x%2).length!==1||A.some((x,i)=>x%2&&E[i]<4)))continue;
n++;Pf.add(A.join());
if(A.some((x,i)=>x===2&&E[i]<2)){forced++;if(A.every((x,i)=>!(x%2)||E[i]>=6))periodic++;}else if(A.join()==='2,3,4,4')other2344++;else if(A.every((x,i)=>!(x%2)||E[i]>=4))unforcedOdds++;}}
if(n!==49||Pf.size!==10||forced!==20||periodic!==7||other2344!==13||unforcedOdds!==7)throw Error('count');

console.log("TRIPLE-GATE: PASS");
}

// PERIODIC-236-SIX-ANNIHILATOR
{
const C=[0,1,2,4,8,16], mask=(A)=>A.reduce((m,x)=>m^(1<<x),0);
const shift=Array.from({length:32},(_,u)=>mask(C.map(x=>u^x)));
const expected=new Set(C.map(u=>shift[u]));
let tested=0, found=new Set();
function visit(A,next,prod) {
  if(A.length===6) {
    ++tested;
    if(prod===0){const m=mask(A); if(!expected.has(m))throw Error('extra annihilator');found.add(m);}
    return;
  }
  for(let j=next;j<=32-(6-A.length);++j)visit([...A,j],j+1,prod^shift[j]);
}
visit([0],1,shift[0]);
if(tested!==169911||expected.size!==6||found.size!==6)throw Error('coverage');

console.log("PERIODIC-236-SIX-ANNIHILATOR: PASS");
}

// UNFORCED-0247-STOP
{
function parity(x){let p=0;while(x){p^=1;x&=x-1;}return p;}
let out=[];
for(let r=3;r<=6;r++){
  const n=1<<r,B=[0,...Array.from({length:r},(_,i)=>1<<i)];
  const C=Array.from({length:n},(_,i)=>i).filter(i=>!B.includes(i));
  let best=n+1,tested=0;
  function go(U,j){
    if(U.length===6-r){
      for(let m=0;m<1<<U.length;m++){
        let support=0;
        for(let z=0;z<n;z++){
          let s=0;
          for(let x of B)s+=parity(x&z)?-1:1;
          for(let k=0;k<U.length;k++)s+=parity(U[k]&z)^((m>>k)&1)?-1:1;
          if(s%3!==0)support++;
        }
        best=Math.min(best,support);tested++;
      }
      return;
    }
    for(let k=j;k<C.length;k++)go([...U,C[k]],k+1);
  }
  go([],0);out.push([best,tested]);
}
if(JSON.stringify(out)!==JSON.stringify([[5,32],[7,220],[17,52],[43,1]]))throw Error(JSON.stringify(out));

console.log("UNFORCED-0247-STOP: PASS");
}

// UNFORCED-0256-FINAL-REPLAY
{
const N=32,R=Array.from({length:N},(_,i)=>i);
const bit=x=>1<<x;
function parity(x){let p=0;while(x){p^=1;x&=x-1;}return p;}
const neg=R.map(x=>R.reduce((m,k)=>parity(x&k)?m|bit(k):m,0));
function walsh(A,m){
  let z=-1,o=0,t=0;
  // Residue classes of number of negative summands, starting with the fixed + sign at 0.
  for(let i=1;i<A.length;i++){
    const b=neg[A[i]]^(-((m>>(i-1))&1));
    const zz=(z&~b)|(t&b),oo=(o&~b)|(z&b);
    t=(t&~b)|(o&b);z=zz;o=oo;
  }
  return A.length%3===0?~z:A.length%3===1?~t:~o;
}
const all=new Set,paired=new Set;
for(let x=1;x<N;x++)for(let y=x+1;y<N;y++)for(let z=y+1;z<N;z++){
  const A=[0,x,y,z];
  for(let m=0;m<8;m++){const w=walsh(A,m);all.add(w);if(A.some(a=>A.includes(a^1)))paired.add(w);}
}
if(all.size!==9301||paired.size!==1741)throw Error('four-set universe');
const A5=[3,5,6,7].flatMap(x=>[[[0,1,2,4,x],0],[[0,1,2,4,x],8]]);
A5.push([[0,1,2,4,8],0]);
const lookup=new Map,allowedSizes=[];
for(let i=0;i<A5.length;i++){
  const [A,m]=A5[i],s=walsh(A,m),G=new Map,T=new Set;
  for(let c of all){const a=c&s;if(!G.has(a))G.set(a,[]);G.get(a).push(c);}
  for(let b of paired)for(let c of G.get(b&s)||[])
    if(!(b&c&~s))T.add((s&b&c)|(~s&~(b|c)));
  allowedSizes.push(T.size);
  for(let t of T)lookup.set(t,(lookup.get(t)||0)|(1<<i));
}
const count=Array(9).fill(0),centerCount=Array(9).fill(0);
let visited=0;
const diff=(a,b)=>new Set(a.flatMap(x=>b.map(y=>x^y)));
function visit(A,next){
  if(A.length===6){
    visited++;
    let g=0;for(let m=0;m<32;m++)g|=lookup.get(walsh(A,m))||0;
    for(let i=0;i<9;i++)if(g>>i&1){
      count[i]++;
      const B=A5[i][0],D=diff(A,A),X=diff(B,A),Y=diff(B,B);
      for(let d=1;d<N;d++)if(!Y.has(d)){
        const C=R.filter(x=>!X.has(x)&&!X.has(x^d));centerCount[i]+=C.length;
        for(let x of C)for(let y of C)if(x<y&&!D.has(x^y))
          for(let z of C)if(y<z&&!D.has(x^z)&&!D.has(y^z))
            throw Error('surviving disjoint packing '+JSON.stringify([i,A,d,x,y,z]));
      }
    }
    return;
  }
  for(let j=next;j<=N-(6-A.length);j++)visit([...A,j],j+1);
}
visit([0,1],2);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(visited!==27405||
   !eq(allowedSizes,[159,105,159,105,159,122,159,122,13])||
   !eq(count,[429,99,429,99,429,141,429,141,2])||
   !eq(centerCount,[82176,18816,82176,18816,61056,24192,61056,24192,352]))
  throw Error(JSON.stringify({visited,allowedSizes,count,centerCount}));

console.log("UNFORCED-0256-FINAL-REPLAY: PASS");
}

{
const mirror=[0,1,2,4,8,16];
const shifts=Array.from({length:32},(_,u)=>mirror.reduce((m,x)=>m^(1<<(x^u)),0));
for(const [size,want] of [[2,31],[4,4495]]){let tested=0;
function go(j,n,mask){if(n===size){++tested;if(!mask)throw Error('short annihilator');return;}
for(let k=j;k<=32-(size-n);k++)go(k+1,n+1,mask^shifts[k]);}
go(1,1,shifts[0]);if(tested!==want)throw Error('short coverage');
}console.log('2/4-point annihilator: PASS');
}
