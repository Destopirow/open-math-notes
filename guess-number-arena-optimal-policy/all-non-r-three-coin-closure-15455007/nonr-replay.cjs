'use strict'
const fs=require('fs'),G=require('./groups.json'),A=require('./open-large.json'),D=require('./candidate4.json'),F=require('./candidate5.json');
const wt=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length],ds='0123456789',eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),ok=(b,m)=>{if(!b)throw Error(m)},key=(s,i)=>JSON.stringify([s,s==='raw'?i:i.slice(0,2)]);
const bank=new Map;for(let e of A){let k=key(e.sec,e.id);if(!bank.has(k))bank.set(k,[]);bank.get(k).push(e)}
const omit=new Set(D.rows.map(x=>x.idx)),remaining=G.filter(g=>g.val<g.upper&&!omit.has(g.idx)),sum=Array(14).fill(0),out=[],used=new Set,stages=[ [0,0],[0,0],[0,0] ],closed=[];
function settle(C,b,M){let W=C.reduce((s,t)=>s+wt(t),0),t=C.reduce((a,t)=>wt(t)>wt(a)?t:a),v=(b+1)*wt(t)-W;
 if(v>0)return [v,1,C.length-1,0];
 for(let t of C){let balance=b,mask=M,known=[];const ask=q=>{balance=Math.max(0,balance-1-Number(!!(mask&(1<<q.length))));mask|=1<<q.length};for(let d of ds){ask(d);if(t.includes(d))known.push(d)}
 let rank=Object.fromEntries(known.map(d=>[d,0]));for(let i=0;i<known.length;i++)for(let j=i+1;j<known.length;j++){let a=known[i],z=known[j];ask(a+z);rank[t.indexOf(a)<t.indexOf(z)?z:a]++}
 ok(balance===0&&known.sort((a,z)=>rank[a]-rank[z]).join('')===t,'safe zero');}
 return [0,0,0,C.length]}
