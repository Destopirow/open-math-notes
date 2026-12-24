function saturationGate(Z,trial,mass){
let a=slices(Z,trial),m=8-trial.B.length;if(!a.some(x=>!x.length))return null;
let W=[];for(let x of a){if(x.length===2||x.length===3)for(let j=1;j<x.length;j++)W.push(x[0]^x[j]);if(x.length===4)W.push(x.reduce((s,y)=>s^y,0))}
let r=rankVec(W),atLeast=2*((1<<m)-(1<<(m-r)));if(atLeast>mass)return {type:'empty-rank',r,atLeast};if(atLeast!==mass)return null;
// At equality every possible simultaneous zero lies in one coset of D, and full D coset must vanish.
let V=complement(trial.B),S=[0];for(let v of V)S=S.concat(S.map(y=>y^v));let D=S.filter(y=>W.every(w=>!par8[w&y])),T=[0],B=[];for(let d of D)if(!T.includes(d)){B.push(d);T=T.concat(T.map(x=>x^d))}
if(D.length!==1<<(m-r))throw Error('duality');
for(let b=0;b<a.length;b++){let n=new Int16Array(D.length);for(let k of a[b])n[B.reduce((s,d,i)=>s|par8[k&d]<<i,0)]++;if(n.includes(1))return {type:'saturated-zero-flat',r,atLeast,D:B,row:b,bins:Array.from(n)}}
return null
}
function zeroPackGate(Z,trial,mass){
let a=slices(Z,trial),V=complement(trial.B),n=1<<V.length;if(n!==16||!a.some(x=>!x.length))return null;let zNeed=n-Math.floor(mass/2);if(zNeed!==4)throw Error('this compact gate handles exactly four needed zeros');
let delta=[];for(let x of a){if(x.length===2||x.length===3)for(let j=1;j<x.length;j++)delta.push(x[0]^x[j]);if(x.length===4)delta.push(x.reduce((s,y)=>s^y,0))}
let ds=[0];for(let b of V)ds=ds.concat(ds.map(y=>y^b));let D=[];for(let j=1;j<16;j++)if(delta.every(w=>!par8[w&ds[j]]))D.push(j);let cand=[];for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)for(let k=j+1;k<D.length;k++)cand.push(1|(1<<D[i])|(1<<D[j])|(1<<D[k]));if(!cand.length)return {type:'zero-pack',initial:0,counts:[]};
let initial=cand.length,counts=[];for(let b of Array.from({length:16},(_,i)=>i).sort((i,j)=>a[i].length-a[j].length)){let row=a[b];if(!row.length)continue;let freq=row.map(k=>V.reduce((s,d,i)=>s|par8[k&d]<<i,0)),set=new Set();for(let t=0;t<1<<(freq.length-1);t++){let z=freq.length-2*(Array.from({length:freq.length-1},(_,i)=>t>>i&1).reduce((s,x)=>s+x,0));if(z%3)continue;let m=1;for(let x=1;x<16;x++){let sum=1-2*par8[x&freq[0]];for(let i=1;i<freq.length;i++)sum+=(1-2*par8[x&freq[i]])*(t>>(i-1)&1?-1:1);if(sum%3===0)m|=1<<x}set.add(m)}let masks=[...set];cand=cand.filter(c=>masks.some(m=>(m&c)===c));counts.push([b,cand.length]);if(!cand.length)return {type:'zero-pack',initial,counts}}
return null
}
