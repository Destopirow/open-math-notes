// Static exact joint short rebate compiler: exact G/L/Y; safe R by unavoidable length-2 zeros.
function joint(v,r,need=["G","L","Y","R"]){
 const F=[1];for(let i=1;i<=9;i++)F[i]=F[i-1]*i;
 const A=[],short=[],E=[];let union=0;
 for(let s=0;s<1024;s++){
  let k=0,h=0;for(let x=0;x<10;x++)if(s&(1<<x)){k++;h+=v[x]}
  if(k>5||h!==r||(s&(1<<k)))continue;
  if(k<=1){short.push({s,k,w:F[9-k]});union|=s;}
  else{E.push({s,k,w:F[9-k],mass:F[k]*F[9-k]});union|=s;}
 }
 const D=[...Array(10).keys()].filter(i=>union>>i&1),ghost=[...Array(10).keys()].find(i=>!(union>>i&1));
 const Z=[],best={},wins={};
 for(const a of need){best[a]=new Float64Array(10);wins[a]=[];}
 const act=ghost===undefined?D:[...D,ghost];
 const empty=short.some(x=>x.k===0), yshort=new Set(short.filter(x=>x.k===1).map(x=>Math.log2(x.s)));
 const rb=(a,b)=>Math.max(0,11*a-4*b);
 function own(mode,w,a,q,c){if(a>best[mode][w]){best[mode][w]=a;wins[mode][w]={q,c}}}
 if(need.includes("G")){
  const H=new Float64Array(1024*6);
  for(const {s,k,w} of E){
   for(let t=s;;t=(t-1)&s){let n=t.toString(2).replaceAll("0","").length;
    for(let j=0;j<=k;j++)H[6*t+j]+=F[k-n]*w;
    if(t===0)break;
   }
  }
  const q=[],K=Array.from({length:6},()=>new Float64Array(6)),Q=Array.from({length:6},()=>[]);
  for(let d=1;d<=5;d++){
   function f(){
    if(q.length===d){
     let e0=H[0],deltas=[0,0,0,0,0];
     for(let p=1;p<1<<d;p++){
      let M=0,hi=0,n=0,ok=true;
      for(let z=p;z;z&=z-1){let i=Math.log2(z&-z),x=q[i];if(M&1<<x){ok=false;break;}M|=1<<x;hi=i+1;n++;}
      if(!ok)continue;const u=H[M*6+hi]*(n&1?-1:1);
      if(!u)continue;e0+=u;
      for(let z=p;z;z&=z-1)deltas[Math.log2(z&-z)]-=u;
     }
     const f=yshort.has(q[0])?40320:0,c0=empty?362880:yshort.size>Number(f>0)?40320:0;
     let g=rb(c0,e0),e1=0;
     for(let c=1;c<=d;c++){e1+=deltas[c-1];let z=g+rb(f,e1);
      if(z>K[d][c]){K[d][c]=z;Q[d][c]=q.join("");}}
     return;
    }for(const x of act){q.push(x);f();q.pop();}
   }f();
  }
  for(let w=1;w<=9;w++){let d=Math.min(w,5);for(let c=1;c<=Math.max(1,w-1);c++){let a=Math.min(c,d);own("G",w,K[d][a],Q[d][a],w===1?0:c);}}
 }
 if(need.includes("L")){
  for(let j=union;;j=(j-1)&union){
   if(j||ghost!==undefined){
    const p=j.toString(2).replaceAll("0","").length;
    let c=0;
    for(const x of yshort)if(j&(1<<x)){c=40320;break;}
    const z=empty?362880:[...yshort].some(x=>!(j&(1<<x)))?40320:0;
    let e0=0,active=[];
    for(const {s,k,mass} of E){let t=s&j;if(!t)e0+=mass;else {let d=t.toString(2).replaceAll("0","").length;active.push([t,d,mass/F[d]]);}}
    for(let a=j;;a=(a-1)&j){
     let d=a.toString(2).replaceAll("0","").length;
     if(p+d<=9){let e1=0;for(const [t,n,w] of active)if(n===1||!(t&a))e1+=w;
      const n=rb(z,e0)+rb(c,e1),B=D.filter(x=>a&(1<<x)).join(""),C=D.filter(x=>(j^a)&(1<<x)).join("");
      for(let w=Math.max(1,p+d);w<=9;w++)own("L",w,n,B+C+B,0);
     }
     if(!a)break;
    }
   }
   if(!j)break;
  }
 }
 if(need.includes("Y")){
  const q=new Uint8Array(10);
  function f(i,left){
   if(i===D.length){
    const m=9-left;if(!m&&ghost===undefined)return;const C=new Float64Array(10),E0=new Float64Array(10);
    if(empty)C[0]=362880;
    for(const x of yshort)C[q[x]]=Math.max(40320,C[q[x]]);
    for(const {s,mass} of E){let a=0;for(let T=s;T;T&=T-1)a+=q[Math.log2(T&-T)];E0[a]+=mass;}
    const z=C.reduce((a,b,j)=>a+rb(b,E0[j]),0),word=D.map(x=>String(x).repeat(q[x])).join("");
    for(let w=Math.max(1,m);w<=(ghost===undefined?m:9);w++)own("Y",w,z,word,0);
    return;
   }
   for(let z=0;z<=left;z++){q[D[i]]=z;f(i+1,left-z);}
  }f(0,9);
 }
 if(need.includes("R")){
  const T2=E.filter(x=>x.k===2).reduce((z,x)=>z+x.mass,0),c=empty?362880:yshort.size?40320:0;
  for(let w=1;w<=9;w++)best.R[w]=rb(c,Math.max(0,T2-5040*(w-1)));
 }
 return {r,union,best:Object.fromEntries(need.map(x=>[x,Array.from(best[x])])),wins,E:E.length,short:short.length};
}
