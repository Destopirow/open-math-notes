
function makePartial64(){
const N=64,par=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
let cols=[];for(let x=0;x<N;x++){let a=[0,0],b=[0,0];for(let k=0;k<N;k++){let q=k>>>5,j=k&31;if(par(x&k))b[q]|=1<<j;else a[q]|=1<<j}cols.push([a[0]>>>0,a[1]>>>0,b[0]>>>0,b[1]>>>0])}
let count=1+64+2016*2+41664*4,arr=Array.from({length:6},()=>new Uint32Array(count)),p=0;
function add(A,B){return [(A[0]&~(B[0]|B[2])|B[0]&~(A[0]|A[2])|A[2]&B[2])>>>0,(A[1]&~(B[1]|B[3])|B[1]&~(A[1]|A[3])|A[3]&B[3])>>>0,(A[2]&~(B[0]|B[2])|B[2]&~(A[0]|A[2])|A[0]&B[0])>>>0,(A[3]&~(B[1]|B[3])|B[3]&~(A[1]|A[3])|A[1]&B[1])>>>0]}
function save(A,S0,S1){arr[0][p]=S0;arr[1][p]=S1;for(let j=0;j<4;j++)arr[j+2][p]=A[j];p++}
save([0,0,0,0],0,0);
for(let i=0;i<N;i++){let s0=i<32?1<<i:0,s1=i>=32?1<<(i-32):0;let a=cols[i];save(a,s0,s1);
for(let j=i+1;j<N;j++){let t0=s0|(j<32?1<<j:0),t1=s1|(j>=32?1<<(j-32):0);for(let e=0;e<2;e++){let b=cols[j],u=add(a,e?[b[2],b[3],b[0],b[1]]:b);save(u,t0,t1);
for(let k=j+1;k<N;k++){let v0=t0|(k<32?1<<k:0),v1=t1|(k>=32?1<<(k-32):0),c=cols[k];save(add(u,c),v0,v1);save(add(u,[c[2],c[3],c[0],c[1]]),v0,v1)}}}}
if(p!==count)throw Error('partial count '+p+' '+count);return arr
}
function local6Check(arr,E,M,cap=2000000){
let N=arr[0].length,heads=new Map(),next=new Int32Array(N).fill(-1),ori=new Uint8Array(N),checks=0;
function different(i,j,flipI,flipJ,neg){
let ia=flipI?4:2,ib=flipI?2:4,ja=(flipJ^neg)?4:2,jb=(flipJ^neg)?2:4;
for(let q=0;q<2;q++){let a=arr[ia+q][i],b=arr[ib+q][i],c=arr[ja+q][j],d=arr[jb+q][j];let eq=(a&c)|(b&d)|~(a|b|c|d);if(eq&M[q])return false}return true
}
for(let i=0;i<N;i++){
let a=arr[2][i]&E[0],b=arr[3][i]&E[1],c=arr[4][i]&E[0],d=arr[5][i]&E[1];a>>>=0;b>>>=0;c>>>=0;d>>>=0;let flip=+(a>c||(a===c&&b>d));ori[i]=flip;
let key=flip?c+','+d+','+a+','+b:a+','+b+','+c+','+d,zero=!(a|b|c|d),head=heads.get(key);
if(head!==undefined)for(let j=head;j>=0;j=next[j]){
checks++;if(checks>cap)return {type:'UNKNOWN',checks,keys:heads.size};
if((arr[0][i]&arr[0][j])||(arr[1][i]&arr[1][j]))continue;
// equal canonical masked syndromes, difference cancels. In zero bucket either sum or difference.
if(different(i,j,flip,ori[j],0)||(zero&&different(i,j,flip,ori[j],1)))return {type:'YES',checks,keys:heads.size,partial:[i,j]}
}
next[i]=head===undefined?-1:head;heads.set(key,i)
}
return {type:'NO',checks,keys:heads.size,partialCount:N}
}
function masks6(Z,B){let count=new Uint8Array(64);for(let x of Z){let u=0;for(let i=0;i<6;i++)u|=par8[x&B[i]]<<i;count[u]++}let E=[0,0],M=[0,0],ne=0,nm=0;for(let i=0;i<64;i++){if(!count[i]){E[i>>5]|=1<<(i&31);ne++}else if(count[i]===1){M[i>>5]|=1<<(i&31);nm++}}return {E:E.map(x=>x>>>0),M:M.map(x=>x>>>0),ne,nm}}
