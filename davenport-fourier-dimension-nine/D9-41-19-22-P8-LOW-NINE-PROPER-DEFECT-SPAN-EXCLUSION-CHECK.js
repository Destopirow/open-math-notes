const out=[];
for(let n of [2,4,8,16]){
 const W=256/n,  rho=(n===2||n===8?2:1), zm=(49-rho*n)/3, base=(2*W-11*rho)/3;
 const fw=x=>{let a=x.slice();for(let h=1;h<n;h*=2)for(let i=0;i<n;i+=2*h)for(let j=i;j<i+h;j++){let v=a[j],w=a[j+h];a[j]=v+w;a[j+h]=v-w}return a};
 
 let rows=0, splits=0,examples=[], Z=Array(n).fill(0);
 function comp(i,res){if(i===n){if(res)return;let z=fw(Z);if(z.slice(1).some(x=>Math.abs(x)!==1&&Math.abs(x)!==3&&Math.abs(x)!==9))return;
 let F=fw(z.map((x,j)=>j?9/x:11)).map(x=>x/n);if(F.some(x=>x<0||!Number.isInteger(x)))return;rows++;
 let S=Z.map(x=>rho+3*x),Fsp=fw(F).map(x=>x*x);
 let P=S.map(x=>x%2), remain=(11-P.reduce((a,b)=>a+b,0))/2; if(remain<0||!Number.isInteger(remain))return;
 function mix(i,d){if(i===n){if(d)return;
 let Q=S.map((s,j)=>(s-P[j])/2), pp=fw(P),qq=fw(Q), raw=fw(pp.map((p,j)=>p*p+4*p*qq[j]+qq[j]*qq[j]+Fsp[j]));
 let K=raw.map((r,j)=>(r/n-4*W-37*(j===0))/6);
 if(K.some(k=>k<0||!Number.isInteger(k)))return;splits++;if(examples.length<4)examples.push([Z.slice(),F,P.slice(),Q,K]);return;}
 let x=P[i];
 for(let k=0;k<=d&&x+2*k<=S[i];k++){P[i]=x+2*k;mix(i+1,d-k)}P[i]=x;}
 mix(0,remain);
 return;}for(let z=0;z<=res;z++){Z[i]=z;comp(i+1,res-z);}}
 comp(0,zm);out.push({n,rows,splits,examples});
}
let rows=out.map(x=>[x.n,x.rows,x.splits]);if(JSON.stringify(rows)!==JSON.stringify([[2,6,8],[4,52,0],[8,8,0],[16,0,0]]))throw Error(JSON.stringify(rows));console.log(JSON.stringify(out));