const fs=require('fs'),A=require('../r10/author-index.json'),D=require('./results.json'),P=require('../r11/results.json');
const read=(d,g,base)=>new Map(d.parts[g].flatMap(([n])=>fs.readFileSync(base+n,'utf8').trim().split('\n').map(JSON.parse)));
const H=read(P,'hall','../r11/'),M=read(D,'moments','./'),C=read(D,'cover','./');
for(let [j,v]of M){let [str,m]=A.J[j],T=str.split(','),h=H.get(j)[1],x=C.get(j);
console.log([j,m,T.length,...T,h.K[2],...h.cuts,...v.r.slice(1),...v.g,x.cp,x.hi,x.stats[0],...v.proof.flatMap(z=>[z[0],z[1],z[2],...z[3].slice(1),...z[4]])].join(' '))}
