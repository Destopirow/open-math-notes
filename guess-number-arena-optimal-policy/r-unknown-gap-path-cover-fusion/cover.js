const pc=x=>{let r=0;for(;x;x&=x-1)r++;return r;};
function minCover(t,E){let n=1<<t,ends=new Int32Array(n),best=new Int8Array(n);best.fill(127);best[0]=0;for(let i=0;i<t;i++)ends[1<<i]=1<<i;
 for(let m=1;m<n;m++)for(let j=0;j<t;j++)if(ends[m]>>j&1)for(let k=0;k<t;k++)if(!(m>>k&1)&&!(E[j]>>k&1))ends[m|1<<k]|=1<<k;
 for(let m=1;m<n;m++){if(ends[m]){best[m]=1;continue;}let a=m&-m;for(let z=m;z;z=(z-1)&m)if((z&a)&&ends[z])best[m]=Math.min(best[m],1+best[m^z]);}return best[n-1];}
let rows={};for(let w=1;w<=9;w++){function gen(q,t){if(q.length===w){let E=Array(t).fill(0);for(let j=1;j<w;j++)E[+q[j-1]]|=1<<q[j];let v=minCover(t,E),d=rows[t+':'+w]??={t,w,n:0,max:0,examples:[]};d.n++;if(v>d.max){d.max=v;d.examples=[q];}else if(v===d.max&&d.examples.length<3)d.examples.push(q);if(t>=4&&v>2||v>3)throw Error('cover');return;}for(let x=0;x<=t;x++)if(q.at(-1)!==String(x))gen(q+x,Math.max(t,x+1));}gen('',0);}
console.log(JSON.stringify(Object.values(rows)));