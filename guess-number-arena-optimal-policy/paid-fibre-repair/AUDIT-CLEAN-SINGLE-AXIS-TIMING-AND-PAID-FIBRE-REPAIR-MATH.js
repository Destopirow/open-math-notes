'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
const alphabet='012345689',A='023',B='4589';
function permutation(d,emit,p=''){if(!d.length){emit(p);return;}for(let i=0;i<d.length;i++)permutation(d.slice(0,i)+d.slice(i+1),emit,p+d[i]);}
function mj(s){let m=0;for(let i=1;i<s.length;i++)if(s.charCodeAt(i-1)>s.charCodeAt(i))m+=i;return m;}
function insert(s,x,m){const T=[];for(let i=0;i<=s.length;i++){const t=s.slice(0,i)+x+s.slice(i);if(mj(t)%m===0)T.push(t);}check(T.length===1,'unique direct gap');return T[0];}
function receipt(t,mode,q,c=0){
 if(mode==='Y')return Array.from(q,x=>Number(t.includes(x))).reduce((a,b)=>a+b,0);
 if(mode==='G'){let v=[0,0];for(let i=0;i<q.length;i++)if(t[i]===q[i])v[Number(i>=c)]++;return v.join(',');}
 if(mode==='R'){let a=[];for(let n=q.length;n>=2;n--){let j=0;for(let s=0;s+n<=q.length;s++)j+=Number(t.includes(q.slice(s,s+n)));a.push(j);}return a.join(',');}
 // Direct subset enumeration over the four literal query positions (not the author's compiler).
 let max=0;for(let mask=1;mask<(1<<q.length);mask++){
  let last=-1,k=0;for(let i=0;i<q.length;i++)if(mask&(1<<i)){let z=t.indexOf(q[i]);if(z<=last){k=-1;break;}last=z;k++;}
  max=Math.max(max,k);
 }return max;
}
function sig(t){const y=receipt(t,'Y','233389');const x=y===5?receipt(t,'R','018698'):receipt(t,'G',(y===3||y===6?'4':'8').repeat(8),3);return JSON.stringify([y,x,receipt(t,'L','0230')]);}
function bump(M,key){M.set(key,(M.get(key)||0)+1);}
const towers=new Set(),mids=new Set(),live=new Set(),forward=new Map(),inverse=new Map();
for(const a of A)for(const d of B)permutation(alphabet.replace(a,'').replace(d,''),t=>{
 check(receipt(t,'Y','023456789')===6&&receipt(t,'Y','0231166')===6,'actual u6 cohort');
 const middle=insert(t,a,8),full=insert(middle,d,9),code=full+'/'+a+d;
 check(!towers.has(code),'insertion unique by actual hole tuple');towers.add(code);mids.add(middle);live.add(full);bump(forward,sig(t));
});
let fullDecks=0,activeDecks=0,midDecks=0,recovered=0;
permutation(alphabet,full=>{
 if(mj(full)%9!==0)return;fullDecks++;let active=false;
 for(const d of B){
   const middle=full.replace(d,'');if(mj(middle)%8!==0)continue;
   midDecks++;active=true;check(mids.has(middle),'true eligible partial deck');
   for(const a of A){
     const key=full+'/'+a+d;check(towers.has(key),'inverse eligibility returns true lifted target');
     const t=middle.replace(a,'');bump(inverse,sig(t));recovered++;
   }
 }
 if(active){check(live.has(full),'true eligible full deck');activeDecks++;}
});
check(fullDecks===40320&&activeDecks===14134&&midDecks===20160&&recovered===60480&&towers.size===60480,'ordered checksum tower');
check(forward.size===26&&inverse.size===26&&Array.from(forward).every(([k,v])=>inverse.get(k)===v),'exact joint physical signature measure');
const vectors=[];
function coeff(a,c,remaining){
 if(c===7){vectors.push(a);return;}
 for(let n=0;n<=remaining;n++)coeff([...a,n],c+1,remaining-n);
}
coeff([],0,9);
const rows=Array.from({length:10},()=>({maxBinaryCoverage:0,allPairs:0,codes:0}));
function bins(a){
 const counts=new Map;
 for(let i=0;i<3;i++)for(let j=3;j<7;j++)bump(counts,a[i]+a[j]);
 return [...counts.values()];
}
for(const a of vectors){
 const w=a.reduce((s,n)=>s+n,0),b=bins(a),r=rows[w];
 r.codes++;r.maxBinaryCoverage=Math.max(r.maxBinaryCoverage,2*b.filter(m=>m===2).length);
 if(b.length===6&&b.every(m=>m===2))r.allPairs++;
}
check(rows[6].maxBinaryCoverage===8&&rows[7].allPairs===0&&rows[8].allPairs>0,'finite minimal pair width');
const literal='233389'; const a=Array.from(A+B,d=>Array.from(literal).filter(x=>x===d).length);
const result={};for(const x of A)for(const y of B)bump({set:(k,n)=>{result[k]=n;},get:k=>result[k]},literal.length-a[(A+B).indexOf(x)]-a[(A+B).indexOf(y)]);
check(JSON.stringify(result)==='{"2":2,"3":2,"4":2,"5":4,"6":2}','literal pair-rich partition');
const minWidth=(n,m=n)=>n.reduce((w,x,i)=>w+x*(m[i]-1)*m.slice(i+1).reduce((a,b)=>a*b,1)/2,0);
check(minWidth([3,4])===18&&minWidth([3,4],[3,2])===8,'nested mean widths');
console.log(JSON.stringify({width:{vectors:vectors.length,full:minWidth([3,4]),sixPair:minWidth([3,4],[3,2]),rows,literal,result},tower:{fullDecks,activeDecks,midDecks,recovered,labels:forward.size,signatures:[...forward].sort()}}));
