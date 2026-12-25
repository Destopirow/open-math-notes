// Author chart-order convention only, frozen verbatim. Not used for independent coverage or phase proofs.
function canon(n){let N=n.length,col=n.map((c,i)=>i===0?100:c);for(let s=0;s<5;s++){let key=col.map((c,i)=>{let z=[];for(let j=0;j<N;j++){let a=col[j],b=col[i^j];if(a>b)[a,b]=[b,a];z.push(a*128+b)}return String(c).padStart(3,'0')+':'+z.sort((a,b)=>a-b).join(',')});let D=[...new Set(key)].sort(),nx=key.map(t=>D.indexOf(t));if(new Set(col).size===D.length){col=nx;break}col=nx}
 let best=null,maps=[];function rec(M){if(M.length===N){let s=M.map(i=>String.fromCharCode(65+n[i])).join('');if(best===null||s<best){best=s;maps=[]}if(s===best)maps.push(M);return}let max=-1;for(let j=1;j<N;j++)if(n[j]&&!M.includes(j))max=Math.max(max,col[j]);for(let j=1;j<N;j++)if(col[j]===max&&n[j]&&!M.includes(j))rec([...M,...M.map(x=>x^j)])}rec([0]);return {key:best,maps}}
function marks(n,q){let S=canon(n).maps;let M=S[0],inv=[];M.forEach((x,i)=>inv[x]=i);let stab=S.map(m=>m.map(x=>inv[x])); // n already canonical; adjust canonical maps by postcomposition
 stab=S.map(f=>inv.map(i=>f[i])); // original label x -> f(M^-1(x))
 let ret=[],seen=new Set();function go(j,l,m){if(j===n.length){if(l)return;let k=m.join(',');if(!seen.has(k)){ret.push(m);for(let f of stab)seen.add(f.map(i=>m[i]).join(','))}return}for(let s=0;s<=Math.min(l,n[j]);s++)go(j+1,l-s,[...m,s])}go(0,q,[]);return ret}

module.exports={marks};
