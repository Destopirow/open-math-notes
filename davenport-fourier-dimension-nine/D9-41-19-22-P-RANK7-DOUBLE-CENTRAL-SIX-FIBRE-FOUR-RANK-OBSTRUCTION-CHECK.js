const Q=[0,1,2,3,4,8],md=Array(6).fill(99),exc={};
for(let v=0;v<65536;v++){
 let A=[];for(let i=0;i<16;i++)if(v>>i&1)A.push(i);if(A.length>5)continue;
 let w=Array(16).fill(0),C=Array(4).fill(0);
 for(let x of A){C[x>>2]++;for(let b of Q)w[x^b]+=2;}
 let k=w.reduce((x,v)=>x+(v/3|0),0);md[A.length]=Math.min(md[A.length],k);
 if(A.length===5&&k<=11) {let s=C.join("")+":"+k;exc[s]=(exc[s]||0)+1;}
}
if(md.join()!=="0,0,0,4,8,10"||Object.keys(exc).sort().join()!=="0140:10,0410:10,1004:10,4001:10"||Object.values(exc).some(x=>x!==4))throw Error(JSON.stringify({md,exc}));
console.log(JSON.stringify({md,exc}));