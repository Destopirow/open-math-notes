const H=[4,5,6,7,8,9];function* choose(T,k,p=[]){if(!k){yield p;return;}for(let i=0;i<=T.length-k;i++)yield* choose(T.slice(i+1),k-1,p.concat(T[i]));}
function part(q,t){const A=new Set([...t].slice(1).map((d,i)=>t[i]+d));let c=0,B=[];for(let i=0;i<q.length;i++){if(A.has(q.slice(i,i+2)))c++;else if(c){B.push(c);c=0;}}return B.sort().join(",");}
function sig(q,n){let M=[];for(let i=0;i+n<=q.length;i++){let s=q.slice(i,i+n);if(new Set(s).size===n)M.push(s);}return M.sort().join(",");}
const gcd=(a,b)=>b?gcd(b,a%b):a, good=(m,k)=>{let l=k-m+1;return l===1||gcd(k,l)<l;};let cases=0;
for(const B of choose(H,4)){let [x,y,a,b]=B.map(String),s=x+y,v=s+a+s+b+s,w=s+b+s+a+s;
for(let j=2;j<=3;j++)if(sig(v,j)!==sig(w,j))throw Error("lower census");
if(sig(v,4)===sig(w,4))throw Error("no order4 difference");
let k=H.find(i=>!B.includes(i));let u=a+s+b+[..."0123456789"].filter(d=>d!==String(k)&&!B.includes(+d)).slice(0,k-4).join("");
if(u.length!==k||u.includes(String(k))||new Set(u).size!==k||part(v,u)===part(w,u))throw Error("no actual full-bank separation");
console.log({bank:B,queries:[v,w],target:u,real:[part(v,u),part(w,u)]});cases++;}
let legal=0;
for(const B of choose(H,5)){for(let m=2;m<=4;m++){if(!B.some(k=>good(m,k)))throw Error("no seed layer");
for(const U of choose([0,1,2,3,4,5,6,7,8,9],m))if(!B.some(k=>!U.includes(k)))throw Error("no continuation layer");}legal++;}
if(cases!==15||legal!==6)throw Error("coverage");console.log({checkedTruePairs:cases,bankCertificates:legal});