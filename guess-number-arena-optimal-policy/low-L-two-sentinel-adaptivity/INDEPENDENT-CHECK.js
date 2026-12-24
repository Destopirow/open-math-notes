function auditLowExit(backends){
const fact=[1];for(let i=1;i<=9;i++)fact.push(fact[i-1]*i);
function lis(a){let t=[];for(let x of a){let j=0;while(j<t.length&&t[j]<x)j++;t[j]=x}return t.length}
function lcs(a,b){let mask=Array(10).fill(0);for(let i=0;i<b.length;i++)mask[b[i]]|=1<<i;let t=0;for(let v of a){let x=t|mask[v];t=x&~(x-((t<<1)|1))}let n=0;for(;t;t&=t-1)n++;return n}
function engine(w){let b=8,paid=new Set([8,9]),support=new Set(w),adj=new Set(w.slice(1).map((x,i)=>10*w[i]+x)),calls=0;
function ask(m,q,c=0){if(!q.length||q.length>9||m==="G"&&(c<=0||c>=q.length))throw Error("illegal physical query");b=Math.max(0,b-(paid.has(q.length)?2:1));paid.add(q.length);calls++;
if(m==="Y")return q.reduce((s,x)=>s+Number(support.has(x)),0);
if(m==="L")return lcs(w,q);
if(m==="G"){let p=[0,0];q.forEach((v,i)=>{if(v===w[i])p[i<c?0:1]++});return p}
if(m==="R"){let r=0,z=[];for(let i=0;i<q.length;i++){if(i+1<q.length&&adj.has(10*q[i]+q[i+1]))r++;else if(r){z.push(r);r=0}}return z.sort((a,b)=>a-b).join(",")}
throw Error("mode")}
function pad(q,k){let v=q.length;while(v<=9&&paid.has(v))v++;if(v>9)v=q.length;return q.concat(Array(v-q.length).fill(k))}
function stop(g){if(g===null)return 0;if(g.length!==w.length)throw Error("guess len");return g.every((x,i)=>x===w[i])?b:-1}
return {ask,pad,stop,paid,get b(){return b},get calls(){return calls}}}
function play(w,r,ell){let E=engine(w),S=new Set(),k;
const type=E.ask("Y",r<=5?[0,1,1,2,2,2,2]:r===6?[0,1,1]:[0]);
if(type%2)S.add(0);
k=r+(type%2);
if(ell===2&&S.has(0))return 0;
if(r<=6&&(type&2))S.add(1);
if(r<=5&&(type&4))S.add(2);
let avail=Array.from({length:9},(_,i)=>i+1).filter(x=>x!==k&&(r<=5?x>2:r===6?x>1:true));
function pair(a,b){let n=E.ask("Y",E.pad([a,b,b],k));if(n&1)S.add(a);if(n&2)S.add(b)}
function remain(){return r-[...S].filter(x=>x!==0).length}
if(r<=5){pair(avail[0],avail[1]);pair(avail[2],avail[3]);let u=remain();if(u===2){S.add(avail[4]);S.add(avail[5])}else if(u===1)S.add(E.ask("Y",E.pad([avail[4]],k))?avail[4]:avail[5]);else if(u!==0)throw Error("remaining")}
else if(r===6){for(let i=0;i<6;i+=2)pair(avail[i],avail[i+1]);if(remain()===1)S.add(avail[6]);else if(remain()!==0)throw Error("remain6")}
else if(r===8)avail.forEach(x=>S.add(x));
else{let ws=[0,0,0,0,1,1,2,3],q=avail.flatMap((x,i)=>Array(ws[i]).fill(x)),abs=7-E.ask("Y",E.pad(q,k)),C=avail.filter((_,i)=>ws[i]===abs);if(C.length>1){let Q=C.flatMap((x,i)=>Array(i).fill(x)),cnt=C.length*(C.length-1)/2-E.ask("Y",E.pad(Q,k));C=[C[cnt]]}avail.filter(x=>x!==C[0]).forEach(x=>S.add(x))}
if(S.size!==w.length||w.some(x=>!S.has(x)))throw Error("actual support");
if(ell===2){let names=[...S].sort((a,b)=>a-b),B=backends[names.includes(9)?1:0],extra=E.paid.has(1)?1:0,res=B.res.find(x=>x.extra===extra),paid=[...E.paid].reduce((z,x)=>z|(1<<x),0);if(res.b!==E.b||res.p!==paid)throw Error("backend fees");let tree=res.tree,map=s=>[...s].map(x=>x==='5'?k:names[Number(x)]);
while(tree.q){let q=tree.q,reply=E.ask(q.m,map(q.w),q.c);tree=tree.map[String(reply)];if(!tree)throw Error("missing branch")}
return E.stop(tree.g===null?null:map(tree.g))}
let C=[...S].filter(x=>x!==0&&x!==9).sort((a,b)=>b-a),T=[...S].filter(x=>x===0||x===9);
if(T.length===0)return E.stop(C);
if(T.length===1){let z=E.ask("G",E.pad([T[0],...C],k),1),t=z[0]+z[1],j=t===k?0:k-t-1,g=C.slice();g.splice(j,0,T[0]);return E.stop(g)}
let z=E.ask("G",E.pad([...C,k,k],k),C.length),p=z[0]+z[1],q=Array(k).fill(k);q[p]=0;for(let i=p+1;i<k;i++)if(i>=2)q[i]=C[i-2];let v=E.pad(q,k),fee=E.paid.has(v.length)?2:1;if(E.b<=fee){if(E.b+1>2*(k-1-p)){let g=C.slice();g.splice(p,0,0);g.push(9);return E.stop(g)}return 0}
let t=E.ask("G",v,p+1),p2=k-1-t[1],a=t[0]?0:9,bb=a===0?9:0,idx=0,g=[];for(let i=0;i<k;i++)g.push(i===p?a:i===p2?bb:C[idx++]);return E.stop(g)
}
let total=0,groups=new Map,raw=0,score=0,win=0,wrong=0,winRaw=0,zero=0;
for(let k=0;k<=9;k++){let avail=Array.from({length:10},(_,i)=>i).filter(x=>x!==k),w=[];function go(used){if(w.length===k){total++;let r=k-Number(w.includes(0)),ell=lis(w.filter(x=>x>=1&&x<=8));if(!(r>=4&&ell===1||r===5&&ell===2)){zero++;return}let wt=fact[9-k],s=play(w,r,ell),key=r+","+ell,x=groups.get(key)||{key,words:0,raw:0,score:0,win:0,wrong:0,zero:0,winRaw:0};x.words++;x.raw+=wt;x.score+=s*wt;raw+=wt;score+=s*wt;if(s>0){win++;winRaw+=wt;x.win++;x.winRaw+=wt}else if(s<0){wrong++;x.wrong++}else{zero++;x.zero++}groups.set(key,x);return}
for(let x of avail)if(!(used>>x&1)){w.push(x);go(used|1<<x);w.pop()}}
go(0)}
return {words:total,raw,score,win,wrong,zero,winRaw,groups:[...groups.values()].sort((a,b)=>a.key.localeCompare(b.key))}}

if(typeof require!=="undefined"&&require.main===module){let f=require('fs'),p=require('path');console.log(JSON.stringify(auditLowExit(JSON.parse(f.readFileSync(p.join(__dirname,'BACKEND-RESULTS.json'),'utf8'))),null,2))}
