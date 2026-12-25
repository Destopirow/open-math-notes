function independent(){
 const rows=[];const pc=x=>{let s=0;while(x){s++;x&=x-1}return s},sg=(x,y)=>1-2*(pc(x&y)%2);
 for(let m=2;m<=5;m++){let n=10-m,k=n-5,N=1<<n,stats={m,subspaces:0,distinct:0,forcedCompatible:0,byCarrier:{},hTests:0,integral:0};
 const pivots=[];
 function check(R){stats.subspaces++;let K=[0];for(let r of R)K=K.concat(K.map(x=>x^r));if(K.some(x=>pc(x)===2))return;stats.distinct++;
 const dual=Array.from({length:N},(_,i)=>i).filter(x=>R.every(y=>sg(x,y)===1));if(dual.length!==32)throw Error("dual");
 const bh=dual.map(t=>10-2*(pc(t)+pc(t&((1<<m)-1))));
 const required=[];for(let i=1;i<32;i++)if(Math.abs(1+bh[i])===7)required.push(dual[i]);
 const single=Array.from({length:n-m},(_,i)=>1<<(i+m));
 if(single.some(x=>required.some(t=>sg(x,t)!==-1)))return;
 const q=[];for(let x=0;x<N;x++)if(pivots.every(p=>!(x&(1<<p)))&&required.every(t=>sg(x,t)===-1))q.push(x);
 if(!q.length)return;stats.forcedCompatible++;stats.byCarrier[q.length]=(stats.byCarrier[q.length]??0)+1;
 let hhat=dual.map(t=>single.reduce((s,x)=>s+sg(x,t),0));const vectors=q.map(x=>dual.map(t=>sg(x,t)));
 function fill(first,left){if(!left){stats.hTests++;if(dual.slice(1).every((t,j)=>3*(hhat[j+1]-1)%(1+bh[j+1])===0))stats.integral++;return}
 for(let i=first;i<q.length;i++){for(let j=0;j<32;j++)hhat[j]+=vectors[i][j];fill(i,left-1);for(let j=0;j<32;j++)hhat[j]-=vectors[i][j]}}
 fill(0,6-single.length)}
 function choose(at){if(pivots.length===k){let R=pivots.map(p=>1<<p),slots=[];for(let i=0;i<k;i++)for(let j=pivots[i]+1;j<n;j++)if(!pivots.includes(j))slots.push([i,j]);function assign(z){if(z===slots.length){check(R);return}let [i,j]=slots[z];assign(z+1);R[i]^=1<<j;assign(z+1);R[i]^=1<<j}assign(0);return}for(let p=at;p<n;p++){pivots.push(p);choose(p+1);pivots.pop()}}
 choose(0);rows.push(stats)
 }return rows
}
console.log(JSON.stringify(independent(),null,2));
