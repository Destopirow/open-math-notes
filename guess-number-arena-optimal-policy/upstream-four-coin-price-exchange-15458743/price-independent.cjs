const fs=require('fs'),A=require('./author-index.json'),D=require('./results.json');
const assert=(x,m)=>{if(!x)throw Error(m)},wt=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length],sum=x=>x.reduce((a,b)=>a+b,0);
const parts=g=>D.parts[g].flatMap(([name])=>fs.readFileSync(name,'utf8').trimEnd().split('\n').map(JSON.parse));
const caps=[0,2,4,6,9,12,16,20,25,30];
let arities=[];for(let m=1;m<=9;m++){let masks=new Set();for(let k=0;k<2**(m-1);k++){let r=[],last=0;for(let j=0;j<m;j++){if(k>>j&1)last++;else if(last){r.push(last);last=0}}masks.add(r.sort((a,b)=>a-b).join(','))}
let G=m===1?2:Math.max(...Array.from({length:m-1},(_,i)=>(i+2)*(m-i)));let K=Math.max(m+1,G,masks.size);assert(K===caps[m],'arity '+m);arities.push([m,G,masks.size,K]);}
// State coordinates cumulative deadlines (3-slot,>=2-slot,>=1-slot,escape). Enumerate branch-count compositions, no original pruning algorithm.
function pareto(list){let S=new Map;for(let [x,y,z,e]of list){let k=x+','+y+','+e;S.set(k,Math.max(S.get(k)??-1,z));}let a=[...S].map(([k,z])=>{let [x,y,e]=k.split(',').map(Number);return [x,y,z,e]});
let maxX=Math.max(...a.map(x=>x[0])),maxY=Math.max(...a.map(x=>x[1])),stride=maxY+2,tab=[new Int32Array((maxX+2)*stride).fill(-1),new Int32Array((maxX+2)*stride).fill(-1)];
for(let [x,y,z,e]of a)tab[e][x*stride+y]=z;
let result=[];for(let x=maxX;x>=0;x--)for(let y=maxY;y>=0;y--)for(let e=1;e>=0;e--){let t=tab[e],ix=x*stride+y,z=t[ix],greater=Math.max(t[ix+1],t[ix+stride],e===0?tab[1][ix]:-1);if(z>greater)result.push([x,y,z,e]);t[ix]=Math.max(z,greater)}return result;
}
function triple(i,j){let a=[[1,1,1,0],[0,0,30,0],[0,0,29,1]];for(let [K,L]of [[caps[i],caps[j]],[caps[j],caps[i]]])for(let s=0;s<=K;s++){a.push([0,s,s+(K-s)*L,0]);if(s<K)a.push([0,s,s+(K-s)*L-1,1]);}return pareto(a)}
function repeat(A,k){let r=[[0,0,0,0]];for(let i=0;i<k;i++)r=pareto(r.flatMap(a=>A.map(b=>[a[0]+b[0],a[1]+b[1],a[2]+b[2],a[3]|b[3]])));return r}
const F={},cache=new Map;for(let m=3;m<=7;m++){let slots=[1,2,m],child=slots.map((s,g)=>triple(...slots.filter((x,i)=>i!==g)));let parent=child.map((x,g)=>repeat(x,caps[slots[g]]));let paid=[];for(let a=0;a<=30;a++){paid.push([0,a,a+(30-a)*caps[m],0]);if(a<30)paid.push([0,a,a+(30-a)*caps[m]-1,1])}parent.push(pareto(paid));F[m]={child,parent};}
function val(P,w,key){let count=Array(10).fill(0);for(let z of w)count[[362880,40320,5040,720,120,24,6,2,1,1].indexOf(z)]++;let ck=key+':'+count.join(',');if(cache.has(ck))return cache.get(ck);let h=[0];for(let z of w.slice().sort((a,b)=>b-a))h.push(h.at(-1)+z);const n=w.length,M=h[n],H=k=>h[Math.min(n,k)];let best=0;for(let [x,y,z,e]of P)best=Math.max(best,H(x)+H(y)+H(z)-(e?0:M-H(z)));cache.set(ck,best);return best}
function obs(q,t){let [op,s,c]=q;if(op==='Y')return [...s].reduce((v,d)=>v+t.includes(d),0);
if(op==='G'){let a=0,b=0;for(let j=0;j<s.length;j++)if(s[j]===t[j]){if(j<c)a++;else b++}return a+','+b}
if(op==='R'){let a=[];for(let k=2;k<=s.length;k++){let z=0;for(let j=0;j+k<=s.length;j++)z+=t.includes(s.slice(j,j+k));a.push(z)}return a.join(',')}
let a=new Uint8Array(t.length+1);for(let d of s){let prev=0;for(let j=1;j<=t.length;j++){let u=a[j];a[j]=Math.max(a[j],a[j-1],prev+Number(d===t[j-1]));prev=u}}return a[t.length]}
let acts=[[],[],[]];for(let i=0;i<10;i++){let s=''+i;acts[0].push(['Y',s,0],['G',s,0]);for(let j=0;j<10;j++){let t=s+j;for(let op of ['Y','R','G','L'])acts[1].push([op,t,op==='G'?1:0]);for(let k=0;k<10;k++){let u=t+k;acts[2].push(['R',u,0],['Y',u,0],['L',u,0],['G',u,1],['G',u,2]);}}}
let upper=new Map(parts('upper')),small=new Map(parts('small')),ledger=parts('ledger');let count=0,checked=0,strict=0,allStages=[0,0,0,0];
for(let [j,[key,m,roles]]of A.J.entries()){
 let C=key.split(','),w=C.map(wt),W=sum(w),max=Math.max(...w),stop=Math.max(0,5*max-W),P=F[m],u=upper.get(j),base=Math.max(Math.min(...roles.map(x=>x[2])),small.get(j)?.v??0);
 let ideal=P.parent.map((v,g)=>val(v,w,'p'+m+':'+g)),rough=Math.max(stop,3*W),p=Math.max(stop,...ideal);assert(JSON.stringify(ideal)===JSON.stringify(u[4])&&rough===u[0]&&p===u[1],'profile mismatch '+j+' '+ideal+' '+u[4]);
 let first=ideal.slice(),transfer=ideal.slice();
 if(p>base)for(let g=0;g<3;g++){
 if((g===2&&m!==3)||ideal[g]<=base)continue;
 let donors=[];if(g===2){let idx=new Map(C.map((s,i)=>[s,i]));for(let [f,perm]of roles){const cs=A.F[f].ids.map(i=>{let e=A.E[i],b=e[2].map(s=>idx.get([...s].map(d=>perm.indexOf(d)).join('')));assert(b.every(x=>x!==undefined),'donor physical index');return [b,e[4],sum(b.map(x=>w[x]))]});donors.push(cs)}}
 const seen=new Set,mem=new Map;let maxF=0,maxT=0;
 for(let q of acts[g]){let map=new Map;for(let i=0;i<C.length;i++){let z=obs(q,C[i]);if(!map.has(z))map.set(z,[]);map.get(z).push(i)}let G=[...map.values()],s=G.map(x=>x.join('.')).join(':');if(seen.has(s))continue;seen.add(s);
 let v0=0,v1=0;for(let I of G){let k=I.join(','),z=mem.get(k);if(!z){let ws=I.map(i=>w[i]),v=val(P.child[g],ws,'c'+m+':'+g),t=v;if(g===2&&v){let im=new Set(I);for(let D of donors){let cap=0;for(let [b,old,mass]of D){let cross=b.filter(x=>im.has(x));if(cross.length){let ww=cross.map(i=>w[i]);cap+=Math.min(val(P.child[g],ww,'c'+m+':'+g),old+mass-sum(ww))}}t=Math.min(t,cap)}}z=[v,t];mem.set(k,z);checked++;strict+=t<v}v0+=z[0];v1+=z[1]}maxF=Math.max(maxF,v0);maxT=Math.max(maxT,v1);if(maxT>=ideal[g])break;}
 first[g]=Math.min(maxF,ideal[g]);transfer[g]=Math.min(maxT,ideal[g]);
 }
 assert(JSON.stringify(first)===JSON.stringify(u[5])&&JSON.stringify(transfer)===JSON.stringify(u[6])&&Math.max(stop,...first)===u[2]&&Math.max(stop,...transfer)===u[3],'first/transport mismatch '+j+' '+first+' '+u[5]+' '+transfer+' '+u[6]);
 let mult=sum(roles.map(x=>x[3]));[rough,p,u[2],u[3]].forEach((x,i)=>allStages[i]+=x*mult);count++;if(count%1000===0)console.error(count,cache.size)
}
console.log(JSON.stringify({arities,count,checked,strict,allStages,cache:cache.size,frontiers:Object.fromEntries(Object.entries(F).map(([m,x])=>[m,[x.child.map(a=>a.length),x.parent.map(a=>a.length)]]))}));
