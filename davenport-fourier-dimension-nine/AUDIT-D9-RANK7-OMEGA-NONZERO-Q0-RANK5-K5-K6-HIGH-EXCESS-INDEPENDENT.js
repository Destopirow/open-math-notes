const S=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];
const ban=new Set([0,1,2,32,36]);const out={};for(let p=-8;p<=8;p+=2)for(let c=-9;c<=9;c+=2)for(let u=-8;u<=8;u+=2)for(let v=-8;v<=8;v+=2){
const f=[6,c,u,v], cz=p*p+24*p+36+c*c+u*u+v*v-37;if(cz%12||Math.abs(cz)>36)continue;const z=cz/6;
if(S.some(s=>{const q=s.reduce((a,x,i)=>a+x*f[i],0), w=253-p*p-4*p*q-q*q;return w%12||w<0||w>432||ban.has(w/12)}))continue;
const off=[(2*p+6)*c+u*v,(2*p+6)*u+c*v,(2*p+6)*v+c*u];if(off.some((x,i)=>x%6||Math.abs(x)>[42,24,24][i]))continue;
if(z>=4)(out[z+','+p]??=[]).push([c,u,v]);
}
const inv=(a)=>S.map(s=>s.reduce((x,k,i)=>x+k*a[i],0)/4);
const good=a=>a.every(x=>x>=0&&Number.isInteger(x));
const f=(p,t)=>[6,...t];const seen={}, records=[];
for(const kk of [5,6]){
const zs=kk===6?[6,6,6]:[6,4,4];
const vals=zs.map(z=>Object.entries(out).filter(([k])=>+k.split(',')[0]===z).flatMap(([k,r])=>r.map(t=>[+k.split(',')[1],...t])));
let total=0;const classes={};
for(let A of vals[0])for(let B of vals[1])for(let C of vals[2]){
const ab=[A,B,C], P=inv([10,...ab.map(a=>a[0])]);if(!good(P)||!P[0]||P.filter(x=>x).length<3)continue;
const QQ=[9,8,8].map((x,i)=>inv([x,...ab.map(a=>a[i+1])]));
if(!QQ.every(good))continue;
const KK=QQ.map((_,i)=>inv([[14,8,8][i],...ab.map(([p,c,u,v])=>{let b=[c,u,v],j=(i+1)%3,k=(i+2)%3;return ((2*p+6)*b[i]+b[j]*b[k])/3})]));
if(!KK.every(good))continue;total++;if(kk===5)records.push({ns:[...P.slice(1),...QQ.flat()],cap:[5,0,1,0,...KK.flat()]});
const norm=x=>[...x].sort((a,b)=>a-b).join(',');const key=[P[0],...QQ.map(norm),...KK.map(norm)].join(' / ');classes[key]=(classes[key]??0)+1;
}
seen[kk]={total,classes};
}
console.log(JSON.stringify(seen));
const suites=[[2,4,5],[2,2,-1],[2,2,1],[-2,0,-5],[-2,0,-3],[0,-4,-3],[0,-4,-1],[-2,0,-1],[0,-4,1]];
const chi=(a,b)=>{let x=a&b;x^=x>>2;x^=x>>1;return 1-2*(x&1)};const F=Array.from({length:16},(_,a)=>Array.from({length:16},(_,b)=>chi(a,b)));
if(records.length!==68)throw Error('wrong records');let summary={};
for(const [a,b,d] of suites){let tr=0,amb=0,ok=0,nr=0;
for(const {ns,cap} of records){let pass=0,z=[a,...Array(15).fill(0)],q=[b,0,0,0,...Array(12).fill(0)];
function go(i,budget,span){
 if(i<15){let j=i+1,newDir=!span.includes(j);for(let v=(newDir?ns[i]%2:-ns[i]);v<=ns[i];v+=2)if(v*v<=budget){(i<3?z:q)[j]=v;go(i+1,budget-v*v,v&&newDir?[...span,...span.map(k=>k^j)]:span)}return;}
 if(budget)return;tr++;
 let sq=[];for(let h=0;h<16;h++){
 const p=z[0]+z[1]*F[h][1]+z[2]*F[h][2]+z[3]*F[h][3],y=q.reduce((r,x,j)=>r+x*F[h][j],0);const t=p*p+4*p*y+y*y,w=253-t;
 if(w%12||w<0||w>432||ban.has(w/12))return;sq.push(t-37);}
 amb++;for(let j=0;j<16;j++){let v=sq.reduce((r,x,h)=>r+x*F[h][j],0);if(Math.abs(v)>96*cap[j]||(v-96*cap[j])%192||(j===0&&v!==96*d))return;}
 pass++;ok++;
}
go(0,37+6*d-a*a-4*a*b-b*b,[0]);if(pass)nr++;}
summary[[a,b,d]]=[tr,amb,ok,nr];console.log([a,b,d,tr,amb,ok,nr]);}
if(summary['-2,0,-1'][2]!==32||Object.entries(summary).some(([p,v])=>p!=='-2,0,-1'&&v[2]))throw Error('unexpected survivor');