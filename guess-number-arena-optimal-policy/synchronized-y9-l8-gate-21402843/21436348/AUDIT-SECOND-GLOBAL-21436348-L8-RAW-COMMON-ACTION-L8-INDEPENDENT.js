// Static mathematics only. Supply old pinned base text and parsed candidate summary. No external code runners.
function B(base,expect){
 const G=[0,5765760,6209280,6226560,6053760,6168960,6320640,6257280,5765760];
 const gate=21430001000000n, C=new Map;
 const mark='group.push([q,Number(v/D)]);';if(base.split(mark).length!==2)throw Error('pin');
 const head=base.slice(0,base.indexOf('const TAX=660000n,GAIN=[]')); 
 const hx=new Function(head+';return {histL,canon}')();
 let dep=base.replace(mark,'cb(q,r,v,X,rest-(GAIN[r]??0n));');
 new Function('cb','console',dep)((q,r,v,X,R)=>{if(C.has(q))throw Error('duplicate');C.set(q,{r,v,X,R})},{log:()=>{}});
 let all=[];function shape(s,a){if(s.length===8){all.push(s);return;}for(let j=0;j<=a;j++)shape(s+j,Math.max(j+1,a));}shape('',0);
 if(C.size!==4140||all.length!==4140||all.some(q=>!C.has(q)))throw Error('RGS coverage');
 const counts=new Map(), masks=new Set(), records=[];let lo=0n;
 const F=[1];for(let k=1;k<=9;k++)F[k]=k*F[k-1];const comb=(n,k)=>k<0||k>n?0:F[n]/F[k]/F[n-k];
 const hm=new Map;
 function literal(word){
  if(hm.has(word))return hm.get(word);
  const a=[...word].map(Number),r=a.length?Math.max(...a)+1:0,b=Array(r).fill(0),tab=Array.from({length:r+1},()=>Array(word.length+1).fill(0));
  for(let p=0;p<a.length;p++)b[a[p]]|=1<<p;
  function walk(av,s,l){let bits=s,n=0;while(bits){bits&=bits-1;n++;}tab[l][n]++;for(let x=av;x;x&=x-1){let bit=x&-x,k=31-Math.clz32(bit),v=b[k]|s;walk(av-bit,v&~(v-((s<<1)|1)),l+1);}}
  walk((1<<r)-1,0,0);
  const pred=F.map((f,k)=>Array.from({length:word.length+1},(_,l)=>tab.reduce((s,row,j)=>s+row[l]*comb(9-r,k-j)*f/F[j],0)));
  if(pred.some((row,k)=>row.reduce((a,b)=>a+b)!==F[9]/F[9-k]))throw Error('physical mass');
  if(JSON.stringify(pred)!==JSON.stringify(hx.histL(word)))throw Error('literal '+word);
  hm.set(word,pred);return pred;
 }
 for(let q of all){
  let {r,v,X,R}=C.get(q),shift=60000n*BigInt(6975360-G[r]);v-=shift;R-=shift;
  if(r<=4&&v>lo)lo=v;
  if(v<gate)continue;
  const cl=[...q].map(Number);const canon=a=>{const m=new Map;return a.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)}).join('')};
  const H=[literal(q),...Array.from({length:r},(_,i)=>literal(canon(cl.filter(x=>x!==i))))];
  let top=Array(r+2).fill(0n);for(let j=r;j>=1;j--)top[j]=top[j+1]+X[j].map((x,k)=>x-X[0][k]).reduce((a,b)=>a>b?a:b);
  const init=R+X[0].reduce((a,b)=>a+b),p=Array(10).fill(0);
  let n=0;function visit(j,free,v){if(v+top[j]<gate)return;
    if(j>r){n++; records.push(q+':'+p.join(''));for(let o=0;o<=8;o++){const h=p.map((m,k)=>H[m][k][o]??0);if(h.some(Boolean))masks.add(h.join());}return;}
    for(let f=free;f;f&=f-1){const b=f&-f,k=31-Math.clz32(b);p[k]=j;visit(j+1,free-b,v+X[j][k]-X[0][k]);p[k]=0;}
  }visit(1,1023,init);if(!n)throw Error('max without named list '+q);counts.set(q,n);
 }
 let exp=new Map(expect.groups.map(([q,[n]])=>[q,n]));if(exp.size!==counts.size||[...exp].some(([q,n])=>counts.get(q)!==n))throw Error('named shapes');
 if(new Set(records).size!==records.length||records.length!==expect.count||masks.size!==expect.cells)throw Error('census');
 return {patterns:C.size,groups:counts.size,named:records.length,rows:hm.size,mixed:masks.size,rankLo:String(lo),counts:[...counts].sort((a,b)=>a[0].localeCompare(b[0]))};
}
module.exports=B;