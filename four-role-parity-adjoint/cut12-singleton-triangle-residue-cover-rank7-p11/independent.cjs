// Independent direct convolution on W and on a two-fibre binary group.
const assert=(x,m)=>{if(!x)throw Error(m)},subsets=n=>Array.from({length:2**n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>i>>j&1)),W=[0,1,2,3],C=[1,2,3],I=x=>+(x%3!==0);
function conv(A,D,n){const f=Array(n).fill(0);for(let a of A)for(let d of D)f[a^d]++;return f}
let minima=Array.from({length:5},()=>Array(5).fill(Infinity)),slack=Array.from({length:5},()=>Array(5).fill(Infinity)),local=0;
for(let A of subsets(4))for(let D of subsets(4)){let a=A.length,d=D.length,X=conv(A,C,4),Y=conv([0],D,4),odd=X.reduce((s,x,j)=>s+((x+Y[j])%2),0),margin=2*a*d+3*odd-a-d-2*(I(a)+I(d));assert(margin>=0,'local charge');minima[a][d]=Math.min(minima[a][d],odd);slack[a][d]=Math.min(slack[a][d],margin);local++}
let originChecks=0,projectionChecks=0,valid=0,validDisjoint=0,coverChecks=0,raw=0;
for(let A of subsets(8))for(let D of subsets(8)){raw++;let X=conv(A,C,8),Y=conv([0],D,8),U=conv(A,D,8),V=conv([0],C,8);let a=[A.filter(x=>x<4).length,A.filter(x=>x>=4).length],d=[D.filter(x=>x<4).length,D.filter(x=>x>=4).length],tax=X.map((x,j)=>x+Y[j]+2*(U[j]+V[j])-2);
assert(tax.slice(0,4).reduce((s,x)=>s+x,0)===3*a[0]+d[0]+2*(a[0]*d[0]+a[1]*d[1])-2,'origin');originChecks++;
for(let z=0;z<2;z++){let ac=a[0]*d[z]+a[1]*d[z^1],proj=tax.slice(4*z,4*z+4).reduce((s,x)=>s+x,0);assert(proj===3*a[z]+d[z]+2*(ac+3*+(z===0))-8,'projection');projectionChecks++}
if(tax.some(x=>x<0||x%3))continue;valid++;validDisjoint+=Number(!A.includes(0)&&D.every(x=>!C.includes(x)));
let mass=tax.reduce((s,x)=>s+x,0)/3,ad=[1-a[0],-a[1]],h=ad.filter(I).length,s=d.filter(I).length;
for(let z=0;z<2;z++)assert(((ad[0]*d[z]+ad[1]*d[z^1])%3+3)%3===2,'residue nonzero');
assert(2<=h*s&&h+s<=Math.floor((3*mass-A.length-D.length+2)/2)-a[0]*(1+d[0])+I(1-a[0])+I(d[0]),'bound');coverChecks++;
}
let cases=[];for(let a=0;a<=4;a++)for(let d=0;d<=4;d++){let maxSum=8-a*(1+d)+I(1-a)+I(d),maxProduct=Math.max(...Array.from({length:Math.max(0,maxSum+1)},(_,h)=>h*(maxSum-h)),0);assert(maxProduct<=25,'p11');cases.push([a,d,maxSum,maxProduct])}
console.log(JSON.stringify({local,minima,slack,raw,originChecks,projectionChecks,valid,validDisjoint,coverChecks,cases,maximumCover:Math.max(...cases.map(r=>r[3]))},null,2));
