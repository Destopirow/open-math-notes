const {signed,route,obs}=require('../inputs/native.cjs'),fs=require('fs'),d=process.argv[2],p=process.argv[3],r=JSON.parse(fs.readFileSync(d+'/signed.json'));let Y=[];
function all(s,n,m){if(s.length===n){if(obs(137,'000344568',s)===9)Y.push(s);return;}for(let i=0;i<10;i++)if(!(m>>i&1))all(s+i,n,m|1<<i);}
for(let n=0;n<=9;n++)all('',n,1<<n);
let pack=[];for(let [side,q] of [['A','80655437'],['B','80655431']]){let C=Y.filter(t=>obs(132,q,t)===12);let P=JSON.parse(fs.readFileSync(d+'/'+side+'.best.json'));
 pack.push({id:side,b:8,M:768,C,transcript:[['Y','000344568',0,[9]],['G',q,4,[1,2]]]});
 let a=signed(C,8,768,P);if(JSON.stringify(a)!==JSON.stringify(r[side].actual_C12))throw Error('signed');let base=JSON.parse(fs.readFileSync(p+'/'+(side==='A'?'ideal.plan.json':'B.json'))),s=signed(C,8,768,base);if(s[0]!==({A:21989,B:21926})[side])throw Error('baseline');console.log(side,'old',s,'new',a);
}for(let z of pack){let world=route([z]);if(world.mass!==3628800||world.worlds!==986410)throw Error('root');}
