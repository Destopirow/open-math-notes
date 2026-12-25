// node verify.cjs: all explicit charts, no discovery, cutoff, or dependencies.
function parity(x){let p=0;while(x){p^=1;x&=x-1}return p}
function rank(xs){let b=[];for(let x of xs){while(x){let i=31-Math.clz32(x);if(!b[i]){b[i]=x;break}x^=b[i]}}return b.filter(Boolean).length}
function affirm(v){if(!v)throw Error("certificate check failed")}
function GL(){let maps=[];for(let x=1;x<8;x++)for(let y=1;y<8;y++)for(let z=1;z<8;z++)if(rank([x,y,z])===3)maps.push(Array.from({length:8},(_,j)=>(j&1?x:0)^(j&2?y:0)^(j&4?z:0)));return maps}
function key(N,M){return N.join(',')+';'+M.join(',')}
function census(G,q){
  let cover=new Set(),geoms=new Set(),maps=GL();
  for(let [n,m] of G){affirm(n.length===8&&m.length===8&&n.every((x,i)=>Number.isInteger(x)&&Number.isInteger(m[i])&&x>=m[i]&&m[i]>=0)&&n.reduce((s,x)=>s+x,0)===12&&m.reduce((s,x)=>s+x,0)===q);
    for(let r=1;r<8;r++){let w=n.reduce((s,x,i)=>s+x*parity(r&i),0);affirm(w>=4&&w%2===0)}
    affirm(!cover.has(key(n,m)));geoms.add(n.join(','));
    for(let f of maps){let a=Array(8),b=Array(8);for(let i=0;i<8;i++){a[f[i]]=n[i];b[f[i]]=m[i]}cover.add(key(a,b))}
  }
  let total=0,admissible=0,marked=0;function go(n,left){if(n.length<7){for(let i=0;i<=left;i++)go([...n,i],left-i);return}n=[...n,left];total++;
    for(let r=1;r<8;r++){let w=n.reduce((s,x,i)=>s+x*parity(r&i),0);if(w<4||w%2)return}admissible++;
    function marks(i,left,m){if(i===8){if(!left){marked++;affirm(cover.has(key(n,m)))}return}for(let j=0;j<=Math.min(n[i],left);j++)marks(i+1,left-j,[...m,j])}marks(0,q,[])
  }go([],12);affirm(cover.size===marked);return {total,admissible,labeledMarks:marked,geometries:geoms.size,markedOrbits:G.length};
}
function check(n,m,v,mode,summary){
  let cols=n.flatMap((u,i)=>Array(u).fill(i)),minor=[],major=[],signs=[];let i=0;
  for(let b=0;b<8;b++)for(let j=0;j<n[b];j++,i++){(j<m[b]?minor:major).push(v[i]);signs.push(j<m[b]?-1:1)}
  affirm(v.length===12&&v.every(x=>Number.isInteger(x)&&x>=0&&x<64)&&rank(v.map(x=>x^v[0]))===6);
  for(let r of [1,2,4]){let w=0;for(let j=0;j<12;j++)if(cols[j]&r)w^=v[j];affirm(w===0)}
  let Z=[];for(let k=1;k<64;k++){let s=0;for(let j=0;j<12;j++)s+=signs[j]*(1-2*parity(k&v[j]));if(s%3===0)Z.push(k)}
  let B=[],R=[];for(let z of Z){if(rank([...B,z])>B.length)B.push(z);else R.push(z)}affirm(R.length<24);
  let rf=R.map(z=>Int8Array.from({length:64},(_,x)=>1-2*parity(x&z))),
    f=Int16Array.from({length:64},(_,x)=>Z.reduce((s,z)=>s+1-2*parity(x&z),1));
  // Mode 0 = pure support gate. Positive-weight trits mix the true colours differently in p=8.
  const G=mode===8?major:minor,H=mode===8?minor:major;
  const P=mode===2?12:mode===10?9:18, N=29-P;
  let r=new Uint8Array(64),delta=new Int8Array(64),count=2**R.length,minwt=64;
  summary.charts++;summary.signs+=count;
  for(let j=0;j<count;j++){
    if(j){let bit=31-Math.clz32(j&-j),sg=(j^(j>>1))>>bit&1?-2:2;for(let x=0;x<64;x++)f[x]+=sg*rf[bit][x]}
    let pos=0,neg=0;for(let x=0;x<64;x++){r[x]=(f[x]%3+3)%3;pos+=r[x]===1;neg+=r[x]===2}minwt=Math.min(minwt,pos+neg);
    if(!mode){affirm(pos+neg>29);continue}if(pos+neg>29)continue;summary.supportPass++;
    let g=(2*P+N-2*pos-neg)/3,h=(P+2*N-pos-2*neg)/3;affirm(Number.isInteger(g)&&Number.isInteger(h));
    if(g<0||h<0)continue;summary.colorPass++;let mass=0;
    for(let x=0;x<64;x++){let w=0;for(let y of G){let a=r[x^y];w+=a===1?2:a===2?1:0}for(let y of H){let a=r[x^y];w+=a===1?1:a===2?2:0}
      affirm((8-w)%3===0);delta[x]=Math.max(0,(8-w)/3);mass+=delta[x]}
    if(mass>G.length*g+H.length*h){summary.massReject++;continue}
    let mxG=0,mxH=0;for(let y=0;y<64;y++){
      let g0=0,h0=0;for(let d of G)g0+=delta[y^d]>0;for(let d of H)h0+=delta[y^d]>0;
      mxG=Math.max(mxG,g0);mxH=Math.max(mxH,h0)
    }if(mass>mxG*g+mxH*h){summary.registeredReject++;summary.sharp.push({n,m,gray:j^(j>>1),pos,neg,g,h,mass,mxG,mxH,cap:mxG*g+mxH*h});continue}
    throw Error('unclosed chart: '+JSON.stringify({n,m,mode,j,pos,neg,g,h,mass,mxG,mxH}));
  } summary.minima[minwt]=(summary.minima[minwt]||0)+1;
}
function solve(C,q){
 let stats={};for(let mode of (q===2?[0,2,10]:[0,8]))stats[mode]={charts:0,signs:0,supportPass:0,colorPass:0,massReject:0,registeredReject:0,minima:{},sharp:[]};
 for(let [n,m,plans] of C){let ks=plans.map(t=>t[0]).sort((a,b)=>a-b).join(',');affirm(ks==='0'||ks===(q===2?'2,10':'8'));for(let [mode,v] of plans)check(n,m,v,mode,stats[mode])}
 return {census:census(C,q),stats}
}
const fs=require('fs'),path=require('path');let results={};for(let q of [2,4]){let C=JSON.parse(fs.readFileSync(path.join(__dirname,'witnesses-'+q+'.json'),'utf8'));results[q]=solve(C,q)}console.log(JSON.stringify(results,null,2));
