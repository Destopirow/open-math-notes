(()=>{function perms(a,fn,p=''){if(a.length===0)fn(p);else for(let i=0;i<a.length;i++)perms(a.slice(0,i)+a.slice(i+1),fn,p+a[i]);}
function lis(a){let L=[];for(let i=0;i<a.length;i++)L[i]=1+Math.max(0,...L.slice(0,i).filter((_,j)=>a[j]<a[i]));return Math.max(0,...L)}
function lcs(a,b){let l=Array(b.length+1).fill(0);for(let x of a){let n=[0];for(let j=0;j<b.length;j++)n.push(x===b[j]?l[j]+1:Math.max(n[j],l[j+1]));l=n}return l.at(-1)}
let out={};for(let m=2;m<=9;m++){let n=0;perms('012345678'.slice(0,m),s=>{let a=[...s].map(Number),A=a.map((x,i)=>lis(a.slice(0,i).filter(y=>y<x))+1),B=a.map((x,i)=>lis(a.slice(i+1).filter(y=>y>x))+1),h=Math.max(...A),v=A.map((x,i)=>x+B[i]===h+1),f=A.map((x,i)=>v[i]&&A.filter((y,j)=>y===x&&v[j]).length===1);for(let j=0;j+1<m;j++){let q=a.slice();[q[j],q[j+1]]=[q[j+1],q[j]];let d=lis(q)-h,t=f[j]&&f[j+1]?-1:v[j]&&v[j+1]&&A[j]===A[j+1]?1:0;if(d!==t)throw Error('derivative');if(d)n++}});out[m]=n}console.log(out);
let C=0,E=0,G0=0,G1=0,L0=new Set(),L1=new Set();let base='02345679';
function G(w,c,t){let a=0,b=0;for(let j=0;j<w.length;j++)if(w[j]===t[j]){if(j<c)a++;else b++;}return a+','+b;}
let H=new Map();for(let i=0;i<base.length;i++)perms('1'+base.slice(0,i)+base.slice(i+1),t=>{if(lcs('17',t)!==1)return;C++;let g0=G('36041529',4,t),g1=G('07020101',1,t);L0.add(g0);L1.add(g1);for(let j=0;j<7;j++)if(t[j]<t[j+1]){let u=t.slice(0,j)+t[j+1]+t[j]+t.slice(j+2);if(lcs('17',u)!==1)continue;E++;if(g0!==G('36041529',4,u))G0++;if(g1!==G('07020101',1,u))G1++;let id=j+':'+t[j]+t[j+1];H.set(id,(H.get(id)||0)+1);}});
console.log({C,E,G0,G1,l0:L0.size,l1:L1.size});
let res={};for(let w of [2,4,6,7,8,9]){let z=0;for(let c=1;c<w;c++){let a=Array(10).fill(0);for(let j=0;j<7;j++){let b=Array(10).fill(-Infinity);for(let x=0;x<10;x++)for(let y=0;y<10;y++){let h=0;for(let d=0;d<10;d++)for(let e=d+1;e<10;e++){let u=j<w?+(x===e)-+(x===d):0,v=j+1<w?+(y===d)-+(y===e):0;if(j+1===c?u||v:u+v)h+=H.get(j+':'+d+e)||0}b[y]=Math.max(b[y],a[x]+h)}a=b}z=Math.max(z,...a)}res[w]=z;}console.log(res);})();
(()=>{
function perms(a,fn,p=''){if(a.length===0)fn(p);else for(let i=0;i<a.length;i++)perms(a.slice(0,i)+a.slice(i+1),fn,p+a[i]);}
function lcs(a,b){let A=Array(b.length+1).fill(0);for(let x of a){let n=[0];for(let j=0;j<b.length;j++)n.push(x===b[j]?A[j]+1:Math.max(n[j],A[j+1]));A=n}return A.at(-1)}
function G(w,c,t){let a=0,b=0;for(let j=0;j<w.length;j++)if(w[j]===t[j]){if(j<c)a++;else b++;}return a+','+b;}
function R(w,t){let o=[];for(let m=w.length;m>=2;m--){let n=0;for(let j=0;j+m<=w.length;j++)if(t.includes(w.slice(j,j+m)))n++;o.push(n)}return o.join();}
let O=[0,0,0,0],bad=0;perms('0234569',t=>{for(let i=0;i<=t.length;i++){let u=t.slice(0,i)+'1'+t.slice(i);O[0]++;let q='10708080';let x=t[i-1],y=t[i],C=[x&&y?x+y:null,x?x+'1':null,y?'1'+y:null];let formal=!C.some(v=>v&&q.includes(v)),literal=R(q,t)===R(q,u);if(formal!==literal)bad++;O[1]+=literal;O[2]+=G('01111111',1,t)===G('01111111',1,u);O[3]+=lcs(t,'1701')===lcs(u,'1701');}});console.log({O,bad});
let n=0,all=[''],badWidths=[];for(let w=1;w<=6;w++){all=all.flatMap(a=>[...'0123'].map(d=>a+d));let example=0;
for(let q of all){let v=['0123','1023','0132','1032'].map(t=>lcs(q,t));if(v[0]===v[1]&&v[0]===v[2]&&v[0]!==v[3])example++;
perms('0123',t=>{for(let i=0;i<3;i++){let a=t.slice(0,i),b=t.slice(i+2),g=t[i],h=t[i+1],f=Array.from({length:w+1},(_,j)=>lcs(a,q.slice(0,j))),r=Array.from({length:w+1},(_,j)=>lcs(b,q.slice(j))),B=Math.max(...f.map((u,j)=>u+r[j]),...[...q].flatMap((x,j)=>[g,h].includes(x)?[f[j]+1+r[j+1]]:[]));
let A=(g,h)=>Math.max(B,...[...q].flatMap((x,j)=>x===g?[...q].flatMap((z,k)=>k>j&&z===h?[f[j]+2+r[k+1]]:[]):[]));if(A(g,h)!==lcs(q,t)||A(h,g)!==lcs(q,a+h+g+b))throw Error('bridge');n++;}})}badWidths.push(example)}
console.log({n,badWidths});})();