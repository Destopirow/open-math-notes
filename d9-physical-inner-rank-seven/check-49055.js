/* Self-contained finite verification for the specified rank-seven inner-carrier branch. */
const R=[...Array(16).keys()],V=[0,1,2,4,8];function wt(x){let z=0;while(x){z++;x&=x-1}return z}
const chi=(i,j)=>1-2*(wt(i&j)%2), C=R.map(i=>R.map(j=>chi(i,j)));
function product(y){return R.map(i=>V.reduce((s,j)=>s+y[i^j],0))}
let bad=0,mod3=0;
for(let n=0;n<243;n++){let a=n,co=[1,2,4,8,15].map(()=>{let b=a%3;a=Math.floor(a/3);return b});let y=R.map(j=>{let r=(30+co.reduce((s,x,i)=>s+x*chi([1,2,4,8,15][i],j),0))%3;return r===2?-1:r});let f=product(y);if(f.some(x=>x%3))throw 'bad mod3 nullspace';if(f.every(x=>x>=0)&&f.reduce((a,b)=>a+b)===15)bad++;mod3++}
let vals=R.map(i=>(5-2*wt(i))), cof=R.map(j=>R.reduce((s,i)=>s+15/vals[i]*chi(i,j),0)); // 240 times inverse kernel
let masks=0,int=0,cand=0;for(let a=0;a<20;a++)for(let b=a+1;b<20;b++)for(let c=b+1;c<20;c++)for(let d=c+1;d<20;d++)for(let e=d+1;e<20;e++){masks++;const J=[a,b-1,c-2,d-3,e-4], y=R.map(i=>J.reduce((s,j)=>s+3*cof[i^j],0));if(y.every(x=>x%240===0)){int++;if(y.every(x=>Math.abs(x)<=240))cand++;}}
let rows=[];for(let a=1;a<13;a++)for(let p=1;p<16;p++){if(a>13-a)continue;let A=[a,13-a],B=[p+6,16-p],D=[A[0]*B[0]+A[1]*B[1],A[0]*B[1]+A[1]*B[0]];let E=D.map(x=>(x-128)/3);if(E.some((x,i)=>x<0||x%1!==0||A[i]%2&&x<4||A[i]===1&&x<6)||((A[0]-A[1])**2+(2*p-16)**2)%3!==1)continue;rows.push([a,p,...E]);}
const expected=[[2,6,2,8],[3,5,5,5],[4,5,5,5],[4,8,0,10],[5,1,9,1],[5,3,7,3],[5,4,6,4],[5,6,4,6],[6,2,6,4],[6,5,5,5],[6,8,4,6],[6,11,3,7],[6,14,2,8]];if(mod3!==243||bad||masks!==15504||int!==15504||cand||JSON.stringify(rows)!==JSON.stringify(expected))throw Error("49055 or entry coverage");console.log(JSON.stringify({mod3,bad,masks,int,cand,rows}));

// Independent four-label positivity test for the last rank-four projected half-cover.
{
 let found=0;
 for(const Y of [[7,4,0,0],[4,4,3,0]])for(let a=0;a<=5;a++)for(let b=0;b<=5-a;b++)for(let c=0;c<=5-a-b;c++){
  const X=[a,b,c,5-a-b-c], P=X.map((_,j)=>X.map((x,i)=>x*Y[i^j]));
  for(let w=0;w<4;w++)for(let z=0;z<4;z++){
   if(!P.every((row,i)=>row.reduce((s,x)=>s+x,0)===16-12*(i===w)+3*(i===z)))continue;
   found++;
   if(w===z||X.filter(Boolean).length!==2||!Y.some((y,h)=>y===4&&X[w^h]===1&&P[w].filter(Boolean).length===1&&P.some((row,v)=>v!==w&&v!==z&&X[v^h]===4&&row.filter(Boolean).length===1)))throw Error("four-label physical forcing");
  }
 }
 if(found!==8)throw Error("four-label coverage");
 console.log(JSON.stringify({fourLabelPhysicalForcing:found}));
}
