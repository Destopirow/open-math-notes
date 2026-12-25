// node verify.cjs. All fixed charts; no chart discovery or time-based cutoff.
function parity(x){let p=0;while(x){p^=1;x&=x-1}return p}
function rank(xs){let b=[];for(let x of xs){while(x){let i=31-Math.clz32(x);if(!b[i]){b[i]=x;break}x^=b[i]}}return b.filter(Boolean).length}
function affirm(v){if(!v)throw Error("certificate check failed")}
function maps(n,match=false){let out=[];function go(M){let r=M.length;if(r===16){if(!match||M.every((x,i)=>n[i]===n[x]))out.push(M);return}
 let hi=0;for(let x=1;x<16;x++)if(!M.includes(x))hi=Math.max(hi,n[x]);for(let v=1;v<16;v++)if(n[v]===hi&&!M.includes(v)&&(!match||n[v]===n[r]))go([...M,...M.map(w=>w^v)])}
 go([0]);return out}
function relcols(points){let b=[],kernel=[];for(let i=0;i<points.length;i++){let x=256+points[i],z=1<<i;while(x){let k=31-Math.clz32(x);if(!b[k]){b[k]=[x,z];break}let t=b[k];x^=t[0];z^=t[1]}if(!x)kernel.push(z)}let bins=points.map((_,i)=>kernel.reduce((a,x,j)=>a|(((x>>i)&1)<<j),0));return {k:kernel.length,bins}}
function puncture(shapes,list12){
let registry=new Map();for(let [i,n] of shapes.entries())for(let f of maps(n))registry.set(f.map(x=>n[x]).join(','),i);
let seen=new Set(),raw=0,cache=new Map();for(let v of list12)for(let x=0;x<256;x++)if(!v.includes(x)){
raw++;let {k,bins}=relcols([...v,x]);if(k!==4)throw Error('aug rank');let n=Array(16).fill(0);for(let i of bins)n[i]++;let key=n.join(',');let idx=cache.get(key);if(idx===undefined){let f=maps(n)[0],q=f.map(x=>n[x]);idx=registry.get(q.join(','));if(idx===undefined)throw Error('missing shape');cache.set(key,idx)}seen.add(idx)}
if(seen.size!==shapes.length)throw Error('extra shape');return {rank8ParentGeometries:list12.length,pointInsertions:raw,rawRelationLabels:cache.size,foundFull:seen.size}}function parentCensus(L){let cover=new Set(),labeled=0;
 let gl=[];for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++)if(rank([a,b,c])===3)gl.push(Array.from({length:8},(_,j)=>(j&1?a:0)^(j&2?b:0)^(j&4?c:0)));
 for(let v of L){affirm(v.length===12&&new Set(v).size===12&&rank(v.map(x=>x^v[0]))===8);let {k,bins}=relcols(v);affirm(k===3);let n=Array(8).fill(0);bins.forEach(x=>n[x]++);affirm(!cover.has(n.join(',')));for(let f of gl)cover.add(f.map(x=>n[x]).join(','))}
 function go(n,left){if(n.length<7){for(let k=0;k<=left;k++)go([...n,k],left-k);return}n=[...n,left];for(let j=1;j<8;j++){let w=n.reduce((s,c,i)=>s+c*parity(j&i),0);if(w<4||w%2)return}affirm(cover.has(n.join(',')));labeled++}
 go([],12);affirm(labeled===cover.size);return {geometries:L.length,labeled}}
