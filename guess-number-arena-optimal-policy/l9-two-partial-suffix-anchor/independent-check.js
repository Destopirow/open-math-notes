const assert=(a,msg)=>{if(!a)throw Error(msg)};
const F=[1];for(let i=1;i<=9;i++)F[i]=F[i-1]*i;
const lcs=(x,y)=>{let d=new Uint8Array(y.length+1);for(let a of x){let pre=0;for(let j=1;j<=y.length;j++){let old=d[j];d[j]=a===y[j-1]?pre+1:Math.max(d[j],d[j-1]);pre=old}}return d[y.length]};
const G=(q,t,c)=>{let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<c)a++;else b++}return [a,b].join(",")};
const Y=(q,t)=>q.reduce((n,a)=>n+Number(t.includes(a)),0);
const rows=[];const hist=Array(10).fill(0),pHist=Array(10).fill(0),counts=Array(10).fill(0),r1={};let total=0,newScore=0,oldScore=0;
function replay(t){const k=t.length,w=F[9-k];total++;const l=lcs([1,2,3,4,5,6,7,8,9],t);hist[l]+=w;if(l!==2)return;const p=Y([1,2,3,4,5,6,7,8],t);pHist[p]+=w;counts[p]++;if(p!==1)return;
const g=G([0,9,0],t,1),map={"0,1":[2,0],"1,0":[3,0],"0,0":[3,1],"0,2":[3,2]};const [kk,slot]=map[g];let a=[];for(let i=1;i<=8;i++)if(i!==kk)a.push(i);
let q=[a[0],a[1],a[1],a[2],a[2],a[2]],r=Y(q,t),b=6,n;if(r)n=a[r-1];else{const z=a.slice(3);q=[z[1],z[2],z[2],z[3],z[3],z[3],kk];n=z[Y(q,t)];b--}
let guess=[n,9];if(kk===3)guess.splice(slot,0,0);assert(guess.join("")===t.join(""),"new guess");
const type=Y([0],t)+2;assert(type===kk,"old type");let old=6-(r===0);if(type===3){const h=G([0,n,9],t,1);const sm={"1,2":0,"0,1":1,"0,0":2};assert(sm[h]===slot,"old slot");old--}newScore+=b*w;oldScore+=old*w;r1[g]??={n:0,raw:0,newScore:0,oldScore:0};r1[g].n++;r1[g].raw+=w;r1[g].newScore+=b*w;r1[g].oldScore+=old*w;rows.push({t:t.join(""),g,r,b,old,w})}
for(let k=0;k<=9;k++){function visit(t,mask){if(t.length===k){replay(t);return}for(let i=0;i<10;i++)if(i!==k&&!(mask>>i&1))visit([...t,i],mask|1<<i)}visit([],0)}
let abstract=0;for(let r=2;r<=9;r++)for(let s=1;s<r;s++){let c=r-s,core=Array.from({length:r},(_,j)=>j+1),q=[...Array(c).fill(0),...core.slice(c),0];assert(G(q,core,c)==="0,"+s,"absent");for(let p=0;p<=r;p++){let t=core.slice();t.splice(p,0,0);assert(G(q,t,c)===(p<c?"1,0":p===r?"0,"+(s+1):"0,"+(p-c)),"abstract insertion");abstract++}}
const result={total,hist,pHist,counts,r1,newScore,oldScore,gain:newScore-oldScore,abstract,rows};console.log(JSON.stringify(result));
// Check exact author frozen trees independently, not by rebuilding them.
const data=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'frozen-trees.json'),'utf8'));const out={};for(const which of ['a','b']){let n=0,sum=0,k2=0,k3=0;for(const row of rows){let t=row.t,u=data[which].tree,b=8,m=new Set([9,8]);while(u.q){const {m:mode,w,c}=u.q;assert(/^[0-9]{1,9}$/.test(w)&&['G','Y'].includes(mode)&&(mode!=='G'||c>=1&&c<w.length),'illegal action');b-=m.has(w.length)?2:1;m.add(w.length);let r;if(mode==='Y')r=[...w].filter(x=>t.includes(x)).length;else {let p=[0,0];for(let i=0;i<w.length;i++)if(w[i]===t[i])p[+(i>=c)]++;r=p.join(',')}u=u.ch[r];assert(u,'missing edge')}assert(u.g===t&&b>0,'incorrect');const v=b*row.w;sum+=v;n++;if(t.length===2)k2+=v;else k3+=v}out[which]={n,sum,k2,k3}}console.log(JSON.stringify(out));
