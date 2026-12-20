'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const pick=(n,k,visit)=>{const a=[];function go(s){if(a.length===k){visit(a.slice());return}for(let i=s;i<=n-k+a.length;i++){a.push(i);go(i+1);a.pop()}}go(0)};
const parity=x=>{let b=0;while(x){b^=1;x&=x-1}return b};
const sign=(x,h)=>parity(x&h)?-1:1;
const amb=[];for(let q=-31;q<=31;q+=2)for(let w=0;w<=36;w++)if(100+40*q+q*q===253-12*w)amb.push([q,w]);
assert(JSON.stringify(amb)===JSON.stringify([[-31,36],[-9,36],[-7,32],[-3,22],[-1,16],[3,2]]),'ambient');
const sat={}; for(let p=-10;p<=10;p+=2){const ds=[];for(let a=0;a<=8;a+=2)for(let b=0;b<=8;b+=2)for(let c=0;c<=8;c+=2)if(p*p+28*p+49+a*a+b*b+c*c===109)ds.push([a,b,c]);if(ds.length)sat[p]=ds}
assert(JSON.stringify(sat)===JSON.stringify({2:[[0,0,0]],"-6":[[8,8,8]]}),'K12');
const census={}; for(const dim of [2,3]){const S=1<<dim;let sizes=0,zeros=0,spectral=0,both=0;
pick(16,10,M=>{const counts=Array(16/S).fill(0);const pair=Array(16).fill(0);for(let i=0;i<M.length;i++){counts[M[i]>>dim]++;for(let j=0;j<i;j++)pair[M[i]^M[j]]++}
if(counts[0]!==S/2+2||counts.slice(1).some(q=>q!==S/2))return;sizes++;
const z=M.filter(j=>j>=S).every(j=>pair[j]<=2);
const spec=Array.from({length:15},(_,i)=>i+1).every(h=>{const p=M.reduce((s,j)=>s+sign(j,h),0);return h%S===0?p===2:p<=0});
if(z)zeros++;if(spec)spectral++;if(z&&spec)both++;
});census[dim]={sizes,zeros,spectral,both};assert(!both,'T3 survivors')}
const matching=a=>a.length<2?0:Math.max(matching(a.slice(1)),...a.slice(1).map((b,j)=>a[0]*b+matching(a.filter((_,i)=>i!==0&&i!==j+1))));
const m=[matching([2,2,2,2,1]),matching([2,2,3])];assert(m.join()==='8,6','match maxima');
const peaks=[];for(let a=0;a<=31;a++)for(let b=0;a+b<=31;b++)for(let x=0;x<=22;x++)if(36*a+4*b===220&&10000+1296*a+16*b===32*(280+8*x))peaks.push([a,b,x]);
assert(JSON.stringify(peaks)===JSON.stringify([[3,28,21]]),'peak freqs');
const periods={};let good=0;pick(16,6,C=>{const d=Array(16).fill(0);for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)d[C[i]^C[j]]++;
const p=1+d.slice(1).filter(x=>x===3).length;periods[p]=(periods[p]??0)+1;
if(d.slice(1).every(x=>x===0||x===3))good++;
});assert(!good,'physical rank4');console.log(JSON.stringify({amb,sat,census,m,peaks,periods,good},null,2));
