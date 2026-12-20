'use strict';
const assert=require('node:assert/strict');
const J=[0,1,2,3,4,5,6,7],p=[10,0,0,-2,0,-2,-2,-4], chi=x=>1-2*((x^(x>>1)^(x>>2))&1),X=J.map(a=>J.map(b=>chi(a&b)));
const lookup={},table={},f=(u,v)=>(u+8)*17+v+8;
for(const pp of [0,-2,-4]){let t=Array(289),rr=[];
for(let c=-9;c<=9;c+=2)for(let u=-8;u<=8;u+=2)for(let v=-8;v<=8;v+=2){
 let row=[6,c,u,v],z=(pp*pp+24*pp+row.reduce((s,x)=>s+x*x,0)-37)/6;
 if(z%2||Math.abs(z)>6)continue;
 if([0,1,2,3].some(t=>{let q=row.reduce((s,x,i)=>s+x*chi(i&t),0),w=(253-pp*pp-4*pp*q-q*q)/12;return !Number.isInteger(w)||w<0||w>36||[0,1,2,32,36].includes(w)}))continue;
 if([1,2,3].some(t=>{let [i,j]=[1,2,3].filter(i=>i!==t),k=((2*pp+6)*row[t]+row[i]*row[j])/3;return k%2||Math.abs(k)>(t===1?14:8)}))continue;
 rr.push([z,c,u,v]);let k=f(u,v);(t[k]??=Array(13));(t[k][z+6]??=[]).push(c);
}lookup[pp]=t;table[pp]=rr;}
const arr={};
for(const n of [6,8]){let rec=[],s=[];function go(k){if(s.length===8){if(k)return;let h=X.map(r=>r.reduce((n,x,i)=>n+x*s[i],0));if(h.slice(1).every((x,j)=>table[p[j+1]].some(a=>x===a[n===8?2:0])))rec.push([s.slice(),h]);return;}for(let i=0;i<=k;i++){if(s.length===7&&i!==k)continue;s.push(i);go(k-i);s.pop();}}go(n);arr[n]=rec;}
let pair=[];for(let i=0;i<arr[8].length;i++){let u=arr[8][i][1];for(let j=0;j<arr[8].length;j++){let v=arr[8][j][1];if(J.slice(1).every(k=>lookup[p[k]][f(u[k],v[k])]))pair.push([i,j]);}}
let Kcount=0,Ccount=0,ret=[];
for(const [i,j] of pair){let [U,u]=arr[8][i],[V,v]=arr[8][j],sets=p.slice(1).map((pp,k)=>lookup[pp][f(u[k+1],v[k+1])]);for(const [K,z] of arr[6]){let qs=sets.map((x,k)=>x[z[k+1]+6]);if(qs.some(x=>!x))continue;Kcount++;let c=[9];function go(t){if(t===8){let C=X.map(row=>c.reduce((s,n,i)=>s+n*row[i],0)/8);if(C.some(v=>!Number.isInteger(v)||v<0))return;Ccount++;
let Z=[[14],[8],[8]];for(let i=1;i<8;i++){let b=2*p[i]+6;Z[0].push((b*c[i]+u[i]*v[i])/3);Z[1].push((b*u[i]+c[i]*v[i])/3);Z[2].push((b*v[i]+c[i]*u[i])/3);}
let E=Z.map(s=>X.map(row=>s.reduce((a,n,i)=>a+n*row[i],0)/8));
let A=[C,U,V],P=[0,2,2,1,2,1,1,1];let phys=A.map((r,j)=>J.map(y=>(6*r[y]+P.reduce((s,n,x)=>s+2*n*r[x^y],0)+A[(j+1)%3].reduce((s,n,x)=>s+n*A[(j+2)%3][x^y],0)-32)/3));assert.deepEqual(phys,E);if(phys.every(a=>a.every(x=>Number.isInteger(x)&&x>=0)))ret.push([C,U,V,K,phys]);return;}for(const n of qs[t-1]){c.push(n);go(t+1);c.pop();}}
go(1);}}
assert.deepEqual([arr[6].length,arr[8].length,pair.length,Kcount,Ccount,ret.length],[192,3465,87785,111044,13376,1472]);
const REPS=[[384,[[1,4,1,1,1,0,0,1],[0,0,0,4,2,1,1,0],[0,2,2,0,1,1,1,1],[1,2,2,0,1,0,0,0],[[2,6,2,2,0,2,0,0],[0,0,0,4,1,1,1,1],[0,0,4,0,1,2,0,1]]]],[384,[[0,1,1,1,5,0,0,1],[0,0,1,2,1,2,2,0],[0,1,1,2,2,1,0,1],[1,2,1,0,1,0,1,0],[[3,1,0,0,4,2,3,1],[1,0,0,1,0,1,2,3],[0,3,2,0,0,0,0,3]]]],[384,[[0,1,3,2,2,0,0,1],[0,0,1,2,1,2,2,0],[0,1,1,2,3,0,0,1],[0,3,1,0,1,0,1,0],[[2,2,4,2,0,0,2,2],[1,0,0,1,0,1,3,2],[1,2,0,0,2,0,1,2]]]],[192,[[3,0,1,1,1,1,2,0],[0,1,1,2,3,0,0,1],[0,1,1,2,3,0,0,1],[0,1,2,0,2,0,1,0],[[6,0,2,0,2,0,2,2],[0,1,1,2,3,0,0,1],[0,1,1,2,3,0,0,1]]]],[128,[[2,2,2,0,2,0,0,1],[0,1,1,2,3,0,0,1],[0,1,1,3,2,0,0,1],[0,2,2,0,2,0,0,0],[[7,1,1,1,1,1,1,1],[1,0,0,4,1,1,1,0],[1,0,0,5,0,1,1,0]]]]];
const F=new Set(ret.map(x=>JSON.stringify(x)));
function tr(n,a,b,c,shift=0){let m=[];for(let i=0;i<8;i++){let x=shift^((i&1)?a:0)^((i&2)?b:0)^((i&4)?c:0);m[x]=n[i];}return m;}
const PM=[0,2,2,1,2,1,1,1,...Array(24).fill(0)];
function same(y,M){let pairs=[];for(let i=0;i<32;i++){let j=i^y;if(j>i&&M[i]&&M[j])pairs.push([i,j]);}return pairs;}
for(let k=0;k<REPS.length;k++){
 let [size,[A,B,C,K,Z]]=REPS[k],count=0;
 for(let a of [1,2,4])for(let b of [1,2,4].filter(i=>i!==a)){let c=7^a^b;for(let s=0;s<8;s++)for(let t=0;t<8;t++)for(let swap of [false,true]){let h=[tr(A,a,b,c,s),tr(B,a,b,c,t),tr(C,a,b,c,s^t)],z=[tr(Z[0],a,b,c,s),tr(Z[1],a,b,c,t),tr(Z[2],a,b,c,s^t)];if(swap){[h[1],h[2]]=[h[2],h[1]];[z[1],z[2]]=[z[2],z[1]];}if(F.delete(JSON.stringify([...h,tr(K,a,b,c),z])))count++;}}assert.equal(count,size);
 let QM=[6,0,0,0,0,0,0,0,...A,...B,...C],KM=[...K,...Z.flat()];
 const any=new Map();for(let x=1;x<32;x++)if(KM[x]===0){let a=eq(x),g=1n<<BigInt(x);for(let t=63;t>=0;t--)if(a>>BigInt(t)&1n){if(any.has(t)){let [b,h]=any.get(t);a^=b;g^=h;}else{any.set(t,[a,g]);break;}}}let ans=[];for(let x=0;x<32;x++)if(QM[x]===2){let a=1n<<BigInt(32+x),g=0n;for(let t=63;t>=0;t--)if(a>>BigInt(t)&1n){if(any.has(t)){let [b,h]=any.get(t);a^=b;g^=h;}else break;}if(!a)ans.push([x,Array.from({length:32},(_,i)=>i).filter(i=>g>>BigInt(i)&1n)]);}console.log(JSON.stringify({k,ans}));
 function eq(y){assert.equal(KM[y],0);let m=0n;for(let h=0;h<2;h++){let n=h?QM:PM;for(let [i,j] of same(y,n)){if(n[i]&1)m^=1n<<BigInt(32*h+j);if(n[j]&1)m^=1n<<BigInt(32*h+i);}}return m;}
 if(k!==3){let [ys,q]=[[[14,24],20],[[24,28,30],22],[[12,17,18,26],22],null,[[18,25],9]][k];assert.equal(QM[q],2);assert.equal(ys.reduce((s,y)=>s^eq(y),0n),1n<<BigInt(32+q));}
 else{
 const ys={9:[[18,27],[19,26]],11:[[0,11],[17,26],[18,25],[20,31],[23,28]],16:[[10,26],[11,27],[12,28]],21:[[10,31],[12,25],[14,27]],24:[[10,18],[11,19],[12,20]],29:[[10,23],[12,17],[14,19]]};
 for(let [y,ls] of Object.entries(ys)){y=Number(y);assert.equal(KM[y],0);assert.deepEqual(same(y,PM),[]);assert.deepEqual(same(y,QM),ls);}
 for(let j of [10,11,12,17,18,23,25,26,31])assert.equal(QM[j],1);
 for(let j of [19,27])assert.equal(QM[j],2);
 }
}
assert.equal(F.size,0);console.log('PASS 1472 projections, five orbits, four odd true difference contradictions and one period terminal');
