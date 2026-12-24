
const cnt=[0,0,0,0],worlds=[];
function walk(word,mask){let k=word.length;if(k<10&&!(mask>>k&1)){cnt[0]++;if((mask&255)===255){cnt[1]++;if(!(mask&256)){cnt[2]++;let pat="0861872",l=0,r=0;for(let i=0;i<3;i++)l+=word[i]===pat[i];for(let i=3;i<7;i++)r+=word[i]===pat[i];if(l===2&&r===3){cnt[3]++;worlds.push(word)}}}}if(k===9)return;for(let j=0;j<10;j++)if(!(mask>>j&1))walk(word+j,mask|1<<j)}
walk("",0);worlds.sort();
const names="012345",N=worlds.length,base=6,units=Array.from({length:N},(_,i)=>base**i),all=(1<<N)-1;
const E=Array.from(names,u=>Array.from(names,v=>worlds.reduce((s,w,i)=>s+(w.indexOf(u+v)!==-1?units[i]:0),0)));
function part(z){let m=new Map;for(let i=0;i<N;i++){let k=z%base;z=Math.floor(z/base);m.set(k,(m.get(k)||0)|(1<<i))}return [...m.values()].sort((a,b)=>a-b)}
let cur=Array.from(names,()=>new Set([0])),banks=[],details=[];
for(let width=1;width<=9;width++){
 let union=new Map,states=0;for(let s of cur){states+=s.size;for(let v of s){let p=part(v);if(p.length>1)union.set(p.join(","),p)}}
 details.push({width,states,nonconstant:union.size});for(let p of union.values())banks.push({width,p});
 if(width===9)break;let next=Array.from(names,()=>new Set);
 for(let a=0;a<names.length;a++)for(let b=0;b<names.length;b++)for(let v of cur[a])next[b].add(v+E[a][b]);
 cur=next;
}
let pc=Array.from({length:all+1},(_,s)=>s.toString(2).replace(/0/g,"").length),memo=new Map;
const stop=(s,b)=>s&&b>0?Math.max(0,b+1-pc[s]):0;
function bell(s,b,used){if(!s||b<=0)return 0;let k=s+"|"+b+"|"+used;if(memo.has(k))return memo.get(k);let best=stop(s,b);for(let {width,p} of banks){let bb=b-1-+(!!(used&(1<<width))),parts=p.map(t=>t&s).filter(Boolean);if(bb<=0||parts.length<2)continue;let v=parts.reduce((a,t)=>a+bell(t,bb,used|(1<<width)),0);best=Math.max(best,v)}memo.set(k,best);return best}
let used=(1<<1)|(1<<7)|(1<<8),b=7,single=0,fixed=0;
for(let a of banks){let ba=b-1-+(!!(used&(1<<a.width))),va=a.p.reduce((s,t)=>s+stop(t,ba),0);single=Math.max(single,va);for(let c of banks){let bc=ba-1-+(!!((used|(1<<a.width))&(1<<c.width)));let value=a.p.reduce((s,t)=>s+Math.max(stop(t,ba),c.p.reduce((z,u)=>z+stop(t&u,bc),0)),0);fixed=Math.max(fixed,value)}}
function runLength(w,q){let ans=[],l=0;for(let i=1;i<q.length;i++){if(w.includes(q.slice(i-1,i+1)))l++;else if(l){ans.push(l);l=0}}if(l)ans.push(l);return ans.sort((a,b)=>a-b)}
const labels=worlds.map(w=>({w,r1:runLength(w,"152424"),r2:runLength(w,"1423")}));
return {cnt,worlds,details,nPartitions:banks.length,nIncludingAllConstantWidths:banks.length+9,single,fixed,bellman:bell(all,7,used),states:memo.size,labels};