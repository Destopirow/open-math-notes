const S=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];
const ban=new Set([0,1,2,32,36]);const out={};for(let p=-8;p<=8;p+=2)for(let c=-9;c<=9;c+=2)for(let u=-8;u<=8;u+=2)for(let v=-8;v<=8;v+=2){
const f=[6,c,u,v], cz=p*p+24*p+36+c*c+u*u+v*v-37;if(cz%12||Math.abs(cz)>36)continue;const z=cz/6;
if(S.some(s=>{const q=s.reduce((a,x,i)=>a+x*f[i],0), w=253-p*p-4*p*q-q*q;return w%12||w<0||w>432||ban.has(w/12)}))continue;
const off=[(2*p+6)*c+u*v,(2*p+6)*u+c*v,(2*p+6)*v+c*u];if(off.some((x,i)=>x%6||Math.abs(x)>[42,24,24][i]))continue;
if(z>=-6)(out[z+','+p]??=[]).push([c,u,v]);
}
const inv=(a)=>S.map(s=>s.reduce((x,k,i)=>x+k*a[i],0)/4);
const good=a=>a.every(x=>x>=0&&Number.isInteger(x));

const records=[[],[],[]];
for(let r=0;r<=3;r++)for(let v=0;v<=3-r;v++){
const K=[3,r,v,3-r-v],zs=S.slice(1).map(s=>s.reduce((x,k,i)=>x+k*K[i],0));
const vals=zs.map(z=>Object.entries(out).filter(([k])=>+k.split(',')[0]===z&&+k.split(',')[1]<=0).flatMap(([k,r])=>r.map(t=>[+k.split(',')[1],...t])));
for(let A of vals[0])for(let B of vals[1])for(let C of vals[2]){
const ab=[A,B,C],P=inv([10,...ab.map(a=>a[0])]);if(!good(P)||P[0]>2||P.filter(x=>x).length<3)continue;
const QQ=[9,8,8].map((x,i)=>inv([x,...ab.map(a=>a[i+1])]));
if(!QQ.every(good))continue;
const KK=QQ.map((_,i)=>inv([[14,8,8][i],...ab.map(([p,c,u,v])=>{let b=[c,u,v],j=(i+1)%3,k=(i+2)%3;return ((2*p+6)*b[i]+b[j]*b[k])/3})]));
if(!KK.every(good))continue;
records[P[0]].push({P,QQ,KK,ns:[...P.slice(1),...QQ.flat()],cap:[...K,...KK.flat()]});
}}
console.log(['counts',...records.map(x=>x.length)]);
const chi=(a,b)=>{let x=a&b;x^=x>>2;x^=x>>1;return 1-2*(x&1)};const F=Array.from({length:16},(_,a)=>Array.from({length:16},(_,b)=>chi(a,b)));

function test(R,a,b,d){let tr=0,amb=0,ok=0,nr=0;
const survivors=[];for(const rec of R){const {ns,cap}=rec;let pass=0,z=[a,...Array(15).fill(0)],q=[b,0,0,0,...Array(12).fill(0)];
function go(i,budget,span){
 if(i<15){let j=i+1,newDir=!span.includes(j);for(let v=(newDir?ns[i]%2:-ns[i]);v<=ns[i];v+=2)if(v*v<=budget){(i<3?z:q)[j]=v;go(i+1,budget-v*v,v&&newDir?[...span,...span.map(k=>k^j)]:span)}return;}
 if(budget)return;tr++;
 let sq=[];for(let h=0;h<16;h++){
 const p=z[0]+z[1]*F[h][1]+z[2]*F[h][2]+z[3]*F[h][3],y=q.reduce((r,x,j)=>r+x*F[h][j],0);const t=p*p+4*p*y+y*y,w=253-t;
 if(w%12||w<0||w>432||ban.has(w/12))return;sq.push(t-37);}
 amb++;for(let j=0;j<16;j++){let v=sq.reduce((r,x,h)=>r+x*F[h][j],0);if(Math.abs(v)>96*cap[j]||(v-96*cap[j])%192||(j===0&&v!==96*d))return;}
 pass++;ok++;
}
go(0,37+6*d-a*a-4*a*b-b*b,[0]);if(pass){nr++;survivors.push(rec)}}
console.log([a,b,d,tr,amb,ok,nr]);return survivors;}

const R0=records[0];for(let [b,d] of [[4,-3],[2,-3],[0,-3],[4,-1]]){const A=test(R0,0,b,d);if(b===0&&d===-3){if(A.length!==12)throw Error('wrong shape count');for(let {P,QQ,KK} of A){let h=QQ[0].indexOf(9);if(h<0||QQ.slice(1).flat().some(x=>x!==2)||P.slice(1).some(x=>x<3)||[1,2,3].filter(j=>KK[0][j^h]===2).length<2)throw Error('physical shape');}}else if(A.length)throw Error('unexpected');}
for(let [a,b,d] of [[1,2,-1],[-1,-4,1],[-1,-4,3]])if(test(records[1],a,b,d).length)throw Error('singleton');
const R2=records[2];if(test(R2,2,2,-1).length||test(R2,0,-4,-1).length)throw Error('double');
const kept=test(R2,-2,0,-3);if(kept.length!==12||test(kept,2,2,1).length||test(kept,2,2,3).length)throw Error('double continuation');
