"use strict";
const x=(()=>{
const D="1802",P=[];function go(s,p){if(!p.length){P.push(s);return;}for(let i=0;i<p.length;i++)go(s+p[i],p.slice(0,i)+p.slice(i+1));}go("",D);
function held(s,w){let p=0;for(let x of s){p=w.indexOf(x,p);if(p<0)return false;p++;}return true;}
const T=P.map(s=>Array.from({length:4},(_,j)=>s.slice(0,j)+s.slice(j+1)));
let rows={};let rr={};
function rec(w,max,hasD){if(w.length===max){if(new Set(w).size!==4)return;let n=0;for(let j=0;j<24;j++){if(held(P[j],w)){n++;continue;}if(!T[j].some(t=>held(t,w)))return;}if(!rows[max]||rows[max][0]<n){rows[max]=[n,w];rr[max]=[w];}else if(rows[max][0]===n)rr[max].push(w);return;}
for(let x of D)if(!(hasD&&x==="0"))rec(w+x,max,hasD||x==="2");}
for(let a=4;a<=8;a++)rec("",a,false);return {rows,rr};})();
const y=(()=>{
function verifyCompiler(){
const A=['0','1','2','8'],P=[];
function p(a,z){if(!a.length){P.push(z);return;}for(let i=0;i<a.length;i++)p(a.slice(0,i).concat(a.slice(i+1)),z+a[i]);}p(A,'');
function lcs(s,w){let d=[0,0,0,0,0];for(let x of w){let p=d[0];for(let i=1;i<=s.length;i++){let z=d[i];d[i]=Math.max(d[i],d[i-1],p+(x===s[i-1]));p=z;}}return d[s.length];}
let best={},accept={};
for(let w=4;w<=8;w++){
 for(let z=0;z<(1<<(2*w));z++){
 let q='',k=z;for(let i=0;i<w;i++){q+=A[k&3];k>>=2;}
 if(new Set(q).size!==4||q.lastIndexOf('0')>q.indexOf('2'))continue;
 let low=4,top=0;for(let s of P){let v=lcs(s,q);low=Math.min(low,v);top+=v===4;}
 if(low!==3||!top)continue;
 accept[w]=(accept[w]??0)+1;
 if(!best[w]||best[w][0]<top)best[w]=[top,[q]];
 else if(best[w][0]===top)best[w][1].push(q);
 }
 if(best[w])best[w][1].sort();
}
return {best,accept};
}
return verifyCompiler();})();
for(let w=4;w<=8;w++)if((x.rows[w]?.[0]??0)!==(y.best[w]?.[0]??0)||JSON.stringify((x.rr[w]??[]).sort())!==JSON.stringify(y.best[w]?.[1]??[]))throw Error('compiler');
if(y.accept[7]!==2||y.accept[8]!==200||y.best[7][0]!==6||y.best[8][0]!==10)throw Error('atlas');
console.log(JSON.stringify({top:y.best,normalizedLegal:y.accept}));