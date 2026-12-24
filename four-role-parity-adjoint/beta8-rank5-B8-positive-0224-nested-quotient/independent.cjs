'use strict';
// Independent finite quotient audit, no author verifier imported.

function audit(rows){
 const I=[0,1,2,3],E4=[32,32,32,32],zero=[0,0,0,0],plus=(x,y)=>x.map((v,i)=>v+y[i]),sub=(x,y)=>x.map((v,i)=>v-y[i]),scale=(x,n)=>x.map(v=>v*n),dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0),delta=(n,j=0)=>Array.from({length:n},(_,i)=>+(i===j)),conv=(u,v)=>v.map((_,i)=>u.reduce((s,x,j)=>s+x*v[i^j],0)),key=x=>x.join(","),matches=(a,b)=>key(a)===key(b),nonnegative=x=>x.every(t=>t>=0),B=[2,4,2,0],H=(g)=>plus(delta(4),delta(4,g)),def=i=>i?zero:[3,0,0,0];
 const ccache=new Map();function comp(n){if(!ccache.has(n)){let out=[];for(let d=0;d<=n;d++)for(let c=0;c<=n-d;c++)for(let b=0;b<=n-d-c;b++)out.push([n-d-c-b,b,c,d]);ccache.set(n,out)}return ccache.get(n)}
 function byNeg(c,p){return comp((c.reduce((u,v)=>u+v,0)-p)/2).filter(z=>z.every((v,j)=>v<=c[j])).map(z=>sub(c,scale(z,2)))}
 function gate(r,i,c){return c.every((v,x)=>!((v+(i===0&&x===0)-r.w[i]/4)%2))}
 function opts(r,i,offset,K,sgn){const out=[];for(const d of comp(r.D[i]))for(const c of comp(r.C[i])){if(!gate(r,i,c))continue;let t=plus(c,scale(d,2)),f=conv(B,plus(scale(c,2),d)).map((_,j,a)=>a[j^offset]);if(!nonnegative(sub(plus(E4,scale(K[i^r.v],3)),f)))continue;
 if(!sgn){out.push({c,d,t,f});continue}
 for(const q of byNeg(d,r.q[i]))for(const p of byNeg(c,r.p[i])){const w=sub(plus(p,scale(q,2)),def(i));if(w[0]+w[2]!==r.w[i]/2||w[1]+w[3]!==r.w[i]/2||(w[0]-w[2])%4||(w[1]-w[3])%4)continue;const n=scale(conv(B,plus(scale(p,2),q)).map((_,j,a)=>a[j^offset]),r.sig);out.push({c,d,t,f,p,q,w,n})}
 }return out}
 function group(o,f){let m=new Map();for(const x of o){let k=f(x);if(!m.has(k))m.set(k,[]);m.get(k).push(x)}return m}
 function h0(r,offset){const K=I.map(()=>delta(4)),o=I.map(i=>group(opts(r,i,offset,K,false),x=>key(x.f)));for(const [f0,ls] of o[3]){if(o.slice(0,3).some(m=>!m.has(f0)))continue;let f=ls[0].f,tab=new Set();for(const a of o[2].get(f0))for(const b of ls)tab.add(key(plus(a.t,b.t)));for(const a of o[0].get(f0))for(const b of o[1].get(f0))if(tab.has(key(sub(sub(plus(E4,scale(K[0],3)),f),plus(a.t,b.t)))))return true}return false}
 function block(o,K,i,h){let ans=[];for(const b of o[i+1])for(const a of o[i]){if(!matches(a.f,b.f))continue;let need=sub(plus(E4,scale(K[i],3)),conv(h,plus(a.t,b.t)));if(nonnegative(need))ans.push({a,b,need,send:a.f})}return ans}
 function h1(r,offset,g){let h=H(g),K=[h,h,zero,zero],o=I.map(i=>opts(r,i,offset,K,false)),L=block(o,K,0,h),R=block(o,K,2,h);
 if(r.v<2)return L.some(x=>matches(x.send,x.need))&&R.some(x=>matches(x.send,x.need));let tab=new Set(R.map(x=>key(x.send.concat(x.need))));return L.some(x=>tab.has(key(x.need.concat(x.send))))}
 function pairCheck(a,b,same){if(same)return a.some(x=>matches(x.send,x.want));let m=new Set(b.map(x=>key(x.want.concat(x.send))));return a.some(x=>m.has(key(x.send.concat(x.want))))}
 function h2(r){let count=0,hit=0;const shapes=[[4,0,0,0],[2,2,0,0],[2,0,2,0],[2,0,0,2],[1,1,1,1]],sign=r.am===1?-2:2;
 for(const a of shapes)for(const al of byNeg(a,sign)){if(dot(al,al)!==4)continue;let klist=a.every(v=>v===1)?[a]:I.map(j=>plus(scale(delta(4,al.findIndex(v=>Math.abs(v)===2)),2),scale(delta(4,j),2)));
 for(const theta of (r.v===0?I:[0])){let cache=new Map();for(const k of klist){count++;let K=[k,zero,zero,zero];const at=i=>{let id=[i,K[i],K[i^r.v]].join(";");if(!cache.has(id)){let z=[];for(const o of opts(r,i,theta,K,true)){let f=sub(plus(E4,scale(K[i],3)),conv(a,o.t));if(nonnegative(f))z.push({send:o.f.concat(o.n),want:f.concat(scale(conv(al,o.w),-1))});}cache.set(id,z)}return cache.get(id)};
 let good=true;for(const i of r.v===0?[3,2,1,0]:[2,0])if(!pairCheck(at(i),at(i^r.v),r.v===0)){good=false;break}if(good)hit++;
 }}}return [count,hit]}
 function signedCoarse(r){let tries=0,ans=[];for(const g of I){let h=H(g),K=[h,h,zero,zero];
 let o=I.map(i=>opts(r,i,0,K,true));let L=block(o,K,0,h),R=block(o,K,2,h);let aa=r.am>>1,m=r.am%2?-2:2;
 for(const a0 of byNeg(h,aa?0:m))for(const a1 of byNeg(h,aa?m:0)){tries++;if(!L.length||!R.length)continue;
 const signature=x=>{let w0=scale(plus(conv(a0,x.a.w),conv(a1,x.b.w)),-1),w1=scale(plus(conv(a1,x.a.w),conv(a0,x.b.w)),-1);return {want:x.need.concat(w0,w1),send:x.send.concat(x.a.n,x.b.n)}};
 let Rm=group(R,x=>{let z=signature(x);return key(z.send.concat(z.want))});for(const x of L){let z=signature(x);for(const y of Rm.get(key(z.want.concat(z.send)))||[])ans.push({g,cells:[x.a,x.b,y.a,y.b]})}
 }}
 return [tries,ans]}
 function lift(r,prof){let n=8,ind=Array.from({length:n},(_,i)=>i),b=[2,2,2,0,0,2,0,0],K=i=>scale(delta(n),i<2?2:0),uniform=ind.map(()=>16),o=prof.map((z,i)=>{
 let C=[],D=[],P=[],Q=[],out=[];
 function split(x){if(x===4){let w=sub(plus(P,scale(Q,2)),scale(delta(n),i===0?3:0));if([0,1].some(j=>{let v=w[j]-w[j^2];return v%2||v!==w[j^4]-w[j^6]}))return;let f=conv(b,plus(scale(C,2),D));if(!nonnegative(sub(plus(uniform,scale(K(i^2),3)),f)))return;out.push({f,t:plus(C,scale(D,2)),n:scale(conv(b,plus(scale(P,2),Q)),r.sig),w});return}
 // Choose high-bit unsigned populations first, then high-bit negative masses.
 let negC=(z.c[x]-z.p[x])/2,negD=(z.d[x]-z.q[x])/2;
 for(let ch=0;ch<=z.c[x];ch++)for(let dh=0;dh<=z.d[x];dh++)for(let cn=Math.max(0,ch-z.c[x]+negC);cn<=Math.min(ch,negC);cn++)for(let dn=Math.max(0,dh-z.d[x]+negD);dn<=Math.min(dh,negD);dn++){
 C[x+4]=ch;C[x]=z.c[x]-ch;D[x+4]=dh;D[x]=z.d[x]-dh;P[x+4]=ch-2*cn;P[x]=z.p[x]-P[x+4];Q[x+4]=dh-2*dn;Q[x]=z.q[x]-Q[x+4];split(x+1)}
 }split(0);return out});
 let nblocks=0;const make=i=>{let arr=[];for(const t of o[i+1])for(const s of o[i]){if(!matches(s.f,t.f))continue;let u=sub(plus(uniform,scale(K(i),3)),scale(plus(s.t,t.t),2));if(!nonnegative(u))continue;nblocks++;let w=(r.am>>1)?[t.w,s.w]:[s.w,t.w];let v=w.flat().map(x=>(r.am%2?2:-2)*x);arr.push({send:s.f.concat(s.n,t.n),want:u.concat(v)})}return arr};
 const L=make(0),R=make(2);return {cell:o.reduce((a,x)=>a+x.length,0),pairs:nblocks,join:pairCheck(L,R,false)}
 }
 let result={rowCounts:[0,0,0],scopes:[0,0],h1zero:0,h1rows:0,h1reg:0,h1coarse:0,liftCells:0,liftPairs:0,liftHits:0,h2reg:0,h2hits:0,types:[]};let seen=new Set(),types=new Set();
 for(const r of rows){result.rowCounts[r.h]++;if(r.h===0||r.h===1&&r.w.some(Boolean)){let k=[r.h,r.v,r.C,r.D,r.w.map(Math.abs)].join(";");if(seen.has(k))continue;seen.add(k);if(r.h===0){for(const t of I){result.scopes[0]++;if(h0(r,t))throw Error("h0 hit "+k)}}else for(const t of I)for(const g of I){result.scopes[1]++;if(h1(r,t,g))throw Error("h1 hit "+k)}}
 else if(r.h===1){result.h1zero++;let [j,c]=signedCoarse(r);result.h1reg+=j;result.h1coarse+=c.length;if(c.length){result.h1rows++;types.add(key(r.C)+"/"+key(r.D))}for(const x of c){if(x.g!==0)throw Error("nonzero g");let z=lift(r,x.cells);result.liftCells+=z.cell;result.liftPairs+=z.pairs;result.liftHits+=+z.join}}
 else {let [n,h]=h2(r);result.h2reg+=n;result.h2hits+=h}}
 result.types=[...types].sort();return result
}

