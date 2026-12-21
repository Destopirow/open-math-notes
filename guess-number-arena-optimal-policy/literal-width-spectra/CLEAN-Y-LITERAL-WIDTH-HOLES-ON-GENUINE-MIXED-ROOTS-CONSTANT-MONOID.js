
const W=[];
const pop=n=>n.toString(2).replaceAll('0','').length;
for(let S=0;S<1024;S++){let k=pop(S);if((k===5||k===6)&&!(S>>k&1)&&k-(S>>1&1)===5)if((S>>7&1)+2*(S>>8&1)+3*(S>>9&1)===3)W.push(S);}
const C=new Uint8Array(10),D=new Map();
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function run(i,left,w){
 if(i<10){for(let j=0;j<=left;j++){C[i]=j;run(i+1,left-j,w+j);}return;}
 if(!w)return;
 const r=W.map(S=>C.reduce((z,c,d)=>z+(S>>d&1)*c,0)),a=new Map, p=r.map(i=>{if(!a.has(i))a.set(i,a.size);return a.get(i);}).join('');
 if(a.size===1)return;
 let v=D.get(p);if(!v){v={w:0,aff:0,Q:new Map,sh:a.size};D.set(p,v);}
 let g=C.reduce(gcd,0),x=w/g;for(let j=x;j<=9;j+=x)v.aff|=1<<j;
 v.w|=1<<w;if(!v.Q.has(w))v.Q.set(w,[...C].map((x,i)=>String(i).repeat(x)).join(''));
}run(0,9,0);


let constant=[];
for(let w=0;w<=9;w++){
 let X=new Uint8Array(10),ok=[];
 function put(i,l){
  if(i===10){if(l)return;
   let A=W.map(M=>X.reduce((z,n,j)=>z+n*(M>>j&1),0));
   if(A.every(x=>x===A[0])&&ok.length<3)ok.push([...X].map((n,j)=>String(j).repeat(n)).join(''));
   return;
  }
  for(let j=0;j<=l;j++){X[i]=j;put(i+1,l-j);}
 }
 put(0,w);if(ok.length)constant.push([w,ok]);
}
const base='69',pad='6899',state=[];
for(let M of W){
 let X=[...'0123456789'].filter(d=>M>>+d&1),n=0;
 function go(t,I){if(!I.length){if(t[0]!=='0'&&t[1]!=='1')n++;return;}
  for(let i=0;i<I.length;i++)go(t+I[i],I.slice(0,i).concat(I.slice(i+1)));}
 go('',X);if(!n)throw Error('real no-hit support preservation');
 const h=q=>[...q].reduce((z,x)=>z+(M>>+x&1),0);
 if(h(pad)!==h(base)+1)throw Error('pad must translate truth');state.push(n);
}
if(constant.map(x=>x[0]).join()!=='0,2,4,6,7,8,9')throw Error('constant monoid');
console.log(JSON.stringify({n:W.length,nActual:state.reduce((a,b)=>a+b),constant,p:580,b:7,base,pad}));
