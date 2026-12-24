// Self-authored pure mathematical check. No external program.
const sum=(a,b)=>a.map((v,i)=>v+b[i]);
function compile(N,r,J,ban,gqs,yqs,D){
 // J=-1 no sentinel, else insert symbol 0 before projected slot J (zero-based).
 // labels descending 1..N, value index i=N+1-name.
 const m=2*gqs.length+yqs.length;
 const zero=Array(m).fill(0);
 const g=(j,i)=>{let a=zero.slice(),p=j+(J>=0&&j>J?1:0),name=N+1-i;
 for(let q=0;q<gqs.length;q++){let [w,c]=gqs[q];if(w[p-1]===name)a[2*q+(p>c?1:0)]=1;}return a;};
 const y=i=>{let a=zero.slice(),name=N+1-i;for(let q=0;q<yqs.length;q++)a[2*gqs.length+q]=yqs[q].filter(v=>v===name).length;return a;};
 const init=zero.slice();if(J>=0){for(let q=0;q<gqs.length;q++){let[w,c]=gqs[q];if(w[J]===0)init[2*q+(J+1>c?1:0)]++;}for(let q=0;q<yqs.length;q++)init[2*gqs.length+q]=yqs[q].filter(v=>v===0).length;}
 // expiry based on global index and projected positions. D bounds nonzero G marks.
 let states=new Map(),peak=0;const put=(map,i,A,B,v,c)=>{let key=JSON.stringify([i,A,B,v]);map.set(key,(map.get(key)||0n)+c);};
 put(states,0,[],[],init,1n);
 for(let t=1;t<=r;t++){
 let next=new Map();for(let[key,c]of states){let[i,A0,B0,v]=JSON.parse(key);for(let I=i+1;I<=N-r+t;I++){if(N+1-I===ban)continue;
 for(let va of [0,1])for(let pa of [0,1]){
 // 0=A,1=B. B at this position must be old.
 if(pa===1&&B0.length===0)continue;
 let A=A0.slice(),B=B0.slice(),w=sum(v,y(I));
 if(pa===0)A.push(t);if(va===0){let j=A.shift();if(j===undefined)continue;if(j)w=sum(w,g(j,I));}
 if(pa===1){let u=B.shift();if(u)w=sum(w,g(t,u));}if(va===1)B.push(I);
 if(A.length!==B.length)throw Error('height');
 // A will match a later value index at least I+1. B will match slot >=t+1.
 A=A.map(j=>j&&I+1-j<=D?j:0);B=B.map(u=>u&&t+1-u<=D?u:0);
 put(next,I,A,B,w,c);
 }
 }}states=next;peak=Math.max(peak,states.size);}
 let out=new Map();for(let[key,c]of states){let[i,A,B,v]=JSON.parse(key);if(A.length===0)out.set(v.join(','),(out.get(v.join(','))||0n)+c);}
 return {out,peak};
}
const gqs=[[[9,8,7,6,5,4,3,2,1],4],[[8,8,6,6,4,4,2,2,0],3],[[9,7,7,5,5,3,3],2]],yqs=[[1,1,2,5],[0,3,7]];
// For each insertion slot, all actual G marks satisfy |global value rank - projected position|<=2.
let expected=new Map(),total=0;
function lis(w){let a=[];for(let x of w){let j=a.findIndex(v=>v>=x);if(j<0)a.push(x);else a[j]=x;}return a.length;}
function label(w){let ans=[];for(let [q,c]of gqs){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===w[i]){if(i<c)a++;else b++;}ans.push(a,b);}for(let q of yqs)ans.push(q.filter(x=>w.includes(x)).length);return ans.join(',');}
function add(map,k,c){map.set(k,(map.get(k)||0n)+c);}
function rec(w,k,used){if(w.length===k){let p=w.filter(v=>v!==0),ell=lis(p);if(ell===2){let key=p.length+':'+k+':'+label(w);add(expected,key,1n);total++;}return;}for(let i=0;i<=9;i++)if(i!==k&&!(used>>i&1))rec(w.concat(i),k,used|1<<i);}
for(let k=0;k<=9;k++)rec([],k,0);
let actual=new Map(),peak=0,rows=[];
for(let r=2;r<=9;r++)for(let k of [r,r+1])if(k<=9){let subtotal=0n;for(let J of k===r?[-1]:Array.from({length:k},(_,j)=>j)){let a=compile(9,r,J,k,gqs,yqs,2);peak=Math.max(peak,a.peak);for(let[key,c]of a.out){add(actual,r+':'+k+':'+key,c);subtotal+=c;}
// Subtract exactly decreasing projection (LIS=1) with same unknown support and sentinel slot.
function sub(i,w){if(w.length===r){let u=w.slice();if(J>=0)u.splice(J,0,0);add(actual,r+':'+k+':'+label(u),-1n);subtotal--;return;}for(let j=i;j>=1;j--)if(j!==k)sub(j-1,w.concat(j));}sub(9,[]);
}rows.push({r,k,count:Number(subtotal)});}
let errors=0;for(let key of new Set([...expected.keys(),...actual.keys()]))if((expected.get(key)||0n)!==(actual.get(key)||0n))errors++;
// Full support Catalan counts, no observed moments, D=0.
let stress=[];for(let n of [10,30,100]){let a=compile(n,n,-1,0,[],[],0);let c=[...a.out.values()].reduce((x,y)=>x+y,0n),cat=1n;for(let j=1;j<=n;j++)cat=cat*BigInt(n+j)/BigInt(j);cat/=BigInt(n+1);if(c!==cat)throw Error('Catalan');stress.push({n,count:String(c),peak:a.peak});}
const result={total,expectedKeys:expected.size,actualNonzero:[...actual.values()].filter(v=>v!==0n).length,errors,peak,rows,stress};
if(errors)throw Error(JSON.stringify(result));
console.log(JSON.stringify(result));

