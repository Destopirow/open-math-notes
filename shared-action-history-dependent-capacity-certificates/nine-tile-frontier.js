// node file; no packages, source data, randomness, or network.
const text=x=>console.log(JSON.stringify(x));
const N=512, LIM=18, denom=6n**18n, sums=Array(N).fill(0);
const moves=Array.from({length:N},()=>Array.from({length:13},()=>[]));
for(let s=1;s<N;s++){for(let i=0;i<9;i++)if(s>>i&1)sums[s]+=i+1;for(let d=s;d;d=(d-1)&s)if(sums[d]<=12)moves[s][sums[d]].push(s^d)}
const opts=s=>s&448?[2]:[1,2], rolls=[[],Array.from({length:6},(_,i)=>[i+1,1]),Array.from({length:11},(_,i)=>[i+2,6-Math.abs(i-5)])];
const pc=s=>s.toString(2).replaceAll('0','').length;
const get=(p,b)=>{for(let j=p.length-1;j>=0;j--)if(p[j][0]<=b)return p[j][1];return 0n};
let scalar=Array.from({length:N},()=>Array(LIM+1).fill(0n)), fronts=Array(N), stats=[0,0,0,0,0,0];
scalar[0].fill(denom);fronts[0]=[[0,denom]];
const by=(s,d,b,F,k)=>{let a=0n;for(let z of moves[s][d]){stats[k]++;let q=F(z,b);if(q>a)a=q;}return a};
const qval=(s,d,b,F,k)=>{let a=0n;for(let [r,w] of rolls[d])a+=BigInt(w)*by(s,r,b-d,F,k);let z=6n**BigInt(d);if(a%z)throw Error('not integral');return a/z;};
for(let s=1;s<N;s++){
 let h=2*pc(s), Q=opts(s);
 for(let b=0;b<=h;b++){stats[0]++;for(let d of Q)if(b>=d){stats[1]++;let v=qval(s,d,b,(z,j)=>scalar[z][j],4);if(v>scalar[s][b])scalar[s][b]=v;}}
 for(let b=h+1;b<=LIM;b++)scalar[s][b]=scalar[s][h];
 let best=new Map([[0,0n]]);
 for(let d of Q){
  let E=new Set([d]);for(let [r] of rolls[d])for(let z of moves[s][r])for(let [j] of fronts[z])E.add(j+d);
  let A=[]; for(let b of [...E].sort((a,b)=>a-b)){stats[3]++;let v=qval(s,d,b,(z,j)=>get(fronts[z],j),5);if(!A.length||A.at(-1)[1]!==v)A.push([b,v]);}
  let U=new Set([...best.keys(),...A.map(x=>x[0])]), old=[...best];best=new Map();
  for(let b of [...U].sort((a,b)=>a-b)){let p=get(A,b),q=get(old,b),v=p>q?p:q;if(!best.size||[...best.values()].at(-1)!==v)best.set(b,v);}
 }
 fronts[s]=[...best];stats[2]+=fronts[s].length;
 for(let b=0;b<=LIM;b++)if(scalar[s][b]!==get(fronts[s],b))throw Error('baseline mismatch');
}
const root=fronts[511], hull=[];
for(let i=0;i<root.length;i++){
 let [b,v]=root[i];while(hull.length>=2){let [b1,v1]=hull.at(-2),[b2,v2]=hull.at(-1);if((v2-v1)*BigInt(b-b2)>(v-v2)*BigInt(b2-b1))break;hull.pop()} hull.push([b,v]);}
function gcd(a,b){return b===0n?a:gcd(b,a%b)}
const frac=n=>{let g=gcd(n,denom);return [String(n/g),String(denom/g)]};
text({stats,root:root.map(([b,v])=>[b,frac(v)]),hull:hull.map(([b])=>b)});const memo=new Map(), run=[0,0,0];
function V(s,b) {
 if(s===0)return denom; b=Math.min(b,2*pc(s));
 const key=32*s+b; if(memo.has(key))return memo.get(key);
 run[0]++;let best=0n;
 for(let d of opts(s))if(b>=d){
  run[1]++;let numerator=0n;
  for(let [r,k] of rolls[d]){
   let w=0n;for(let z of moves[s][r]){run[2]++;let x=V(z,b-d);if(x>w)w=x;}
   numerator+=BigInt(k)*w;
  }
  const base=6n**BigInt(d);if(numerator%base)throw Error("scale");
  const v=numerator/base; if(v>best)best=v;
 }
 memo.set(key,best);return best;
}
for(let b=0;b<=LIM;b++)if(V(511,b)!==scalar[511][b])throw Error("memo baseline");
text({rootOnDemand:run});memo.clear();run.fill(0);V(511,13);text({budget13:run});
if(stats.join()!= '5119,4481,3135,3308,72904,53365'||hull.map(([b])=>b).join()!=='0,14,15,16,17'||run.join()!=='1396,1566,16740')throw Error('results');
for(const [b,v] of root)if(b>=8&&b<14&&!(14n*v<BigInt(b)*root.find(x=>x[0]===14)[1]))throw Error('unsupported point must lie strictly below chord');