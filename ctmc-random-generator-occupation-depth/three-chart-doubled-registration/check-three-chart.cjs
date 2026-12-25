'use strict';
function audit(){
 const need=(x,msg)=>{if(!x)throw Error(msg);};
 const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
 function G(x=0n,y=0n,d=1n){x=BigInt(x);y=BigInt(y);d=BigInt(d);need(d!==0n,'division by zero');let s=gcd(gcd(x,y),d)*(d<0n?-1n:1n);return [x/s,y/s,d/s];}
 const O=G(),I=G(1),i=G(0,1),add=(a,b)=>G(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]),neg=a=>G(-a[0],-a[1],a[2]),sub=(a,b)=>add(a,neg(b)),con=a=>G(a[0],-a[1],a[2]);
 const mul=(a,b)=>G(a[0]*b[0]-a[1]*b[1],a[1]*b[0]+a[0]*b[1],a[2]*b[2]);
 const div=(a,b)=>{let c=mul(a,con(b)),t=mul(b,con(b));return G(c[0]*t[2],c[1]*t[2],c[2]*t[0]);};
 const pow=(a,n)=>{let u=I;if(n<0){a=div(I,a);n=-n;}for(let m=0;m<n;m++)u=mul(u,a);return u;};
 const eq=(a,b)=>a.every((x,j)=>x===b[j]),re=a=>G(a[0],0,a[2]),im=a=>G(a[1],0,a[2]);
 const sum=x=>x.reduce(add,O), dot=(w,v)=>sum(w.map((a,j)=>mul(a,v[j])));
 const unit=(u,v)=>G(v*v-u*u,2*u*v,v*v+u*u);
 const upper=[unit(1,4),unit(1,3),unit(1,2),unit(2,3)],lower=upper.map(con);
 const out={status:'PASS',aliasTableCells:0,quarticMomentCells:0,quarticPhysicalCells:0,maskNodeChecks:0,maskMeasureChecks:0,coincidentOwnCases:0,halfAngleBasisCells:0};
 function prob(z){let a=add(G(1,0,3),div(re(z),G(20))),b=add(G(1,0,3),div(im(z),G(20)));return[a,b,sub(sub(I,a),b)];}
 const ps=[I,i,neg(I),neg(i)];
 // Uniform averaging over the fourth roots integrates the full two-readout table exactly.
 function table(nodes,w,a,b){
   let t=Array.from({length:9},()=>O);
   for(let g=0;g<3;g++)for(const x of ps){let p=prob(mul(x,pow(nodes[g],a))),q=prob(mul(x,pow(nodes[g],b)));
     for(let l=0;l<3;l++)for(let r=0;r<3;r++)t[3*l+r]=add(t[3*l+r],mul(div(w[g],G(4)),mul(p[l],q[r])));}
   need(eq(sum(t),I),'table not normalized');return t;
 }
 const U=G(3,4,5),V=G(5,12,13),N=[I,U,con(U)],N2=[I,V,con(V)],A=[G(1,0,2),G(1,0,4),G(1,0,4)],B=[G(27,0,40),G(13,0,80),G(13,0,80)];
 const moment=(nodes,w,n)=>dot(w,nodes.map(s=>pow(s,n)));
 need(eq(moment(N,A,1),G(4,0,5))&&eq(moment(N2,B,1),G(4,0,5)),'first moment alias');
 need(eq(moment(N,A,2),G(9,0,25))&&eq(moment(N2,B,2),G(29,0,65)),'different second moment');
 for(const [a,b] of [[0,1],[1,2],[0,2]]){
   let t=table(N,A,a,b),v=table(N2,B,a,b),diff=false;
   for(let j=0;j<9;j++){diff||=!eq(t[j],v[j]);if(b-a===1)need(eq(t[j],v[j]),'physical adjacent pair separates alias');out.aliasTableCells++;}
   need(diff===(b-a===2),'physical second baseline');}
 const W=[9,6,1].map(x=>G(x,0,16)),W2=[8,4,4].map(x=>G(x,0,16));
 for(const h of [11,13,17,23,29,31,37,49,61,101,257]){
  const z=unit(1,h),n=[I,pow(z,2),pow(z,4)],m=[I,z,pow(z,3)];
  for(let j=-6;j<=6;j++){
    need(eq(sub(moment(n,W,j),moment(m,W2,j)),div(pow(sub(I,pow(z,j)),4),G(16))),'quartic moment identity');out.quarticMomentCells++;}
  const c=[G(1,0,40),G(0,-1,40),G(-1,1,40)];
  for(const j of [1,2]){
    const x=table(n,W,0,j),y=table(m,W2,0,j),gap=div(pow(sub(I,pow(z,j)),4),G(16));
    for(let a=0;a<3;a++)for(let b=0;b<3;b++){
      const exp=mul(G(2),re(mul(mul(con(c[a]),c[b]),gap)));
      need(eq(sub(x[3*a+b],y[3*a+b]),exp),'pair table vs fourth-order formula');out.quarticPhysicalCells++;}
  }
 }
 // Test the explicit separated-band isolator at close, repeated, and unequal nodes.
 const poly=(f,g)=>{let p=Array.from({length:f.length+g.length-1},()=>O);
  for(let i=0;i<f.length;i++)for(let j=0;j<g.length;j++)p[i+j]=add(p[i+j],mul(f[i],g[j]));return p;};
 const ev=(p,z)=>p.reduceRight((v,a)=>add(mul(v,z),a),O);
 for(const x of upper)for(const xp of upper)for(const y of lower)for(const yp of lower)for(const swap of [0,1]){
  const [X,XX,Y,YY]=swap?[y,yp,x,xp]:[x,xp,y,yp];let D=poly(poly([neg(I),I],[neg(Y),I]),[neg(YY),I]);
  for(const d of [0,1]){const f=z=>div(pow(z,2+d),ev(D,z)),v=f(X),slope=eq(X,XX)?O:div(sub(f(XX),v),sub(XX,X));
    if(eq(X,XX))out.coincidentOwnCases++;
    const p=poly(D,[sub(v,mul(slope,X)),slope]);
    for(const [z,target] of [[I,O],[Y,O],[YY,O],[X,pow(X,d)],[XX,pow(XX,d)]]){
      need(eq(div(ev(p,z),pow(z,2)),target),'separated mask failed');out.maskNodeChecks++;}
    const n=[I,X,Y],m=[I,XX,YY];
    let terms=p.map((u,j)=>mul(u,sub(moment(n,A,j-2),moment(m,B,j-2))));
    need(eq(sum(terms),sub(mul(A[1],pow(X,d)),mul(B[1],pow(XX,d)))),'mass/weighted-node recovery');out.maskMeasureChecks++;
  }
 }
 // P(u)/(1+u²)² as a five-mode Laurent polynomial; coefficient of w^(2l-4) is z^(l-2), z=w².
 for(let j=0;j<=4;j++){
   let a=[I];for(let k=0;k<4;k++)a=poly(a,k<j?[neg(I),I]:[I,I]);
   for(const w of [...upper,...lower,U,V,I]){
     const z=pow(w,2),u=div(im(w),re(w));
     const direct=div(pow(u,j),pow(add(I,pow(u,2)),2));
     const fourier=div(sum(a.map((c,l)=>mul(c,pow(z,l-2)))),mul(G(16),pow(i,j)));
     need(eq(direct,fourier),'half-angle basis not in degree two');out.halfAngleBasisCells++;}
 }
 return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(audit(),null,2));
