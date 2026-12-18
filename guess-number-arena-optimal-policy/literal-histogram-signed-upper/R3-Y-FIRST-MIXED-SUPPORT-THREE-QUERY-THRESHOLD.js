"use strict";
const A=(()=>{
const C=[];
for(let k of [3,4])for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let l=j+1;l<10;l++){if([i,j,l].includes(k)||[i,j,l].includes(1))continue;C.push({k,A:k===3?[i,j,l]:[1,i,j,l]});}
const D=[0,2,5,6,7,8,9],counts={},bad=[];
function maxArc(H,a,d){let h=H.filter(x=>x.A.includes(a)&&x.A.includes(d));return h.length;}
function inspect(m,w){
 let G={};for(let c of C){let r=c.A.reduce((z,x)=>z+m[x],0);(G[r]??=[]).push(c);}
 let any=false,best=-Infinity,arg;
 for(let [r,H] of Object.entries(G))if(H.length>10){
 let a=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){let v=maxArc(H,i,j);a.push(v,v);}
 a.sort((a,b)=>b-a);let g=H.reduce((z,x)=>z+x.k,0)-Math.max(...H.map(x=>x.k))-a.slice(0,8).reduce((a,b)=>a+b,0);
 if(g>best){best=g;arg=[+r,H.length,H.filter(x=>x.k===3).length,a.slice(0,8)];}
 if(g>0)any=true;
 }
 counts[w]??=[0,0,Infinity];counts[w][0]++;if(any)counts[w][1]++;counts[w][2]=Math.min(counts[w][2],best);
 if(!any)bad.push([m.slice(),w,best,arg]);
}
function gen(m,j,prev,rem,total){if(j===D.length){if(total>0)inspect(m,total);return;}for(let a=0;a<=Math.min(rem,prev);a++){m[D[j]]=a;gen(m,j+1,a,rem-a,total+a);}}
for(let a=0;a<=9;a++)for(let b=0;b<=9-a;b++)for(let c=0;c<=9-a-b;c++){let m=Array(10).fill(0);m[1]=a;m[3]=b;m[4]=c;gen(m,0,9,9-a-b-c,a+b+c);}
return {counts,N:bad.length,bad};
})();
const B=(()=>{
function audit(){
const masks=[];
for(let m=1;m<1024;m++){let n=0;for(let x=m;x;x&=x-1)n++;if(n===3&&(m&10)===0||n===4&&(m&2)!==0&&(m&16)===0)masks.push([m,n]);}
if(masks.length!==112)throw "support definition";
let results={},vis=new Set, D=[0,2,5,6,7,8,9],p=Array(10).fill(0);
const costs=new Int8Array(1024);
function check(w){const T=D.map(x=>p[x]).sort((a,b)=>a-b),key=w+'/'+[p[1],p[3],p[4],...T].join(',');if(vis.has(key))return;vis.add(key);
 for(let m=1;m<1024;m++){let low=m&-m;costs[m]=costs[m^low]+p[31-Math.clz32(low)];}
 let hs=Array.from({length:10},()=>[]);for(let x of masks)hs[costs[x[0]]].push(x);
 let best=-999;
 for(let h of hs){if(h.length<=10)continue;let e=Array(100).fill(0),d=0,k0=0;
 for(let [m,k] of h){d+=k;k0=Math.max(k0,k);for(let a=0;a<10;a++)if(m>>a&1)for(let b=0;b<10;b++)if(a!==b&&(m>>b&1))e[10*a+b]++;}
 let top=0;for(let j=0;j<8;j++){let v=Math.max(...e);top+=v;e[e.indexOf(v)]=-1;}best=Math.max(best,d-k0-top);}
 if(best<=0)throw Error(key+' '+best);let r=results[w]??=[0,Infinity];r[0]++;r[1]=Math.min(r[1],best);
}
function gen(j,b,w){if(j===9){p[j]=b;check(w);return;}for(let z=0;z<=b;z++){p[j]=z;gen(j+1,b-z,w);}}
for(let w=1;w<=9;w++)gen(0,w,w);
return results;}
return audit();
})();
const C=(()=>{
function policyAudit(){
const W=["1055751","88988011","220061"],D="0123456789";
function askY(s,w){return [...w].filter(x=>s.includes(x)).length;}
function sig(s){return W.map(w=>askY(s,w)).join(",");}
let decode=new Map;
for(let mask=0;mask<1024;mask++){
 let a=[...D].filter(d=>mask>>d&1).join("");
 if(a.length===3&&a.includes("1")===false&&!a.includes("3")||a.length===4&&a.includes("1")&&!a.includes("4")){
 let f=sig(a);if(decode.has(f))throw Error("collision");decode.set(f,a);
 }}
if(decode.size!==112)throw Error("support size");
let results={3:[0,0,0,0],4:[0,0,0,0]},N=0,total=0;
function run(s){
 if(askY(s,"023456789")!==3)return;
 let b=10,paid=new Set;
 function debit(w){b=Math.max(0,b-1-Number(paid.has(w.length)));paid.add(w.length);}
 debit("023456789");for(let w of W)debit(w);
 if(b!==6)throw Error("fees");
 let a=decode.get(sig(s));if(a===undefined)throw Error("decode");
 let steps=0;
 function less(x,y){
 let width=[2,3,4,5,2][steps++];
 if(width===undefined)throw Error("too many");
 let w=x.repeat(width-1)+y;debit(w);
 let best=0;for(let mask=0;mask<1<<s.length;mask++){let j=0,k=0;for(let i=0;i<s.length;i++)if(mask>>i&1){j=w.indexOf(s[i],j);if(j<0){k=-1;break;}j++;k++;}best=Math.max(best,k);}return best===2;
 }
 function pair(a,b){return less(a,b)?[a,b]:[b,a];}
 let u=pair(a[0],a[1]),ans;
 if(s.length===3){let x=a[2];ans=less(x,u[0])?[x,...u]:less(x,u[1])?[u[0],x,u[1]]:[...u,x];}
 else {let v=pair(a[2],a[3]);ans=[];while(u.length&&v.length)ans.push(less(u[0],v[0])?u.shift():v.shift());ans.push(...u,...v);}
 if(ans.join("")!==s)throw Error("actual submission");
 let z=results[s.length],w=s.length===3?720:120;z[0]++;z[b>0?1:2]++;z[3]+=b*w;N++;total+=b*w;
}
function gen(k,s){if(s.length===k)return run(s);for(let d of D)if(d!==String(k)&&!s.includes(d))gen(k,s+d);}
for(let k of [3,4])gen(k,"");
if(N!==1680||total!==913920)throw Error("score");
return {W,N,total,results};
}
return policyAudit();})();
const counts=[4,11,25,51,96,171,291,477,757],min=[117,76,56,32,32,25,18,10,10];
if(A.N!==0||counts.some((n,i)=>String(A.counts[i+1])!==String([n,n,min[i]])||String(B[i+1])!==String([n,min[i]])))throw Error('cover');
console.log(JSON.stringify({A:A.counts,B,C}));