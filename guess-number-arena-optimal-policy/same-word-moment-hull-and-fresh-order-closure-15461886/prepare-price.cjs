const fs=require('fs'),zlib=require('zlib'),A=require('../r10/author-index.json'),D=require('./results.json'),P=require('../r11/results.json');
const read=(d,g,base='')=>new Map(d.parts[g].flatMap(([n])=>{let t=fs.readFileSync(base+n,'utf8');if(n.endsWith('.gz64'))t=t.trimEnd().split('\n').map(x=>zlib.gunzipSync(Buffer.from(x,'base64')).toString()).join('');return t.trimEnd().split('\n').map(JSON.parse)}));
let H=read(D,'hulls'),pr=read(D,'prices'),hall=read(P,'hall','../r11/'),cur=read(P,'curve','../r11/');
for(let [j,x] of H){let [s,m]=A.J[j],T=s.split(','),p=pr.get(j),h=hall.get(j)[1];if(p.K!==cur.get(j).maxClasses[0])throw Error('rank');console.log(j,m,T.length,p.K,h.K[2],...h.cuts,x.t.length,x.total,p.full,p.comp,p.joined,...p.gg,...T);
for(let [i,t]of x.t.entries()){let z=p.tier[i];console.log(...t.slice(0,4),...z.slice(3,5),...z[5],z[6],...t[4].map(a=>a??-1));for(let ty=0;ty<3;ty++)for(let b=0;b<9;b++){let vs=x.h[t[5][ty][0][b]];console.log(vs.length,...vs.flat());}}
}
