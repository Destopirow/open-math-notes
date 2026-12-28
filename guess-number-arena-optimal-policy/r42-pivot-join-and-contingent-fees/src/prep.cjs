const E=require('../inputs/native.cjs'), f=require('fs'), A=require('assert/strict'), get=p=>JSON.parse(f.readFileSync('inputs/'+p+'.json')),write=(p,s)=>f.writeFileSync('work/'+p,s);
let names=get('names-1507'), pol=get('installed-1507'),phys=get('physical').find(x=>x.n==1507),b=8,M=768;
let route=E.route([{id:1507,C:names,transcript:phys.prefix,b,M}]);A.deepEqual(E.signed(names,b,M,pol),get('ledger').after[0]);let C=names;
for(let r of [11,21]){let[k,q,cs]=pol;pol=cs.find(([t])=>E.obs(k,q,t)===r)[1];C=E.parts(C,k,q).get(r);b-=1+(M>>q.length&1);M|=1<<q.length;}
A.deepEqual([C.length,b,M],[68,6,864]);A(C.every(x=>E.weight(x)===1));A.deepEqual(E.signed(C,b,M,pol),[221,68,0,0]);let bounds=get('bounds').find(x=>x.y===21);write('rank21.txt',bounds.fresh.map(a=>a.w+' '+a.rank+'\n').join(''));A.equal(bounds.paidUpper,218);
write('s21.in',C.map(t=>t+' 1\n').join(''));write('s21.json',JSON.stringify({C,b,M,pol})+'\n');for(const q of ['0156743','8075643'])for(const [r,g]of E.parts(C,139,q))write(q+'-'+g[0]+'.in',g.map(n=>n+' 1\n').join(''));
console.log(JSON.stringify({route,opening:pol.slice(0,2),base:E.signed(C,b,M,pol),paid:bounds.paidUpper,ranks:bounds.fresh.map(a=>a.rank)}))
