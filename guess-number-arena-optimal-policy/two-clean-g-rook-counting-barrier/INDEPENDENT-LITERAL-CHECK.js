function audit(){
const f=[1];for(let i=1;i<=9;i++)f.push(f.at(-1)*i);
const q=["012345678","103254769","345678901","234567890"].map(s=>[...s].map(Number)),cuts=[4,5,5,4];
const sum=(m,k,v)=>m.set(k,(m.get(k)||0)+v),hist=[new Map,new Map,new Map],zero=[],near=new Map,third=new Map,tree=[new Map,new Map,new Map],bin=(n,k)=>k>n?0:f[n]/f[k]/f[n-k],mom={};let N=0,M=0;
for(let k=0;k<=9;k++){let a=[],w=f[9-k];function dfs(mask){let i=a.length;if(i<k){for(let d=0;d<10;d++)if(!(mask>>d&1)&&d!==k){a.push(d);dfs(mask|1<<d);a.pop()}return;}
N++;M+=w;let z=q.map((p,j)=>{let l=0,r=0;for(let i=0;i<k;i++)if(p[i]===a[i])i<cuts[j]?l++:r++;return l+10*r});
let h=z[0]+100*z[1];sum(hist[0],h,w);sum(hist[1],z[0]+100*z[2],w);let Y=a.filter(x=>x%2===1).length;sum(hist[2],h+10000*Y,w);
let l=z[3]%10,r=z[3]/10|0;if(!h){zero.push([a.join(""),w]);sum(third,l+","+r,w);for(let i=0;i<=3;i++)for(let j=0;j<=3-i;j++)mom[i+","+j]=(mom[i+","+j]||0)+w*bin(l,i)*bin(r,j)}
let d=k-z[0]%10-(z[0]/10|0)-z[1]%10-(z[1]/10|0);if(d<=2){let key=k+","+d;if(!near.has(key))near.set(key,{cells:new Map,def:new Set});let b=near.get(key);sum(b.cells,h+10000*z[3],w);b.def.add(a.map((v,i)=>q[0][i]!==v&&q[1][i]!==v?i+":"+v:null).filter(Boolean).join(","))}
let key=0;for(let j=0;j<3;j++){key=key*100+z[[0,1,3][j]];let b=tree[j].get(key)||{m:0,w:0};b.m+=w;b.w=Math.max(b.w,w);tree[j].set(key,b)}
}dfs(0)}
let scores=[];for(let limit=0;limit<3;limit++){let v=new Map;for(let j=limit;j>=0;j--){let nxt=new Map;for(let [key,b] of tree[j]){let val=Math.max(0,([9,7,5][j]+1)*b.w-b.m,v.get(key)||0);sum(nxt,Math.floor(key/100),val)}v=nxt}scores.push(v.get(0))}
let rank=[0,Math.floor(hist[0].get(0)/7),Math.floor(hist[0].get(0)/2),hist[0].get(0)-1].map(r=>{let z=r;for(let [t,w] of zero){if(z<w)return {r:String(r),t,offset:String(z)};z-=w}});
let nearRows=[...near].map(([kd,b])=>({kd,live:b.def.size,labels:b.cells.size,raw:[...b.cells.values()].reduce((a,b)=>a+b,0)}));
let support=[0,1,2,7,8,9],cover=0,cubic={};function cp(a,rem){if(rem.length){for(let d of rem)cp([...a,d],rem.filter(x=>x!==d));return}let z=[0,1,2].map(j=>{let l=0,r=0;for(let i=0;i<6;i++)if(a[i]===support[(i+j)%6])i<3?l++:r++;return 10*l+r});if(z.reduce((s,x)=>s+(x/10|0)+x%10,0)===6){cover++;cubic[z.join(",")]=(cubic[z.join(",")]||0)+1}}cp([],support);
return {N,M,hist:hist.map(h=>Object.fromEntries(h)),third:Object.fromEntries(third),mom,rank,nearRows,scores,cover,cubic}
}

console.log(JSON.stringify(audit(),null,2));
