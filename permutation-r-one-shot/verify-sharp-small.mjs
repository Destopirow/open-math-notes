// Run with Node.js. Finite diagnostics; the proof controls asymptotic size.
const A=[1,2,3,4,5], J=5;
const lists=[ [[]] ];
for(let h=1;h<=5;h++) lists.push(lists[h-1].flatMap(u=>A.filter(x=>!u.includes(x)).map(x=>[...u,x])));
const key=u=>u.join('');
const check=(x,s)=>{if(!x)throw Error(s);};
function compile(a){
 const all=[],offset=[];
 for(let j=J-1;j>=2;j--){
  const seen=new Map(lists[j].map(u=>[key(u),0n]));
  for(const [w,c] of all)
   for(let i=0;i+j<=w.length;i++)seen.set(w.slice(i,i+j),seen.get(w.slice(i,i+j))+c);
  const K=[...seen.values()].reduce((x,y)=>x>y?x:y,0n);
  offset[j]=K;
  for(const u of lists[j]){
   const w=key(u), c=a(j,u)+K-seen.get(w);
   check(c>=0n,'negative multiplicity');
   if(c)all.push([w,c]);
  }
 }
 return {all,offset};
}
function weighted_R(all,perm,j) {
 let n=0n;
 for(const [w,c] of all)
  for(let i=0;i+j<=w.length;i++)
    if(perm.includes(w.slice(i,i+j)))n+=c;
 return n;
}
const a=(j,u)=>BigInt((u[0]+u.at(-1)+j)%3);
const trial=compile(a);
const literal=trial.all.flatMap(([w,c])=>Array(Number(c)).fill(w)).join('.');
let literal_checks=0;
for(const perm of lists[5])for(let j=2;j<J;j++){
 const t=key(perm);
 let hits=0n, want=0n;
 for(let i=0;i+j<=literal.length;i++)if(t.includes(literal.slice(i,i+j)))hits++;
 for(let i=0;i+j<=perm.length;i++)want+=a(j,perm.slice(i,i+j));
 check(hits-trial.offset[j]*BigInt(6-j)===want,'literal count');
 literal_checks++;
}
const exp={2:[0,1,2,4],3:[0,1,3]}, p=7n, B=42n;
const mod=x=>(x%p+p)%p;
const moment=(v,w,e)=>mod(BigInt(w)*BigInt(v)**BigInt(e));
const pack=(j,v,w)=>exp[j].reduce((r,e,i)=>r+moment(v,w,e)*B**BigInt(i),0n);
const b=(j,u)=>j===4?BigInt(u[0]===1?u[1]:0):pack(j,u[0],u[1]);
const packed=compile(b);
let moment_checks=0, full_decodes=0;
for(const perm of lists[5]){
 const t=key(perm), res={};
 function withoutOffset(j){return weighted_R(packed.all,t,j)-packed.offset[j]*BigInt(6-j);}
 const known=Number(withoutOffset(4));
 const U=A.filter(u=>!(known&&u===1));
 for(const j of [2,3]){
  let s=withoutOffset(j)-(known?pack(j,1,known):0n);
  check(s>=0n,'negative residual');
  res[j]=exp[j].map(e=>{const digit=s%B;s/=B;
    const direct=perm.slice(0,6-j).reduce((a,v,i)=>a+(U.includes(v)?moment(v,perm[i+1],e):0n),0n);
    check(digit===direct,'uncarried row');
    moment_checks++;return mod(digit);
  });
  check(s===0n,'residual overflow');
 }
 const d0=mod(res[2][0]-res[3][0]),d1=mod(res[2][1]-res[3][1]);
 const u=U.find(v=>mod(BigInt(v)*d0)===d1);
 check(u===perm[3]&&Number(d0)===perm[4],'penultimate arc');
 const M=new Map(exp[2].map((e,i)=>[e,res[2][i]]));
 exp[3].forEach((e,i)=>M.set(e,mod(res[3][i]+moment(u,Number(d0),e))));
 const n=U.length, m=Array.from({length:n},(_,i)=>[...U.map(v=>mod(BigInt(v)**BigInt(i))),M.get(i)]);
 for(let i=0;i<n;i++){
   const k=m.findIndex((r,z)=>z>=i&&r[i]!==0n);
   check(k>=i,'noninvertible');
   [m[i],m[k]]=[m[k],m[i]];
   const inv=[1n,2n,3n,4n,5n,6n].find(z=>mod(z*m[i][i])===1n);
   m[i]=m[i].map(z=>mod(inv*z));
   for(let r=0;r<n;r++)if(r!==i){const c=m[r][i];m[r]=m[r].map((z,j)=>mod(z-c*m[i][j]));}
 }
 U.forEach((v,i)=>check(m[i][n]===BigInt(perm[perm.indexOf(v)+1]??0),'successor'));
 full_decodes++;
}
console.log({literal_length:literal.length,literal_checks,moment_checks,full_decodes});
