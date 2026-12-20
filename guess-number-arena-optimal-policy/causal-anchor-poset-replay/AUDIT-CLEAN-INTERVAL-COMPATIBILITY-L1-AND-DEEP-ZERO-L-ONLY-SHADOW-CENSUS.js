const D=[...Array(10).keys()],F=[1,1,2,6,24,120,720,5040,40320,362880],spec=[1,2,3,4,5],anon=[0,6,7,8,9],pc=Array.from({length:1024},(_,i)=>i?i.toString(2).replaceAll('0','').length:0),bits=s=>D.filter(i=>s>>i&1),mask=d=>d.reduce((s,j)=>s|1<<j,0),offset=(x,s)=>x.reduce((t,y,i)=>t+((s>>i&1)?y:0),0);
const weights=[];function fill(v,r){if(v.length===10){weights.push(v);return;}for(let z=0;z<=r;z++)fill([...v,z],r-z);}fill([],9);
for(let [n,j] of [[5,3],[6,3],[6,4]]){let min=Infinity,vis=0,wit;for(let u=0;u<32;u++){let b0=spec.filter((_,i)=>u>>i&1),m=10-n-b0.length;if(m<0||m>anon.length)continue;
let B=b0.concat(anon.slice(0,m)), bmask=mask(B), A=bits(1023^bmask),sub=Array.from({length:1<<n},(_,s)=>mask(A.filter((_,i)=>s>>i&1))),rsets=sub.map((_,i)=>i).filter(i=>pc[i]===7-n);
let selected=sub.map((_,i)=>i).filter(i=>pc[i]===j&&!(sub[i]>>1&1)),family=sub.map(()=>[]);
for(let s=0;s<1024;s++){let k=pc[s];if(k<2||k>5||s>>k&1)continue;let d=s&~bmask,t=sub.indexOf(d);if(t>0&&pc[t]<=j+1)family[t].push([s,F[k]*F[9-k]/F[pc[t]]]);}
let lists=selected.map(t=>rsets.map(r=>sub.flatMap((_,i)=>i&&pc[i&~t]<=1&&(pc[i]===1||!(i&r))?[i]:[])));
for(let w of weights){let choice=[];for(let l=0;l<selected.length;l++){let i=selected[l],j=bits(i).reduce((s,t)=>s|1<<w[A[t]],0);if(pc[j]===pc[i])choice.push([l,j]);}if(!choice.length)continue;
let H=family.map(arr=>{let h=Array(10).fill(0);for(let [s,v]of arr){let a=0;for(let z=s;z;z&=z-1)a+=w[31-Math.clz32(z&-z)];h[a]+=v;}return h;});
for(let [l,c] of choice){let E=H.map(h=>bits(c).reduce((z,i)=>z+h[i],0));for(let L of lists[l]){let z=0;for(let i of L){z+=E[i];if(z>=min)break;}vis++;if(z<min){min=z;wit={B,w,C:sub[selected[l]],R:L};}}}}
}text({n,j,min,vis,wit});}