'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
const alphabet='0123456789';
function f(n){return n<2?1:n*f(n-1);}
function sets(s,n,doIt,a=''){
 if(!n){doIt(a);return;}
 for(let i=0;i<=s.length-n;i++)sets(s.slice(i+1),n-1,doIt,a+s[i]);
}
function perms(s,doIt,a=''){
 if(!s.length){doIt(a);return;}
 for(let i=0;i<s.length;i++)perms(s.slice(0,i)+s.slice(i+1),doIt,a+s[i]);
}
const Y=(s,q)=>Array.from(q).reduce((a,d)=>a+Number(s.includes(d)),0);
function G(s,q,c=0){
 if(q.length===1){check(c===0,'unary physical G syntax has no cut');return Number(s.startsWith(q));}
 check(c>0&&c<q.length,'real cut');
 const z=[0,0];for(let i=0;i<Math.min(s.length,q.length);i++)if(s[i]===q[i])z[Number(i>=c)]++;return z;
}
let supports=[];
for(let k=0;k<=9;k++)sets(alphabet.replace(String(k),''),k,s=>supports.push(s));
let down=10,paid=0,steps=[];
function record(m,q,c,r,count){
 const b=1<<q.length,fee=paid&b?2:1;
 down=Math.max(0,down-fee);paid|=b;steps.push({m,q,c,r,count,fee,down,paid});
}
for(const [q,y] of [['023456789',4],['0235',4],['146789',0]]){
 supports=supports.filter(s=>Y(s,q)===y);record('Y',q,0,y,supports.reduce((n,s)=>n+f(s.length),0));
}
let S=[];for(const s of supports)perms(s,t=>S.push(t));
S=S.filter(t=>G(t,'44354',2).join(',')==='0,2');record('G','44354',2,[0,2],S.length);
for(const w of [2,3,7,8]){
 const q='4'.repeat(w);S=S.filter(t=>Y(t,q)===0);record('Y',q,0,0,S.length);
}
check(S.join(',')==='0235,2035'&&down===2&&paid===1020&&steps.every(t=>t.fee===1),'actual reachable state');
const branches=S.map(t=>({actual:G(t,'0'),command:'S '+t,score:1,fee:1}));
check(branches.map(x=>x.actual).join(',')==='1,0','true scalar prefix response');
console.log(JSON.stringify({steps,S,branches,corrected:2,counterfactualNoUnary:1}));
