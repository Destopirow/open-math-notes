'use strict';
const fs=require('fs'),J=require('./results.json'),assert=(x,m)=>{if(!x)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},par=x=>pc(x)&1;
let labels=[0,2,3,4,5];for(let z of labels.slice(1)){let pairs=[];for(let a of labels)for(let b of labels)if(a<b&&(a^b)===z)pairs.push([a,b]);assert(eq(pairs,[[0,z]]),'not actual star')}
function gate(a,b,c,d){let e=(a*c+b*d+2*(a*d+b*c)-128)/3;if(e<0||e%1)return -1;let A=Math.max(a%2?c:0,c%2?a:0),B=Math.max(b%2?d:0,d%2?b:0);
 let dp=Array.from({length:e+1},()=>new Set());dp[0].add(0);let opts=[];
 for(let x=0;x<=a;x++)for(let u=0;u<=a-x;u++)for(let y=0;y<=b;y++)for(let v=0;v<=b-y;v++){if(x+v>c||y+u>d)continue;let k=(x+y+2*(u+v)-2)/3;if(k>0&&k<=e&&k%1===0)opts.push([k,u*v+(k%2)*x,u*v+(k%2)*y])}
 for(let f=0;f<e;f++)for(let pair of dp[f])for(let [k,p,q] of opts)if(f+k<=e)dp[f+k].add(Math.min(A,Math.floor(pair/(B+1))+p)*(B+1)+Math.min(B,pair%(B+1)+q));
 return dp[e].has(A*(B+1)+B)?e:-1;
}
let star=[],orient=new Set;
for(let {p,profiles} of J.bank)for(let {T}of profiles)for(let idx=0;idx<2;idx++){if(idx===1&&T[0][0]===T[1][0])continue;let c=T[idx][0],d=14-c,o=T[1-idx][0];for(let x=0;x<=6;x++)for(let y=0;y<=7;y++){if(p-x<0||p-x>7||o-y<0||o-y>7||y>o-y)continue;let rows=[[x,6-x],[p-x,7-p+x],[y,7-y],[o-y,7-o+y]],es=rows.map(([a,b])=>gate(a,b,c,d));if(es.every(e=>e>=0)){star.push({p,arr:T.map(t=>t[0]),s:c,o,rows,es});let k=x===2?[c,d]:x===4?[d,c]:null;assert(k,'bad 6 cell');orient.add(k.concat(es[0]).join(','))}}}
assert(eq(star,J.stars),'star rows');assert(eq([...orient].sort(),['11,3,2','8,6,0']),'profiles');
// All possible even relation spaces of six affinely augmented points (with no weight 2).
let R=[[]],W=Array.from({length:63},(_,j)=>j+1).filter(j=>pc(j)>=4&&pc(j)%2===0);
for(let a of W)R.push([a]);
let set=new Set;for(let a of W)for(let b of W)if(a<b&&W.includes(a^b)){let s=[a,b,a^b].sort((a,b)=>a-b).join(',');if(!set.has(s)){set.add(s);R.push(s.split(',').map(Number))}}
let classCount={},rowsCount={},total=0,tiles=[];
for(let rel of R){let r=5-Math.log2(rel.length+1),span=[0,...rel],rep=v=>Math.min(...span.map(x=>v^x)),M=new Map([[0,0]]),B=[0];
 for(let k=1;k<6;k++){let q=rep(1^(1<<k));if(M.has(q))continue;let n=B.length;for(let z=0;z<n;z++){let v=rep(B[z]^q);B.push(v);M.set(v,z+n)}}
 assert(B.length===1<<r,'rank');let site=Array.from({length:6},(_,k)=>M.get(rep(1^(1<<k))));assert(new Set(site).size===6,'distinct');
 let n=1<<r,Z=[];for(let k=1;k<n;k++){let sum=site.reduce((a,x,j)=>a+(j<2?1:-1)*(par(k&x)?-1:1),0);if(sum%3===0)Z.push(k)}
 let hist={},num=3**Z.length,T=new Int8Array(n),ch=Z.map(k=>Int8Array.from({length:n},(_,x)=>par(k&x)?2:1));
 for(let code=0;code<num;code++){T.fill(2);let z=code;for(let j=0;j<Z.length;j++){let a=z%3;z=Math.floor(z/3);if(a)for(let x=0;x<n;x++)T[x]=(T[x]+a*ch[j][x])%3}let c=0,d=0;for(let t of T){c+=t===1;d+=t===2}let e=(10*c+8*d-2*n)/3;if(e<0||e>2||e%1||c>11||d>6)continue;let good=true;for(let x=0;x<n;x++){let v=site.reduce((a,k,j)=>{let y=T[x^k];return a+(y===0?0:j<2?y:3-y)},0);if(v<2||v%3!==2){good=false;break}}if(good){let k=[c,d,e].join(',');hist[k]=(hist[k]||0)+1;assert(c===0,'unexpected positive tile')}}
 let key=[r,Z.length,JSON.stringify(hist)].join('/');classCount[key]=(classCount[key]||0)+1;total+=num;tiles.push({r,rel,site,z:Z.length,num,hist});
}
assert(R.length===32,'relations '+R.length);
let shapeKeys=J.template.map(o=>[o.r,o.Z.length,JSON.stringify(Object.fromEntries(o.rows.map(x=>[x.dims.join(','),x.count])))].join('/')).sort();
assert(eq([...new Set(Object.keys(classCount))].sort(),shapeKeys),'shape match '+JSON.stringify(classCount));
console.log(JSON.stringify({star:star.length,orientation:[...orient],relationSpaces:R.length,totalInverse:total,classCount,tiles},null,2));
