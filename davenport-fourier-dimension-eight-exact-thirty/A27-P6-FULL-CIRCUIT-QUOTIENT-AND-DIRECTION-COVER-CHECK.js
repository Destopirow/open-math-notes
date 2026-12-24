function comb(x,k,cb,a=[],i=0){if(!k)return cb(a);for(let j=i;j<=x.length-k;j++)comb(x,k-1,cb,a.concat(x[j]),j+1)}
let out=[];
for(let [a,b,c,d] of [[4,0,2,1],[4,1,0,2],[5,0,0,1]]){
 let n=[0,0,0], origin=[0,0];
 comb(Array.from({length:15},(_,i)=>i+1),a,A=>{
 let E=new Set;for(let x of A)for(let y of A)if(x<y)E.add(x^y);
 if(A.some(x=>E.has(x)))return;
 let R=Array.from({length:16},(_,i)=>i).filter(x=>!A.includes(x)&&!E.has(x));
 comb(R.filter(x=>x),b,B=>comb(R.filter(x=>x&&!B.includes(x)),c,C=>comb(R.filter(x=>!B.includes(x)&&!C.includes(x)),d,D=>{
 n[0]++;let M=new Int8Array(16);for(let [X,j] of [[A,4],[B,3],[C,2],[D,1]])for(let x of X)M[x]=j;
 let mm=Array.from(M,(_,t)=>M.reduce((s,m,x)=>s+m*M[x^t],0));
 if(mm.some((v,t)=>v%3!==(t?2:0)))return;n[1]++;origin[M[0]]++;
 if(mm.some((v,t)=>t&&24*M[t]+v>128))return;n[2]++;
 }))) });out.push({a,b,c,d,n,origin});
}
JSON.stringify(out)