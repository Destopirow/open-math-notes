const F=[1,1,2,6,24,120,720,5040,40320,362880];const Bs=['01234','01589','02469'];const maps=Bs.map(()=>new Map), t=[];let n=0,W=0;function add(m){let k=t.length;if(!(m>>k&1)){let w=F[9-k];++n;W+=w;Bs.forEach((B,i)=>{let key='',gap=false;for(let d of t)if(B.includes(d)){if(gap&&key)key+='.';key+=d;gap=false}else gap=true;let x=maps[i].get(key)||[0,0,0];x[0]+=w;x[1]=Math.max(x[1],w);x[2]++;maps[i].set(key,x)})}if(k<9)for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1)){t.push(d);add(m|1<<d);t.pop()}}add(0);const other=9*(3628800-W);
let np=0;for(let a=0;a<=8;a++)for(let b=0;b<=4;b++)for(let c=0;c<=2;c++)for(let d=0;d<=2;d++)if(a+2*b+3*c+4*d>0&&a+2*b+3*c+4*d<=8)np++;
for(let i=0;i<Bs.length;i++){let B=Bs[i],M=maps[i],base=other;const v=([w,c])=>Math.max(0,8*c-w);for(let x of M.values())base+=v(x);let rzero=0;for(let [z,x] of M)if(!z||z.split('.').every(t=>t.length===1))rzero+=x[0]+v(x);let rg=Math.max(0,9*362880-rzero)+np*5040;let ls=[];
for(let m=1;m<32;m++){
let S=[...B].filter((_,j)=>m>>j&1);let a=0,b=0;for(let [z,x] of M){let h=[...z].filter(c=>S.includes(c)).length;if(!h)a+=x[0]+v(x);if(h===1)b+=x[0]+v(x);}
let g0=Math.max(0,9*362880-a),g1=Math.max(0,9*(S.some(x=>x!=='1')?40320:5040)-b);let gh=F.slice(9-S.length,8).reduce((a,b)=>a+b,0);ls.push([g0+g1+gh,S.join(''),g0,g1,gh]);}
ls.sort((a,b)=>b[0]-a[0]);console.log(B,base,np,rg,ls.slice(0,4),base+Math.max(rg,ls[0][0]));}