function validateGeometry(G){let registry=new Set();for(let [n,v] of G){affirm(n.length===16&&n.every(x=>Number.isInteger(x)&&x>=0)&&n.reduce((a,x)=>a+x,0)===13);affirm(v.length===13&&new Set(v).size===13&&v.every(x=>Number.isInteger(x)&&x>=0&&x<=255)&&rank(v.map(x=>x^v[0]))===8);
  let c=n.flatMap((x,i)=>Array(x).fill(i));for(let t=1;t<16;t++){let size=0,val=0;for(let j=0;j<13;j++)if(parity(c[j]&t)){size++;val^=v[j]}affirm(size>=4&&size%2===0&&val===0)}
  for(let j=0;j<4;j++){let k=1<<j;affirm(n[k]===Math.max(...n.slice(k)))}affirm(!registry.has(n.join(',')));for(let m of maps(n))registry.add(m.map(x=>n[x]).join(','))
}}
function pop(x){let s=0;while(x){s++;x&=x-1}return s}
let chartMap=new Map();function project(v,k){let B=chartMap.get(k);if(!B){let a=k&255,b=k>>8;affirm(Number.isInteger(k)&&0<a&&a<b&&b<(a^b)&&b<=255);B=[];for(let x=1;x<=255;x++)if(!parity(a&x)&&!parity(b&x)&&rank([...B,x])>B.length)B.push(x);affirm(B.length===6);chartMap.set(k,B)}return v.map(x=>B.reduce((s,b,j)=>s+(parity(b&x)<<j),0))}
function groupCover(n,rows,q){let c=n.flatMap((u,i)=>Array(u).fill(i)),S=maps(n,true),cover=new Set();function bins(mask){let m=Array(16).fill(0);for(let j=0;j<13;j++)if(mask>>j&1)m[c[j]]++;return m}
 for(let [mask,...chs] of rows){affirm(Number.isInteger(mask)&&mask>=0&&mask<8192&&pop(mask)===q&&(chs.length===1||chs.length===2));let m=bins(mask);affirm(!cover.has(m.join(',')));for(let f of S)cover.add(f.map(x=>m[x]).join(','))}
 let total=0;for(let m=0;m<8192;m++)if(pop(m)===q){total++;affirm(cover.has(bins(m).join(',')))}return {total,orbitMarks:rows.length,binMarks:cover.size}}
function solveQ(Q,q,G){let exceptions=[];affirm(Q.length===G.length);let totals={total:0,orbitMarks:0,binMarks:0},stats={};for(let mode of [0,q,13-q])stats[mode]={charts:0,signs:0,minima:{},supportPass:0,colorPass:0,massReject:0,registeredReject:0};
 for(let i=0;i<G.length;i++){let [n,v]=G[i],S=groupCover(n,Q[i],q);for(let k of Object.keys(S))totals[k]+=S[k];for(let [mb,...cs] of Q[i]){if(cs.length===1&&cs[0]===-1){affirm(q===6);exceptions.push({i,mask:mb,...special(v,mb)});continue}for(let j=0;j<cs.length;j++){let mode=cs.length===1?0:(j===0?q:13-q);check(project(v,cs[j]),mb,mode,stats[mode])}}}return {totals,stats,exceptions}}
