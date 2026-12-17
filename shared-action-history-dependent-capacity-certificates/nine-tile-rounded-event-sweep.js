// Node; no random, files, packages, or network.
const text=x=>console.log(JSON.stringify(x));
const N=512, LIM=18, denom=6n**18n, sums=Array(N).fill(0);
const moves=Array.from({length:N},()=>Array.from({length:13},()=>[]));
for(let s=1;s<N;s++){for(let i=0;i<9;i++)if(s>>i&1)sums[s]+=i+1;for(let d=s;d;d=(d-1)&s)if(sums[d]<=12)moves[s][sums[d]].push(s^d)}
const opts=s=>s&448?[2]:[1,2], rolls=[[],Array.from({length:6},(_,i)=>[i+1,1]),Array.from({length:11},(_,i)=>[i+2,6-Math.abs(i-5)])];
const pc=s=>s.toString(2).replaceAll('0','').length;
const get=(p,b)=>{for(let j=p.length-1;j>=0;j--)if(p[j][0]<=b)return p[j][1];return 0n};
function sweep(K){
 const P=Array(N),stats=[0,0,0,0];P[0]=[[0,BigInt(K)]];
 function envelope(a){
   const events=a.flat().sort((x,y)=>x[0]-y[0]),out=[];
   let M=0n;
   for(let j=0;j<events.length;){let b=events[j][0],old=M;
      do{let v=events[j++][1];if(v>M)M=v;stats[1]++;}while(j<events.length&&events[j][0]===b);
      if(!out.length||M!==old)out.push([b,M]);
   }
   return out;
 }
 for(let s=1;s<N;s++){
   let act=[[[0,0n]]];
   for(let d of opts(s)){
    const events=[[d,0n]];
    for(const [r,w] of rolls[d]){
      let old=0n;
      for(const [b,v] of envelope(moves[s][r].map(z=>P[z]))){if(v!==old){events.push([b+d,BigInt(w)*(v-old)]);old=v;}}
    }
    events.sort((x,y)=>x[0]-y[0]);let out=[],W=0n;
    for(let j=0;j<events.length;){let b=events[j][0];do{W+=events[j++][1];stats[2]++;}while(j<events.length&&events[j][0]===b);
     let v=W/6n**BigInt(d);stats[3]++;if(!out.length||out.at(-1)[1]!==v)out.push([b,v]);}
    act.push(out);
   }
   P[s]=envelope(act);stats[0]+=P[s].length;
 }
 return {K:String(K),stats,root:P[511].map(([b,v])=>[b,String(v)])};
}
let L=sweep(256),X=sweep(6n**18n);
if(L.stats.join()!=="2339,32304,13406,3102"||X.stats.join()!=="3135,39653,16866,3308")throw Error("counter check");
let read=(z,b)=>BigInt(z.root.filter(e=>e[0]<=b).at(-1)[1]); const D=6n**18n;
for(let b=0;b<=18;b++){let a=read(L,b),x=read(X,b);if(a*D>x*256n||x*256n>(a+9n)*D)throw Error("additive certificate");}
text(L);text(X);