function gpart(C,q,c){let out=new Map;for(let t of C){let a=0,b=0;for(let j=0;j<q.length;j++)if(t[j]===q[j])j<c?a++:b++;let k=a*10+b;if(!out.has(k))out.set(k,[]);out.get(k).push(t);}return [...out.values()]}
function ycap(C){let out=new Map;for(let t of C){let k=[...t].sort().join('');if(!out.has(k))out.set(k,[]);out.get(k).push(t);}return [...out.values()].reduce((s,p)=>s+Math.max(0,2*Math.max(...p.map(wt))-p.reduce((w,t)=>w+wt(t),0)),0)}
function lcs(a,b){let row=Array(b.length+1).fill(0);for(let ch of a){let diag=0;for(let j=1;j<=b.length;j++){let prev=row[j];row[j]=ch===b[j-1]?diag+1:Math.max(row[j],row[j-1]);diag=prev;}}return row[b.length]}
function lenBound(C,b){let weights=C.map(wt).sort((a,b)=>b-a),P=[0];for(let w of weights)P.push(P.at(-1)+w);const cp=k=>{k=Math.min(k,C.length);return Math.max(P[k-1],2*P[k]-P.at(-1))};let max=Math.max(...C.map(t=>t.length)),v=cp(max+1);if(v<=b)return [0,v];let d=0;for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)d=Math.max(d,Math.max(C[i].length,C[j].length)-lcs(C[i],C[j]));v=cp(d+1);if(v<=b)return [1,v];
 // Explicit interval choices for each heavy label; use exact label-subset DP instead of matroid greedy.
 let w=C.map(wt),heavy=w.map((a,i)=>a===6?i:-1).filter(i=>i>=0),light=w.map((a,i)=>a===1?i:-1).filter(i=>i>=0);
 ok(heavy.length+light.length===C.length&&heavy.length<=4,'weight case');
 let H=heavy.map(i=>C.map(t=>lcs(C[i],t))),best=0,configs=0,dpCalls=0;
 function scan(j,V){if(j<heavy.length){for(let v=0;v<=C[heavy[j]].length;v++){if(V.every((u,k)=>v-u<=C[heavy[j]].length-H[k][heavy[j]]&&u-v<=C[heavy[k]].length-H[k][heavy[j]]))scan(j+1,[...V,v]);}return;}
  for(let a=0;a<=max;a++){let z=Math.min(max,a+d);if(V.some(v=>v<a||v>z))continue;let masks=C.map((t,i)=>{if(heavy.includes(i))return 1<<V[heavy.indexOf(i)];let l=a,u=Math.min(z,t.length);for(let k=0;k<heavy.length;k++){l=Math.max(l,V[k]-C[heavy[k]].length+H[k][i]);u=Math.min(u,V[k]+t.length-H[k][i]);}return l<=u?((1<<(u+1))-(1<<l)):0});
  if(masks.some(x=>!x))continue;configs++;
  let hb=V.map((v,i)=>V.filter(q=>q===v).length),single=hb.filter(h=>h===1).length,distinct=new Set(V).size,rough=6*single+z-a+1-distinct;
  if(rough<=Math.max(best,b))continue;
  let band=(1<<(z+1))-(1<<a);
  for(let p=band;;p=(p-1)&band){let forced=masks.map(m=>(m&~p)===0),off=w.reduce((s,v,i)=>s+(forced[i]?v:0),0),dp=new Int16Array(1<<(z+1)).fill(-2000);dp[0]=0;
   for(let i=0;i<C.length;i++){let avail=masks[i]&p;if(!avail)continue;let old=dp.slice();for(let sub=p;;sub=(sub-1)&p){if(old[sub]>-2000){let a2=avail&~sub;while(a2){let low=a2&-a2;a2^=low;dp[sub|low]=Math.max(dp[sub|low],old[sub]+w[i]*(1+forced[i]));}}if(!sub)break;}}
   if(dp[p]>-2000)best=Math.max(best,dp[p]-off);dpCalls++;if(!p)break;
  }}
 }scan(0,[]);return [2,Math.max(b,best),d,configs,dpCalls];
}
for(let [i,g] of remaining.entries()){const row=F.rows[i];ok(row[0]===g.idx,'row identity');let e=(bank.get(key(g.sec,g.id))||[]).filter(e=>e.C.length===g.n&&e.current===g.old&&e.mass===g.W&&(g.sec==='raw'||g.id.length<3||e.C.includes(g.id[2])));
 ok(e.length===g.m&&e.every(x=>eq(x.C.slice().sort(),g.C)&&x.b===3&&x.M===1016),'actual physical group '+g.idx); for(let x of e){ok(!used.has(x),'disjoint');used.add(x);}
 let Y=ycap(g.C),l=lenBound(g.C,g.val),[idx,y,s,L,v,act]=row;ok(Y===y&&Y<=g.val&&l[0]===s,'Y L stage '+idx);if(idx===34169)ok(l[1]===21&&L===19,'last L pending');else ok(l[1]===L&&L<=g.val,'L bound '+idx+' '+l);
 stages[s][0]++;stages[s][1]+=g.m;let local=[0,0,0,0];
 if(act){ok(v>g.val&&act[0].length===9&&act[1]>0&&act[1]<9,'action');for(let x of e){let q=[...act[0]].map(d=>x.role[+d]).join(''),b=x.b-1-Number(!!(x.M&(1<<q.length))),z=[0,0,0,0];ok(b===1,'price');for(let h of gpart(x.phys,q,act[1])){let p=settle(h,b,x.M|(1<<9));for(let j=0;j<4;j++)z[j]+=p[j];}ok(z[0]===v,'signed actual score');for(let j=0;j<4;j++)local[j]+=z[j];out.push({idx,sec:x.sec,id:x.id,physical:q,cut:act[1],score:z});}}
 else ok(g.val===v,'unchanged');
 let vals=[1,g.m,g.n*g.m,g.val*g.m,v*g.m,g.upper*g.m,Number(!!act),act?g.m:0,act?g.n*g.m:0,act?g.val*g.m:0,local[0],local[1],local[2],local[3]];for(let j=0;j<14;j++)sum[j]+=vals[j];
 if(v===g.upper)closed.push(idx);
}
ok(eq(sum,F.sum)&&eq(stages,F.Lstages)&&used.size===3622,'aggregate');
fs.writeFileSync('nonr-physical-edits.json',JSON.stringify(out,null,2));
fs.writeFileSync('nonr-input.txt',remaining.map((g,i)=>[g.idx,g.C.length,g.val,g.upper,F.rows[i][4],...g.C].join(' ')).join('\n')+'\n');
console.log(JSON.stringify({sum,stages,closed,lower:15454993+sum[4]-sum[3],section:[1191463+sum[4]-sum[3],1221603],remaining:3622-closed.length,lastL:'needs physical certificate'}));
