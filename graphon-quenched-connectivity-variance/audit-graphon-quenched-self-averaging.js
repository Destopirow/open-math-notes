'use strict';
// Exact finite replay of the shared-host and mixed replica coupling, not of the asymptotics.
const n=4,V=(1<<n)-1,types=[[1,3],[3,2]],D=4n,p=1n,B=3n;
// W numerators/types over D, priority threshold p/B, synthetic flags A_i/7.
const M=7n, A=[4n,1n], edges=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
const E=edges.length,all=(1<<E)-1;
const assert=(x,label)=>{if(!x)throw Error(label);};
const eq=(x,y,label)=>assert(x===y,label+': '+x+' vs '+y);
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const sub=(x,y)=>(x&y)===x;
const iso=Array.from({length:all+1},(_,h)=>edges.reduce((v,[i,j],e)=>h>>e&1?v&~((1<<i)|(1<<j)):v,V));
const epow=(b,e)=>b**BigInt(e);
const noIsoNum=(h,L)=>{let z=0n;for(let a=h;;a=(a-1)&h){if(iso[a]===0)z+=epow(p,pc(a))*epow(B-p,L-pc(a));if(!a)break;}return z;};
function connects(h) {
  let f=1,last=0;
  while(f!==last){last=f;edges.forEach(([i,j],e)=>{const ij=(1<<i)|(1<<j);if((h>>e&1)&&(f&ij))f|=ij;});}
  return f===V;
}
let allStates=0, comparisons=0, distinctShared=0, sharedNumerator=0n,mixedNumerator=0n,synthNumerator=0n;
for(let seed=0;seed<=V;seed++) {
  const x=Array.from({length:n},(_,i)=>seed>>i&1);
  const W=edges.map(([i,j])=>BigInt(types[x[i]][x[j]]));
  const pairDen=D*B*B, mixedDen=D*B;
  const mark=W.map(w=>[D*B*B-w*(2n*p*B-p*p),w*p*(B-p),w*p*(B-p),w*p*p]);
  const rr=Array.from({length:V+1},()=>Array(V+1).fill(0n));
  const rs=Array.from({length:V+1},()=>Array(V+1).fill(0n));
  const ss=Array.from({length:V+1},()=>Array(V+1).fill(0n));
  for(let s=0;s<4**E;s++) {
    let z=1n,a=0,b=0;allStates++;
    edges.forEach((_,i)=>{const k=(s>>(2*i))&3;z*=mark[i][k];if(k&1)a|=1<<i;if(k&2)b|=1<<i;});
    rr[iso[a]][iso[b]]+=z;
  }
  const synth=Array.from({length:V+1},(_,s)=>x.reduce((z,t,i)=>z*(s>>i&1?A[t]:M-A[t]),1n));
  for(let a=0;a<=all;a++) {
    let z=1n;edges.forEach((_,i)=>z*=a>>i&1?W[i]*p:mixedDen-W[i]*p);
    for(let t=0;t<=V;t++){rs[iso[a]][t]+=z*synth[t];allStates++;}
  }
  for(let u=0;u<=V;u++)for(let v=0;v<=V;v++){ss[u][v]=synth[u]*synth[v];allStates++;}
  const games=[rr,rs,ss];
  for(let r=0;r<=V;r++)for(let s=0;s<=V;s++) {
    let a=1n,b=1n,c=1n;
    edges.forEach(([i,j],e)=>{
      const v=(1<<i)|(1<<j), inR=!!(v&r), inS=!!(v&s);
      const clocks=Number(inR)+Number(inS);
      a*=pairDen-W[e]*(B*B-epow(B-p,clocks)*epow(B,2-clocks));
      b*=inR?mixedDen-W[e]*p:mixedDen;
    });
    x.forEach((t,i)=>{const inR=r>>i&1,inS=s>>i&1;b*=inS?A[t]:M;c*=(inR?A[t]:M)*(inS?A[t]:M);});
    [a,b,c].forEach((expected,k)=>{
      let brute=0n;
      for(let u=0;u<=V;u++)for(let v=0;v<=V;v++)if(sub(r,u)&&sub(s,v))brute+=games[k][u][v];
      eq(brute,expected,'direct replica incidence vs exhaustive atom distribution');comparisons++;
    });
  }
  // Disintegrate the same experiment by the actual host. Independent clocks given host,
  // and independent synthetic flags given types, give the three conditional moments.
  let cond1=0n,cond2=0n;
  for(let h=0;h<=all;h++) {
    const host=edges.reduce((v,_,e)=>v*(h>>e&1?W[e]:D-W[e]),1n);
    const num=noIsoNum(h,pc(h))*epow(B,E-pc(h)); // common denominator B^E
    cond1+=host*num;
    cond2+=host*num*num;
  }
  eq(rr[0][0],cond2,'both isolate void = E[Q_H^2|X]');
  eq(rs[0][0],cond1*synth[0],'mixed isolate void = E[Q_H P_X|X]');
  eq(ss[0][0],synth[0]*synth[0],'synthetic pair isolate void');
  assert(cond2*epow(D,E)>cond1**2n,'resampling host incorrectly removes a positive conditional variance');
  distinctShared++;sharedNumerator+=rr[0][0];mixedNumerator+=rs[0][0];synthNumerator+=ss[0][0];
}
function* perms(L) {
  if(!L.length){yield [];return;}
  for(let i=0;i<L.length;i++)for(const it of perms([...L.slice(0,i),...L.slice(i+1)]))yield [L[i],...it];
}
let permutations=0, brackets=0,deterministicBad=0;
for(let h=0;h<=all;h++) {
  const L=edges.map((_,i)=>i).filter(i=>h>>i&1), l=L.length,m=3;
  const at=Array(l+1).fill(0), total=Array(l+1).fill(0);
  for(const order of perms(L)) {
    permutations++;const masks=[0];for(const e of order)masks.push(masks.at(-1)|(1<<e));
    masks.forEach((b,k)=>{if(iso[b]===0)at[k]++;total[k]++;if(iso[b]===0&&!connects(b))deterministicBad++;});
    for(let a=0;a<=l;a++)for(let b=a;b<=l;b++)for(let c=b;c<=l;c++) {
      const bad=Number(a>m||c<m);
      for(const property of [m=>iso[m]===0,connects]) {
        const x=Number(property(masks[Math.min(l,m)])), y=Number(property(masks[b]));
        assert(Math.abs(x-y)<=bad+Number(property(masks[c]))-Number(property(masks[a])),'monotone rank/clock bracket');
      }
      brackets++;
    }
  }
  for(let k=0;k<=l;k++) {
    let good=0,choices=0;
    for(let a=h;;a=(a-1)&h) {
      if(pc(a)===k){choices++;if(iso[a]===0)good++;}
      if(!a)break;
    }
    assert(at[k]*choices===total[k]*good,'uniform prefix = uniform k-subset of the fixed host');
  }
}
assert(deterministicBad>0,'do not replace no isolates by connected at finite n');
const result={allStates,comparisons,distinctShared,permutations,brackets,deterministicBad,sharedNumerator:String(sharedNumerator),mixedNumerator:String(mixedNumerator),synthNumerator:String(synthNumerator)};
if(typeof text==="function")text(result);else console.log(JSON.stringify(result));
