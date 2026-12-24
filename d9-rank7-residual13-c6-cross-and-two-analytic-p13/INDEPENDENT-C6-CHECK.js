function verifyC6(Fs,ids){
const T=333375,A=new Uint8Array(T),B=new Uint8Array(T),C=new Uint8Array(T);let t=0;for(let i=1;i<128;i++)for(let j=i+1;j<128;j++)for(let k=j+1;k<128;k++){A[t]=i;B[t]=j;C[t]=k;t++}if(t!==T)throw Error("triples");
const pop=x=>{x>>>=0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
function can(a){let best=a;for(let x of a){let b=a.map(y=>x^y).sort((a,b)=>a-b);let j=b.findIndex((y,i)=>y!==best[i]);if(j>=0&&b[j]<best[j])best=b}return best}
let out=[];
for(let i of ids){let F=Fs[i].F,shift=Array.from({length:128},(_,x)=>{let v=new Uint32Array(4),c=new Uint16Array(9);for(let f of F){let y=f^x;v[y>>5]|=1<<(y&31);c[y%9]|=1<<Math.floor(y/9)}return {v,c}});
let full=Array.from({length:4},()=>new Uint32Array(T));for(let t=0;t<T;t++)for(let q=0;q<4;q++)full[q][t]=shift[A[t]].v[q]^shift[B[t]].v[q]^shift[C[t]].v[q];
let hit=new Map,checks=0,head=new Int32Array(1<<15),next=new Int32Array(T);
for(let q=0;q<9;q++){head.fill(-1);for(let t=0;t<T;t++){let key=shift[A[t]].c[q]^shift[B[t]].c[q]^shift[C[t]].c[q];next[t]=head[key];head[key]=t}
for(let a=1;a<128;a++)for(let b=a+1;b<128;b++){let key=shift[0].c[q]^shift[a].c[q]^shift[b].c[q],u=shift[0].v[0]^shift[a].v[0]^shift[b].v[0],v=shift[0].v[1]^shift[a].v[1]^shift[b].v[1],w=shift[0].v[2]^shift[a].v[2]^shift[b].v[2],z=shift[0].v[3]^shift[a].v[3]^shift[b].v[3];for(let t=head[key];t>=0;t=next[t]){if(A[t]<=b)continue;checks++;let n=pop(u^full[0][t]);if(n>8)continue;n+=pop(v^full[1][t]);if(n>8)continue;n+=pop(w^full[2][t]);if(n>8)continue;n+=pop(z^full[3][t]);if(n>8)continue;let s=[0,a,b,A[t],B[t],C[t]];hit.set(s.join(","),s)}}}
let canon=new Map;for(let s of hit.values()){let c=can(s);canon.set(c.join(","),c)}
let hist={},pass=[];for(let C of canon.values()){let X=Array(128).fill(0);for(let f of F)for(let c of C)X[f^c]++;let floor=X.reduce((s,x)=>s+(2*((1+x)%3)+x-2)/3,0);hist[floor]=(hist[floor]||0)+1;if(floor<=8)pass.push({C,floor})}
out.push({i,checks,parityHits:hit.size,canonicalHits:canon.size,floorHits:pass.length,hist,pass})}
return out}
function verifyInverse(Fs,rows){
const par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p};const W=Array.from({length:128},(_,a)=>Array.from({length:128},(_,b)=>1-2*par(a&b)));
function trans(X){let h=X.slice();for(let s=1;s<128;s*=2)for(let j=0;j<128;j+=2*s)for(let l=j;l<j+s;l++){let a=h[l],b=h[l+s];h[l]=a+b;h[l+s]=a-b}return h}
let out=[];for(let {i,pass} of rows){if(!pass.length)continue;let F=Fs[i].F,fh=trans(Array.from({length:128},(_,j)=>+F.includes(j))),records=[],residual=0,scalar=0,xor=0;for(let {C,floor} of pass){let X=Array(128).fill(0);for(let f of F)for(let c of C)X[f^c]++;let U=(8-floor)/2,Y=X.map(x=>(1+x)%3),yh=trans(Y),cnt={residual:0,scalar:0,xor:0};
function test(a,b){cnt.residual++;let p=[];for(let k=0;k<128;k++){let y=yh[k]+(a===undefined?0:3*(W[a][k]+W[b][k]));if(!fh[k]){if(y)return;continue}let v=y/fh[k];if(!Number.isInteger(v)||!(v&1)||Math.abs(v)>7)return;p.push([k,v])}cnt.scalar++;for(let w=0;w<128;w++)if(p.every(([k,v])=>((v-7*W[w][k])%4)===0)){cnt.xor++;break}}
if(U===0)test();else if(U===2){for(let a=0;a<128;a++)for(let b=a;b<128;b++)test(a,b)}else throw Error("mass");residual+=cnt.residual;scalar+=cnt.scalar;xor+=cnt.xor;records.push({C,floor,...cnt})}out.push({i,residual,scalar,xor,records})}return out
}
const fs=require("fs"),path=require("path"),read=(d,n)=>JSON.parse(fs.readFileSync(path.join(__dirname,d,n),"utf8"));const old="../d9-weighted-rank7-f14-spectral-813-of-839";const Fs=[0,300,600].flatMap(i=>read(old,"D9-F14-RANK7-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+i+".json").F);
const ids=read("../d9-rank7-signed-u5-deficit-eight","INDEPENDENT-SIGNED-U5-RESULTS.json").unknown,R=verifyC6(Fs,ids),A=verifyInverse(Fs,R);console.log(JSON.stringify({join:R,inverse:A},null,2));
