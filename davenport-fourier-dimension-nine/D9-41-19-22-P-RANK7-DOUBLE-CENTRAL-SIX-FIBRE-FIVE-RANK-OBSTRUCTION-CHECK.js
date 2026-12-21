function calc(){
const L=32,Q=[0,1,2,4,8,16],w=new Uint8Array(L), T=Array.from({length:9},()=>[99,99,99]),Z=Array.from({length:9},()=>[null,null,null]);let S=[],vis=Array(9).fill(0);
function add(x,k){let d=0;for(let b of Q){let i=x^b,v=w[i];w[i]+=k;d+=(w[i]/3|0)-(v/3|0);}return d;}
function evalA(k,mask){
 const m=S.length;vis[m]++;
 if(k<T[m][0]){T[m][0]=k;Z[m][0]=S.slice();}
 for(let a=0;a<L;a++)if(!(mask>>a&1)){
  let na=add(a,1);
  if(k+na<T[m][1]){T[m][1]=k+na;Z[m][1]=[S.slice(),a];}
  if(k+na<T[m][2])for(let b=a+1;b<L;b++)if(!(mask>>b&1)){
    let nb=add(b,1);if(k+na+nb<T[m][2]){T[m][2]=k+na+nb;Z[m][2]=[S.slice(),a,b];}add(b,-1);
  }
  add(a,-1);
 }
}
function go(last,k,mask){
  let m=S.length;
  if(k<=11 && k<Math.max(...T[m]))evalA(k,mask);
  if(m>=8)return;
  for(let x=last+1;x<L;x++){
    let d=add(x,2);
    if(k+d<=11){S.push(x);go(x,k+d,mask|1<<x);S.pop();}
    add(x,-2);
  }
}
evalA(0,0);S.push(0);go(0,add(0,2),1);
return {T,Z,vis}
}
let {T}=calc(),m=99,OK=[];
function take(A,p,q,k){
 if(A.length===4){if(p===19&&q===2){m=Math.min(m,k);if(k<=11)OK.push(A);}return;}
 for(let i=0;i<9&&i+p<=19;i++)for(let j=0;j<=2-q;j++)
  if(!A.length||i*3+j>=A.at(-1)[0]*3+A.at(-1)[1])take([...A,[i,j]],p+i,q+j,k+T[i][j]);
}
take([],0,0,0);
if(T.map(x=>x.map(v=>Math.min(v,12)).join()).join(";")!=="0,0,0;0,0,0;0,0,0;0,0,2;0,4,4;4,6,8;6,8,8;10,10,12;12,12,12"||m!==12||OK.length)throw Error(JSON.stringify({T,m,OK}));
console.log(JSON.stringify({T,m,OK}));
