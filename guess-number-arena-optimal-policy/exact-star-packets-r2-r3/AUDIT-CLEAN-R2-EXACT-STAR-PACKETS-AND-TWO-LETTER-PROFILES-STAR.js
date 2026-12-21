'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function pop(x){let z=0;for(;x;x&=x-1)z++;return z;}
const h='0',E='123456',ghost='7',X=h+E+ghost,W=Array.from(E,d=>[h+d,d+h]).flat(),ALL=4095;
function actual(t,m,q,c=0){
 if(m==='Y')return Array.from(q,x=>Number(t.includes(x))).reduce((a,b)=>a+b,0);
 if(m==='G'){
   if(q.length===1){check(c===0,'real unary scalar');return Number(t[0]===q[0]);}
   check(c>0&&c<q.length,'real cut');let a=0,b=0;
   for(let p=0;p<2;p++)if(t[p]===q[p]){if(p<c)a++;else b++;}return 10*a+b;
 }
 if(m==='R'){let z=0;for(let i=0;i+1<q.length;i++)z+=Number(t===q.slice(i,i+2));return z;}
 check(m==='L','mode');
 let u=-1;for(let i=0;i<q.length;i++)if(q[i]===t[0]){u=i;break;}
 if(u>=0&&q.indexOf(t[1],u+1)>=0)return 2;
 return Number(u>=0||q.includes(t[1]));
}
const A=new Map();
function sg(B){return B.slice().sort((a,b)=>a-b).join(',');}
function add(r,m,q,c,w=q.length){
 const Z=new Map;
 for(let j=0;j<W.length;j++)Z.set(r[j],(Z.get(r[j])||0)|1<<j);
 if(Z.size<2)return;
 const B=[...Z.values()],k=sg(B);
 if(!A.has(k)||A.get(k).w>w)A.set(k,{m,q,c,w,B});
}
const build=(m,q,c=0)=>add(W.map(t=>actual(t,m,q,c)),m,q,c);
for(const a of X){
 build('G',a);
 for(const b of X){build('G',a+b,1);build('G',a+b+ghost,2);}
}
const afterG=A.size;
// Independent exact word automaton for L: seen leaves, before any later h,
// after the first h, and whether h has occurred. Shortest path by actual words.
const encode=(H,P,F,B)=>H|(P<<1)|(F<<7)|(B<<13);
let front=new Map([[0,'']]),visited=new Set([0]),Lstates=[];
for(let w=1;w<=9;w++){
 const next=new Map;
 for(const [s,q] of front){
  const H=s&1,P=(s>>>1)&63,F=(s>>>7)&63,B=s>>>13;
  for(let x=0;x<=6;x++){
   const k=x?1<<(x-1):0, s2=x?encode(H,P|k,F,B|(H?k:0)):encode(1,P,F|P,B);
   if(visited.has(s2))continue;visited.add(s2);next.set(s2,q+x);
   const v=W.map((_,j)=>{
      const h2=s2&1,seen=(s2>>1)&63,F2=(s2>>7)&63,B2=s2>>13,i=j>>1;
      return h2?1+(((j&1)?F2:B2)>>i&1):(seen>>i&1);
   });
   check(v.every((r,j)=>r===actual(W[j],'L',q+x)),'literal L shortest-edge automaton');
   add(v,'L',q+x,0);
  }
 }
 Lstates.push(next.size);front=next;
}
const afterL=A.size;
function multisets(i,remaining,q){
 if(i===6){if(q)build('Y',q);return;}
 for(let n=0;n<=remaining;n++)multisets(i+1,remaining-n,q+E[i].repeat(n));
}
multisets(0,9,'');const afterY=A.size;
// Direct physical-word BFS for exact R; last letter is retained, no trail theorem used.
const powers=Array.from({length:12},(_,i)=>9**i), Widx=new Map(W.map((t,i)=>[t,i])),ray=Array.from(X,x=>Array.from(X,y=>Widx.has(x+y)?powers[Widx.get(x+y)]:0));
front=new Map();const Rseen=new Set(), reached=new Map([[0,{q:'0',w:1}]]),Rstates=[];
for(let d=0;d<8;d++){front.set(d,String(d));Rseen.add(d);}
Rstates.push(front.size);
for(let w=2;w<=9;w++){
 const next=new Map;
 for(const [state,q] of front){
  const u=state%8,code=(state-u)/8;
  for(let x=0;x<8;x++){
    const d=code+ray[u][x],s=d*8+x;
    if(Rseen.has(s))continue;Rseen.add(s);
    const word=q+x;next.set(s,word);
    if(!reached.has(d)){
      reached.set(d,{w,q:word});
      const v=powers.map(p=>Math.floor(d/p)%9);
      check(v.every((r,i)=>r===actual(W[i],'R',word)),'R shortest reached vector is literal');
      add(v,'R',word,0);
    }
  }
 }
 Rstates.push(next.size);front=next;
}
const afterR=A.size,rv=Array(10).fill(0);
for(const [k,v] of reached)if(k)rv[v.w]++;
let vectors=0,legal=0;
function closedStem(j,left,f,code){
 if(j===12){
  const n=8-left;if(!n)return;vectors++;
  let p=0,q=0;
  for(let i=0;i<6;i++){const a=f[2*i+1]-f[2*i];p+=Math.max(0,a);q-=a;}
  p+=Math.max(0,q);
  const w=p?n+p+Math.max(Math.abs(q)-1,0):n+1;
  if(w<=9){legal++;check(reached.get(code)?.w===w,'direct physical BFS equals earlier finite R star width formula');}
  else check(!reached.has(code),'no missing physical R vector under width nine');
  return;
 }
 for(let a=0;a<=left;a++){f[j]=a;closedStem(j+1,left-a,f,code+a*powers[j]);}
}
closedStem(0,8,[],0);
check([afterG,afterL,afterY,afterR].join(',')==='97,2095,2250,10680'&&legal===reached.size-1,'complete star physical catalogue');
const C=[...A.values()].sort((a,b)=>a.w-b.w),menus=new Map,states=new Map;let cuts=0,one=0,explored=0;
const canonical=Array.from({length:4096},(_,S)=>{
 const p=Array.from({length:6},(_,i)=>(S>>(2*i))&3).sort((a,b)=>a-b);
 return p.reduce((r,x,i)=>r|x<<(2*i),0);
});
function wmin(w,p){for(let a=w;a<=9;a++)if(!(p&(1<<a)))return a;return w;}
function getMenu(S){
 if(menus.has(S))return menus.get(S);
 const map=new Map;
 for(const q of C){
   const H=q.B.map(x=>x&S).filter(Boolean);
   if(H.length<2)continue;
   const k=sg(H);
   if(!map.has(k))map.set(k,{q,H,one:H.filter(x=>!(x&(x-1))).length});
 }
 const out=[...map.values()];menus.set(S,out);return out;
}
function solve(U,b,p,initial=0){
 const S=canonical[U],n=pop(S);
 let best=Math.max(initial,0,b+1-n);
 if(n<=1||b<=1)return best;
 const k=S+'/'+b+'/'+p;if(states.has(k))return states.get(k);
 for(const a of C){
   const w=wmin(a.w,p);if(p&(1<<w))break;
   if(a.B.filter(x=>x&S).length===n){const v=n*(b-1);states.set(k,v);one++;return v;}
 }
 const queue=[];
 for(const a of getMenu(S)){
   const w=wmin(a.q.w,p),f=1+Number(Boolean(p&(1<<w))),bb=b-f;
   if(bb<=0)continue;
   const upper=n*(bb-1)+a.one;
   if(upper>best)queue.push({a,w,bb,upper});
 }
 queue.sort((a,b)=>b.upper-a.upper);
 for(const {a,w,bb,upper} of queue){
   if(upper<=best){cuts++;break;}
   let partial=0,pending=upper,abandoned=false;
   for(const H of a.H){
      const size=pop(H),cap=size===1?bb:size*(bb-1);
      const f=solve(H,bb,p|1<<w);check(f<=cap,'valid exact branch cap');
      pending-=cap;partial+=f;
      if(partial+pending<=best){abandoned=true;break;}
   }
   explored++;if(!abandoned)best=Math.max(best,partial);
 }
 states.set(k,best);return best;
}
let packets=0;
for(const anchor of ['4','5'])for(const [a,d] of ['03','67','89']){
 const q=d+anchor+a+anchor+a+anchor+a+a;
 for(const [i,t] of [anchor+d,d+anchor,a+anchor,anchor+a].entries()){
   const y=Array.from('678899',c=>Number(t.includes(c))).reduce((x,y)=>x+y,0);
   const expected=a==='0'?0:a==='6'?1:2;
   let r=[];for(let k=q.length;k>=2;k--){
     let n=0;for(let j=0;j+k<=q.length;j++)if(t.includes(q.slice(j,j+k)))n++;r.push(n);
   }
   check(y===expected&&r.length===7&&r.slice(0,6).every(x=>x===0)&&r[6]===i,'two literal star words with true public packet allocation');
   packets++;
 }
}
const value=solve(ALL,8,640,72);check(value===72,'full exact suffix value star');
console.log(JSON.stringify({afterG,afterL,afterY,afterR,Lstates,Rstates,rv,vectors,legal,packets,value,states:states.size,menus:menus.size,cuts,one,explored}));
