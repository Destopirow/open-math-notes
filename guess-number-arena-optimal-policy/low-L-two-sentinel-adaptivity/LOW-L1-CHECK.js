// Real low-L(ell=1) strategy under Y123456789 -> L12345678, no gifted support.
function fac(k){let a=1;for(let i=2;i<=k;i++)a*=i;return a}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let j=1;j<=b.length;j++)e[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],e[j-1]);d=e}return d[b.length]}
function label(w,q){if(q.m==='Y')return [...q.w].reduce((s,x)=>s+w.includes(x),0);if(q.m==='L')return lcs(w,q.w);let a=0,b=0;for(let i=0;i<q.w.length;i++)if(w[i]===q.w[i]){if(i<q.c)a++;else b++}return [a,b]}
function play(w,r){let b=8,paid=(1<<9)|(1<<8),h=[],k=null;
 function ask(m,z,c=0,pad=false){if(pad){let W=0;for(let i=z.length;i<=9;i++)if(!(paid>>i&1)){W=i;break}if(!W)W=z.length;z+=String(k).repeat(W-z.length)}let fee=paid>>z.length&1?2:1;paid|=1<<z.length;b=Math.max(0,b-fee);let q={m,w:z,c};let l=label(w,q);h.push({...q,l,b,fee});return l}
 function S(g){return {g,score:g===null||!b?0:g===w?b:-1,h}}
 let S0=new Set;
 function two(A){let z=ask('Y',A[0]+A[1].repeat(2),0,true);if(z&1)S0.add(A[0]);if(z&2)S0.add(A[1])}
 if(r<=5){let z=ask('Y','0112222');if(z&1)S0.add('0');if(z&2)S0.add('1');if(z&4)S0.add('2');k=r+(z&1?1:0);
 let A=[...'123456789'].filter(x=>+x!==k&&x!=='1'&&x!=='2');two(A.slice(0,2));two(A.slice(2,4));let c=r-[...S0].filter(x=>x!=='0').length;if(c===2){S0.add(A[4]);S0.add(A[5])}else if(c===1)S0.add(ask('Y',A[4],0,true)?A[4]:A[5]);else if(c!==0)throw Error('count');
 }else if(r===6){let z=ask('Y','011');if(z&1)S0.add('0');if(z&2)S0.add('1');k=r+(z&1?1:0);let A=[...'123456789'].filter(x=>+x!==k&&x!=='1');for(let i=0;i<6;i+=2)two(A.slice(i,i+2));let c=r-[...S0].filter(x=>x!=='0').length;if(c===1)S0.add(A[6]);else if(c!==0)throw Error('count')
 }else{let z=ask('Y','0');if(z)S0.add('0');k=r+z;let A=[...'123456789'].filter(x=>+x!==k);if(r===8)for(let x of A)S0.add(x);else{let weights=[0,0,0,0,1,1,2,3],q=A.map((x,i)=>x.repeat(weights[i])).join(''),t=7-ask('Y',q,0,true);let C=A.filter((_,i)=>weights[i]===t);if(C.length>1){let z=C.map((x,i)=>x.repeat(i)).join(''),u=C.length*(C.length-1)/2-ask('Y',z,0,true);C=[C[u]]}for(let x of A)if(x!==C[0])S0.add(x)}}
 if([...S0].sort().join('')!==[...w].sort().join(''))throw Error('support mismatch '+w);
 let C=[...S0].filter(x=>x!=='0'&&x!=='9').sort().reverse(),T=[...S0].filter(x=>x==='0'||x==='9');if(!T.length)return S(C.join(''));
 if(T.length===1){let z=ask('G',T[0]+C.join(''),1,true),t=z[0]+z[1];let A=[];for(let i=0;i<k;i++){let x=C.slice();x.splice(i,0,T[0]);let g=x.join('');if([...g].reduce((s,x,j)=>s+(x===(T[0]+C.join(''))[j]),0)===t)A.push(g)}if(A.length!==1)throw Error('one insertion');return S(A[0])}
 let q=C.join('')+String(k).repeat(2),z=ask('G',q,C.length,true),p0=z[0]+z[1];let A=Array(k).fill(String(k));A[p0]='0';for(let i=p0+1;i<k;i++)if(i>=2)A[i]=C[i-2];
 // true active stopping if the next fee drains budget and posterior after p0 permits positive
 let fee=2;for(let i=k;i<=9;i++)if(!(paid>>i&1)){fee=1;break}
 if(b<=fee){let cnt=2*(k-1-p0);if(b+1>cnt){let a=C.slice();a.splice(p0,0,'0');a.push('9');return S(a.join(''))}return S(null)}
 let t=ask('G',A.join(''),p0+1,true),p1=k-1-t[1],x=t[0]?'0':'9',y=x==='0'?'9':'0',g=[],j=0;for(let i=0;i<k;i++)g.push(i===p0?x:i===p1?y:C[j++]);return S(g.join(''))}
let rows=[],all=0,ct=0,raw=0;for(let r=4;r<=8;r++){let z={r,raw:0,ct:0,score:0,win:0,wrong:0,zero:0,example:[]};for(let t=0;t<2;t++){let k=r+t;function go(w,M){if(w.length===r){function test(v){if(lcs(v,'12345678')!==1)return;let a=play(v,r),wt=fac(9-k);z.raw+=wt;z.ct++;z.score+=a.score*wt;if(a.score>0)z.win++;else if(a.score<0)z.wrong++;else z.zero++;if(z.example.length<2)z.example.push({v,...a})}
if(t)for(let j=0;j<=r;j++)test(w.slice(0,j)+'0'+w.slice(j));else test(w);return}for(let x=1;x<=9;x++)if(x!==k&&!(M>>x&1))go(w+x,M|1<<x)}go('',0)}rows.push(z);all+=z.score;raw+=z.raw;ct+=z.ct}
let out={all,raw,ct,rows};console.log(JSON.stringify(out,null,2))