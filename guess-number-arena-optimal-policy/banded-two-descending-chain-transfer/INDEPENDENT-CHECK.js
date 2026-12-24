function auditBand(){
const G=[[[9,8,7,6,5,4,3,2,1],4],[[8,8,6,6,4,4,2,2,0],3],[[9,7,7,5,5,3,3],2]],Y=[[1,1,2,5],[0,3,7]];
function lab(w){let a=[];for(let [q,c] of G){let l=0,r=0;q.forEach((x,i)=>{if(x===w[i])i<c?l++:r++});a.push(l,r)}for(let q of Y)a.push(q.reduce((s,x)=>s+Number(w.includes(x)),0));return a.join(",")}
function lis2(w){let inc=false;for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)if(w[i]<w[j]){inc=true;for(let k=j+1;k<w.length;k++)if(w[j]<w[k])return false}return inc}
function comb(a,k,cb,p=[],st=0){if(p.length===k){cb(p);return}for(let i=st;i<=a.length-k+p.length;i++)comb(a,k,cb,p.concat(a[i]),i+1)}
function perm(a,cb,w=[]){if(!a.length){cb(w);return}for(let i=0;i<a.length;i++)perm(a.slice(0,i).concat(a.slice(i+1)),cb,w.concat(a[i]))}
let literal=new Map,transfer=new Map,full=0;function add(map,k,c=1){map.set(k,(map.get(k)||0)+c)}
for(let k=0;k<=9;k++){let av=Array.from({length:10},(_,i)=>i).filter(x=>x!==k);comb(av,k,A=>perm(A,w=>{full++;let c=w.filter(x=>x);if(lis2(c))add(literal,c.length+":"+k+":"+lab(w))}))}
let pairs={};for(let r=2;r<=9;r++){let paths=[];function rec(t,h,v,p,hasB){if(t===r){if(h===0&&hasB)paths.push([v,p]);return}
for(let a of [0,1])for(let b of [0,1])if(!(b&&h===0)&&h+a-b>=0)rec(t+1,h+a-b,v.concat(a),p.concat(b),hasB||a)}
rec(0,0,[],[],false);pairs[r]=paths}
for(let r=2;r<=9;r++)for(let k of [r,r+1])if(k<=9){let avail=Array.from({length:9},(_,i)=>9-i).filter(x=>x!==k);comb(avail,r,support=>{for(let [v,p] of pairs[r]){let A=[],B=[];v.forEach((x,i)=>(x?B:A).push(support[i]));let aa=0,bb=0,w=p.map(x=>x?B[bb++]:A[aa++]);if(!lis2(w))throw Error("path");if(k===r)add(transfer,r+":"+k+":"+lab(w));else for(let j=0;j<k;j++){let t=w.slice();t.splice(j,0,0);add(transfer,r+":"+k+":"+lab(t))}}})}
let errs=0;for(let k of new Set([...literal.keys(),...transfer.keys()]))if(literal.get(k)!==transfer.get(k))errs++;
function weighted(N,r,D,retire,mark=true){let map=new Map([["0||",1n]]),peak=1;const g=(j,i)=>!mark||Math.abs(j-i)>D?1n:BigInt((i*11+j*7)%5+1),y=i=>mark?BigInt(i%3+1):1n;
function put(m,I,A,B,val){let k=I+"|"+A.join(",")+"|"+B.join(",");m.set(k,(m.get(k)||0n)+val)}
for(let t=1;t<=r;t++){let next=new Map;for(let [str,count] of map){let [p,aa,bb]=str.split("|"),A0=aa?aa.split(",").map(Number):[],B0=bb?bb.split(",").map(Number):[];for(let I=Number(p)+1;I<=N-r+t;I++)for(let v of [0,1])for(let w of [0,1]){
let A=A0.slice(),B=B0.slice(),val=count*y(I);if(w){if(!B.length)continue;let i=B.shift();if(i)val*=g(t,i)}else A.push(t);
if(v)B.push(I);else{if(!A.length)continue;let j=A.shift();if(j)val*=g(j,I)}
if(A.length!==B.length)throw Error("queues");
if(retire){A=A.map(x=>x>0&&I+1-x<=D?x:0);B=B.map(x=>x>0&&t+1-x<=D?x:0)}
if(A.length>r-t)continue;put(next,I,A,B,val)}}
map=next;peak=Math.max(peak,map.size)}
let total=0n;for(let [key,x]of map)if(key.endsWith("||"))total+=x;return {total:String(total),peak}}
let stress=[],random=[];for(let [N,r,D] of [[8,5,0],[9,7,1],[10,7,2],[11,9,1],[12,8,3],[12,10,2]]){let a=weighted(N,r,D,false),b=weighted(N,r,D,true);if(a.total!==b.total)throw Error("retirement");random.push({N,r,D,full:a,retired:b})}
for(let n of [10,30,100]){let a=weighted(n,n,0,true,false),c=1n;for(let i=1;i<=n;i++)c=c*BigInt(n+i)/BigInt(i);c/=BigInt(n+1);if(a.total!==String(c))throw Error("Catalan");stress.push({n,...a})}
let blind=[],strong=[];for(let n=2;n<=9;n++)for(let h=1;h*2<=n;h++){let m=n-2*h,F=[],fixed=[],seen=new Set;function build(v,p){let V=Array(h).fill(1).concat(v,Array(h).fill(0)),P=Array(h).fill(0).concat(p,Array(h).fill(1)),S=Array.from({length:n},(_,i)=>n-i),a=[],b=[];V.forEach((t,i)=>(t?b:a).push(S[i]));let ai=0,bi=0,w=P.map(t=>t?b[bi++]:a[ai++]);if(!lis2(w)||w.some((x,j)=>Math.abs(n-x-j)<h))throw Error("blind");let k=w.join(",");if(seen.has(k))throw Error("duplicate");seen.add(k)}
function go(t,z,v,p,same){if(t===m){if(z===0){build(v,p);F.push(1);if(same)fixed.push(1)}return}for(let a of [0,1])for(let b of [0,1])if(z+a-b>=0)go(t+1,z+a-b,v.concat(a),p.concat(b),same&&a===b)}
go(0,0,[],[],true);let c=1n;for(let j=1;j<=m+1;j++)c=c*BigInt(m+1+j)/BigInt(j);c/=BigInt(m+2);if(BigInt(F.length)!==c||fixed.length!==2**m)throw Error("blind count");blind.push([n,h,fixed.length]);strong.push([n,h,F.length])}
return {full,total:[...literal.values()].reduce((a,b)=>a+b,0),keys:literal.size,transferKeys:transfer.size,errs,random,stress,blind,strong}}

if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(auditBand(),null,2));
