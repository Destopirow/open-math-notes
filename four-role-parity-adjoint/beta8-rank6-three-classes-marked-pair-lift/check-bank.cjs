// Optional cross-check against the audited source register. Usage: node check-bank.cjs /path/to/open-math-notes
'use strict';const fs=require('fs'),path=require('path'),crypto=require('crypto');
const dir=path.join(process.argv[2]||'','four-role-parity-adjoint','beta8-signed-quotient-bank');
function read(p,sha){const b=fs.readFileSync(path.join(dir,p));if(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!==sha)throw Error('wrong blob '+p);return b.toString('utf8')}
const ord=JSON.parse(read('author-ordinary-order.json','79c69dcf01a9e3ec212fe015fe2a6020adeeaa1f')),sh=read('shards/D9-BETA8-ALL-RANK-QUOTIENT-SIGNED-JOIN-6-8-0.txt','1d2838b0ba4852e3f5199fc632d650f41d4d85dd');const src=new Set(),present=registers(),key=r=>[r.v,r.C,r.D,r.p,r.q,r.tau].join('/');let n=0;
for(let i=0;i<sh.length;i+=10){let t=sh.slice(i,i+10),r=ord[parseInt(t.slice(0,3),36)];if(r.r!==6||t[3]!=='8')throw Error('rank');if(r.h!==2)continue;let p=[...t.slice(6,8)].map(x=>parseInt(x,36)-15),q=[...t.slice(8)].map(x=>parseInt(x,36)-15),am=parseInt(t[4],36);if(am>1)throw Error('impulse');const tau=(t[5]==='1'?-1:1)*(am?-1:1);src.add(key({...r,p,q,tau}));n++}
if(n!==140||src.size!==70||present.length!==70||!present.every(r=>src.has(key(r))))throw Error('register mismatch');console.log('140 physical rows, 70 normalized registers, exactly equal');
function registers(){const out=[];for(let v of [0,1])for(let c0=1;c0<15;c0++)for(let d0=1;d0<14;d0++){
const C=[c0,15-c0],D=[d0,14-d0];if(C.some((c,i)=>4*(c+2*D[i])+8*(2*C[i^v]+D[i^v])!==256+12*+(i===0)))continue;
for(let tau of [-1,1])for(let p0=-C[0];p0<=C[0];p0+=2)for(let p1=-C[1];p1<=C[1];p1+=2)for(let q0=-D[0];q0<=D[0];q0+=2)for(let q1=-D[1];q1<=D[1];q1+=2){const p=[p0,p1],q=[q0,q1];if(p.every((x,i)=>2*(x+2*q[i])+8*tau*(2*p[i^v]+q[i^v])===6*+(i===0)))out.push({B:8,C,D,p,q,v,tau})}
}return out}
