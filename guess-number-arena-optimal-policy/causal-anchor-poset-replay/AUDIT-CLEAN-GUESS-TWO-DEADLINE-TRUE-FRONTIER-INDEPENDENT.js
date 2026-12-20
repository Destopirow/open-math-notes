const T=['012','021','102','120','201','210'];
const asks=m=>Array.from({length:4**m},(_,i)=>i.toString(4).padStart(m,'0')).flatMap(q=>[...Array(m-1)].map((_,i)=>['G',q,i+1]).concat([['L',q],['Y',q],['R',q]]));
function label(t,[a,q,z]){
if(a==='G')return [q.slice(0,z),q.slice(z)].map((w,b)=>[...w].filter((d,i)=>d===t[i+b*z]).length).join(':');
if(a==='Y')return [...q].reduce((s,d)=>s+(t.includes(d)?1:0),0);
if(a==='R')return [...Array(q.length-1)].map((_,i)=>{let l=i+2,x=0;for(let j=0;j+l<=q.length;j++)for(let k=0;k+l<=t.length;k++)if(q.slice(j,j+l)===t.slice(k,k+l))x++;return x}).join(':');
let best=0;for(let b=0;b<8;b++){const w=[...t].filter((_,j)=>b>>j&1);let j=0;for(let x of q)if(x===w[j])j++;if(j===w.length)best=Math.max(j,best);}return best;
}
function bins(t,a){const M=new Map;for(let w of t){const r=label(w,a);if(!M.has(r))M.set(r,[]);M.get(r).push(w);}return [...M.values()];}
const B={2:asks(2),3:asks(3)};let all=new Set(['1,1']);let joint=0;
for(let m of [2,3])for(let a of B[m]){let pairs=[[0,0]],val=0;
for(let X of bins(T,a)){
 const h=Math.max(...B[5-m].map(b=>bins(X,b).length));let best=-1;
 for(let b of B[5-m]){let v=bins(X,b).reduce((s,Y)=>s+Math.max(0,2-Y.length),0);best=Math.max(best,v);}
 val+=Math.max(3-X.length,best);pairs=pairs.flatMap(([x,y])=>[[x+1,y+1],[x,y+h]]);
}
joint=Math.max(joint,val);for(let p of pairs)all.add(p.join(','));
}
const front=[...all].filter(s=>{let [a,b]=s.split(',').map(Number);return ![...all].some(t=>{let [c,d]=t.split(',').map(Number);return c>=a&&d>=b&&(a<c||b<d)})}).sort();
if(String(front)!=='4,6,5,5'||joint!==10)throw Error('wrong');
console.log(JSON.stringify({physical:[B[2].length,B[3].length],front,joint,G220:bins(T,['G','220',1]),G00:bins(['012','102'],['G','00',1])}));