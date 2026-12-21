
let C=[],bits=Array(1024).fill(0);for(let m=1;m<1024;m++)bits[m]=bits[m>>1]+(m&1);
let a=Array(10).fill(0);function gen(j,n){if(j==10){let seen=0;for(let i=0;i<10;i++)if(i!=1)seen|=1<<a[i];if(bits[seen]>=4&&n!=1)C.push([...a]);return;}for(let v=0;v<=n;v++){a[j]=v;gen(j+1,n-v);}}gen(0,9);
const F=[1,1,2,6,24,120,720,5040,40320,362880];let out=[],sum=new Uint8Array(1024);
for(let z=0;z<16;z++){let outside=[2,3,4,5].filter((_,i)=>z>>i&1);if(outside.length>3)continue;
 outside=outside.concat([0,6,7,8,9].slice(0,3-outside.length));let named=[...Array(10).keys()].filter(x=>!outside.includes(x));let mask=named.reduce((s,x)=>s|(1<<x),0);
 for(let d of [...named.filter(x=>x>=1&&x<=5),...named.filter(x=>x==0||x>=6).slice(0,1)]){
  const U=[];
  for(let m=1;m<1024;m++){let k=bits[m],j=bits[m&mask];if(k<2||k>5||!j||(m>>k&1)||(j>1&&(m>>d&1)))continue;U.push([m,F[k]*F[9-k]/F[j]]);}
  U.sort((x,y)=>y[1]-x[1]);let min=Infinity,win,ctr=0;
  for(let A of C){let labels=0;for(let x of named)if(x!=1)labels|=1<<A[x];if(bits[labels]!=4)continue;ctr++;
    let n=0;for(let [m,w] of U){let v=0;for(let u=m;u;u&=u-1)v+=A[31-Math.clz32(u&(-u))];if(labels>>v&1)n+=w;if(n>=min)break;}if(n<min){min=n;win=A;}
  }
  out.push({outside,d,min,win,ctr});
 }
}
text({profiles:C.length,rows:out.length,top:out.sort((a,b)=>a.min-b.min).slice(0,10),min:Math.min(...out.map(x=>x.min))});
