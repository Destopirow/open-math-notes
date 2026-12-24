let q=[11,7,-1,-5,-13],moments=[],survivors=[];
for(let present of [0,1])for(let a=0;a<=255;a++)for(let b=0;b<=255-a;b++){
 let R=255-a-b,S=256*present-27-11*a-7*b,T=256*27-27**2-121*a-49*b;
 let f=-S-R,e=(T-R-6*f)/96,d=(f-12*e)/4,c=R-d-e;
 if([c,d,e].some(x=>x<0||!Number.isInteger(x)))continue;
 let n=[a,b,c,d,e];if(n.reduce((s,x,i)=>s+x*q[i]**4,27**4)!==256*(27**2+4*(223+32*16)))continue;
 moments.push({present,n,oddQuadratic:b+c});
 if([0,64,96,112,120,124,128,132,136,144,160,192,256].includes(b+c))survivors.push({present,n,oddQuadratic:b+c});
}
let hist={},par=x=>x.toString(2).replace(/0/g,"").length%2,tot=0,good=0;
for(let mask=0;mask<65536;mask+=2){
 let A=Array.from({length:16},(_,x)=>x).filter(x=>mask>>x&1);if(A.length!==8)continue;tot++;
 let M=Array.from({length:16},(_,t)=>2+A.reduce((s,x)=>s+(par(x&t)?-1:1),0)-(t===0?5:0));
 if(M.some(x=>x<0))continue;good++;let k=M.slice(1).sort((a,b)=>a-b).join(',');hist[k]=(hist[k]||0)+1;
}
let circuit=[1,2,7,11,15],pack=0;
for(let mask=0;mask<65536;mask++){
 let A=Array.from({length:16},(_,x)=>x).filter(x=>mask>>x&1);
 if(A.length!==8)continue;
 if(circuit.every(t=>A.filter(x=>mask>>(x^t)&1).length<=2))pack++;
}
JSON.stringify({moments,survivors,tot,good,hist,pack})