'use strict';
const fs=require('node:fs'),path=require('node:path');
const separateReplay=(function(){
// Independent full feedback/scoring replay on team-synthesized trees.
return function run(g) {
let W=[],abc='123478',fac=[1];for(let j=1;j<=9;j++)fac.push(fac.at(-1)*j);
function gen(s,len,unused){if(s.length===len){W.push(s);return;}for(let d of unused)gen(s+d,len,unused.replace(d,''));}
for(let k=0;k<=6;k++)gen('',k,abc.replace(String(k),''));
const hist={};for(const t of W)hist[t.length]=(hist[t.length]||0)+1;
const letters=(w,t)=>[...w].reduce((r,d)=>r+Number(t.includes(d)),0);
function R(w,t){let arr=[];for(let l=w.length;l>=2;l--){let n=0;for(let i=0;i+l<=w.length;i++)for(let j=0;j+l<=t.length;j++)if(w.substring(i,i+l)===t.substring(j,j+l)){n++;break;}arr.push(n);}return Number(arr.join(''));}
function subseq(a,b){let j=0;for(let c of b)if(a[j]===c)j++;return j===a.length;}
function L(w,t){let h=0;for(let m=0;m<2**t.length;m++){let z=[...t].filter((_,i)=>m>>i&1).join('');if(z.length>h&&subseq(z,w))h=z.length;}return h;}
function replay(T){
 let raw=0,ranks=Array.from({length:7},()=>[0,0,0]),leaf=new Map;
 for(let t of W){let b=10,used=new Set();
   function ask(m,w,c=0){
    if(!/^[0-9]{1,9}$/.test(w))throw Error('word');
    let a=w.length;b=Math.max(0,b-(used.has(a)?2:1));used.add(a);
    if(m==='Y')return letters(w,t);
    if(m==='R')return R(w,t);
    if(m==='L')return L(w,t);
    if(m==='G')return [...w].reduce((n,x,i)=>n+(x===t[i]?(i<c?10:1):0),0);
    throw Error('mode');
   }
   function fresh(a){for(let j=a;j<=9;j++)if(!used.has(j))return j;return a;}
   function padded(m,w,c){return ask(m,w+'0'.repeat(fresh(w.length)-w.length),c);}
   function before(a,c,pay=true){return (pay?padded('L',a+c):ask('L',a+c))===2;}
   function decoder(s){
    if(s.length<=1)return s;
    if(s.length===2)return padded('G',s[0],1)===10?s:s[1]+s[0];
    if(s.length===3){
     const [a,c,d]=s;const r=padded('R',a+c+a+c+d+a);
     if(r===1)return padded('G',c,1)===10?c+a+d:d+c+a;
     return {13:a+c+d,0:a+d+c,12:c+d+a,3:d+a+c}[r];
    }
    if(s.length!==4)throw Error('unsupported decoder');
    const [a,c,d,e]=s;let one=before(a,c)?[a,c]:[c,a],two=before(d,e)?[d,e]:[e,d],z='';
    while(one.length&&two.length)z+=before(one[0],two[0])?one.shift():two.shift();
    return z+one.concat(two).join('');
   }
   if(ask('Y','000569')!==0||b!==9)throw Error('true root');
   let tree=T;while(tree[0]==='Y'){let v=ask('Y',tree[1]);tree=tree[2][v];if(!tree)throw Error('missing true label');}
   let q;if(tree[0]==='T')q=tree[1];else if(tree[0]==='O')q=decoder(tree[1]);else if(tree[0]==='Z'){
      while(b>0)ask('Y','0');let v=[];for(let c of '0123456789')if(ask('Y',c)){let i=0;while(i<v.length&&!before(c,v[i],false))i++;v.splice(i,0,c);}q=v.join('');
      if(q!==t||b!==0)throw Error('false zero decoder');
   }else throw Error('nonterminal');
   if(typeof q!=='string'||new Set(q).size!==q.length||q.includes(String(q.length)))throw Error('invalid submission');
   let u=(q===t?b:-1)*fac[9-t.length];raw+=u;ranks[t.length][0]++;ranks[t.length][1]+=u;ranks[t.length][2]+=Number(q!==t);leaf.set(t,u);
 }return {raw,ranks,leaf};
}
let order=g.order.map(y=>({force:replay(y.F),opt:replay(y.T)}));
const A='222233478',B='1778888',comp=[];
for(const t of W){let a=letters(A,t),b=letters(B,t),x=g.order[0].F[2][a][2][b],y=g.order[1].F[2][b][2][a];if(JSON.stringify(x)!==JSON.stringify(y))throw Error('kernel differs');if(order[0].force.leaf.get(t)!==order[1].force.leaf.get(t))throw Error('forced scores differ');}
let z=[replay(g.base),replay(g.repair),order[0].force,order[0].opt,order[1].force,order[1].opt];
const expected=[5024640,5228160,4834560,5228160,4834560,4834560];
if(z.some((a,i)=>a.raw!==expected[i]))throw Error('independent mismatch');
for(let q of z)delete q.leaf;
let r4=W.filter(t=>letters(A,t)===4),m4=r4.reduce((a,t)=>a+fac[9-t.length],0),r0=W.filter(t=>letters(A,t)===0);return {z,hist,total:W.reduce((n,t)=>n+fac[9-t.length],0),r4:[r4.length,m4,9*40320-m4],r0};
}
})();
const proof=fs.readFileSync(path.join(__dirname,"Y6-ZERO-RELAXATION-REPAIR-AND-STOP-NONCOMMUTATOR.js"),'utf8');
const i=proof.indexOf('function replay(T)');
if(i<0) throw Error('expected team tree builder');
const trees=new Function(proof.slice(0,i)+'\nreturn {base:g.controls[0][1].T,repair:g.R[0].T,order:g.ex};')();
console.log(JSON.stringify(separateReplay(trees)));
