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
for(const K of [[4,2,0,0],[4,1,1,0]]){const zs=S.slice(1).map(s=>s.reduce((x,k,i)=>x+k*K[i],0));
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


const suites=[[[0,2,-4],[0,0,-4],[0,4,-2],[0,2,-2],[0,0,-2]], [[-1,-4,0],[-1,-4,2],[-1,-4,4],[1,2,-2],[1,2,0]],[[2,2,-2],[2,2,0],[-2,0,-4],[0,-4,-2],[-2,0,-2],[0,-4,0]]];
for(let r=0;r<=2;r++)for(let [a,b,d] of suites[r]){
 let A=test(records[r],a,b,d);
 if(r===2){if(String([a,b,d])==='-2,0,-2'?A.length!==32:A.length)throw Error('double');}
 if(r===1&&String([a,b,d])==='1,2,0'){if(A.length!==16)throw Error('count');for(let {P,QQ,KK,cap} of A){const [C,U,V]=QQ,c=C.indexOf(7),u=U.indexOf(4)^1,v=c^u;const shift=(x,a)=>x.map((_,i)=>x[i^a]);const arr=[P,cap.slice(0,4),shift(C,c),shift(U,u),shift(V,v),shift(KK[0],c),shift(KK[1],u),shift(KK[2],v)];
 if(JSON.stringify(arr)!=='[[1,3,3,3],[4,2,0,0],[7,2,0,0],[0,4,2,2],[4,0,2,2],[4,6,2,2],[4,0,2,2],[0,4,2,2]]')throw Error('geometry 1');}}
 if(r===1&&String([a,b,d])!=='1,2,0'&&A.length)console.log(['exception',a,b,d,A.length]);
 if(r===0)for(let {QQ,KK} of A){const [C,U,V]=QQ;
 if(!U.some((x,j)=>{if(x)return false;const list=C.map((y,b)=>y*V[b^j]).filter(Boolean).sort((a,b)=>a-b);return KK[1][j]===1&&String(list)==='1,6'||KK[1][j]===0&&String(list)==='4';}))throw Error('geometry 0');}
}
