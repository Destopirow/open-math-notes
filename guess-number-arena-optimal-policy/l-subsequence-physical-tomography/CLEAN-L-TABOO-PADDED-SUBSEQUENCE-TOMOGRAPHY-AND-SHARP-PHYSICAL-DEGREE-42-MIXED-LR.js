let outline="65768798",u="56789";
function lang(q,k){let M=new Set([""]);for(let x of q)for(let y of [...M])if(y.length<k&&!y.includes(x))M.add(y+x);return M;}
function census(p){let r={};for(let j=2;j<=4;j++)for(let i=0;i+j<=p.length;i++){let y=p.slice(i,i+j);if(new Set(y).size===j)r[y]=(r[y]||0)+1;}return r;}
function find(q){let M=lang(q,4),A=[...new Set(q)],n=q.length,v=null,leaves=0,E=census(q);function f(p,S,U){if(p.length===n){if(U===u.length&&S.size===M.size&&Object.values(E).every(n=>n===0)){v=p;return true;}return false;}
 if(U+(n-p.length)<u.length)return false;
for(let x of A){let F=new Set(S),ok=true;for(let y of S)if(y.length<4&&!y.includes(x)){let z=y+x;if(!M.has(z)){ok=false;break;}F.add(z);}let R=[2,3,4].filter(j=>p.length>=j-1).map(j=>p.slice(1-j)+x).filter(y=>new Set(y).size===y.length);if(!ok||R.some(y=>!E[y]))continue;for(let y of R)E[y]--;if(f(p+x,F,U+(u[U]===x)))return true;for(let y of R)E[y]++;}}
f("",new Set([""]),0);return v;}
const Q=new Set([outline]);for(let j=0;j<=8;j++)for(let z of "056789")Q.add(outline.slice(0,j)+z+outline.slice(j));let count=0;
for(let q of Q){if(lang(q,5).has(u))continue;count++;let p=find(q);if(p)throw Error(JSON.stringify({q,p,count}));}if(count!==42)throw Error('scope');console.log({count,noMixedCollision:true});