const C=[0,1,2,4,8],T=[32,64,96],par=[0,1,16],F=Array.from({length:128},(_,x)=>x).filter(x=>C.reduce((p,c)=>p^Number(par.includes(x^c)),0));
if(F.join()!=='2,3,4,5,8,9,16,17,18,20,24')throw Error('bad canonical');
const pc=x=>x.toString(2).replace(/0/g,'').length;
const H=Array.from({length:17},()=>Array(17).fill(0));
for(let n=0;n<65536;n++){let v=0;for(let j=0;j<16;j++){let b=0;for(const c of C)b^=(n>>(c^j))&1;v+=b;}H[pc(n)][v]++;}
const mins=H.map(a=>a.findIndex(x=>x>0));if(mins.join()!=='0,5,6,7,4,1,2,3,4,5,2,3,4,5,6,11,16')throw Error('profile');
let final=[0,0,0,0]; const full=(A,B,D,E)=>Array.from({length:128},(_,x)=>A.reduce((n,a)=>n+Number(B.includes(x^a)),0)+D.reduce((n,d)=>n+Number(E.includes(x^d)),0));
for(let i=1;i<128;i++){if(i>=(i^32)||i===32||i===64||i===96)continue;for(let z=0;z<128;z++){let V=[32^z,i^z,i^32^z];final[0]++;const lo=full(F,C,T,V); if(lo.reduce((n,x)=>n+(x&1),0)!==6)continue;final[1]++;const hi=full(F,V,T,C);if(hi.reduce((n,x)=>n+(x&1),0)!==38)continue;final[2]++;if([...lo,...hi].every(n=>n<=2+3*(n&1)))final[3]++;}}
if(final.join()!=='7936,894,279,0')throw Error('physical mismatch');
let P=[];function part(r,min,q){if(!r){if(q.length>=2&&q.reduce((a,z)=>a+mins[z],0)<=15)P.push(q);return;}for(let j=min;j<=r;j++)part(r-j,j,[...q,j]);}part(11,1,[]);
const obj={F,mins,H,final,P};if(typeof text==='function')text(JSON.stringify({F,mins,final,P}));else console.log(JSON.stringify(obj));
