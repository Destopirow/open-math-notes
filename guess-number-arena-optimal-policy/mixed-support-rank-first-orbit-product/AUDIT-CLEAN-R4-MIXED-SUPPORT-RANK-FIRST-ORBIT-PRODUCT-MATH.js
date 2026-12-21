'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function perm(s,fn,p=''){if(!s.length){fn(p);return;}for(let i=0;i<s.length;i++)perm(s.slice(0,i)+s.slice(i+1),fn,p+s[i]);}
function choose(s,k,fn,p=''){if(!k){fn(p);return;}for(let i=0;i<=s.length-k;i++)choose(s.slice(i+1),k-1,fn,p+s[i]);}
function pop(b){let z=0;for(;b;b&=b-1n)z++;return z;}
function queriesABC(n,abc,fn,w=''){
 if(w.length===n){fn(w);return;}for(const x of abc)queriesABC(n,abc,fn,w+x);
}
function input(C){
 const S=[],O='345';
 choose(O,4-C.length,P=>{perm(C+P,t=>S.push(t));});
 return S.sort();
}
function actual(t,m,q,c=0){
 if(m==='Y'){let v=0;for(const x of q)v+=Number(t.includes(x));return v;}
 if(m==='G'){
   if(q.length===1){check(c===0,'real unary no cut');return Number(t[0]===q[0]);}
   check(c>0&&c<q.length,'real strict cut');
   let a=0,b=0;for(let i=0;i<Math.min(t.length,q.length);i++)if(t[i]===q[i]){if(i<c)a++;else b++;}
   return 10*a+b;
 }
 if(m==='L'){
  const p=Array.from(q,x=>t.indexOf(x)), L=[];let ans=0;
  for(let i=0;i<p.length;i++){
    let n=0;if(p[i]>=0){n=1;for(let j=0;j<i;j++)if(p[j]>=0&&p[j]<p[i])n=Math.max(n,L[j]+1);}
    L.push(n);ans=Math.max(ans,n);
  }
  return ans;
 }
 check(m==='R','known action');
 let a=0;
 for(let w=q.length;w>=2;w--){
   let n=0;for(let i=0;i+w<=q.length;i++)if(t.includes(q.slice(i,i+w)))n++;
   a=16*a+n;
 }
 return a;
}
function sortN(a){return a.slice().sort((x,y)=>x<y?-1:x>y?1:0);}
function key(a){return sortN(a).join(',');}
function features(T){
 const F=new Map;
 for(let i=0;i<T.length;i++)for(let n=2;n<=4;n++)for(let j=0;j+n<=4;j++){
  const q=T[i].slice(j,j+n);if(!F.has(q))F.set(q,[]);F.get(q).push(i);
 }
 return F;
}
function fastR(q,T,F){
 const v=new Uint16Array(T.length);
 for(let n=2;n<=4;n++)for(let k=0;k+n<=q.length;k++){
  const d=F.get(q.slice(k,k+n));if(d)for(const e of d)v[e]+=16**(n-2);
 }
 return v;
}
function family(C){
 const T=input(C),B=T.map((_,i)=>1n<<BigInt(i)),E='0123456',F=features(T),A=new Map();
 const pool=C+'345';let enumerated=0;
 function add(m,q,c=0){
    enumerated++;
    const v=m==='R'?fastR(q,T,F):T.map(t=>actual(t,m,q,c)),children=new Map();
    for(let i=0;i<T.length;i++)children.set(v[i],(children.get(v[i])??0n)|B[i]);
    if(children.size<2)return;
    const P=[...children.values()],k=key(P);
    const W=q.length;
    if(!A.has(k)||A.get(k).w>W)A.set(k,{m,q,c,w:W,P});
 }
 for(const x of E)add('G',x);
 for(let w=2;w<=4;w++)queriesABC(w,E,q=>{for(let c=1;c<w;c++)add('G',q,c);});
 queriesABC(4,E,q=>add('G',q+'6',4));
 // Enumerate all compositions of optional multiplicities; known terms are constant for Y.
 for(let a=0;a<=9;a++)for(let b=0;b<=9-a;b++)for(let c=0;c<=9-a-b;c++)if(a+b+c)add('Y','3'.repeat(a)+'4'.repeat(b)+'5'.repeat(c));
 function ord(w){
  if(w.length>=2){add('R',w);add('L',w);}
  if(w.length<6)for(const d of pool)if(w.length<3||!w.includes(d))ord(w+d);
 }
 ord('');
 const moves=[...A.values()];
 return {T,B,F,moves,enumerated};
}
function trueGroups(T,B,m,q,c){
 let H=new Map;
 for(let i=0;i<T.length;i++){const a=actual(T[i],m,q,c);H.set(a,(H.get(a)??0n)|B[i]);}
 return H;
}
function wrap(C){
 const {T,B,F,moves,enumerated}=family(C), ids=new Map(T.map((t,i)=>[t,i])), maps=[];
 perm(C,a=>perm('345',b=>{
  const g=new Map([...Array.from(C,(x,i)=>[x,a[i]]),...Array.from('345',(x,i)=>[x,b[i]])]);
  const image=T.map(t=>B[ids.get(Array.from(t,x=>g.get(x)??x).join(''))]);
  maps.push({target:a+'/'+b,image});
 }));
 function directSet(P,g){
  let x=0n;for(let i=0;i<T.length;i++)if(P&B[i])x|=g.image[i];return x;
 }
 const can=new Map();
 function rep(P){
  if(can.has(P))return can.get(P);
  const I=maps.map(m=>directSet(P,m));const R=I.reduce((v,s)=>s<v?s:v,I[0]);
  for(const s of I)can.set(s,R);
  return R;
 }
 const profiles=new Set(),bare=new Map();
 for(const a of moves){
    const s=key(a.P.map(rep));profiles.add(a.w+'/'+s);
    bare.set(s,Math.min(bare.get(s)??Infinity,a.w));
 }
 let witness=null;
 if(C.length===3){
    const x=trueGroups(T,B,'G','0110',1),y=trueGroups(T,B,'G','0110',3);
    check(key([...x.values()].map(rep))===key([...y.values()].map(rep)),'two literal width4 G same child multiset');
    const yKey=key([...y.values()]);
    const blocks=Array.from(x.values());
    const global=maps.filter(m=>key(blocks.map(Z=>directSet(Z,m)))===yKey);
    check(global.length===0,'no named support-group relabeling transports whole partition');
    const to=new Map(y), pairs=[];
    for(const [a,S] of x){
      const entry=[...to].find(([b,Z])=>rep(S)===rep(Z));check(entry,'actual matching multiset');
      const [b,Z]=entry;const g=maps.find(m=>directSet(S,m)===Z);check(g,'explicit truthful child relabeling');
      to.delete(b);pairs.push({a,b,size:pop(S),g:g.target});
    }
    const sizes=pairs.map(a=>a.size).sort((a,b)=>a-b);
    check(sizes.join(',')==='6,12,12,18,24','five-child exact canonical sizes');
    witness={sizes,pairs,global:global.length};
 }
 // Fixed one-bank question after the first actual width3 G. Another action
 // can stop immediately or actually pay and stop; wrong guesses are included.
 function once(q){
  const A=trueGroups(T,B,'G',q,1),p=904,b=6;
  const perSupport=new Map;
  for(const t of T){
    const s=Array.from(t).sort().join(''),k=actual(t,'G',q,1);
    let H=perSupport.get(s);if(!H){H={};perSupport.set(s,H);}H[k]=(H[k]||0)+1;
  }
  const scores=[];
  for(const [r,S] of A){
     let best=Math.max(0,b+1-pop(S)), chosen=null;
     for(const g of moves){
        let w=g.w;while(w<=9&&(p&1<<w))w++;if(w>9)w=g.w;
        const bb=b-1-Number(Boolean(p&1<<w));
        let z=0;
        for(const x of g.P){const n=pop(x&S);if(n)z+=Math.max(0,bb+1-n);}
        if(z>best){best=z;chosen=[g.m,g.q,g.c,w];}
     }
     scores.push({r,n:pop(S),v:best,q:chosen});
  }
  return {q,perSupport:[...perSupport],after:scores,score:scores.reduce((a,x)=>a+x.v,0)};
 }
 const h1=once('001'),h2=once('010');
 const wanted='{"0":10,"1":6,"2":2,"10":4,"11":2}';
 check([...h1.perSupport,...h2.perSupport].every(([_,H])=>JSON.stringify(H)===wanted),'same true labelled histogram in each latent support');
 check(h1.score===(C.length===3?95:113)&&h2.score===(C.length===3?87:109),'exact finite same-bank one-more question score asymmetry');
 let liftCount=0;
 for(const t of T)for(const d of C)for(let w=2;w<=9;w++){
   check(actual(t,'G',d,0)*10===actual(t,'G',d.padEnd(w,'6'),1),'legal first-slot unary lift preserving events');liftCount++;
 }
 let joint=null;
 if(C.length===2){
    const H=trueGroups(T,B,'G','0501',2),x=H.get(21);check(x,'real G0501 joint response exists');
    const witness=T.filter((_,i)=>Boolean(B[i]&x));check(witness.every(t=>t[0]==='0'&&t[1]==='5'&&t[3]==='1'),'real joint response forces optional positional witness');
    joint=witness;
 }
 return {C,worlds:T.length,bank:moves.length,enumerated,withWidth:profiles.size,bareWidthDominance:bare.size,witness,h1,h2,liftCount,joint};
}
const A=wrap('012'),B=wrap('01');
check(A.bank===11689&&B.bank===5519&&A.withWidth===837&&B.withWidth===759,'exact frozen equal-minimum-width orbit profiles');
const W=[];perm('0123',t=>W.push(t));const F4=features(W),S=Array(10).fill(0),mode={G:Array(10).fill(0),L:Array(10).fill(0),R:Array(10).fill(0)},arities={G:0,L:0,R:0};
function cap(m,q,c=0){
 const h=new Map;
 const list=m==='R'?fastR(q,W,F4):W.map(t=>actual(t,m,q,c));
 for(const y of list)h.set(y,(h.get(y)||0)+1);
 let n=0;for(const v of h.values())if(v===1)n++;
 S[q.length]=Math.max(S[q.length],n);mode[m][q.length]=Math.max(mode[m][q.length],n);arities[m]++;
}
for(const d of '01234')cap('G',d);
for(let w=2;w<=5;w++)queriesABC(Math.min(w,4),'01234',p=>{
 const q=p.padEnd(w,'4');for(let c=1;c<w;c++)cap('G',q,c);
});
function reps(q,n,r){
 if(q.length>=2)cap(r?'R':'L',q);
 if(q.length===9)return;
 for(let i=0;i<=Math.min(3,n);i++)reps(q+i,Math.max(n,i+1),r);
 if(r&&!q.endsWith('4'))reps(q+'4',n,r);
}
reps('',0,false);reps('',0,true);
const fresh=Math.max(...S.slice(1,7)),reuse=Math.max(...S);
check(fresh===4&&reuse===6,'corrected physical upper on known-four singleton hypotheses');
const supportFirst={S,mode,enumerated:arities,fresh,reuse,upperFresh:24*(6-2)+fresh,upperReused:24*(6-3)+reuse,perCell:3*Math.max(24*(6-2)+fresh,24*(6-3)+reuse)};
console.log(JSON.stringify({A,B,supportFirst}));
