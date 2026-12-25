'use strict';
const fs=require('fs'),expected=require('./results.json');
const need=(b,m)=>{if(!b)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),pop=x=>{let n=0;for(;x;x&=x-1)n++;return n},mod=x=>((x%3)+3)%3;
function span(V){let s=new Set([0]);for(let x of V)for(let y of [...s])s.add(x^y);return s;}
function walsh(a){a=a.slice();for(let bit=1;bit<a.length;bit*=2)for(let i=0;i<a.length;i+=2*bit)for(let j=i;j<i+bit;j++){let x=a[j],y=a[j+bit];a[j]=x+y;a[j+bit]=x-y;}return a;}
const GL=[];function perm(p,a){if(a.length){for(let x of a)perm([...p,x],a.filter(y=>y!==x));return}for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(p[i^j]!== (p[i]^p[j]))return;GL.push(p)}perm([0],[1,2,3,4,5,6,7]);need(GL.length===168,'GL');

let all=0,valid=0,classes=new Set,marks={2:new Set,4:new Set},combs={2:[],4:[]};
for(let mask=0;mask<4096;mask++){let k=pop(mask);if(k===2||k===4)combs[k].push(mask);}
const nk=n=>n.join(','),mk=(n,m)=>nk(n)+';'+nk(m);
function go(s,start){if(s.length<7){for(let i=start;i<=20-(7-s.length);i++)go([...s,i],i+1);return}all++;let n=[...s,20].map((v,i)=>v-(i?s[i-1]:0)-1),V=n.flatMap((x,i)=>Array(x).fill(i)),rel=[0,1,2].map(j=>V.reduce((x,y,i)=>x|((y>>j&1)<<i),0)),S=span(rel);if(S.size!==8||[...S].some(x=>x&&(pop(x)<4||pop(x)%2)))return;valid++;classes.add(GL.map(p=>nk(p.map(j=>n[j]))).sort()[0]);
 for(let q of [2,4])for(let mask of combs[q]){let m=Array(8).fill(0);V.forEach((v,j)=>m[v]+=mask>>j&1);marks[q].add(mk(n,m));}}
