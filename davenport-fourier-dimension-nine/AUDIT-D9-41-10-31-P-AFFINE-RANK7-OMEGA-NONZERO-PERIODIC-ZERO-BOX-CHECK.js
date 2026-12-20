'use strict';
const text=x=>console.log(JSON.stringify(x));
const J=[0,1,2,3,4,5,6,7],ch=(x,y)=>[1,-1,-1,1,-1,1,1,-1][x&y], P=[0,0,1,1,2,2,2,2], hat=(a,t)=>a.reduce((s,n,i)=>s+n*ch(i,t),0);
function row(p,c,u,v,with35=false){const a=[6,c,u,v];let h=[0,1,2,3].map(t=>hat(a,t));let w=h.map(q=>(253-p*p-4*p*q-q*q)/12);if(w.some(x=>x%1||x<0||x>36||[0,1,2,32,36].includes(x)||(with35&&x===35)))return;
let z=(p*p+24*p+a.reduce((s,n)=>s+n*n,0)-37)/6;
if(z%2||Math.abs(z)>6)return;
for(let i=1;i<=3;i++){let k=(a.reduce((s,n,j)=>s+n*a[i^j],0)+4*p*a[i])/6;if(k%2||Math.abs(k)>(i===1?14:8))return;}
return z;
}
let local={};for(let p of [0,-2,-6]){let A=[];for(let i=-9;i<=9;i+=2)for(let j=-8;j<=8;j+=2)for(let k=-8;k<=8;k+=2){let z=row(p,i,j,k);if(z!==undefined)A.push([i,j,k,z]);}local[p]=A;}
let aft=local[0].filter(([i,j,k])=>j&&k||([j,k].some(a=>Math.abs(a)===2)&&Math.abs(i)!==3)), antiZ=new Set(local[0].filter(([i,j,k])=>Math.abs(j)===2||Math.abs(k)===2).map(a=>a[3]));if(aft.length||antiZ.size!==1||!antiZ.has(2)||local[-6].some(([i,j,k,z])=>Math.abs(j)!==6||Math.abs(k)!==6|| !((Math.abs(i)===7&&z===2)||(Math.abs(i)===5&&z===-2))))throw Error('anti');
const weak=(tot,a,fn)=>{if(a.length===7){fn([...a,tot]);return;}for(let n=0;n<=tot;n++)weak(tot-n,[...a,n],fn)};
let groups={};for(let n of [8,9]){let A=[];weak(n,[],a=>{let h=J.map(t=>hat(a,t));if(Math.abs(h[4])!==(n===8?6:5)||[1,3,5,7].some(t=>n===9?Math.abs(h[t])!==3:![0,2].includes(Math.abs(h[t]))))return;A.push([a,h]);});groups[n]=A;}
const conv=(a,b,y)=>a.reduce((s,n,x)=>s+n*b[x^y],0);
let targets=new Set(), lok=0, diff=0;for(let i=0;i<3;i++){let K=[2,0,0,0,i,i,2-i,2-i],z=J.map(t=>hat(K,t));
for(let [aa,a] of groups[9])for(let [bb,b] of groups[8])for(let [cc,c] of groups[8]){if(J.slice(1).some(t=>row(hat(P,t),a[t],b[t],c[t])!==z[t]))continue;lok++;
let e=[aa,bb,cc], f=e.map((u,j)=>J.map(y=>(6*u[y]+2*conv(P,u,y)+conv(e[(j+1)%3],e[(j+2)%3],y)-32)/3));
if(f.some(r=>r.some(x=>x<0||x%1)))continue;targets.add(JSON.stringify([e,K,f]));}}
let ref=[[[0,0,1,1,2,5,0,0],[0,0,0,1,1,2,2,2],[2,2,1,2,1,0,0,0]],[2,0,0,0,0,0,2,2],[[1,1,2,2,0,6,1,1],[1,2,0,2,0,2,1,0],[1,0,0,2,2,0,2,1]]];
let orbit=new Set(), gl=0;for(let a of J)for(let b of J)for(let c of J){let A=J.map(x=>((x&1)?a:0)^((x&2)?b:0)^((x&4)?c:0));if(new Set(A).size!==8||P.some((y,x)=>P[A[x]]!==y))continue;gl++;
for(let s of J)for(let t of J)for(let v=0;v<=1;v++){let tr=(p,h)=>{let r=[];p.forEach((y,x)=>r[A[x]^h]=y);return r;};let trall=e=>[tr(e[0],s),tr(e[v?2:1],v?s^t:t),tr(e[v?1:2],v?t:s^t)];orbit.add(JSON.stringify([trall(ref[0]),tr(ref[1],0),trall(ref[2])]));}}
let Q=[6,0,0,0,0,0,0,0,...ref[0].flat()];let pairs=y=>Q.flatMap((u,x)=>u&&Q[x^y]&&x<(x^y)?[[x,x^y]]:[]);
if([...targets].some(x=>!orbit.has(x))||targets.size!==512||orbit.size!==512)throw Error('orbit');text({local:Object.fromEntries(Object.entries(local).map(([k,v])=>[k,v.length])),C:groups[9].length,UV:groups[8].length,lok,physical:targets.size,orbit:orbit.size,gl,pairs:[pairs(18),pairs(20)]});