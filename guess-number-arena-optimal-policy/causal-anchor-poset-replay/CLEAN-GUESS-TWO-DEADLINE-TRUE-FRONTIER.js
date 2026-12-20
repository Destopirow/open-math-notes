const T=['012','021','102','120','201','210'];
function H(mode,q,t,c){if(mode==='G'){let z=[0,0];for(let j=0;j<q.length;j++)if(q[j]===t[j])z[+(j>=c)]++;return z.join(',');}if(mode==='Y')return [...q].filter(x=>t.includes(x)).length;if(mode==='R'){let z=[];for(let j=q.length;j>=2;j--){let n=0;for(let p=0;p+j<=q.length;p++)if(t.includes(q.slice(p,p+j)))n++;z.push(n);}return z.join(',');}let z=[0,0,0,0];for(let x of q){let d=0;for(let j=1;j<=3;j++){let v=z[j];z[j]=x===t[j-1]?d+1:Math.max(z[j],z[j-1]);d=v;}}return z[3];}
function bank(m){let gen=(q='')=>{if(q.length<m){for(let x of '0123')gen(q+x);return;}for(let mode of ['G','R','L','Y'])for(let c=1;c<=(mode==='G'?Math.max(1,m-1):1);c++){let M=new Map;for(let i=0;i<6;i++){let h=H(mode,q,T[i],c);M.set(h,(M.get(h)??0)|(1<<i));}let l=[...M.values()],k=l.slice().sort((a,b)=>a-b).join();if(!set.has(k))set.set(k,{l,a:[mode,q,c]});}};let set=new Map;gen();return [...set.values()];}
const B=[[],[],bank(2),bank(3)];function test(fresh){
let all=new Map([['1,1',['stop']]]);for(let m of fresh)for(let {l,a} of B[m]){let cur=new Map([['0,0',[]]]);
for(let g of l){let next=new Map, choices=[[1,1,'stop']];let best=1,w=null;
for(let m2 of fresh)if(m2!==m)for(let {l:b,a:c} of B[m2]){let n=b.filter(x=>x&g).length;if(n>best){best=n;w=c;}}
choices.push([0,best,w]);for(let [k,path] of cur){let [x,y]=k.split(',').map(Number);for(let [u,v,b] of choices)next.set([x+u,y+v].join(),[...path,b]);}cur=next;}
for(let [k,b] of cur)all.set(k,[a,b]);}
return [...all].filter(([k])=>{let [a,b]=k.split(',').map(Number);return ![...all.keys()].some(j=>{let [x,y]=j.split(',').map(Number);return x>=a&&y>=b&&(x>a||y>b);});});}

const good=new Map(T.map(t=>[t,0])),actual=[];
const prefix=['0000','11111','222222','3456789','3','33333333','333333333'];
const reply=[4,5,6,0,0,0,0];
let scanned=0;
function gen(t,S,k){if(t.length===k){scanned++;if(prefix.every((q,i)=>H('Y',q,t,1)===reply[i]))actual.push(t);return;}for(let d=0;d<10;d++)if(!(S>>d&1))gen(t+d,S|1<<d,k);}
for(let k=0;k<10;k++)gen('',1<<k,k);
if(scanned!==986410||actual.slice().sort().join()!==T.join())throw Error('wrong true posterior');
const front=test([2,3]);if(front.map(x=>x[0]).sort().join()!=='4,6,5,5')throw Error('front');
const pop=n=>n.toString(2).replaceAll('0','').length;
function V(S,f,b){
 let best=Math.max(0,b+1-pop(S));if(b<=1)return best;
 if(b===3)best=Math.max(best,pop(S)); // safe cap for immediate repeat-width inquiry: at most 1 per world.
 for(let m of f)for(let {l} of B[m]){let v=0;for(let M of l)if(M&S)v+=V(M&S,f.filter(x=>x!==m),b-1);if(v>best)best=v;}
 return best;
}
const net=V(63,[2,3],3);if(net!==10)throw Error('net');
const G=q=>T.map(t=>H('G',q,t,1));
const r=G('220');const g=r.map((h,i)=>h==='0,0'?H('G','00',T[i],1):null);
console.log(JSON.stringify({scanned,prefix,reply,front,net,root:r,tail:g,worlds:actual}));
