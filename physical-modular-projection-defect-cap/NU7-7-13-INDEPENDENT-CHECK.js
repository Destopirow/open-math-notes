function checkCircuitMap(){
let allowed=Array.from({length:10},()=>new Set());
for(let w=0;w<=9;w++)for(let t=0;t<=7;t+=2)for(let q=-13;q<=13;q+=2){let p=7-2*t;if(p*p+4*p*q+q*q===70-12*w)allowed[w].add(t)}
const pc=Uint8Array.from({length:128},(_,x)=>{let n=0;for(;x;x&=x-1)n++;return n});
let rows=[];
for(let a of [3,4]){
let K=[...Array.from({length:a-1},(_,i)=>1<<i),(1<<(a-1))-1,...Array.from({length:8-a},(_,i)=>1<<(i+a-1)),((1<<(8-a))-1)<<(a-1)];
if(K.length!==9||new Set(K).size!==9)throw Error("K");
let W=Array.from({length:128},(_,x)=>K.reduce((s,y)=>s+pc[x&y]%2,0));let depths=Array(8).fill(0),trials=0;
function dfs(d,linear,groups){depths[d]++;if(d===7)return;
function split(j,mask){
if(j===groups.length){trials++;let next=linear.map(v=>v^mask);for(let i=0;i<next.length;i++)if(!allowed[W[(1<<d)+i]].has(pc[next[i]]))return;
let fresh=[];for(let g of groups){let s=g.filter(c=>mask>>c&1),t=g.filter(c=>!(mask>>c&1));if(s.length>1<<(6-d)||t.length>1<<(6-d))return;if(s.length)fresh.push(s);if(t.length)fresh.push(t)}dfs(d+1,linear.concat(next),fresh);return}
let g=groups[j],v=0;split(j+1,mask);for(let i of g){v|=1<<i;split(j+1,mask|v)}}
split(0,0)}
dfs(0,[0],[Array.from({length:7},(_,i)=>i)]);
rows.push({a,K,Wdist:Array.from({length:10},(_,i)=>W.filter(x=>x===i).length),depths,nodes:depths.reduce((a,b)=>a+b,0),trials})
}
return {allowed:allowed.map(a=>[...a]),rows}}

if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(checkCircuitMap(),null,2));
