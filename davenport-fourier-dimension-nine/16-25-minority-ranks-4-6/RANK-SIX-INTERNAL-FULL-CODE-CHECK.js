let rec=(a,n)=>{if(a.length===8){if(n)return;let v=a.flatMap((c,i)=>Array(c).fill(i));let h=Array(10).fill(0);for(let x=0;x<512;x++){let t=0,k=0;for(let i=0;i<9;i++)if(x>>i&1){t^=v[i];k++}if(!t)h[k]++}if(h[1]||h[8]||h[9]||h.reduce((a,b)=>a+b)!=64)return;let M=h.reduce((a,b,i)=>a+b*[0,0,16,36,4,16,16,4,0,0][i],0);out.push({a,h,M,v});return}for(let j=0;j<=n;j++)rec([...a,j],n-j)};let out=[];rec([],9);
function pc(x){let k=0;while(x){x&=x-1;k++}return k}
let L=[];for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++)if(a!==b&&![a,b,a^b].includes(c))L.push([0,a,b,a^b,c,a^c,b^c,a^b^c]);
let seen=new Set(),ans=[];
for(let {v,h} of out){let K=L.map(m=>v.map(i=>m[i]).sort().join("")).sort()[0];if(seen.has(K))continue;seen.add(K);v=Array.from(K,Number);let C=[];for(let x=0;x<512;x++){let t=0;for(let i=0;i<9;i++)if(x>>i&1)t^=v[i];if(!t)C.push(x)}
let S=new Set();for(let z=1;z<512;z++){let E=C.filter(x=>!(pc(x&z)%2));if(E.length!==32||E.some(x=>pc(x)===7))continue;let n6=C.filter(x=>pc(x)===3&&pc(x&z)%2).length,n4=40-2*n6;
if(n4<0||E.filter(x=>[2,5,6].includes(pc(x))).length<n4||S.has(E.join()))continue;S.add(E.join());
let T=[0];for(let x of E)if(!T.includes(x))T.push(...T.map(t=>t^x));let f=T.map((_,x)=>{let r=0,k=0;for(let i=0;i<5;i++)for(let j=i;j<5;j++,k++)if((x>>i&1)&&(x>>j&1))r^=1<<k;return r});
let bad=T.map((x,i)=>[2,5,6].includes(pc(x))?0:f[i]).filter(Boolean);let sol=0;for(let q=1;q<32768;q++){if(bad.some(t=>pc(q&t)%2))continue;if(f.filter(t=>pc(q&t)%2).length===n4)sol++}
ans.push([K,h,n6,n4,sol]);}}
let summary=ans.map(([c,h,a,b,d])=>[c,a,b,d]);
if(seen.size!==14 || Math.max(...out.map(x=>x.h[2]+x.h[5]+x.h[6]))!==36 || JSON.stringify(summary)!==JSON.stringify([["111222334",18,4,0],["111223445",12,16,0],["112233456",14,12,0]])) throw Error(JSON.stringify([seen.size,summary]));
console.log(JSON.stringify({orbits:seen.size,summary}));