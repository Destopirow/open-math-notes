const path=require('path'),fs=require('fs'),D=path.resolve(__dirname,'..'),U=process.env.UP||path.resolve(D,'up'),E=require(U+'/native.cjs'),rd=x=>JSON.parse(fs.readFileSync(x)),basis=x=>rd(U+'/basis/'+x+'.json'),ns=[1507,817,865];
let arr=[];function walk(C,b,M,p,parent,rt){let v=E.score(C,b,M,p),h=C.map(E.weight),mass=h.reduce((a,b)=>a+b,0);
if(C.length>=2&&b>=2){arr.push({parent,rt,b,M,p:p&&p.slice(0,2),n:C.length,mass,max:Math.max(...h),v,key:C.slice().sort().join('.'),C,plan:p||null});}
if(!p)return;let[k,q,ch]=p,g=E.parts(C,k,q),m=new Map(ch.map(([t,a])=>[E.obs(k,q,t),a]));for(let[y,T]of g)walk(T,b-1-(M>>q.length&1),M|1<<q.length,m.get(y)||null,parent,rt.concat(y));}
for(let n of ns)walk(basis('names-'+n),8,768,basis(n),n,[]);
if(require.main===module){let key={};for(let a of arr){let k=[a.parent,a.b].join('.');let t=key[k]??=[0,0,0,0,0];t[0]++;t[1]+=a.n;t[2]+=a.v;t[3]=Math.max(t[3],a.n);t[4]=Math.max(t[4],a.max)}console.log(key);for(let b of [3,4,5,6]){console.log('b',b);for(let a of arr.filter(a=>a.b==b).sort((a,b)=>(b.mass*(b.b-1)-b.v)-(a.mass*(a.b-1)-a.v)).slice(0,10))console.log(a.parent,a.rt,a.n,a.mass,a.max,a.M,a.v,a.p);}}
module.exports={arr,basis,E,D,U};
