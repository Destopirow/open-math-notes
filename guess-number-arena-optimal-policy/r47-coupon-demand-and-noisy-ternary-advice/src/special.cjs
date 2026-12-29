'use strict';const E=require('../inputs/native.cjs'),fs=require('fs');
const T=fs.readFileSync('work/l40.in','utf8').trim().split('\n').map(l=>l.split(' ')[0]);
for(let[r,G]of E.parts(T,138,'87041'))fs.writeFileSync('work/t'+r+'.in',G.map(t=>t+' '+E.weight(t)).join('\n')+'\n');
