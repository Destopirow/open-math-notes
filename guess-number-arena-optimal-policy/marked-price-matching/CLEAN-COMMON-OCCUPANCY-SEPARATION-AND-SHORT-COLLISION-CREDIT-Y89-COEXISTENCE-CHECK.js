
function pop(m){let z=0;for(;m;m&=m-1)z++;return z;}
function states(C,L){
 const M=new Map;let n=C.length,h=Array(L).fill(0);
 function rec(i){if(i===n){M.set(h.join(),h.slice());return;}
 for(let j=0;j<L;j++)if(C[i]>>j&1){h[j]++;rec(i+1);h[j]--;}}
 rec(0);return [...M.values()];
}
let seed=7653217;function rng(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
let strict=0;
for(let trial=0;trial<250;trial++){
 const L=2+rng(4),K=2+rng(2),rows=[];
 for(let k=0;k<K;k++){
  const n=1+rng(4),C=Array.from({length:n},()=>1+rng((1<<L)-1)),slope=Array.from({length:n},()=>rng(20)-6).sort((a,b)=>b-a),f=[0];
  for(const s of slope)f.push(f.at(-1)+s);
  const X=states(C,L).map(q=>[q.reduce((u,n)=>u+f[n],0),q.reduce((u,n,j)=>u|(Number(n>0)<<j),0)]);
  rows.push(X);
 }
 let ov=0,best=-Infinity;
 function rec(k,v,m){if(k===rows.length){ov=Math.max(ov,pop(m));best=Math.max(best,v+11*pop(m));return;}
  for(const [w,z] of rows[k])rec(k+1,v+w,m|z);}
 rec(0,0,0);
 const ub=rows.reduce((u,V)=>u+Math.max(...V.map(x=>x[0])),0)+11*ov;
 if(best!==ub)throw Error('failure');
 const all=rows.reduce((u,V)=>V.reduce((z,x)=>z|x[1],u),0);if(pop(all)>ov)strict++;
}
const root='012345678',t=[];
for(const k of [1,2])for(let x=0;x<10;x++)if(x!==k){
 if(k===1){if(root.includes(String(x)))t.push(''+x);}
 else for(let y=0;y<10;y++)if(y!==k&&y!==x&&Number(root.includes(String(x)))+Number(root.includes(String(y)))===1)t.push(''+x+y);
}
const groups=t.map(x=>{
 let mask=0;for(let d=0;d<10;d++){
 let a=Number(x[0]==='1'),b=Number(x[1]===String(d));mask|=1<<(a*2+b);}
 return mask;
});
let union=groups.reduce((u,x)=>u|x,0);
let best=0;for(let k=0;k<16;k++){
 let cells=0,ok=true;
 for(let h=k;h;h=(h-1)&k){let n=groups.filter(u=>u&h).length;if(n<pop(h)){ok=false;break;}}
 if(ok)best=Math.max(best,pop(k));}
const literal=Math.max(...Array.from({length:10},(_,d)=>new Set(t.map(x=>''+Number(x[0]==='1')+Number(x[1]===String(d)))).size));
if(pop(union)!==4||best!==3||literal!==3)throw Error('no strict actual fixture');
console.log(JSON.stringify({exhaustiveRandom:250,strictUnion:strict,real:{root,r:1,prefix:'1',width:2,strictCut:1,arityUnion:pop(union),transport:best,literal,worlds:t.length}}));
