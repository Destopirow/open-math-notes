'use strict';
const fs=require('fs'),path=require('path');const cert=JSON.parse(fs.readFileSync(path.join(__dirname,'witnesses.json'))),expected=JSON.parse(fs.readFileSync(path.join(__dirname,'results.json')));
'use strict';
const need=(b,m)=>{if(!b)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),pop=x=>{let n=0;for(;x;x&=x-1)n++;return n},mod=x=>((x%3)+3)%3;
function span(V){let s=new Set([0]);for(let x of V)for(let y of [...s])s.add(x^y);return s;}
function walsh(a){a=a.slice();for(let bit=1;bit<a.length;bit*=2)for(let i=0;i<a.length;i+=2*bit)for(let j=i;j<i+bit;j++){let x=a[j],y=a[j+bit];a[j]=x+y;a[j+bit]=x-y;}return a;}
const GL=[];function perm(p,a){if(a.length){for(let x of a)perm([...p,x],a.filter(y=>y!==x));return}for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(p[i^j]!== (p[i]^p[j]))return;GL.push(p)}perm([0],[1,2,3,4,5,6,7]);need(GL.length===168,'GL');
function key(n,m){let best=null;for(let p of GL){let a=p.map(j=>n[j]),z=m===null?a.join(','):a.join(',')+';'+p.indexOf(m);if(best===null||z<best)best=z}return best}
let C=new Set,M=new Set,all=0,valid=0,marks=0;
function go(s,start){if(s.length<7){for(let i=start;i<=20-(7-s.length);i++)go([...s,i],i+1);return}all++;let n=[...s,20].map((v,i)=>v-(i?s[i-1]:0)-1);let V=n.flatMap((x,i)=>Array(x).fill(i));need(V.length===12,'stars bars');let rel=[];for(let j=0;j<3;j++)rel.push(V.reduce((x,y,i)=>x|((y>>j&1)<<i),0));let S=span(rel);if(S.size!==8||[...S].some(x=>x&&(pop(x)<4||pop(x)%2)))return;valid++;C.add(key(n,null));for(let j=0;j<8;j++)if(n[j]){marks++;M.add(key(n,j));}}go([],1);
need(all===50388&&valid===2374&&marks===13490&&C.size===45&&M.size===151,'census');
let seen=new Set,common={},summary={bothCharts:0,p1Charts:0,p11Charts:0,bothSignTests:0,p1SignTests:0,p11SignTests:0},legal=0,checkLift=0,checkedWeights=0,term=[];
for(let rec of cert){let n=rec.columns,j=rec.minority,k=key(n,j);need(M.has(k)&&!seen.has(k),'marked canonical');seen.add(k);let labels=n.flatMap((z,i)=>Array(z).fill(i)),mark=labels.indexOf(j);
 let rel=[0,1,2].map(bit=>labels.reduce((x,y,i)=>x|((y>>bit&1)<<i),0)),R=span(rel),pivot=null;
 for(let a=0;a<12&&!pivot;a++)for(let b=a+1;b<12&&!pivot;b++)for(let c=b+1;c<12&&!pivot;c++)if(span([labels[a],labels[b],labels[c]]).size===8)pivot=[a,b,c];
 need(pivot,'pivot');let mask=pivot.reduce((x,i)=>x|1<<i,0),others=Array.from({length:12},(_,i)=>i).filter(i=>!pivot.includes(i));
 let Q=Array.from({length:12},(_,i)=>{let e=1<<i,z=[...R].find(r=>(r&mask)===(e&mask));return others.reduce((x,j,k)=>x|(((e^z)>>j&1)<<k),0)});
 need(new Set(Q).size===12&&Q.every(x=>pop(x)%2===1)&&span(Q).size===512,'augmented geometry');
 for(let plan of rec.plan){let v=plan.chart,V=others.map(i=>v[i]);need(Q.every((q,i)=>V.reduce((x,w,j)=>q>>j&1?x^w:x,0)===v[i]),'actual quotient');need(span(v.map(x=>x^v[0])).size===64,'surjection');legal++;
 let low=Array(64).fill(0),A=low.slice(),B=low.slice();v.forEach((x,i)=>{low[x]+=i===mark?1:-1;(i===mark?A:B)[x]++});let L=walsh(low),Z=[];for(let x=1;x<64;x++)if(mod(L[x])===0)Z.push(x);need(mod(L[0])!==0,'lower zero freq');
 let basis=[],free=[],bs=new Set([0]);for(let x of Z.slice().reverse())if(bs.has(x))free.push(x);else{basis.push(x);bs=span(basis);}
 let min=65,ex=100,pass=0,lifts=[],minvals=[],below=[];
 let N=2**free.length;for(let s=0;s<N;s++){let F=Array(64).fill(0);F[0]=1;for(let x of basis)F[x]=1;free.forEach((x,i)=>F[x]=s>>i&1?-1:1);
  let rr=walsh(F).map(mod),cp=rr.filter(x=>x===1).length,cm=rr.filter(x=>x===2).length;min=Math.min(min,cp+cm);checkedWeights++;
  need(rr.reduce((x,y)=>x+y,0)%3===1,'total');if(plan.for==='both')continue;
  let [P,N0]=plan.for==='p1'?[18,11]:[21,8],e=Math.max(cp+2*cm-(P+2*N0),2*cp+cm-(2*P+N0));ex=Math.min(ex,e);if(e>0)continue;pass++;
  need(plan.for==='p1'&&cp===16&&cm===12,'terminal count');
  let C0=rr.map(x=>x===1?1:0),D0=rr.map(x=>x===2?1:0);
  for(let h=0;h<64;h++)for(let p=0;p<=2;p++){let m=2-p;if(rr[h]===0||mod(p-m)!==rr[h])continue;let C=C0.slice(),D=D0.slice();C[h]=p;D[h]=m;if(C.reduce((a,b)=>a+b)!==18||D.reduce((a,b)=>a+b)!==11)continue;
    let W=Array(64).fill(0);for(let x=0;x<64;x++)for(let y=0;y<64;y++)W[x^y]+=(A[x]+2*B[x])*C[y]+(2*A[x]+B[x])*D[y];
    need(W.every(x=>x%3===2)&&Math.min(...W)<8,'load');lifts.push(h);minvals.push(Math.min(...W));below.push(W.filter(x=>x<8).length);checkLift++;
  }need(lifts.length===12,'terminal twelve');
 }
 summary[plan.for+'Charts']++;summary[plan.for+'SignTests']+=N;
 if(plan.for==='both'){need(min>29,'support');common[min]=(common[min]||0)+1;}else{if(plan.for==='p11')need(pass===0,'p11');
  let ref=expected.summary.detailed.find(x=>eq(x.columns,n)&&x.minority===j&&x.profile===plan.for);
  need(ref&&eq([Z.length,basis.length,N,min,ex,pass],[ref.sizeZ,ref.gaugeRank,ref.signTests,ref.minweight,ref.minExcess,ref.passed]),'detail');
  need(eq(minvals.slice().sort(),ref.minvals.slice().sort())&&eq(below.slice().sort(),ref.below.slice().sort()),'terminal translated multiset');
  if(pass)term.push({columns:n,minority:j,profile:plan.for,cp:16,cm:12,lifts,minvals,below});
 }
 }
}
need(seen.size===M.size&&legal===156&&checkLift===12&&eq(common,expected.commonMinProjectedSupport),'complete');
for(let k of Object.keys(summary))need(summary[k]===expected.summary[k],k);
console.log(JSON.stringify({census:{all,valid,marks,unmarked:C.size,marked:M.size},legal,common,checkedWeights,summary,terminal:term},null,2));