go([],1);need(all===50388&&valid===2374&&classes.size===45&&marks[2].size===41133&&marks[4].size===143039,'census');
let out={census:{all,valid,unmarked:classes.size,marks:[marks[2].size,marks[4].size]},stats:{},term:[],legal:0,tests:0,convolutionChecks:0};
const sum=a=>a.reduce((a,b)=>a+b,0);
for(let q of [2,4]){let cert=require('./witnesses-'+q+'.json'),seen=new Set,stats={};let target=marks[q];for(let [n,m,plans]of cert){need(n.length===8&&m.length===8&&sum(n)===12&&sum(m)===q&&m.every((x,i)=>Number.isInteger(x)&&x>=0&&x<=n[i]),'counts');let orb=new Set(GL.map(p=>mk(p.map(j=>n[j]),p.map(j=>m[j]))));for(let k of orb){need(target.has(k),'orbit disjoint and admissible');target.delete(k)}need(plans.map(p=>p[0]).sort((a,b)=>a-b).join(',')==='0'||plans.map(p=>p[0]).sort((a,b)=>a-b).join(',')===(q===2?'2,10':'8'),'orientation cover');
 let labels=n.flatMap((z,i)=>Array(z).fill(i)),marked=n.flatMap((z,i)=>Array.from({length:z},(_,j)=>j<m[i]));
 let rel=[0,1,2].map(bit=>labels.reduce((x,y,i)=>x|((y>>bit&1)<<i),0)),R=span(rel),pivot=null;
 for(let a=0;a<12&&!pivot;a++)for(let b=a+1;b<12&&!pivot;b++)for(let c=b+1;c<12&&!pivot;c++)if(span([labels[a],labels[b],labels[c]]).size===8)pivot=[a,b,c];
 need(pivot,'pivot');let mask=pivot.reduce((x,i)=>x|1<<i,0),others=Array.from({length:12},(_,i)=>i).filter(i=>!pivot.includes(i)),Q=Array.from({length:12},(_,i)=>{let e=1<<i,z=[...R].find(r=>(r&mask)===(e&mask));return others.reduce((x,j,k)=>x|(((e^z)>>j&1)<<k),0)});need(new Set(Q).size===12&&Q.every(x=>pop(x)%2===1)&&span(Q).size===512,'augmented geometry');
 for(let [mode,v]of plans){let V=others.map(i=>v[i]);need(v.length===12&&v.every(x=>Number.isInteger(x)&&x>=0&&x<64)&&Q.every((q,i)=>V.reduce((x,w,j)=>q>>j&1?x^w:x,0)===v[i])&&span(v.map(x=>x^v[0])).size===64,'actual quotient');out.legal++;let A=Array(64).fill(0),B=A.slice();v.forEach((x,i)=>(marked[i]?A:B)[x]++);let L=walsh(A.map((a,i)=>B[i]-a)),Z=[];for(let j=1;j<64;j++)if(mod(L[j])===0)Z.push(j);need(mod(L[0])!==0,'lower zero freq');
 let basis=[],free=[],bs=new Set([0]);for(let x of Z.slice().reverse())if(bs.has(x))free.push(x);else{basis.push(x);bs=span(basis);}
 let K=2**free.length,st=stats[mode]??={charts:0,signs:0,supportPass:0,colorPass:0,massReject:0,registeredReject:0,minima:{},sharp:[]},min=65;st.charts++;st.signs+=K;out.tests+=K;
 // Derive orientation from sum of physical signed upper: normalize by sign of nonzero trit.
 let C=19-mode,D=10+mode,sign=mod(C-D),P=sign===1?C:D,N=29-P;let G=mode===8?B:A,H=mode===8?A:B;
 if(mode)need(eq([P,N],mode===2?[12,17]:mode===10?[9,20]:[18,11]),'true orientation');
 for(let s=0;s<K;s++){let f=Array(64).fill(0);f[0]=1;for(let j of basis)f[j]=1;free.forEach((x,i)=>f[x]=s>>i&1?-1:1);let r=walsh(f).map(mod),pos=r.filter(x=>x===1).length,neg=r.filter(x=>x===2).length;need(mod(pos-neg)===1,'total residue');min=Math.min(min,pos+neg);if(!mode){need(pos+neg>29,'support');continue}if(pos+neg>29)continue;st.supportPass++;let g=(2*P+N-2*pos-neg)/3,h=(P+2*N-pos-2*neg)/3;need(Number.isInteger(g)&&Number.isInteger(h),'integer budgets');if(g<0||h<0)continue;st.colorPass++;
 let W=Array(64).fill(0);for(let y=0;y<64;y++)for(let x=0;x<64;x++){let z=r[y];W[x^y]+=G[x]*(z===1?2:z===2?1:0)+H[x]*(z===1?1:z===2?2:0);}need(W.every(x=>mod(x)===2),'load modular');let delta=W.map(x=>Math.max(0,(8-x)/3)),mass=sum(delta);out.convolutionChecks++;
 if(mass>g*sum(G)+h*sum(H)){st.massReject++;continue}
 let mxG=0,mxH=0,msG=[],msH=[];for(let j=0;j<64;j++){let a=0,b=0;for(let x=0;x<64;x++)if(delta[x]){a+=G[x^j];b+=H[x^j]}msG.push(a);msH.push(b);mxG=Math.max(mxG,a);mxH=Math.max(mxH,b)}let cap=mxG*g+mxH*h;need(mass>cap,'uncertified');
 st.registeredReject++;st.sharp.push({n,m,pos,neg,g,h,mass,mxG,mxH,cap});out.term.push({mode,n,m,s,basis,free,pos,neg,g,h,mass,mxG,mxH,cap,delta,msG,msH});
 }st.minima[min]=(st.minima[min]||0)+1;
 }
 }need(target.size===0&&cert.length===expected[q].census.markedOrbits,'full orbit cover');for(let [mode,st]of Object.entries(stats)){let target=expected[q].stats[mode];for(let k of Object.keys(st))if(k!=='sharp'){need(eq(st[k],target[k]),'stat '+q+' '+mode+' '+k)}let sort=x=>x.map(q=>{let {gray,...z}=q;return JSON.stringify(z)}).sort();need(eq(sort(st.sharp),sort(target.sharp)),'terminal multiset '+mode);}
 out.stats[q]=stats;
}
need(out.legal===1587&&out.tests===699046&&out.term.length===5,'total');console.log(JSON.stringify(out,null,2));
