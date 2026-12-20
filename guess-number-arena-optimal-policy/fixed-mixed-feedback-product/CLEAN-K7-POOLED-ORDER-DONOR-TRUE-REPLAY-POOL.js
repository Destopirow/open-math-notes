const P={"k":7,"N":210,"bank":55650,"q":["015523",3],"Z":{"0":{"q":["50123",1],"Z":{"0":["4560123",1],"1":["0142356",1],"2":["0124356",1],"3":["4012356",1],"4":["4012356",1],"10":["4601235",2],"11":["0461235",3],"12":["0123456",1],"13":["0123456",1],"14":["0123456",1]}},"1":{"q":["40125",1],"Z":{"0":["5016243",1],"1":["0145263",4],"2":["0146253",4],"3":["0123456",1],"4":[],"10":["0125364",4],"11":["0123456",1],"12":["0123456",1],"13":[],"14":[]}},"2":{"q":["50142",1],"Z":{"1":["4012365",1],"2":["0142356",1],"3":["0123465",6],"4":[],"11":["0123456",1],"12":["0123456",1],"13":[],"14":[]}},"3":{"q":["0123456",1]},"10":{"q":["05123",2],"Z":{"0":["4051236",1],"10":["0142356",1],"11":["0124356",1],"12":["0412356",2],"13":["0412356",2],"20":["0461235",3],"21":["0123456",1],"22":["0123456",1],"23":["0123456",1]}},"11":{"q":["04124",2],"Z":{"0":["0123465",1],"10":["0145263",4],"11":["0124356",1],"12":["0123564",1],"13":["0123456",1],"20":["0123456",1],"21":["0123456",1],"22":["0123456",1]}},"12":{"q":["05142",2],"Z":{"1":["0123456",1],"11":["0142356",1],"12":["0123465",6],"13":[],"21":["0123456",1],"22":[],"23":[]}},"13":{"q":["0123456",1]},"20":{"q":["01235",4],"Z":{"10":["0451236",2],"20":["0142365",3],"21":["0142356",3],"30":["0124365",4],"31":["0123465",1],"40":["0123456",5],"41":["0123456",1]}},"21":{"q":["01254",3],"Z":{"10":["0123465",1],"20":["0124536",4],"21":["0123456",1],"22":[],"30":["0123546",1],"31":["0123645",6],"32":[]}},"22":{"q":["0145636",5]},"23":{"q":["0123456",1]},"30":{"q":["01423",1],"Z":{"11":["0123456",1],"12":["0123456",1],"13":["0123456",1]}},"31":{"q":["0124536",4]},"32":{"q":["0123456",1]}},"cache":834};
const T=[],ACT=[],perms=[];
function gen(s,m){if(s.length===7){T.push(s);return;}for(let d=0;d<7;d++)if(!(m>>d&1))gen(s+d,m|1<<d);}gen("",0);
function pg(s,m){if(s.length===4){perms.push(s);return;}for(let d=0;d<4;d++)if(!(m>>d&1))pg(s+d,m|1<<d);}pg("",0);
function l(t){let x=[...t].filter(d=>d<"4"),v=[1,1,1,1];for(let i=1;i<4;i++)for(let j=0;j<i;j++)if(x[j]<x[i])v[i]=Math.max(v[i],v[j]+1);return Math.max(...v);}
function g(t,q,c){let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<c?a++:b++;return 10*a+b;}
let map=new Map;
function qkey(a,q){return [...q[0]].map(d=>d<"4"?a[d]:d).join("")+":"+q[1];}
function add(k){if(map.has(k))return map.get(k);let [q,c]=k.split(":"),z={q,c:+c,w:q.length,f:Uint8Array.from(T.map(t=>g(t,q,+c)))};map.set(k,z);ACT.push(z);return z;}
function visit(a,p){if(!p?.q||!p.q.length)return;add(qkey(a,p.q));for(let z of Object.values(p.Z||{}))visit(a,Array.isArray(z)?{q:z}:z);}
for(let a of perms)visit(a,P);
let fee=(p,w)=>1+(p>>w&1),ROOT=perms.map(a=>add(qkey(a,P.q))),MASK=896|16;
function part(I,q){let H=[];for(let i of I){let r=q.f[i];(H[r]??=[]).push(i);}return H;}
function leaf(I,b){return I.length===1&&b>0?{v:b,i:I[0]}:{v:0,z:true};}
let tailcache=new Map,midcache=new Map;
function tail(I,b,p){
if(I.length<=1)return leaf(I,b);let key=[b,p,I.join(",")].join(":"),z=tailcache.get(key);if(z)return z;
let v={v:0,z:true};
for(let q of ACT){let c=fee(p,q.w);if(c>=b)continue;let a=new Uint16Array(80);for(let i of I)a[q.f[i]]++;let n=a.reduce((s,x)=>s+(x===1),0)*(b-c);
if(n<=v.v)continue;let H=part(I,q).map(S=>leaf(S,b-c));v={v:n,q,H};
if(n===(b-1)*I.length)break;}
tailcache.set(key,v);return v;}
function mid(I,b,p){
if(I.length<=1)return leaf(I,b);let key=[b,p,I.join(",")].join(":"),x=midcache.get(key);if(x)return x;
let base=tail(I,b,p),cand=[];
for(let q of ACT){let c=fee(p,q.w);if(c>=b-1)continue;let H=part(I,q);if(H.filter(Boolean).length<=1)continue;let r=H.reduce((s,S)=>s+S.length*S.length,0);
let up=H.reduce((s,S)=>s+(S.length===1?b-c:(b-c-1)*Math.min(S.length,19)),0);
if(up<=base.v)continue;let a=[r/I.length+c,q,H];if(cand.length<5||a[0]<cand.at(-1)[0]){cand.push(a);cand.sort((a,b)=>a[0]-b[0]);if(cand.length>5)cand.pop();}}
for(let[,q,H]of cand){let c=fee(p,q.w),Z=H.map(S=>tail(S,b-c,p|1<<q.w)),v=Z.reduce((s,S)=>s+S.v,0);if(v>base.v)base={v,q,H:Z};}
midcache.set(key,base);return base;}
function rank(q,H,b,p){return H.reduce((z,a)=>z+a.length*a.length,0);}
function choose(I){
let Q=ROOT.map(q=>[q,part(I,q)]);Q.sort((a,b)=>rank(...a)-rank(...b));let best={v:0,z:true};
for(let[q,H]of Q.slice(0,5)){let c=fee(MASK,q.w),Z=H.map(J=>mid(J,6-c,MASK|1<<q.w)),v=Z.reduce((s,a)=>s+a.v,0);if(v>best.v)best={v,q,H:Z};}
return best;}
const plants={};for(let r of [2,3]){let I=T.map((_,i)=>i).filter(i=>l(T[i])===r),z=choose(I),s=0,n=0,steps=[0,0,0,0],by=Array(10).fill(0);
for(let i of I){let v=z,b=6,p=MASK,h=0;while(v.q){let q=v.q,r=g(T[i],q.q,q.c);b-=fee(p,q.w);p|=1<<q.w;h++;v=v.H[r];}
if(v.z)continue;if(i!==v.i||b<=0)throw Error("bad replay");n++;s+=b;steps[h]++;by[b]++;}
if(s!==z.v)throw Error("value");plants[r]=z;console.log(r,I.length,n,s,steps,by,z.q.q,z.q.c);}
