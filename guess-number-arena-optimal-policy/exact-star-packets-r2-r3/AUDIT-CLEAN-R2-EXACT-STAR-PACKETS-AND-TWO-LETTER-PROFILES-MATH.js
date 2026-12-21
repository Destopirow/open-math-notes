'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
const alphabet='0123456789';
function perm(s,fn,p=''){if(!s.length){fn(p);return;}for(let i=0;i<s.length;i++)perm(s.slice(0,i)+s.slice(i+1),fn,p+s[i]);}
function choose(s,k,fn,p=''){if(!k){fn(p);return;}for(let i=0;i<=s.length-k;i++)choose(s.slice(i+1),k-1,fn,p+s[i]);}
function words(al,n,fn,q=''){if(q.length)fn(q);if(q.length<n)for(const d of al)words(al,n,fn,q+d);}
function pairs(s){return Array.from(s).flatMap(x=>Array.from(s).filter(y=>y!==x).map(y=>x+y));}
function actualL(t,q){
 // Direct scan for the literal distinct-letter subsequence (not endpoint arithmetic) in pair case,
 // or separate strict LIS of target positions for the physical length-three fixture.
 if(t.length===2){
   let a=false;
   for(const x of q){if(x===t[1]&&a)return 2;if(x===t[0])a=true;}
   return Number(a||q.includes(t[1]));
 }
 const p=Array.from(q,x=>t.indexOf(x)), L=[];let best=0;
 for(let i=0;i<p.length;i++){
    let z=0;
    if(p[i]>=0){z=1;for(let j=0;j<i;j++)if(p[j]>=0&&p[j]<p[i])z=Math.max(z,L[j]+1);}
    L.push(z);best=Math.max(best,z);
 }
 return best;
}
function actualG(t,q,c){
 if(q.length===1){check(c===0,'unary no cut');return Number(t.startsWith(q));}
 let a=0,b=0;for(let i=0;i<Math.min(t.length,q.length);i++)if(t[i]===q[i]){if(i<c)a++;else b++;}return 10*a+b;
}
function Lcalc(al,n){
 const P=pairs(al),M=new Map;let total=0;
 words(al,n,q=>{
   total++;const k=P.map(t=>actualL(t,q)).join('');
   if(!M.has(k)||M.get(k).length>q.length)M.set(k,q);
 });
 return {P,M,total};
}
const L=Lcalc('0123',8), examples=[];
function lp(word,pl){
 const P=pairs(pl);return P.map(t=>actualL(t,word)).join('');
}
function Lwidth(word,pl){
 const P=pairs(pl),profile=lp(word,pl);
 const V=[...new Set(word)],adj=(x,y)=>profile[P.indexOf(x+y)]==='2'&&profile[P.indexOf(y+x)]==='2';
 const T=new Set();
 for(const x of V){
   const H=V.filter(y=>y!==x&&adj(x,y));
   if(H.every(y=>H.every(z=>y===z||adj(y,z))))T.add([x,...H].sort().join(''));
 }
 return 2*V.length-T.size;
}
for(const [k,q] of L.M){
   const w=Lwidth(q,'0123');check(w===q.length&&lp(q,'0123')===k,'finite all n=4 minima and simplicial twins');
}
const P5='0102132434',ME='10213243', want=lp(P5,'01234'), overlap=[];
for(const [i,t] of pairs('01234').entries())if(t[0]<t[1]&&want[i]==='2'&&want[pairs('01234').indexOf(t[1]+t[0])]==='2')overlap.push(t);
let shorter=0,shortChecked=0;
words('01234',7,q=>{shortChecked++;if(lp(q,'01234')===want)shorter++;});
check(L.total===87380&&L.M.size===305&&overlap.join(',')==='01,12,23,34'&&lp(ME,'01234')===want&&!shorter&&Lwidth(P5,'01234')===8,'true P5 counterexample has width eight not seven');
const R0=pairs('012'),R=new Map;let rwords=0;
function rp(q){return R0.map(w=>{
 let n=0;for(let i=0;i+2<=q.length;i++)n+=Number(q.slice(i,i+2)===w);return n;
});}
words('0123',8,q=>{rwords++;const s=rp(q).join(',');if(!R.has(s)||R.get(s).length>q.length)R.set(s,q);});
function trailer(counts){
 const d=[0,0,0],P=[0,1,2],E=counts.reduce((s,n)=>s+n,0),U=new Set;
 if(!E)return 1;
 const top=x=>{while(P[x]!==x)x=P[x];return x;};
 for(let i=0;i<6;i++)if(counts[i]){
   const [a,b]=Array.from(R0[i],Number);U.add(a);U.add(b);
   d[a]+=counts[i];d[b]-=counts[i];P[top(a)]=top(b);
 }
 const T=new Map;
 for(const x of U){const j=top(x);T.set(j,(T.get(j)||0)+Math.max(d[x],0));}
 return E+1+2*([...T.values()].reduce((s,n)=>s+Math.max(1,n),0)-1);
}
for(const [key,q] of R)check(trailer(key.split(',').map(Number))===q.length,'finite complete-directed R shortest trailed width');
check(rwords===87380&&R.size===426,'exact small R profile count');
const short=pairs('03456789'),long=[],longS=[];
choose('02456789',2,S=>{longS.push('1'+S);perm('1'+S,t=>long.push(t));});
check(short.length===56&&long.length===168&&longS.length===28,'actual r2 type sets');
function separated(m,q,c){
 const S=short.map(t=>m==='G'?actualG(t,q,c):actualL(t,q)),T=long.map(t=>m==='G'?actualG(t,q,c):actualL(t,q));
 return !T.some(v=>S.includes(v));
}
let Gtested=0,Gpositive=0;
for(const a of alphabet){
 Gtested++;check(!separated('G',a,0),'actual unary first cannot type-separate');
 for(const b of alphabet){
  Gtested++;check(!separated('G',a+b,1),'actual width2 cannot type-separate');
  for(const d of alphabet){
   for(const [q,v] of [[a+b+d,1],[a+b+d,2],[a+b+d+'0',3]]){
    const yes=a+b+d==='111',seps=separated('G',q,v);
    check(yes===seps,'real all possible first-three G slots/cuts threshold');
    Gtested++;Gpositive+=Number(seps);
   }
  }
 }
}
const incidence=Math.max(...pairs(alphabet).map(e=>longS.filter(s=>Array.from(e,x=>s.includes(x)).every(Boolean)).length));
check(incidence===7&&8*incidence<28*3&&short.length>8,'actual R arc incidence prevents type separation');
let Ltested=0,Lallowed=0,Lrank={};
words('12',9,q=>{
 Ltested++;
 check(separated('L',q,0)===q.includes('1'),'real L residual is exactly words over 1/2 containing1');
 if(!q.includes('1'))return;
 Lallowed++;
 const n=long.filter(t=>actualL(t,q)===2).length;
 Lrank[n]=(Lrank[n]||0)+1;
 const a=actualL('12',q)===2?1:0,b=actualL('21',q)===2?1:0;
 check(n===21*(a+b),'actual separated L long rank counts');
});
check([0,21,42].every(n=>Lrank[n]>0),'all actual L rank archetypes');
function sums(n){
 const W=Array.from({length:10},()=>({max:-1,n:0,eg:null}));
 function rec(a,least,left){
   if(a.length===n){
      const w=9-left;if(!w)return;
      const H=Array(10).fill(0);
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)H[a[i]+a[j]]++;
      const x=H.filter(v=>v===1).length;
      W[w].n++;
      if(x>W[w].max){W[w].max=x;W[w].eg=a;}
      return;
   }
   for(let x=least;x<=Math.floor(left/(n-a.length));x++)rec(a.concat(x),x,left-x);
 }
 rec([],0,9);return W.slice(1);
}
const e7=sums(7),e8=sums(8);
check([e7,e8].every(T=>T.map(v=>v.max).join(',')==='0,1,1,1,1,2,3,3,3'),'actual pair-sum isolated supports under width9');
let starMax=0;
function starWeights(a,least,left){
 if(a.length===7){
   const H=new Map;
   for(const x of a)H.set(x,(H.get(x)||0)+1);
   starMax=Math.max(starMax,[...H.values()].filter(x=>x===1).length);return;
 }
 for(let w=least;w<=Math.floor(left/(7-a.length));w++)starWeights(a.concat(w),w,left-w);
}
starWeights([],0,9);check(starMax===3,'true seven-partner star at most three isolated weights for physical width9');
const caps=[18,30,42].map(x=>(56*5+6)*5040+(168*5+x)*720);
check(caps.join(',')==='2059200,2067840,2076480','conditional type-separated support-Y architecture caps');
const tightened=[18,18+3*starMax,18+6*starMax].map(x=>(56*5+6)*5040+(168*5+x)*720);
check(tightened.join(',')==='2059200,2065680,2072160','strict seven-partner refinement');
console.log(JSON.stringify({profile:{L:{tested:L.total,count:L.M.size},R:{tested:rwords,count:R.size},P5:{word:P5,minWord:ME,shortChecked,shorter,overlap}},type:{Gtested,Gpositive,Rincidence:incidence,Ltested,Lallowed,Lrank,e7,e8,starMax,caps,tightened}}));