function check(v,marked,mode,summary){
  let minor=[],major=[],signs=[];for(let i=0;i<13;i++){(marked>>i&1?minor:major).push(v[i]);signs.push(marked>>i&1?-1:1)}
  affirm(v.length===13&&rank(v.map(x=>x^v[0]))===6);let Z=[];for(let k=1;k<64;k++){let s=0;for(let j=0;j<13;j++)s+=signs[j]*(1-2*parity(k&v[j]));if(s%3===0)Z.push(k)}
  let B=[],R=[];for(let z of Z){if(rank([...B,z])>B.length)B.push(z);else R.push(z)}affirm(R.length<24);
  let rf=R.map(z=>Int8Array.from({length:64},(_,x)=>1-2*parity(x&z))),
    f=Int16Array.from({length:64},(_,x)=>Z.reduce((s,z)=>s+1-2*parity(x&z),1));
  // Mode 0 = pure support gate. Normalized plus is computed from the true upper difference for each orientation.
  const p=mode||1,c=19-p,d=9+p,posC=(c-d-1)%3===0,minorPos=p<=6,G=posC===minorPos?major:minor,H=posC===minorPos?minor:major,P=posC?c:d,N=28-P;
  let r=new Uint8Array(64),delta=new Int8Array(64),count=2**R.length,minwt=64;
  summary.charts++;summary.signs+=count;
  for(let j=0;j<count;j++){
    if(j){let bit=31-Math.clz32(j&-j),sg=(j^(j>>1))>>bit&1?-2:2;for(let x=0;x<64;x++)f[x]+=sg*rf[bit][x]}
    let pos=0,neg=0;for(let x=0;x<64;x++){r[x]=(f[x]%3+3)%3;pos+=r[x]===1;neg+=r[x]===2}minwt=Math.min(minwt,pos+neg);
    if(!mode){affirm(pos+neg>28);continue}if(pos+neg>28)continue;summary.supportPass++;
    let g=(2*P+N-2*pos-neg)/3,h=(P+2*N-pos-2*neg)/3;affirm(Number.isInteger(g)&&Number.isInteger(h));
    if(g<0||h<0)continue;summary.colorPass++;let mass=0;
    for(let x=0;x<64;x++){let w=0;for(let y of G){let a=r[x^y];w+=a===1?2:a===2?1:0}for(let y of H){let a=r[x^y];w+=a===1?1:a===2?2:0}
      affirm((8-w)%3===0);delta[x]=Math.max(0,(8-w)/3);mass+=delta[x]}
    if(mass>G.length*g+H.length*h){summary.massReject++;continue}
    let mxG=0,mxH=0;for(let y=0;y<64;y++){
      let g0=0,h0=0;for(let d of G)g0+=delta[y^d]>0;for(let d of H)h0+=delta[y^d]>0;
      mxG=Math.max(mxG,g0);mxH=Math.max(mxH,h0)
    }if(mass>mxG*g+mxH*h){summary.registeredReject++;continue}
    throw Error('unclosed chart: '+JSON.stringify({v,marked,mode,j,pos,neg,g,h,mass,mxG,mxH}));
  } summary.minima[minwt]=(summary.minima[minwt]||0)+1;
}

function special(v,mask){
  affirm(mask===63&&v.slice(0,6).slice().sort((a,b)=>a-b).join(',')==='0,1,2,4,8,15');
  let high=v.slice(6);affirm(high.length===7&&high.every(x=>x%16===0&&parity(x>>4)));
  // Physical high 4-space = even-parity hyperplane plus the line through the missing odd label.
  let missing=Array.from({length:16},(_,i)=>i).filter(i=>parity(i)&&!high.includes(i<<4));affirm(missing.length===1);
  let A=v.slice(0,6),B=Array.from({length:7},(_,i)=>i+1),support=[];
  for(let u=0;u<16;u++)for(let z=0;z<8;z++){let a=A.reduce((s,x)=>s+1-2*parity(u&x),0),b=B.reduce((s,x)=>s+1-2*parity(z&x),0);
    let zeros=[a-b,a+b].filter(t=>t%3===0).length;affirm(zeros===(u===0?0:1));if(u!==0||(u===0&&z===0))support.push([u,z])}
  affirm(support.length===121);let non=0;for(let x=0;x<16;x++)for(let y=0;y<8;y++)if(x||y){
    let sum=support.reduce((s,[u,z])=>s+1-2*(parity(u&x)^parity(z&y)),0);if(sum%3!==0)non++}
  affirm(non===127&&16*15/2<non);return {whole:28,nonzeroDirectionsPerSlice:non,minimumEach:17};
}
const fs=require('fs'),path=require('path');const read=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f),'utf8'));
const a=read('atlas.json'),r={};validateGeometry(a.G);r.baseline={parents:parentCensus(a.parent12),extension:puncture(a.G.map(t=>t[0]),a.parent12)};for(let q of [1,3,4,6])r[q]=solveQ(read('witnesses-'+q+'.json'),q,a.G);console.log(JSON.stringify(r,null,2));
