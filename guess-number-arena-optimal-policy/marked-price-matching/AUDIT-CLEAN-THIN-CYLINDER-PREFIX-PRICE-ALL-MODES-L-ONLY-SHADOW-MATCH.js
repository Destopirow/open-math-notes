'use strict';
const text=x=>console.log(JSON.stringify(x));
const F=[1,1,2,6,24,120,720,5040,40320,362880],P=[0,6,7,8,9],S=[1,2,3,4,5],D=[0,1,2,3,4,5,6,7,8,9], pc=x=>x.toString(2).replaceAll('0','').length;
function countTuples(n,k,start,a,fn){if(!k){fn(a,n);return}for(let i=start;i<=n;i++)countTuples(n-i,k-1,i+1,[...a,i],fn);}
let ans={};
for(let r=1;r<=9;r++){let nb=10-r;
for(let j of [3,4]){let best=Infinity;
for(let c=0;c<32;c++){let gg=S.filter((_,i)=>c>>i&1),g=nb-gg.length;if(g<0||g>5)continue;let B=[...gg,...P.slice(0,g)],A=D.filter(x=>x!==1&&!B.includes(x));if(A.length<j)continue;let fam=[];
for(let z=1;z<1<<B.length;z++){let k=1+pc(z),K=B.indexOf(k);if(k<=5&&(K<0||!(z>>K&1)))fam.push([z,k,F[k]*F[9-k]]);}
countTuples(9,j,0,[],(C,left)=>{let hit=new Set(C);
function traverse(v,left){if(v.length===B.length){let H=Array.from({length:6},()=>Array(10).fill(0));
for(let [z,k,w] of fam){let a=0;for(let s=z;s;s&=s-1)a+=v[31-Math.clz32(s&-s)];H[k][a]+=w;}
let costs=C.map(c=>A.map(d=>{let s=0;for(let k=2;k<=5;k++)if(k!==d)for(let l of C)if(l>=c)s+=H[k][l-c];return s;}));
let V=new Map([[0,0]]);for(let i=0;i<j;i++){let Q=new Map();for(let [b,x] of V)for(let a=0;a<A.length;a++)if(!(b>>a&1)){let t=b|1<<a,y=x+costs[i][a];if(y<(Q.get(t)??Infinity)&&y<best)Q.set(t,y);}V=Q;if(!V.size)break;}
for(let x of V.values())if(x<best)best=x;return;}
for(let n=0;n<=left;n++)traverse([...v,n],left-n);}
traverse([],left);});}
if(Number.isFinite(best))ans[r+':'+j]=best;}
}
const cap={};for(let r=1;r<=9;r++){let q=11*322560;for(let j=0;j<=Math.min(r,4);j++){if(j>=3&&ans[r+':'+j]===undefined)continue;q=Math.max(q,11*(362880+40320*(j+Math.min(3,10-r)))-4*(ans[r+':'+j]??0));}cap[r]=q;}text({ans,cap});