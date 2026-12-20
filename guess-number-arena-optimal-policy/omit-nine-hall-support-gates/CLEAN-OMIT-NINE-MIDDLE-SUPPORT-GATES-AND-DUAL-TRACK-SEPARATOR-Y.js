
const fac=[1,1,2,6,24,120,720,5040,40320,362880],pc=n=>n.toString(2).replaceAll('0','').length;
function run(r) {
 const W=[]; for(let S=0;S<1024;S++){let k=pc(S);if((k===r||k===r+1)&&!(S>>k&1)&&k-(S>>9&1)===r)W.push({S,k,ds:[...Array(10).keys()].filter(j=>S>>j&1),w:fac[9-k]*fac[k]});}
 let ord=[...Array(9).keys()].filter(i=>i!==r&&i!==r+1),prev=Array(10).fill(-1);for(let i=1;i<ord.length;i++)prev[ord[i]]=ord[i-1];
 function enumerate(bound,prev,fn){let a=Array(10).fill(0);function rec(i,u){if(i===10){if(u)fn(a,u);return;}for(let v=prev[i]<0?0:a[prev[i]];v+u<=bound;v++){a[i]=v;rec(i+1,u+v)}}rec(0,0)}
 let hist={},all=[],Y=(a,t)=>{let z=0;for(let i of t.ds)z+=a[i];return z};
 enumerate(9,prev,(a,w)=>{let H=Array.from({length:10},()=>[]);for(let t of W)H[Y(a,t)].push(t);let C=Math.max(...H.map(z=>z.length));hist[C]=(hist[C]??0)+1;all.push([a.slice(),w,H,C]);});
 let hard=[];for(let [a,m,H,C] of all.filter(z=>z[3]===10&&r===6)){
   for(let j=0;j<H.length;j++){let Z=H[j];if(Z.length!==10)continue;let possible=false,n=0;
    for(let X of Z)for(let T of Z){let J=[...Array(10).keys()].filter(i=>(T.S>>i&1)&&!(X.S>>i&1));if(!J.length)continue;
     let b=Array(10).fill(0);function rec(i,k){if(i===J.length){if(!k){n++;let hh=new Set(Z.map(s=>Y(b,s)));if(hh.size===10)possible=true;}return;}for(let v=0;v<=k;v++){b[J[i]]=v;rec(i+1,k-v);}}rec(0,9);
    } hard.push({a:a.join(''),j,possible,n});
   }
 }
 let top=[],done=0,scans=0;
 for(let [a,m,H,C] of all){if(m===9)continue;
   let P=Array(10).fill(-1),last={};for(let i of ord){P[i]=last[a[i]]??-1;last[a[i]]=i;}
   let best=H.map(Z=>({raw:Z.length===1?Z[0].w:0,a:null,w:0}));
   const h=new Int16Array(9);
   enumerate(8,P,(b,w)=>{if(w===m)return;scans++;for(let j=0;j<H.length;j++){let Z=H[j];if(Z.length<2||best[j].raw===Z.reduce((x,t)=>x+t.w,0))continue;
    h.fill(0);for(let x=0;x<Z.length;x++){let v=Y(b,Z[x]);h[v]=h[v]===0?x+1:-1}
    let score=0;for(let i=0;i<9;i++)if(h[i]>0)score+=Z[h[i]-1].w;
    if(score>best[j].raw)best[j]={raw:score,a:b.join(''),w};
   }});
   let raw=best.reduce((x,t)=>x+t.raw,0),x={a:a.join(''),m,raw,C,best,bins:H.map(z=>z.length)};top.push(x);done++;
 }
 top.sort((a,b)=>b.raw-a.raw||a.C-b.C||a.a.localeCompare(b.a));
 return {r,prior:W.reduce((x,y)=>x+y.w,0),hist,hard,done,scans,top:top.slice(0,8)};
}
const out=[run(6),run(7)];console.log(JSON.stringify(out));
