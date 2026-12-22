
function check(base,old,M) {
const G=[0,5765760,6209280,6226560,6053760,6168960,6320640,6257280,5765760], gate=21441001000000n;
function once(s,a,b){if(s.split(a).length!==2)throw Error(a);return s.replace(a,b);}
let A=[];
base=once(base,"group.push([q,Number(v/D)]);","HOOK(q,r,v,X,rest-(GAIN[r]??0n));");
new Function("HOOK","console",base)((q,r,v,X,C)=>A.push({q,r,v,X,C}),{log:()=>{}});
let live=[],sp=new Set(),lo=0n;
for(let {q,r,v,X,C} of A){
 if(sp.has(q))throw Error("dup");sp.add(q);
 let deb=60000n*BigInt(6975360-G[r]),B=gate+deb;
 if(r<=4&&v-deb>lo)lo=v-deb;if(v<B)continue;
 if(r<=4)throw Error("bad rank4");
 let p=Array(10).fill(0),DS=[];
 for(let i=0;i<10;i++)DS.push(I(10).map(k=>X[i<=r?i:0][k]));
 function rec(k,used,s){
  if(k===r){let zz=s+C;for(let i=0;i<10;i++)if(!p[i])zz+=X[0][i];if(zz>=B)live.push([q,p.slice(),zz]);return;}
  for(let i=0;i<10;i++)if(!p[i]){p[i]=k+1;rec(k+1,used|1<<i,s+X[k+1][i]);p[i]=0;}
 } rec(0,0,0n);
}
if(A.length!==4140||live.length!==8302)throw Error("counts "+A.length+" "+live.length);
let literal=new Set;function shape(s,k){if(s.length===8){literal.add(s);return;}for(let j=0;j<=k;j++)shape(s+j,Math.max(k,j+1));}shape('',0);if(literal.size!==4140||[...sp].some(x=>!literal.has(x)))throw Error('RGS');let pop=x=>{let n=0;for(;x;x&=x-1)n++;return n}, F=[1];for(let i=1;i<=9;i++)F.push(i*F[i-1]);
let S=[];for(let i=1;i<1024;i++){let k=pop(i);if(k>=2&&k<=5&&!(i>>k&1))S.push([i,k]);}
const query=[];
function arr(p,left){if(p.length===10){let width=9-left;if(width&&width!==8&&new Set(p.filter((_,i)=>i!==1)).size>=3){
let y=new Uint8Array(1024);for(let z=1;z<1024;z++){let low=z&-z;y[z]=y[z^low]+p[Math.log2(low)];}query.push([p,y]);
}return;}for(let j=0;j<=left;j++)arr([...p,j],left-j);}
arr([],9);
function score(I0,r,E) {
 let eligible=I(10).filter(x=>x!==1&&(r?!!(I0>>x&1):!(I0>>x&1)));
 let live=S.filter(([mask])=>{let j=pop(mask&I0);return r?j&&!E.some(v=>(mask&v)===v):!j;}).map(([mask,k])=>[mask,4*F[k]*F[9-k]/F[pop(mask&I0)]]);
 let hi=r?887040:4435200;
 for(let [a,y] of query){let ls=0;for(let x of eligible)ls|=1<<a[x];if(!r)ls|=1;
 let v=pop(ls)*443520+(!r?3548160:0);if(v<=hi)continue;
 let C=I(10).map(i=>ls>>i&1?(!r&&!i?3991680:443520):0);
 for(let [m,w]of live){let j=y[m],u=Math.min(C[j],w);C[j]-=u;v-=u;if(v<=hi)break;}
 if(v>hi)hi=v;
 }return hi;
}
let memo=new Map;
let calc=(q,p)=>{
 let raw=[...q].map(x=>p.indexOf(+x+1)),normal=new Map,free=[0,6,7,8,9],w=raw.map(x=>{if(x>=1&&x<=5)return x;if(!normal.has(x))normal.set(x,free[normal.size]);return normal.get(x);});
 let I0=w.reduce((s,x)=>s|1<<x,0),E=[];
 let names=[...new Set(w)];
 for(let [i,x]of names.entries())for(let y of names.slice(i+1))
  if(w.some((z,a)=>z===x&&w.slice(a+1).includes(y))&&w.some((z,a)=>z===y&&w.slice(a+1).includes(x)))E.push((1<<x)|(1<<y));
 E.sort((a,b)=>a-b);
 function mem(r){let key=r+":"+I0+":"+(r?E.join():"");if(!memo.has(key))memo.set(key,score(I0,r,E));return memo.get(key);}
 return mem(0)+mem(1);
};
const keys=(q,p)=>q+":"+p.join(), known=new Map(old.map(([q,p,g,v])=>[keys(q,p),[g,v]])), expect=new Map(M.map(([q,p,g,v])=>[keys(q,p),[g,v]]));let peak=0n,pv=0n,sh=new Set,oldn=0,newn=0;
for(let [q,p,base] of live){let k=keys(q,p),g=calc(q,p),v=base-60000n*BigInt(6975360-g),z=(known.has(k)?known:expect).get(k);if(z?.[0]!==g||z?.[1]!==String(v))throw Error('mismatch '+k);if(known.has(k)){oldn++;if(v>pv)pv=v;}else{newn++;sh.add(q);if(v>peak)peak=v;}}
return {patterns:sp.size,named:live.length,old:oldn,new:newn,shapes:sh.size,rankLo:String(lo),newPeak:String(peak),oldPeak:String(pv),qWidth:query.length};}
const I=n=>Array.from({length:n},(_,i)=>i);
module.exports=check;