// Check exact full-support blind family on every native n,h, including true n=8 support.
const blindRows=[];for(let n=2;n<=9;n++)for(let h=1;2*h<=n;h++){let seen=new Set();for(let b=0;b<2**(n-2*h);b++){let U=Array.from({length:n-2*h},(_,i)=>b>>i&1),V=[...Array(h).fill(1),...U,...Array(h).fill(0)],P=[...Array(h).fill(0),...U,...Array(h).fill(1)],A=[],B=[];let ref=Array.from({length:n},(_,i)=>n-i);if(n===8)ref=[9,7,6,5,4,3,2,1];for(let i=0;i<n;i++)(V[i]?B:A).push(ref[i]);let word=P.map(c=>(c?B:A).shift());if(lis(word)!==2||word.some((x,j)=>Math.abs(ref.indexOf(x)-j)<h))throw Error('blind');seen.add(word.join(','));}if(seen.size!==2**(n-2*h))throw Error('duplicate blind');blindRows.push([n,h,seen.size]);}console.log(JSON.stringify(blindRows));

// Stronger Motzkin excursion blind-family certificate, independent of the transfer.
const catalanBlind=[];for(let n=2;n<=9;n++)for(let h=1;2*h<=n;h++){let m=n-2*h,words=new Set(),ref=Array.from({length:n},(_,i)=>n-i);if(n===8)ref=[9,7,6,5,4,3,2,1];function go(V,P,H){if(V.length===m){if(H!==0)return;let v=[...Array(h).fill(1),...V,...Array(h).fill(0)],p=[...Array(h).fill(0),...P,...Array(h).fill(1)],A=[],B=[];for(let i=0;i<n;i++)(v[i]?B:A).push(ref[i]);let w=p.map(c=>(c?B:A).shift());if(lis(w)!==2||w.some((x,j)=>Math.abs(ref.indexOf(x)-j)<h))throw Error('Motzkin blind');let key=w.join('');if(words.has(key))throw Error('Motzkin duplicate');words.add(key);return;}for(let a of [0,1])for(let b of [0,1])if(H+a-b>=0)go(V.concat(a),P.concat(b),H+a-b);}go([],[],0);let c=1n,q=m+1;for(let j=1;j<=q;j++)c=c*BigInt(q+j)/BigInt(j);c/=BigInt(q+1);if(c!==BigInt(words.size))throw Error('Motzkin Catalan');catalanBlind.push([n,h,words.size]);}console.log(JSON.stringify(catalanBlind));
