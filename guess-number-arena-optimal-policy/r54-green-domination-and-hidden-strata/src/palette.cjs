const fs=require('fs'),path=require('path'),r=path.resolve(__dirname,'..'),A=require('../inputs/native.cjs'), W=JSON.parse(fs.readFileSync(r+'/inputs/names.json')),P=JSON.parse(fs.readFileSync(r+'/inputs/r52-native.json')),D='0123456789';
function perm(s){return s.length?[...s].flatMap((a,i)=>perm(s.slice(0,i)+s.slice(i+1)).map(y=>a+y)):['']}
const K=perm('127').map(s=>Object.fromEntries(Array.from('127').map((t,i)=>[t,s[i]])));
function tr(q,p){return [...q].map(d=>p[d]||d).join('')}
let nid=0;function parse(p){if(!p)return null;let [k,q,children]=p;let ch=new Map(children.map(([t,v])=>[A.obs(k,q,t),parse(v)]));let arms=[...new Set(K.map(u=>tr(q,u)))];return {i:nid++,k,q,arms,ch}}
const T=parse(P), stock=(1<<8)|(1<<9),ga=process.argv[2],out=process.argv[3];
const sigma={'7':ga[7],[ga[7]]:'7'};
let U=[...new Set(W.map(t=>t.length===7?t:tr(t,sigma)))].sort();if(U.length!==7329)throw Error('bad input');const weigh=U.map(A.weight), ids=U.map((v,i)=>i);
function hold(C,b){let M=0,m=0;for(let i of C){M+=weigh[i];m=Math.max(m,weigh[i])}return Math.max(0,(b+1)*m-M)}
function solve(mode){let memo=new Map(),count=0,hits=0;
function opt(p,C,b,M){
if(!p||C.length===1)return [hold(C,b),null];
let key=p.i+'|'+C.join(',');if(memo.has(key)){hits++;return memo.get(key)}count++;
let best=hold(C,b),plan=null;let fee=1+((M>>p.q.length)&1),bb=b-fee,mm=M|1<<p.q.length; if(bb<0)throw Error('budget');let ub=Math.max(best,bb*C.reduce((x,i)=>x+weigh[i],0));
for(let q of mode==='id'?[p.q]:mode==='fixed'?[tr(p.q,sigma)]:p.arms){
 if(best>=ub)break;let g=new Map();for(let i of C){let y=A.obs(p.k,q,U[i]);if(!g.has(y))g.set(y,[]);g.get(y).push(i)}
 let can=0;for(let [y,c] of g)can+=p.ch.get(y)&&c.length>1?Math.max(hold(c,bb),(bb-1)*c.reduce((a,i)=>a+weigh[i],0)):hold(c,bb);if(can<=best)continue;
 let val=0,ch=[];for(let [y,c]of g){let [s,a]=opt(p.ch.get(y),c,bb,mm);val+=s;if(a)ch.push([U[c[0]],a])}if(val>best){best=val;plan=[p.k,q,ch];}
}let a=[best,plan];memo.set(key,a);return a;}
let [v,plan]=opt(T,ids,8,stock),lit=A.signed(U,8,stock,plan),fast=A.score(U,8,stock,plan);if(lit[0]!==v||fast!==v)throw Error('score');return {v,lit,count,hits,head:plan?.slice(0,2),plan};}
let report={ga,source_names:W.length,indices:U.length,group:K,tree_templates:nid};for(let mode of ['id','fixed','palette']){let ans=solve(mode);if(mode==='palette'){fs.writeFileSync(out+'.plan.json',JSON.stringify(ans.plan)+'\n')}delete ans.plan;report[mode]=ans;console.log(mode,ans.v,ans.lit,ans.count,ans.hits,ans.head)}fs.writeFileSync(out+'.json',JSON.stringify(report,null,2)+'\n');
