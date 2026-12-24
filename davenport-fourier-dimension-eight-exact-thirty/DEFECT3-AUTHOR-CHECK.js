let par=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>(x&15))&1},free=Array.from({length:16},(_,x)=>x).filter(x=>x&&(x&(x-1))),bent=[];
for(let m=0;m<2**free.length;m++){
 let f=0;for(let i=0;i<free.length;i++)if(m>>i&1)f|=1<<free[i];
 if(Array.from({length:16},(_,t)=>Math.abs(Array.from({length:16},(_,x)=>1-2*(par(t&x)^(f>>x&1))).reduce((s,z)=>s+z,0))!==4).some(Boolean))continue;
 // Actual degree at most two via Mobius coefficients.
 for(let t=0;t<16;t++)if(t.toString(2).replace(/0/g,"").length>=3){let z=0;for(let x=0;x<16;x++)if((x&t)===x)z^=f>>x&1;if(z)throw "nonquadratic";}
 bent.push(f);
}
let pairs=[],set=new Set(bent);for(let a of bent)for(let b of bent)if(set.has(a^b))pairs.push([a,b]);
let first=pairs[0],f=x=>(first[0]>>x&1)|((first[1]>>x&1)<<1),orb=new Set,stab=0,baseOrb=new Set,gl=0;
function glDFS(L,G){if(L.length===4){gl++;let ta=0,tb=0;
 for(let x=0;x<16;x++){let z=0;for(let i=0;i<4;i++)if(x>>i&1)z^=L[i];let v=f(z);for(let i=0;i<4;i++)if(x>>i&1)v^=f(L[i]);ta|=(v&1)<<x;tb|=(v>>1)<<x;}
 orb.add(ta+','+tb);let v=[ta,tb,ta^tb];if(v.includes(first[0])&&v.includes(first[1])){stab++;baseOrb.add(L[0]);}return}
 for(let b=1;b<16;b++)if(!G.includes(b))glDFS(L.concat(b),G.concat(G.map(x=>x^b)));}
glDFS([],[0]);
if(orb.size!==pairs.length||!pairs.every(x=>orb.has(x.join(',')))||baseOrb.size!==15)throw "orbit";
for(let x=1;x<16;x++)if(new Set(Array.from({length:16},(_,a)=>f(x^a)^f(x)^f(a))).size!==4)throw "derivative";
let P=[0,1,2,3],Q=Array.from({length:16},(_,x)=>64+4*x+f(x)),E0=Array.from({length:60},(_,i)=>i+4),E1=Array.from({length:64},(_,i)=>i+64).filter(x=>!Q.includes(x)),cases=[];
for(let b of [10,13,16,19,22,25]){let i=(10+2*b)/3,r=b-i;for(let p=Math.max(0,i-16);p<=Math.min(4,i);p++){
 let q=i-p,k=16-q,U=Math.max(0,15*k-5*k*(k-1)/2);
 for(let x=0;x<=r;x++){let y=r-x;if(p*q>4*p*x+(p-p%2)*y+x*y||U>p*x+q*y+x*(x-1)/2+y*(y-1)/2||p*q+U>r*i+r*(r-1)/2)continue;cases.push([p,q,x,y]);}}}
