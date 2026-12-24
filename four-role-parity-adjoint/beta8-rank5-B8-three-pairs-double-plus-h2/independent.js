console.log(JSON.stringify((function(){function verify(){
const n=8,z=()=>Array(n).fill(0), W=v=>{let a=v.slice();for(let k=1;k<a.length;k*=2)for(let i=0;i<a.length;i+=2*k)for(let j=0;j<k;j++){let x=a[i+j],y=a[i+j+k];a[i+j]=x+y;a[i+j+k]=x-y}return a}, B=[2,2,2,0,2,0,0,0], bh=W(B), odd=[1,2,4,7], ev=[0,3,5,6], comps=new Map;
function C(m,cap=4){let key=m+','+cap;if(comps.has(key))return comps.get(key);let r=[];function f(a,s){if(a.length===7){if(s<=cap)r.push([...a,s]);return}for(let k=0;k<=Math.min(s,cap);k++)f([...a,k],s-k)}f([],m);comps.set(key,r);return r}
function banks(m,q,isOrigin,shift,flip){let r=[];for(let a of C((m+q)/2))for(let b of C((m-q)/2)){let D=a.map((x,i)=>x+b[i]), P=a.map((x,i)=>flip*(x-b[i])+(isOrigin&&i===0?shift:0));r.push({D,H:W(P)})}return r}
const p0=banks(3,-1,true,1,1).filter(p=>odd.every(h=>p.H[h]%4===0)),pv=banks(4,0,false,0,1).filter(p=>odd.every(h=>p.H[h]%4===0)), q=new Map;
for(let [d,r] of [[2,0],[4,0],[2,1],[0,1]]){let mm=new Map;for(let v of banks(d,r?0:2,!r,2,-1)){let k=ev.map(h=>v.H[h]).join();if(!mm.has(k))mm.set(k,[]);mm.get(k).push(v)}q.set(d+','+r,mm)}
let cas=[];for(let mask=0;mask<128;mask++){let U=[0,...Array.from({length:7},(_,i)=>i+1).filter(x=>mask>>(x-1)&1)];if(![1,2,4].includes(U.length)||U.some(x=>U.some(y=>!U.includes(x^y))))continue;let w=4/U.length;for(let a of w===2?U:[0])cas.push({U,w,a})}
let out=[];for(let {U,w,a} of cas){let A=z(),al=z();for(let x of U)A[x]=w;if(w===1){for(let x of U)al[x]=x===0?-1:1}else al[a]=2;
let ah=W(al), times=odd.map(h=>ah[h]*bh[h]/8), map=new Map;for(let v of pv){let k=odd.map((h,j)=>v.H[h]*times[j]).join();if(!map.has(k))map.set(k,[]);map.get(k).push(v)}
let conv=(a,b)=>a.map((_,i)=>a.reduce((s,x,j)=>s+x*b[i^j],0)),sum=a=>a.reduce((s,x)=>s+x,0), cnt={U,w,a,pairs:0,small:0,qint:0,cap:0,reg:0,fill:0,complements:0};
for(let u of p0)for(let v of map.get(odd.map(h=>u.H[h]).join())||[]){cnt.pairs++;for(let d0 of [2,4,6,8]){let r=d0>4?1:0,dv=8-d0,small=r?dv:d0,big=r?d0:dv,Xs=r?v.H:u.H,Xb=r?u.H:v.H;
for(let t of q.get(small+','+r).get(ev.map(h=>Xs[h]/2).join())||[]){cnt.small++;let hb=Xb.map((x,h)=>x/2);for(let j=0;j<odd.length;j++){let h=odd[j],s=times[j];hb[h]=r?5*u.H[h]/2-s*t.H[h]:s*(5*u.H[h]/2-t.H[h]);}
let QQ=W(hb).map((x,i)=>(r&&i===0?2:0)-x/8);if(QQ.some(x=>!Number.isInteger(x)||Math.abs(x)>4))continue;
let base=QQ.map(Math.abs), spare=big-sum(base);if(spare<0||spare%2)continue;cnt.qint++;
const D0=r?base:t.D,Dv=r?t.D:base;if(u.D.some((x,i)=>x+D0[i]>8)||v.D.some((x,i)=>x+Dv[i]>8))continue;
const G0=conv(A,u.D.map((x,i)=>x+2*D0[i])).map((x,i)=>x+conv(B,v.D.map((x,j)=>2*x+Dv[j]))[i]),Gv=conv(A,v.D.map((x,i)=>x+2*Dv[i])).map((x,i)=>x+conv(B,u.D.map((x,j)=>2*x+D0[j]))[i]);
let L=G0.map((x,i)=>16+(w===1?3*Number(U.includes(i)):6*Number(i===a))-x), H=Gv.map(x=>16-x);
if(H.some(x=>x<0)||L.some(x=>x<(w===1?0:-6))||(w!==1&&L.filter(x=>x<0).length>1))continue;cnt.cap++;
for(let k of w===1?[0]:Array.from({length:8},(_,i)=>i)){let l=L.map((x,i)=>x+(w!==1&&i===k?6:0));if(l.some(x=>x<0))continue;cnt.reg++;let own=r?u.D:v.D;for(let f of C(spare/2)){if(f.some((x,i)=>2*x+base[i]+own[i]>8|| x+Math.abs(QQ[i])>4))continue;cnt.complements++;let fA=conv(A,f).map(x=>4*x), fB=conv(B,f).map(x=>2*x);if(l.every((x,i)=>x===(r?fA:fB)[i])&&H.every((x,i)=>x===(r?fB:fA)[i]))cnt.fill++}
}
}
}}
out.push(cnt)}return {p0:p0.length,pv:pv.length,cases:out};}
return verify();})(),null,2));
