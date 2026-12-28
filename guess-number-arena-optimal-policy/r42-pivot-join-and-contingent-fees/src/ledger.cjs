const E=require('../inputs/native.cjs'),f=require('fs'), A=require('assert/strict'), get=p=>JSON.parse(f.readFileSync(p)),read=p=>f.readFileSync('work/'+p,'utf8').trim().split('\n'), {C,b,M,pol}=get('work/s21.json');
let prev=get('inputs/ledger.json'), gl=prev.global, schedule={}, roots={};
for(let s of read('sched.out')){let [tag,w,m,a,n,fr,pa]=s.split(' ');if(tag==='costbranch')schedule[[w,a]]=[+fr,+pa];else if(tag==='schedule')roots[w]=[+a,+n,+fr];}
let records=[];for(let q of ['0156743','8075643']){
 let gmap=E.parts(C,139,q), plans={fresh:[],paid:[],adaptive:[]},tot=[0,0,0],group=[];
 for(let [r,g]of gmap){let cs=read(q+'-'+g[0]+'.row'),values=[],pp=[];
  for(let [i,kind] of ['fresh','paid'].entries()){let re=/^(\S+) (\d+) (fresh|paid) (\d+) (.+)$/.exec(cs[i]);A(re);let [_,t,n,tag,v,s]=re;A.equal(t,g[0]);A.equal(+n,g.length);A.equal(tag,kind);let p=JSON.parse(s);if(p)A.equal(p[1].length<=4,kind==='fresh');A.equal(E.score(g,5,992,p),+v);A.equal(E.signed(g,5,992,p)[0],+v);A(+v<=schedule[[q,g[0]]][i]);if(q==='8075643')A.equal(+v,schedule[[q,g[0]]][i]);values.push(+v);pp.push(p);tot[i]+=+v;if(p)plans[kind].push([t,p]);}
  let k=+(values[1]>values[0]);if(pp[k])plans.adaptive.push([g[0],pp[k]]);tot[2]+=values[k];group.push({t:g[0],reply:E.literal(139,q,g[0]),n:g.length,fresh:values[0],paid:values[1]});
 }
 const signed=Object.values(plans).map(v=>E.signed(C,6,864,[139,q,v]));A.deepEqual(tot,signed.map(a=>a[0]));A.equal(tot[2],roots[q][2]);records.push({q,branches:group,actual:tot,upper:roots[q],signed});
}
A.deepEqual(records[0].actual,[214,205,220]);A.deepEqual(records[1].actual,[219,199,221]);let pp=records[1].branches;let dp=new Map([[0,0]]);for(let g of pp){let m=new Map();for(let [x,v]of dp)for(let [c,y]of [[0,g.fresh],[g.n,g.paid]])m.set(x+c,Math.max(m.get(x+c)??-1e9,v+y));dp=m;}let exact=[...dp].sort((a,b)=>a[0]-b[0]);let optimum=exact.filter(([m,v])=>v===221).map(([m])=>m);A.deepEqual(optimum,[16,28]);let t=pp.find(x=>x.n===12).t;let pp12=E.parts(C,139,'8075643').get(E.obs(139,'8075643',t));let inst=pol[2].find(([x])=>E.obs(139,'8075643',x)===E.obs(139,'8075643',t))[1];A.equal(E.signed(pp12,5,992,inst)[0],36);A(/[12]/.test(inst[1]));let stub=read('8075643-'+t+'.row');let fixed=JSON.parse(stub[0].slice(stub[0].indexOf(' [')+1)),p12=JSON.parse(stub[1].slice(stub[1].indexOf(' [')+1));A(!/[12]/.test(fixed[1]));A(/[12]/.test(p12[1]));
console.log(JSON.stringify({priorSigned:prev.after,canonical:gl,fixed4:prev.fixed4,installedDelta:0,roots:records,fixedHeadExactPaidMass:exact,optimalMasses:optimum,forcedPairs:[[16,56],[16,68],[28,68]]}));
