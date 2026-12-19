/* Self-contained finite verification for the specified rank-seven inner-carrier branch. */
const R=[...Array(32).keys()], base=[0,1,2,4,8,16], rem=R.filter(i=>!base.includes(i));
const cases=[[132,132,140],[132,198,74],[132,70,202],[132,103,169],[132,136,136],[198,70,136],[198,103,103],[264,70,70],[132,132,70,70]], wanted=new Set(cases.flat());function pc(x){let k=0;while(x){x&=x-1;k++}return k}
function sum(a,b){let r=0;while(b){let p=31-Math.clz32(b&-b),l=a;while(l){let v=31-Math.clz32(l&-l);r|=1<<(p^v);l&=l-1}b&=b-1}return r}
let tot=0,special=0,ztot=0,nonempty=Array(9).fill(0),bad=0;
for(let ai=0;ai<rem.length;ai++)for(let aj=ai+1;aj<rem.length;aj++){
tot++;
let A=base.concat(rem[ai],rem[aj]), trans=R.map(u=>A.map(a=>a^u)), m=trans.map(a=>a.reduce((x,k)=>x|1<<k,0)), D=new Map(),cnt=new Uint8Array(32);
function add(k,U){let span=1;for(let u of U)span=sum(span,1|1<<u);if(!D.has(k))D.set(k,new Set);D.get(k).add(span)}
let U=[0];
function walk(i,p){let n=U.length,k=n*33+pc(p);if(wanted.has(k)){cnt.fill(0);for(let u of U)for(let v of trans[u])cnt[v]++;if(!cnt.some(x=>x===4||x>5))add(k,U)}if(n===6)return;for(let j=i;j<32;j++){U.push(j);walk(j+1,p^m[j]);U.pop()}}
walk(1,m[0]);
if(D.has(70)){special++;
let tab=new Map(), zeroA=[];function halves(start,L,p,ones,twos,bits){if(L.length===4){let row={L:L.slice(),ones,twos,bits};if(!tab.has(p))tab.set(p,[]);tab.get(p).push(row);if(L[0]===0)zeroA.push([p,row]);return}
for(let j=start;j<=28+L.length;j++){let v=m[j];if(v&twos)continue;L.push(j);halves(j+1,L,p^v,ones|v,twos|(v&ones),bits|1<<j);L.pop()}}
halves(0,[],0,0,0,0);let found=new Set;for(let [p,A] of zeroA)for(let B of tab.get(p)){if((A.bits&B.bits)||(A.ones&B.twos)||(A.twos&B.ones))continue;let key=A.bits|B.bits;if(!found.has(key)){found.add(key);add(264,A.L.concat(B.L))}}
ztot+=found.size;
}
for(let i=0;i<cases.length;i++){let cs=cases[i];if(cs.some(k=>!D.has(k)))continue;nonempty[i]++;let seen=new Set([1]);for(let k of cs){let out=new Set;for(let a of seen)for(let b of D.get(k))out.add(sum(a,b));seen=out}for(let a of seen)if(pc(a)>=(cs.length===3?32:16))bad++}
}
if(tot!==325||special!==90||ztot!==2250||nonempty.join()!=="175,10,90,0,0,0,0,90,90"||bad)throw Error("584 carrier five");console.log({tot,special,ztot,nonempty,bad});
