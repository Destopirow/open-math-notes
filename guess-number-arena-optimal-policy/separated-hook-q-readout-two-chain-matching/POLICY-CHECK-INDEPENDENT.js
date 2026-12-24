// Independent literal native policy replay; position-based LCS and combination masks.
// Static abstract rules only; no evaluator sources.
const fact=[1];for(let i=1;i<=9;i++)fact[i]=i*fact[i-1];
const result={words:0,tot:0,correct:0,wrong:0,zero:0,queryCounts:0,rows:[]},branches=new Map,entrance=new Map,groups=new Map;
const pos=new Int8Array(10),word=[];
function LIS(v){let a=[];for(let x of v){let i=0;while(i<a.length&&a[i]<x)i++;a[i]=x}return a.length}
function scoreL(t,q){return LIS(q.filter(x=>t[x]>=0).map(x=>t[x]))}
function lit(t,m,q,cut){if(m==='Y')return q.reduce((s,x)=>s+(t[x]>=0),0);if(m==='L')return scoreL(t,q);let a=0,b=0;for(let j=0;j<q.length;j++)if(t[q[j]]===j){if(j<cut)a++;else b++}return a+','+b}
function subsets(A,k){let out=[];for(let m=0;m<1<<A.length;m++){let v=A.filter((a,i)=>m>>i&1);if(v.length===k)out.push(v)}return out}
function merge(A,B){let n=A.length+B.length,all=[];for(let m=0;m<1<<n;m++){let a=0,b=0,t=[];for(let j=0;j<n;j++){if(m>>j&1)t.push(A[a++]);else t.push(B[b++])}if(a===A.length&&b===B.length)all.push(t)}return all}
function position(t){let p=new Int8Array(10).fill(-1);t.forEach((x,i)=>p[x]=i);return p}
function same(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i])}
function rsk(w){let A=[];for(let x of w){for(let i=0;;i++){if(!A[i]){A[i]=[x];break}let j=0;while(j<A[i].length&&A[i][j]<x)j++;if(j===A[i].length){A[i].push(x);break}let y=A[i][j];A[i][j]=x;x=y}}return A}
function policy(){
 let bal=10,used=0,key='outside',calls=0;
 function ask(m,q,cut=0,k=null){q=q.slice();if(k!==null){let w=q.length;while(w<=9&&(used>>w&1))w++;if(w<=9)while(q.length<w)q.push(k)}if(q.length<1||q.length>9||m==='G'&&(cut<1||cut>=q.length))throw Error('illegal');bal=Math.max(0,bal-(used>>q.length&1?2:1));used|=1<<q.length;calls++;return lit(pos,m,q,cut)}
 function finish(g){let score=g===null||!bal?0:same(g,word)?bal:-1;return {key,score,calls}}
 let r=ask('Y',[1,2,3,4,5,6,7,8,9]);if(r===0)return finish([]);
 let a=ask('L',[0,1,2,3]),b=ask('L',[9,8,7,6,5,4]);if(a+b!==r+1||r+1>9||a===0)return finish(null);
 let k=r+1,Q=Array.from({length:10},(_,i)=>i).filter(x=>x!==k);if(ask('L',Q)!==a)return finish(null);key=k+','+a+','+b;if(k!==word.length)throw Error('inferred length');if(k>=7)return finish(null);
 let L=[1,2,3].filter(x=>x!==k),H=[4,5,6,7,8,9].filter(x=>x!==k);
 function choose(A,n){let S=subsets(A,n);if(S.length===1)return S[0];function filter(V,wt){let q=[];V.forEach((x,i)=>{for(let j=0;j<wt[i];j++)q.push(x)});let z=ask('Y',q,0,k);S=S.filter(s=>s.reduce((v,x)=>v+(V.includes(x)?wt[V.indexOf(x)]:0),0)===z)}
 let w=A.length===6?[0,0,0,1,2,4]:A.length===5?(n===1||n===4?[0,0,1,2,3]:[0,0,1,2,4]):A.map((_,i)=>i);filter(A,w);
 while(S.length>1){let Z=A.filter(x=>S.some(t=>t.includes(x))&&S.some(t=>!t.includes(x)));filter(Z,Z.map((_,i)=>i))}
 if(S.length!==1)throw Error('support');return S[0]}
 if(k===3&&a===2&&b===1){let [l,z]=ask('G',[0,0,1],1,k).split(',').map(Number),d=z-(l?0:1)===1?1:2,x=choose(H,1)[0];return finish(l?[0,x,d]:[x,0,d])}
 if(k===4&&a===2&&b===2){let B=choose(H,2).reverse();let[l,z]=ask('G',[B[0],0,4,1],2,k).split(',').map(Number),where=l===0?0:l===2?1:2,d=z===1?1:ask('Y',[2],0,k)?2:3;B.splice(where,0,0);return finish([...B,d])}
 let B=choose(H,b).reverse(),A=[0,...choose(L,a-1)],last=A.pop(),targets=merge(A,B).map(t=>[...t,last]);if(targets.length===1)return finish(targets[0]);
 let p=A.length,q=B.length,names=[...A,...B],code,cut;if(p===1||q===1){code=p===1?names:[...B,...A];cut=1}else if(p===2&&q===2){code=[names[0],names[0],names[1],names[3]];cut=1}else if(p===2&&q===3){code=[names[2],names[0],names[0],names[1],names[4]];cut=2}else if(p===3&&q===2){code=[names[0],names[1],names[0],names[1],names[2]];cut=2}else throw Error('pattern');
 code.push(k);let z=ask('G',code,cut,k),t=targets.filter(w=>lit(position(w),'G',code,cut)===z); // added padding is forbidden, so G identical
 if(t.length===1)return finish(t[0]);if(t.length!==2)throw Error('split');if(bal<2)return finish(null);
 let pair;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if(t[1].indexOf(t[0][i])>t[1].indexOf(t[0][j]))pair=[t[0][i],t[0][j]];let l=ask('L',pair,0,k);t=t.filter(w=>scoreL(position(w),pair)===l);if(t.length!==1)throw Error('L split');return finish(t[0])
}
for(let k=0;k<=9;k++){pos.fill(-1);word.length=0;function go(mask){if(word.length===k){result.words++;let raw=fact[9-k];let lo=word.filter(x=>x<4),hi=word.filter(x=>x>=4);
 // entrance equivalence checked independently on every literal word using real query labels
 let R=word.reduce((s,x)=>s+(x>0),0),la=scoreL(pos,[0,1,2,3]),lb=scoreL(pos,[9,8,7,6,5,4]);let ent=la+lb===R+1&&scoreL(pos,Array.from({length:10},(_,i)=>i).filter(x=>x!==k))===la;
 let structural=k>0&&pos[0]>=0&&word.at(-1)<4&&lo.every((x,i)=>!i||x>lo[i-1])&&hi.every((x,i)=>!i||x<hi[i-1]);if(ent!==structural)throw Error('entrance equivalence');
 if(ent){let key=k+','+la+','+lb,o=entrance.get(key)||{key,target:0,raw:0,supports:new Set};let sp=word.slice().sort((a,b)=>a-b).join('');o.target++;o.raw+=raw;o.supports.add(sp);entrance.set(key,o);let group=groups.get(k+';'+sp)||{k,A:lo,B:hi,words:[]};group.words.push(word.slice());groups.set(k+';'+sp,group);let want=[lo,...hi.slice().reverse().map(x=>[x])];if(JSON.stringify(rsk(word))!==JSON.stringify(want))throw Error('P')}
 let o=policy(),z=branches.get(o.key)||{branch:o.key,words:0,raw:0,score:0,win:0,wrong:0,zero:0};z.words++;z.raw+=raw;z.score+=o.score*raw;result.tot+=o.score*raw;result.queryCounts+=o.calls;if(o.score>0){z.win++;result.correct++}else if(o.score<0){z.wrong++;result.wrong++}else{z.zero++;result.zero++}branches.set(o.key,z);return}
 for(let x=0;x<10;x++)if(x!==k&&!(mask>>x&1)){pos[x]=word.length;word.push(x);go(mask|1<<x);word.pop();pos[x]=-1}}
 go(0)}
function choose(n,k){return fact[n]/(fact[k]*fact[n-k])}
result.rows=[...branches.values()];let gains=[];
result.entrance=[...entrance.values()].map(o=>{let[k,a,b]=o.key.split(',').map(Number),m=choose(k-1,b),s=o.supports.size;let z={key:o.key,target:o.target,raw:o.raw,supports:s,Q:m,neutralFree:s*fact[9-k]*Math.max(0,6-m)};if(o.target!==s*m)throw Error('class count');if(k<=6&&m>1){let v=branches.get(o.key);gains.push({branch:o.key,raw:o.raw,score:v.score,neutral:z.neutralFree,gain:v.score-z.neutralFree,win:v.win,zero:v.zero})}return z});
result.gains=gains;result.groups=groups.size;console.log(JSON.stringify(result,null,2))