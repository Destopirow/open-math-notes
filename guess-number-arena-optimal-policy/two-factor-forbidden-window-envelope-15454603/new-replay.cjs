'use strict'
const fs=require('fs'),A=JSON.parse(fs.readFileSync('open-large.json')),C=JSON.parse(fs.readFileSync('candidate.json'));
function ok(b,m){if(!b)throw Error(m)}
const wt=s=>[362880,40320,5040,720,120,24,6,2,1,1][s.length],ds='0123456789',key=(s,i)=>JSON.stringify([s,s==='raw'?i:i.slice(0,2)]);
const bank=new Map;for(let e of A){let k=key(e.sec,e.id);if(!bank.has(k))bank.set(k,[]);bank.get(k).push(e)}
const sums=Array(16).fill(0),sectors={},used=new Set,groups=[];
function obs(x,q){let out=[];for(let l=q.length;l>=2;l--){let count=0;for(let j=0;j+l<=q.length;j++){let sub=q.slice(j,j+l);for(let i=0;i+l<=x.length;i++)if(x.slice(i,i+l)===sub)count++}out.push(count)}return out.join(',')}
function debit(b,M,q){return [Math.max(0,b-1-Number(!!(M&(1<<q.length)))),M|1<<q.length]}
function settle(G,b,M){let W=G.reduce((a,x)=>a+wt(x),0),t=G.reduce((a,x)=>wt(x)>wt(a)?x:a),v=(b+1)*wt(t)-W;
 if(v>0)return [v,1,G.length-1,0];
 for(let x of G){let balance=b,mask=M,known=[];for(let d of ds){[balance,mask]=debit(balance,mask,d);if(x.includes(d))known.push(d)}
 let score=Object.fromEntries(known.map(x=>[x,0]));for(let i=0;i<known.length;i++)for(let j=i+1;j<known.length;j++){let a=known[i],b=known[j];[balance,mask]=debit(balance,mask,a+b);score[x.indexOf(a)<x.indexOf(b)?b:a]++}
 ok(balance===0&&known.sort((a,b)=>score[a]-score[b]).join('')===x,'physical safe zero')}
 return [0,0,0,G.length]}
for(let row of C.rows){let [idx,sec,id,n,m,old,W,val,action,upper,ru]=row;
 let es=(bank.get(key(sec,id))??[]).filter(e=>!used.has(e)&&e.C.length===n&&e.current===old&&e.mass===W&&(sec==='raw'||id.length<3||e.C.includes(id[2])));
 if(es.length!==m){throw Error(JSON.stringify({idx,sec,id,n,m,got:es.length,possible:(bank.get(key(sec,id))??[]).map(e=>[e.id,e.C.length,e.current,e.mass])}))}
 let can=es[0].C.slice().sort(),stats=[0,0,0,0];for(let e of es){used.add(e);ok(JSON.stringify(e.C.slice().sort())===JSON.stringify(can),'role posterior differs');
 ok(e.b===3&&e.M===1016,'entry purse width');
 if(action){let [q,c]=action;ok(/^\d{9}$/.test(q)&&c>=1&&c<9&&[q.slice(0,c),q.slice(c)].every(s=>s.length===1||can.some(t=>t.includes(s))),'literal two-factor');
 let physical=[...q].map(d=>e.role[+d]).join(''),[b,M]=debit(e.b,e.M,physical);ok(b===1,'price');let H=new Map;for(let x of e.phys){let k=obs(x,physical);if(!H.has(k))H.set(k,[]);H.get(k).push(x)}
 let z=[0,0,0,0];for(let G of H.values()){let t=settle(G,b,M);for(let k=0;k<4;k++)z[k]+=t[k]}
 ok(z[0]===val&&val>old&&z[1]+z[2]+z[3]===n,'literal score mismatch '+JSON.stringify({idx,sec,id,q,physical,z,val,old}));for(let k=0;k<4;k++)stats[k]+=z[k]
 }else ok(old===val,'unchanged value');
 }
 sums[0]++;sums[1]+=m;sums[2]+=n*m;sums[3]+=old*m;sums[4]+=val*m;sums[5]+=W*m;sums[6]+=upper*m;sums[7]+=(val===upper)*m;
 if(action){let s=sectors[sec]??=[0,0,0,0,0];for(let [k,v]of [1,m,m*n,m*old,m*val].entries())s[k]+=v;for(let [k,v]of [1,m,m*n,m*old,m*val,...stats.slice(1)].entries())sums[8+k]+=v}
 groups.push({idx,sec,id,n,m,old,W,val,upper,ru,C:can,action,stats})
}
ok(used.size===A.length&&used.size===4743,'actual membership');
ok(JSON.stringify(sums)===JSON.stringify(C.sums),'sums');
for(let k of Object.keys(C.sectors))ok(JSON.stringify(sectors[k])===JSON.stringify(C.sectors[k]),'sector');
fs.writeFileSync('groups.json',JSON.stringify(groups));console.log(JSON.stringify({sums,sectors,lower:15444478+sums[4]-sums[3],perfect:groups.filter(r=>r.val===r.W).reduce((s,r)=>s+r.m,0),upperFieldsNotVerified:true},null,2));