function decode(ord,shard){const o=JSON.parse(ord),out=[];if(shard.length!==11200)throw Error('shard length');for(let x=0;x<shard.length;x+=14){const k=shard.slice(x,x+14),oi=parseInt(k.slice(0,3),36),a=o[oi],p=Array.from(k.slice(6,10),c=>parseInt(c,36)-15),q=Array.from(k.slice(10),c=>parseInt(c,36)-15);if(a.r!==5||k[3]!=='8')throw Error('scope');const w=p.map((v,i)=>v+2*q[i]-3*(i===0));if(w.some(n=>n%4))throw Error('augmentation');out.push({...a,oi,am:parseInt(k[4],36),sig:k[5]==='1'?-1:1,p,q,w})}return out}
if(require.main===module){const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');const root=path.join(process.argv[2],'four-role-parity-adjoint','beta8-signed-quotient-bank');function read(file,sha){const b=fs.readFileSync(path.join(root,file));const h=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');if(h!==sha)throw Error('wrong input');return b.toString('utf8')}console.log(JSON.stringify(audit(decode(read('author-ordinary-order.json','79c69dcf01a9e3ec212fe015fe2a6020adeeaa1f'),read('shards/D9-BETA8-ALL-RANK-QUOTIENT-SIGNED-JOIN-5-8-0.txt','17a48959e4c604413464ff10972089100951ccee'))),null,2));}
