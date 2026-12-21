
const W=[];
const pop=n=>n.toString(2).replaceAll('0','').length;
for(let S=0;S<1024;S++){let k=pop(S);if((k===5||k===6)&&!(S>>k&1)&&k-(S>>1&1)===5)W.push(S);}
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
let hist={},nov=[];
for(let d of D.values()){hist[d.w]=(hist[d.w]??0)+1;
 const m=Math.min(...d.Q.keys());
 if([...d.Q.keys()].some(x=>x%m!==0))nov.push({w:[...d.Q],sh:d.sh});
}
console.log(JSON.stringify({n:W.length,nPartitions:D.size,hist,nonMultiple:nov.length}));

let holes=0,nonUp=0,sc=[];
for(let d of D.values()){let A=[...d.Q.keys()].sort((a,b)=>a-b),a=A[0],b=A.at(-1),v=d.w;if(A.length<b-a+1){holes++;sc.push(A.join('.'));}if(A.length<10-a)nonUp++;}
console.log(JSON.stringify({holes,nonUp,distinctHoles:[...new Set(sc)].sort()}));