function literal(W){
 let out=[];
 for(let {word,profile} of W){
  const q=[...word],m=q.length,table=[];
  const row=new Int8Array(m+1);
  function lcs(s){row.fill(0);for(let x of s){let a=0;for(let j=0;j<m;j++){let b=row[j+1];row[j+1]=x===q[j]?a+1:Math.max(row[j],row[j+1]);a=b;}}return row[m];}
  for(let k=0;k<=9;k++){
   let h=new Uint32Array(m+1),A='0123456789'.replace(String(k),''),a=[];
   function walk(S){if(a.length===k){h[lcs(a)]++;return;}
    for(let i=0;i<S.length;i++){a.push(S[i]);walk(S.slice(0,i)+S.slice(i+1));a.pop();}}
   walk(A);
   if(profile[k].some((v,i)=>h[i]!==v)||h.slice(profile[k].length).some(Boolean))throw Error(JSON.stringify([word,k,h,profile[k]]));
   table.push([...h]);
  }out.push({word,table});
 }
 return out
}
if(typeof require==='function'&&require.main===module){
 const fs=require('node:fs'),d=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));console.log(JSON.stringify(literal([d.out[4].wit,d.out[6].wit])));
}
