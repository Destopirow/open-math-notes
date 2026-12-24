// Two insertion decoder and finite nonadaptive signature diagnostics.
function labels(w,q,c){let a=0,b=0;for(let i=0;i<q.length;i++)if(w[i]===q[i]){if(i<c)a++;else b++}return[a,b]}
let rows=[];for(let k=3;k<=9;k++){let C=Array.from({length:k-2},(_,i)=>String(i+2)),ct=0,group=new Set;for(let p=0;p<k;p++)for(let q=p+1;q<k;q++)for(let f of ['0','1']){
 let g=[],i=0;for(let j=0;j<k;j++)g.push(j===p?f:j===q?(f==='0'?'1':'0'):C[i++]);let w=g.join('');
 let q1=C.join('')+String(k).repeat(2),z=labels(w,q1,C.length),P=z[0]+z[1];
 let A=Array(k).fill(String(k));A[P]='0';for(let i=P+1;i<k;i++)if(i>=2)A[i]=C[i-2];let q2=A.join(''),t=labels(w,q2,P+1),Q=k-1-t[1],F=t[0]?'0':'1';if(P!==p||Q!==q||F!==f)throw Error('decoder');group.add(P+','+Q+','+F);ct++}
rows.push({k,targets:ct,distinct:group.size})}
let out=rows;console.log(JSON.stringify(out,null,2))