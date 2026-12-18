// Independent no-orbit exact modulo-three recursion for d9 7/34.
// Does not use any of author's code, files or orbit data.
console.log(JSON.stringify((function(){
function run(P,D){
 const n=1<<D,k=D===5?4:6,N=D===5?15:42,Y=Array.from({length:n},(_,i)=>i).filter(x=>!P.includes(x)),q=[];
 const RP=Array(n).fill(0);
 for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)RP[P[i]^P[j]]++;
 const vecA=[],vecB=[];
 for(let y of Y){let a=0,b=0;for(let p of P){let t=p^y;if(t<32)a|=1<<t;else b|=1<<(t-32);}vecA.push(a);vecB.push(b)}
 let ao=0,at=0,bo=0,bt=0,af=0,bf=0;
 for(let t=1;t<n;t++)if(RP[t]>0){let s=1<<(t&31);if(t<32){af|=s;if(RP[t]%3===1)ao|=s;if(RP[t]%3===2)at|=s;}else{bf|=s;if(RP[t]%3===1)bo|=s;if(RP[t]%3===2)bt|=s;}}
 let seen=0,modpass=0,pass=0;
 function go(start,d,a0,a1,b0,b1,fa,fb){
  if(d===k){seen++;if((a1&fa)!==fa||(b1&fb)!==fb)return;modpass++;
   let rq=Array(n).fill(0),co=Array(n).fill(0),lo=0;
   for(let i=0;i<k;i++){for(let p of P)co[p^q[i]]++;for(let j=0;j<i;j++)rq[q[i]^q[j]]++;}
   for(let t=1;t<n;t++){let base=RP[t]+rq[t]+2*co[t];
    if(RP[t]||co[t]){if(base>11||base<2||base%3!==2)return;}else lo+=(5-rq[t])%3;
   }
   if(lo<=N&&(N-lo)%3===0)pass++;return;
  }
  for(let i=start;i<=Y.length-(k-d);i++){
   const x=Y[i],am=vecA[i],bm=vecB[i];let ap=0,bp=0;
   for(let j=0;j<d;j++){let t=x^q[j];if(t<32)ap|=1<<t;else bp|=1<<(t-32);}
   q[d]=x;
   let a=(a0&~am)|(a1&am), b=(a1&~am)|(~(a0|a1)&am),
       c=(b0&~bm)|(b1&bm), e=(b1&~bm)|(~(b0|b1)&bm);
   go(i+1,d+1,(a&~ap)|(~(a|b)&ap),(b&~ap)|(a&ap),(c&~bp)|(~(c|e)&bp),(e&~bp)|(c&bp),fa|am,fb|bm);
  }
 }
 go(0,0,ao,at,bo,bt,af,bf);return {seen,modpass,pass};
}
let P5=[[0,1,2,4,8,16,3],[0,1,2,4,8,16,15]];
for(let x=3;x<16;x++)if(x&(x-1))for(let y=x+1;y<16;y++)if(y&(y-1))P5.push([0,1,2,4,8,x,y]);
const D5=P5.map(P=>run(P,5)), D6=P5.slice(0,2).concat([[0,1,2,4,8,16,32]]).map(P=>run(P,6));
return {D5:{n:D5.length,T:D5.reduce((r,x)=>r+x.seen,0),M:D5.reduce((r,x)=>r+x.modpass,0),past:D5.reduce((r,x)=>r+x.pass,0)},D6};
})()));