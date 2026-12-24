// Complete true replay of separated-hook diagnostic architecture; pure static rules.
const N=9;function fac(k){let a=1;for(let i=2;i<=k;i++)a*=i;return a}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let i=1;i<=b.length;i++)e[i]=x===b[i-1]?d[i-1]+1:Math.max(d[i],e[i-1]);d=e}return d[b.length]}
function lab(w,q){if(q.m==='Y')return [...q.w].reduce((a,x)=>a+w.includes(x),0);if(q.m==='L')return lcs(w,q.w);let l=0,r=0;for(let i=0;i<q.w.length;i++)if(w[i]===q.w[i]){if(i<q.c)l++;else r++}return l+','+r}
function comb(A,k){if(!k)return [[]];if(A.length<k)return [];return [...comb(A.slice(1),k-1).map(x=>[A[0],...x]),...comb(A.slice(1),k)]}
function shuf(A,B){if(!A.length)return [B.join('')];if(!B.length)return [A.join('')];return [...shuf(A.slice(1),B).map(w=>A[0]+w),...shuf(A,B.slice(1)).map(w=>B[0]+w)]}
function pat(p,q){if(p===1||q===1){let a=Array.from({length:p},(_,i)=>i),b=Array.from({length:q},(_,i)=>p+i);return {q:[...(p===1?a:b),...(p===1?b:a)],c:1}}
if(p===2&&q===2)return {q:[0,0,1,3],c:1};
if(p===2&&q===3)return {q:[2,0,0,1,4],c:2};
if(p===3&&q===2)return {q:[0,1,0,1,2],c:2};
return null}
let rows=new Map,tot=0,words=0,correct=0,wrong=0,zero=0,queryCounts=0;
function play(w,kActual){let b=10,p=0,branch='outside',h=[];
 function ask(m,q,c=0,pad=false,k=undefined){if(pad){let w0=q.length;let z=-1;for(let i=w0;i<=9;i++)if(!(p>>i&1)){z=i;break}if(z<0)z=w0;q+=String(k).repeat(z-w0)}let fee=p>>q.length&1?2:1;p|=1<<q.length;b=Math.max(0,b-fee);let a={m,w:q,c};let z=lab(w,a);h.push({...a,z,b,fee});queryCounts++;return z}
 function S(g){if(!b||g===null){zero++;return {score:0,branch,h}}if(g===w){correct++;return {score:b,branch,h}}wrong++;return {score:-1,branch,h}}
 let r=ask('Y','123456789');if(r===0)return S('');
 let a=ask('L','0123'),c=ask('L','987654');if(a+c!==r+1)return S(null);
 let k=r+1;if(k>9||a===0)return S(null);
 let q=Array.from({length:10},(_,i)=>i).filter(i=>i!==k).join('');
 if(ask('L',q)!==a)return S(null);branch=k+','+a+','+c;
 if(k!==kActual||!w.includes('0'))throw Error('true length');
 if(k>=7)return S(null);
 let allA=['1','2','3'].filter(x=>+x!==k),allB=['4','5','6','7','8','9'].filter(x=>+x!==k);
 function Ycode(A,weights){let z=A.map((x,i)=>x.repeat(weights[i])).join('');if(!z.length)throw Error('empty code');return ask('Y',z,0,true,k)}
 function chooseSupport(A,h){let C=comb(A,h);if(C.length===1)return C[0];
 let weights=A.length===6?[0,0,0,1,2,4]:A.length===5?(h===1||h===4?[0,0,1,2,3]:[0,0,1,2,4]):A.map((_,i)=>i);
 let z=Ycode(A,weights);C=C.filter(s=>s.reduce((v,x)=>v+weights[A.indexOf(x)],0)===z);
 while(C.length>1){let varying=A.filter(x=>C.some(s=>s.includes(x))&&C.some(s=>!s.includes(x))); // all ambiguity here from equal weight group
 let weights2=varying.map((_,i)=>i),z2=Ycode(varying,weights2);C=C.filter(s=>s.reduce((v,x)=>v+(varying.includes(x)?weights2[varying.indexOf(x)]:0),0)===z2)}
 if(C.length!==1)throw Error('support decoder');return C[0]}
 function finish(A,B,t){let M=shuf(A.slice(0,-1),B).map(s=>s+A.at(-1));if(t)return S(t);if(M.length===1)return S(M[0]);let pat0=pat(A.length-1,B.length);if(!pat0)throw Error('missing pattern');let names=[...A.slice(0,-1),...B],z=pat0.q.map(i=>names[i]??String(k)).join('')+String(k);
 let l=ask('G',z,pat0.c,true,k);M=M.filter(s=>lab(s,{m:'G',w:z,c:pat0.c})===l);if(M.length===1)return S(M[0]);if(M.length!==2)throw Error('unexpected fan');
 if(b<2)return S(null);let x,y;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)if(M[1].indexOf(M[0][i])>M[1].indexOf(M[0][j])){x=M[0][i];y=M[0][j]}
 let q2=x+y,z2=ask('L',q2,0,true,k);M=M.filter(s=>lcs(s,q2)===z2);if(M.length!==1)throw Error('pair split');return S(M[0])}
 // Real joint Q+support decisions on k3 and k4 a2.
 if(k===3&&a===2&&c===1){let z=ask('G','001',1,true,k).split(',').map(Number),first=z[0]===1,d=String(z[1]-(first?0:1)===1?1:2);
 let B=chooseSupport(allB,1);return S(first?'0'+B[0]+d:B[0]+'0'+d)}
 if(k===4&&a===2&&c===2){let B=chooseSupport(allB,2).reverse(),x=B[0];
 let z=ask('G',x+'041',2,true,k).split(',').map(Number),qpos=z[0]===0?0:z[0]===2?1:2,d=z[1]===1?'1':ask('Y','2',0,true,k)?'2':'3';
 let T=B.slice();T.splice(qpos,0,'0');return S(T.join('')+d)}
 let B=chooseSupport(allB,c).reverse(),A=['0',...chooseSupport(allA,a-1)];
 return finish(A,B)
}
for(let k=0;k<=9;k++){function go(w,m){if(w.length===k){words++;let o=play(w,k),wt=fac(9-k),key=o.branch;
 let z=rows.get(key)||{branch:key,words:0,raw:0,score:0,win:0,wrong:0,zero:0,example:null};z.words++;z.raw+=wt;z.score+=o.score*wt;tot+=o.score*wt;if(o.score>0)z.win++;else if(o.score<0)z.wrong++;else z.zero++;if(!z.example&&key!=='outside')z.example={w,h:o.h,score:o.score};rows.set(key,z);
 return}for(let x=0;x<10;x++)if(x!==k&&!(m>>x&1))go(w+x,m|1<<x)}go('',0)}
let out={words,tot,correct,wrong,zero,queryCounts,rows:[...rows.values()]};console.log(JSON.stringify(out,null,2))