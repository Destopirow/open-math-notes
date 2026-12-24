function audit(){
let B=[0,1,2,3,16,20,24,28],U0=[0,32],out=[],candidates=Array.from({length:32},(_,i)=>i),mask=Array.from({length:32},(_,i)=>B.reduce((s,b)=>s|(1<<(i^b)),0));
function pack(n,forbidOrigin){let out=[];function en(i,S,chosen){if(chosen.length===n){out.push({S,chosen});return}for(let j=i;j<32;j++){if((forbidOrigin&&j===0)||(S&mask[j]))continue;en(j+1,S|mask[j],[...chosen,j])}}en(0,0,[]);return out}
for(let g of [1,4,5])for(let [c0,c1,d0,d1] of [[1,6,10,0],[3,4,6,4],[5,2,2,8]]){
let U=[0,g,32,32^g],cnt={g,c0,raw:0,cap:0,periodic:0,qpair:0,locals:0,join:0,leftcap:0,q0Possible:0};
for(let a of pack((c0-1)/2,true))for(let b of pack(c1/2,false)){
cnt.raw++;if(a.S&mask[0])continue;cnt.cap++;
let W=Array.from({length:64},(_,x)=>{let k=x&31;return (((x<32?a.S:b.S)>>>k)&1)*4+(x<32&&B.includes(k)?2:0)});
let envelope=W.map((x,i)=>Math.max(x,W[i^g],W[i^32],W[i^32^g]));if(envelope.reduce((s,x)=>s+x,0)>192)continue;cnt.periodic++;
if(!candidates.some(i=>U.every(j=>envelope[i^j]===0))||!candidates.some(i=>U.every(j=>envelope[(i+32)^j]===0)))continue;cnt.qpair++;
let C=[new Uint8Array(32),new Uint8Array(32)];C[0][0]=1;for(let i of a.chosen)C[0][i]=2;for(let i of b.chosen)C[1][i]=2;
let local=[];
for(let t=0;t<2;t++){let initial=W.slice(t*32,t*32+32),D=new Uint8Array(32),eligible=candidates.filter(i=>C[t][i]<2&&B.every(j=>initial[i^j]<4));let profiles=new Map();
function fill(start,rem){if(!rem){cnt.locals++;if(initial.some((x,i)=>x!==initial[i^g]))return;let key=initial.join(",");let arr=profiles.get(key)||[];arr.push(Array.from(D));profiles.set(key,arr);return}for(let k=start;k<eligible.length;k++){let i=eligible[k],capacity=2-C[t][i];if(D[i]>=capacity||B.some(b=>initial[i^b]===4))continue;D[i]++;for(let b of B)initial[i^b]++;fill(k,rem-1);D[i]--;for(let b of B)initial[i^b]--}}fill(0,t?d1:d0);local.push(profiles)}
for(let [key,dA] of local[0]){let dB=local[1].get(key)||[];for(let p of dA)for(let q of dB){cnt.join++;let okay=true;for(let x=0;x<64;x++){let total=0;for(let u of U){let y=x^u,t=y>>>5,i=y&31;total+=C[t][i]+2*(t?q:p)[i]}if(total>4+3*U.includes(x)){okay=false;break}}if(!okay)continue;cnt.leftcap++;if(p.some(x=>x===1))cnt.q0Possible++}}
}out.push(cnt)}
return out}
console.log(JSON.stringify(audit()));