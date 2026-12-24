
function makeCentral50(C){
let cm=new Set(C),C2=new Uint8Array(32);for(let a of C)for(let b of C)C2[a^b]++;
let pairs=[];for(let a=0;a<32;a++)if(!cm.has(a))for(let b=a+1;b<32;b++)if(!cm.has(b)){let h=Array.from(C2);h[a^b]+=2;for(let x of [a,b])for(let c of C)h[x^c]+=4;pairs.push({P:[a,b],h})}
let planes=[];for(let a=1;a<32;a++)for(let b=a+1;b<32;b++){let c=a^b;if(c>b)planes.push([a,b,c])}
let cache=new Map(),pop=x=>{let n=0;while(x){x&=x-1;n++}return n;
};
function central(F){let f2=new Uint8Array(32);for(let B of F)for(let a of B)for(let b of B)f2[a^b]++;let k=Array.from(f2).join(','),out=cache.get(k);if(out)return out;
out=[];for(let {P,h} of pairs){let min=Array(32).fill(0),sum=0,rmin=0;for(let t=1;t<32;t++){let v=h[t]+f2[t];if(v%2)throw Error('even baseline');let m=((2-v/2)%3+3)%3;min[t]=m;sum+=m;rmin+=(v+2*m-4)/6}if(sum<=13&&(13-sum)%3===0){if(rmin<0)throw Error('negative residual');out.push({P,min,slack:(13-sum)/3,rmin})}}
cache.set(k,out);return out}
function bitset(a){let m=0;for(let x of a)m|=1<<x;return m>>>0}
function tileMask(F,D){let m=0;for(let f of F)for(let d of D){let t=f^d;if(m>>>t&1)return null;m|=1<<t}return m>>>0}
function shift(m,s){let o=0;for(let x=0;x<32;x++)if(m>>>x&1)o|=1<<(x^s);return o>>>0}
function tile(M,all=false){let a=M.map((m,i)=>({m,i,n:pop(m)})).sort((x,y)=>y.n-x.n);if(a.reduce((s,x)=>s+x.n,0)!==32)throw Error('zero tile mass');let T=a.slice(1).map(x=>{let v=[],seen=new Set();for(let s=0;s<32;s++){let m=shift(x.m,s);if(!all&&seen.has(m))continue;seen.add(m);v.push([m,s])}return v});let ans=[],choices=[0];
function rec(i,u){if(i===T.length){if(u!==0xffffffff)throw Error('union');let t=Array(a.length);for(let j=0;j<a.length;j++)t[a[j].i]=choices[j];ans.push(t);return !all}
for(let [m,s] of T[i])if(!(u&m)){choices.push(s);if(rec(i+1,(u|m)>>>0))return true;choices.pop()}return false}
rec(0,a[0].m);return ans}
function pack(F,p,min,slack,mode='all'){
let zero=p.arrays[1].map((j,i)=>j===0?i:-1).filter(i=>i>=0);if(zero.length!==1||F[zero[0]].length)throw Error('class50 zero');
let z=zero[0],active=[],tri=[],pair=[],allow=Array(8).fill(null);
for(let i=1;i<8;i++){let n=p.arrays[0][i];if(n===2)pair.push(i);else if(n===3)tri.push(i);else throw Error('P pop');if(F[z^i].length){active.push(i);let d=new Set();for(let a=0;a<F[z^i].length;a++)for(let b=0;b<a;b++)d.add(F[z^i][a]^F[z^i][b]);allow[i]=d}}
if(active.length!==4||tri.length!==3||pair.length!==4)throw Error('roles');
tri.sort((a,b)=>Number(!!allow[b])-Number(!!allow[a])||a-b);pair.sort((a,b)=>Number(!!allow[b])-Number(!!allow[a])||a-b);
let res=min.slice(),D=Array(8).fill(null),patterns=[],triangleLeaves=0,dirLeaves=0,tilePass=0;
function test(){dirLeaves++;let m=active.map(i=>tileMask(F[z^i],D[i]));if(m.some(x=>x===null))throw Error('direction gate');let t=tile(m);if(t.length){tilePass++;patterns.push({D:D.map(x=>x&&x.slice()),active:active.slice(),shifts:t[0]});return mode==='first'}return false}
function pairsRec(k){if(k===4){if(res.some(x=>x))throw Error('pair residual');return test()}let i=pair[k];for(let d=1;d<32;d++)if(res[d]&&(!allow[i]||!allow[i].has(d))){res[d]--;D[i]=[0,d];if(pairsRec(k+1))return true;res[d]++}return false}
function triRec(k){if(k===3){triangleLeaves++;return pairsRec(0)}let i=tri[k];for(let T of planes)if(T.every(d=>res[d]>0&&(!allow[i]||!allow[i].has(d)))){for(let d of T)res[d]--;D[i]=[0,T[0],T[1]];if(triRec(k+1))return true;for(let d of T)res[d]++}return false}
function extra(k,start){if(k===0)return triRec(0);for(let d=start;d<32;d++){res[d]+=3;if(extra(k-1,d))return true;res[d]-=3}return false}
extra(slack,1);return {patterns,triangleLeaves,dirLeaves,tilePass}
}
return {central,pack,tile,tileMask,shift,cache}
}
