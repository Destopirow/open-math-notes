function run(){
 const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
 let q=[];for(let m=0;m<16;m++)if(pop(m)<=2)q.push(m);
 let polys=[];for(let bits=0;bits<(1<<q.length);bits++){let support=[];for(let x=0;x<16;x++){let p=0;for(let i=0;i<q.length;i++)if((bits>>i&1)&&((x&q[i])===q[i]))p^=1;if(p)support.push(x)}if(support.every(x=>Boolean((x&3)===0)!==Boolean((x>>2)===0)))polys.push({bits,support})}
 let axes=Array.from({length:16},(_,x)=>x).filter(x=>Boolean((x&3)===0)!==Boolean((x>>2)===0)),aff=[];for(let a=0;a<16;a++)for(let c=0;c<2;c++){let v=new Set(axes.map(x=>(pop(a&x)&1)^c));if(v.size===1)aff.push([a,c,[...v][0]])}
 let triangleCases=0;for(let s=0;s<8;s++)for(let t=0;t<8;t++){if(!(pop(s)&1)||!(pop(t)&1))continue;let Z=[];for(let x=0;x<16;x++){let value=2;for(let j=1;j<=3;j++){value+=(s>>(j-1)&1?-1:1)*(pop(x&j)&1?-1:1);value+=(t>>(j-1)&1?-1:1)*(pop(x&(j<<2))&1?-1:1)}Z.push(value)}let h={};for(let z of Z)h[z]=(h[z]||0)+1;if(h[-4]!==1||h[0]!==6||h[4]!==9)throw Error('spectrum');triangleCases++}
 let scalar=0;for(let t of [-2,0,2])for(let X=-128;X<=128;X+=2)for(let Y=-128;Y<=128;Y+=2)if((1+2*t)*X===(2+t)*Y){if(X%4||t!==0&&X%8||t===0&&((X/4-Y/2)%2))throw Error('scalar');scalar++}
 return {monomials:q.length,polys,aff,triangleCases,scalar,axes}
}return run();