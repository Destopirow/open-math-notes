'use strict';
{

const F=[1,1,2,6,24,120,720,5040,40320,362880], out={};
function* comps(n,k,p=[]){if(k===1){yield [...p,n];return;}for(let v=0;v<=n;v++)yield* comps(n-v,k-1,[...p,v])}
const words=[];for(let w=1;w<=9;w++)for(let q of comps(w,10))words.push([w,q]);
const free=[0,6,7,8,9], single=[0,2,3,4,5,6,7,8,9], kept=[];
for(let mask=0;mask<1024;mask++){let ds=[];for(let j=0;j<10;j++)if(mask>>j&1)ds.push(j);let k=ds.length;if(k<2||k>5||mask>>k&1)continue;kept.push([ds,F[k]*F[9-k]/1440]);}
function sum(a,b){let j=0;for(let i=0;i<b.length;i++)j+=a[b[i]];return j}
let rows=[],widths={};
for(let [w,q] of words){if(free.some((d,i)=>i&&q[d]<q[free[i-1]]))continue;
let G=Array.from({length:10},()=>[]);G[0].push(-1);for(let d of single)G[q[d]].push(d);
if(G.some(a=>a.length>4))continue;
widths[w]=(widths[w]||0)+1;
let bins=Array.from({length:10},()=>[]);for(let [ds,wt] of kept)bins[sum(q,ds)].push([ds,wt]);let vals=[],mandatory=0,y=0;
for(let r=0;r<10;r++){let g=G[r];if(!g.length)continue;
let best=1e9;for(let [b,x] of words){if(b===w)continue;let marks=0,repeat=0;for(let v of g){let b=1<<(v<0?0:x[v]);if(marks&b){repeat=1;break;}marks|=b;}if(repeat)continue;
let mass=0;for(let [ds,wt] of bins[r]){if(marks>>sum(x,ds)&1)mass+=wt;if(mass>=best)break;}if(mass<best)best=mass;if(!best)break;
}
vals.push([r,g,best*1440]);y+=best*1440;if(g.length>=3)mandatory+=best*1440;
}
rows.push({w,q,vals,mandatory,y});}
const exceptions=rows.filter(x=>x.mandatory<110880).sort((a,b)=>a.mandatory-b.mandatory||a.y-b.y);
for(let x of exceptions){let [,g,v]=x.vals[2];if(x.w!==9||x.vals.length!==3||x.vals[2][0]!==2||g.length!==2||g.includes(2)||[0,1,3,4,5,6,7,8,9].filter(y=>x.q[y]===0).length<2)throw Error('geometry');x.GL=20160;x.total=x.mandatory+Math.min(v,x.GL);}
const stats=Array.from({length:10},()=>[0,0,0]);const a='015678899', second=['233444','44566777','34889999'], maps=[['','2','3','4'],['0','5','6','7'],{2:'8',4:'9'}];
function reply(word,mask){let z=0;for(let i=0;i<word.length;i++)z+=(mask>>word[i])&1;return z;}
function literal(k,mask,seq){if(seq.length<k){for(let i=0;i<10;i++)if(!(mask>>i&1)&&i!==k)literal(k,mask|1<<i,seq+i);return;}
let r=reply(a,mask), b=second[r], g=b&&maps[r][reply(b,mask)];stats[k][g===undefined?2:g===seq?0:1]++;
}
for(let k=0;k<=9;k++)literal(k,0,'');
let weights=[0,0,0],n=0;for(let k=0;k<10;k++)for(let j=0;j<3;j++){n+=stats[k][j];weights[j]+=stats[k][j]*F[9-k];}
Object.assign(out,{widths,n,weights,raw:8*weights[0]-weights[1],stats,exceptions,profiles:rows.map(x=>[x.w,x.q,x.mandatory,x.y])});

console.log(JSON.stringify(out));
}
{

const W='015678899',Z=['233444','44566777','34889999'],out=[['','2','3','4'],['0','5','6','7'],{2:'8',4:'9'}], F=[1,1,2,6,24,120,720,5040,40320,362880];
let all=0,total=0,zeros=0,queries=0;
function play(t,k){
  let b=10, paid=0;
  function fee(w){let bit=1<<w;b=Math.max(0,b-1-Number(!!(paid&bit)));paid|=bit;queries++;}
  function Y(w){fee(w.length);let q=0;for(let i=0;i<w.length;i++)q+=Number(t.includes(w[i]));return q;}
  function pairL(x,y){fee(2);let i=t.indexOf(x),j=t.indexOf(y);return i<0||j<0?Number(i>=0||j>=0):(i<j?2:1);}
  let r=Y(W), a;
  if(Z[r])a=out[r][Y(Z[r])];
  if(a===undefined){
     while(b)Y(W);
     let support=[],rank=[];for(let z=0;z<10;z++){let d=String(z);if(Y(d)){support.push(d);rank.push(0);}}
     for(let i=0;i<support.length;i++)for(let j=i+1;j<support.length;j++){let v=pairL(support[i],support[j]);if(v===2)rank[j]++;else if(v===1)rank[i]++;else throw Error('actual L value');}
     let rr=[];for(let i=0;i<support.length;i++)rr[rank[i]]=support[i];a=rr.join('');if(a!==t||b!==0)throw Error('zero decoder');zeros++;
  }
  total+=(a===t?b:-1)*F[9-k];all++;
}
function go(k,m,t){if(t.length===k)return play(t,k);for(let z=0;z<10;z++)if(!(m>>z&1))go(k,m|1<<z,t+z);}
for(let k=0;k<10;k++)go(k,1<<k,'');
const full={all,total,zeros,queries};

console.log(JSON.stringify(full));
}