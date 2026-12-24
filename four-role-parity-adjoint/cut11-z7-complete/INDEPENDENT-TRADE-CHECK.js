function allTrade(author){
 const par=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
 let out=[];
 for(let group of author)for(let C of group.classes){
 let N=1<<C.r,F=Array(N).fill(0);for(let t=0;t<N;t++)for(let j=0;j<C.points.length;j++)F[t]+=C.sign[j]*(par(t&C.points[j])?-1:1);
 let high=F.map((v,i)=>[5,7].includes(Math.abs(v))?i:-1).filter(x=>x>=0),trade=high.length>0;
 if(trade){let h=high.at(-1);F=F.map((_,t)=>F[t^h]);high=high.map(x=>x^h).filter(x=>x!==0)}
 // Exact spectral reciprocal on admissible modes, high modes discarded only after true zero matching.
 let coeff=F.map(v=>[5,7].includes(Math.abs(v))?0:9/v);if(coeff.some(v=>v%1))throw 'not integer';let J=Array(N).fill(0);for(let x=0;x<N;x++)for(let t=0;t<N;t++)J[x]+=coeff[t]*(par(x&t)?-1:1);
 let den=3*N,table={"0,0":0},trials=0,passes=0;function accept(vec,c){let p=0,q=0;for(let v of vec){if(v===den||v===-den)p++;else if(v===2*den||v===-2*den)q++;else if(v!==0)return}passes++;let key=p+','+q;if(table[key]===undefined||c<table[key])table[key]=c}
 function multisets(k,cb){let arr=[];function go(i,n){if(!n){cb(arr.slice());return}for(let j=i;j<N;j++){arr.push(j);go(j,n-1);arr.pop()}}go(0,k)}
 if(trade){let sig=Array(N).fill(0n);for(let x=0;x<N;x++)for(let j=0;j<high.length;j++)if(par(high[j]&x))sig[x]|=1n<<BigInt(2*j);
 let key=p=>p.reduce((s,x)=>s+sig[x],0n);for(let m=1;m<=3;m++){let buckets=new Map;multisets(m,Q=>{let q=key(Q);if(!buckets.has(q))buckets.set(q,[]);buckets.get(q).push(Q)});
 multisets(m-1,R=>{let P=[0,...R],a=Array(N).fill(0);for(let x of P)for(let j=0;j<N;j++)a[j]+=J[j^x];
 for(let Q of buckets.get(key(P))??[]){if(Q.some(x=>P.includes(x)))continue;trials++;let p=0,q=0,ok=true;for(let j=0;j<N;j++){let v=a[j];for(let x of Q)v-=J[j^x];if(v===den||v===-den)p++;else if(v===2*den||v===-2*den)q++;else if(v!==0){ok=false;break}}if(ok){passes++;let k=p+','+q;if(table[k]===undefined||2*m<table[k])table[k]=2*m}}
 });}
 }else{
 // Independent unanchored enumeration of every bounded-support integer vector (only rank4 case).
 let a=new Int32Array(N);function rec(i,c){trials++;accept(a,c);if(c===6)return;for(let x=i;x<N;x++)for(let v=1;v<=Math.min(3,6-c);v++)for(let s of [-v,v]){for(let j=0;j<N;j++)a[j]+=s*J[j^x];rec(x+1,c+v);for(let j=0;j<N;j++)a[j]-=s*J[j^x]}}rec(0,0)}
 out.push({n:group.n,d:group.d,c:C.c,t:C.t,r:C.r,table,trials,passes})
 }return out}

const fs=require('fs'),read=n=>JSON.parse(fs.readFileSync(__dirname+'/'+n,'utf8'));
console.log(JSON.stringify(allTrade(read('ALPHA7-9-ALL-SIGNED-CLASSES.json'))));