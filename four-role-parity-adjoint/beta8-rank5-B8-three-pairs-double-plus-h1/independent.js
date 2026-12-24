console.log(JSON.stringify((function(){function verify(){
const n=8, W=v=>{let a=v.slice();for(let k=1;k<a.length;k*=2)for(let i=0;i<a.length;i+=2*k)for(let j=0;j<k;j++){let x=a[i+j],y=a[i+j+k];a[i+j]=x+y;a[i+j+k]=x-y}return a},B=[2,2,2,0,2,0,0,0],bh=W(B),odd=[1,2,4,7],ev=[0,3,5,6],sum=a=>a.reduce((s,x)=>s+x,0), Ccache=new Map,Bcache=new Map;
function C(m){if(Ccache.has(m))return Ccache.get(m);let res=[];function go(a,s){if(a.length===7){if(s<=4)res.push([...a,s]);return}for(let i=0;i<=Math.min(4,s);i++)go([...a,i],s-i)}go([],m);Ccache.set(m,res);return res}
function Bconv(a){return a.map((_,i)=>2*(a[i]+a[i^1]+a[i^2]+a[i^4]))}
function bank(m,sign,origin,role){let key=[m,sign,origin,role].join();if(Bcache.has(key))return Bcache.get(key);let ans=[];for(let a of C((m+sign)/2))for(let b of C((m-sign)/2)){let c=a.map((v,i)=>v+b[i]),H=W(a.map((v,i)=>role*(v-b[i])+(origin&&i===0?(role===1?1:2):0)));ans.push({c,H})}Bcache.set(key,ans);return ans}
function ix(rows,key){let m=new Map;for(let r of rows){let k=key(r);if(!m.has(k))m.set(k,[]);m.get(k).push(r)}return m}
const sk=p=>odd.map(h=>p.H[h]).join(), evenkey=(p,f)=>ev.map(h=>f*p.H[h]).join();
let res=[];for(let g of [0,1,7]){
let A=g?[0,g,8,8^g]:[0,8],w=g?1:2,ap0=Array(8).fill(0),ap1=Array(8).fill(0);if(g){ap0[0]=-1;ap0[g]=1;ap1[0]=ap1[g]=1}else ap0[0]=2;let WH0=W(ap0),WH1=W(ap1),S=odd.map(h=>[WH0[h]*bh[h]/8,WH1[h]*bh[h]/8]);let ac=(z,i)=>w*A.reduce((s,x)=>s+z[i^x],0),bc=(z,i)=>2*(z[i]+z[i^1]+z[i^2]+z[i^4]);
for(let d of [2,6,10]){let rev=d===10, cs=rev?[4,4]:[3,4],ds=rev?[2,2]:d===2?[2,0]:[4,2];let small=[[],[]];for(let r=0;r<2;r++){let o=!rev&&!r,ps=ix(bank(cs[r],o?-1:0,o,1),p=>evenkey(p,1));for(let q of bank(ds[r],o?2:0,o,-1))for(let p of ps.get(evenkey(q,2))||[]){if(p.c.some((x,i)=>x+q.c[i]>8))continue;let W=Bconv(p.c.map((x,i)=>2*x+q.c[i]));if(g&&W.some((x,i)=>x!==W[i^g]))continue;small[r].push({p,q,k:W.join()})}}let sm1=ix(small[1],x=>x.k);
for(let pop of d===2?[[2,6,10,2],[4,4,6,6],[6,2,2,10]]:d===6?[[2,6,8,0],[4,4,4,4],[6,2,0,8]]:[[1,6,10,0],[3,4,6,4],[5,2,2,8]]){
let co=pop.slice(0,2),doo=pop.slice(2),Pmap=co.map((m,r)=>{let o=rev&&!r;return ix(bank(m,o?-1:0,o,1),sk)}), cnt={g,d,pop,local0:small[0].length,local1:small[1].length,join:0,other0:0,other1:0,pairs:0,cap:0,fill:0,complements:0};
for(let u of small[0])for(let v of sm1.get(u.k)||[]){if(odd.some(h=>(u.p.H[h]+v.p.H[h])%4!==0))continue;cnt.join++;
let input=[u,v], out=[[],[]];for(let r=0;r<2;r++){let xH=odd.map((h,j)=>S[j][0]*input[r].p.H[h]+S[j][1]*input[1-r].p.H[h]), yH=odd.map((h,j)=>S[j][0]*(2.5*input[r].p.H[h]-input[r].q.H[h])+S[j][1]*(2.5*input[1-r].p.H[h]-input[1-r].q.H[h]));for(let p of Pmap[r].get(xH.join())||[]){let H=p.H.map(x=>x/2);odd.forEach((h,j)=>H[h]=yH[j]);let Q=W(H).map((x,i)=>(rev&&!r&&i===0?2:0)-x/8);if(Q.some(x=>!Number.isInteger(x)||Math.abs(x)>4))continue;let a=Q.map(Math.abs),rem=doo[r]-sum(a);if(rem<0||rem%2||a.some((x,i)=>x+p.c[i]>8))continue;out[r].push({P:p.c,D:a,rem})}cnt["other"+r]+=out[r].length}
for(let a of out[0])for(let b of out[1]){cnt.pairs++;let sc=u.p.c.concat(v.p.c),sd=u.q.c.concat(v.q.c),oc=a.P.concat(b.P),od=a.D.concat(b.D), CL=rev?oc:sc,DL=rev?od:sd,CR=rev?sc:oc,DR=rev?sd:od;let L=[],R=[],ok=true;for(let i=0;i<16;i++){let l=16+3*w*Number(A.includes(i))-ac(CL,i)-2*ac(DL,i)-2*bc(CR,i)-bc(DR,i),r=16-ac(CR,i)-2*ac(DR,i)-2*bc(CL,i)-bc(DL,i);if(l<0||r<0){ok=false;break}L.push(l);R.push(r)}if(!ok)continue;cnt.cap++;
let own=rev?L:R,opp=rev?R:L, opts=[[],[]];for(let r=0;r<2;r++){let ob=r?b:a;for(let f of C(ob.rem/2)){cnt.complements++;if(f.some((x,i)=>ob.P[i]+ob.D[i]+2*x>8||x+ob.D[i]>4))continue;let k=Bconv(f).map(x=>2*x);if(k.some((x,i)=>x!==opp[8*r+i]))continue;opts[r].push(f)}}
for(let f0 of opts[0])for(let f1 of opts[1]){let f=f0.concat(f1);if(own.every((x,i)=>x===4*ac(f,i)))cnt.fill++}
}}
res.push(cnt)}
}}return res}
return verify();})(),null,2));
