console.log(JSON.stringify((()=>{let E=[0,1,2,3],F=[0,4,8,12],U=[0,1,4,5],B=[...E,...F.map(x=>x+16)],N=32,results=[];
for(let a=0;a<16;a++){if(a.toString(2).replace(/0/g,"").length%2!==1)continue;
let K=Array(N).fill(0);for(let i=0;i<4;i++)for(let j of B)K[U[i]^j]+=((a>>i)&1?-1:1)*(j===28?-1:1);
let norm2=0,norm4=0,norm4cap=0,tests=0,integers=0,disjoint=0,lowcap=0,highcap=0,both=0;
for(let j=1;j<N;j++){let X=K.map((v,x)=>v-K[x^j]);if(X.reduce((s,v)=>s+v*v,0)===32&&X.every(z=>z===0||Math.abs(z)===4))norm2++}
for(let i=1;i<N;i++)for(let j=1;j<N;j++)for(let k=j+1;k<N;k++){if(i===j||i===k)continue;
let X=K.map((v,x)=>v+K[x^i]-K[x^j]-K[x^k]);if(X.reduce((s,v)=>s+v*v,0)!==64||!X.every(z=>z===0||Math.abs(z)===4))continue;norm4++;
let Q=[0,i,j,k],P=X.map((v,x)=>v?x:-1).filter(x=>x>=0),cap=Array.from({length:N},(_,x)=>2*Q.filter(q=>U.includes(q^x)).length+2*P.filter(q=>B.includes(q^x)).length);if(!cap.every((z,x)=>z<=4+3*+U.includes(x)))continue;norm4cap++;
let qsig=new Map([[0,1],[i,-1],[j,1],[k,1]]);
function test(ps,cs){tests++;let qq=[...K];for(let z of ps){let x=Math.abs(z)-1,s=Math.sign(z);for(let t=0;t<N;t++)qq[t]+=s*K[t^x]}if(qq.some(x=>x!==0&&Math.abs(x)!==4))return;let qp=qq.map((x,i)=>x?(-Math.sign(x)*(i+1)):0).filter(Boolean);if(qp.length>4)return;integers++;
if(ps.some(z=>qsig.get(Math.abs(z)-1)===Math.sign(z))||qp.some(z=>X[Math.abs(z)-1]===4*Math.sign(z)))return;
let C0=Array(N).fill(0),Dv=Array(N).fill(0),D0=Array(N).fill(0),Cv=Array(N).fill(0);for(let z of cs)C0[z]++;for(let z of Q)D0[z]++;for(let z of P)Cv[z]++;for(let z of qp)Dv[Math.abs(z)-1]++;if(Q.some(x=>C0[x]===2))return;disjoint++;
let r0=Array(N).fill(0),rv=Array(N).fill(0);for(let x=0;x<N;x++){r0[x]=4+3*+U.includes(x);rv[x]=4;for(let u of U){r0[x]-=C0[x^u]+2*D0[x^u];rv[x]-=Cv[x^u]+2*Dv[x^u]}for(let b of B){r0[x]-=2*Cv[x^b]+Dv[x^b];rv[x]-=2*C0[x^b]+D0[x^b]}}let l=r0.every(x=>x>=0),h=rv.every(x=>x>=0);lowcap+=+l;highcap+=+h;both+=+(l&&h);}
for(let x=0;x<N;x++)for(let y=0;y<N;y++)if(x!==y)test([-(x+1)],[x,y,y]);for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=y+1;z<N;z++)if(x!==y&&x!==z)test([x+1,-(y+1),-(z+1)],[x,y,z]);}
results.push({a,norm2,norm4,norm4cap,tests,integers,disjoint,lowcap,highcap,both});}return results;})()));
