"use strict";
// Independent standard-library deterministic audit. No reads, network, or imports.
const audit=(want)=>{
const Q='123405678', A=Array.from({length:10},(_,i)=>''+i);
function resp(q,x){return Array.from({length:q.length-1},(_,l)=>{let n=0;for(let i=0;i<q.length-l-1;i++)if(x.indexOf(q.substr(i,l+2))>=0)n++;return n})}
const F=new Map();
function make(s,left){if(!left.length){let k=resp(Q,s).join('');if(!F.has(k))F.set(k,[]);F.get(k).push(s);return}let ban='0101'[s.length];for(const d of left)if(d!==ban)make(s+d,left.replace(d,''))}
make('','012345678');
const ans=[];
for(const [key,X] of F){const n=X.length;if(n!==want)continue;
const B=[]; function node(f=0){B.push({t:new Int32Array(10).fill(-1),v:new Uint32Array(n),f});return B.length-1}node();
X.forEach((s,i)=>{for(let j=0;j<s.length;j++){let v=0;for(let k=j;k<s.length && k<j+8;k++){let a=+s[k];if(B[v].t[a]<0)B[v].t[a]=node();v=B[v].t[a];if(k>j)B[v].v[i]|=1<<(3*(k-j-1));}}});
let queue=[];for(let a=0;a<10;a++){const i=B[0].t[a];if(i<0)B[0].t[a]=0;else queue.push(i)}
for(let p=0;p<queue.length;p++){const b=B[queue[p]], f=B[b.f];for(let i=0;i<n;i++)b.v[i]|=f.v[i];for(let a=0;a<10;a++){let c=b.t[a];if(c<0)b.t[a]=f.t[a];else{B[c].f=f.t[a];queue.push(c)}}}
const V=Array.from({length:8},()=>new Uint32Array(n)), D=Array.from({length:8},()=>new Set());
let best=0, word='', calls=0;
function visit(l,j,q){const v=V[l];calls++;if(l===7){for(let a=0;a<10;a++){const w=B[B[j].t[a]].v,M=new Map();let s=n;for(let i=0;i<n;i++){let k=v[i]+w[i],z=M.get(k);if(z===1){s-=2;M.set(k,2)}else if(z===2)s--;else M.set(k,1)}if(s>best){best=s;word=q+a}}return}
let k=String.fromCharCode(j);for(let i=0;i<n;i++)k+=String.fromCharCode(v[i]&65535,v[i]>>>16);
if(D[l].has(k))return;D[l].add(k);
const next=V[l+1];for(let a=0;a<10;a++){let j2=B[j].t[a],w=B[j2].v;for(let i=0;i<n;i++)next[i]=v[i]+w[i];visit(l+1,j2,q+a)}}
visit(0,0,'');
let o=X.map(x=>resp(word,x).join(''));if(o.filter(a=>o.indexOf(a)===o.lastIndexOf(a)).length!==best)throw Error('direct mismatch');
ans.push({n,key,opt:best,word,calls,states:D.map(s=>s.size)});
}
return {total:[...F.values()].reduce((s,x)=>s+x.length,0), fibers:F.size, ans};
};
const expected=[5,7,8,7,9,9];
[7,11,12,13,26,31].forEach((n,i)=>{const a=audit(n);if(a.total!==221760||a.fibers!==30||a.ans.length!==1||a.ans[0].opt!==expected[i])throw Error(JSON.stringify(a)); console.log(JSON.stringify(a.ans[0]));});
