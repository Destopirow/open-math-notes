const fs=require('fs'),zlib=require('zlib'),A=require('../r10/author-index.json'),D=require('./results.json'),P=require('../r11/results.json');
const read=(d,g,base='')=>new Map(d.parts[g].flatMap(([n])=>{let t=fs.readFileSync(base+n,'utf8');if(n.endsWith('.gz64'))t=t.trimEnd().split('\n').map(x=>zlib.gunzipSync(Buffer.from(x,'base64')).toString()).join('');return t.trimEnd().split('\n').map(JSON.parse)}));
let H=read(D,'hulls'),pr=read(D,'prices'),ee=read(D,'exception'),X=read(P,'curve','../r11/');
let w=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length];
for(let [j,x] of H){let [str,m]=A.J[j],T=str.split(','),P=pr.get(j),E=ee.get(j);if(P.K!==X.get(j).maxClasses[0]||E.exact!==(m===3))throw Error('rank/arity');
console.log(j,m,T.length,P.K,E.num,E.hi,x.t.length,...T);
let levels=[...new Set(T.map(w))].sort((a,b)=>b-a);levels.push(0);
for(let [i,t] of x.t.entries()){let [W,delta,n]=t;if(W!==levels[i]||delta!==W-levels[i+1]||n!==T.filter(s=>w(s)>=W).length)throw Error('tier');
console.log(W,delta,n);
for(let ty=0;ty<3;ty++)for(let b=0;b<9;b++){let vs=x.h[t[5][ty][0][b]];console.log(ty,b,vs.length,...vs.flat());}}
}
