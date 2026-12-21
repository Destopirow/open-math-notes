const A=[0,1,2,4,8,16,32];
const lo=new Int32Array(64),hi=new Int32Array(64);
for(let x=0;x<64;x++)for(let a of A){let y=x^a;if(y<32)lo[x]^=1<<y;else hi[x]^=1<<(y-32)}
const pc=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
const dec=(l,h)=>{let o=[];for(let i=0;i<32;i++){if(l>>>i&1)o.push(i);if(h>>>i&1)o.push(32+i)}return o};
const C=A.concat(64),out=[],count={};
for(const n of [2,4,5,6])for(const side of (n===6?[0]:[0,1])){
 const stat=count[n+":"+side]=[0,0,0,0];
 function visit(start,left,l,h,B){
  if(left===0){stat[0]++;if(pc(l)+pc(h)!==12-n)return;stat[1]++;
   if(side===1&&!(l&1))return;
   const Other=dec(l,h),top=side===0?B:Other,bottom=side===0?Other:B;
   const F=top.filter(x=>x).concat(bottom.map(x=>64+x));
   const V=new Uint8Array(128);for(let f of F)for(let c of C)V[f^c]++;
   if(V[0]!==1||V[64]!==1)return;stat[2]++;
   for(let x=0;x<128;x++)if(V[x]>(C.includes(x)&&x&&x!==64?5:2))return;
   stat[3]++;out.push({n,side,F,cap:Array.from(V)});
   return}
  for(let i=start;i<=64-left;i++)visit(i+1,left-1,l^lo[i],h^hi[i],[...B,i]);
 }
 if(side===0)visit(1,n-1,lo[0],hi[0],[0]);else visit(0,n,0,0,[]);
}
const expected={"2:0":[63,21,0,0],"2:1":[2016,672,90,0],"4:0":[39711,0,0,0],"4:1":[635376,0,0,0],"5:0":[595665,0,0,0],"5:1":[7624512,0,0,0],"6:0":[7028847,42,36,0]};if(JSON.stringify(count)!==JSON.stringify(expected)||out.length)throw Error(JSON.stringify({count,n:out.length}));console.log(JSON.stringify({count,total:out.length}));