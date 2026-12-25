// Independent deterministic floating-point stress tests, not proof.
let seed=0x63ee22,R=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const A=(a,b)=>[a[0]+b[0],a[1]+b[1]],S=(a,b)=>[a[0]-b[0],a[1]-b[1]],M=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],C=(a,x)=>a.map(t=>t*x),N=a=>Math.hypot(...a),Z=t=>[Math.cos(2*Math.PI*t),Math.sin(2*Math.PI*t)],dist=(a,b)=>N(S(a,b)),norm=x=>Math.abs(x-Math.round(x));
let o={mixtures:0,light:0,heavy:0,stationary:0,matched:0,maxRatio:0,dilations:0,minDilation:Infinity,packing:0,maxPacking:0,migration:0,maxMigration:0};
function assert(x,s){if(!x)throw Error(s)}
for(let i=0;i<30000;i++){
 let r=R(),scale=10**(-5*R()),rot=R(),t=r<.4?[rot,rot+scale*.17,rot+scale*(.18+.21*R())]:r<.8?[rot,rot+scale*.17,rot+.29+.1*R()]:[rot,rot+.25,rot+.58],z=t.map(Z),g=[dist(z[0],z[1]),dist(z[0],z[2]),dist(z[1],z[2])],u=Math.min(...g),V=Math.max(...g);
 let wp=[R(),R(),R()].map(x=>x*10**(-4*R())),drift=10**(-8*R()),zp=t.map((x,k)=>Z(x+(i%7===0?0:(2*R()-1)*Math.min(.5,drift/Math.max(wp[k],1e-12))))),w=wp.map(x=>i%7===0?x:Math.max(0,x+(2*R()-1)*drift)),c=w.map(x=>C(Z(R()),x*R())),cp=wp.map(x=>C(Z(R()),x*R()));
 let eta=Math.max(...w.map((x,k)=>Math.abs(x-wp[k])+wp[k]*dist(z[k],zp[k]))),e=0;
 if(i%2===0){const q=[0,1,2].map(g=>{let [j,l]=[0,1,2].filter(x=>x!==g),de=M(S(z[g],z[j]),S(z[g],z[l])),inv=C([de[0],-de[1]],1/N(de)**2),v=[0,0];for(let h=0;h<3;h++)v=A(v,M(cp[h],M(M(S(zp[h],z[j]),S(zp[h],z[l])),inv)));return v;});let k=Math.min(1,...q.map((v,j)=>w[j]/Math.max(N(v),1e-30)));for(let j=0;j<3;j++){c[j]=C(q[j],k);cp[j]=C(cp[j],k)}o.matched++}
 for(let j=0;j<3;j++){let a=[0,0],b=[0,0];for(let k=0;k<3;k++){let x=[1,0],y=[1,0];for(let h=0;h<j;h++){x=M(x,z[k]);y=M(y,zp[k])}a=A(a,M(c[k],x));b=A(b,M(cp[k],y))}e=Math.max(e,dist(a,b))}
 let d=Math.max(...c.map((x,k)=>dist(x,cp[k]))),bound=e/(u*V)+eta/u;assert(d<=30*bound+1e-8,'motion');o.maxRatio=Math.max(o.maxRatio,d/Math.max(bound,1e-15));o.mixtures++;if(eta===0)o.stationary++;else if(wp.some(x=>x<eta/V))o.light++;else o.heavy++;
}
for(let a=-8;a<=8;a++)for(let b=a+1;b<=8;b++){if(!a||!b)continue;let gaps=[Math.abs(a),Math.abs(b),b-a],Amax=Math.max(...gaps);for(let h=0;h<300;h++){let x=h%2?R():Math.round(R()*Amax)/Amax+10**(-8*R())*(R()-.5),B=2+Math.floor(R()*180),v=Math.min(...gaps.map(g=>norm(g*x)));if(v<1e-12)continue;let best=0;for(let d=1;d<=Math.floor(B/2);d++){let u=Math.min(...gaps.map(g=>norm(g*d*x)));best=Math.max(best,Math.min(u/Math.min(1,B*v),u/(d*v)))}assert(best>1/(100*Amax),'dilation');o.minDilation=Math.min(o.minDilation,best);o.dilations++;}}
for(let alpha of [Math.sqrt(2)-1,(Math.sqrt(5)-1)/2,Math.PI-3,Math.E-2,0.123456789+Math.SQRT2*1e-8])for(let K=10;K<=5000;K=Math.ceil(K*1.21)){let d=Array.from({length:K},(_,i)=>norm((i+1)*alpha)),G=Math.min(...d);for(let j of [2,4]){let q=d.reduce((s,x)=>s+(G/x)**j,0);assert(q<5,'packing');o.maxPacking=Math.max(o.maxPacking,q);o.packing++;}}
for(let k=3;k<80;k++)for(let j=0;j<50;j++){let sp=Math.round(k*R())/k,b=Math.floor(R()*200),x=dist(Z(b*k*sp),[1,0]);assert(x<1e-9,'migration');o.maxMigration=Math.max(o.maxMigration,x);o.migration++}

console.log(JSON.stringify(o,null,2));
