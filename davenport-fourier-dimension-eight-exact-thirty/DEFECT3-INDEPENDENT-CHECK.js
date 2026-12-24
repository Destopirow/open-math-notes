function run(){
 const parity=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
 const pop=x=>{let p=0;while(x){x&=x-1;p++}return p};
 const free=[3,5,6,7,9,10,11,12,13,14,15],bent=[];
 for(let f=0;f<2048;f++){let w=0;for(let j=0;j<11;j++)if((f>>j)&1)w|=1<<free[j];let good=true;for(let a=1;a<16;a++){let n=0;for(let x=0;x<16;x++)n+=((w>>x)^(w>>(x^a)))&1;if(n!==8){good=false;break}}if(good){for(let a=0;a<16;a++)if(pop(a)>=3){let z=0;for(let x=a;;x=(x-1)&a){z^=w>>x&1;if(x===0)break}if(z)throw 'nonquadratic'}bent.push(w)}}
 const pp=[];let bs=new Set(bent);for(let a of bent)for(let b of bent)if(bs.has(a^b))pp.push(a+','+b);
 const f=x=>((6376>>x)&1)+2*((11848>>x)&1);let orbit=new Set,stab=0,base=new Set,gl=0;
 for(let a=1;a<16;a++)for(let b=1;b<16;b++)if(b!==a)for(let c=1;c<16;c++)if(![a,b,a^b].includes(c))for(let d=1;d<16;d++)if(![a,b,a^b,c,a^c,b^c,a^b^c].includes(d)){
 gl++;let aa=0,bb=0;for(let x=0;x<16;x++){let y=0,h=0;for(let j=0;j<4;j++)if(x>>j&1){let z=[a,b,c,d][j];y^=z;h^=f(z)}let z=f(y)^h;aa|=(z&1)<<x;bb|=(z>>1)<<x}orbit.add(aa+','+bb);if([aa,bb,aa^bb].includes(6376)&&[aa,bb,aa^bb].includes(11848)){stab++;base.add(a)}}
 const Q=Array.from({length:16},(_,x)=>64+4*x+f(x)),P=[0,1,2,3],E0=Array.from({length:59},(_,x)=>5+x),E1=Array.from({length:64},(_,x)=>64+x).filter(x=>!Q.includes(x));let cases=[];
 for(let p=0;p<=4;p++)for(let q=0;q<=16;q++)for(let x=0;x<=5;x++)for(let y=0;y<=5;y++){
 let i=p+q,b=i+x+y;if(2*(20+b)-3*i!==30||b%3!==1)continue;let k=16-q,U=Math.max(0,15*k-5*k*(k-1)/2),r=x+y;if(p*q>4*p*x+2*Math.floor(p/2)*y+x*y||U>p*x+q*y+x*(x-1)/2+y*(y-1)/2||p*q+U>r*i+r*(r-1)/2)continue;cases.push([p,q,x,y]);}
 // Independent direct literal pair check and all anchored combinations without author's repair pruning.
 let results=[];
 for(let [p,q,x,y] of cases){let V=[],counts=new Uint8Array(128),sing=0,leaves=0,validSupport=0,linear=0,validSigns=0,accepted=[];
 function push(a){for(let b of V){let t=a^b;if(counts[t]===0)sing++;else if(counts[t]===1)sing--;counts[t]++}V.push(a)}
 function popV(){let a=V.pop();for(let b of V){let t=a^b;counts[t]--;if(counts[t]===0)sing--;else if(counts[t]===1)sing++}}
 function select(A,k,start,cb){if(k===0){cb();return}for(let j=start;j<=A.length-k;j++){push(A[j]);select(A,k-1,j+1,cb);popV()}}
 function test(){leaves++;if(sing)return;validSupport++;let n=V.length,pairs=Array.from({length:128},()=>[]);for(let j=0;j<n;j++)for(let k=0;k<j;k++)pairs[V[j]^V[k]].push((1<<j)|(1<<k));
 // Row-echelon with least-bit pivots and augmented RHS bit n.
 let B=Array(n).fill(0),rank=0;function add(row,rhs){let w=row|(rhs<<n);for(let j=0;j<n;j++)if(w>>j&1){if(B[j])w^=B[j];else{B[j]=w;rank++;return true}}return w===0}
 if(!add(1,0))throw 'first';for(let arr of pairs){if(arr.length===2&&!add(arr[0]^arr[1],1))return;if(arr.length===3&&(!add(arr[0]^arr[1],0)||!add(arr[0]^arr[2],0)))return;if(arr.length===4&&!add(arr.reduce((a,b)=>a^b,0),0))return;}
 linear++;let free=n-rank;if(free>20)throw 'large solution';let vs=0,first=null;
 for(let i=0;i<2**free;i++){let s=0,k=0;for(let j=n-1;j>=0;j--){let b=B[j]?((B[j]>>n&1)^parity(B[j]&s)):((i>>k++)&1);s|=b<<j}let ok=true; // literal signed convolution from pair products, not inferred GF2
 for(let t=1;t<128;t++){let sum=0;for(let e of pairs[t])sum+=parity(e&s)?-1:1;if(sum%3){ok=false;break}}
 if(ok){vs++;if(first===null)first=s}}
 if(vs){validSigns+=vs;let chars=new Set;for(let ch=0;ch<128;ch++){let mask=0;for(let j=0;j<n;j++)mask|=parity((V[j]^V[0])&ch)<<j;chars.add(mask)}accepted.push({extra:V.filter(z=>!P.includes(z)&&!Q.includes(z)),vs,chars:chars.size,V:[...V],first});}}
 select(P,p,0,()=>select(Q,q,0,()=>{if(x){push(4);select(E0,x-1,0,()=>select(E1,y,0,test));popV()}else select(E1,y,0,test)}));results.push({p,q,x,y,leaves,validSupport,linear,validSigns,accepted});}
 let phys=results.find(r=>r.validSigns).accepted[0],S=new Int8Array(256),T=new Int8Array(128),V=new Int8Array(128);for(let x of P)T[x]=1;for(let x of Q)T[x]=-1;phys.V.forEach((x,j)=>V[x]=phys.first>>j&1?-1:1);let rem=x=>((x%3)+3)%3;for(let x=0;x<256;x++){let a=rem(2*(T[x&127]+(x&128?-1:1)*V[x&127]));S[x]=a===2?-1:a}
 let hist={},a3=[],a2=[],sign=[0,0],s0=[];for(let x=0;x<256;x++)if(S[x]){sign[S[x]>0?0:1]++;s0.push(x)}
 for(let t=1;t<256;t++){let a=0,b=0;for(let x of s0)if(x<(x^t)&&S[x^t]){if(S[x]===S[x^t])a++;else b++}let L=(a+2*b-1)/3;if(L<0||L%1)throw 'bad physical defect';hist[L]=(hist[L]||0)+1;if(L===3)a3.push(t);if(L===2)a2.push(t)}
 let walsh=[];for(let t=0;t<256;t++){let a=0;for(let x of s0)a+=parity(t&x)?-S[x]:S[x];if(a%3===0)walsh.push(t)}
 return {bent:bent.length,orderedPairs:pp.length,gl,orbit:orbit.size,exactOrbit:pp.every(p=>orbit.has(p)),stab,baseOrbit:base.size,cases,results,physical:{sign,hist,a3,a2,zeros:walsh,P:s0.filter(x=>S[x]>0),Q:s0.filter(x=>S[x]<0)}}}

console.log(JSON.stringify(run()));
