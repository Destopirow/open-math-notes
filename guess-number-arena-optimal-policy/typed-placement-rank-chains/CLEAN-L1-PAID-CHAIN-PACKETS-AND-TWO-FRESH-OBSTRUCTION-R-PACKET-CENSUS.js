
let F=[1,1,2,6,24,120,720,5040,40320,362880], D=[1,2,3,4,5,6,7],P=[];
for(let b=1;b<128;b++){let U=D.filter((_,i)=>b>>i&1),k=U.length;if(U.includes(k))continue;P.push([b,F[9-k],U.slice().reverse().join('')]);}
text({n:P.length,mass:P.reduce((a,t)=>a+t[1],0)});

let wP=[1,2,3,4,5,6,9],types=[];
for(let b=1;b<128;b++){let U=D.filter((_,i)=>b>>i&1).reverse().join('');if(U.length<2)continue;
 let v=P.map(([,wt,t])=>{let z=0;for(let h=2;h<=U.length;h++)for(let i=0;i+h<=U.length;i++)if(t.includes(U.slice(i,i+h)))z+=10**(h-2);return z;});types.push({U,v});}
let out=Array.from({length:10},()=>({max:1,min:63,ct:0})), C=[];
function RR(i,q,v,n){if(n){let M=new Map;for(let i=0;i<63;i++)M.set(v[i],(M.get(v[i])||0)+1);let top=Math.max(...M.values()),ar=M.size,o=out[n];
o.max=Math.max(o.max,ar);if(top<o.min){o.min=top;o.win=q.slice();}o.ct++;if(top<=12)C.push([n,q.slice(),v]);}
for(let j=i;j<types.length;j++){let t=types[j];if(n+t.U.length>9)continue;q.push(t.U);RR(j,q,v.map((x,k)=>x+t.v[k]),n+t.U.length);q.pop();}}
RR(0,[],Array(P.length).fill(0),0);
text({out,competitive:C.length});