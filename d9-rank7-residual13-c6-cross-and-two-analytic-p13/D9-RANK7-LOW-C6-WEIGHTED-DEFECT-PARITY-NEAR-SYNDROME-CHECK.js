
function lowC6(F){
const N=128,mask=Array.from({length:N},(_,s)=>{let m=new Uint32Array(4);for(let f of F){let x=f^s;m[x>>5]|=1<<(x&31)}return m});
function pop(x){x>>>=0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
const M=333375; // choose127,3
let arr=Array.from({length:4},()=>new Uint32Array(M)),idx=new Uint32Array(M),n=0;
for(let a=1;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++){for(let j=0;j<4;j++)arr[j][n]=mask[a][j]^mask[b][j]^mask[c][j];idx[n]=a|(b<<7)|(c<<14);n++}
if(n!==M)throw Error('triple count '+n);
let anch=[];for(let a=1;a<N;a++)for(let b=a+1;b<N;b++)anch.push({a,b,m:new Uint32Array(4).map((_,j)=>mask[0][j]^mask[a][j]^mask[b][j])});
const widths=[15,15,14,14,14,14,14,14,14],starts=[];let st=0;for(let w of widths){starts.push(st);st+=w}if(st!==128)throw Error('bits');
function extract(get,s,w){let j=s>>5,t=s&31,a=get(j)>>>t;if(t+w>32)a|=get(j+1)<<(32-t);return a&((1<<w)-1)}
function getA(t,b){return extract(j=>t.m[j],starts[b],widths[b])}
function getB(i,b){return extract(j=>arr[j][i],starts[b],widths[b])}
function canonical(C){for(let c of C){let A=C.map(x=>x^c).sort((a,b)=>a-b);for(let j=0;j<C.length;j++)if(A[j]!==C[j]){if(A[j]<C[j])return false;break}}return true}
let queries=0,parityHits=0,canonicalHits=0,floorHits=0,results=[],hist={};
for(let b=0;b<9;b++){
let head=new Int32Array(1<<widths[b]).fill(-1),next=new Int32Array(M);
for(let i=0;i<M;i++){let k=getB(i,b);next[i]=head[k];head[k]=i}
for(let t of anch){let k=getA(t,b);for(let i=head[k];i>=0;i=next[i]){
let id=idx[i],c=id&127;if(c<=t.b)continue;queries++;
let d=(id>>7)&127,e=(id>>14)&127;
let w=0;for(let j=0;j<4;j++){w+=pop(t.m[j]^arr[j][i]);if(w>8)break}if(w>8)continue;
// Count each unordered anchored split exactly once; first matching chunk.
let first=true;for(let j=0;j<b;j++)if(getA(t,j)===getB(i,j)){first=false;break}if(!first)continue;
parityHits++;let C=[0,t.a,t.b,c,d,e];if(!canonical(C))continue;canonicalHits++;
let X=new Uint8Array(N);for(let f of F)for(let x of C)X[f^x]++;
let floor=0;for(let u of X){let v=u&1;while(2+3*v<u)v+=2;floor+=v}hist[floor]=(hist[floor]||0)+1;
if(floor<=8){floorHits++;results.push({C,w,floor})}
}}
}
return {queries,parityHits,canonicalHits,floorHits,hist,results}
}