function comb(A,k,cb,V=[],i=0){if(!k)return cb(V);for(let j=i;j<=A.length-k;j++)comb(A,k-1,cb,V.concat(A[j]),j+1)}
let result=[];
for(let [p,q,x,y] of cases){
 let nodes=0,leaves=0,good=0,lin=0,sol=0,unknown=0,firstSign=null,types={},survSupport=[];let ct=new Uint8Array(128),V=[],unique=0;
 function push(a){for(let b of V){let t=a^b;if(ct[t]===0)unique++;if(ct[t]===1)unique--;ct[t]++}V.push(a)}
 function pop(){let a=V.pop();for(let b of V){let t=a^b;if(ct[t]===1)unique--;if(ct[t]===2)unique++;ct[t]--}}
 function test(){
 leaves++;if(unique)return;good++;
 let pairs=Array.from({length:128},()=>[]);
 for(let i=0;i<V.length;i++)for(let j=0;j<i;j++)pairs[V[i]^V[j]].push((1<<i)|(1<<j));
 let basis=new Uint32Array(V.length),rhs=new Uint8Array(V.length),rank=0;
 function add(mask,v){for(let i=V.length-1;i>=0;i--)if(mask>>i&1){if(basis[i]){mask^=basis[i];v^=rhs[i]}else{basis[i]=mask;rhs[i]=v;rank++;return true}}return v===0}
 if(!add(1,0))throw "x";
 for(let a of pairs){if(a.length===2){if(!add(a[0]^a[1],1))return}
 else if(a.length===3){if(!add(a[0]^a[1],0)||!add(a[0]^a[2],0))return}
 else if(a.length===4){if(!add(a[0]^a[1]^a[2]^a[3],0))return}}
 lin++;let free=V.length-rank;types[free]=(types[free]||0)+1;
 if(free>20){unknown++;return}
 let valid=0;
 for(let f=0;f<2**free;f++){let s=0,k=0;for(let i=0;i<V.length;i++){
 let bit=basis[i]?(rhs[i]^par(basis[i]&s)):((f>>k++)&1);s|=bit<<i;}
 let ok=true;for(let t=1;t<128;t++){let a=pairs[t],v=0;for(let m of a)v+=1-2*par(m&s);if(v%3){ok=false;break}}
 if(ok){sol++;valid++;if(!firstSign)firstSign={V:V.slice(),s};}
 }
 if(valid){let E=V.filter(z=>!P.includes(z)&&!Q.includes(z));
 let chars=new Set;for(let t=0;t<128;t++){let mask=0;for(let j=0;j<V.length;j++)mask|=(par((V[j]^V[0])&t))<<j;chars.add(mask)}
 survSupport.push({E,valid,chars:chars.size});
 if(E.length!==3||new Set(E.map(z=>z>>2)).size!==1||valid!==64||chars.size!==64)throw "unexpected support";}
 }
 function ext(A,i,k,C,j,l){
 nodes++;let r=k+l;if(unique>r*V.length+r*(r-1)/2)return;
 if(k){for(let z=i;z<=A.length-k;z++){push(A[z]);ext(A,z+1,k-1,C,j,l);pop()}return}
 if(l){for(let z=j;z<=C.length-l;z++){push(C[z]);ext(A,i,k,C,z+1,l-1);pop()}return}
 test();}
 comb(P,p,A=>comb(Q,q,B=>{for(let a of A.concat(B))push(a);if(x){push(4);ext(E0,1,x-1,E1,0,y);pop()}else ext(E0,0,0,E1,0,y);while(V.length)pop()}));
 result.push({p,q,x,y,nodes,leaves,good,lin,sol,unknown,types,first:firstSign,survSupport});
}
let rep=result.find(x=>x.sol).first,A=Array(128).fill(0),V=Array(128).fill(0),mod=x=>(x%3+3)%3;for(let x of P)A[x]=1;for(let x of Q)A[x]=-1;
for(let i=0;i<rep.V.length;i++)V[rep.V[i]]=1-2*(rep.s>>i&1);
let S=Array.from({length:256},(_,x)=>{let z=mod(2*(A[x&127]+(x<128?1:-1)*V[x&127]));return z===2?-1:z});
let PP=S.map((v,x)=>v===1?x:-1).filter(x=>x>=0),QQ=S.map((v,x)=>v===-1?x:-1).filter(x=>x>=0),hist={},L3=[],L2=[];
for(let t=1;t<256;t++){let s=0,o=0;for(let x=0;x<256;x++)if(x<(x^t)&&S[x]&&S[x^t]){if(S[x]===S[x^t])s++;else o++}let k=(s+2*o-1)/3;if(!Number.isInteger(k)||k<0||k>3)throw "invalid physical lift";hist[k]=(hist[k]||0)+1;if(k===3)L3.push(t);if(k===2)L2.push(t)}
JSON.stringify({normal:{bent:bent.length,pairs:pairs.length,gl,orbit:orb.size,stab,baseOrb:baseOrb.size,first,P,Q},cases,result,physical:{PP,QQ,hist,L3,L2}})